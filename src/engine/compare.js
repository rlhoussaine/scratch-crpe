/**
 * Comparaison de deux tracés, indépendante de l'ordre, du sens et du
 * découpage des segments : chaque tracé est échantillonné en points, puis on
 * vérifie que chaque point de l'un est proche d'un point de l'autre.
 */

function samplePoints(segments, step) {
  const pts = []
  for (const s of segments) {
    const len = Math.hypot(s.x2 - s.x1, s.y2 - s.y1)
    const n = Math.max(1, Math.ceil(len / step))
    for (let i = 0; i <= n; i++) {
      const t = i / n
      pts.push([s.x1 + t * (s.x2 - s.x1), s.y1 + t * (s.y2 - s.y1)])
    }
  }
  return pts
}

function buildIndex(points, cell) {
  const grid = new Map()
  for (const [x, y] of points) {
    const key = `${Math.floor(x / cell)},${Math.floor(y / cell)}`
    if (!grid.has(key)) grid.set(key, [])
    grid.get(key).push([x, y])
  }
  return grid
}

function coveredRatio(points, grid, cell, tol) {
  if (points.length === 0) return 1
  let ok = 0
  for (const [x, y] of points) {
    const cx = Math.floor(x / cell)
    const cy = Math.floor(y / cell)
    let found = false
    for (let dx = -1; dx <= 1 && !found; dx++) {
      for (let dy = -1; dy <= 1 && !found; dy++) {
        for (const [px, py] of grid.get(`${cx + dx},${cy + dy}`) ?? []) {
          if ((px - x) ** 2 + (py - y) ** 2 <= tol * tol) { found = true; break }
        }
      }
    }
    if (found) ok++
  }
  return ok / points.length
}

/**
 * @param {Array} actual    segments tracés par l'utilisateur
 * @param {Array} expected  segments de la solution
 * @param {number} tol      tolérance en pas
 * @returns {{ ok: boolean, missing: number, extra: number }}
 *   missing : proportion de la figure attendue non tracée ;
 *   extra   : proportion du tracé qui n'appartient pas à la figure attendue.
 */
export function compareDrawings(actual, expected, tol = 1.5) {
  const step = 1
  const a = samplePoints(actual, step)
  const e = samplePoints(expected, step)
  if (e.length === 0) return { ok: a.length === 0, missing: 0, extra: a.length ? 1 : 0 }
  if (a.length === 0) return { ok: false, missing: 1, extra: 0 }
  const missing = 1 - coveredRatio(e, buildIndex(a, tol), tol, tol)
  const extra = 1 - coveredRatio(a, buildIndex(e, tol), tol, tol)
  return { ok: missing < 0.01 && extra < 0.01, missing, extra }
}

/** Boîte englobante d'un ensemble de segments (et de points supplémentaires). */
export function boundingBox(segments, extraPoints = []) {
  let minX = Infinity
  let minY = Infinity
  let maxX = -Infinity
  let maxY = -Infinity
  const add = (x, y) => {
    minX = Math.min(minX, x)
    minY = Math.min(minY, y)
    maxX = Math.max(maxX, x)
    maxY = Math.max(maxY, y)
  }
  for (const s of segments) { add(s.x1, s.y1); add(s.x2, s.y2) }
  for (const [x, y] of extraPoints) add(x, y)
  if (minX === Infinity) return null
  return { minX, minY, maxX, maxY }
}
