const triangle = (n = 3, angle = 120) => `définir Triangle
stylo en position d'écriture
répéter ${n} fois
  avancer de côté pas
  tourner ↺ de ${angle} degrés`

const SCRIPT = `quand le drapeau est cliqué
effacer tout
relever le stylo
aller à x: -75 y: 50
s'orienter à 90
mettre côté à 100
répéter 5 fois
  Triangle
  avancer de côté pas
  ajouter -20 à côté`

export default {
  id: '2023-mat1-ex3',
  session: 2023,
  sujet: 'EST MAT 1',
  exercice: 'Exercice 3',
  titre: 'Triangles de tailles différentes',
  theme: 'trace',
  notions: ['bloc personnalisé', 'variable', 'boucle', 'triangle équilatéral', 'hexagone'],
  image: 'enonces/2023-mat1-ex3.webp',
  echelle: '1 cm pour 20 pas',
  enonce: `On donne le programme ci-contre qui permet de tracer des triangles de tailles différentes. Ce programme comporte une variable nommée « côté ». Les longueurs sont données en pixels.

On rappelle que l'instruction « s'orienter à 90 » signifie que l'on se dirige vers la droite.`,
  programmes: [
    { id: 'script', titre: 'Script', code: SCRIPT },
    { id: 'bloc', titre: 'Bloc Triangle', code: triangle() },
  ],
  questions: [
    {
      num: '1.a',
      texte: 'Répondre sans justifier. L\'utilisateur clique sur le drapeau. Quelles sont les coordonnées du point de départ du tracé ?',
      correction: 'Le stylo est relevé pendant le déplacement « aller à x: -75 y: 50 » : le tracé commence au point de coordonnées **(−75 ; 50)**.',
    },
    {
      num: '1.b',
      texte: 'Combien de triangles sont dessinés par le script ?',
      correction: 'Le bloc « Triangle » est appelé dans une boucle « répéter 5 fois » : **5 triangles**.',
    },
    {
      num: '1.c',
      texte: 'Quelle est la nature des triangles dessinés ?',
      correction: 'Trois côtés de même longueur « côté » et des rotations de 120° (angles intérieurs de 60°) : des triangles **équilatéraux**.',
    },
    {
      num: '1.d',
      texte: 'Quelle est la longueur (en pas) d\'un côté du deuxième triangle tracé ?',
      correction: 'Après le premier triangle, on ajoute −20 à « côté » : le deuxième triangle a des côtés de **80 pas**.',
    },
    {
      num: '2',
      texte: 'Tracer le dessin obtenu par ce programme en prenant comme échelle 1 cm pour 20 pas.',
      correction: `Cinq triangles équilatéraux posés côte à côte sur une même droite horizontale, de gauche à droite, de côtés 100, 80, 60, 40 et 20 pas, soit **5 cm, 4 cm, 3 cm, 2 cm et 1 cm**.

Chaque triangle est tracé « au-dessus » de sa base (rotations vers la gauche) et le lutin avance ensuite de « côté » : les triangles se touchent par un sommet. La base totale mesure 300 pas = 15 cm.`,
      atelier: {
        consigne: 'Lance le programme de l\'énoncé et observe la figure.',
        depart: `${triangle()}\n\n${SCRIPT}`,
      },
    },
    {
      num: '3',
      texte: 'Si au lieu de triangles on voulait obtenir des hexagones réguliers, que devrait-on changer dans les instructions du bloc triangle ?',
      correction: 'Un hexagone régulier a 6 côtés et le lutin doit tourner de 360° ÷ 6 = 60° à chaque sommet : remplacer « répéter 3 fois » par **« répéter 6 fois »** et « tourner ↺ de 120 degrés » par **« tourner ↺ de 60 degrés »**.',
      atelier: {
        consigne: 'Modifie le bloc « Triangle » pour que le programme trace des hexagones réguliers.',
        depart: `${triangle()}\n\n${SCRIPT}`,
        solution: `${triangle(6, 60)}\n\n${SCRIPT}`,
        verif: 'figure',
      },
    },
  ],
}
