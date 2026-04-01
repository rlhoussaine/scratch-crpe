export const exercise2022Suppl = {
  id: '2022-suppl',
  year: 2022,
  session: 'Suppl.',
  title: 'Patron de cube — Bloc carré',
  description: "Un élève souhaite construire le patron d'un cube de 3 cm de côté avec Scratch. 1 pas = 0,05 cm donc 3 cm = 60 pas.",
  subExercises: [
    {
      id: '2022-suppl-4a',
      subtitle: '4a — Patron croix',
      description: "Un élève souhaite construire le patron d'un cube de 3 cm de côté avec Scratch. 1 pas = 0,05 cm donc 3 cm = 60 pas.",
      question: "Compléter le bloc `carré` : avancer de combien de pas ? Tourner de combien de degrés ? Répéter combien de fois ?",
      blocks: [
        {
          type: 'definirBloc',
          args: ['carré'],
          category: 'custom',
          body: [
            { type: 'styloPoser', args: [], category: 'pen' },
            {
              type: 'repeter', args: [4], category: 'control',
              body: [
                { type: 'avancer', args: [60], category: 'motion' },
                { type: 'tournerDroite', args: [90], category: 'motion' },
              ]
            },
            { type: 'styloRelever', args: [], category: 'pen' },
            { type: 'avancer', args: [60], category: 'motion' },
          ]
        },
        { type: 'effacer', args: [], category: 'pen' },
        { type: 'allerA', args: [-150, -60], category: 'motion' },
        { type: 'orienter', args: [90], category: 'motion' },
        { type: 'appelerBloc', args: ['carré'], category: 'custom' },
        { type: 'appelerBloc', args: ['carré'], category: 'custom' },
        { type: 'appelerBloc', args: ['carré'], category: 'custom' },
        { type: 'appelerBloc', args: ['carré'], category: 'custom' },
        { type: 'allerA', args: [-150, 0], category: 'motion' },
        { type: 'orienter', args: [90], category: 'motion' },
        { type: 'appelerBloc', args: ['carré'], category: 'custom' },
        { type: 'allerA', args: [-90, 0], category: 'motion' },
        { type: 'orienter', args: [90], category: 'motion' },
        { type: 'appelerBloc', args: ['carré'], category: 'custom' },
      ],
      answer: "Avancer de 60 pas (car 3 cm ÷ 0,05 = 60), tourner de 90°, répéter 4 fois. Le patron est une croix de 4 carrés en ligne + 2 carrés décalés.",
    },
    {
      id: '2022-suppl-4b',
      subtitle: '4b — Patron en T',
      description: "Un deuxième algorithme trace un autre patron de cube avec répétitions imbriquées.",
      question: "Dessiner le patron obtenu par ce programme : répéter 3 fois [appeler carré, ajouter -60 à x], puis répéter 2 fois [ajouter -60 à y, appeler carré].",
      blocks: [
        {
          type: 'definirBloc', args: ['carré'], category: 'custom',
          body: [
            { type: 'styloPoser', args: [], category: 'pen' },
            {
              type: 'repeter', args: [4], category: 'control',
              body: [
                { type: 'avancer', args: [60], category: 'motion' },
                { type: 'tournerDroite', args: [90], category: 'motion' },
              ]
            },
            { type: 'styloRelever', args: [], category: 'pen' },
          ]
        },
        { type: 'effacer', args: [], category: 'pen' },
        { type: 'allerA', args: [-90, 60], category: 'motion' },
        { type: 'orienter', args: [90], category: 'motion' },
        {
          type: 'repeter', args: [3], category: 'control',
          body: [
            { type: 'appelerBloc', args: ['carré'], category: 'custom' },
            { type: 'ajouterX', args: [-60], category: 'motion' },
          ]
        },
        {
          type: 'repeter', args: [2], category: 'control',
          body: [
            { type: 'ajouterY', args: [-60], category: 'motion' },
            { type: 'appelerBloc', args: ['carré'], category: 'custom' },
          ]
        },
      ],
      answer: "Le patron obtenu est une croix en T inversé : 3 carrés en ligne horizontale et 2 carrés vers le bas depuis le carré central.",
    },
  ],
  blocks: [],
  hints: [
    "Le bloc carré trace un carré de 60 pas (3 cm) en 4 répétitions à 90°.",
    "4a : Patron en croix — 4 carrés en ligne et 2 décalés forment une croix.",
    "4b : Patron en T inversé — 3 carrés en ligne et 2 vers le bas.",
  ],
  answer: "4a : avancer de 60 pas, tourner de 90°, répéter 4 fois. Patron en croix. 4b : patron en T inversé (3 carrés en ligne, 2 carrés vers le bas).",
}
