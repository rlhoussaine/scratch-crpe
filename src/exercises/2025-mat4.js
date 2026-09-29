const COMMUN = `quand le drapeau est cliqué
aller à x: -160 y: -100
s'orienter à 90
effacer tout
mettre la taille du stylo à 4
stylo en position d'écriture
Motif`

const APOLLINE = `définir Motif
avancer de 10 pas
tourner ↺ de 90 degrés
avancer de 30 pas
tourner ↺ de 90 degrés
avancer de 20 pas
répéter 2 fois
  tourner ↺ de 90 degrés
  avancer de 10 pas
tourner ↻ de 90 degrés
avancer de 20 pas`

const KYLIAN = `définir Motif
avancer de 10 pas
tourner ↺ de 90 degrés
avancer de 30 pas
répéter 2 fois
  tourner ↺ de 90 degrés
  avancer de 10 pas
  tourner ↺ de 90 degrés
  avancer de 10 pas
  tourner ↺ de 90 degrés
  avancer de 10 pas
tourner ↺ de 90 degrés`

const SAKHINA = `définir Motif
avancer de 10 pas
tourner ↺ de 90 degrés
avancer de 30 pas
répéter 2 fois
  tourner ↺ de 90 degrés
  avancer de 10 pas
  tourner ↺ de 90 degrés
  avancer de 10 pas
  tourner ↻ de 90 degrés
  avancer de 10 pas
tourner ↺ de 90 degrés`

const MOTIF_CIBLE = `${SAKHINA}\n\n${COMMUN}`

const ROTATION = `${SAKHINA}

quand le drapeau est cliqué
aller à x: 0 y: 0
s'orienter à 90
effacer tout
mettre la taille du stylo à 2
stylo en position d'écriture
répéter 4 fois
  Motif
  tourner ↻ de 90 degrés`

export default {
  id: '2025-mat4-ex3',
  session: 2025,
  sujet: 'EST MAT 4',
  exercice: 'Exercice 3',
  titre: 'Qui a le bon script ? Motif et rotation',
  theme: 'trace',
  notions: ['débogage', 'quadrillage', 'rotation', 'bloc personnalisé'],
  echelle: '1 cm pour 10 pixels',
  image: 'enonces/2025-mat4-ex3.webp',
  zoom: 4,
  enonce: `Une enseignante a proposé à trois élèves de la classe, Apolline, Kylian et Sakhina, de tracer un motif (une colonne de 3 carreaux avec un carreau accolé à gauche de celui du milieu) à l'aide du logiciel Scratch. Le quadrillage est constitué de carrés de 10 pixels de côté ; le point de départ est le coin inférieur gauche de la colonne.

Elle a donné aux trois élèves un script commun à intégrer dans leur programme. On rappelle que « s'orienter à 90 » signifie « s'orienter vers la droite ». Chaque élève a produit un script définissant le bloc « Motif ».`,
  programmes: [
    { id: 'commun', titre: 'Script commun', code: COMMUN },
    { id: 'apolline', titre: 'Script d\'Apolline', code: APOLLINE },
    { id: 'kylian', titre: 'Script de Kylian', code: KYLIAN },
    { id: 'sakhina', titre: 'Script de Sakhina', code: SAKHINA },
  ],
  figures: [{ titre: 'Motif souhaité', code: MOTIF_CIBLE }],
  questions: [
    {
      num: '1',
      texte: 'Tracer le motif obtenu par Apolline si elle appuie sur le drapeau, en prenant pour échelle : 1 cm pour 10 pixels.',
      correction: `Depuis le point de départ : 1 cm vers la droite, 3 cm vers le haut, 2 cm vers la gauche, 1 cm vers le bas, 1 cm vers la droite, puis 2 cm vers le bas pour revenir au départ.

On obtient une colonne de 3 carreaux avec un carreau accolé à gauche **du carreau du haut** (et non du milieu) : une forme de « Γ ».`,
      atelier: { consigne: 'Script commun + bloc d\'Apolline : lance-le (zoom ×4 conseillé).', depart: `${APOLLINE}\n\n${COMMUN}` },
    },
    {
      num: '2',
      texte: 'Quel élève a un script permettant d\'obtenir le motif souhaité ?',
      correction: `**Sakhina.**

- Apolline : le carreau de gauche est accolé en haut (voir question 1).
- Kylian : les trois rotations à gauche dans la boucle font repartir le lutin vers la droite, à l'intérieur de la colonne ; le motif est faux.
- Sakhina : après la colonne, le lutin fait gauche-gauche-droite deux fois et dessine exactement le contour du carreau du milieu à gauche, puis revient au départ orienté vers la droite.`,
      atelier: {
        consigne: 'Écris (ou corrige) le bloc « Motif » pour tracer le motif souhaité. Tu peux partir du script de Kylian.',
        depart: `${KYLIAN}\n\n${COMMUN}`,
        solution: MOTIF_CIBLE,
        verif: 'figure',
        figureEnonce: true,
      },
    },
    {
      num: '3',
      texte: 'On utilise ce motif pour obtenir une figure formée de 4 motifs numérotés 1 à 4 autour d\'un point A. Quelle est la nature de la transformation du plan qui permet de passer à la fois du motif 1 au motif 2, du motif 2 au motif 3 et du motif 3 au motif 4 ? Préciser les éléments caractéristiques de cette transformation.',
      correction: `Une **rotation de centre A et d'angle 90° dans le sens des aiguilles d'une montre** (sens indirect).

On peut le vérifier en Scratch : répéter 4 fois « Motif » puis « tourner ↻ de 90 degrés » à partir du point A.`,
      atelier: {
        consigne: 'Observe la figure obtenue en répétant 4 fois le motif avec une rotation de 90°.',
        depart: ROTATION,
        figureEnonce: true,
      },
    },
  ],
}
