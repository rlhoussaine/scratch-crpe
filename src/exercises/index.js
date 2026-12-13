import ex2022mat1 from './2022-mat1.js'
import ex2022mat2 from './2022-mat2.js'
import ex2022mat3 from './2022-mat3.js'
import ex2023mat1 from './2023-mat1.js'
import ex2023mat2 from './2023-mat2.js'
import ex2023mat3 from './2023-mat3.js'
import ex2023mat4 from './2023-mat4.js'
import ex2024mat1 from './2024-mat1.js'
import ex2024mat2 from './2024-mat2.js'
import ex2024mat3 from './2024-mat3.js'
import ex2024mat4 from './2024-mat4.js'
import ex2025mat1 from './2025-mat1.js'
import ex2025mat2 from './2025-mat2.js'
import ex2025mat3 from './2025-mat3.js'
import ex2025mat4 from './2025-mat4.js'
import ex2026bac3 from './2026-bac3.js'
import ex2026mat1 from './2026-mat1.js'
import ex2026mat2 from './2026-mat2.js'
import ex2026mat4 from './2026-mat4.js'

export const SOURCE_URL =
  'https://www.devenirenseignant.gouv.fr/les-sujets-des-epreuves-ecrites-du-crpe-externe-et-du-crpe-externe-special-899'
export const LICENCE_URL = 'https://www.etalab.gouv.fr/licence-ouverte-open-licence/'
export const REPO_URL = 'https://github.com/rlhoussaine/scratch-crpe'
export const ISSUES_URL = `${REPO_URL}/issues/new?template=erreur.yml`

/** Exercices Scratch extraits des annales, par ordre chronologique. */
export const exercises = [
  ex2022mat1, ex2022mat2, ex2022mat3,
  ex2023mat1, ex2023mat2, ex2023mat3, ex2023mat4,
  ex2024mat1, ex2024mat2, ex2024mat3, ex2024mat4,
  ex2025mat1, ex2025mat2, ex2025mat3, ex2025mat4,
  ex2026mat1, ex2026mat2, ex2026mat4, ex2026bac3,
]

/**
 * Sujets de mathématiques dépouillés (groupements EST MAT 1 à 3, sujet
 * supplémentaire EST MAT 4, épreuves BAC+3), y compris ceux qui ne contiennent
 * pas d'exercice Scratch.
 */
export const sujets = [
  { session: 2022, sujet: 'EST MAT 1' },
  { session: 2022, sujet: 'EST MAT 2' },
  { session: 2022, sujet: 'EST MAT 3' },
  { session: 2023, sujet: 'EST MAT 1' },
  { session: 2023, sujet: 'EST MAT 2' },
  { session: 2023, sujet: 'EST MAT 3' },
  { session: 2023, sujet: 'EST MAT 4' },
  { session: 2024, sujet: 'EST MAT 1' },
  { session: 2024, sujet: 'EST MAT 2' },
  { session: 2024, sujet: 'EST MAT 3' },
  { session: 2024, sujet: 'EST MAT 4' },
  { session: 2025, sujet: 'EST MAT 1' },
  { session: 2025, sujet: 'EST MAT 2' },
  { session: 2025, sujet: 'EST MAT 3' },
  { session: 2025, sujet: 'EST MAT 4' },
  { session: 2026, sujet: 'EST MAT 1' },
  { session: 2026, sujet: 'EST MAT 2' },
  { session: 2026, sujet: 'EST MAT 3', remarque: 'pas d\'exercice Scratch (tableur uniquement)' },
  { session: 2026, sujet: 'EST MAT 4' },
  { session: 2026, sujet: 'BAC+3 · 1re épreuve (26-0914)', remarque: 'pas d\'exercice Scratch' },
  { session: 2026, sujet: 'BAC+3 · 1re épreuve (26-0915)' },
  { session: 2026, sujet: 'BAC+3 · 1re épreuve (26-0916)', remarque: 'pas d\'exercice Scratch (tableur uniquement)' },
  { session: 2026, sujet: 'BAC+3 · oral, exemple n° 1', remarque: 'pas d\'exercice Scratch (problèmes algébriques)' },
  { session: 2026, sujet: 'BAC+3 · oral, exemple n° 2', remarque: 'pas d\'exercice Scratch (grandeurs et mesures)' },
].map((s) => ({ ...s, exercices: exercises.filter((e) => e.session === s.session && e.sujet === s.sujet) }))

export const sessions = [...new Set(sujets.map((s) => s.session))]

export const findExercise = (id) => exercises.find((e) => e.id === id) ?? null

/** Identifiant stable d'une question (pour la progression). */
export const questionKey = (exercise, question) => `${exercise.id}#${question.num}`
