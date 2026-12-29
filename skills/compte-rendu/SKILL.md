---
name: compte-rendu
description: >
  Rédige un compte rendu technique scannable, en C#, WinDev ou autre. Par défaut,
  une fiche HTML à étapes : résumé, qui fait quoi, vrais extraits de code (jaune
  pour expliquer, vert et rouge pour une correction proposée), vérification.
  Variante « rapport » pour présenter une analyse à un supérieur, une équipe ou un
  client : causes, preuves, correctifs, plan de test.
  Déclenche ce skill dès que l'utilisateur demande un compte rendu, un rapport,
  une synthèse, un bilan ou une fiche d'explication : « fais-moi un compte rendu »,
  « compte-rendu », « CR », « fiche qui explique », « petite fiche »,
  « fiche explicative », « qu'est-ce qui fait quoi », « résume ce que tu m'as
  expliqué », « rapport d'analyse », « synthèse pour mon chef », « je veux le
  montrer à mon supérieur », « résume l'analyse », « fais le bilan »,
  « rédige le rapport du correctif ».
  NE PAS déclencher pour livrer du code WinDev à coller (skill windev-guide-modif),
  expliquer un bug en deux lignes (skill bug-en-bref), donner un cours sur un
  concept (skill comprendre), ni expliquer un comportement observé à l'écran
  (skill expliquer-comportement).
---

# Compte rendu

| Format | Quand |
|---|---|
| **Fiche** (par défaut, et dans le doute) | Garder une trace d'une explication : d'où vient une valeur, qui appelle quoi, pourquoi ça se comporte ainsi. Avec ou sans correction proposée |
| **Rapport** | Présenter une analyse complète à un supérieur, une équipe ou un client |

## Règles communes

- Ne garder que ce qui est **prouvé** : code lu, test exécuté, résultat observé. Une hypothèse est écrite comme telle, ou retirée.
- Tous les chiffres viennent de l'analyse. Aucun chiffre inventé ou arrondi pour faire joli.
- Ne pas toucher au code analysé : le compte rendu propose, il n'applique pas.
- Français, phrases courtes, voix active. Pas d'analogie, pas de tiret cadratin, pas de tournure « pas juste X, c'est Y ».
- Pas d'introduction, pas de conclusion qui répète le résumé.
- Classes, méthodes, fichiers et messages en `code`. Un terme technique inévitable est défini en une demi-phrase.

# Fiche

La phrase de résumé doit suffire à comprendre. Les étapes donnent le détail à qui le veut.

## Plan (3 à 6 étapes)

1. **Titre** : la question à laquelle la fiche répond (« D'où vient l'URL ouverte par l'application »). Dessous, le contexte dit où en est le code : « aucun code à modifier », ou « correction proposée, pas encore appliquée ».
2. **En résumé** : une ou deux phrases, réutilisables à l'oral.
3. **Vue d'ensemble** (étape 1) : un tableau à deux colonnes, l'élément et d'où il vient ou ce qu'il fait. Sans code.
4. **Une étape par endroit du code**, dans l'ordre d'exécution. Le titre dit ce qui s'y passe (« Le CNX est lu ici »), puis une ou deux puces et l'extrait.
5. **Correction proposée** (facultative) : seulement si la demande ou le contexte s'y prête, jamais ajoutée d'office. Dans sa propre étape, après les explications.
6. **Vérifier** (dernière étape) : la requête, le test ou la manipulation, puis un tableau « résultat, ce que ça veut dire ».

## Couleurs du code

| Couleur | Sens | Champ de la spec |
|---|---|---|
| Jaune, ► | Ligne **existante**, montrée pour expliquer | `cles` |
| Vert, + | Ligne **à ajouter** | `ajouts` |
| Vert, +► sur marge jaune | Ligne **importante d'un ajout**, celle dont parle le texte | `cles` dans l'ajout |
| Rouge barré, − | Ligne **à supprimer** | `suppr` |

Le fond de la ligne dit ce qu'elle est : jaune ou neutre pour l'existant, vert pour un ajout, rouge pour une suppression. La flèche ► dit seulement « à lire ». La marquer dans un ajout de plusieurs lignes, quand une d'elles porte l'idée, pas sur un ajout d'une seule ligne. La légende s'adapte toute seule aux couleurs présentes.

## Procédure

1. Écrire la spec JSON dans le scratchpad, sur le modèle de [`exemples/exemple.json`](exemples/exemple.json).
2. Générer la fiche dans le dossier de travail de la session :
   ```bash
   node "<dossier du skill>/scripts/generer-compte-rendu.js" <spec.json> Fiche_<sujet>.html
   ```
3. **Relire les extraits dans le HTML** : chacun montre la bonne méthode, et chaque ligne colorée est celle dont parle le texte.
4. Livrer le lien et la phrase de résumé, sans recopier la fiche dans la réponse. Pas de publication en ligne sans demande : la fiche contient du code.

## Spec JSON

- **À la racine** : `titre`, `resume` et `etapes` (obligatoires), `contexte`, `titreOnglet`, et `racine` (dossier des sources, absolu ou relatif à la spec).
- **Dans une étape** : `titre`, puis au choix, affichés dans cet ordre : `texte`, `liste`, `code`, `tableau` (`entetes`, `lignes`), `alerte` (le vrai piège, une par fiche si possible).
- Ces textes acceptent `<b>` et `<code>` : y écrire `&lt;` et `&amp;` pour les caractères spéciaux.

`code` est un objet, ou une liste d'objets :

| Champ | Rôle |
|---|---|
| `fichier`, `de`, `a` | Extrait de la ligne contenant `de` à la première ligne suivante contenant `a` |
| `texte` | À la place de `fichier` : requête SQL ou message d'erreur, une chaîne par ligne |
| `affiche` | Remplace « chemin, ligne N » au-dessus de l'extrait |
| `cles` | Morceaux de texte des lignes à mettre en jaune, 1 à 4 par extrait |
| `ajouts` | Liste de `{ "apres": "repère", "lignes": ["…"] }`, ou `avant` au lieu de `apres`. Le retrait de la ligne visée est repris tout seul. `cles` (facultatif) : repères des lignes importantes de cet ajout |
| `suppr` | Un repère par ligne à supprimer. Pour remplacer une ligne : `suppr` sur l'ancienne, `ajouts` après elle |

- **Repères uniques** : `de` dans tout le fichier (prendre la signature complète), ceux de `ajouts` et `suppr` dans l'extrait, les `cles` d'un ajout parmi ses lignes. Sinon le script s'arrête et donne les lignes en double.
- **Jamais de code existant recopié dans la spec** : le script le relit dans le vrai fichier. Seules les lignes de `ajouts` y sont écrites.
- **Correction appliquée = fiche figée** : ne plus la régénérer, ses repères ne correspondent plus au fichier.

## Selon la techno

- **C#, JS, etc.** : `fichier` relatif à `racine`, le chemin et le numéro de ligne s'affichent tout seuls.
- **WinDev** : extraire la procédure avec `wdtool` (skill `windev`) dans un fichier du scratchpad, à donner en `fichier`. Remplir `affiche` avec l'endroit où la trouver dans l'éditeur (« Classe <b>CLMetierISuite</b> › méthode <b>genereSessionCollab</b> »), jamais un numéro de ligne d'un fichier exporté. Si la correction est à coller dans l'éditeur, la livrer avec le skill `windev-guide-modif`.
- **Les deux ensemble** : une seule fiche, dont les étapes suivent l'exécution d'une techno à l'autre.

# Rapport

Un document que l'utilisateur peut présenter et expliquer lui-même : assez détaillé pour convaincre, sans phrase qui ne porte pas d'information. Charger le skill `anti-ui-ia` avant d'écrire la page.

## Plan (dans cet ordre)

1. **Titre** : le sujet, en 2 à 4 mots (« Découpage IA des factures »). Dessous, une ligne de contexte en gris : fiche, module, date, branche, environnement, et « Aucune modification de code à ce stade » si c'est le cas.
2. **En résumé** : une phrase, puis un tableau **Symptôme observé | Cause réelle | Correctif proposé**, une ligne par problème. Le symptôme est le message tel que l'utilisateur le voit. Signaler en vert ce qui est déjà corrigé.
3. **Comment ça a été vérifié** : 2 à 4 puces sur la méthode (ce qui a été lu, testé, sur quel volume, par quel chemin). Si un test a été fait, un petit tableau **Résultat | Nombre**.
4. **Une section par cause**, titrée « Cause N : … », en liste de définitions :
   - **Ce qui se passe** : le mécanisme en langage courant, 2 à 4 phrases.
   - **Preuve** : le message, la donnée ou le décompte observé, en code.
   - **Conséquence** : qui est touché, quand, à quelle échelle (seulement si ce n'est pas évident).
   - **Correctif** : où (classe.méthode) et quoi, en une ou deux phrases. Alternative éventuelle en une phrase.
   - L'extrait de code du correctif, **10 lignes maximum**, seulement s'il aide à comprendre.
5. **Points secondaires** : puces courtes, chacune ouverte par un libellé en gras (« Proxy WinDev : … »). Inclure ce qui est hors périmètre, pour éviter les fausses pistes.
6. **Impact et suite** : composants touchés (bibliothèques partagées, autres consommateurs), ce qui n'a pas pu être testé, puis **Plan de test après correctif** en liste numérotée.

## Mise en forme

- Partir de [`gabarit.html`](gabarit.html) : une colonne de lecture d'environ 46rem, Source Sans 3 pour le texte, Source Code Pro pour le code, thèmes clair et sombre.
- Tableaux : filet épais sous l'en-tête, filet fin entre les lignes, rien d'autre. Sections « Cause » séparées par un filet en haut. Aucune carte, aucune ombre, aucune bordure colorée latérale.
- Couleur uniquement pour un état : rouge pour les messages d'erreur, vert pour « déjà corrigé ».
- Publier en Artifact (icône `report`, description d'une phrase). Rappeler que la page est privée et qu'il faut la partager depuis son menu.

## Dans la réponse du chat

Après le lien, donner :
- le plan de la page en 4 ou 5 lignes ;
- **pour chaque cause, deux phrases à dire à l'oral** (le mécanisme puis le correctif) ;
- une proposition de guider pas à pas sur un point flou (skill `comprendre`).
