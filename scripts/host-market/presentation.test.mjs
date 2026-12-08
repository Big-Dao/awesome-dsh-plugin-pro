import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import sharp from 'sharp'
import { parseMarketIndex } from '@deepseek-ai/dsh-plugin-market-index'
import { inlineIcon } from './icons.mjs'
import { applyPresentation, displayFingerprint } from './presentation.mjs'
import { applyDiscovery } from './discovery.mjs'
import { VALUE_LABELS, MAX_VALUE_LABELS } from './value-labels.mjs'

test('large package artwork stays visible as a valid inline icon with a recorded input digest', async () => {
  const input = Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256"><!--${'artwork '.repeat(5000)}--><rect width="256" height="256" fill="#357aff"/></svg>`)
  const display = { icon: 'icons/large.svg' }, diagnostics = []
  await inlineIcon(display, { bytes: input, path: 'icons/large.svg' }, detail => diagnostics.push(detail))
  assert.match(display.icon, /^data:image\/webp;base64,/)
  const bytes = Buffer.from(display.icon.split(',')[1], 'base64')
  assert.ok(bytes.length <= 32768)
  const image = await sharp(bytes).metadata()
  assert.equal(image.width, 72)
  assert.equal(image.height, 72)
  assert.equal(diagnostics[0].inputBytes, input.length)
  assert.match(diagnostics[0].inputSha256, /^[a-f0-9]{64}$/)
  parseMarketIndex({ format: 1, title: 'Test', plugins: [{ name: 'demo', icon: display.icon,
    versions: [{ version: '1.0.0', publishTimestamp: 0, source: { type: 'npm' } }] }] }, 'https://example.com/index.json')
  await inlineIcon(display, { bytes: Buffer.from('not an image') }, detail => diagnostics.push(detail))
  assert.equal(display.icon, undefined)
  assert.equal(diagnostics.at(-1).code, 'metadata_warning')
})

test('small raster data-url icons and oversized webp/svg icons are compacted to 72px while already-compact icons pass through', async () => {
  const png = await sharp({ create: { width: 256, height: 256, channels: 3, background: '#357aff' } }).png().toBuffer()
  const display = { icon: `data:image/png;base64,${png.toString('base64')}` }
  const diagnostics = []
  await inlineIcon(display, undefined, detail => diagnostics.push(detail))
  assert.match(display.icon, /^data:image\/webp;base64,/)
  const bytes = Buffer.from(display.icon.split(',')[1], 'base64')
  assert.ok(bytes.length < png.length, `${bytes.length} should beat ${png.length}`)
  const image = await sharp(bytes).metadata()
  assert.equal(image.width, 72)
  assert.equal(diagnostics[0].code, 'icon_optimized')

  const rawPixels = Buffer.alloc(256 * 256 * 3)
  for (let i = 0; i < rawPixels.length; i += 3) {
    rawPixels[i] = (i * 17) & 255
    rawPixels[i + 1] = (i * 31) & 255
    rawPixels[i + 2] = (i * 47) & 255
  }
  const largeWebp = await sharp(rawPixels, { raw: { width: 256, height: 256, channels: 3 } }).webp({ quality: 95 }).toBuffer()
  const webpShrink = { icon: `data:image/webp;base64,${largeWebp.toString('base64')}` }
  await inlineIcon(webpShrink, undefined, detail => diagnostics.push(detail))
  assert.match(webpShrink.icon, /^data:image\/webp;base64,/)
  const shrunkMeta = await sharp(Buffer.from(webpShrink.icon.split(',')[1], 'base64')).metadata()
  assert.equal(shrunkMeta.width, 72)
  assert.ok(webpShrink.icon.length < `data:image/webp;base64,${largeWebp.toString('base64')}`.length)

  const compactSvg = { icon: 'data:image/svg+xml;base64,' + Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><!-- comment -->  <rect width="36" height="36"/>  </svg>').toString('base64') }
  const beforeSvgLen = compactSvg.icon.length
  await inlineIcon(compactSvg, undefined, detail => diagnostics.push(detail))
  assert.ok(compactSvg.icon.startsWith('data:image/svg+xml'))
  assert.ok(compactSvg.icon.length < beforeSvgLen)

  const bloatedSvg = { icon: 'data:image/svg+xml;base64,' + Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="256" height="256">${'<rect width="10" height="10" fill="#357aff"/>'.repeat(120)}</svg>`).toString('base64') }
  await inlineIcon(bloatedSvg, undefined, detail => diagnostics.push(detail))
  assert.match(bloatedSvg.icon, /^data:image\/webp;base64,/)

  const webp = { icon: display.icon }
  const before = diagnostics.length
  await inlineIcon(webp, undefined, detail => diagnostics.push(detail))
  assert.equal(webp.icon, display.icon)
  assert.equal(diagnostics.length, before)

  const broken = { icon: 'data:image/png;base64,bm90LWFuLWltYWdl' }
  await inlineIcon(broken, undefined, detail => diagnostics.push(detail))
  assert.equal(broken.icon, undefined)
  assert.equal(diagnostics.at(-1).code, 'metadata_warning')
})

test('reviewed translations improve discovery without changing install fields and yield to changed upstream metadata', () => {
  const plugin = { name: 'demo', title: 'demo', description: 'A theme',
    versions: [{ version: '1.0.0', publishTimestamp: 1, engines: { dsh: '0.2.1-rc.2' }, source: { type: 'npm' } }] }
  const record = { displaySha256: displayFingerprint(plugin), title: { en: 'Demo', zh: '示例主题' },
    description: { en: 'A theme', zh: '示例外观主题' }, labels: ['theme'], keywords: ['主题'], evidence: ['fixture'], reviewedVersion: '1.0.0' }
  const before = structuredClone(plugin.versions)
  const changed = structuredClone(plugin)
  changed.description = 'A different tool'
  assert.equal(applyPresentation([changed], { demo: record })[0].code, 'presentation_review_needed')
  assert.equal(changed.title, 'demo')
  assert.equal(applyPresentation([plugin], { demo: record })[0].code, 'presentation_reviewed')
  assert.deepEqual(plugin.versions, before)
  const metadata = applyDiscovery([plugin], new Map([['demo', { stars: 1, row: { category: 'ui-experience', category_zh: '界面与体验' } }]]))
  const index = parseMarketIndex({ format: 1, title: 'Test', metadata, plugins: [plugin] }, 'https://example.com/index.json')
  assert.deepEqual(index.plugins[0].metadata.labels, ['npm', 'theme'])
  assert.equal(index.metadata.labels['updated-month'].title.zh, '近30天更新')
  assert.equal(index.metadata.labels['stars-500'].title.zh, '500+ Star')
  assert.ok(index.plugins[0].metadata.keywords.includes('主题'))
  assert.equal(index.metadata.labels.theme.title.zh, '主题美化')
})

test('all reviewed presentation records declare traceable evidence and preserve format-1 text requirements', () => {
  const records = JSON.parse(readFileSync(new URL('./presentation.json', import.meta.url))).plugins
  for (const [name, record] of Object.entries(records)) {
    assert.match(record.displaySha256, /^[a-f0-9]{64}$/)
    assert.ok(record.evidence.length > 0, name)
    assert.ok((record.labels ?? []).length <= MAX_VALUE_LABELS, name)
    assert.equal(new Set(record.labels ?? []).size, (record.labels ?? []).length, name)
    for (const id of record.labels ?? []) assert.ok(VALUE_LABELS[id], `${name}: unknown label ${id}`)
    for (const field of ['title', 'description']) {
      if (record[field]) {
        assert.ok(record[field].en?.trim(), `${name}: ${field}.en`)
        assert.ok(record[field].zh?.trim(), `${name}: ${field}.zh`)
      }
    }
  }
})

test('reviewed value labels help distinguish tasks and setup and yield to upstream display changes', () => {
  const records = JSON.parse(readFileSync(new URL('./presentation.json', import.meta.url))).plugins
  const snapshot = JSON.parse(readFileSync(new URL('./fixtures/value-labels.json', import.meta.url)))
  for (const [name, expected] of [
    ['bruce-md2word', ['document-export']],
    ['dsh-voice-scribe', ['voice-input']],
    ['dsh-omi-voice', ['read-aloud', 'api-key-required']],
    ['dsh-browser-firefox', ['browser-automation', 'browser-extension-required']],
    ['dsh-think-translate', ['translation']],
    ['dsh-change-review', ['diff-review']],
  ]) {
    const plugin = structuredClone(snapshot.plugins.find(plugin => plugin.name === name))
    delete plugin.metadata
    assert.equal(applyPresentation([plugin], records)[0].code, 'presentation_reviewed', name)
    assert.deepEqual(plugin.metadata.labels, expected, name)
    const changed = structuredClone(plugin)
    delete changed.metadata
    changed.description = 'Upstream now describes a different capability'
    assert.equal(applyPresentation([changed], records)[0].code, 'presentation_review_needed', name)
    assert.equal(changed.metadata, undefined, name)
  }
})
