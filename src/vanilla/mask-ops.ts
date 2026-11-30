/**
 * Mask algorithms as plain functions on one byte a pixel masks: the tools'
 * words, colour distance and the wand's flood select, polygon, rectangle
 * and ellipse fills, grow, shrink and smooth, brush stamps and strokes,
 * invert, coverage, and the mask as alpha, matte or cutout pixels.
 */

export type MaskTool = 'wand' | 'brush' | 'eraser' | 'lasso' | 'polygon' | 'rect' | 'ellipse' | 'flood' | 'pan'
export type MaskMode = 'add' | 'erase'
export interface MaskPt { x: number; y: number }

/** Pixels as ImageData carries them: rgba, row by row. */
export interface MaskPixels { data: Uint8ClampedArray; width: number; height: number }

export interface MaskToolDef {
  id: MaskTool
  label: string
  icon: 'wand' | 'brush' | 'eraser' | 'lasso' | 'polygon' | 'select-rect' | 'select-ellipse' | 'bucket' | 'hand'
  /** One letter, printed on the rail and bound on the editor. */
  key: string
  /** The gesture in add mode; `maskHint` gives it for either mode. */
  hint: string
  /** Tools of one group share a place in the rail (the shapes); the rail shows six. */
  group?: string
}

/** One table builds the rail, the letters on it and the keydown map. */
export const MASK_TOOLS: MaskToolDef[] = [
  { id: 'wand', label: 'wand', icon: 'wand', key: 'w', hint: maskHint('wand', 'add') },
  { id: 'brush', label: 'brush', icon: 'brush', key: 'b', hint: maskHint('brush', 'add') },
  { id: 'eraser', label: 'eraser', icon: 'eraser', key: 'e', hint: maskHint('eraser', 'add') },
  { id: 'lasso', label: 'lasso', icon: 'lasso', key: 'l', hint: maskHint('lasso', 'add'), group: 'shape' },
  { id: 'polygon', label: 'polygon', icon: 'polygon', key: 'p', hint: maskHint('polygon', 'add'), group: 'shape' },
  { id: 'rect', label: 'rectangle', icon: 'select-rect', key: 'm', hint: maskHint('rect', 'add'), group: 'shape' },
  { id: 'ellipse', label: 'ellipse', icon: 'select-ellipse', key: 'o', hint: maskHint('ellipse', 'add'), group: 'shape' },
  { id: 'flood', label: 'flood fill', icon: 'bucket', key: 'g', hint: maskHint('flood', 'add') },
  { id: 'pan', label: 'pan', icon: 'hand', key: 'h', hint: maskHint('pan', 'add') },
]

/** The hint pill for a tool in a mode. */
export function maskHint(tool: MaskTool, mode: MaskMode): string {
  const add = mode === 'add'
  const swap = `x swaps to ${add ? 'erase' : 'add'}`
  if (tool === 'wand') return `tap a colour to ${add ? 'add' : 'cut'} it. shift ${add ? 'cuts' : 'adds'}, ${swap}`
  if (tool === 'brush') return `paint to ${add ? 'add' : 'erase'}. [ and ] size, ${swap}`
  if (tool === 'eraser') return 'paint to erase. shift adds, [ and ] size'
  if (tool === 'polygon') return `press corner by corner, enter or the first corner ${add ? 'fills' : 'cuts'}. backspace drops a corner, esc all`
  if (tool === 'rect' || tool === 'ellipse') return `drag a ${tool === 'rect' ? 'box' : 'ring'} to ${add ? 'add' : 'cut'} it. shift ${add ? 'cuts' : 'adds'}, ${swap}`
  if (tool === 'flood') return `tap to fill the patch of one colour. shift ${add ? 'cuts' : 'adds'}, ${swap}`
  if (tool === 'pan') return 'drag to move the picture. space pans from any tool'
  return `drag around a shape, lift to ${add ? 'fill' : 'cut'}. esc drops it, ${swap}`
}

/* Algorithms -------------------------------------------------------------- */

/** Colour distance as a percent of the rgb cube's diagonal, 0 to 100. */
export function colourDistance(r1: number, g1: number, b1: number, r2: number, g2: number, b2: number): number {
  return (Math.sqrt((r1 - r2) ** 2 + (g1 - g2) ** 2 + (b1 - b2) ** 2) / 441.673) * 100
}

/**
 * The magic wand: the pixels within `tolerance` percent of the colour at
 * x, y, as 1 in a byte a pixel. `contiguous` (default) floods from the
 * seed through 4 neighbours; off, it takes every pixel of that colour.
 * A seed off the image selects nothing.
 */
export function wandSelect(img: MaskPixels, x: number, y: number, tolerance: number, contiguous = true): Uint8Array {
  const { data, width: w, height: h } = img
  const sel = new Uint8Array(w * h)
  const sx = Math.floor(x)
  const sy = Math.floor(y)
  if (sx < 0 || sy < 0 || sx >= w || sy >= h) return sel
  const s = (sy * w + sx) * 4
  const r = data[s]!, g = data[s + 1]!, b = data[s + 2]!
  const lim = (Math.max(0, tolerance) / 100) * 441.673
  const lim2 = lim * lim + 1e-9
  const near = (i: number) => {
    const o = i * 4
    const dr = data[o]! - r, dg = data[o + 1]! - g, db = data[o + 2]! - b
    return dr * dr + dg * dg + db * db <= lim2
  }
  if (!contiguous) {
    for (let i = 0; i < w * h; i++) if (near(i)) sel[i] = 1
    return sel
  }
  // seen: 1 queued. Each pixel is queued once, so the stack never passes w * h.
  const seen = new Uint8Array(w * h)
  const stack = new Int32Array(w * h)
  let top = 0
  const seed = sy * w + sx
  stack[top++] = seed
  seen[seed] = 1
  while (top) {
    const i = stack[--top]!
    if (!near(i)) continue
    sel[i] = 1
    const px = i % w
    if (px > 0 && !seen[i - 1]) { seen[i - 1] = 1; stack[top++] = i - 1 }
    if (px < w - 1 && !seen[i + 1]) { seen[i + 1] = 1; stack[top++] = i + 1 }
    if (i >= w && !seen[i - w]) { seen[i - w] = 1; stack[top++] = i - w }
    if (i < w * (h - 1) && !seen[i + w]) { seen[i + w] = 1; stack[top++] = i + w }
  }
  return sel
}

/** Even odd test: is x, y inside the polygon. */
export function pointInPolygon(x: number, y: number, pts: MaskPt[]): boolean {
  let inside = false
  for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
    const a = pts[i]!, b = pts[j]!
    if ((a.y > y) !== (b.y > y) && x < ((b.x - a.x) * (y - a.y)) / (b.y - a.y) + a.x) inside = !inside
  }
  return inside
}

/**
 * The lasso: every pixel whose centre lies inside the polygon (even odd),
 * as 1 in a byte a pixel. One scanline a row, so a long freehand path
 * costs its edges times its rows. Under three points selects nothing.
 */
export function polygonFill(w: number, h: number, pts: MaskPt[]): Uint8Array {
  const sel = new Uint8Array(w * h)
  if (pts.length < 3) return sel
  let y0 = Infinity, y1 = -Infinity
  for (const p of pts) { if (p.y < y0) y0 = p.y; if (p.y > y1) y1 = p.y }
  const from = Math.max(0, Math.floor(y0))
  const to = Math.min(h - 1, Math.ceil(y1))
  const xs: number[] = []
  for (let y = from; y <= to; y++) {
    const cy = y + 0.5
    xs.length = 0
    for (let i = 0, j = pts.length - 1; i < pts.length; j = i++) {
      const a = pts[i]!, b = pts[j]!
      if ((a.y > cy) !== (b.y > cy)) xs.push(a.x + ((cy - a.y) * (b.x - a.x)) / (b.y - a.y))
    }
    xs.sort((p, q) => p - q)
    for (let k = 0; k + 1 < xs.length; k += 2) {
      const s = Math.max(0, Math.ceil(xs[k]! - 0.5))
      const e = Math.min(w - 1, Math.ceil(xs[k + 1]! - 0.5) - 1)
      for (let x = s; x <= e; x++) sel[y * w + x] = 1
    }
  }
  return sel
}

/** The pixels inside the box between two corners, in image pixels. */
export function rectFill(w: number, h: number, a: MaskPt, b: MaskPt): Uint8Array {
  const out = new Uint8Array(w * h)
  const x0 = Math.max(0, Math.floor(Math.min(a.x, b.x))), x1 = Math.min(w, Math.ceil(Math.max(a.x, b.x)))
  const y0 = Math.max(0, Math.floor(Math.min(a.y, b.y))), y1 = Math.min(h, Math.ceil(Math.max(a.y, b.y)))
  for (let y = y0; y < y1; y++) out.fill(255, y * w + x0, y * w + x1)
  return out
}

/** The pixels inside the ellipse that fills the box between two corners. */
export function ellipseFill(w: number, h: number, a: MaskPt, b: MaskPt): Uint8Array {
  const out = new Uint8Array(w * h)
  const cx = (a.x + b.x) / 2, cy = (a.y + b.y) / 2
  const rx = Math.abs(b.x - a.x) / 2, ry = Math.abs(b.y - a.y) / 2
  if (rx < 0.5 || ry < 0.5) return out
  const y0 = Math.max(0, Math.floor(cy - ry)), y1 = Math.min(h - 1, Math.ceil(cy + ry))
  for (let y = y0; y <= y1; y++) {
    const dy = (y + 0.5 - cy) / ry
    if (dy * dy > 1) continue
    const dx = rx * Math.sqrt(1 - dy * dy)
    const x0 = Math.max(0, Math.round(cx - dx)), x1 = Math.min(w, Math.round(cx + dx))
    if (x1 > x0) out.fill(255, y * w + x0, y * w + x1)
  }
  return out
}

/** Grow (dilate) or shrink (erode) the kept area by r pixels, a square step at a time, as the original's expand and shrink did. */
export function morphMask(mask: Uint8Array, w: number, h: number, r: number, grow: boolean): Uint8Array {
  let cur = mask
  for (let k = 0; k < Math.max(0, Math.round(r)); k++) {
    const next = new Uint8Array(cur.length)
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let hit = !grow
        for (let dy = -1; dy <= 1 && hit !== grow; dy++) {
          const yy = y + dy
          for (let dx = -1; dx <= 1; dx++) {
            const xx = x + dx
            const v = xx >= 0 && xx < w && yy >= 0 && yy < h ? cur[yy * w + xx]! > 127 : false
            if (grow && v) { hit = true; break }
            if (!grow && !v) { hit = false; break }
          }
        }
        next[y * w + x] = hit ? 255 : 0
      }
    }
    cur = next
  }
  return cur
}

/** Round off jagged edges: a box blur of radius r, then a cut at half, as the original's smooth did. */
export function smoothMask(mask: Uint8Array, w: number, h: number, r = 2): Uint8Array {
  const tmp = new Float32Array(mask.length)
  const out = new Uint8Array(mask.length)
  for (let y = 0; y < h; y++) {
    let acc = 0
    for (let x = -r; x <= r; x++) acc += mask[y * w + Math.min(w - 1, Math.max(0, x))]!
    for (let x = 0; x < w; x++) {
      tmp[y * w + x] = acc / (2 * r + 1)
      acc += mask[y * w + Math.min(w - 1, x + r + 1)]! - mask[y * w + Math.max(0, x - r)]!
    }
  }
  for (let x = 0; x < w; x++) {
    let acc = 0
    for (let y = -r; y <= r; y++) acc += tmp[Math.min(h - 1, Math.max(0, y)) * w + x]!
    for (let y = 0; y < h; y++) {
      out[y * w + x] = acc / (2 * r + 1) > 127 ? 255 : 0
      acc += tmp[Math.min(h - 1, y + r + 1) * w + x]! - tmp[Math.max(0, y - r) * w + x]!
    }
  }
  return out
}

/** Write a selection into the mask: add keeps it, erase drops it.
    Returns how many pixels changed. */
export function applySelection(mask: Uint8Array, sel: Uint8Array, mode: MaskMode): number {
  const v = mode === 'add' ? 255 : 0
  let n = 0
  for (let i = 0; i < mask.length; i++) if (sel[i] && mask[i] !== v) { mask[i] = v; n++ }
  return n
}

/** One brush dab: pixels whose centre is within r of cx, cy. A dab is
    never smaller than one pixel. Returns how many pixels changed. */
export function stampDisc(mask: Uint8Array, w: number, h: number, cx: number, cy: number, r: number, mode: MaskMode): number {
  const v = mode === 'add' ? 255 : 0
  const rr = Math.max(0.5, r)
  const r2 = rr * rr
  const x0 = Math.max(0, Math.floor(cx - rr)), x1 = Math.min(w - 1, Math.ceil(cx + rr))
  const y0 = Math.max(0, Math.floor(cy - rr)), y1 = Math.min(h - 1, Math.ceil(cy + rr))
  let n = 0
  for (let y = y0; y <= y1; y++) {
    const dy = y + 0.5 - cy
    for (let x = x0; x <= x1; x++) {
      const dx = x + 0.5 - cx
      if (dx * dx + dy * dy > r2) continue
      const i = y * w + x
      if (mask[i] !== v) { mask[i] = v; n++ }
    }
  }
  // A dab finer than the pixel grid still marks the pixel under it.
  const px = Math.floor(cx), py = Math.floor(cy)
  if (px >= 0 && py >= 0 && px < w && py < h && mask[py * w + px] !== v) { mask[py * w + px] = v; n++ }
  return n
}

/** A brush segment from a to b: a dab every half radius, so a fast drag
    leaves no gaps. Returns how many pixels changed. */
export function strokeSegment(mask: Uint8Array, w: number, h: number, a: MaskPt, b: MaskPt, r: number, mode: MaskMode): number {
  const dist = Math.hypot(b.x - a.x, b.y - a.y)
  const steps = Math.max(1, Math.ceil(dist / Math.max(0.5, r / 2)))
  let n = 0
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    n += stampDisc(mask, w, h, a.x + (b.x - a.x) * t, a.y + (b.y - a.y) * t, r, mode)
  }
  return n
}

/** Keep what was dropped and drop what was kept, in place. */
export function invertMask(mask: Uint8Array): Uint8Array {
  for (let i = 0; i < mask.length; i++) mask[i] = 255 - mask[i]!
  return mask
}

/** Share of the image the mask keeps, 0 to 1. */
export function maskCoverage(mask: Uint8Array): number {
  if (!mask.length) return 0
  let s = 0
  for (let i = 0; i < mask.length; i++) s += mask[i]!
  return s / (mask.length * 255)
}

/** The brush after `[` (-1) or `]` (+1): 5 px steps held in 1 to 200,
    as the original. */
export function nextBrushSize(size: number, dir: 1 | -1, step = 5, min = 1, max = 200): number {
  return Math.min(max, Math.max(min, Math.round(size + dir * step)))
}

export type MaskOutput = 'alpha' | 'matte' | 'cutout'

/**
 * The mask as rgba. `alpha`: white, alpha is the mask. `matte`: opaque,
 * white keeps and black drops. `cutout`: the source pixels with the mask
 * as alpha (needs `source`).
 */
export function maskRgba(mask: Uint8Array, kind: MaskOutput = 'alpha', source?: Uint8ClampedArray): Uint8ClampedArray<ArrayBuffer> {
  const out = new Uint8ClampedArray(mask.length * 4)
  if (kind === 'cutout' && (!source || source.length < out.length)) throw new Error('cutout needs the source pixels')
  for (let i = 0, o = 0; i < mask.length; i++, o += 4) {
    const m = mask[i]!
    if (kind === 'alpha') { out[o] = 255; out[o + 1] = 255; out[o + 2] = 255; out[o + 3] = m }
    else if (kind === 'matte') { out[o] = m; out[o + 1] = m; out[o + 2] = m; out[o + 3] = 255 }
    else { out[o] = source![o]!; out[o + 1] = source![o + 1]!; out[o + 2] = source![o + 2]!; out[o + 3] = Math.round((m * source![o + 3]!) / 255) }
  }
  return out
}

/** The overlay tint: `rgb` where the mask keeps, at `alpha` of it. */
export function tintRgba(mask: Uint8Array, rgb: [number, number, number], alpha = 0.5, into?: Uint8ClampedArray): Uint8ClampedArray {
  const out = into && into.length === mask.length * 4 ? into : new Uint8ClampedArray(mask.length * 4)
  for (let i = 0, o = 0; i < mask.length; i++, o += 4) {
    out[o] = rgb[0]; out[o + 1] = rgb[1]; out[o + 2] = rgb[2]; out[o + 3] = Math.round(mask[i]! * alpha)
  }
  return out
}

/** '#FE0386' or 'rgb(254, 3, 134)' as three bytes; pink when unreadable. */
export function parseRgb(css: string): [number, number, number] {
  const s = css.trim()
  let m = /^#([0-9a-f]{6})$/i.exec(s)
  if (m) { const n = parseInt(m[1]!, 16); return [n >> 16, (n >> 8) & 255, n & 255] }
  m = /^#([0-9a-f]{3})$/i.exec(s)
  if (m) return [...m[1]!].map((c) => parseInt(c + c, 16)) as [number, number, number]
  const r = /rgba?\(\s*(\d+)[\s,]+(\d+)[\s,]+(\d+)/i.exec(s)
  if (r) return [+r[1]!, +r[2]!, +r[3]!]
  return [254, 3, 134]
}

/* Controller -------------------------------------------------------------- */
