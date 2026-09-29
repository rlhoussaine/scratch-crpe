const triangle = (l1, l2) => `définir triangle
répéter ${l1} fois
  avancer de 40 pas
  tourner ↺ de ${l2} degrés`

const script = (l3, l4, l5) => `quand le drapeau est cliqué
aller à x: 0 y: 0
s'orienter à 90
effacer tout
stylo en position d'écriture
répéter ${l3} fois
  triangle
  avancer de ${l4} pas
  tourner ↻ de ${l5} degrés`

const TEST_TRIANGLE = `quand le drapeau est cliqué
effacer tout
aller à x: 0 y: 0
s'orienter à 90
stylo en position d'écriture
triangle`

export default {
  id: '2025-mat3-ex5',
  session: 2025,
  sujet: 'EST MAT 3',
  exercice: 'Exercice 5 — question 4',
  titre: 'Patron du moule pyramidal',
  theme: 'trace',
  notions: ['bloc personnalisé', 'triangle équilatéral', 'patron', 'pyramide'],
  echelle: '10 pas pour 1 cm',
  image: 'enonces/2025-mat3-ex5.webp',
  enonce: `Une directrice organise des ateliers de confection de bougies. Le moule de type B est une pyramide régulière à base carrée dont toutes les arêtes mesurent 4 cm ; son patron est formé d'un carré et de quatre triangles équilatéraux.

On rappelle que « s'orienter à 90 » signifie s'orienter vers la droite.`,
  programmes: [
    { id: 'bloc', titre: 'Bloc « triangle »', code: triangle('[L1]', '[L2]'), etiquettes: { 2: 'L1', 4: 'L2' } },
    { id: 'script', titre: 'Script', code: script('[L3]', '[L4]', '[L5]'), etiquettes: { 6: 'L3', 8: 'L4', 9: 'L5' } },
  ],
  questions: [
    {
      num: '4.a',
      texte: 'Indiquer comment compléter les lignes L1 et L2 du bloc « triangle » pour qu\'il permette de tracer un triangle équilatéral de côté 40 pas. Aucune justification n\'est attendue.',
      correction: '**L1 : répéter 3 fois** ; **L2 : tourner ↺ de 120 degrés** (angle extérieur = 180° − 60°).',
      atelier: {
        consigne: 'Complète L1 et L2, puis lance le petit script de test qui appelle le bloc.',
        depart: `${triangle('[L1]', '[L2]')}\n\n${TEST_TRIANGLE}`,
        solution: `${triangle(3, 120)}\n\n${TEST_TRIANGLE}`,
        verif: 'figure',
      },
    },
    {
      num: '4.b',
      texte: 'Indiquer comment compléter les lignes L3, L4 et L5 du script pour qu\'il trace le patron du moule de type B représenté dans le tableau en début d\'énoncé (10 pas représentent 1 cm).',
      correction: `L'arête mesure 4 cm, soit 40 pas : chaque triangle est posé sur un côté du carré.

- **L3 : répéter 4 fois** (4 faces latérales) ;
- **L4 : avancer de 40 pas** (on parcourt un côté du carré, qui se trace au passage) ;
- **L5 : tourner ↻ de 90 degrés** (on tourne au coin du carré).

Les triangles étant tracés en tournant vers la gauche, ils se trouvent à l'extérieur du carré, lui-même parcouru en tournant vers la droite.`,
      atelier: {
        consigne: 'Complète L1 à L5 pour obtenir le patron (un carré entouré de quatre triangles équilatéraux).',
        depart: `${triangle('[L1]', '[L2]')}\n\n${script('[L3]', '[L4]', '[L5]')}`,
        solution: `${triangle(3, 120)}\n\n${script(4, 40, 90)}`,
        verif: 'figure',
        figureEnonce: true,
      },
    },
  ],
}
