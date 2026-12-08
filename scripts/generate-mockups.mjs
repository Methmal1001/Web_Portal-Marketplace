/**
 * Generates placeholder UI mockups (SVG) for every portfolio project.
 *
 * Output: public/images/projects/<slug>/{thumbnail,screen-1,screen-2,screen-3}.svg
 * Run:    node scripts/generate-mockups.mjs
 *
 * These are stand-ins until real screenshots are available. To use a real
 * screenshot, drop the image into the project's folder and update the paths in
 * app/data/projects.js. This script is not part of the Nuxt build.
 */
import { mkdirSync, writeFileSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..')
const OUT = join(ROOT, 'public', 'images', 'projects')

/* ------------------------------------------------------------------ */
/* Primitives                                                          */
/* ------------------------------------------------------------------ */
const FONT = `font-family="Inter, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif"`
const INK = '#0F172A'
const TEXT = '#334155'
const MUTED = '#94A3B8'
const LINE = '#E2E8F0'
const BG = '#F4F6FB'

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
const rgb = (h) => [0, 2, 4].map((i) => parseInt(h.replace('#', '').slice(i, i + 2), 16))
const mix = (a, b, t) =>
  '#' + rgb(a).map((v, i) => Math.round(v + (rgb(b)[i] - v) * t).toString(16).padStart(2, '0')).join('')

function rng(seed) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}
const seedOf = (str) => [...str].reduce((a, c) => a * 31 + c.charCodeAt(0), 7) >>> 0

const R = (x, y, w, h, r, f, e = '') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" ${e}/>`
const T = (x, y, s, size, f, wt = 500, e = '') =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="${wt}" fill="${f}" ${FONT} ${e}>${esc(s)}</text>`
const C = (cx, cy, r, f, e = '') => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="${f}" ${e}/>`
const bar = (x, y, w, f, h = 10) => R(x, y, w, h, h / 2, f)
const card = (x, y, w, h, r = 14) => R(x, y, w, h, r, '#FFFFFF', `stroke="${LINE}"`)

function star(cx, cy, r, f) {
  const pts = []
  for (let i = 0; i < 10; i++) {
    const rad = i % 2 ? r * 0.45 : r
    const a = (Math.PI / 5) * i - Math.PI / 2
    pts.push(`${(cx + rad * Math.cos(a)).toFixed(1)},${(cy + rad * Math.sin(a)).toFixed(1)}`)
  }
  return `<polygon points="${pts.join(' ')}" fill="${f}"/>`
}

function theme(accent) {
  return {
    a: accent,
    soft: mix(accent, '#FFFFFF', 0.9),
    mid: mix(accent, '#FFFFFF', 0.55),
    dark: mix(accent, '#000000', 0.35),
    deep: mix(accent, '#0B1124', 0.7),
  }
}

const PALETTE = ['#6366F1', '#F59E0B', '#10B981', '#EC4899', '#0EA5E9', '#8B5CF6', '#F97316']

function statusColor(s) {
  const v = s.toLowerCase()
  if (/(active|paid|delivered|completed|approved|published|in stock|verified|on time|done)/.test(v))
    return ['#DCFCE7', '#15803D']
  if (/(pending|progress|processing|review|draft|scheduled|low stock|leave|transit)/.test(v))
    return ['#FEF3C7', '#B45309']
  if (/(overdue|cancel|rejected|failed|out of stock|delayed)/.test(v)) return ['#FEE2E2', '#B91C1C']
  return ['#E0E7FF', '#4338CA']
}

function smoothPath(points) {
  let d = `M${points[0][0]},${points[0][1]}`
  for (let i = 1; i < points.length; i++) {
    const [x0, y0] = points[i - 1]
    const [x1, y1] = points[i]
    const mx = (x0 + x1) / 2
    d += ` C${mx},${y0} ${mx},${y1} ${x1},${y1}`
  }
  return d
}

function series(rand, n, base = 40, trend = 3, noise = 18) {
  return Array.from({ length: n }, (_, i) => Math.max(8, base + i * trend + (rand() - 0.5) * noise))
}

/* ------------------------------------------------------------------ */
/* Charts & widgets                                                    */
/* ------------------------------------------------------------------ */
function areaChart(x, y, w, h, vals, t, id, labels) {
  const max = Math.max(...vals) * 1.15
  const step = w / (vals.length - 1)
  const pts = vals.map((v, i) => [+(x + i * step).toFixed(1), +(y + h - (v / max) * h).toFixed(1)])
  let s = `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${t.a}" stop-opacity=".28"/><stop offset="1" stop-color="${t.a}" stop-opacity="0"/></linearGradient></defs>`
  for (let i = 0; i <= 4; i++) s += R(x, y + (h / 4) * i, w, 1, 0, '#EEF2F7')
  const line = smoothPath(pts)
  s += `<path d="${line} L${x + w},${y + h} L${x},${y + h} Z" fill="url(#${id})"/>`
  s += `<path d="${line}" fill="none" stroke="${t.a}" stroke-width="3" stroke-linecap="round"/>`
  const hi = pts[Math.floor(pts.length * 0.7)]
  s += C(hi[0], hi[1], 7, '#fff', `stroke="${t.a}" stroke-width="3"`)
  s += R(hi[0] - 44, hi[1] - 46, 88, 30, 8, INK) + T(hi[0], hi[1] - 26, labels?.tip ?? '+18.2%', 12, '#fff', 600, 'text-anchor="middle"')
  const months = labels?.x ?? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  months.forEach((m, i) => {
    const mx = x + (w / (months.length - 1)) * i
    s += T(mx, y + h + 24, m, 11, MUTED, 500, 'text-anchor="middle"')
  })
  return s
}

function barChart(x, y, w, h, vals, t, labels) {
  const max = Math.max(...vals) * 1.1
  const slot = w / vals.length
  const bw = Math.min(28, slot * 0.5)
  let s = ''
  for (let i = 0; i <= 3; i++) s += R(x, y + (h / 3) * i, w, 1, 0, '#EEF2F7')
  vals.forEach((v, i) => {
    const bh = (v / max) * h
    const bx = x + slot * i + (slot - bw) / 2
    s += R(bx, y + h - bh, bw, bh, 6, i === vals.length - 3 ? t.a : t.mid)
    if (labels) s += T(bx + bw / 2, y + h + 22, labels[i], 11, MUTED, 500, 'text-anchor="middle"')
  })
  return s
}

function donut(cx, cy, r, values, colors, stroke = 26) {
  const total = values.reduce((a, b) => a + b, 0)
  const circ = 2 * Math.PI * r
  let off = 0
  let s = C(cx, cy, r, 'none', `stroke="#EEF2F7" stroke-width="${stroke}"`)
  values.forEach((v, i) => {
    const len = (v / total) * circ
    s += `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${colors[i]}" stroke-width="${stroke}" stroke-dasharray="${(len - 4).toFixed(1)} ${(circ - len + 4).toFixed(1)}" stroke-dashoffset="${(-off + circ / 4).toFixed(1)}"/>`
    off += len
  })
  return s
}

function sparkline(x, y, w, h, vals, color) {
  const max = Math.max(...vals)
  const min = Math.min(...vals)
  const pts = vals.map((v, i) => [+(x + (w / (vals.length - 1)) * i).toFixed(1), +(y + h - ((v - min) / (max - min || 1)) * h).toFixed(1)])
  return `<path d="${smoothPath(pts)}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linecap="round"/>`
}

function kpiCard(x, y, w, h, k, t, rand, i) {
  const up = !String(k.delta).startsWith('-')
  const [pb, pf] = up ? ['#DCFCE7', '#15803D'] : ['#FEE2E2', '#B91C1C']
  let s = card(x, y, w, h)
  s += R(x + 20, y + 22, 8, 8, 2, i === 0 ? t.a : t.mid)
  s += T(x + 36, y + 31, k.label, 12, '#64748B', 600)
  s += T(x + 20, y + h - 24, k.value, 26, INK, 700)
  s += R(x + w - 84, y + h - 46, 64, 24, 12, pb) + T(x + w - 52, y + h - 29, k.delta, 12, pf, 600, 'text-anchor="middle"')
  s += sparkline(x + w - 120, y + 52, 100, 26, series(rand, 8, 20, up ? 2 : -2, 10), up ? '#22C55E' : '#EF4444')
  return s
}

function table(x, y, w, columns, rows, t, rowH = 50) {
  const widths = columns.map((_, i) => (i === 0 ? 0.3 : 0.7 / (columns.length - 1)))
  const xs = widths.reduce((acc, wd, i) => [...acc, acc[i] + wd * (w - 48)], [x + 24])
  let s = R(x, y, w, 40, 0, '#F8FAFC') + R(x, y + 40, w, 1, 0, LINE)
  columns.forEach((c, i) => (s += T(xs[i], y + 25, c.toUpperCase(), 11, '#64748B', 600, 'letter-spacing=".6"')))
  rows.forEach((row, r) => {
    const ry = y + 40 + r * rowH
    if (r) s += R(x + 24, ry, w - 48, 1, 0, '#F1F5F9')
    row.forEach((cell, i) => {
      const cy = ry + rowH / 2 + 5
      if (i === 0) {
        s += C(xs[0] + 16, ry + rowH / 2, 16, mix(PALETTE[r % PALETTE.length], '#FFFFFF', 0.75))
        s += T(xs[0] + 16, cy, cell.split(' ').map((p) => p[0]).join('').slice(0, 2), 11, PALETTE[r % PALETTE.length], 700, 'text-anchor="middle"')
        s += T(xs[0] + 44, cy, cell, 14, INK, 600)
      } else if (i === columns.length - 2 || /status/i.test(columns[i])) {
        const [b, f] = statusColor(cell)
        const pw = cell.length * 7.2 + 24
        s += R(xs[i], ry + rowH / 2 - 13, pw, 26, 13, b) + T(xs[i] + pw / 2, cy - 1, cell, 12, f, 600, 'text-anchor="middle"')
      } else {
        s += T(xs[i], cy, cell, 13, i === columns.length - 1 ? INK : TEXT, i === columns.length - 1 ? 600 : 500)
      }
    })
  })
  return s
}

/* ------------------------------------------------------------------ */
/* App chrome                                                          */
/* ------------------------------------------------------------------ */
function sidebar(t, p, dark) {
  const bg = dark ? '#0F172A' : '#FFFFFF'
  let s = R(0, 0, 240, 824, 0, bg)
  if (!dark) s += R(239, 0, 1, 824, 0, LINE)
  s += R(24, 24, 36, 36, 10, t.a) + R(34, 34, 16, 16, 4, '#fff', 'opacity=".9"')
  s += T(72, 48, p.app, 17, dark ? '#fff' : INK, 700)
  s += T(24, 102, 'MAIN MENU', 11, dark ? '#64748B' : MUTED, 600, 'letter-spacing="1.4"')
  p.nav.forEach((n, i) => {
    const y = 118 + i * 46
    const active = i === (p.activeNav ?? 0)
    if (active) s += R(14, y, 212, 38, 9, dark ? mix(t.a, '#0F172A', 0.45) : t.soft)
    s += R(28, y + 11, 16, 16, 4, active ? (dark ? '#fff' : t.a) : dark ? '#475569' : '#CBD5E1')
    s += T(56, y + 24, n, 14, active ? (dark ? '#fff' : t.a) : dark ? '#94A3B8' : '#64748B', active ? 600 : 500)
  })
  s += R(14, 744, 212, 60, 12, dark ? '#1E293B' : '#F1F5F9') + C(46, 774, 16, t.mid)
  s += T(72, 770, p.user ?? 'Admin User', 13, dark ? '#fff' : INK, 600) + T(72, 788, p.role ?? 'Administrator', 11, dark ? '#94A3B8' : '#64748B')
  return s
}

function topbar(t, title, x = 240, sub) {
  const w = 1380 - x
  let s = R(x, 0, w, 72, 0, '#fff') + R(x, 71, w, 1, 0, LINE)
  s += T(x + 32, sub ? 36 : 44, title, 20, INK, 700)
  if (sub) s += T(x + 32, 56, sub, 12, MUTED)
  s += R(x + w - 440, 18, 260, 36, 18, '#F1F5F9')
  s += C(x + w - 418, 36, 6, 'none', `stroke="${MUTED}" stroke-width="2"`)
  s += T(x + w - 402, 41, 'Search anything…', 13, MUTED)
  s += C(x + w - 140, 36, 18, '#F1F5F9') + C(x + w - 131, 26, 4, '#EF4444')
  s += C(x + w - 56, 36, 20, t.mid) + T(x + w - 56, 41, 'AU', 12, t.dark, 700, 'text-anchor="middle"')
  return s
}

function browser(content, t, { dark, url }) {
  const glow = dark ? 0.55 : 0.35
  const base = dark ? '#0B1124' : mix(t.a, '#FFFFFF', 0.93)
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000" viewBox="0 0 1600 1000">
<defs>
<radialGradient id="glowA" cx="85%" cy="-5%" r="75%"><stop offset="0" stop-color="${t.a}" stop-opacity="${glow}"/><stop offset="1" stop-color="${t.a}" stop-opacity="0"/></radialGradient>
<radialGradient id="glowB" cx="5%" cy="105%" r="60%"><stop offset="0" stop-color="${dark ? '#6366F1' : t.a}" stop-opacity="${glow * 0.6}"/><stop offset="1" stop-color="#6366F1" stop-opacity="0"/></radialGradient>
<filter id="shadow" x="-10%" y="-10%" width="120%" height="130%"><feDropShadow dx="0" dy="28" stdDeviation="32" flood-color="#020617" flood-opacity="${dark ? 0.55 : 0.18}"/></filter>
<clipPath id="win"><rect x="0" y="-30" width="1380" height="854" rx="18"/></clipPath>
</defs>
<rect width="1600" height="1000" fill="${base}"/>
<rect width="1600" height="1000" fill="url(#glowA)"/>
<rect width="1600" height="1000" fill="url(#glowB)"/>
<g filter="url(#shadow)">${R(110, 80, 1380, 880, 18, '#FFFFFF')}</g>
${R(110, 80, 1380, 56, 18, '#F8FAFC')}${R(110, 118, 1380, 18, 0, '#F8FAFC')}${R(110, 135, 1380, 1, 0, LINE)}
${C(146, 108, 7, '#FF5F57')}${C(170, 108, 7, '#FEBC2E')}${C(194, 108, 7, '#28C840')}
${R(600, 94, 400, 28, 14, '#EEF2F7')}${T(800, 113, url, 13, '#64748B', 500, 'text-anchor="middle"')}
<g transform="translate(110,136)" clip-path="url(#win)">${content}</g>
</svg>`
}

/* ------------------------------------------------------------------ */
/* Desktop views                                                       */
/* ------------------------------------------------------------------ */
function dashboardView(t, p, rand) {
  let s = R(0, 0, 1380, 824, 0, BG) + sidebar(t, p, p.sidebarDark !== false) + topbar(t, p.title, 240, p.subtitle)
  const x0 = 272
  const cw = (1076 - 72) / 4
  p.kpis.forEach((k, i) => (s += kpiCard(x0 + i * (cw + 24), 96, cw, 124, k, t, rand, i)))
  s += card(x0, 244, 660, 300) + T(x0 + 24, 280, p.chartTitle, 16, INK, 700) + T(x0 + 24, 300, 'Last 12 months', 12, MUTED)
  s += R(x0 + 520, 262, 116, 30, 8, '#F1F5F9') + T(x0 + 578, 282, 'This year', 12, TEXT, 600, 'text-anchor="middle"')
  s += areaChart(x0 + 24, 322, 612, 180, series(rand, 12, 40, 4, 22), t, 'area1')
  const dx = x0 + 684
  s += card(dx, 244, 392, 300) + T(dx + 24, 280, p.donutTitle, 16, INK, 700)
  const colors = [t.a, t.mid, '#F59E0B', '#CBD5E1']
  s += donut(dx + 110, 412, 72, p.donut.map((d) => d[1]), colors)
  s += T(dx + 110, 408, p.donutCenter ?? '100%', 22, INK, 700, 'text-anchor="middle"') + T(dx + 110, 428, 'Total', 12, MUTED, 500, 'text-anchor="middle"')
  p.donut.forEach(([label, v], i) => {
    const ly = 352 + i * 36
    s += R(dx + 222, ly - 10, 12, 12, 3, colors[i]) + T(dx + 242, ly, label, 13, TEXT) + T(dx + 368, ly, `${v}%`, 13, INK, 700, 'text-anchor="end"')
  })
  s += card(x0, 568, 1076, 240) + T(x0 + 24, 600, p.tableTitle, 16, INK, 700)
  s += R(x0 + 960, 582, 92, 30, 8, t.soft) + T(x0 + 1006, 602, 'View all', 12, t.a, 600, 'text-anchor="middle"')
  s += table(x0, 618, 1076, p.columns, p.rows.slice(0, 3), t, 48)
  return s
}

function tableView(t, p) {
  let s = R(0, 0, 1380, 824, 0, BG) + sidebar(t, { ...p, activeNav: 1 }, p.sidebarDark !== false) + topbar(t, p.tableTitle, 240, p.tableSub)
  const x0 = 272
  const w = 1076
  s += card(x0, 96, w, 712)
  s += R(x0 + 24, 120, 300, 40, 10, '#F8FAFC', `stroke="${LINE}"`) + C(x0 + 46, 140, 6, 'none', `stroke="${MUTED}" stroke-width="2"`) + T(x0 + 62, 145, `Search ${p.entity ?? 'records'}…`, 13, MUTED)
  const chips = p.filters ?? ['All', 'Active', 'Pending', 'Archived']
  let cx = x0 + 344
  chips.forEach((c, i) => {
    const cwid = c.length * 8 + 32
    s += R(cx, 120, cwid, 40, 10, i === 0 ? INK : '#fff', i === 0 ? '' : `stroke="${LINE}"`) + T(cx + cwid / 2, 145, c, 13, i === 0 ? '#fff' : TEXT, 600, 'text-anchor="middle"')
    cx += cwid + 10
  })
  s += R(x0 + w - 184, 120, 160, 40, 10, t.a) + T(x0 + w - 104, 145, `+ New ${p.entitySingular ?? 'record'}`, 13, '#fff', 600, 'text-anchor="middle"')
  s += table(x0, 184, w, p.columns, p.rows, t, 72)
  const py = 760
  s += T(x0 + 24, py + 6, `Showing 1–${p.rows.length} of 248`, 13, MUTED)
  ;['‹', '1', '2', '3', '›'].forEach((n, i) => {
    const bx = x0 + w - 230 + i * 42
    s += R(bx, py - 18, 34, 34, 8, n === '1' ? t.a : '#fff', n === '1' ? '' : `stroke="${LINE}"`) + T(bx + 17, py + 4, n, 13, n === '1' ? '#fff' : TEXT, 600, 'text-anchor="middle"')
  })
  return s
}

function analyticsView(t, p, rand) {
  let s = R(0, 0, 1380, 824, 0, BG) + sidebar(t, { ...p, activeNav: Math.min(p.nav.length - 2, 5) }, p.sidebarDark !== false) + topbar(t, 'Reports & Analytics', 240, 'Performance overview')
  const x0 = 272
  const cw = (1076 - 48) / 3
  p.kpis.slice(0, 3).forEach((k, i) => (s += kpiCard(x0 + i * (cw + 24), 96, cw, 124, k, t, rand, i)))
  s += card(x0, 244, 1076, 290) + T(x0 + 24, 280, p.barTitle ?? 'Monthly performance', 16, INK, 700) + T(x0 + 24, 300, 'Compared with previous period', 12, MUTED)
  s += R(x0 + 860, 266, 12, 12, 3, t.a) + T(x0 + 880, 277, 'Current', 12, TEXT) + R(x0 + 950, 266, 12, 12, 3, t.mid) + T(x0 + 970, 277, 'Previous', 12, TEXT)
  s += barChart(x0 + 24, 326, 1028, 160, series(rand, 12, 50, 3, 30), t, ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'])
  s += card(x0, 558, 600, 250) + T(x0 + 24, 592, p.lineTitle ?? 'Growth trend', 16, INK, 700)
  s += areaChart(x0 + 24, 618, 552, 140, series(rand, 8, 30, 6, 16), t, 'area2', { x: ['W1', 'W2', 'W3', 'W4', 'W5', 'W6', 'W7', 'W8'], tip: p.tip ?? '+24%' })
  const rx = x0 + 624
  s += card(rx, 558, 452, 250) + T(rx + 24, 592, p.breakdownTitle ?? 'Top categories', 16, INK, 700)
  p.donut.forEach(([label, v], i) => {
    const y = 630 + i * 42
    s += T(rx + 24, y, label, 13, TEXT) + T(rx + 428, y, `${v}%`, 13, INK, 700, 'text-anchor="end"')
    s += bar(rx + 24, y + 10, 404, '#EEF2F7', 8) + bar(rx + 24, y + 10, (404 * v) / 100 + 20, i === 0 ? t.a : t.mid, 8)
  })
  return s
}

function storeView(t, p) {
  let s = R(0, 0, 1380, 824, 0, '#FFFFFF')
  s += R(0, 75, 1380, 1, 0, LINE) + R(32, 20, 36, 36, 10, t.a) + R(42, 30, 16, 16, 4, '#fff', 'opacity=".9"') + T(80, 45, p.app, 19, INK, 800)
  let lx = 250
  p.links.forEach((l, i) => {
    s += T(lx, 44, l, 14, i === 0 ? t.a : TEXT, i === 0 ? 600 : 500)
    lx += l.length * 8 + 36
  })
  s += R(760, 18, 400, 40, 20, '#F1F5F9') + C(784, 38, 6, 'none', `stroke="${MUTED}" stroke-width="2"`) + T(800, 43, p.searchHint ?? 'Search products…', 13, MUTED)
  s += C(1210, 38, 19, '#F1F5F9') + C(1260, 38, 19, '#F1F5F9') + C(1274, 24, 10, t.a) + T(1274, 28, '3', 11, '#fff', 700, 'text-anchor="middle"') + C(1320, 38, 19, t.mid)
  s += `<defs><linearGradient id="hero" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.a}"/><stop offset="1" stop-color="${t.dark}"/></linearGradient></defs>`
  s += R(32, 100, 1316, 260, 20, 'url(#hero)')
  s += C(1150, 160, 190, '#FFFFFF', 'opacity=".08"') + C(1260, 360, 140, '#FFFFFF', 'opacity=".06"')
  s += R(72, 140, p.heroTag.length * 7.4 + 32, 30, 15, '#FFFFFF', 'opacity=".18"') + T(88, 160, p.heroTag, 13, '#fff', 600)
  s += T(72, 218, p.heroTitle[0], 40, '#fff', 800) + T(72, 266, p.heroTitle[1], 40, '#fff', 800)
  s += T(72, 300, p.heroSub, 15, '#FFFFFF', 400, 'opacity=".85"')
  // hero product composition
  const hx = 980
  s += R(hx, 150, 150, 180, 20, '#FFFFFF', 'opacity=".95"') + R(hx + 20, 170, 110, 90, 14, p.products[0].color, 'opacity=".25"') + C(hx + 75, 215, 30, p.products[0].color) + bar(hx + 20, 280, 90, '#CBD5E1') + bar(hx + 20, 300, 50, t.a)
  s += R(hx + 170, 190, 130, 150, 20, '#FFFFFF', 'opacity=".95"') + C(hx + 235, 250, 34, p.products[1].color) + bar(hx + 190, 300, 80, '#CBD5E1') + bar(hx + 190, 318, 40, t.a)
  s += R(hx - 120, 210, 100, 120, 18, '#FFFFFF', 'opacity=".9"') + C(hx - 70, 255, 24, p.products[2].color) + bar(hx - 104, 296, 60, '#CBD5E1')
  s += T(32, 412, p.categoryTitle ?? 'Shop by category', 20, INK, 700) + T(1348, 412, 'View all →', 13, t.a, 600, 'text-anchor="end"')
  let cx = 32
  p.categories.forEach((c, i) => {
    const w = c.length * 8 + 56
    s += R(cx, 432, w, 44, 22, i === 0 ? t.a : '#fff', i === 0 ? '' : `stroke="${LINE}"`)
    s += C(cx + 22, 454, 9, i === 0 ? '#fff' : PALETTE[i % PALETTE.length], i === 0 ? 'opacity=".9"' : 'opacity=".75"')
    s += T(cx + 40, 459, c, 13, i === 0 ? '#fff' : TEXT, 600)
    cx += w + 12
  })
  s += T(32, 524, p.productTitle ?? 'Popular this week', 20, INK, 700)
  const cw = (1316 - 4 * 20) / 5
  p.products.forEach((pr, i) => {
    const x = 32 + i * (cw + 20)
    const y = 544
    s += card(x, y, cw, 264)
    s += R(x + 12, y + 12, cw - 24, 132, 10, mix(pr.color, '#FFFFFF', 0.86))
    s += C(x + cw / 2, y + 78, 38, pr.color) + C(x + cw / 2 - 12, y + 66, 10, '#FFFFFF', 'opacity=".35"')
    if (pr.badge) s += R(x + 22, y + 22, pr.badge.length * 7 + 18, 22, 11, INK) + T(x + 31, y + 37, pr.badge, 11, '#fff', 600)
    s += T(x + 16, y + 172, pr.name, 15, INK, 600) + T(x + 16, y + 194, pr.sub, 12, MUTED)
    s += T(x + 16, y + 236, pr.price, 17, INK, 800)
    s += C(x + cw - 32, y + 230, 18, t.a) + T(x + cw - 32, y + 236, '+', 18, '#fff', 600, 'text-anchor="middle"')
  })
  return s
}

function directoryView(t, p) {
  let s = R(0, 0, 1380, 824, 0, '#FFFFFF')
  s += R(32, 20, 36, 36, 18, t.a) + T(50, 44, '♥', 16, '#fff', 700, 'text-anchor="middle"') + T(80, 45, p.app, 19, INK, 800)
  p.links.forEach((l, i) => (s += T(320 + i * 104, 44, l, 14, TEXT, 500)))
  s += R(1060, 18, 170, 40, 10, '#fff', `stroke="${LINE}"`) + T(1145, 43, 'List your business', 13, INK, 600, 'text-anchor="middle"')
  s += R(1244, 18, 104, 40, 10, t.a) + T(1296, 43, 'Sign in', 13, '#fff', 600, 'text-anchor="middle"')
  s += `<defs><linearGradient id="dh" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.deep}"/><stop offset=".6" stop-color="${t.dark}"/><stop offset="1" stop-color="${t.a}"/></linearGradient></defs>`
  s += R(0, 76, 1380, 300, 0, 'url(#dh)')
  s += C(180, 120, 160, '#FFFFFF', 'opacity=".05"') + C(1220, 330, 200, '#FFFFFF', 'opacity=".06"') + C(1100, 110, 60, '#FFFFFF', 'opacity=".06"')
  s += T(690, 150, p.heroTag, 13, '#FFFFFF', 600, 'text-anchor="middle" opacity=".8" letter-spacing="2"')
  s += T(690, 202, p.heroTitle, 42, '#fff', 800, 'text-anchor="middle"')
  s += T(690, 238, p.heroSub, 16, '#FFFFFF', 400, 'text-anchor="middle" opacity=".85"')
  s += R(240, 272, 900, 68, 16, '#FFFFFF', `stroke="${LINE}"`)
  p.searchFields.forEach(([lab, val], i) => {
    const fx = 268 + i * 240
    s += T(fx, 299, lab, 11, MUTED, 600, 'letter-spacing=".5"') + T(fx, 321, val, 15, INK, 600)
    if (i) s += R(fx - 22, 288, 1, 36, 0, LINE)
  })
  s += R(1000, 284, 124, 44, 12, t.a) + T(1062, 312, 'Search', 15, '#fff', 600, 'text-anchor="middle"')
  s += T(32, 430, p.listTitle, 22, INK, 700) + T(32, 454, p.listSub, 13, MUTED)
  let tx = 1348
  ;[...p.tabs].reverse().forEach((tab, i) => {
    const w = tab.length * 8 + 32
    tx -= w
    const active = i === p.tabs.length - 1
    s += R(tx, 416, w, 36, 18, active ? INK : '#F1F5F9') + T(tx + w / 2, 439, tab, 13, active ? '#fff' : TEXT, 600, 'text-anchor="middle"')
    tx -= 10
  })
  const cw = (1316 - 3 * 24) / 4
  p.vendors.forEach((v, i) => {
    const x = 32 + i * (cw + 24)
    const y = 480
    const c1 = PALETTE[(i + 3) % PALETTE.length]
    s += `<defs><linearGradient id="v${i}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${mix(c1, '#FFFFFF', 0.35)}"/><stop offset="1" stop-color="${mix(t.a, '#000', 0.1)}"/></linearGradient></defs>`
    s += card(x, y, cw, 324, 16) + `<clipPath id="vc${i}"><rect x="${x}" y="${y}" width="${cw}" height="180" rx="16"/></clipPath>`
    s += `<g clip-path="url(#vc${i})">${R(x, y, cw, 196, 0, `url(#v${i})`)}${C(x + cw * 0.7, y + 60, 70, '#FFFFFF', 'opacity=".18"')}${C(x + cw * 0.3, y + 160, 90, '#FFFFFF', 'opacity=".12"')}</g>`
    s += R(x + 14, y + 14, v.tag.length * 7 + 22, 26, 13, '#FFFFFF', 'opacity=".92"') + T(x + 25, y + 31, v.tag, 12, INK, 600)
    s += C(x + cw - 30, y + 28, 16, '#FFFFFF', 'opacity=".92"') + T(x + cw - 30, y + 33, '♥', 13, t.a, 700, 'text-anchor="middle"')
    s += T(x + 18, y + 214, v.name, 16, INK, 700) + T(x + 18, y + 236, v.location, 13, MUTED)
    for (let k = 0; k < 5; k++) s += star(x + 26 + k * 18, y + 262, 7, '#F59E0B')
    s += T(x + 120, y + 267, `${v.rating} (${v.reviews})`, 12, TEXT, 600)
    s += R(x + 18, y + 282, cw - 36, 1, 0, '#F1F5F9') + T(x + 18, y + 308, v.price, 14, INK, 700) + T(x + cw - 18, y + 308, 'View →', 13, t.a, 600, 'text-anchor="end"')
  })
  return s
}

function chatView(t, p) {
  let s = R(0, 0, 1380, 824, 0, '#F8FAFC')
  s += R(0, 0, 280, 824, 0, '#0F172A')
  s += R(20, 22, 36, 36, 10, t.a) + T(38, 46, '✦', 16, '#fff', 700, 'text-anchor="middle"') + T(68, 46, p.app, 16, '#fff', 700)
  s += R(20, 80, 240, 44, 10, mix(t.a, '#0F172A', 0.3)) + T(140, 108, '+  New conversation', 14, '#fff', 600, 'text-anchor="middle"')
  s += T(20, 160, 'RECENT', 11, '#64748B', 600, 'letter-spacing="1.4"')
  p.history.forEach((h, i) => {
    const y = 176 + i * 44
    if (i === 0) s += R(12, y, 256, 38, 8, '#1E293B')
    s += R(26, y + 12, 14, 14, 4, i === 0 ? t.mid : '#334155') + T(52, y + 24, h, 13, i === 0 ? '#fff' : '#94A3B8', i === 0 ? 600 : 500)
  })
  s += R(12, 744, 256, 60, 12, '#1E293B') + C(44, 774, 16, t.mid) + T(70, 770, 'Operations Team', 13, '#fff', 600) + T(70, 788, 'Workspace', 11, '#94A3B8')
  // main
  s += R(280, 0, 780, 72, 0, '#fff') + R(280, 71, 780, 1, 0, LINE) + T(312, 44, p.title, 18, INK, 700)
  s += R(560, 28, 74, 24, 12, '#DCFCE7') + C(576, 40, 4, '#16A34A') + T(612, 45, 'Online', 11, '#15803D', 600, 'text-anchor="middle"')
  const ub = (y, txt) => {
    const w = txt.length * 7.6 + 40
    return R(1028 - w, y, w, 46, 14, t.a) + T(1028 - w + 20, y + 29, txt, 14, '#fff', 500)
  }
  s += ub(100, p.prompt1)
  s += C(330, 190, 18, t.soft) + T(330, 196, '✦', 14, t.a, 700, 'text-anchor="middle"')
  s += card(360, 168, 600, 340, 14) + T(384, 200, p.answerTitle, 14, INK, 600)
  s += bar(384, 216, 520, '#E2E8F0', 9) + bar(384, 236, 440, '#E2E8F0', 9)
  s += R(384, 262, 552, 150, 10, '#F8FAFC', `stroke="${LINE}"`) + T(400, 286, p.chartLabel, 12, '#64748B', 600)
  s += barChart(404, 300, 512, 90, [62, 48, 80, 70, 92, 58], t, null)
  p.bullets.forEach((b, i) => (s += C(392, 436 + i * 24, 4, t.a) + T(406, 441 + i * 24, b, 13, TEXT)))
  s += ub(528, p.prompt2)
  s += C(330, 622, 18, t.soft) + T(330, 628, '✦', 14, t.a, 700, 'text-anchor="middle"')
  s += card(360, 600, 380, 56, 14) + C(392, 628, 5, t.mid) + C(410, 628, 5, t.a) + C(428, 628, 5, t.mid) + T(448, 633, 'Analysing records…', 13, MUTED)
  p.suggestions.forEach((sg, i) => {
    const w = sg.length * 7.2 + 28
    const x = 312 + p.suggestions.slice(0, i).reduce((a, q) => a + q.length * 7.2 + 38, 0)
    s += R(x, 676, w, 32, 16, '#fff', `stroke="${LINE}"`) + T(x + w / 2, 697, sg, 12, TEXT, 500, 'text-anchor="middle"')
  })
  s += R(312, 720, 716, 64, 16, '#fff', `stroke="${LINE}"`) + T(336, 758, 'Ask about sales, inventory, staff or finance…', 14, MUTED)
  s += R(972, 732, 40, 40, 12, t.a) + T(992, 758, '➤', 15, '#fff', 600, 'text-anchor="middle"')
  // insights
  s += R(1060, 0, 320, 824, 0, '#fff') + R(1060, 0, 1, 824, 0, LINE) + T(1088, 44, 'Live insights', 16, INK, 700)
  p.insights.forEach((ins, i) => {
    const y = 80 + i * 112
    s += R(1084, y, 272, 96, 12, i === 0 ? t.soft : '#F8FAFC', `stroke="${i === 0 ? t.mid : LINE}"`)
    s += T(1104, y + 30, ins[0], 12, '#64748B', 600) + T(1104, y + 64, ins[1], 24, INK, 700) + T(1336, y + 64, ins[2], 12, ins[2].startsWith('-') ? '#DC2626' : '#16A34A', 700, 'text-anchor="end"')
  })
  s += T(1088, 438, 'Suggested actions', 14, INK, 700)
  p.actions.forEach((a, i) => {
    const y = 456 + i * 64
    s += R(1084, y, 272, 52, 10, '#fff', `stroke="${LINE}"`) + R(1098, y + 14, 24, 24, 6, t.soft) + R(1104, y + 20, 12, 12, 3, t.a) + T(1134, y + 31, a, 13, TEXT, 500)
  })
  return s
}

function lmsView(t, p) {
  let s = R(0, 0, 1380, 824, 0, BG) + sidebar(t, p, false) + topbar(t, p.title, 240, p.subtitle)
  const x0 = 272
  s += `<defs><linearGradient id="vid" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.dark}"/><stop offset="1" stop-color="${t.a}"/></linearGradient></defs>`
  s += card(x0, 96, 680, 260)
  s += R(x0 + 16, 112, 300, 228, 12, 'url(#vid)') + C(x0 + 166, 226, 34, '#FFFFFF', 'opacity=".95"') + `<polygon points="${x0 + 158},${210} ${x0 + 158},${242} ${x0 + 184},${226}" fill="${t.a}"/>`
  s += R(x0 + 30, 306, 72, 22, 11, '#000', 'opacity=".45"') + T(x0 + 66, 321, '12:48', 11, '#fff', 600, 'text-anchor="middle"')
  s += R(x0 + 340, 120, 128, 26, 13, t.soft) + T(x0 + 404, 138, 'Continue learning', 11, t.a, 700, 'text-anchor="middle"')
  s += T(x0 + 340, 182, p.featured[0], 22, INK, 700) + T(x0 + 340, 210, p.featured[1], 22, INK, 700)
  s += T(x0 + 340, 240, p.featured[2], 13, MUTED)
  s += T(x0 + 340, 284, 'Progress', 12, '#64748B', 600) + T(x0 + 656, 284, '68%', 12, INK, 700, 'text-anchor="end"')
  s += bar(x0 + 340, 294, 316, '#EEF2F7', 10) + bar(x0 + 340, 294, 215, t.a, 10)
  s += R(x0 + 340, 314, 130, 30, 8, INK) + T(x0 + 405, 334, 'Resume lesson', 12, '#fff', 600, 'text-anchor="middle"')
  const rx = x0 + 704
  s += card(rx, 96, 372, 260) + T(rx + 24, 130, 'Upcoming sessions', 16, INK, 700)
  p.sessions.forEach(([d, m, title, time], i) => {
    const y = 152 + i * 64
    s += R(rx + 24, y, 50, 52, 10, i === 0 ? t.a : '#F1F5F9') + T(rx + 49, y + 24, d, 17, i === 0 ? '#fff' : INK, 700, 'text-anchor="middle"') + T(rx + 49, y + 42, m, 10, i === 0 ? '#fff' : MUTED, 600, 'text-anchor="middle"')
    s += T(rx + 90, y + 22, title, 14, INK, 600) + T(rx + 90, y + 42, time, 12, MUTED)
  })
  s += T(x0, 400, 'My courses', 18, INK, 700) + T(x0 + 1076, 400, 'Browse catalogue →', 13, t.a, 600, 'text-anchor="end"')
  const cw = (1076 - 48) / 3
  p.courses.forEach(([title, lessons, pct], i) => {
    const x = x0 + i * (cw + 24)
    const c = [t.a, '#0EA5E9', '#F59E0B'][i]
    s += card(x, 420, cw, 240) + R(x + 12, 432, cw - 24, 96, 10, mix(c, '#FFFFFF', 0.82)) + R(x + 28, 452, 44, 44, 12, c) + R(x + 42, 466, 16, 16, 4, '#fff', 'opacity=".9"')
    s += T(x + 20, 560, title, 15, INK, 700) + T(x + 20, 582, lessons, 12, MUTED)
    s += bar(x + 20, 610, cw - 90, '#EEF2F7', 8) + bar(x + 20, 610, ((cw - 90) * pct) / 100, c, 8) + T(x + cw - 20, 618, `${pct}%`, 12, INK, 700, 'text-anchor="end"')
    s += T(x + 20, 644, pct === 100 ? 'Completed' : 'In progress', 11, pct === 100 ? '#15803D' : '#64748B', 600)
  })
  s += card(x0, 684, 1076, 124) + T(x0 + 24, 716, 'Weekly learning activity', 15, INK, 700) + T(x0 + 24, 738, '6h 40m this week', 12, MUTED)
  ;['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].forEach((d, i) => {
    const h = [34, 52, 28, 60, 44, 20, 38][i]
    const x = x0 + 420 + i * 88
    s += R(x, 790 - h, 40, h, 6, i === 3 ? t.a : t.mid) + T(x + 20, 804, d, 10, MUTED, 600, 'text-anchor="middle"')
  })
  return s
}

/* ------------------------------------------------------------------ */
/* Mobile                                                              */
/* ------------------------------------------------------------------ */
function phoneScreen(kind, t, p) {
  const W = 316
  let s = R(0, 0, W, 676, 0, '#F8FAFC')
  s += T(28, 30, '9:41', 14, INK, 700) + R(250, 20, 22, 11, 3, INK) + R(276, 20, 14, 11, 3, INK, 'opacity=".4"')
  const tabBar = () => {
    let b = R(0, 604, W, 72, 0, '#fff') + R(0, 604, W, 1, 0, LINE)
    for (let i = 0; i < 4; i++) {
      const x = 40 + i * 78
      b += R(x - 11, 622, 22, 22, 6, i === 0 ? t.a : '#CBD5E1')
      b += bar(x - 14, 652, 28, i === 0 ? t.a : '#E2E8F0', 5)
    }
    return b
  }
  if (kind === 'home') {
    s += T(24, 76, p.greeting, 13, MUTED) + T(24, 100, p.name, 20, INK, 800) + C(284, 86, 18, t.mid)
    s += `<defs><linearGradient id="pc" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.a}"/><stop offset="1" stop-color="${t.dark}"/></linearGradient></defs>`
    s += R(20, 120, 276, 140, 18, 'url(#pc)') + C(270, 130, 60, '#FFFFFF', 'opacity=".1"')
    s += T(40, 152, p.cardTitle, 12, '#FFFFFF', 500, 'opacity=".85"') + T(40, 190, p.cardValue, 28, '#fff', 800) + T(40, 214, p.cardSub, 12, '#FFFFFF', 500, 'opacity=".85"')
    s += R(40, 226, 92, 22, 11, '#FFFFFF', 'opacity=".2"') + T(86, 241, p.cardCta ?? 'View details', 10, '#fff', 600, 'text-anchor="middle"')
    p.actions.forEach((a, i) => {
      const x = 20 + i * 71
      s += R(x, 280, 63, 63, 16, '#fff', `stroke="${LINE}"`) + R(x + 20, 292, 23, 23, 7, i === 0 ? t.a : t.soft) + T(x + 31.5, 334, a, 10, TEXT, 600, 'text-anchor="middle"')
    })
    s += T(24, 380, p.listTitle, 15, INK, 700) + T(292, 380, 'See all', 12, t.a, 600, 'text-anchor="end"')
    p.items.slice(0, 3).forEach((it, i) => {
      const y = 396 + i * 68
      s += R(20, y, 276, 58, 14, '#fff', `stroke="${LINE}"`) + R(32, y + 11, 36, 36, 10, mix(PALETTE[i], '#FFFFFF', 0.75))
      s += T(80, y + 26, it.title, 13, INK, 600) + T(80, y + 44, it.sub, 11, MUTED) + T(284, y + 34, it.value, 12, INK, 700, 'text-anchor="end"')
    })
    s += tabBar()
  } else if (kind === 'list') {
    s += T(24, 84, p.listTitle, 22, INK, 800)
    s += R(20, 104, 276, 44, 12, '#fff', `stroke="${LINE}"`) + C(42, 126, 6, 'none', `stroke="${MUTED}" stroke-width="2"`) + T(58, 131, p.searchHint ?? 'Search…', 13, MUTED)
    let cx = 20
    p.chips.forEach((c, i) => {
      const w = c.length * 7 + 26
      s += R(cx, 162, w, 30, 15, i === 0 ? t.a : '#fff', i === 0 ? '' : `stroke="${LINE}"`) + T(cx + w / 2, 182, c, 11, i === 0 ? '#fff' : TEXT, 600, 'text-anchor="middle"')
      cx += w + 8
    })
    p.items.forEach((it, i) => {
      const y = 210 + i * 96
      s += R(20, y, 276, 84, 16, '#fff', `stroke="${LINE}"`) + R(32, y + 12, 60, 60, 12, mix(PALETTE[(i + 2) % PALETTE.length], '#FFFFFF', 0.7))
      s += C(62, y + 42, 14, PALETTE[(i + 2) % PALETTE.length], 'opacity=".8"')
      s += T(106, y + 32, it.title, 13, INK, 700) + T(106, y + 52, it.sub, 11, MUTED) + T(106, y + 72, it.value, 12, t.a, 700)
      const [b, f] = statusColor(it.status ?? 'Active')
      const w = (it.status ?? 'Active').length * 6.4 + 18
      s += R(284 - w, y + 14, w, 20, 10, b) + T(284 - w / 2, y + 28, it.status ?? 'Active', 10, f, 600, 'text-anchor="middle"')
    })
    s += tabBar()
  } else if (kind === 'detail') {
    s += `<defs><linearGradient id="dg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="${t.mid}"/><stop offset="1" stop-color="${t.a}"/></linearGradient></defs>`
    s += R(0, 44, W, 230, 0, 'url(#dg)') + C(220, 140, 80, '#FFFFFF', 'opacity=".15"') + C(110, 190, 56, '#FFFFFF', 'opacity=".2"')
    s += C(40, 76, 16, '#FFFFFF', 'opacity=".9"') + C(276, 76, 16, '#FFFFFF', 'opacity=".9"')
    s += R(0, 254, W, 422, 26, '#FFFFFF')
    s += T(24, 298, p.detailTitle, 20, INK, 800) + T(24, 322, p.detailSub, 12, MUTED)
    for (let k = 0; k < 5; k++) s += star(30 + k * 17, 346, 6.5, '#F59E0B')
    s += T(120, 351, p.detailRating ?? '4.9 · 128 reviews', 11, TEXT, 600)
    p.detailRows.forEach(([a, b], i) => {
      const y = 380 + i * 50
      s += R(24, y, 268, 40, 10, '#F8FAFC') + R(36, y + 10, 20, 20, 6, t.soft) + T(66, y + 25, a, 12, MUTED, 500) + T(280, y + 25, b, 12, INK, 700, 'text-anchor="end"')
    })
    s += R(24, 596, 268, 52, 14, t.a) + T(158, 628, p.cta, 15, '#fff', 700, 'text-anchor="middle"')
  } else if (kind === 'map') {
    s += R(0, 44, W, 632, 0, '#E8F0EA')
    for (let i = 0; i < 7; i++) s += R(-20, 80 + i * 90, 360, 14, 0, '#FFFFFF', `transform="rotate(${i % 2 ? 8 : -6} 158 ${80 + i * 90})"`)
    for (let i = 0; i < 4; i++) s += R(30 + i * 85, 44, 12, 632, 0, '#FFFFFF')
    s += R(200, 120, 90, 70, 8, '#D1E7D6') + R(30, 300, 110, 80, 8, '#D1E7D6')
    s += `<path d="M70,520 C90,430 180,450 170,360 S240,250 250,160" fill="none" stroke="${t.a}" stroke-width="6" stroke-linecap="round" stroke-dasharray="2 12"/>`
    s += C(70, 520, 12, '#fff', `stroke="${t.a}" stroke-width="4"`) + C(250, 160, 16, t.a) + C(250, 160, 6, '#fff')
    s += C(170, 360, 18, '#FFFFFF') + R(160, 350, 20, 20, 5, INK)
    s += R(20, 60, 276, 44, 12, '#fff') + C(42, 82, 6, 'none', `stroke="${MUTED}" stroke-width="2"`) + T(58, 87, p.mapSearch ?? 'Search destination', 13, MUTED)
    s += R(12, 460, 292, 204, 24, '#fff', `stroke="${LINE}"`) + R(138, 472, 40, 5, 2.5, '#CBD5E1')
    s += T(32, 512, p.sheetTitle, 16, INK, 800) + T(32, 534, p.sheetSub, 12, MUTED)
    s += R(214, 494, 74, 46, 12, t.soft) + T(251, 514, p.eta ?? '12 min', 13, t.a, 800, 'text-anchor="middle"') + T(251, 530, 'ETA', 10, t.a, 600, 'text-anchor="middle"')
    s += R(32, 552, 252, 1, 0, LINE) + C(52, 584, 18, t.mid) + T(80, 580, p.driver ?? 'Kasun Jayawardena', 13, INK, 700) + T(80, 598, p.vehicle ?? 'Truck · WP KA-4521', 11, MUTED)
    s += C(262, 586, 16, t.a) + R(32, 612, 252, 40, 12, INK) + T(158, 637, p.cta, 13, '#fff', 700, 'text-anchor="middle"')
  } else if (kind === 'calendar') {
    s += T(24, 84, p.calTitle ?? 'Book appointment', 20, INK, 800) + T(24, 108, p.calSub ?? 'December 2026', 13, MUTED)
    ;['Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa', 'Su'].forEach((d, i) => {
      const x = 20 + i * 40
      const sel = i === 2
      s += R(x, 124, 34, 60, 12, sel ? t.a : '#fff', sel ? '' : `stroke="${LINE}"`) + T(x + 17, 146, d, 10, sel ? '#fff' : MUTED, 600, 'text-anchor="middle"') + T(x + 17, 170, String(7 + i), 15, sel ? '#fff' : INK, 700, 'text-anchor="middle"')
    })
    s += R(20, 204, 276, 84, 16, '#fff', `stroke="${LINE}"`) + C(60, 246, 24, t.mid)
    s += T(96, 238, p.doctor ?? 'Dr. Nadeesha Fernando', 14, INK, 700) + T(96, 258, p.speciality ?? 'Cardiologist · City Hospital', 11, MUTED)
    s += T(24, 320, 'Available slots', 14, INK, 700)
    ;['09:00', '09:30', '10:00', '10:30', '11:30', '14:00', '15:00', '16:30', '17:00'].forEach((tm, i) => {
      const x = 20 + (i % 3) * 94
      const y = 336 + Math.floor(i / 3) * 52
      const sel = i === 4
      const dis = i === 1 || i === 6
      s += R(x, y, 86, 42, 12, sel ? t.a : dis ? '#F1F5F9' : '#fff', sel || dis ? '' : `stroke="${LINE}"`) + T(x + 43, y + 26, tm, 13, sel ? '#fff' : dis ? '#CBD5E1' : INK, 600, 'text-anchor="middle"')
    })
    s += R(20, 508, 276, 64, 14, t.soft) + T(36, 534, 'Consultation fee', 12, '#64748B') + T(36, 556, p.fee ?? 'Rs. 3,500', 16, INK, 800)
    s += R(24, 596, 268, 52, 14, t.a) + T(158, 628, p.cta, 15, '#fff', 700, 'text-anchor="middle"')
  }
  return s
}

function phone(x, y, scale, kind, t, p, id) {
  return `<g transform="translate(${x},${y}) scale(${scale})">
<g filter="url(#pshadow)">${R(0, 0, 340, 700, 52, '#0B1020')}</g>
${R(3, 3, 334, 694, 50, 'none', 'stroke="#334155" stroke-width="2"')}
<clipPath id="scr${id}"><rect x="12" y="12" width="316" height="676" rx="42"/></clipPath>
<g clip-path="url(#scr${id})"><g transform="translate(12,12)">${phoneScreen(kind, t, p)}</g></g>
${R(125, 22, 90, 26, 13, '#0B1020')}
</g>`
}

function mobileComposition(t, p, screens, dark) {
  const base = dark ? '#0B1124' : mix(t.a, '#FFFFFF', 0.92)
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1600" height="1000" viewBox="0 0 1600 1000">
<defs>
<radialGradient id="mg" cx="50%" cy="40%" r="65%"><stop offset="0" stop-color="${t.a}" stop-opacity="${dark ? 0.5 : 0.3}"/><stop offset="1" stop-color="${t.a}" stop-opacity="0"/></radialGradient>
<filter id="pshadow" x="-20%" y="-10%" width="140%" height="130%"><feDropShadow dx="0" dy="30" stdDeviation="28" flood-color="#020617" flood-opacity="${dark ? 0.6 : 0.25}"/></filter>
<pattern id="dots" width="28" height="28" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1.4" fill="${dark ? '#FFFFFF' : t.a}" opacity="${dark ? 0.07 : 0.12}"/></pattern>
</defs>
<rect width="1600" height="1000" fill="${base}"/><rect width="1600" height="1000" fill="url(#dots)"/><rect width="1600" height="1000" fill="url(#mg)"/>
${phone(265, 175, 0.9, screens[0], t, p, 'a')}
${phone(1029, 175, 0.9, screens[2], t, p, 'c')}
${phone(630, 115, 1, screens[1], t, p, 'b')}
</svg>`
}

/* ------------------------------------------------------------------ */
/* Project mockup data                                                 */
/* ------------------------------------------------------------------ */
const PROJECTS = [
  {
    slug: 'helamart', accent: '#16A34A', kind: 'store', app: 'HelaMart', url: 'helamart.app',
    links: ['Home', 'Groceries', 'Household', 'Offers', 'Orders'],
    heroTag: 'Free delivery over Rs. 5,000', heroTitle: ['Fresh groceries,', 'delivered to your door'],
    heroSub: 'Shop thousands of products from trusted local suppliers.',
    categories: ['Vegetables', 'Fruits', 'Dairy & Eggs', 'Bakery', 'Beverages', 'Household', 'Personal Care'],
    products: [
      { name: 'Organic Carrots', sub: '500 g · Farm fresh', price: 'Rs. 320', color: '#F97316', badge: '-15%' },
      { name: 'Red Apples', sub: '1 kg · Imported', price: 'Rs. 890', color: '#EF4444' },
      { name: 'Fresh Milk', sub: '1 L · Full cream', price: 'Rs. 450', color: '#3B82F6' },
      { name: 'Wholemeal Bread', sub: '450 g · Baked today', price: 'Rs. 380', color: '#D97706', badge: 'New' },
      { name: 'Ceylon Green Tea', sub: '50 tea bags', price: 'Rs. 760', color: '#22C55E' },
    ],
    nav: ['Dashboard', 'Orders', 'Products', 'Customers', 'Inventory', 'Payments', 'Finance', 'Settings'],
    title: 'Store Overview', subtitle: 'Welcome back, here is today’s summary',
    kpis: [
      { label: 'Revenue today', value: 'Rs. 1.24M', delta: '+12.4%' },
      { label: 'Orders', value: '1,284', delta: '+8.1%' },
      { label: 'Avg. basket', value: 'Rs. 3,420', delta: '+3.2%' },
      { label: 'Delivery riders', value: '86', delta: '-2.1%' },
    ],
    chartTitle: 'Sales revenue', donutTitle: 'Sales by department', donutCenter: '24.8K',
    donut: [['Fresh produce', 38], ['Groceries', 27], ['Household', 21], ['Other', 14]],
    tableTitle: 'Recent orders', tableSub: 'Manage and fulfil customer orders', entity: 'orders', entitySingular: 'order',
    filters: ['All', 'Processing', 'Delivered', 'Cancelled'],
    columns: ['Customer', 'Order ID', 'Items', 'Status', 'Total'],
    rows: [
      ['Dilini Perera', '#HM-20481', '14 items', 'Delivered', 'Rs. 8,450'],
      ['Ruwan Silva', '#HM-20480', '6 items', 'Processing', 'Rs. 3,120'],
      ['Ayesha Khan', '#HM-20479', '22 items', 'Delivered', 'Rs. 12,980'],
      ['Tharindu Wick', '#HM-20478', '3 items', 'Cancelled', 'Rs. 1,240'],
      ['Nimali Fernando', '#HM-20477', '9 items', 'In transit', 'Rs. 5,760'],
      ['Kevin Dias', '#HM-20476', '11 items', 'Delivered', 'Rs. 6,330'],
      ['Shalini Raj', '#HM-20475', '5 items', 'Pending', 'Rs. 2,870'],
    ],
    mobile: {
      screens: ['home', 'list', 'detail'], greeting: 'Good morning,', name: 'Dilini 👋', cardTitle: 'Weekly savings', cardValue: 'Rs. 2,460', cardSub: 'You saved 12% with member offers',
      actions: ['Fruits', 'Veggies', 'Dairy', 'Offers'], listTitle: 'Fresh picks', searchHint: 'Search groceries…', chips: ['All', 'Fruits', 'Veggies', 'Dairy'],
      items: [
        { title: 'Red Apples', sub: '1 kg · Imported', value: 'Rs. 890', status: 'In stock' },
        { title: 'Organic Carrots', sub: '500 g · Local farm', value: 'Rs. 320', status: 'In stock' },
        { title: 'Fresh Milk', sub: '1 L · Full cream', value: 'Rs. 450', status: 'Low stock' },
        { title: 'Ceylon Green Tea', sub: '50 bags', value: 'Rs. 760', status: 'In stock' },
      ],
      detailTitle: 'Red Apples', detailSub: 'Imported · Crisp and sweet', detailRows: [['Weight', '1 kg'], ['Origin', 'Imported'], ['Delivery', 'Today, 4–6 PM'], ['Price', 'Rs. 890']], cta: 'Add to cart',
    },
  },
  {
    slug: 'wedding-directory', accent: '#E11D48', kind: 'directory', app: 'Forever Wed', url: 'foreverwed.app',
    links: ['Vendors', 'Venues', 'Inspiration', 'Planning Tools'],
    heroTag: 'PLAN WITH CONFIDENCE', heroTitle: 'Find trusted wedding professionals', heroSub: 'Compare verified photographers, venues, decorators and more in one place.',
    searchFields: [['CATEGORY', 'Photographers'], ['LOCATION', 'Colombo'], ['WEDDING DATE', '14 Feb 2027']],
    listTitle: 'Top-rated vendors', listSub: 'Handpicked professionals with excellent reviews',
    tabs: ['All', 'Photography', 'Venues', 'Decor'],
    vendors: [
      { tag: 'Photography', name: 'Lumière Studios', location: 'Colombo 07', rating: '4.9', reviews: 214, price: 'From Rs. 185,000' },
      { tag: 'Venue', name: 'The Grand Orchid', location: 'Mount Lavinia', rating: '4.8', reviews: 167, price: 'From Rs. 950,000' },
      { tag: 'Decor', name: 'Bloom & Petal', location: 'Kandy', rating: '4.9', reviews: 98, price: 'From Rs. 120,000' },
      { tag: 'Bridal', name: 'Ivory Atelier', location: 'Negombo', rating: '4.7', reviews: 143, price: 'From Rs. 75,000' },
    ],
    nav: ['Dashboard', 'Vendors', 'Inquiries', 'Bookings', 'Reviews', 'Analytics', 'Payments', 'Settings'],
    title: 'Vendor Dashboard', subtitle: 'Lumière Studios',
    kpis: [
      { label: 'Profile views', value: '18,420', delta: '+22.4%' },
      { label: 'New inquiries', value: '312', delta: '+14.0%' },
      { label: 'Confirmed bookings', value: '48', delta: '+9.3%' },
      { label: 'Avg. rating', value: '4.9', delta: '+0.2' },
    ],
    chartTitle: 'Inquiries over time', donutTitle: 'Inquiry sources', donutCenter: '312',
    donut: [['Search', 44], ['Featured listing', 26], ['Social media', 18], ['Referrals', 12]],
    tableTitle: 'Vendor listings', tableSub: 'Review and approve vendor profiles', entity: 'vendors', entitySingular: 'vendor',
    filters: ['All', 'Approved', 'In review', 'Rejected'],
    columns: ['Vendor', 'Category', 'Location', 'Status', 'Rating'],
    rows: [
      ['Lumière Studios', 'Photography', 'Colombo', 'Approved', '4.9 ★'],
      ['The Grand Orchid', 'Venue', 'Mount Lavinia', 'Approved', '4.8 ★'],
      ['Bloom & Petal', 'Decoration', 'Kandy', 'In review', '4.9 ★'],
      ['Ivory Atelier', 'Bridal wear', 'Negombo', 'Approved', '4.7 ★'],
      ['Rhythm Beats', 'Music & DJ', 'Galle', 'Pending', '4.6 ★'],
      ['Sweet Layers', 'Cakes', 'Colombo', 'Approved', '4.8 ★'],
      ['Silver Lens', 'Videography', 'Kurunegala', 'Rejected', '4.1 ★'],
    ],
    mobile: {
      screens: ['home', 'list', 'detail'], greeting: 'Your big day in', name: '68 days 💍', cardTitle: 'Planning progress', cardValue: '72%', cardSub: '18 of 25 checklist tasks done', cardCta: 'Open checklist',
      actions: ['Venues', 'Photo', 'Decor', 'Budget'], listTitle: 'Saved vendors', searchHint: 'Search vendors…', chips: ['All', 'Venues', 'Photo', 'Decor'],
      items: [
        { title: 'Lumière Studios', sub: 'Photography · Colombo', value: 'Rs. 185,000', status: 'Verified' },
        { title: 'The Grand Orchid', sub: 'Venue · Mt. Lavinia', value: 'Rs. 950,000', status: 'Verified' },
        { title: 'Bloom & Petal', sub: 'Decor · Kandy', value: 'Rs. 120,000', status: 'Pending' },
        { title: 'Ivory Atelier', sub: 'Bridal · Negombo', value: 'Rs. 75,000', status: 'Verified' },
      ],
      detailTitle: 'Lumière Studios', detailSub: 'Wedding photography · Colombo 07', detailRows: [['Packages', 'From Rs. 185,000'], ['Experience', '9 years'], ['Response time', '< 2 hours'], ['Availability', '14 Feb 2027']], cta: 'Send inquiry',
    },
  },
  {
    slug: 'hr-management-system', accent: '#4F46E5', kind: 'dashboard', app: 'PeopleCore', url: 'peoplecore.app/dashboard',
    nav: ['Dashboard', 'Employees', 'Attendance', 'Leave', 'Payroll', 'Recruitment', 'Performance', 'Settings'],
    title: 'HR Dashboard', subtitle: 'Workforce overview · December 2026',
    kpis: [
      { label: 'Total employees', value: '1,248', delta: '+4.2%' },
      { label: 'Present today', value: '1,163', delta: '+1.8%' },
      { label: 'On leave', value: '42', delta: '-6.5%' },
      { label: 'Open positions', value: '18', delta: '+3' },
    ],
    chartTitle: 'Attendance rate', donutTitle: 'Headcount by department', donutCenter: '1,248',
    donut: [['Operations', 36], ['Engineering', 28], ['Sales', 22], ['Admin', 14]],
    tableTitle: 'Employee directory', tableSub: 'Manage employee records and roles', entity: 'employees', entitySingular: 'employee',
    filters: ['All', 'Active', 'On leave', 'Probation'],
    columns: ['Employee', 'Department', 'Role', 'Status', 'Joined'],
    rows: [
      ['Sarah Mendis', 'Engineering', 'Senior Developer', 'Active', 'Mar 2021'],
      ['Imran Hassan', 'Finance', 'Accountant', 'Active', 'Jan 2023'],
      ['Priya Nair', 'Human Resources', 'HR Executive', 'On leave', 'Aug 2022'],
      ['Daniel Costa', 'Sales', 'Account Manager', 'Active', 'Jun 2020'],
      ['Meera Joseph', 'Operations', 'Team Lead', 'Probation', 'Oct 2026'],
      ['Chamara Bandara', 'Engineering', 'QA Engineer', 'Active', 'Feb 2024'],
      ['Lisa Wong', 'Marketing', 'Designer', 'Active', 'Nov 2022'],
    ],
    barTitle: 'Payroll cost by month', lineTitle: 'Hiring pipeline', breakdownTitle: 'Leave by type', tip: '+12 hires',
    mobile: {
      screens: ['home', 'calendar', 'list'], greeting: 'Hello,', name: 'Sarah Mendis', cardTitle: 'Checked in at', cardValue: '08:52 AM', cardSub: 'Working hours today: 6h 14m', cardCta: 'Check out',
      actions: ['Leave', 'Payslip', 'Team', 'Tasks'], listTitle: 'Leave requests', searchHint: 'Search requests…', chips: ['All', 'Pending', 'Approved'],
      items: [
        { title: 'Annual leave', sub: '22 – 26 Dec · 5 days', value: 'Priya Nair', status: 'Pending' },
        { title: 'Sick leave', sub: '10 Dec · 1 day', value: 'Daniel Costa', status: 'Approved' },
        { title: 'Casual leave', sub: '15 Dec · 1 day', value: 'Lisa Wong', status: 'Approved' },
        { title: 'Work from home', sub: '18 Dec · 1 day', value: 'Imran Hassan', status: 'Pending' },
      ],
      calTitle: 'Apply for leave', calSub: 'December 2026', doctor: 'Annual leave balance', speciality: '14 days remaining', fee: '1 day selected', cta: 'Submit request',
    },
  },
  {
    slug: 'erp-management-system', accent: '#2563EB', kind: 'dashboard', sidebarDark: true, app: 'Unify ERP', url: 'unify-erp.app/overview',
    nav: ['Overview', 'Sales', 'Purchasing', 'Inventory', 'Manufacturing', 'Accounting', 'Reports', 'Settings'],
    title: 'Business Overview', subtitle: 'All branches · Q4 2026',
    kpis: [
      { label: 'Net sales', value: '$2.84M', delta: '+11.6%' },
      { label: 'Purchase orders', value: '642', delta: '+5.4%' },
      { label: 'Stock value', value: '$918K', delta: '-1.9%' },
      { label: 'Gross margin', value: '34.2%', delta: '+2.1%' },
    ],
    chartTitle: 'Revenue vs. target', donutTitle: 'Revenue by branch', donutCenter: '$2.8M',
    donut: [['Colombo', 41], ['Kandy', 24], ['Galle', 20], ['Online', 15]],
    tableTitle: 'Purchase orders', tableSub: 'Track supplier orders and deliveries', entity: 'purchase orders', entitySingular: 'order',
    filters: ['All', 'Approved', 'Pending', 'Delayed'],
    columns: ['Supplier', 'PO number', 'Warehouse', 'Status', 'Amount'],
    rows: [
      ['Apex Industrial', 'PO-10482', 'Central WH', 'Approved', '$48,200'],
      ['Nova Packaging', 'PO-10481', 'Kandy WH', 'Pending', '$12,940'],
      ['Prime Metals', 'PO-10480', 'Central WH', 'Delivered', '$86,500'],
      ['GreenLeaf Supplies', 'PO-10479', 'Galle WH', 'Delayed', '$7,320'],
      ['Orion Electronics', 'PO-10478', 'Central WH', 'Approved', '$31,780'],
      ['Delta Logistics', 'PO-10477', 'Kandy WH', 'Delivered', '$5,610'],
      ['Summit Chemicals', 'PO-10476', 'Galle WH', 'Pending', '$19,400'],
    ],
    barTitle: 'Sales by month', lineTitle: 'Production output', breakdownTitle: 'Inventory by category', tip: '+9.4%',
    mobile: {
      screens: ['home', 'list', 'detail'], greeting: 'Good afternoon,', name: 'Operations', cardTitle: 'Today’s sales', cardValue: '$84,320', cardSub: '+11.6% compared with yesterday',
      actions: ['Sales', 'Stock', 'POs', 'Reports'], listTitle: 'Approvals', searchHint: 'Search documents…', chips: ['All', 'POs', 'Invoices', 'Transfers'],
      items: [
        { title: 'PO-10481', sub: 'Nova Packaging', value: '$12,940', status: 'Pending' },
        { title: 'INV-55021', sub: 'Orion Electronics', value: '$31,780', status: 'Approved' },
        { title: 'TR-2210', sub: 'Central → Kandy', value: '420 units', status: 'In transit' },
        { title: 'PO-10476', sub: 'Summit Chemicals', value: '$19,400', status: 'Pending' },
      ],
      detailTitle: 'PO-10481', detailSub: 'Nova Packaging · Kandy warehouse', detailRating: 'Preferred supplier', detailRows: [['Items', '18 line items'], ['Requested by', 'Procurement'], ['Due date', '18 Dec 2026'], ['Total', '$12,940']], cta: 'Approve order',
    },
  },
  {
    slug: 'finance-management-portal', accent: '#0D9488', kind: 'dashboard', sidebarDark: false, app: 'LedgerOne', url: 'ledgerone.app/finance',
    nav: ['Dashboard', 'Transactions', 'Invoices', 'Expenses', 'Budgets', 'Reports', 'Tax', 'Settings'],
    title: 'Financial Overview', subtitle: 'Fiscal year 2026',
    kpis: [
      { label: 'Total revenue', value: '$4.62M', delta: '+14.8%' },
      { label: 'Operating expenses', value: '$2.91M', delta: '-3.6%' },
      { label: 'Net profit', value: '$1.71M', delta: '+21.2%' },
      { label: 'Cash on hand', value: '$842K', delta: '+6.4%' },
    ],
    chartTitle: 'Cash flow', donutTitle: 'Expense breakdown', donutCenter: '$2.9M',
    donut: [['Payroll', 46], ['Operations', 24], ['Marketing', 17], ['Other', 13]],
    tableTitle: 'Invoices', tableSub: 'Monitor receivables and payment status', entity: 'invoices', entitySingular: 'invoice',
    filters: ['All', 'Paid', 'Pending', 'Overdue'],
    columns: ['Client', 'Invoice', 'Due date', 'Status', 'Amount'],
    rows: [
      ['Horizon Retail', 'INV-3091', '12 Dec 2026', 'Paid', '$24,500'],
      ['Bluewave Hotels', 'INV-3090', '18 Dec 2026', 'Pending', '$18,200'],
      ['Crest Logistics', 'INV-3089', '02 Dec 2026', 'Overdue', '$9,870'],
      ['Maple Healthcare', 'INV-3088', '28 Nov 2026', 'Paid', '$42,000'],
      ['Vertex Builders', 'INV-3087', '22 Dec 2026', 'Pending', '$15,640'],
      ['Sunrise Foods', 'INV-3086', '20 Nov 2026', 'Paid', '$6,300'],
      ['Atlas Motors', 'INV-3085', '30 Nov 2026', 'Overdue', '$11,450'],
    ],
    barTitle: 'Income vs. expenses', lineTitle: 'Profit trend', breakdownTitle: 'Budget utilisation', tip: '+21%',
    mobile: {
      screens: ['home', 'list', 'detail'], greeting: 'Welcome back,', name: 'Finance Team', cardTitle: 'Available balance', cardValue: '$842,190', cardSub: 'Across 4 business accounts', cardCta: 'Transfer',
      actions: ['Pay', 'Invoice', 'Expense', 'Reports'], listTitle: 'Recent transactions', searchHint: 'Search transactions…', chips: ['All', 'Income', 'Expenses'],
      items: [
        { title: 'Horizon Retail', sub: 'Invoice INV-3091', value: '+$24,500', status: 'Paid' },
        { title: 'Office rent', sub: 'Operations', value: '-$8,200', status: 'Completed' },
        { title: 'Crest Logistics', sub: 'Invoice INV-3089', value: '$9,870', status: 'Overdue' },
        { title: 'Cloud services', sub: 'Technology', value: '-$1,420', status: 'Completed' },
      ],
      detailTitle: 'INV-3090', detailSub: 'Bluewave Hotels · Due 18 Dec', detailRating: 'Client since 2021', detailRows: [['Issued', '18 Nov 2026'], ['Payment terms', 'Net 30'], ['Tax', '$1,820'], ['Total', '$18,200']], cta: 'Send reminder',
    },
  },
  {
    slug: 'ai-management-assistant', accent: '#7C3AED', kind: 'chat', app: 'Cortex AI', url: 'cortex-ai.app/assistant',
    title: 'Business Assistant',
    history: ['Weekly sales summary', 'Low stock forecast', 'Staff overtime report', 'Q4 budget variance', 'Customer churn risks', 'Draft supplier email'],
    prompt1: 'Summarise this week’s sales performance by region.',
    answerTitle: 'Here’s your weekly sales summary across all regions:',
    chartLabel: 'Revenue by region (this week)',
    bullets: ['Western region up 18% driven by online orders', 'Two products are projected to run out within 5 days', 'Recommend reallocating stock from Central warehouse'],
    prompt2: 'Create a purchase order for the low-stock items.',
    suggestions: ['Forecast next month', 'Compare with last year', 'Export as PDF'],
    insights: [['Revenue this week', '$312K', '+18.2%'], ['Stock-out risk', '7 items', '-3'], ['Pending approvals', '12', '+4']],
    actions: ['Approve 3 purchase orders', 'Review overtime anomalies', 'Follow up overdue invoices'],
    nav: ['Assistant', 'Automations', 'Knowledge base', 'Data sources', 'Reports', 'Usage', 'Team', 'Settings'],
    sidebarDark: true,
    kpis: [
      { label: 'Questions answered', value: '8,942', delta: '+31%' },
      { label: 'Automations run', value: '1,206', delta: '+17%' },
      { label: 'Hours saved', value: '486', delta: '+24%' },
      { label: 'Avg. response', value: '1.8s', delta: '-0.4s' },
    ],
    donut: [['Sales queries', 34], ['Inventory', 27], ['Finance', 23], ['HR', 16]],
    tableTitle: 'Automation workflows', tableSub: 'Scheduled and event-driven automations', entity: 'workflows', entitySingular: 'workflow',
    filters: ['All', 'Active', 'Scheduled', 'Failed'],
    columns: ['Workflow', 'Trigger', 'Last run', 'Status', 'Runs'],
    rows: [
      ['Daily Sales Digest', 'Every day 8 AM', '2 hours ago', 'Active', '342'],
      ['Low Stock Alert', 'Stock < threshold', '14 min ago', 'Active', '1,028'],
      ['Invoice Reminder', 'Invoice overdue', '1 day ago', 'Scheduled', '216'],
      ['Leave Summary', 'Every Monday', '3 days ago', 'Active', '48'],
      ['Supplier Sync', 'Every 6 hours', '5 hours ago', 'Failed', '730'],
      ['Churn Prediction', 'Weekly', '6 days ago', 'Active', '52'],
      ['Expense Classifier', 'New expense', '32 min ago', 'Active', '2,410'],
    ],
    barTitle: 'Assistant usage by month', lineTitle: 'Time saved (hours)', breakdownTitle: 'Queries by topic', tip: '+486 h',
    mobile: {
      screens: ['home', 'list', 'detail'], greeting: 'Good morning,', name: 'Operations', cardTitle: 'Today’s AI briefing', cardValue: '5 insights', cardSub: '2 need your attention', cardCta: 'Read briefing',
      actions: ['Ask', 'Reports', 'Alerts', 'Tasks'], listTitle: 'Smart alerts', searchHint: 'Ask anything…', chips: ['All', 'Sales', 'Stock', 'Finance'],
      items: [
        { title: 'Stock-out risk', sub: '7 items within 5 days', value: 'Inventory', status: 'Review' },
        { title: 'Sales spike', sub: 'Western region +18%', value: 'Sales', status: 'Done' },
        { title: 'Overdue invoices', sub: '3 clients · $28.4K', value: 'Finance', status: 'Pending' },
        { title: 'Overtime anomaly', sub: 'Warehouse team', value: 'HR', status: 'Review' },
      ],
      detailTitle: 'Stock-out forecast', detailSub: 'Generated by Cortex AI · 2 min ago', detailRating: 'Confidence: high', detailRows: [['Items at risk', '7 products'], ['Earliest stock-out', '12 Dec'], ['Suggested reorder', '1,240 units'], ['Est. cost', '$18,600']], cta: 'Create purchase order',
    },
  },
  {
    slug: 'learning-management-application', accent: '#D97706', kind: 'lms', app: 'Learnly', url: 'learnly.app/learn',
    nav: ['Dashboard', 'My courses', 'Live classes', 'Assignments', 'Quizzes', 'Certificates', 'Messages', 'Settings'],
    title: 'My Learning', subtitle: 'Keep up the great progress, Nethmi!', user: 'Nethmi Silva', role: 'Student',
    featured: ['Full-Stack Web Development', 'with Vue & Node.js', 'Module 6 · Building REST APIs'],
    sessions: [['10', 'DEC', 'Live Q&A: Vue Router', '10:00 AM · 45 min'], ['12', 'DEC', 'Database design workshop', '02:00 PM · 1 h'], ['15', 'DEC', 'Mid-term assessment', '09:00 AM · 90 min']],
    courses: [['UI/UX Fundamentals', '24 lessons · 6h 20m', 82], ['Python for Data Analysis', '32 lessons · 9h 10m', 45], ['Project Management Basics', '18 lessons · 4h 45m', 100]],
    kpis: [
      { label: 'Active learners', value: '3,842', delta: '+16.4%' },
      { label: 'Course completions', value: '1,127', delta: '+9.8%' },
      { label: 'Avg. quiz score', value: '81%', delta: '+3.1%' },
      { label: 'Live sessions', value: '64', delta: '+12' },
    ],
    donut: [['Technology', 42], ['Business', 26], ['Design', 19], ['Languages', 13]],
    tableTitle: 'Courses', tableSub: 'Create and manage course content', entity: 'courses', entitySingular: 'course',
    filters: ['All', 'Published', 'Draft', 'Archived'],
    columns: ['Course', 'Instructor', 'Enrolled', 'Status', 'Rating'],
    rows: [
      ['Full-Stack Web Dev', 'Ravindu Perera', '842', 'Published', '4.8'],
      ['UI/UX Fundamentals', 'Anne Thomas', '615', 'Published', '4.9'],
      ['Python for Data', 'Kamal Rathnayake', '1,024', 'Published', '4.7'],
      ['Digital Marketing', 'Sofia Martins', '0', 'Draft', '—'],
      ['Business English', 'James Carter', '388', 'Published', '4.6'],
      ['Cloud Essentials', 'Hiruni Abey', '274', 'In review', '—'],
      ['Project Management', 'Mark Allen', '536', 'Published', '4.8'],
    ],
    barTitle: 'Enrolments by month', lineTitle: 'Completion rate', breakdownTitle: 'Enrolments by category', tip: '+9.8%',
    mobile: {
      screens: ['home', 'list', 'detail'], greeting: 'Hi Nethmi,', name: 'Ready to learn?', cardTitle: 'Learning streak', cardValue: '12 days 🔥', cardSub: 'You’re in the top 10% this week', cardCta: 'Continue',
      actions: ['Courses', 'Live', 'Quizzes', 'Certs'], listTitle: 'My courses', searchHint: 'Search courses…', chips: ['All', 'Ongoing', 'Completed'],
      items: [
        { title: 'Full-Stack Web Dev', sub: 'Module 6 of 10', value: '68% complete', status: 'In progress' },
        { title: 'UI/UX Fundamentals', sub: 'Module 9 of 11', value: '82% complete', status: 'In progress' },
        { title: 'Project Management', sub: 'Certificate earned', value: '100% complete', status: 'Completed' },
        { title: 'Python for Data', sub: 'Module 4 of 12', value: '45% complete', status: 'In progress' },
      ],
      detailTitle: 'UI/UX Fundamentals', detailSub: 'By Anne Thomas · 24 lessons', detailRows: [['Duration', '6h 20m'], ['Level', 'Beginner'], ['Next lesson', 'Prototyping'], ['Certificate', 'Included']], cta: 'Resume course',
    },
  },
  {
    slug: 'digital-marketplace', accent: '#EA580C', kind: 'store', app: 'Bazaario', url: 'bazaario.app',
    links: ['Explore', 'Categories', 'Deals', 'Sell', 'Help'],
    heroTag: 'Over 2,000 verified sellers', heroTitle: ['Discover unique products', 'from independent sellers'],
    heroSub: 'Handmade goods, electronics, fashion and digital downloads.',
    searchHint: 'Search products, brands and sellers…', categoryTitle: 'Browse categories', productTitle: 'Trending now',
    categories: ['Electronics', 'Fashion', 'Home & Living', 'Handmade', 'Digital', 'Beauty', 'Sports'],
    products: [
      { name: 'Wireless Earbuds Pro', sub: 'by SoundHub · ★ 4.8', price: '$59.00', color: '#6366F1', badge: 'Bestseller' },
      { name: 'Handwoven Tote Bag', sub: 'by CraftNest · ★ 4.9', price: '$34.50', color: '#D97706' },
      { name: 'Ceramic Mug Set', sub: 'by ClayWorks · ★ 4.7', price: '$27.00', color: '#0EA5E9' },
      { name: 'Smart Fitness Band', sub: 'by FitGear · ★ 4.6', price: '$45.99', color: '#10B981', badge: 'Deal' },
      { name: 'UI Icon Pack (Digital)', sub: 'by PixelCraft · ★ 5.0', price: '$12.00', color: '#EC4899' },
    ],
    nav: ['Dashboard', 'Products', 'Orders', 'Sellers', 'Payouts', 'Analytics', 'Disputes', 'Settings'],
    title: 'Marketplace Overview', subtitle: 'All sellers · last 30 days',
    kpis: [
      { label: 'Gross merchandise value', value: '$1.38M', delta: '+19.2%' },
      { label: 'Orders', value: '24,610', delta: '+12.7%' },
      { label: 'Active sellers', value: '2,148', delta: '+6.3%' },
      { label: 'Commission earned', value: '$96.4K', delta: '+18.0%' },
    ],
    chartTitle: 'Gross merchandise value', donutTitle: 'Sales by category', donutCenter: '24.6K',
    donut: [['Electronics', 35], ['Fashion', 28], ['Home & Living', 22], ['Other', 15]],
    tableTitle: 'Seller management', tableSub: 'Onboard, verify and manage sellers', entity: 'sellers', entitySingular: 'seller',
    filters: ['All', 'Verified', 'Pending', 'Suspended'],
    columns: ['Seller', 'Category', 'Products', 'Status', 'Sales'],
    rows: [
      ['SoundHub', 'Electronics', '128', 'Verified', '$84,200'],
      ['CraftNest', 'Handmade', '64', 'Verified', '$21,450'],
      ['ClayWorks', 'Home & Living', '42', 'Pending', '$9,870'],
      ['FitGear', 'Sports', '96', 'Verified', '$46,300'],
      ['PixelCraft', 'Digital', '210', 'Verified', '$18,920'],
      ['Urban Threads', 'Fashion', '175', 'In review', '$37,640'],
      ['GlowLab', 'Beauty', '58', 'Cancelled', '$2,110'],
    ],
    barTitle: 'Orders by month', lineTitle: 'New sellers', breakdownTitle: 'Revenue by category', tip: '+142',
    mobile: {
      screens: ['home', 'list', 'detail'], greeting: 'Welcome back,', name: 'Explore deals', cardTitle: 'Holiday sale', cardValue: 'Up to 40% off', cardSub: 'On 5,000+ products this week', cardCta: 'Shop now',
      actions: ['Tech', 'Fashion', 'Home', 'Digital'], listTitle: 'Trending now', searchHint: 'Search products…', chips: ['All', 'Tech', 'Fashion', 'Home'],
      items: [
        { title: 'Wireless Earbuds Pro', sub: 'SoundHub · ★ 4.8', value: '$59.00', status: 'In stock' },
        { title: 'Handwoven Tote Bag', sub: 'CraftNest · ★ 4.9', value: '$34.50', status: 'In stock' },
        { title: 'Ceramic Mug Set', sub: 'ClayWorks · ★ 4.7', value: '$27.00', status: 'Low stock' },
        { title: 'Smart Fitness Band', sub: 'FitGear · ★ 4.6', value: '$45.99', status: 'In stock' },
      ],
      detailTitle: 'Wireless Earbuds Pro', detailSub: 'Sold by SoundHub · Verified seller', detailRows: [['Battery', '32 hours'], ['Warranty', '1 year'], ['Shipping', 'Free · 2–4 days'], ['Price', '$59.00']], cta: 'Add to cart',
    },
  },
  {
    slug: 'medicare-connect', accent: '#0891B2', kind: 'mobile', app: 'MediCare Connect', url: 'medicare-connect.app/admin',
    nav: ['Dashboard', 'Appointments', 'Doctors', 'Patients', 'Prescriptions', 'Reports', 'Billing', 'Settings'],
    title: 'Clinic Dashboard', subtitle: 'City Medical Centre',
    kpis: [
      { label: 'Appointments today', value: '214', delta: '+9.4%' },
      { label: 'Doctors on duty', value: '28', delta: '+2' },
      { label: 'Avg. wait time', value: '11 min', delta: '-18%' },
      { label: 'Patient rating', value: '4.8', delta: '+0.1' },
    ],
    donut: [['Cardiology', 31], ['Paediatrics', 26], ['General', 25], ['Dermatology', 18]],
    tableTitle: 'Appointments', tableSub: 'Today’s schedule across all departments', entity: 'appointments', entitySingular: 'booking',
    filters: ['All', 'Scheduled', 'Completed', 'Cancelled'],
    columns: ['Patient', 'Doctor', 'Time', 'Status', 'Department'],
    rows: [
      ['Asanka Gunawardena', 'Dr. N. Fernando', '09:00 AM', 'Completed', 'Cardiology'],
      ['Emily Rodrigo', 'Dr. S. Pillai', '09:30 AM', 'Completed', 'Paediatrics'],
      ['Faizal Ahmed', 'Dr. R. Silva', '10:15 AM', 'In progress', 'General'],
      ['Hansini Wijesekara', 'Dr. N. Fernando', '11:30 AM', 'Scheduled', 'Cardiology'],
      ['George Mathew', 'Dr. A. Kumar', '12:00 PM', 'Scheduled', 'Dermatology'],
      ['Rashmi Senanayake', 'Dr. S. Pillai', '02:00 PM', 'Cancelled', 'Paediatrics'],
      ['Oliver Grant', 'Dr. R. Silva', '03:30 PM', 'Scheduled', 'General'],
    ],
    barTitle: 'Appointments by month', lineTitle: 'Online bookings', breakdownTitle: 'Bookings by department', tip: '+64%',
    mobile: {
      screens: ['home', 'calendar', 'detail'], greeting: 'Good morning,', name: 'Asanka 👋', cardTitle: 'Next appointment', cardValue: '11:30 AM', cardSub: 'Dr. Nadeesha Fernando · Cardiology', cardCta: 'View details',
      actions: ['Doctors', 'Book', 'Records', 'Pharmacy'], listTitle: 'Upcoming', searchHint: 'Search doctors…', chips: ['All', 'Today', 'Upcoming'],
      items: [
        { title: 'Dr. N. Fernando', sub: 'Cardiology · Today', value: '11:30 AM' },
        { title: 'Lab results ready', sub: 'Full blood count', value: 'View' },
        { title: 'Prescription refill', sub: '2 medicines', value: 'Order' },
      ],
      cta: 'Confirm booking',
      detailTitle: 'Dr. Nadeesha Fernando', detailSub: 'Consultant Cardiologist · 14 yrs', detailRating: '4.9 · 312 reviews', detailRows: [['Hospital', 'City Medical Centre'], ['Next available', 'Wed, 11:30 AM'], ['Consultation', 'Rs. 3,500'], ['Languages', 'EN · SI · TA']],
    },
  },
  {
    slug: 'fleettrack-logistics', accent: '#0284C7', kind: 'mobile', app: 'FleetTrack', url: 'fleettrack.app/control',
    nav: ['Live map', 'Deliveries', 'Vehicles', 'Drivers', 'Routes', 'Reports', 'Maintenance', 'Settings'],
    title: 'Fleet Control Centre', subtitle: '86 vehicles · 3 depots',
    kpis: [
      { label: 'Deliveries today', value: '1,842', delta: '+7.9%' },
      { label: 'On-time rate', value: '96.4%', delta: '+1.2%' },
      { label: 'Vehicles active', value: '74', delta: '+5' },
      { label: 'Fuel cost', value: '$6,280', delta: '-4.3%' },
    ],
    donut: [['Delivered', 62], ['In transit', 24], ['Scheduled', 10], ['Delayed', 4]],
    tableTitle: 'Active deliveries', tableSub: 'Real-time delivery tracking', entity: 'deliveries', entitySingular: 'delivery',
    filters: ['All', 'In transit', 'Delivered', 'Delayed'],
    columns: ['Driver', 'Vehicle', 'Route', 'Status', 'ETA'],
    rows: [
      ['Kasun Jayawardena', 'WP KA-4521', 'Colombo → Kandy', 'In transit', '11:40 AM'],
      ['Mohamed Rizan', 'WP LB-1208', 'Colombo → Galle', 'Delivered', '—'],
      ['Ashan Peris', 'CP GH-7731', 'Kandy → Matale', 'On time', '12:15 PM'],
      ['Dinesh Kumar', 'WP KD-9902', 'Negombo → Chilaw', 'Delayed', '01:05 PM'],
      ['Sunil Rathnayake', 'SP BC-3304', 'Galle → Matara', 'In transit', '12:50 PM'],
      ['Ravi Shankar', 'WP CA-5527', 'Colombo → Ratnapura', 'Scheduled', '02:30 PM'],
      ['Nuwan Fonseka', 'NW JK-6615', 'Kurunegala → Dambulla', 'Delivered', '—'],
    ],
    barTitle: 'Deliveries by month', lineTitle: 'Fuel efficiency', breakdownTitle: 'Delivery status', tip: '+6.1%',
    mobile: {
      screens: ['home', 'map', 'list'], greeting: 'Good morning,', name: 'Kasun', cardTitle: 'Today’s route', cardValue: '14 stops', cardSub: '186 km · Colombo → Kandy', cardCta: 'Start route',
      actions: ['Route', 'Scan', 'Fuel', 'Support'], listTitle: 'Delivery stops', searchHint: 'Search stops…', chips: ['All', 'Pending', 'Done'],
      items: [
        { title: 'Kadawatha Depot', sub: 'Pickup · 24 parcels', value: '08:30 AM', status: 'Done' },
        { title: 'Nittambuwa Store', sub: 'Drop-off · 6 parcels', value: '09:45 AM', status: 'Done' },
        { title: 'Kegalle Outlet', sub: 'Drop-off · 8 parcels', value: '10:50 AM', status: 'In transit' },
        { title: 'Kandy Warehouse', sub: 'Drop-off · 10 parcels', value: '11:40 AM', status: 'Scheduled' },
      ],
      sheetTitle: 'Kegalle Outlet', sheetSub: 'Next stop · 8 parcels · 18 km', eta: '24 min', cta: 'Navigate',
    },
  },
]

/* ------------------------------------------------------------------ */
/* Build                                                               */
/* ------------------------------------------------------------------ */
function primary(t, p, rand) {
  switch (p.kind) {
    case 'store': return storeView(t, p)
    case 'directory': return directoryView(t, p)
    case 'chat': return chatView(t, p)
    case 'lms': return lmsView(t, p)
    default: return dashboardView(t, p, rand)
  }
}

let count = 0
for (const p of PROJECTS) {
  const t = theme(p.accent)
  const rand = rng(seedOf(p.slug))
  const dir = join(OUT, p.slug)
  mkdirSync(dir, { recursive: true })
  const m = p.mobile
  const files = {}
  if (p.kind === 'mobile') {
    files['thumbnail.svg'] = mobileComposition(t, m, m.screens, true)
    files['screen-1.svg'] = browser(dashboardView(t, p, rand), t, { dark: false, url: p.url })
    files['screen-2.svg'] = browser(tableView(t, p), t, { dark: false, url: p.url })
    files['screen-3.svg'] = browser(analyticsView(t, p, rand), t, { dark: false, url: p.url })
  } else {
    files['thumbnail.svg'] = browser(primary(t, p, rand), t, { dark: true, url: p.url })
    files['screen-1.svg'] = browser(tableView(t, p), t, { dark: false, url: `${p.url.split('/')[0]}/admin` })
    files['screen-2.svg'] = browser(analyticsView(t, p, rand), t, { dark: false, url: `${p.url.split('/')[0]}/reports` })
    files['screen-3.svg'] = mobileComposition(t, m, m.screens, false)
  }
  for (const [name, svg] of Object.entries(files)) {
    writeFileSync(join(dir, name), svg.replace(/\n\s*/g, '\n'))
    count++
  }
}
console.log(`Generated ${count} mockups in ${OUT}`)
