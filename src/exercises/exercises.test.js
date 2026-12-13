/**
 * Cohérence des exercices : chaque programme s'analyse et s'exécute, chaque
 * solution passe sa propre vérification, chaque programme de départ à
 * compléter échoue tant qu'il n'est pas complété, et les réponses chiffrées
 * des corrections sont confirmées par l'exécution.
 */
import { describe, expect, it } from 'vitest'
import { collectHoles } from '../lang/ast.js'
import { runToEnd } from '../engine/interpreter.js'
import { exerciseBlocks, parseKeys, program, replayKeys, runOptions, verify, verifyKeys } from '../engine/verify.js'
import { exercises, findExercise, sujets } from './index.js'

const run = (code, opts) => runToEnd(program(code), opts)

describe.each(exercises.map((e) => [e.id, e]))('%s', (_id, ex) => {
  it('a des métadonnées complètes', () => {
    for (const key of ['session', 'sujet', 'exercice', 'titre', 'theme', 'enonce', 'programmes', 'questions']) {
      expect(ex[key], key).toBeTruthy()
    }
    expect(['trace', 'calcul']).toContain(ex.theme)
  })

  it('programmes et figures s\'analysent et les figures s\'exécutent', () => {
    for (const p of ex.programmes) expect(() => program(p.code, exerciseBlocks(ex))).not.toThrow()
    for (const f of ex.figures ?? []) {
      const r = run(f.code, { answers: f.entrees ?? ex.entrees ?? [] })
      expect(r.error, f.titre).toBeNull()
      expect(r.stage.segments.length, f.titre).toBeGreaterThan(0)
    }
  })

  for (const q of ex.questions.filter((q) => q.atelier)) {
    it(`question ${q.num} : atelier cohérent`, () => {
      const at = q.atelier
      const depart = program(at.depart)
      if (at.verif?.type === 'touches') {
        const drawn = replayKeys(depart, parseKeys(at.verif.solution)).segments
        expect(verifyKeys(drawn, ex, at).ok).toBe(true)
        expect(verifyKeys([], ex, at).ok).toBe(false)
        return
      }
      if (!at.solution) {
        const r = runToEnd(depart, runOptions(ex, at))
        if (collectHoles(depart).length === 0) expect(r.error).toBeNull()
        return
      }
      expect(verify(program(at.solution), ex, at).ok).toBe(true)
      expect(verify(depart, ex, at).ok).toBe(false)
    })
  }
})

describe('réponses des corrections confirmées par exécution', () => {
  const sol = (id, num) => findExercise(id).questions.find((q) => q.num === num).atelier

  it('2022 MAT2 : programme d\'Adam (9, 3,12, zéros −1,5 et 2, égal à 2x² − x − 6)', () => {
    const adam = findExercise('2022-mat2-ex4').programmes[0].code
    const dit = (x) => run(adam, { answers: [x] }).stage.variables['résultat']
    expect(dit(3)).toBe(9)
    expect(dit(2.4)).toBeCloseTo(3.12, 12)
    expect(run(adam, { answers: [-1.5] }).said.at(-1)).toBe('Le résultat du programme est0')
    expect(dit(2)).toBe(0)
    expect(dit(7 / 3)).toBeCloseTo(23 / 9, 12)
    for (const x of [1, 2, 3, 4, 5]) expect(dit(x)).toBe(2 * x * x - x - 6)
    expect(run(adam, { answers: [3] }).said.at(-1)).toBe('Le résultat du programme est9')
  })

  it('2022 MAT1 : C vaut 150 à la fin', () => {
    const at = sol('2022-mat1-ex4', '3.b')
    expect(run(at.depart).stage.variables.C).toBe(150)
  })

  it('2023 MAT1 : départ en (−75 ; 50), 5 triangles', () => {
    const r = run(sol('2023-mat1-ex3', '2').depart)
    expect(r.stage.segments[0]).toMatchObject({ x1: -75, y1: 50 })
    expect(r.stage.segments).toHaveLength(5 * 4)
  })

  it('2023 MAT2 : programme A', () => {
    const code = sol('2023-mat2-ex3', '1').depart
    expect(run(code, { answers: [2] }).said).toEqual(['54'])
    expect(run(code, { answers: ['1,15'] }).said).toEqual(['12.775'])
    expect(run(code, { answers: [-2.5] }).said).toEqual(['0'])
    expect(run(code, { answers: [0.8] }).said).toEqual(['0'])
    expect(run(code, { answers: [3] }).said).toEqual(['121'])
  })

  it('2023 MAT3 : l\'étoile se referme, périmètre 800', () => {
    const ex = findExercise('2023-mat3-ex3')
    const r = run(ex.questions.find((q) => q.num === '2.c').atelier.solution)
    const perimetre = r.stage.segments.reduce((s, g) => s + Math.hypot(g.x2 - g.x1, g.y2 - g.y1), 0)
    expect(perimetre).toBeCloseTo(800)
    expect(r.stage.x).toBeCloseTo(0)
    expect(r.stage.y).toBeCloseTo(0)
  })

  it('2024 MAT1 : la figure revient au point de départ', () => {
    const r = run(sol('2024-mat1-ex5', '3').solution)
    expect(r.stage.x).toBeCloseTo(-140, 0)
    expect(r.stage.y).toBeCloseTo(140, 0)
  })

  it('2024 MAT2 : x² + 3x − 4', () => {
    const code = sol('2024-mat2-ex3', '3').solution
    expect(run(code, { answers: [5] }).said).toEqual(['le résultat est 36'])
    expect(run(code, { answers: [1] }).said).toEqual(['le résultat est 0'])
    expect(run(code, { answers: [-4] }).said).toEqual(['le résultat est 0'])
  })

  it('2025 MAT1 : le patron se termine au point A', () => {
    const r = run(sol('2025-mat1-ex6', '3').solution)
    expect(r.stage.x).toBeCloseTo(0)
    expect(r.stage.y).toBeCloseTo(0)
    expect(r.stage.segments).toHaveLength(4 + 4 * 2)
  })

  it('2025 MAT2 : orientation finale 180', () => {
    expect(run(sol('2025-mat2-ex5', '2').depart, { answers: [40] }).stage.direction).toBe(180)
  })

  it('2026 MAT1 : programme 1 déclenché par la touche flèche haut', () => {
    const r = run(sol('2026-mat1-ex5', '3').depart, { trigger: { kind: 'touche', key: 'flèche haut' } })
    expect(r.error).toBeNull()
    expect(r.stage.segments).toHaveLength(12 * 4)
  })

  it('2026 MAT4 : toujours 8n', () => {
    const code = sol('2026-mat4-ex2', '3').depart
    for (const n of [-7, -1, 0, 3, 12]) {
      expect(run(code, { answers: [n] }).said).toEqual([`Le résultat est : ${8 * n}`])
    }
  })
})

describe('2023 MAT4 et 2024 MAT4 (sujets supplémentaires)', () => {
  const sol = (id, num) => findExercise(id).questions.find((q) => q.num === num).atelier

  it('2023 MAT4 : 4 branches puis 6 branches, un carré au bout de chacune', () => {
    expect(run(sol('2023-mat4-ex4', '1').depart).stage.segments).toHaveLength(4 * (2 + 4))
    const r = run(sol('2023-mat4-ex4', '2.a').solution)
    expect(r.stage.segments).toHaveLength(6 * (2 + 4))
    expect([r.stage.x, r.stage.y]).toEqual([0, 0])
  })

  it('2024 MAT4 : c c c a a c c b b', () => {
    const at = sol('2024-mat4-ex3', '2')
    const stage = replayKeys(program(at.depart), parseKeys('c c c a a c c b b'))
    expect([stage.x, stage.y]).toEqual([0, 100])
    expect(verifyKeys(replayKeys(program(at.depart), parseKeys('c c c a a c c b')).segments, findExercise('2024-mat4-ex3'), at).ok).toBe(false)
  })

  it('2024 MAT4 : tout rectangle 80 × 60 est accepté, pas un carré', () => {
    const ex = findExercise('2024-mat4-ex3')
    const at = sol('2024-mat4-ex3', '3')
    const check = (seq) => verifyKeys(replayKeys(program(at.depart), parseKeys(seq)).segments, ex, at).ok
    expect(check('b b b b d d d a a a a c c c')).toBe(true)
    expect(check('c c c c a a a d d d d b b b')).toBe(true) // longueur verticale
    expect(check('a a a c c c b b b d d d')).toBe(false)
  })
})

describe('catalogue', () => {
  it('chaque exercice est rattaché à un sujet', () => {
    const rattaches = sujets.flatMap((s) => s.exercices)
    expect(rattaches).toHaveLength(exercises.length)
    expect(new Set(exercises.map((e) => e.id)).size).toBe(exercises.length)
  })
})
