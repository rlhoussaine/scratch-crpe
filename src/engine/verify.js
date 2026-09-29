import { definedBlocks, parseProgram } from '../lang/parser.js'
import { compareDrawings } from './compare.js'
import { runToEnd, toNumber } from './interpreter.js'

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
    const ref = runToEnd(solution, opts)
    const cmp = compareDrawings(mine.stage.segments, ref.stage.segments)
    if (cmp.ok) return { ok: true, message: 'Bravo ! Ton tracé correspond exactement à la figure attendue.' }
    if (mine.stage.segments.length === 0) return { ok: false, message: 'Ton programme ne trace rien : le stylo est-il en position d\'écriture ?' }
    const parts = []
    if (cmp.missing >= 0.01) parts.push(`il manque environ ${pct(cmp.missing)} de la figure attendue`)
    if (cmp.extra >= 0.01) parts.push(`${pct(cmp.extra)} de ton tracé est en dehors de la figure attendue`)
    return { ok: false, message: `Pas encore : ${parts.join(' et ')}.` }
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
