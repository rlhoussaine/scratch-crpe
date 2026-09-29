/**
 * Arbre syntaxique (AST) des programmes Scratch.
 *
 * Programme  : { scripts: Script[] }
 * Script     : { hat: Hat | null, body: Instruction[] }
 * Hat        : { kind: 'drapeau' } | { kind: 'touche', key } | { kind: 'definir', name }
 * Instruction: { kind, args: Expr[], body?: Instruction[], name?, variable?, id? }
 * Expr       : { t: 'num', v } | { t: 'text', v } | { t: 'var', name } | { t: 'reponse' }
 *            | { t: 'op', op: '+'|'-'|'*'|'/', a, b } | { t: 'racine', a }
 *            | { t: 'regrouper', a, b } | { t: 'trou', label }
 *
 * `id` est facultatif : il est renseigné quand l'AST provient de l'éditeur de
 * blocs, pour pouvoir surligner le bloc en cours d'exécution.
 */

/** Description des instructions : gabarit d'affichage et nombre d'arguments. */
export const INSTRUCTIONS = {
  avancer: { text: 'avancer de {0} pas', category: 'motion' },
  tourner_droite: { text: 'tourner ↻ de {0} degrés', category: 'motion' },
  tourner_gauche: { text: 'tourner ↺ de {0} degrés', category: 'motion' },
  aller_xy: { text: 'aller à x: {0} y: {1}', category: 'motion' },
  orienter: { text: "s'orienter à {0}", category: 'motion' },
  ajouter_x: { text: 'ajouter {0} à x', category: 'motion' },
  ajouter_y: { text: 'ajouter {0} à y', category: 'motion' },
  dire: { text: 'dire {0}', category: 'looks' },
  dire_pendant: { text: 'dire {0} pendant {1} secondes', category: 'looks' },
  cacher: { text: 'cacher', category: 'looks' },
  montrer: { text: 'montrer', category: 'looks' },
  effacer: { text: 'effacer tout', category: 'pen' },
  stylo_ecriture: { text: "stylo en position d'écriture", category: 'pen' },
  stylo_relever: { text: 'relever le stylo', category: 'pen' },
  taille_stylo: { text: 'mettre la taille du stylo à {0}', category: 'pen' },
  demander: { text: 'demander {0} et attendre', category: 'sensing' },
  mettre_var: { text: 'mettre {var} à {0}', category: 'variables' },
  ajouter_var: { text: 'ajouter {0} à {var}', category: 'variables' },
  repeter: { text: 'répéter {0} fois', category: 'control' },
  appel: { text: '{name}', category: 'custom' },
}

export const num = (v) => ({ t: 'num', v })
export const text = (v) => ({ t: 'text', v })
export const variable = (name) => ({ t: 'var', name })
export const trou = (label = '') => ({ t: 'trou', label })

/** Parcourt récursivement toutes les instructions d'un programme. */
export function* walkInstructions(program) {
  function* walk(list) {
    for (const ins of list) {
      yield ins
      if (ins.body) yield* walk(ins.body)
    }
  }
  for (const script of program.scripts) yield* walk(script.body)
}

/** Parcourt récursivement une expression. */
export function* walkExpr(expr) {
  if (!expr || typeof expr !== 'object') return
  yield expr
  if (expr.a) yield* walkExpr(expr.a)
  if (expr.b) yield* walkExpr(expr.b)
}

/** Noms des variables utilisées dans un programme (ordre d'apparition). */
export function collectVariables(program) {
  const names = new Set()
  for (const ins of walkInstructions(program)) {
    if (ins.variable) names.add(ins.variable)
    for (const arg of ins.args ?? []) {
      for (const e of walkExpr(arg)) if (e.t === 'var') names.add(e.name)
    }
  }
  return [...names]
}

/** Noms des blocs personnalisés définis dans un programme. */
export function collectDefinitions(program) {
  return program.scripts.filter((s) => s.hat?.kind === 'definir').map((s) => s.hat.name)
}

/** Cases à compléter (trous) présentes dans un programme. */
export function collectHoles(program) {
  const labels = []
  for (const ins of walkInstructions(program)) {
    for (const arg of ins.args ?? []) {
      for (const e of walkExpr(arg)) if (e.t === 'trou') labels.push(e.label)
    }
  }
  return labels
}
