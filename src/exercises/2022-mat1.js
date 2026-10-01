const MOTIF = `définir motif
répéter 2 fois
  avancer de C pas
  tourner ↺ de 45 degrés
  avancer de C pas
  tourner ↺ de 135 degrés`

const programme2 = (n, a, suite = '  ajouter 30 à C') => `quand le drapeau est cliqué
aller à x: 0 y: 0
s'orienter à 90
effacer tout
stylo en position d'écriture
mettre C à 30
répéter ${n} fois
  motif
  tourner ↺ de ${a} degrés
${suite}`

export default {
  id: '2022-mat1-ex4',
  session: 2022,
  sujet: 'EST MAT 1',
  exercice: 'Exercice 4',
  titre: 'Le bloc « motif » et la rosace de losanges',
  theme: 'trace',
  notions: ['bloc personnalisé', 'variable', 'boucle', 'losange'],
  echelle: '1 cm pour 10 pixels',
  image: 'enonces/2022-mat1-ex4.webp',
  enonce: `Le programme ci-contre (*programme 1*) a été écrit avec le logiciel Scratch.

Rappel : « s'orienter à 90 » = à droite ; « s'orienter à -90 » = à gauche ; « s'orienter à 0 » = vers le haut ; « s'orienter à 180 » = vers le bas.`,
  programmes: [
    { id: 'p1', titre: 'Programme 1', code: MOTIF },
    { id: 'p2', titre: 'Programme 2', code: programme2('[N]', '[A]') },
  ],
  questions: [
    {
      num: '1',
      texte: 'En prenant C = 50 et 1 cm pour 10 pixels, tracer la figure construite en utilisant le *Programme 1*.',
      correction: `Le bloc « motif » répète deux fois : avancer de C, tourner de 45° vers la gauche, avancer de C, tourner de 135° vers la gauche.

Avec C = 50 pixels, soit **5 cm**, on obtient un quadrilatère dont les 4 côtés mesurent 5 cm, avec des angles de 135° et 45° (angles intérieurs = 180° − angle de rotation).`,
      atelier: {
        consigne: 'Le bloc « motif » est appelé une fois avec C = 50. Lance le programme pour observer la figure.',
        depart: `${MOTIF}

quand le drapeau est cliqué
effacer tout
aller à x: 0 y: 0
s'orienter à 90
mettre C à 50
stylo en position d'écriture
motif`,
      },
    },
    {
      num: '2',
      texte: 'Quelle est la nature de la figure tracée ? Justifier la réponse.',
      correction: `C'est un **losange** : ses quatre côtés ont la même longueur C.

Ce n'est pas un carré : ses angles mesurent 135° et 45° (le lutin tourne de 45° puis de 135°), ils ne sont pas droits.`,
    },
    {
      num: '3.a',
      texte: 'On écrit le *programme 2* en utilisant le bloc précédent, afin d\'obtenir la figure représentée ci-dessous. Quelles valeurs attribuer aux lettres A et N dans le programme 2 pour obtenir la figure correspondante ?',
      correction: `On compte **4 losanges** sur la figure, de côtés 30, 60, 90 et 120 pixels (C augmente de 30 à chaque tour) : **N = 4**.

Deux losanges successifs sont décalés de 45° (le premier part vers la droite, le deuxième vers la direction 45°, le troisième vers le haut, le quatrième vers la direction −45°) : **A = 45**.`,
      atelier: {
        consigne: 'Remplace N et A dans le programme 2 pour obtenir la figure de l\'énoncé, puis clique sur « Vérifier ».',
        depart: `${MOTIF}\n\n${programme2('[N]', '[A]')}`,
        solution: `${MOTIF}\n\n${programme2(4, 45)}`,
        verif: 'figure',
        figureEnonce: true,
      },
    },
    {
      num: '3.b',
      texte: 'Quelle est la valeur de la variable C une fois le programme exécuté ?',
      correction: 'C vaut 30 au départ et augmente de 30 à chacun des 4 passages dans la boucle : C = 30 + 4 × 30 = **150**. (Le dernier losange a été tracé avec C = 120, puis C a encore été augmentée.)',
      atelier: {
        consigne: 'Exécute le programme complété et lis la valeur de C dans le moniteur de variables.',
        depart: `${MOTIF}\n\n${programme2(4, 45)}`,
      },
    },
    {
      num: '4',
      texte: 'Comment peut-on modifier le programme 2 pour obtenir la figure ci-dessous, pour laquelle chaque segment mesure 30 pixels ?',
      correction: `Il faut 4 losanges identiques de côté 30, tournés d'un quart de tour :

- **N = 4** et **A = 90** ;
- **supprimer** le bloc « ajouter 30 à C » (ou le remplacer par « ajouter 0 à C ») pour que C reste égale à 30.`,
      atelier: {
        consigne: 'Modifie le programme 2 (valeurs et blocs) pour obtenir le moulinet de 4 losanges de côté 30.',
        depart: `${MOTIF}\n\n${programme2('[N]', '[A]')}`,
        solution: `${MOTIF}\n\n${programme2(4, 90, '')}`,
        verif: 'figure',
        figureEnonce: true,
      },
    },
  ],
}
