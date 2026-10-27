---
name: compte-rendu
description: >
  Rédige un compte rendu d'analyse technique concis et présentable (à un
  supérieur, une équipe, un client) : résumé en tableau, méthode de vérification,
  une section par cause avec preuve et correctif, points secondaires, impact et
  plan de test. Publié en page Artifact sobre, à partir du gabarit du skill.
  Déclenche ce skill dès que l'utilisateur demande un compte rendu, un rapport,
  une synthèse ou un bilan d'analyse, de debug, d'incident ou de fiche :
  « fais-moi un compte rendu », « compte-rendu », « CR », « rapport d'analyse »,
  « synthèse pour mon chef », « je veux le montrer à mon supérieur »,
  « résume l'analyse », « fais le bilan », « rédige le rapport du correctif ».
  NE PAS déclencher pour expliquer un bug en deux lignes (skill bug-en-bref) ni
  pour un cours sur un concept (skill comprendre), ni pour expliquer un
  comportement observé à l'écran (skill expliquer-comportement).
---

# Compte rendu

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
