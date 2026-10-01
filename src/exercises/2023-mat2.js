const PROGRAMME_A = `quand le drapeau est cliqué
demander "donner un nombre" et attendre
mettre a à réponse
mettre b à 2 * a + 5
mettre c à 5 * a - 4
mettre d à b * c
dire d`

const PROGRAMME_B = `quand le drapeau est cliqué
demander "Choisir un nombre" et attendre
mettre r à 2 * réponse
mettre r à r + 5
mettre r à r * r
dire r`

export default {
  id: '2023-mat2-ex3',
  session: 2023,
  sujet: 'EST MAT 2',
  exercice: 'Exercice 3',
  titre: 'Deux programmes de calcul',
  theme: 'calcul',
  notions: ['programme de calcul', 'variable', 'équation produit', 'tableur'],
  image: 'enonces/2023-mat2-ex3.webp',
  enonce: `Voici deux programmes de calcul.

**Programme B** (en langage naturel) :
- Choisir un nombre
- Prendre son double
- Ajouter 5
- Calculer le carré du résultat
- Retourner le résultat trouvé`,
  programmes: [{ id: 'A', titre: 'Programme A', code: PROGRAMME_A }],
  questions: [
    {
      num: '1',
      texte: 'Montrer que si l\'utilisateur saisit le nombre 2, alors le programme A retourne le nombre 54.',
      correction: 'a = 2 ; b = 2 × 2 + 5 = 9 ; c = 5 × 2 − 4 = 6 ; d = b × c = 9 × 6 = **54**.',
      atelier: {
        consigne: 'Lance le programme A et réponds 2 à la question du lutin.',
        depart: PROGRAMME_A,
        entrees: [2],
      },
    },
    {
      num: '2',
      texte: 'Calculer le résultat obtenu avec le programme A si le nombre saisi par l\'utilisateur est 1,15.',
      correction: 'b = 2 × 1,15 + 5 = 7,3 ; c = 5 × 1,15 − 4 = 1,75 ; d = 7,3 × 1,75 = **12,775**.',
      atelier: { consigne: 'Teste le programme A avec 1,15 (tu peux taper 1,15 ou 1.15).', depart: PROGRAMME_A, entrees: [1.15] },
    },
    {
      num: '3',
      texte: 'Pour quel(s) nombre(s) de départ le programme A retourne-t-il le nombre 0 ?',
      correction: `En notant x le nombre de départ, le programme A retourne (2x + 5)(5x − 4).

Un produit est nul si et seulement si l'un de ses facteurs est nul : 2x + 5 = 0 ou 5x − 4 = 0, soit **x = −2,5** ou **x = 0,8**.`,
      atelier: { consigne: 'Vérifie avec −2.5 puis avec 0.8.', depart: PROGRAMME_A, entrees: [-2.5] },
    },
    {
      num: '4.a',
      texte: 'Si l\'utilisateur saisit le nombre 3, quel résultat le programme B retourne-t-il ?',
      correction: '3 → 6 → 11 → 11² = **121**.',
    },
    {
      num: '4.b',
      texte: 'Si l\'utilisateur saisit le nombre 3/4, quel résultat le programme B retourne-t-il ?',
      correction: '3/4 → 3/2 → 3/2 + 5 = 13/2 → (13/2)² = **169/4** = 42,25.',
    },
    {
      num: '5',
      texte: 'On détermine des résultats retournés par le programme B à l\'aide d\'une feuille de calcul (ligne 1 : nombres de départ 0 à 8 en A1:I1 ; ligne 2 : 25, 49, 81, 121, 169, 225, 289, 361, 441). a. Quelle cellule du tableur permet de retrouver la réponse à la question 4.a ? b. Quelle formule a pu être saisie dans la cellule A2 afin de la copier-glisser sur la ligne 2 ?',
      correction: 'a. La cellule **D2** (nombre de départ 3 en D1, résultat 121).\n\nb. Par exemple **=(2*A1+5)^2** ou =(2*A1+5)*(2*A1+5).',
    },
    {
      num: '6',
      texte: 'a. Pour quel nombre de départ le programme B retourne-t-il le nombre zéro ? b. Ce nombre de départ est-il rationnel ? Justifier. c. Ce nombre de départ est-il décimal ? Justifier.',
      correction: 'a. (2x + 5)² = 0 ⇔ 2x + 5 = 0 ⇔ **x = −2,5**.\n\nb. Oui : −2,5 = −5/2 est un quotient de deux entiers.\n\nc. Oui : −2,5 = −25/10 s\'écrit comme une fraction décimale.',
    },
    {
      num: '7',
      texte: 'Pour quel(s) nombre(s) de départ le programme A retourne-t-il le même résultat que le programme B ?',
      correction: `On résout (2x + 5)(5x − 4) = (2x + 5)², soit (2x + 5)(5x − 4) − (2x + 5)² = 0.

On factorise : (2x + 5)[(5x − 4) − (2x + 5)] = 0, soit (2x + 5)(3x − 9) = 0.

Donc **x = −2,5** ou **x = 3** (résultats respectifs : 0 et 121).`,
    },
    {
      num: 'Prolongement',
      bonus: true,
      texte: 'Écrire le programme B en Scratch (le résultat doit être « dit » par le lutin), puis vérifier la réponse à la question 7 en comparant les deux programmes.',
      correction: 'Une solution possible : demander un nombre, mettre r à 2 × réponse, ajouter 5 à r (ou mettre r à r + 5), mettre r à r × r, dire r.',
      atelier: {
        consigne: 'Construis le programme B, puis clique sur « Vérifier » : il est testé avec plusieurs nombres de départ.',
        depart: `quand le drapeau est cliqué
demander "Choisir un nombre" et attendre`,
        solution: PROGRAMME_B,
        verif: { type: 'dire', entrees: [3, 0.75, -2.5, 0, 7] },
        entrees: [3],
      },
    },
  ],
}
