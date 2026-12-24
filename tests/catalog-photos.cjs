// Run from the repository root with Playwright available.
const assert = require('node:assert/strict')
const { chromium } = require('playwright')
const { pathToFileURL } = require('node:url')

;(async () => {
  const browser = await chromium.launch(process.env.CHROME ? { executablePath: process.env.CHROME } : {})
  try {
    const page = await browser.newPage({ viewport: { width: 1024, height: 768 } })
    await page.goto(pathToFileURL(process.cwd() + '/public/katalog.html').href)
    const failures = await page.evaluate(async () => {
      const bad = []
      const photo = document.querySelector('#photo')
      for (current = 0; current < products.length; current++) {
        const p = products[current]
        render()
        await photo.decode()
        // Three label-sensitive packs have smaller original masters. Never upscale to pass.
        const min = ({"SKD 1027":600,"SKD 1148":800,"SKD-3190624":799})[p.sku] || 1000
        if (Math.min(photo.naturalWidth, photo.naturalHeight) < min) bad.push(p.name)
        openPanel('zoom')
        const detail = document.querySelector('#large img')
        await detail.decode()
        if (photo.src !== detail.src || getComputedStyle(photo).transform !== getComputedStyle(detail).transform)
          bad.push(p.name + ': inconsistent zoom')
        modal.close()
      }
      return bad
    })
    assert.deepEqual(failures, [])
  } finally { await browser.close() }
})().catch(err => { console.error(err); process.exitCode = 1 })
