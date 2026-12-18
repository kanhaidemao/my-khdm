import fs from 'node:fs'
import path from 'node:path'

const root = path.resolve(import.meta.dirname, '..')
const avatarPath = path.join(root, 'public', 'avatar.jpg')
const outPath = path.join(root, 'public', 'lanyard-front.svg')

const avatarBase64 = fs.readFileSync(avatarPath).toString('base64')
const photoHref = `data:image/jpeg;base64,${avatarBase64}`

// Embed photo as data URI so Three.js Image→Canvas can rasterize it reliably.
const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="768" height="1080" viewBox="0 0 768 1080">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#f7f7f8"/>
      <stop offset="100%" stop-color="#e8e9ed"/>
    </linearGradient>
    <clipPath id="photoClip">
      <rect x="64" y="140" width="640" height="720" rx="18"/>
    </clipPath>
  </defs>
  <rect width="768" height="1080" fill="url(#bg)"/>
  <circle cx="72" cy="72" r="22" fill="#ff5722"/>
  <text x="110" y="80" font-family="Segoe UI, PingFang SC, Microsoft YaHei, sans-serif" font-size="28" font-weight="700" fill="#171717">DEV.FOLIO</text>
  <text x="680" y="80" text-anchor="end" font-family="ui-monospace, Consolas, monospace" font-size="22" fill="#666">@frontend</text>
  <rect x="64" y="140" width="640" height="720" rx="18" fill="#111114"/>
  <image
    href="${photoHref}"
    xlink:href="${photoHref}"
    x="64"
    y="140"
    width="640"
    height="720"
    preserveAspectRatio="xMidYMid slice"
    clip-path="url(#photoClip)"
  />
  <text x="384" y="920" text-anchor="middle" font-family="PingFang SC, Microsoft YaHei, sans-serif" font-size="42" font-weight="700" fill="#171717">前端工程师</text>
  <text x="384" y="980" text-anchor="middle" font-family="Segoe UI, sans-serif" font-size="24" fill="#666666">Frontend Engineer</text>
</svg>
`

fs.writeFileSync(outPath, svg, 'utf8')
console.log('Wrote', outPath, `(${(svg.length / 1024).toFixed(1)} KB)`)
