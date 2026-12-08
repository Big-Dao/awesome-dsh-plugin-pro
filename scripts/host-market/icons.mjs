/** Keep package artwork compact in format-1 JSON, including oversized inline icons. */
import sharp from 'sharp'
import { createHash } from 'node:crypto'

/** Raster data URLs embedded directly by the vendor metadata reader. */
const RASTER_DATA_ICON = /^data:image\/(png|jpe?g|webp);base64,(.+)$/u
const SVG_DATA_ICON = /^data:image\/svg\+xml;base64,(.+)$/u
/** 2x Retina budget for the host's 36px artwork slot. */
const ICON_SIZE = 72
/** SVGs above this minified size (or containing embedded raster images) try WebP rasterization. */
const SVG_RASTERIZE_BYTES = 2048

async function optimize(input) {
  const output = await sharp(input, { limitInputPixels: 16 * 1024 * 1024, pages: 1 })
    .resize(ICON_SIZE, ICON_SIZE, { fit: 'inside', withoutEnlargement: true })
    .webp({ quality: 72, alphaQuality: 80, effort: 6 })
    .toBuffer()
  if (output.length > 32768) throw Error('optimized icon exceeds 32 KiB')
  return output
}

function minifySvg(svgText) {
  return svgText
    .replace(/<!--[\s\S]*?-->/gu, '')
    .replace(/<(?:metadata|desc|title)\b[^>]*>[\s\S]*?<\/(?:metadata|desc|title)>/giu, '')
    .replace(/<\?xml[^>]*\?>/giu, '')
    .replace(/\s+/gu, ' ')
    .replace(/>\s+</gu, '><')
    .trim()
}

export async function inlineIcon(display, iconFile, report) {
  if (iconFile) {
    try {
      const input = Buffer.from(iconFile.bytes)
      const output = await optimize(input)
      display.icon = `data:image/webp;base64,${output.toString('base64')}`
      report({ code: 'icon_optimized', status: 'info', reason: '包内原始图标压缩为不超过 72px 的 WebP 后内联',
        inputSha256: createHash('sha256').update(input).digest('hex'),
        outputSha256: createHash('sha256').update(output).digest('hex'),
        inputBytes: input.length, outputBytes: output.length })
    } catch (error) {
      delete display.icon
      report({ code: 'metadata_warning', status: 'warning', reason: `图标压缩失败，已省略：${error.message}` })
    }
    return
  }
  if (typeof display.icon !== 'string') return

  const svgMatch = SVG_DATA_ICON.exec(display.icon)
  if (svgMatch) {
    try {
      const input = Buffer.from(svgMatch[1], 'base64')
      const text = input.toString('utf8')
      const minified = Buffer.from(minifySvg(text), 'utf8')
      let bestUrl = minified.length > 0 && minified.length < input.length
        ? `data:image/svg+xml;base64,${minified.toString('base64')}`
        : display.icon
      let bestBytes = minified.length > 0 && minified.length < input.length ? minified : input
      if (minified.length > SVG_RASTERIZE_BYTES || /<image\b/iu.test(text)) {
        try {
          const webp = await optimize(input)
          const webpUrl = `data:image/webp;base64,${webp.toString('base64')}`
          if (webpUrl.length < bestUrl.length) {
            bestUrl = webpUrl
            bestBytes = webp
          }
        } catch {
          // Keep the minified SVG when sharp cannot rasterize a valid vector icon.
        }
      }
      if (bestUrl.length < display.icon.length) {
        display.icon = bestUrl
        report({ code: 'icon_optimized', status: 'info', reason: '内嵌 SVG 图标精简或转为不超过 72px 的 WebP',
          inputSha256: createHash('sha256').update(input).digest('hex'),
          outputSha256: createHash('sha256').update(bestBytes).digest('hex'),
          inputBytes: input.length, outputBytes: bestBytes.length })
      }
    } catch {
      // Leave valid vendor-checked SVG icons untouched if minification fails unexpectedly.
    }
    return
  }

  // Re-encode inline raster icons (PNG, JPEG, and oversized WebP) to stay lean at 72px.
  const embedded = RASTER_DATA_ICON.exec(display.icon)
  if (!embedded) return
  try {
    const input = Buffer.from(embedded[2], 'base64')
    const output = await optimize(input)
    if (output.length >= input.length) return
    display.icon = `data:image/webp;base64,${output.toString('base64')}`
    report({ code: 'icon_optimized', status: 'info', reason: '内嵌位图图标重编码为不超过 72px 的 WebP',
      inputSha256: createHash('sha256').update(input).digest('hex'),
      outputSha256: createHash('sha256').update(output).digest('hex'),
      inputBytes: input.length, outputBytes: output.length })
  } catch (error) {
    delete display.icon
    report({ code: 'metadata_warning', status: 'warning', reason: `图标重编码失败，已省略：${error.message}` })
  }
}
