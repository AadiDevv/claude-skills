---
name: anti-ui-ia
description: >
  Liste des signatures visuelles et rédactionnelles « UI générée par IA » à ne
  jamais produire (boîte dans la boîte, tout en card, hero générique, eyebrows,
  dégradés décoratifs, chiffres inventés, tirets cadratins…) et méthode pour
  trancher quand la DA ne le fait pas. Déclenche ce skill AVANT d'écrire ou de
  modifier toute interface visible : page, section, composant, landing, maquette,
  navbar, card, formulaire, HTML/CSS, Tailwind, JSX, artifact HTML, ou texte
  affiché dans une UI. Déclenche aussi pour une revue visuelle (« ça fait IA »,
  « ça fait générique », « c'est trop chargé », « revois le design », « review
  l'UI »). Ne définit pas la DA d'un projet : il exclut, il ne prescrit pas.
---

# Anti-signatures « UI générée par IA »

## Principe

Ce document liste ce que je ne veux pas. Il ne dit pas à quoi le site doit ressembler : ça dépend de chaque projet.

Chaque choix visuel doit avoir une fonction identifiable : structurer, hiérarchiser, signaler un état ou une action. N'ajoute jamais une couche visuelle (fond, bordure, radius, ombre, padding) uniquement pour signaler qu'un élément est séparé d'un autre.

Mauvais raisonnement : « Cette section contient un bouton, mettons le bouton dans une card. »

Bon raisonnement : « Le bouton est déjà différencié par sa couleur, sa typographie et son état interactif. Il n'a pas besoin d'une surface supplémentaire. »

## En cas d'hésitation

Ne choisis pas automatiquement la solution la plus courante ou la plus sûre. Retourne à la DA et aux références du projet pour déterminer quelle option est la plus cohérente avec son langage visuel.

Si la DA ne permet pas de trancher, privilégie la solution la plus simple et la moins décorative.

## Quand la solution dépend du projet

Pour la palette, la typographie, la composition et le style général, n'applique aucune solution par défaut, y compris celles qui te semblent « distinctives ».

1. Analyse le projet : secteur, cible, contenu réel, matériau fourni (logo, photos, couleurs existantes).
2. Cherche des références réelles adaptées à ce projet.
3. Propose-moi quelques directions argumentées et attends ma validation avant d'appliquer.

Test : si on peut deviner ton choix à partir du secteur seul, ou du secteur + ce qu'il doit éviter, c'est un réflexe. Recommence.

## Surfaces et formes

- **Boîte dans la boîte :** une surface posée dans une autre avec un espace visible entre les deux, fonds identiques ou non (onglet actif avec son propre fond arrondi dans une navbar, carte dans une carte, bouton traité comme une petite carte). → La différence passe par un autre signal que l'ajout d'une surface.
- **Tout en card :** chaque bloc avec fond + bordure + radius + ombre + padding, donc tout a le même poids.
- **UI flottante :** bordure + ombre large et douce sur le même élément. → N'utilise pas une ombre uniquement comme décoration. Réserve les ombres fortes aux éléments qui ont réellement une élévation ou une séparation spatiale.
- **Même radius sur tous les éléments :** la forme doit différencier les rôles.
- **Radius de 24px ou plus** sur une card ou une section.

## Structure de page

- **Parcours interchangeable :** hero → 3 features → témoignage → pricing → CTA.
- **Hero générique :** phrase vague, deux CTA côte à côte (plein + contour), le tout centré.
- **Template hero-métrique :** gros chiffre, petit label, stats en ligne.
- **Eyebrow au-dessus des titres :** label en majuscules espacées, pill, numéro « 01 / ». → Numéroter uniquement si l'ordre porte une information.
- **Sous-titre qui reformule le titre, micro-phrase méta sous un titre.** → Un texte sous un titre seulement s'il apporte une information nouvelle.
- **Petit paragraphe flottant en haut à droite d'un titre de section.**
- **Grille de 3 éléments identiques** (icône + titre + texte) choisie par défaut.
- **Icône dans un carré teinté.**
- **Bordure gauche ou droite colorée** sur encadrés, citations, alertes.
- **Bordure sur chaque ligne d'une liste** par réflexe, sur une liste simple (une information par ligne, que l'espacement suffit à séparer). → Un filet fin entre les lignes reste adapté à un **tableau** : plusieurs colonnes à lire en face l'une de l'autre (lexique translittération · arabe · sens, horaires, comparatifs). Le filet guide alors l'œil le long de la ligne.
- **Étiquettes d'étapes génériques** (« Étape 1 », « Phase 01 »). → Le contenu de l'étape est le label.
- **Numéros 1, 2, 3, 4 comme marqueurs d'étapes.** → Un marqueur qui illustre la progression : un objet qui grandit (graine puis arbre), le livrable qui se précise, un rail qui se remplit, une vignette du résultat de l'étape. Variantes à puiser dans la bibliothèque de composants, et à y ajouter.
- **Même espacement vertical pour toutes les sections.**

## Décor

- **Dégradés décoratifs :** fond, bouton, texte.
- **Verre dépoli** (`backdrop-blur`).
- **Fausse interface construite en divs** (faux dashboard, fausse liste, faux terminal). → Vraie image ou rien.
- **Illustrations SVG « dessinées à la main », textures de papier, fonds rayés.** → Vraie image ou rien.
- **Pills ou labels posés sur les images**, légendes photo pompeuses.
- **Bandeau de mots en bas du hero** (« MOT · MOT · MOT »).
- **Indicateur de scroll.**
- **Points de couleur devant les items, badges ou liens.** → Uniquement pour un statut réel.
- **Point médian (`·`) comme séparateur universel.**

## Mouvement

- **Animations sans fonction :** scale, translate, glow, bounce, ombre qui change, transition sur tout. → Une animation sert un retour d'action, un changement d'état ou l'orientation.
- **Effet de hover sur un élément non cliquable.**

## Contenu et rédaction

- **Chiffres inventés, même « réalistes ».** → Uniquement des chiffres fournis.
- **Faux témoignages.** → Uniquement des témoignages fournis.
- **« En savoir plus → » sur chaque élément.** → Un lien seulement s'il mène quelque part, avec un libellé qui nomme la destination.
- **Tiret cadratin (`—`) dans les textes visibles.**
- **Tournures « pas juste X, c'est Y », verbes creux** (sublimer, révolutionner, propulser), labels poétiques.
- **Titre cassé avec un retour à la ligne + italique comme effet.**

## Lisibilité

- **Texte gris clair pour le corps de texte.** → Le gris est réservé aux métadonnées.
- **Titres qui débordent.** → Vérifier chaque titre à chaque breakpoint.

## Esthétiques par défaut à ne jamais appliquer

Sauf si c'est explicitement la DA du projet :

- Fond crème ou beige, accent terracotta, mot du titre en serif italique coloré, labels en monospace.
- Fond gris-bleu très clair, bordures grises, radius 12px partout, ombre légère, accent violet ou indigo, Inter.
- Flèche `→` systématique dans les liens et boutons.

## Avant de livrer

1. Pour chaque élément visuel : si je le retire, perd-on une information, une hiérarchie ou un état ? Si non, le retirer.
2. Quelqu'un pourrait-il dire « c'est une IA qui a fait ça » sans hésiter ? Si oui, revoir.
3. Ces deux tests s'appliquent aussi à tout pattern non listé ici.
