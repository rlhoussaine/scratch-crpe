export const exercise2023G1 = {
  id: '2023-g1-triangles',
  year: 2023,
  groupement: 1,
  title: 'Triangles emboîtés',
  sourceUrl: 'https://www.devenirenseignant.gouv.fr/les-sujets-des-epreuves-ecrites-du-crpe-externe-et-du-crpe-externe-special-899',
  description:
    'EST MAT 1, Exercice 3 — Un programme utilise un bloc « Triangle » paramétré par la variable « côté ». Le script appelle ce bloc plusieurs fois en augmentant « côté » de 20 à chaque itération, en partant de côté = 20.',
  question:
    'a) Quelles sont les coordonnées du point de départ du tracé ? b) Combien de triangles sont dessinés ? c) Quelle est la nature des triangles ? d) Quelle est la longueur d\'un côté du 2e triangle ?',
  blocks: [
    { type: 'mettreVariable', args: ['côté', 20], category: 'variables' },
    { type: 'styloPoser', args: [], category: 'pen' },
    {
      type: 'repeter',
      args: [4],
      category: 'control',
      body: [
        {
          type: 'repeter',
          args: [3],
          category: 'control',
          body: [
            { type: 'avancer', args: [{ type: 'variable', name: 'côté' }], category: 'motion' },
            { type: 'tournerDroite', args: [120], category: 'motion' },
          ],
        },
        { type: 'ajouterVariable', args: ['côté', 20], category: 'variables' },
      ],
    },
  ],
  hints: [
    'Le lutin commence à (0, 0).',
    'L\'angle extérieur d\'un triangle équilatéral est 120°.',
    'La variable côté augmente de 20 à chaque triangle : 20, 40, 60, 80.',
  ],
  answer:
    'a) (0, 0). b) 4 triangles. c) Triangles équilatéraux (3 côtés égaux, angle extérieur 120°). d) Le 2e triangle a côté = 40 pas.',
  corrige: {
    figure: "4 triangles équilatéraux imbriqués de côtés 20, 40, 60, 80 pas",
    variables: { "côté_initial": 20, "incrément": 20, "nombre_triangles": 4 },
    etapes: [
      "La boucle externe répète 4 fois (4 triangles)",
      "La boucle interne répète 3 fois (3 côtés par triangle équilatéral)",
      "Angle extérieur = 360°/3 = 120°",
      "Côtés successifs : 20, 40, 60, 80 pas",
      "2e triangle : côté = 20 + 20 = 40 pas",
    ],
    erreurs_classiques: [
      "Confondre boucle interne (3 = nombre de côtés) et externe (4 = nombre de triangles)",
      "Oublier que la variable côté est mise à jour après chaque triangle, pas avant",
    ],
    difficulte: 2,
  },
}
