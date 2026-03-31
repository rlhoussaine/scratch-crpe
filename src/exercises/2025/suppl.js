export const exercise2025Suppl = {
  id: '2025-S2-5',
  year: 2025,
  session: 'Suppl.',
  title: 'Bloc triangle + patron pyramide carrée',
  description: "La directrice fabrique des bougies avec des moules pyramidaux (base carrée, toutes arêtes = 4 cm). 10 pas = 1 cm.",
  subExercises: [
    {
      id: '2025-S2-5-4a',
      title: 'Triangle équilatéral de côté 40 pas',
      subtitle: '4a — Triangle équilatéral',
      question: "Compléter les lignes L1 et L2 du bloc Triangle pour tracer un triangle équilatéral de côté 40 pas.",
      blocks: [
        {
          type: 'definirBloc', args: ['Triangle'], category: 'custom',
          body: [
            { type: 'styloPoser', args: [], category: 'pen' },
            {
              type: 'repeter', args: [3], category: 'control',
              body: [
                { type: 'avancer', args: [40], category: 'motion' },
                { type: 'tournerDroite', args: [120], category: 'motion' },
              ]
            },
            { type: 'styloRelever', args: [], category: 'pen' },
          ]
        },
        { type: 'effacer', args: [], category: 'pen' },
        { type: 'allerA', args: [0, 0], category: 'motion' },
        { type: 'orienter', args: [90], category: 'motion' },
        { type: 'appelerBloc', args: ['Triangle'], category: 'custom' },
      ],
      answer: "L1 : avancer de 40 pas (car 4 cm × 10 = 40 pas). L2 : tourner droite de 120 degrés (angle extérieur d'un triangle équilatéral).",
    },
    {
      id: '2025-S2-5-4b',
      title: 'Patron de la pyramide',
      subtitle: '4b — Patron pyramide',
      question: "Compléter les lignes L3, L4, L5 du script pour tracer le patron du moule type B (pyramide à base carrée, arêtes = 4 cm, 10 pas = 1 cm). Le patron est un carré central avec 4 triangles équilatéraux sur chaque côté.",
      blocks: [
        {
          type: 'definirBloc', args: ['Triangle'], category: 'custom',
          body: [
            { type: 'styloPoser', args: [], category: 'pen' },
            {
              type: 'repeter', args: [3], category: 'control',
              body: [
                { type: 'avancer', args: [40], category: 'motion' },
                { type: 'tournerDroite', args: [120], category: 'motion' },
              ]
            },
            { type: 'styloRelever', args: [], category: 'pen' },
          ]
        },
        { type: 'effacer', args: [], category: 'pen' },
        { type: 'allerA', args: [-20, -20], category: 'motion' },
        { type: 'orienter', args: [90], category: 'motion' },
        { type: 'styloPoser', args: [], category: 'pen' },
        {
          type: 'repeter', args: [4], category: 'control',
          body: [
            { type: 'avancer', args: [40], category: 'motion' },
            { type: 'tournerDroite', args: [90], category: 'motion' },
          ]
        },
        { type: 'styloRelever', args: [], category: 'pen' },
        { type: 'allerA', args: [-20, -20], category: 'motion' },
        { type: 'orienter', args: [90], category: 'motion' },
        {
          type: 'repeter', args: [4], category: 'control',
          body: [
            { type: 'tournerGauche', args: [90], category: 'motion' },
            { type: 'appelerBloc', args: ['Triangle'], category: 'custom' },
            { type: 'tournerDroite', args: [90], category: 'motion' },
            { type: 'avancer', args: [40], category: 'motion' },
            { type: 'tournerDroite', args: [90], category: 'motion' },
          ]
        },
      ],
      answer: "L3 : répéter 4 fois. L4 : appeler Triangle. L5 : avancer de 40 pas. Le patron est un carré central entouré de 4 triangles équilatéraux.",
    }
  ],
  hints: ["Un triangle équilatéral a 3 côtés égaux et des angles extérieurs de 120°."],
  answer: "L1=répéter 3 fois, L2=avancer 40 pas. Pour le patron : L3=répéter 4 fois, L4=appeler Triangle, L5=avancer 40 pas.",
  blocks: [],
}
