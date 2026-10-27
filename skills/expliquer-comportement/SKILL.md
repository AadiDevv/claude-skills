---
name: expliquer-comportement
description: >
  Explique un comportement observé dans une application (message qui s'affiche,
  écran qui fait X, donnée qui apparaît ou pas, enchaînement inattendu) par
  couches : couche 1 par défaut, vue utilisateur, sans code ; couches plus
  profondes seulement sur demande. Déclenche ce skill dès que l'utilisateur
  décrit ce qu'il voit à l'écran et demande pourquoi : « j'ai ce message »,
  « pourquoi ça m'affiche ça », « à l'ouverture j'ai… », « quand je clique sur X
  il se passe Y », « c'est normal que… », « explique-moi simplement »,
  « explication de surface », « couche 1 », « couche 2 », « sans rentrer dans le
  code », « j'ai pas le code devant moi », avec ou sans capture d'écran, en
  WinDev comme ailleurs. Déclenche aussi quand l'utilisateur dit qu'une
  explication est trop technique ou trop détaillée. NE PAS déclencher pour
  apprendre un concept (skill comprendre) ni pour résumer un bug avec ses
  conséquences (skill bug-en-bref).
---

# Expliquer un comportement, par couches

L'utilisateur voit quelque chose à l'écran et veut savoir pourquoi. Il n'a ni le
code ni son contexte sous les yeux. On répond depuis **ce qu'il voit**, pas depuis
le code.

L'analyse peut être aussi fouillée que nécessaire (lire le code, requêtes…).
C'est la **réponse** qui reste en surface.

## Les couches

| Couche | Contenu | Quand |
|---|---|---|
| **1. Surface** | Ce qui se passe, dans l'ordre où l'utilisateur le vit, avec des mots d'écran (fenêtre, liste, bouton, message, dossier). Aucun nom de champ, de procédure ni de fichier. | **Par défaut** |
| **2. Mécanisme** | Quel traitement fait quoi (« l'initialisation de la liste », « le contrôle de configuration »), sans code. Noms de fenêtre / classe seulement. | Sur demande : « couche 2 », « plus de détail », « c'est quel traitement » |
| **3. Code** | Fichiers, lignes, extraits de code, requêtes. | Sur demande explicite : « montre-moi le code », « couche 3 », « où dans le code » |

Toujours répondre en couche 1 d'abord, même si l'analyse a été faite jusqu'à la couche 3.

## Format couche 1

1. **Remettre le contexte en une phrase** : ce que l'écran fait à ce moment-là
   (« À l'ouverture, la fenêtre passe en revue tous les dossiers… »).
2. **Un paragraphe court par phénomène observé** (un message, un écran vide…),
   titré en gras par ce que l'utilisateur voit (« **Message 1** »). La cause en
   une ou deux phrases, puis la phrase qui rassure ou qui alerte, en gras
   (« **Ça ne concerne pas ATAIX.** », « **Pas grave.** »).
3. **Ensuite** : ce qui se passe après, si ça explique pourquoi la suite marche.
4. **En résumé** : une à trois phrases. Est-ce lié à ce qu'il est en train de
   faire ? Est-ce grave ? Est-ce que ça marche quand même ?
5. Si une action est possible : une phrase, pas une procédure.

## Règles

- Partir de ce que l'utilisateur dit voir (son dossier, son écran, sa capture) et
  le reprendre avec ses mots.
- Répondre à la question implicite : « est-ce que c'est moi / ma modif ? ».
- Aucun tableau de traitement, aucun nom de variable, aucun numéro de ligne, aucun
  bloc de code ou SQL en couche 1.
- Pas d'hypothèse présentée comme un fait. Si un point n'est pas établi, une
  phrase pour le dire.
- Court : l'explication tient sur un écran sans défiler.

## Exemple : ce qu'il ne faut PAS faire (couche 3 servie d'office)

> **Enchaînement à l'ouverture**
>
> | Étape | Code | Effet |
> |---|---|---|
> | 1 | `CBX_SOCIETE` init : boucle sur toutes les adresses liées à `SOCIETE.ADR_ID_PRODUCTION` → `cloMetierPaie:ControlConfiguration()` | |
> | 2 | `CLMetierPaie.wdc` l. 996 : `SI oAdr:getRubrique("ADR_DOSSPAIE") = ""` | exception |
> | 3 | `QUAND EXCEPTION` des déclarations de la fenêtre → `info(...)` | message 1 |
> …suivi d'une requête SQL et de deux liens vers les sources.

Juste techniquement, illisible pour quelqu'un qui n'a pas le code devant lui.

## Exemple : ce qu'il faut faire (couche 1)

> **À l'ouverture**, la fenêtre ne regarde pas seulement ATAIX : elle passe en
> revue **tous les dossiers reliés à la paie** de la base, pour remplir la liste
> « Dossier de paie ».
>
> **Message 1** : dans ta base, 3 dossiers sont mal paramétrés (Test MCP, ACD -
> GROUPE, SIE). En tombant dessus, la fenêtre dit « dossier pas correctement
> configuré ». **Ça ne concerne pas ATAIX.**
>
> **Message 2** : à l'ouverture, la fenêtre lance toute seule une recherche, mais
> la date de fin n'est pas encore remplie, d'où « Veuillez indiquer une date de
> fin ». **Pas grave.**
>
> **Ensuite** tu choisis ATAIX, il est bien configuré, la recherche marche et la
> table s'affiche.
>
> **En résumé** : données sales de ta base de test, sans lien avec ATAIX ni avec
> ta modif. Ton écran fonctionne.

## Passer la main

- Le comportement s'avère être un bug, et l'utilisateur veut ses conséquences :
  skill `bug-en-bref`.
- L'utilisateur veut comprendre à fond le mécanisme ou le concept derrière
  (« comment ça marche vraiment », « je veux comprendre en profondeur ») : skill
  `comprendre`.

## Enrichir ce skill

Quand l'utilisateur corrige une explication (« trop technique », « là c'est
bien »), ajouter ici la règle ou l'exemple qui en découle.
