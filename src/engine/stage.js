/**
 * État de la scène Scratch (480 × 360, origine au centre, y vers le haut).
 * Directions à la façon de Scratch : 0 = haut, 90 = droite, 180 = bas, -90 = gauche.
 */

export const STAGE_WIDTH = 480
export const STAGE_HEIGHT = 360

/** Ramène une direction dans l'intervalle ]-180 ; 180] comme Scratch. */
export function normalizeDirection(d) {
  const r = (((d + 180) % 360) + 360) % 360 - 180
  return r === -180 ? 180 : r
}

// arrondit le bruit flottant et évite « -0 »
const clean = (v) => (Math.abs(v - Math.round(v)) < 1e-9 ? Math.round(v) + 0 : v)

export class Stage {
  constructor(initial = {}) {
    this.reset(initial)
  }

  reset({ x = 0, y = 0, direction = 90, visible = true } = {}) {
    this.x = x
    this.y = y
    this.direction = normalizeDirection(direction)
    this.visible = visible
    this.penDown = false
    this.penSize = 1
    this.segments = []
    this.bubble = null
    this.said = []
    this.variables = {}
    this.answer = ''
  }

  /** Déplacement : trace un segment si le stylo est en position d'écriture. */
  moveTo(x, y) {
    const nx = clean(x)
    const ny = clean(y)
    if (this.penDown && (nx !== this.x || ny !== this.y)) {
      this.segments.push({ x1: this.x, y1: this.y, x2: nx, y2: ny, size: this.penSize })
    }
    this.x = nx
    this.y = ny
  }

  forward(steps) {
    const rad = ((90 - this.direction) * Math.PI) / 180
    this.moveTo(this.x + steps * Math.cos(rad), this.y + steps * Math.sin(rad))
  }

  turn(degrees) {
    this.direction = normalizeDirection(this.direction + degrees)
  }

  pointTo(direction) {
    this.direction = normalizeDirection(direction)
  }

  say(text) {
    this.bubble = { text, kind: 'say' }
    this.said.push(text)
  }

  snapshot() {
    return {
      x: this.x,
      y: this.y,
      direction: this.direction,
      visible: this.visible,
      penDown: this.penDown,
      bubble: this.bubble,
      segments: this.segments.slice(),
      variables: { ...this.variables },
      answer: this.answer,
    }
  }
}
