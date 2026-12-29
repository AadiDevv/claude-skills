---
name: compte-rendu
description: >
  Rédige un compte rendu technique scannable, en C#, WinDev ou autre. Par défaut :
  une fiche HTML à étapes numérotées (résumé en une phrase, qui fait quoi, vrais
  extraits de code avec les lignes importantes surlignées, vérification), générée
  par le script du skill. Variante « rapport » pour présenter une analyse à un
  supérieur ou à un client : causes, preuves, correctifs, plan de test.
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

Deux formats. Dans le doute, prendre la fiche.

| Format | Quand |
|---|---|
| **Fiche** (par défaut) | Garder une trace d'une explication : d'où vient une valeur, qui appelle quoi, pourquoi ça se comporte ainsi |
| **Rapport** | Présenter une analyse à un supérieur, une équipe ou un client, avec causes, preuves et correctifs |

Pour les deux : ne garder que ce qui est **prouvé** (code lu, test exécuté, résultat observé). Une hypothèse est écrite comme telle, ou retirée. Ne rien modifier dans le code.

# Format fiche

La personne doit comprendre avec la phrase de résumé seule, puis descendre dans les étapes si elle veut le détail.

## Contenu

1. **Titre** : la question à laquelle la fiche répond (« D'où vient l'URL ouverte par l'application »). Dessous, une ligne de contexte, avec « aucun code à modifier » ou « aucun code modifié » si c'est le cas.
2. **En résumé** : une ou deux phrases, réutilisables à l'oral.
3. **Étape 1, la vue d'ensemble** : un tableau à deux colonnes (l'élément, d'où il vient ou ce qu'il fait), sans code.
4. **Une étape par endroit du code**, dans l'ordre d'exécution. Le titre dit ce qui s'y passe (« Le CNX est lu ici »). Une ou deux puces, puis l'extrait.
5. **Dernière étape, vérifier** : la requête, le test ou la manipulation, puis un tableau **résultat | ce que ça veut dire**.

Viser 3 à 6 étapes. Phrases courtes, pas d'analogie, pas de conclusion qui répète le résumé. `alerte` : une seule par fiche si possible, pour le vrai piège.

## Procédure

1. Écrire la spec JSON dans le scratchpad, sur le modèle de [`exemples/exemple.json`](exemples/exemple.json).
2. Générer :
   ```bash
   node "<dossier du skill>/scripts/generer-compte-rendu.js" <spec.json> <sortie.html>
   ```
   Sortie dans le dossier de travail de la session, nommée `Fiche_<sujet>.html`.
3. **Relire les extraits dans le HTML** : chacun doit montrer la bonne méthode, et chaque ligne ► celle dont parle le texte.
4. Livrer : le lien et la phrase de résumé. Ne pas recopier la fiche dans la réponse. Ne pas la publier en ligne sans demande : elle contient du code.

## Spec

| Champ | Rôle |
|---|---|
| `titre`, `resume`, `etapes` | Obligatoires |
| `contexte`, `titreOnglet` | Facultatifs |
| `racine` | Racine des sources, absolue ou relative à la spec |

Chaque étape a un `titre`, puis au choix, affichés dans cet ordre : `texte`, `liste`, `code`, `tableau` (`entetes`, `lignes`), `alerte`. Ces champs acceptent du HTML simple (`<b>`, `<code>`) : y écrire `&lt;` et `&amp;` pour les caractères spéciaux.

`code` est un objet, ou une liste d'objets :

- `fichier`, `de`, `a` : l'extrait va de la ligne qui contient `de` à la première ligne suivante qui contient `a`. `de` doit être **unique** dans le fichier : prendre la signature complète de la méthode, sinon le script s'arrête.
- `cles` : morceaux de texte des lignes à surligner. 1 à 4 par extrait, sinon plus rien ne ressort.
- `affiche` : remplace « chemin, ligne N » au-dessus de l'extrait.
- `texte` : à la place de `fichier`, pour une requête SQL ou un message d'erreur (une chaîne par ligne).

Ne jamais recopier du code source dans la spec : le script le relit dans le vrai fichier.

## Selon la techno

- **C#, JS, etc.** : `fichier` relatif à `racine`. Le chemin et le numéro de ligne s'affichent tout seuls.
- **WinDev** : extraire d'abord la procédure avec `wdtool` (skill `windev`) dans un fichier du scratchpad, et le donner en `fichier`. Toujours remplir `affiche` avec l'endroit où la trouver dans l'éditeur (« Classe <b>CLMetierISuite</b> › méthode <b>genereSessionCollab</b> ») : jamais de numéro de ligne d'un fichier exporté.
- **Les deux ensemble** : une seule fiche, les étapes suivent l'exécution d'une techno à l'autre.

# Format rapport

Un compte rendu que l'utilisateur peut présenter et expliquer lui-même. Le juste milieu : assez détaillé pour convaincre, sans phrase qui ne porte pas d'information.

## Avant d'écrire

- Charger le skill `anti-ui-ia` (c'est une page visible).
- Ne rien modifier dans le code : le compte rendu précède la correction, sauf demande contraire.
- Ne garder que ce qui est **prouvé** (code lu, test exécuté, message observé). Une hypothèse non vérifiée est écrite comme telle, ou retirée.
- Tous les chiffres viennent de l'analyse réelle. Aucun chiffre inventé ou arrondi pour faire joli.

## Structure (dans cet ordre)

1. **Titre** : le sujet, en 2 à 4 mots (« Découpage IA des factures »). En dessous, une ligne de contexte en gris : fiche, module, date, branche, environnement, et « Aucune modification de code à ce stade » si c'est le cas.
2. **En résumé** : une phrase, puis un tableau à 3 colonnes **Symptôme observé | Cause réelle | Correctif proposé**. Une ligne par problème. Le symptôme est le message tel que l'utilisateur le voit. Signaler en vert ce qui est déjà corrigé.
3. **Comment ça a été vérifié** : 2 à 4 puces sur la méthode (ce qui a été lu, testé, sur quel volume, par quel chemin). Si un test a été fait, un petit tableau **Résultat | Nombre**.
4. **Une section par cause** : titre « Cause N : … », puis une liste de définitions :
   - **Ce qui se passe** : le mécanisme en langage courant, 2 à 4 phrases.
   - **Preuve** : le message, la donnée ou le décompte observé, en code.
   - **Conséquence** : qui est touché, quand, à quelle échelle (seulement si ce n'est pas évident).
   - **Correctif** : où (classe.méthode) et quoi, en une ou deux phrases. Alternative éventuelle en une phrase.
   - Puis l'extrait de code du correctif, **10 lignes maximum**, seulement si ça aide à comprendre.
5. **Points secondaires** : puces courtes, chacune ouverte par un libellé en gras (« Proxy WinDev : … »). Inclure ce qui est hors périmètre, pour éviter les fausses pistes.
6. **Impact et suite** : composants touchés (bibliothèques partagées, autres consommateurs), ce qui n'a pas pu être testé, puis **Plan de test après correctif** en liste numérotée (l'ordre compte).

## Rédaction

- Français, phrases courtes, voix active. Pas de tiret cadratin, pas de tournure « pas juste X, c'est Y ».
- Pas d'introduction, pas de conclusion qui répète le résumé.
- Noms de classes, méthodes, fichiers et messages en `code`.
- Un terme technique inévitable : une demi-phrase pour le définir.

## Mise en forme

- Partir de `gabarit.html` (même dossier) : une colonne de lecture d'environ 46rem, Source Sans 3 pour le texte, Source Code Pro pour le code, thèmes clair et sombre.
- Tableaux : filet épais sous l'en-tête, filet fin entre les lignes, rien d'autre. Sections « Cause » séparées par un filet en haut. Aucune carte, aucune ombre, aucune bordure colorée latérale.
- Couleur uniquement pour un état : rouge pour les messages d'erreur, vert pour « déjà corrigé ».
- Publier en Artifact (icône `report`, description d'une phrase). Rappeler que la page est privée et qu'il faut la partager depuis son menu.

## Dans la réponse du chat

Après le lien, donner :
- le plan de la page en 4 ou 5 lignes ;
- **pour chaque cause, deux phrases à dire à l'oral** (le mécanisme puis le correctif), pour que l'utilisateur puisse l'expliquer lui-même ;
- une proposition de guider pas à pas sur un point flou (skill `comprendre`).
