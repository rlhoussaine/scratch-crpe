const ADAM = `quand le drapeau est cliqué
demander "Choisis un nombre" et attendre
mettre nombre départ à réponse
mettre valeur 1 à 2 * nombre départ
mettre valeur 2 à valeur 1 + 3
mettre valeur 3 à nombre départ - 2
mettre résultat à valeur 2 * valeur 3
dire regrouper("Le résultat du programme est", résultat)`

const PAULINE_DEPART = `quand le drapeau est cliqué
demander "Choisis un nombre" et attendre
dire regrouper("Le résultat du programme est ", résultat)`

const PAULINE = `quand le drapeau est cliqué
demander "Choisis un nombre" et attendre
mettre résultat à réponse * réponse
mettre résultat à résultat - 3
mettre résultat à résultat * 2
mettre résultat à résultat - réponse
dire regrouper("Le résultat du programme est ", résultat)`

export default {
  id: '2022-mat2-ex4',
  session: 2022,
  sujet: 'EST MAT 2',
  exercice: 'Exercice 4',
  titre: 'Les programmes d\'Adam et de Pauline',
  theme: 'calcul',
  notions: ['programme de calcul', 'variable', 'calcul littéral', 'équation produit', 'tableur'],
  image: 'enonces/2022-mat2-ex4.webp',
  entrees: [3],
  enonce: `Adam a réalisé le programme ci-contre à l'aide du logiciel Scratch.

**Programme de Pauline** :
- Choisis un nombre.
- Élève-le au carré.
- Soustrais 3.
- Multiplie par 2.
- Soustrais le nombre de départ.`,
  programmes: [{ id: 'adam', titre: 'Programme d\'Adam', code: ADAM }],
  questions: [
    {
      num: '1.a',
      texte: 'Montrer que si le nombre de départ est 3, le résultat est égal à 9.',
      correction: `valeur 1 = 2 × 3 = 6 ; valeur 2 = 6 + 3 = 9 ; valeur 3 = 3 − 2 = 1 ; résultat = 9 × 1 = **9**.

Remarque : le texte « Le résultat du programme est » se termine sans espace, et « regrouper » colle les deux morceaux : le lutin dit « Le résultat du programme est9 ».`,
      atelier: { consigne: 'Lance le programme d\'Adam et réponds 3 à la question du lutin.', depart: ADAM, entrees: [3] },
    },
    {
      num: '1.b',
      texte: 'Quel est le résultat donné par le programme si le nombre de départ est 2,4 ?',
      correction: 'valeur 1 = 4,8 ; valeur 2 = 7,8 ; valeur 3 = 0,4 ; résultat = 7,8 × 0,4 = **3,12**.',
      atelier: { consigne: 'Teste le programme avec 2,4 (tu peux taper 2,4 ou 2.4).', depart: ADAM, entrees: [2.4] },
    },
    {
      num: '1.c',
      texte: 'Soit x le nombre de départ. Montrer que le programme d\'Adam retourne le nombre 2x² − x − 6.',
      correction: `valeur 2 = 2x + 3 et valeur 3 = x − 2, donc le programme retourne (2x + 3)(x − 2).

En développant : (2x + 3)(x − 2) = 2x² − 4x + 3x − 6 = **2x² − x − 6**.`,
    },
    {
      num: '2.a',
      texte: 'Pauline propose le programme de calcul ci-dessus. Montrer que si le nombre de départ est 3, le résultat obtenu est égal à 9.',
      correction: '3² = 9 ; 9 − 3 = 6 ; 6 × 2 = 12 ; 12 − 3 = **9**.',
    },
    {
      num: '2.b',
      texte: 'Quel est le résultat donné par le programme si le nombre de départ est 7/3 ?',
      correction: '(7/3)² = 49/9 ; 49/9 − 3 = 49/9 − 27/9 = 22/9 ; 22/9 × 2 = 44/9 ; 44/9 − 7/3 = 44/9 − 21/9 = **23/9**.',
    },
    {
      num: '3',
      texte: 'Montrer que, pour un même nombre de départ, les programmes de calcul d\'Adam et Pauline donnent le même résultat.',
      correction: `Avec le nombre de départ x, le programme de Pauline donne 2(x² − 3) − x = 2x² − 6 − x = **2x² − x − 6**.

C'est l'expression obtenue à la question 1.c pour le programme d'Adam : les deux programmes donnent le même résultat pour tout nombre de départ.`,
    },
    {
      num: '4',
      texte: 'Déterminer le ou les nombres de départ possibles pour que les résultats des programmes de calcul soient nuls. Justifier.',
      correction: `D'après les questions 1.c et 3, les deux programmes donnent (2x + 3)(x − 2).

Un produit est nul si et seulement si l'un de ses facteurs est nul : 2x + 3 = 0 ou x − 2 = 0, soit **x = −1,5** ou **x = 2**.`,
      atelier: { consigne: 'Vérifie avec −1.5 puis avec 2 : le lutin doit dire 0.', depart: ADAM, entrees: [-1.5] },
    },
    {
      num: '5',
      texte: 'Adam souhaite automatiser les calculs de son programme pour les entiers naturels. Il utilise un tableur (colonne A : nombre de départ 1, 2, 3, 4, 5 en A2:A6 ; colonne B : résultat du programme −5, 0, 9, 22, 39). Quelle formule doit-il saisir dans la case B2 pour qu\'il puisse l\'étirer vers le bas sur l\'ensemble de la colonne ?',
      correction: 'Par exemple **=2*A2^2-A2-6**, ou **=(2*A2+3)*(A2-2)**. La référence relative A2 devient A3, A4… quand on étire la formule vers le bas. Contrôle : pour A2 = 1, 2 − 1 − 6 = −5.',
    },
    {
      num: 'Prolongement',
      bonus: true,
      texte: 'Écrire le programme de Pauline en Scratch (le résultat doit être « dit » par le lutin), puis vérifier qu\'il donne les mêmes résultats que celui d\'Adam.',
      correction: 'Une solution possible : mettre résultat à réponse × réponse, puis mettre résultat à résultat − 3, puis mettre résultat à résultat × 2, puis mettre résultat à résultat − réponse (« ajouter -3 à résultat » convient aussi pour la deuxième étape).',
      atelier: {
        consigne: 'Ajoute les blocs « mettre … à … » entre « demander » et « dire » pour programmer les étapes de Pauline, puis clique sur « Vérifier » : le programme est testé avec plusieurs nombres de départ.',
        depart: PAULINE_DEPART,
        solution: PAULINE,
        verif: { type: 'dire', entrees: [3, 2.4, 0, -1.5, 2, 10] },
        entrees: [3],
      },
    },
  ],
}
