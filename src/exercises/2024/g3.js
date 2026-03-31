export const exercise2024G3 = {
  id: '2024-g3-figure-base',
  year: 2024,
  groupement: 3,
  title: 'Figure de base — Carré puis triangle',
  sourceUrl: 'https://www.devenirenseignant.gouv.fr/les-sujets-des-epreuves-ecrites-du-crpe-externe-et-du-crpe-externe-special-899',
  description:
    'EST MAT 3, Exercice 4 — Un script utilise un bloc « figure_de_base » avec une variable « longueur ». Le script initial trace des carrés. On demande ensuite de modifier le bloc pour tracer des triangles équilatéraux et de comparer les aires.',
  question:
    '1) Quelle est la nature de la figure de base ? 2) Tracer la figure obtenue après clic sur le drapeau vert. 3a) Quelles modifications pour obtenir un triangle équilatéral ? 3b) Quel est le rapport entre les aires des deux triangles ?',
  blocks: [
    {
      type: 'definirBloc', args: ['figure_de_base'], category: 'custom',
      body: [
        {
          type: 'repeter', args: [4], category: 'control',
          body: [
            { type: 'avancer', args: [{ type: 'variable', name: 'longueur' }], category: 'motion' },
            { type: 'tournerDroite', args: [90], category: 'motion' },
          ],
        },
      ],
    },
    { type: 'effacer', args: [], category: 'pen' },
    { type: 'allerA', args: [0, 0], category: 'motion' },
    { type: 'orienter', args: [90], category: 'motion' },
    { type: 'mettreVariable', args: ['longueur', 50], category: 'variables' },
    { type: 'styloPoser', args: [], category: 'pen' },
    { type: 'appelerBloc', args: ['figure_de_base'], category: 'custom' },
    { type: 'ajouterVariable', args: ['longueur', 50], category: 'variables' },
    { type: 'appelerBloc', args: ['figure_de_base'], category: 'custom' },
  ],
  hints: [
    'La figure de base répète 4 fois avec angle 90° → c\'est un carré.',
    'Pour un triangle équilatéral : 3 répétitions, angle extérieur 120°.',
    'Le rapport des aires de figures semblables est le carré du rapport de similitude.',
  ],
  answer:
    '1) Carré (4 côtés, angle 90°). 2) Deux carrés emboîtés de côtés 50 et 100. 3a) Remplacer 4 par 3 et 90° par 120°. 3b) Le rapport de similitude est 100/50 = 2, donc le rapport des aires est 2² = 4.',
}
