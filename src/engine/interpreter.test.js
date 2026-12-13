import { describe, expect, it } from 'vitest'
import { parseProgram } from '../lang/parser.js'
import { compareDrawings } from './compare.js'
import { execute, runToEnd, triggersOf } from './interpreter.js'
import { normalizeDirection, Stage } from './stage.js'

const run = (src, opts) => runToEnd(parseProgram(src), opts)

describe('Stage', () => {
  it('normalise les directions comme Scratch', () => {
    expect(normalizeDirection(270)).toBe(-90)
    expect(normalizeDirection(-180)).toBe(180)
    expect(normalizeDirection(-45)).toBe(-45)
    expect(normalizeDirection(450)).toBe(90)
  })

  it('trace un segment même avec « aller à » quand le stylo est posé', () => {
    const s = new Stage()
    s.penDown = true
    s.moveTo(10, 20)
    expect(s.segments).toEqual([{ x1: 0, y1: 0, x2: 10, y2: 20, size: 1 }])
  })
})

describe('interpréteur', () => {
  it('trace un carré et revient au départ', () => {
    const { stage, error } = run(`quand le drapeau est cliqué
stylo en position d'écriture
répéter 4 fois
  avancer de 50 pas
  tourner ↻ de 90 degrés`)
    expect(error).toBeNull()
    expect(stage.segments).toHaveLength(4)
    expect([stage.x, stage.y, stage.direction]).toEqual([0, 0, 90])
  })

  it('ne tourne pas les distances non entières (a × √2)', () => {
    const { stage } = run(`quand le drapeau est cliqué
orienter à 45
stylo en position d'écriture
avancer de 10 * racine(2)`.replace('orienter', "s'orienter"))
    expect(stage.x).toBeCloseTo(10)
    expect(stage.y).toBeCloseTo(10)
  })

  it('exécute les blocs personnalisés et les variables', () => {
    const { stage } = run(`définir motif
avancer de C

quand le drapeau est cliqué
mettre C à 30
répéter 3 fois
  motif
  ajouter 30 à C`)
    expect(stage.x).toBe(30 + 60 + 90)
    expect(stage.variables.C).toBe(120)
  })

  it('gère demander / réponse / dire', () => {
    const { said, asked } = run(`quand le drapeau est cliqué
demander "Choisir un nombre" et attendre
mettre r à réponse * réponse + 3 * réponse - 4
dire regrouper("résultat : ", r) pendant 2 secondes`, { answers: [5] })
    expect(asked).toEqual(['Choisir un nombre'])
    expect(said).toEqual(['résultat : 36'])
  })

  it('signale une case à compléter', () => {
    const { error } = run('quand le drapeau est cliqué\navancer de [B] pas')
    expect(error.message).toMatch(/« B »/)
    expect(error.node.kind).toBe('avancer')
  })

  it('arrête une boucle démesurée', () => {
    const { error } = run('quand le drapeau est cliqué\nrépéter 1000000 fois\n  avancer de 1')
    expect(error.message).toMatch(/trop long/)
  })

  it('distingue les déclencheurs', () => {
    const p = parseProgram('quand la touche flèche haut est pressée\navancer de 10\n\nquand le drapeau est cliqué\navancer de 1')
    expect(triggersOf(p)).toEqual([{ kind: 'touche', key: 'flèche haut' }, { kind: 'drapeau' }])
    const stage = new Stage()
    ;[...execute(p, stage, { kind: 'touche', key: 'flèche haut' })]
    expect(stage.x).toBe(10)
  })
})

describe('compareDrawings', () => {
  const seg = (x1, y1, x2, y2) => ({ x1, y1, x2, y2 })

  it('ignore l’ordre, le sens et le découpage', () => {
    const a = [seg(0, 0, 10, 0), seg(10, 0, 20, 0)]
    const b = [seg(20, 0, 0, 0)]
    expect(compareDrawings(a, b).ok).toBe(true)
  })

  it('détecte un tracé manquant ou en trop', () => {
    const r = compareDrawings([seg(0, 0, 10, 0)], [seg(0, 0, 20, 0)])
    expect(r.ok).toBe(false)
    expect(r.missing).toBeGreaterThan(0.4)
    expect(compareDrawings([seg(0, 0, 20, 0), seg(0, 0, 0, 20)], [seg(0, 0, 20, 0)]).extra).toBeGreaterThan(0.4)
  })
})

describe('Garde-fous', () => {
  it('arrête une boucle vide démesurée sans figer la page', () => {
    const start = Date.now()
    const r = run('quand le drapeau est cliqué\nrépéter 1000000000 fois\n')
    expect(r.error?.message).toMatch(/boucle infinie/)
    expect(Date.now() - start).toBeLessThan(2000)
  })
})
