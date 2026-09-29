const programme = ({ M, N, P, R, T }) => `définir carré
répéter 4 fois
  avancer de ${M} pas
  tourner ↻ de ${N} degrés

définir arêtes latérales
tourner ↺ de ${R} degrés
avancer de ${P} pas
tourner ↻ de 120 degrés
avancer de 80 pas

quand le drapeau est cliqué
effacer tout
aller à x: 0 y: 0
s'orienter à 90
stylo en position d'écriture
carré
répéter ${T} fois
  arêtes latérales
  tourner ↻ de 30 degrés
relever le stylo`

const TROUS = { M: '[M]', N: '[N]', P: '[P]', R: '[R]', T: '[T]' }

export default {
  id: '2025-mat1-ex6',
  session: 2025,
  sujet: 'EST MAT 1',
  exercice: 'Exercice 6 — question 3',
  titre: 'Patron de la pyramide SABCD',
  theme: 'trace',
  notions: ['bloc personnalisé', 'patron', 'pyramide', 'triangle équilatéral'],
  echelle: '1 cm pour 20 pas',
  image: 'enonces/2025-mat1-ex6.webp',
  enonce: `On considère la pyramide régulière SABCD. Sa base est un carré ABCD de côté 4 cm et ses faces latérales SAB, SBC, SCD et SDA sont des triangles équilatéraux.

La figure 4 est un patron de la pyramide SABCD (il n'est pas représenté en vraie grandeur). Le programme incomplet ci-dessous, réalisé à l'aide du logiciel Scratch, permet de construire la figure 4 en partant du point A.

Le point de départ de la figure a pour coordonnées (0 ; 0). On rappelle que la commande « s'orienter à 90 » permet de s'orienter vers la droite.`,
  programmes: [{ id: 'p', titre: 'Script et blocs', code: programme(TROUS) }],
  questions: [
    {
      num: '3',
      texte: 'En prenant 1 cm pour 20 pas, déterminer, sans justifier, les valeurs à attribuer aux lettres M, N, P, R et T pour que le script proposé permette de construire cette figure.',
      correction: `- Côté du carré : 4 cm × 20 = 80 pas, donc **M = 80** ; carré tracé en tournant à droite de **N = 90**°.
- Les faces latérales sont des triangles équilatéraux de côté 80 : **P = 80**.
- Depuis A, orienté vers la droite, le lutin doit monter vers le sommet du triangle : il tourne à gauche de **R = 60**° (angle du triangle équilatéral), avance de 80, tourne à droite de 120° et redescend de 80 jusqu'à B. Il est alors orienté à 150° et le « tourner ↻ de 30 » l'oriente vers le bas, le long de [BC].
- Il y a 4 faces latérales : **T = 4**.`,
      atelier: {
        consigne: 'Remplace M, N, P, R et T par des nombres pour obtenir le patron de la pyramide.',
        depart: programme(TROUS),
        solution: programme({ M: 80, N: 90, P: 80, R: 60, T: 4 }),
        verif: 'figure',
        figureEnonce: true,
      },
    },
  ],
}
