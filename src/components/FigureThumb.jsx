import { useMemo } from 'react'
import { boundingBox } from '../engine/compare.js'
import { runToEnd } from '../engine/interpreter.js'
import { program } from '../engine/verify.js'

/** Miniature SVG du tracé produit par un programme. */
export default function FigureThumb({ code, answers = [], initial, decor = [], size = 150, label }) {
  const segments = useMemo(() => {
    try {
      return runToEnd(program(code), { answers, initial }).stage.segments
    } catch {
      return []
    }
  }, [code, answers, initial])

  const points = decor.flatMap((d) =>
    d.kind === 'points'
      ? Array.from({ length: d.nx * d.ny }, (_, k) => [d.x0 + (k % d.nx) * d.dx, d.y0 + Math.floor(k / d.nx) * d.dy])
      : [],
  )
  const box = boundingBox(segments, points)
  if (!box) return null
  const w = Math.max(box.maxX - box.minX, 20)
  const h = Math.max(box.maxY - box.minY, 20)
  const pad = Math.max(w, h) * 0.08
  const cx = (box.minX + box.maxX) / 2
  const cy = (box.minY + box.maxY) / 2
  const vb = [cx - w / 2 - pad, -cy - h / 2 - pad, w + 2 * pad, h + 2 * pad]

  return (
    <figure className="thumb">
      <svg viewBox={vb.join(' ')} width={size} height={size} role="img" aria-label={label ?? 'Figure'}>
        {points.map(([x, y], i) => <circle key={i} cx={x} cy={-y} r={Math.max(w, h) / 90} fill="#555" />)}
        {segments.map((s, i) => (
          <line
            key={i}
            x1={s.x1} y1={-s.y1} x2={s.x2} y2={-s.y2}
            stroke="#1f5fd6"
            strokeWidth={1.6}
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      {label && <figcaption>{label}</figcaption>}
    </figure>
  )
}
