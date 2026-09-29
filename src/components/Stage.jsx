import { useEffect, useMemo, useRef, useState } from 'react'
import { boundingBox } from '../engine/compare.js'
import { STAGE_HEIGHT, STAGE_WIDTH } from '../engine/stage.js'
import { formatNumber } from '../lang/format.js'

const ASPECT = STAGE_HEIGHT / STAGE_WIDTH
const GRID_STEPS = [1, 2, 5, 10, 20, 50, 100, 200]

/**
 * Calcule la vue (centre et échelle en pixels écran par pas Scratch).
 * @param zoom 'auto' (cadrage sur `fitBox`) ou un facteur (1 = scène 480 × 360)
 */
function computeView(zoom, fitBox, width) {
  const height = width * ASPECT
  if (zoom !== 'auto' || !fitBox) {
    const k = zoom === 'auto' ? 1 : zoom
    return { cx: 0, cy: 0, scale: (width / STAGE_WIDTH) * k, width, height }
  }
  const w = Math.max(fitBox.maxX - fitBox.minX, 60)
  const h = Math.max(fitBox.maxY - fitBox.minY, 45)
  const scale = Math.min(width / (w * 1.25), height / (h * 1.25))
  return { cx: (fitBox.minX + fitBox.maxX) / 2, cy: (fitBox.minY + fitBox.maxY) / 2, scale, width, height }
}

function drawDecor(ctx, decor, toScreen, scale) {
  for (const d of decor) {
    if (d.kind === 'points') {
      ctx.fillStyle = '#444'
      for (let i = 0; i < d.nx; i++) {
        for (let j = 0; j < d.ny; j++) {
          const [x, y] = toScreen(d.x0 + i * d.dx, d.y0 + j * d.dy)
          ctx.beginPath()
          ctx.arc(x, y, Math.max(2, Math.min(5, scale * 3)), 0, Math.PI * 2)
          ctx.fill()
        }
      }
    }
  }
}

function drawSegments(ctx, segments, toScreen, scale, style) {
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.strokeStyle = style.color
  ctx.setLineDash(style.dash ?? [])
  for (const s of segments) {
    ctx.lineWidth = style.width ?? Math.max(1.5, Math.min(6, (s.size ?? 1) * Math.max(1, scale * 0.8)))
    const [x1, y1] = toScreen(s.x1, s.y1)
    const [x2, y2] = toScreen(s.x2, s.y2)
    ctx.beginPath()
    ctx.moveTo(x1, y1)
    ctx.lineTo(x2, y2)
    ctx.stroke()
  }
  ctx.setLineDash([])
}

function drawSprite(ctx, sprite, toScreen) {
  const [x, y] = toScreen(sprite.x, sprite.y)
  const rad = ((sprite.direction - 90) * Math.PI) / 180
  ctx.save()
  ctx.translate(x, y)
  ctx.rotate(rad)
  ctx.beginPath()
  ctx.moveTo(14, 0)
  ctx.lineTo(-8, -8)
  ctx.lineTo(-4, 0)
  ctx.lineTo(-8, 8)
  ctx.closePath()
  ctx.globalAlpha = sprite.visible ? 0.95 : 0.35
  ctx.fillStyle = '#FFAB19'
  ctx.strokeStyle = '#8a5a00'
  ctx.lineWidth = 1.5
  ctx.fill()
  ctx.stroke()
  ctx.restore()
}

/**
 * Scène : quadrillage, décor, figure attendue (filigrane), tracé et lutin.
 */
export default function Stage({ snapshot, decor = [], ghost = null, fitSegments = [], zoom = 'auto', children }) {
  const wrapRef = useRef(null)
  const canvasRef = useRef(null)
  const [width, setWidth] = useState(480)
  const [pointer, setPointer] = useState(null)

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(Math.max(200, Math.floor(entry.contentRect.width))))
    observer.observe(wrapRef.current)
    return () => observer.disconnect()
  }, [])

  const fitBox = useMemo(() => {
    const decorPoints = decor.flatMap((d) =>
      d.kind === 'points' ? [[d.x0, d.y0], [d.x0 + (d.nx - 1) * d.dx, d.y0 + (d.ny - 1) * d.dy]] : [],
    )
    return boundingBox([...fitSegments, ...(ghost ?? [])], decorPoints)
  }, [fitSegments, ghost, decor])

  const view = useMemo(() => computeView(zoom, fitBox, width), [zoom, fitBox, width])

  useEffect(() => {
    const canvas = canvasRef.current
    const dpr = window.devicePixelRatio || 1
    canvas.width = Math.round(view.width * dpr)
    canvas.height = Math.round(view.height * dpr)
    const ctx = canvas.getContext('2d')
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    const { cx, cy, scale, width: w, height: h } = view
    const toScreen = (x, y) => [w / 2 + (x - cx) * scale, h / 2 - (y - cy) * scale]

    ctx.fillStyle = '#fff'
    ctx.fillRect(0, 0, w, h)

    // quadrillage adapté au niveau de zoom
    const step = GRID_STEPS.find((g) => g * scale >= 9) ?? 500
    const x0 = cx - w / 2 / scale
    const y0 = cy - h / 2 / scale
    ctx.lineWidth = 1
    for (let gx = Math.ceil(x0 / step) * step; gx <= x0 + w / scale; gx += step) {
      const [sx] = toScreen(gx, 0)
      ctx.strokeStyle = gx === 0 ? '#b8c2d6' : Math.round(gx / step) % 5 === 0 ? '#e1e6ef' : '#f1f3f7'
      ctx.beginPath(); ctx.moveTo(Math.round(sx) + 0.5, 0); ctx.lineTo(Math.round(sx) + 0.5, h); ctx.stroke()
    }
    for (let gy = Math.ceil(y0 / step) * step; gy <= y0 + h / scale; gy += step) {
      const [, sy] = toScreen(0, gy)
      ctx.strokeStyle = gy === 0 ? '#b8c2d6' : Math.round(gy / step) % 5 === 0 ? '#e1e6ef' : '#f1f3f7'
      ctx.beginPath(); ctx.moveTo(0, Math.round(sy) + 0.5); ctx.lineTo(w, Math.round(sy) + 0.5); ctx.stroke()
    }

    // bord de la scène Scratch (480 × 360)
    const [bx1, by1] = toScreen(-STAGE_WIDTH / 2, STAGE_HEIGHT / 2)
    const [bx2, by2] = toScreen(STAGE_WIDTH / 2, -STAGE_HEIGHT / 2)
    ctx.strokeStyle = '#c7cedb'
    ctx.setLineDash([6, 4])
    ctx.strokeRect(bx1, by1, bx2 - bx1, by2 - by1)
    ctx.setLineDash([])

    drawDecor(ctx, decor, toScreen, scale)
    if (ghost) drawSegments(ctx, ghost, toScreen, scale, { color: 'rgba(255, 140, 26, 0.45)', width: 6 })
    drawSegments(ctx, snapshot.segments, toScreen, scale, { color: '#1f5fd6' })
    drawSprite(ctx, snapshot, toScreen)

    ctx.fillStyle = '#8791a6'
    ctx.font = '11px system-ui, sans-serif'
    ctx.fillText(`quadrillage : ${step} pas`, 8, h - 8)
  }, [view, snapshot, decor, ghost])

  const onMove = (e) => {
    const r = canvasRef.current.getBoundingClientRect()
    const x = view.cx + (e.clientX - r.left - view.width / 2) / view.scale
    const y = view.cy - (e.clientY - r.top - view.height / 2) / view.scale
    setPointer({ x: Math.round(x), y: Math.round(y) })
  }

  const [spriteX, spriteY] = [
    view.width / 2 + (snapshot.x - view.cx) * view.scale,
    view.height / 2 - (snapshot.y - view.cy) * view.scale,
  ]

  return (
    <div className="stage" ref={wrapRef}>
      <canvas
        ref={canvasRef}
        style={{ width: view.width, height: view.height }}
        onMouseMove={onMove}
        onMouseLeave={() => setPointer(null)}
        aria-label="Scène Scratch"
        role="img"
      />
      {snapshot.bubble && (
        <div
          className={`bubble bubble-${snapshot.bubble.kind}`}
          style={{
            left: Math.min(Math.max(spriteX + 10, 4), view.width - 180),
            top: Math.min(Math.max(spriteY - 52, 4), view.height - 40),
          }}
        >
          {snapshot.bubble.text}
        </div>
      )}
      {Object.keys(snapshot.variables).length > 0 && (
        <div className="monitors">
          {Object.entries(snapshot.variables).map(([name, value]) => (
            <div className="monitor" key={name}>
              <span className="monitor-name">{name}</span>
              <span className="monitor-value">{typeof value === 'number' ? formatNumber(value) : String(value)}</span>
            </div>
          ))}
        </div>
      )}
      {pointer && <div className="pointer-coords">x : {pointer.x} · y : {pointer.y}</div>}
      {children}
    </div>
  )
}
