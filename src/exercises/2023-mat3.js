const GUIRLANDE = `quand le drapeau est cliqué
cacher
effacer tout
stylo en position d'écriture
répéter 4 fois
  avancer de 100 pas
  tourner ↻ de 90 degrés`

const etoile = (n, angle, cote = 80) => `quand le drapeau est cliqué
cacher
aller à x: 0 y: 0
s'orienter à 90
effacer tout
stylo en position d'écriture
répéter ${n} fois
  avancer de ${cote} pas
  tourner ↺ de ${angle} degrés
  avancer de ${cote} pas
  tourner ↻ de 72 degrés
relever le stylo`

export default {
  id: '2023-mat3-ex3',
  session: 2023,
  sujet: 'EST MAT 3',
  exercice: 'Exercice 3',
  titre: 'Guirlande et étoile à cinq branches',
  theme: 'trace',
  notions: ['quadrilatères', 'carré', 'pentagone', 'étoile', 'angles'],
  image: 'enonces/2023-mat3-ex3.webp',
  enonce: `Un enseignant de CM2 souhaite créer avec ses élèves des décorations pour la salle de classe.

Pour la guirlande (question 1), le lutin se trouve au départ en x = −40, y = −24, orienté à 45 (informations visibles dans le panneau du lutin sur la capture de l'énoncé).`,
  programmes: [
    { id: 'guirlande', titre: 'Script de la guirlande (question 1)', code: GUIRLANDE, initial: { x: -40, y: -24, direction: 45 } },
    { id: 'etoile', titre: 'Script de l\'étoile (question 2.c)', code: etoile('[L7]', '[L9]'), lignes: 'avec-chapeau' },
  ],
  questions: [
    {
      num: '1',
      texte: `Un premier groupe fabriquera une guirlande constituée d'un motif proposé par l'enseignant dans le script ci-dessus. En voyant apparaître la figure :
- Pierre dit : « c'est un losange » ;
- Ana dit : « ce n'est pas un rectangle » ;
- Karim dit : « c'est un quadrilatère » ;
- Lucie dit : « c'est un carré ».

En utilisant le script et les propriétés des quadrilatères, dire si chaque affirmation est vraie ou fausse en justifiant.`,
      correction: `Le script trace 4 côtés de 100 pas en tournant 4 fois de 90° : c'est un **carré** (4 côtés égaux et 4 angles droits), simplement « posé sur la pointe » car le lutin est orienté à 45°.

- Pierre : **vrai**, un carré a 4 côtés égaux, c'est un losange particulier.
- Ana : **faux**, un carré a 4 angles droits, c'est un rectangle particulier.
- Karim : **vrai**, la figure a 4 côtés.
- Lucie : **vrai**.

L'orientation de la figure ne change pas sa nature.`,
      atelier: {
        consigne: 'Lance le script : le lutin part de (−40 ; −24), orienté à 45°.',
        depart: GUIRLANDE,
        initial: { x: -40, y: -24, direction: 45 },
      },
    },
    {
      num: '2.a',
      texte: 'Pour construire des pentagones à la règle et au compas, l\'enseignant propose un programme de construction à partir d\'un segment [RS] : en choisissant [RS] de longueur 4 cm, on obtient un pentagone dont les côtés mesurent √(10 − 2√5) cm. Montrer que pour obtenir un pentagone dont les côtés mesurent 7 cm, il faut commencer par construire un segment [RS] mesurant environ 11,9 cm.',
      correction: 'La longueur des côtés est proportionnelle à RS : RS = 4 × 7 ÷ √(10 − 2√5) ≈ 28 ÷ 2,351 ≈ **11,9 cm**.',
    },
    {
      num: '2.c',
      texte: 'L\'enseignant montre une étoile à cinq branches obtenue avec Scratch. Recopier et compléter les lignes 7 et 9 du script utilisé pour construire l\'étoile. (On rappelle que lorsque le lutin est orienté à 90°, il se déplace vers la droite.)',
      correction: `Il y a 5 branches : **ligne 7 : répéter 5 fois**.

À chaque tour, le lutin tourne de x° vers la gauche puis de 72° vers la droite ; au total, il doit faire un tour complet (360°) vers la gauche en 5 tours : 5 × (x − 72) = 360, donc x − 72 = 72 et **ligne 9 : tourner ↺ de 144 degrés**.

(On peut aussi raisonner sur la pointe de l'étoile : son angle mesure 36°, donc le lutin tourne de 180° − 36° = 144°.)`,
      atelier: {
        consigne: 'Complète les cases L7 (ligne 7) et L9 (ligne 9) pour obtenir l\'étoile à cinq branches.',
        depart: etoile('[L7]', '[L9]'),
        solution: etoile(5, 144),
        verif: 'figure',
        figureEnonce: true,
      },
    },
    {
      num: '2.d',
      texte: 'Quel est le périmètre, en pas, de cette étoile ?',
      correction: 'L\'étoile a 10 côtés de 80 pas : **800 pas**.',
    },
    {
      num: '2.e',
      texte: 'L\'enseignant souhaite doubler le périmètre de son étoile. Recopier les quatre lignes à l\'intérieur du bloc « répéter » (lignes 8 à 11), en apportant les modifications nécessaires pour obtenir cette nouvelle étoile.',
      correction: 'On double la longueur de chaque côté, sans changer les angles : avancer de **160** pas, tourner ↺ de 144 degrés, avancer de **160** pas, tourner ↻ de 72 degrés.',
      atelier: {
        consigne: 'Modifie l\'intérieur de la boucle pour obtenir une étoile de périmètre double.',
        depart: etoile(5, 144),
        solution: etoile(5, 144, 160),
        verif: 'figure',
      },
    },
  ],
}
