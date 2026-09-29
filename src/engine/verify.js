import { definedBlocks, parseProgram } from '../lang/parser.js'
import { compareDrawings } from './compare.js'
import { execute, runToEnd, toNumber } from './interpreter.js'
import { Stage } from './stage.js'

const cache = new Map()

/**
 * Analyse (avec cache) un programme texte des annales.
 * @param {string} code
 * @param {string[]} blocks  blocs personnalisés définis dans d'autres programmes
 */
export function program(code, blocks = []) {
  const key = `${blocks.join('|')}\n${code}`
  if (!cache.has(key)) cache.set(key, parseProgram(code, { blocks }))
  return cache.get(key)
}

/** Blocs personnalisés définis dans l'ensemble des programmes d'un exercice. */
export function exerciseBlocks(exercise) {
  return [...new Set(exercise.programmes.flatMap((p) => definedBlocks(p.code)))]
}

/** Paramètres d'exécution d'un atelier : position initiale et réponses. */
export function runOptions(exercise, atelier = {}) {
  return {
    initial: atelier.initial ?? exercise.initial,
    answers: atelier.entrees ?? exercise.entrees ?? [],
  }
}

const pct = (x) => `${Math.round(x * 100)} %`

/** Compare un ou plusieurs tracés candidats à la figure attendue et rédige le verdict. */
function drawingResult(candidates, expected) {
  let best = null
  for (const segments of candidates) {
    const cmp = compareDrawings(segments, expected)
    if (cmp.ok) return { ok: true, message: 'Bravo ! Ton tracé correspond exactement à la figure attendue.' }
    if (!best || cmp.missing + cmp.extra < best.missing + best.extra) best = cmp
  }
  const parts = []
  if (best.missing >= 0.01) parts.push(`il manque environ ${pct(best.missing)} de la figure attendue`)
  if (best.extra >= 0.01) parts.push(`${pct(best.extra)} de ton tracé est en dehors de la figure attendue`)
  return { ok: false, message: `Pas encore : ${parts.join(' et ')}.` }
}

/** « c c c a a » → ['c', 'c', 'c', 'a', 'a'] */
export const parseKeys = (sequence) => sequence.trim().split(/\s+/).filter(Boolean)

/** Rejoue un enchaînement d'appuis sur des touches (les tracés se cumulent, comme dans Scratch). */
export function replayKeys(prog, keys, initial) {
  const stage = new Stage(initial)
  for (const key of keys) {
    const gen = execute(prog, stage, { kind: 'touche', key })
    for (let step = gen.next(); !step.done; step = gen.next()) { /* exécution immédiate */ }
  }
  return stage
}

/** Tracé tourné de `quarter` quarts de tour puis translaté (coin inférieur gauche en 0 ; 0). */
function normalized(segments, quarter) {
  const rot = ([x, y]) => [[x, y], [-y, x], [-x, -y], [y, -x]][quarter]
  const turned = segments.map((s) => {
    const [x1, y1] = rot([s.x1, s.y1])
    const [x2, y2] = rot([s.x2, s.y2])
    return { x1, y1, x2, y2 }
  })
  const minX = Math.min(...turned.flatMap((s) => [s.x1, s.x2]))
  const minY = Math.min(...turned.flatMap((s) => [s.y1, s.y2]))
  return turned.map((s) => ({ x1: s.x1 - minX, y1: s.y1 - minY, x2: s.x2 - minX, y2: s.y2 - minY }))
}

/**
 * Vérifie un tracé obtenu en appuyant sur des touches (atelier `verif: { type: 'touches' }`).
 * Avec `libre: true`, la figure est acceptée à une translation et un quart de tour près.
 */
export function verifyKeys(segments, exercise, atelier) {
  const { solution, libre } = atelier.verif
  if (!segments.length) {
    return { ok: false, message: 'La scène est vide : appuie sur les touches (boutons ⌨ ou clavier) pour tracer la figure.' }
  }
  const expected = replayKeys(program(atelier.depart), parseKeys(solution), runOptions(exercise, atelier).initial).segments
  if (!libre) return drawingResult([segments], expected)
  return drawingResult([0, 1, 2, 3].map((q) => normalized(segments, q)), normalized(expected, 0))
}

function sameOutput(a, b) {
  if (a === b) return true
  if (a === undefined || b === undefined) return false
  const na = Number(String(a).replace(',', '.'))
  const nb = Number(String(b).replace(',', '.'))
  return !Number.isNaN(na) && !Number.isNaN(nb) && Math.abs(na - nb) < 1e-9
}

/**
 * Vérifie le programme de l'utilisateur par rapport à la solution d'un atelier.
 * @returns {{ ok: boolean, message: string, error?: object }}
 */
export function verify(userProgram, exercise, atelier) {
  const solution = program(atelier.solution)
  const opts = runOptions(exercise, atelier)
  const verif = atelier.verif

  if (verif === 'figure') {
    const mine = runToEnd(userProgram, opts)
    if (mine.error) return { ok: false, message: mine.error.message, error: mine.error }
    if (mine.stage.segments.length === 0) return { ok: false, message: 'Ton programme ne trace rien : le stylo est-il en position d\'écriture ?' }
    return drawingResult([mine.stage.segments], runToEnd(solution, opts).stage.segments)
  }

  if (verif?.type === 'dire') {
    for (const entree of verif.entrees) {
      const mine = runToEnd(userProgram, { ...opts, answers: [entree] })
      if (mine.error) return { ok: false, message: mine.error.message, error: mine.error }
      const ref = runToEnd(solution, { ...opts, answers: [entree] })
      const got = mine.said.at(-1)
      const expected = ref.said.at(-1)
      if (!sameOutput(got, expected)) {
        const shown = String(entree).replace('.', ',')
        return {
          ok: false,
          message: got === undefined
            ? `Avec le nombre ${shown}, ton programme ne dit rien : il manque un bloc « dire ».`
            : `Avec le nombre ${shown}, ton programme dit « ${got} » au lieu de « ${expected} ».`,
        }
      }
    }
    const liste = verif.entrees.map((e) => String(e).replace('.', ',')).join(' ; ')
    return { ok: true, message: `Bravo ! Résultats corrects pour tous les nombres testés (${liste}).` }
  }

  return { ok: false, message: 'Cet atelier n\'a pas de vérification automatique.' }
}

export { toNumber }
