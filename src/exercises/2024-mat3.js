const figureDeBase = (n = 4, angle = 90) => `définir Figure de base
stylo en position d'écriture
répéter ${n} fois
  avancer de longueur pas
  tourner ↺ de ${angle} degrés`

const SCRIPT = `quand le drapeau est cliqué
effacer tout
mettre longueur à 50
répéter 2 fois
  s'orienter à 90
  Figure de base
  relever le stylo
  avancer de longueur + 200 pas
  mettre longueur à longueur * 2`

export default {
  id: '2024-mat3-ex4',
  session: 2024,
  sujet: 'EST MAT 3',
  exercice: 'Exercice 4',
  titre: 'Figure de base : du carré au triangle équilatéral',
  theme: 'trace',
  notions: ['bloc personnalisé', 'variable', 'agrandissement', 'aires'],
  echelle: '1 mm pour 5 pas',
  image: 'enonces/2024-mat3-ex4.webp',
  enonce: `Dans le script du programme Scratch ci-dessous, on précise que « longueur » est une variable. On rappelle que l'instruction « s'orienter à 90 » signifie s'orienter vers la droite.

Le lutin part du centre de la scène (0 ; 0).`,
  programmes: [
    { id: 'bloc', titre: 'Bloc « Figure de base »', code: figureDeBase() },
    { id: 'script', titre: 'Script (drapeau vert)', code: SCRIPT },
  ],
  questions: [
    {
      num: '1',
      texte: 'Quelle est la nature de la figure obtenue en effectuant le bloc « figure de base » ?',
      correction: 'Quatre côtés de même longueur et quatre rotations de 90° (angles droits) : un **carré** de côté « longueur ».',
    },
    {
      num: '2',
      texte: 'En prenant 1 mm pour 5 pas, tracer la figure obtenue après avoir cliqué sur le drapeau vert.',
      correction: `- 1er tour : longueur = 50. Carré de 50 pas (**1 cm**) tracé vers le haut à partir de (0 ; 0). Le lutin avance ensuite, stylo relevé, de 50 + 200 = 250 pas (5 cm) ; longueur devient 100.
- 2e tour : carré de 100 pas (**2 cm**) à partir de (250 ; 0).

On obtient deux carrés de côtés 1 cm et 2 cm, posés sur la même droite, séparés de 4 cm.`,
      atelier: {
        consigne: 'Lance le script et observe les deux carrés.',
        depart: `${figureDeBase()}\n\n${SCRIPT}`,
      },
    },
    {
      num: '3.a',
      texte: 'On souhaite désormais que la figure de base soit un triangle équilatéral. Quelle(s) modification(s) doit-on effectuer dans le bloc « figure de base » ?',
      correction: 'Remplacer « répéter 4 fois » par **« répéter 3 fois »** et tourner de **120°** au lieu de 90° (angle extérieur du triangle équilatéral : 180° − 60°).',
      atelier: {
        consigne: 'Modifie le bloc « Figure de base » pour obtenir des triangles équilatéraux.',
        depart: `${figureDeBase()}\n\n${SCRIPT}`,
        solution: `${figureDeBase(3, 120)}\n\n${SCRIPT}`,
        verif: 'figure',
      },
    },
    {
      num: '3.b',
      texte: 'Quel est le rapport entre les aires des deux triangles obtenus ?',
      correction: 'Le second triangle est un agrandissement du premier de rapport 100 ÷ 50 = 2. Les aires sont multipliées par 2² : **l\'aire du grand triangle est 4 fois celle du petit**.',
    },
  ],
}
