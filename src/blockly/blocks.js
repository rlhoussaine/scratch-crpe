import * as Blockly from 'blockly/core'
import * as Fr from 'blockly/msg/fr'

/** Couleurs des catégories de Scratch 3. */
export const COLORS = {
  motion: '#4C97FF',
  looks: '#9966FF',
  events: '#FFBF00',
  control: '#FFAB19',
  sensing: '#5CB1D6',
  operators: '#59C059',
  variables: '#FF8C1A',
  custom: '#FF6680',
  pen: '#0FBD8C',
}

export const KEYS = ['flèche haut', 'flèche bas', 'flèche droite', 'flèche gauche', 'espace', 'a', 'b', 'c', 'd']

const num = (name) => ({ type: 'input_value', name })
const stack = (type, message0, args0, colour, extra = {}) => ({
  type,
  message0,
  args0,
  colour,
  previousStatement: null,
  nextStatement: null,
  inputsInline: true,
  ...extra,
})
const reporter = (type, message0, args0, colour, extra = {}) => ({
  type,
  message0,
  args0,
  colour,
  output: null,
  inputsInline: true,
  ...extra,
})

/** Définitions JSON des blocs (préfixe sb_ = « Scratch block »). */
export const BLOCK_DEFINITIONS = [
  // Mouvement
  stack('sb_avancer', 'avancer de %1 pas', [num('N')], COLORS.motion),
  stack('sb_tourner_droite', 'tourner ↻ de %1 degrés', [num('N')], COLORS.motion),
  stack('sb_tourner_gauche', 'tourner ↺ de %1 degrés', [num('N')], COLORS.motion),
  stack('sb_aller_xy', 'aller à x: %1 y: %2', [num('X'), num('Y')], COLORS.motion),
  stack('sb_orienter', "s'orienter à %1", [num('N')], COLORS.motion),
  stack('sb_ajouter_x', 'ajouter %1 à x', [num('N')], COLORS.motion),
  stack('sb_ajouter_y', 'ajouter %1 à y', [num('N')], COLORS.motion),
  // Apparence
  stack('sb_dire', 'dire %1', [num('T')], COLORS.looks),
  stack('sb_dire_pendant', 'dire %1 pendant %2 secondes', [num('T'), num('S')], COLORS.looks),
  stack('sb_cacher', 'cacher', [], COLORS.looks),
  stack('sb_montrer', 'montrer', [], COLORS.looks),
  // Stylo
  stack('sb_effacer', 'effacer tout', [], COLORS.pen),
  stack('sb_stylo_ecriture', "stylo en position d'écriture", [], COLORS.pen),
  stack('sb_stylo_relever', 'relever le stylo', [], COLORS.pen),
  stack('sb_taille_stylo', 'mettre la taille du stylo à %1', [num('N')], COLORS.pen),
  // Événements
  {
    type: 'sb_drapeau',
    message0: 'quand %1 est cliqué',
    args0: [{ type: 'field_label_serializable', name: 'FLAG', text: '🏁' }],
    colour: COLORS.events,
    nextStatement: null,
    extensions: ['sb_hat'],
  },
  {
    type: 'sb_touche',
    message0: 'quand la touche %1 est pressée',
    args0: [{ type: 'field_dropdown', name: 'KEY', options: KEYS.map((k) => [k, k]) }],
    colour: COLORS.events,
    nextStatement: null,
    extensions: ['sb_hat'],
  },
  // Contrôle
  {
    type: 'sb_repeter',
    message0: 'répéter %1 fois',
    args0: [num('N')],
    message1: '%1',
    args1: [{ type: 'input_statement', name: 'DO' }],
    colour: COLORS.control,
    previousStatement: null,
    nextStatement: null,
    inputsInline: true,
  },
  // Capteurs
  stack('sb_demander', 'demander %1 et attendre', [num('T')], COLORS.sensing),
  reporter('sb_reponse', 'réponse', [], COLORS.sensing),
  // Opérateurs
  reporter('sb_add', '%1 + %2', [num('A'), num('B')], COLORS.operators),
  reporter('sb_sub', '%1 - %2', [num('A'), num('B')], COLORS.operators),
  reporter('sb_mul', '%1 * %2', [num('A'), num('B')], COLORS.operators),
  reporter('sb_div', '%1 / %2', [num('A'), num('B')], COLORS.operators),
  reporter('sb_racine', 'racine de %1', [num('A')], COLORS.operators),
  reporter('sb_regrouper', 'regrouper %1 et %2', [num('A'), num('B')], COLORS.operators),
  // Variables
  reporter('sb_var', '%1', [{ type: 'field_variable', name: 'VAR', variable: 'ma variable' }], COLORS.variables),
  stack('sb_mettre', 'mettre %1 à %2', [{ type: 'field_variable', name: 'VAR', variable: 'ma variable' }, num('E')], COLORS.variables),
  stack('sb_ajouter', 'ajouter %1 à %2', [num('E'), { type: 'field_variable', name: 'VAR', variable: 'ma variable' }], COLORS.variables),
  // Mes blocs
  {
    type: 'sb_definir',
    message0: 'définir %1',
    args0: [{ type: 'field_input', name: 'NAME', text: 'mon bloc' }],
    colour: COLORS.custom,
    nextStatement: null,
    extensions: ['sb_hat'],
  },
  stack('sb_appel', '%1', [{ type: 'field_label_serializable', name: 'NAME', text: 'mon bloc' }], COLORS.custom),
  // Valeurs (blocs « ombre » des cases)
  reporter('sb_num', '%1', [{ type: 'field_input', name: 'V', text: '' }], '#FFFFFF'),
  reporter('sb_text', '%1', [{ type: 'field_input', name: 'V', text: '' }], '#FFFFFF'),
]

let registered = false

/** Enregistre (une seule fois) les blocs auprès de Blockly. */
export function registerBlocks() {
  if (registered) return
  registered = true
  Blockly.setLocale(Fr)
  Blockly.Extensions.register('sb_hat', function hat() {
    this.hat = 'cap'
  })
  Blockly.common.defineBlocksWithJsonArray(BLOCK_DEFINITIONS)
}

/** Entrées recevant du texte (et non un nombre) par défaut. */
export const TEXT_INPUTS = {
  sb_dire: ['T'],
  sb_dire_pendant: ['T'],
  sb_demander: ['T'],
  sb_regrouper: ['A', 'B'],
}
