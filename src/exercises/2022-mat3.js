const programme = (n, angle) => `quand le drapeau est cliqué
effacer tout
aller à x: 0 y: 0
s'orienter à 90
répéter ${n} fois
  stylo en position d'écriture
  avancer de 10
  relever le stylo
  avancer de 10${angle === null ? '' : `\n  tourner ↻ de ${angle} degrés`}`

export default {
  id: '2022-mat3-ex4',
  session: 2022,
  sujet: 'EST MAT 3',
  exercice: 'Exercice 4',
  titre: 'Tirets et transformations',
  theme: 'trace',
  notions: ['boucle', 'stylo', 'polygone régulier', 'rotation'],
  echelle: '1 mm pour 1 pixel',
  image: 'enonces/2022-mat3-ex4.webp',
  enonce: 'Voici un programme écrit avec le logiciel Scratch (les lignes sont numérotées de 1 à 10).',
  programmes: [{ id: 'p', titre: 'Programme (lignes 1 à 10)', code: programme(4, 90), lignes: 'avec-chapeau' }],
  questions: [
    {
      num: '1',
      texte: 'Représenter la figure obtenue lorsque le programme est exécuté. On prendra 1 mm pour 1 pixel.',
      correction: `À chaque tour de boucle, le lutin trace un tiret de 10 pixels (1 cm), avance de 10 pixels sans tracer, puis tourne de 90° vers la droite.

On obtient **4 tirets de 1 cm** disposés sur les côtés d'un carré de 2 cm de côté : un tiret au début de chaque côté.`,
      atelier: {
        consigne: 'Lance le programme de l\'énoncé (la vue s\'ajuste automatiquement : les tirets ne mesurent que 10 pixels).',
        depart: programme(4, 90),
      },
    },
    {
      num: '2',
      texte: 'Marie souhaite obtenir la figure ci-dessous où chaque tiret mesure 10 pixels et est séparé du précédent de 10 pixels. Quelle(s) modification(s) doit-elle apporter au programme ?',
      correction: `Il y a **8 tirets alignés** : il faut répéter 8 fois (ligne 5 : « répéter 8 fois ») et **supprimer la rotation** (ligne 10) pour que le lutin continue tout droit.`,
      atelier: {
        consigne: 'Modifie le programme pour obtenir 8 tirets alignés.',
        depart: programme(4, 90),
        solution: programme(8, null),
        verif: 'figure',
        figureEnonce: true,
      },
    },
    {
      num: '3.a',
      texte: 'Léo souhaite modifier le programme donné pour que l\'on obtienne la figure ci-dessous (8 tirets disposés en octogone). Quelle(s) modification(s) doit-il apporter au programme de départ ?',
      correction: `La figure comporte **8 tirets** régulièrement répartis sur un octogone régulier. Il faut répéter 8 fois (ligne 5) et tourner de **360° ÷ 8 = 45°** (ligne 10 : « tourner ↻ de 45 degrés »).`,
      atelier: {
        consigne: 'Modifie le programme pour obtenir les 8 tirets disposés en octogone.',
        depart: programme(4, 90),
        solution: programme(8, 45),
        verif: 'figure',
        figureEnonce: true,
      },
    },
    {
      num: '3.b',
      texte: 'Quel type de transformation géométrique permet de passer d\'un tiret à un autre ?',
      correction: 'Une **rotation** : de centre le centre de l\'octogone régulier et d\'angle 45° (dans le sens des aiguilles d\'une montre).',
    },
  ],
}
