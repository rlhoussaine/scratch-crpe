import * as Blockly from 'blockly/core'
import { COLORS } from './blocks.js'

const n = (v = '') => ({ shadow: { type: 'sb_num', fields: { V: String(v) } } })
const t = (v = '') => ({ shadow: { type: 'sb_text', fields: { V: v } } })
const block = (type, inputs, fields) => ({ kind: 'block', type, ...(inputs && { inputs }), ...(fields && { fields }) })

export const TOOLBOX = {
  kind: 'categoryToolbox',
  contents: [
    {
      kind: 'category', name: 'Mouvement', colour: COLORS.motion,
      contents: [
        block('sb_avancer', { N: n(10) }),
        block('sb_tourner_droite', { N: n(15) }),
        block('sb_tourner_gauche', { N: n(15) }),
        block('sb_aller_xy', { X: n(0), Y: n(0) }),
        block('sb_orienter', { N: n(90) }),
        block('sb_ajouter_x', { N: n(10) }),
        block('sb_ajouter_y', { N: n(10) }),
      ],
    },
    {
      kind: 'category', name: 'Apparence', colour: COLORS.looks,
      contents: [
        block('sb_dire', { T: t('Bonjour !') }),
        block('sb_dire_pendant', { T: t('Bonjour !'), S: n(2) }),
        block('sb_cacher'),
        block('sb_montrer'),
      ],
    },
    {
      kind: 'category', name: 'Stylo', colour: COLORS.pen,
      contents: [
        block('sb_effacer'),
        block('sb_stylo_ecriture'),
        block('sb_stylo_relever'),
        block('sb_taille_stylo', { N: n(1) }),
      ],
    },
    {
      kind: 'category', name: 'Événements', colour: COLORS.events,
      contents: [block('sb_drapeau'), block('sb_touche')],
    },
    {
      kind: 'category', name: 'Contrôle', colour: COLORS.control,
      contents: [block('sb_repeter', { N: n(10) })],
    },
    {
      kind: 'category', name: 'Capteurs', colour: COLORS.sensing,
      contents: [block('sb_demander', { T: t('Quel est ton nom ?') }), block('sb_reponse')],
    },
    {
      kind: 'category', name: 'Opérateurs', colour: COLORS.operators,
      contents: [
        block('sb_add', { A: n(), B: n() }),
        block('sb_sub', { A: n(), B: n() }),
        block('sb_mul', { A: n(), B: n() }),
        block('sb_div', { A: n(), B: n() }),
        block('sb_racine', { A: n(9) }),
        block('sb_regrouper', { A: t('pomme '), B: t('banane') }),
      ],
    },
    { kind: 'category', name: 'Variables', colour: COLORS.variables, custom: 'SB_VARIABLES' },
    { kind: 'category', name: 'Mes blocs', colour: COLORS.custom, custom: 'SB_MYBLOCKS' },
  ],
}

/** Catégories dynamiques (variables et blocs personnalisés) d'un espace de travail. */
export function registerDynamicCategories(workspace) {
  workspace.registerButtonCallback('SB_CREATE_VAR', (button) => {
    Blockly.Variables.createVariableButtonHandler(button.getTargetWorkspace(), null, '')
  })
  workspace.registerButtonCallback('SB_CREATE_BLOCK', (button) => {
    const ws = button.getTargetWorkspace()
    Blockly.dialog.prompt('Nom du nouveau bloc :', '', (name) => {
      if (!name?.trim()) return
      const def = ws.newBlock('sb_definir')
      def.setFieldValue(name.trim(), 'NAME')
      def.initSvg()
      def.render()
      def.moveBy(40, 40)
    })
  })

  workspace.registerToolboxCategoryCallback('SB_VARIABLES', (ws) => {
    const vars = ws.getVariableMap().getAllVariables().sort((a, b) => a.getName().localeCompare(b.getName()))
    const items = [{ kind: 'button', text: 'Créer une variable', callbackKey: 'SB_CREATE_VAR' }]
    for (const v of vars) items.push(block('sb_var', null, { VAR: { id: v.getId() } }))
    if (vars.length) {
      const first = { VAR: { id: vars[0].getId() } }
      items.push(block('sb_mettre', { E: n(0) }, first))
      items.push(block('sb_ajouter', { E: n(1) }, first))
    }
    return items
  })

  workspace.registerToolboxCategoryCallback('SB_MYBLOCKS', (ws) => {
    const items = [{ kind: 'button', text: 'Créer un bloc', callbackKey: 'SB_CREATE_BLOCK' }]
    const names = ws.getBlocksByType('sb_definir', false).map((b) => b.getFieldValue('NAME'))
    for (const name of [...new Set(names)]) items.push(block('sb_appel', null, { NAME: name }))
    return items
  })
}

let theme = null

/** Thème visuel proche de Scratch 3. */
export function scratchTheme() {
  theme ??= Blockly.Theme.defineTheme('scratch-crpe', {
    base: Blockly.Themes.Classic,
    componentStyles: {
      workspaceBackgroundColour: '#F9F9F9',
      toolboxBackgroundColour: '#FFFFFF',
      toolboxForegroundColour: '#575E75',
      flyoutBackgroundColour: '#F2F2F2',
      flyoutOpacity: 1,
      scrollbarColour: '#CECDCE',
      insertionMarkerColour: '#000000',
      insertionMarkerOpacity: 0.2,
    },
    fontStyle: { family: '"Helvetica Neue", Helvetica, Arial, sans-serif', weight: '600', size: 11 },
    startHats: true,
  })
  return theme
}
