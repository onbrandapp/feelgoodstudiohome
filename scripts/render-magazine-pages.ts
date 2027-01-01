import { execFileSync } from 'node:child_process'
import fs from 'node:fs'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const ROOT_DIR = path.resolve(__dirname, '..')

const slug = process.argv[2]
if (!slug) {
  console.error('Usage: npm run magazine:render -- <issue-slug> (e.g., issue-01)')
  process.exit(1)
}

const pdfPath = path.join(ROOT_DIR, 'public', 'magazine', `${slug}.pdf`)
if (!fs.existsSync(pdfPath)) {
  console.error(`PDF not found: ${pdfPath}`)
  process.exit(1)
}

const outDir = path.join(ROOT_DIR, 'public', 'magazine', slug)
fs.mkdirSync(outDir, { recursive: true })

const pdfjsDir = path.join(ROOT_DIR, 'node_modules', 'pdfjs-dist', 'build')
const pdfMjs = fs.readFileSync(path.join(pdfjsDir, 'pdf.mjs'))
const pdfWorkerMjs = fs.readFileSync(path.join(pdfjsDir, 'pdf.worker.mjs'))
const pdfBytes = fs.readFileSync(pdfPath)

const html = `<!doctype html>
<html>
  <body style="margin:0;background:#fff;">
    <canvas id="c"></canvas>
    <script type="module">
      import * as pdfjsLib from '/pdf.mjs';
      pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.mjs';

      const doc = await pdfjsLib.getDocument('/issue.pdf').promise;
      window.__pdfNumPages = doc.numPages;

      window.__renderPage = async (pageNum, scale = 2.2) => {
        const page = await doc.getPage(pageNum);
        const viewport = page.getViewport({ scale });
        const canvas = document.getElementById('c');
        canvas.width = Math.round(viewport.width);
        canvas.height = Math.round(viewport.height);
        const ctx = canvas.getContext('2d');
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        await page.render({ canvasContext: ctx, viewport }).promise;
        return canvas.toDataURL('image/png');
      };

      window.__pdfReady = true;
    </script>
  </body>
</html>`

const server = http.createServer((req, res) => {
  if (req.url === '/') {
    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' })
    res.end(html)
  } else if (req.url === '/pdf.mjs') {
    res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8' })
    res.end(pdfMjs)
  } else if (req.url === '/pdf.worker.mjs') {
    res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8' })
    res.end(pdfWorkerMjs)
  } else if (req.url === '/issue.pdf') {
    res.writeHead(200, { 'Content-Type': 'application/pdf' })
    res.end(pdfBytes)
  } else {
    res.writeHead(404)
    res.end('Not found')
  }
})

await new Promise<void>((resolve) => server.listen(0, '127.0.0.1', resolve))
const address = server.address()
if (!address || typeof address === 'string') {
  throw new Error('Failed to start local render server')
}

const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), `fg-journal-${slug}-`))
const browser = await chromium.launch()

try {
  const page = await browser.newPage()
  await page.goto(`http://127.0.0.1:${address.port}/`)
  await page.waitForFunction(() => (globalThis as unknown as { __pdfReady?: boolean }).__pdfReady)

  const numPages = await page.evaluate(
    () => (globalThis as unknown as { __pdfNumPages: number }).__pdfNumPages,
  )
  console.log(`Rendering ${numPages} pages for ${slug}...`)

  for (let i = 1; i <= numPages; i++) {
    const dataUrl = await page.evaluate(
      (pageNum) =>
        (
          globalThis as unknown as { __renderPage: (n: number, s: number) => Promise<string> }
        ).__renderPage(pageNum, 2.2),
      i,
    )
    const base64 = dataUrl.replace(/^data:image\/png;base64,/, '')
    const pngPath = path.join(tmpDir, `page-${String(i).padStart(2, '0')}.png`)
    const webpPath = path.join(outDir, `page-${String(i).padStart(2, '0')}.webp`)
    fs.writeFileSync(pngPath, Buffer.from(base64, 'base64'))

    execFileSync(
      'ffmpeg',
      ['-y', '-loglevel', 'error', '-i', pngPath, '-c:v', 'libwebp', '-quality', '86', webpPath],
      { stdio: 'inherit' },
    )

    const kb = Math.round(fs.statSync(webpPath).size / 1024)
    console.log(`  ✓ public/magazine/${slug}/page-${String(i).padStart(2, '0')}.webp (${kb} KB)`)
  }
} finally {
  await browser.close()
  server.close()
  fs.rmSync(tmpDir, { recursive: true, force: true })
}
