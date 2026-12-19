---
name: notes-de-cours-figma
description: Refait au propre un tableau Figma de notes de cours (captures de slides + notes personnelles autour, structure en chapitres, sections, sous-points) en fiche de révision scannable, chapitre par chapitre et en calquant le style sur la disposition de l’utilisateur (côte à côte = même niveau, en dessous = découle de, fonds colorés conservés), dans le style validé « deux colonnes » (étiquette à gauche, phrase-clé en gras, détail en gris), avec flèches et ombres propres, sans jamais toucher au fond. Déclenche ce skill dès que l'utilisateur partage un lien Figma de notes de cours, de prise de notes, de fiches de révision ou de « structure de cours », ou demande de corriger, peaufiner, restructurer, « rendre scannable », « mettre en valeur mes notes », « continuer le chapitre suivant ». Vaut pour tout cours (sciences religieuses, droit, médecine…).
---

# Notes de cours dans Figma

L'utilisateur mémorise par la structure : il se souvient de *où* est chaque chose. La refonte garde sa logique (chapitres, sections, notes rattachées à ce qu'elles commentent) et la rend plus nette et plus rapide à parcourir.

## Ce qui est attendu

Une **vraie refonte**, pas une correction recolorée (1re version rejetée le 2026-12-09) :
- **Textes réécrits pour être scannables** : chaque note devient un titre + des lignes « étiquette → phrase-clé → détail ». Fluidifier, supprimer les répétitions, couper les phrases longues. Si l'utilisateur cherche « Madhab » ou « Pourquoi ? », il doit le voir sans lire.
- **Réorganisation libre mais fidèle** : rapprocher chaque note de ce qu'elle commente, aligner, ajouter ou déplacer des flèches si ça clarifie, retirer une slide en double (le signaler).
- **Flèches** : partent de la ligne exacte qu'elles commentent (ligne de tableau, point numéroté), tracés coudés à angles arrondis, gris unique, même épaisseur.
- **Finition** : ombres douces à deux couches, coins identiques, fond papier, hiérarchie H0 chapitre / H1 section / H2 titre de note / lignes.

## Le placement de l'utilisateur EST la structure (règle n° 1, rappelée le 2026-12-10)

Le style est un **calque posé sur son tableau**, pas un gabarit qui le remplace. Avant de construire, relever sa géométrie et la conserver :
- **Horizontal = même niveau.** Des éléments côte à côte sont des frères (ex. les 3 piliers ; « provisoirement interdites » | « définitivement interdites », comme sur la slide comparative ; conditions du tuteur | conditions du témoin). Ils restent sur la même ligne, jamais empilés.
- **Vertical = découle de.** Ce qui est sous un élément en est le détail. Il reste en dessous, dans sa colonne.
- **Ses fonds de couleur sont gardés** : les zones colorées qu'il a posées (accordées aux couleurs des slides) sont reprises (même couleur, version nettoyée : coins, marges), avec les notes style 2 à l'intérieur. Relever leurs fills dans le fichier avant de construire.
- **Pas de format A4** : la largeur est illimitée. Un cadre de chapitre fait la largeur qu'exige sa structure (2200 px n'est qu'un minimum).
- Le gabarit linéaire « slide au centre, notes à gauche et à droite, sections les unes sous les autres » ne vaut que pour un chapitre que l'utilisateur a lui-même disposé en colonne (comme le chapitre I).
- **Chapitre par chapitre** : livrer un chapitre, attendre son retour, puis le suivant. Ne pas enchaîner tout le cours d'une traite.
- **Le tartib avant tout, pas des cartes indépendantes** (rappel du 2026-12-19) : une règle en haut, ce qui en découle en dessous, relié par une flèche. Un nœud logique = une carte ; ses détails sont des lignes de cette carte, pas des cartes séparées. Exemple li’an : règle du qadhf → avec 4 témoins | sans 4 témoins → exception de l’époux → « le mari voit » | « la femme voit ».
- **Test de tabulation après chaque mise au propre** (2026-12-19) : écrire la note comme une liste indentée et vérifier que chaque ligne est au bon niveau. Ex. « Avec les 4 témoins » → niveau 1 : « l’accusé(e) » (puis niveau 2 : déjà marié(e) → lapidation, jamais marié(e) → 100 coups) et « incohérence des témoins → 80 coups pour eux ». Jamais « déjà marié » directement sous « avec les 4 témoins ». Un sujet et ses sous-cas peuvent vivre dans un même cadre, organisés par niveaux, plutôt qu’en cartes séparées.
- **Cas en miroir** (deux situations inverses du même niveau, ex. le mari voit / la femme voit) : côte à côte sur une même ligne, séparés par un trait vertical avec une pastille « ⇄ » au milieu, pour dire « miroir », ni opposition ni empilement.
- **Respecter la base, pas la copier au pixel** : sa structure (frères côte à côte, enfants en dessous) est fixe, mais on peut et on doit peaufiner les placements (resserrer, aligner, passer un bloc à la verticale ou à l'horizontale si ça lit mieux). Ne laisser aucune zone « telle quelle » par prudence.
- **Titres vus de loin** : titres de chapitre en Extra Bold 128 (choix de l'utilisateur). Au-dessus des chapitres, une frise dorée (`#B5894B`, capsules aux textes blancs en capitales 120) donne le fil du cours (ex. avant / pendant / après le contrat), dans une autre couleur que les titres.
- **Analyse obligatoire avant chaque chapitre** (« c'est le style qui se calque sur le chapitre, pas le chapitre qui se moule dans le style ») : relever positions, rangées, colonnes, zones colorées et flèches de l'original ; écrire en quelques lignes la philosophie de placement (qui est frère de qui, qui découle de qui) ; puis seulement construire. Chaque chapitre est différent : jamais de gabarit copié d'un chapitre à l'autre.

## Règles de fond (non négociables)

1. **Seule source de vérité : le tableau** (notes + slides). Réécrire la forme : oui. Ajouter, compléter, combler un manque, traduire un terme ou injecter un savoir extérieur : non.
2. Phrase ambiguë, inachevée, contradictoire ou qui semble fausse : la garder telle quelle et la lister dans un cadre « Pour toi / à vérifier ». Ne jamais trancher.
3. Translittérations (madhab, khalwa, mas'ala…) : garder la graphie de l'utilisateur, signaler les variantes.
4. Ne jamais modifier ni supprimer la page d'origine ou les pages précédentes. **Tout le cours refait tient sur UNE seule page** (demande du 2026-12-10) : un cadre par chapitre, empilés verticalement (x 0, 300 px d'écart), cadre « À vérifier » de chaque chapitre à droite (x 2260).
5. Pas de tiret cadratin dans les textes produits.

## Style validé : « Deux colonnes » (style 2, choisi le 2026-12-10)

Fichier de référence : Figma `wKOqyldXu1WdnLejOke18u`, page « E · Styles scannables (chapitre I) », cadre « Style 2 ».

- **Cadre de chapitre** : 2200 px de large, fond `#F7F4EE`, rayon 24. Titre de chapitre Inter Extra Bold 64 bleu nuit `#1F2A6B` + sous-titre « Module N » Medium 22 gris.
- **Section** : pastille bleu nuit « I.4 » (Bold 18 blanc) + titre Bold 30 bleu nuit + filet 1 px `#E7E1D6`. 110 px entre sections.
- **Slides** : au centre (x ≈ 760), taille d'origine, rayon 10, bordure 1 px, ombre douce.
- **Notes** : cartes blanches 420 px, rayon 14, bordure, même ombre. Colonne gauche x ≈ 280, colonne droite x ≈ 1520, empilées avec 24 px d'écart.
  - Titre de note : Extra Bold 20 (peut contenir un verdict coloré : `{pf:Conseillé}`).
  - Surtitre optionnel (kicker) en petites capitales grises : terme arabe, « Fa-idah »…
  - Lignes séparées par un filet : colonne gauche 92 px = **ÉTIQUETTE** en capitales Bold 12 colorée ; colonne droite = **phrase-clé** Bold 16 noire + détail Regular 14 gris.
- **Couleurs des étiquettes et mots-clés** : madhab bleu nuit, autres savants violet `#7A3E9D`, Pourquoi ?/Comment ? vert `#2E7D6B`, jugements aux couleurs des slides (obligatoire `#C0612B`, préférable/conseillé `#A47A12`, autorisé `#2F7D32`, interdit `#C62828`), neutre `#4A5578`.

**Nuancer quand la situation l'exige** (accord de l'utilisateur) : note d'une seule idée = pas d'étiquette ; étapes ordonnées = étiquettes « 1 », « 2 » ; liste longue = scinder en deux notes ; cas pratique (mas'ala) = étiquettes « Cas » / « Réponse ». Le principe ne bouge pas : l'œil trouve l'étiquette, lit la phrase-clé, le détail est optionnel.

## Frise et délimitation des chapitres : 3 pistes à proposer

Quand le cours a un fil (étapes, chronologie), poser une frise au-dessus des colonnes de chapitres et détacher chaque cadre de chapitre (sinon, de loin, le beige se fond dans le blanc de Figma). Toujours proposer les 3 pistes côte à côte, sur une page « Pistes frise et cadres », avec un aperçu réduit de la vraie page (export PNG des cadres, max 4096 px), puis laisser l'utilisateur choisir. Il peut aussi nommer directement « frise A, B ou C ».
- **A · Capsules + cadres posés** : trait doré `#B5894B` (14 px) avec capsules dorées, texte blanc en capitales ; chapitres avec ombre portée marquée + filet sable `#D9C9AE`.
- **B · Chevrons + bandeau de chapitre** : une flèche pleine par colonne (280 px de haut, `#C79B5C` / `#B5894B` / `#9C743D`, texte blanc Extra Bold 130), sous-titre « Chapitre X » en `#8A6532` ; chaque cadre de chapitre a un contour `#C9CCDD` de 6 px et un bandeau bleu nuit `#1F2A6B` de 48 px en haut.
- **C · Étapes numérotées + couloirs** : ronds dorés 1-2-3 sur un trait, libellé doré foncé à côté ; chaque étape a un grand fond teinté (`#F4ECDF` / `#EEE3D0`) qui englobe ses chapitres, détachés par une ombre douce.

Les pistes se combinent : pour le cours fiqh du mariage (2026-12-11), choix final = capsules de A + bandeau et contour de chapitre de B + ombre portée de A sur les cadres (DROP_SHADOW y 20, flou 70, brun 28 %).

Toujours ajouter une page « Lisez-moi » en tête du fichier : rôle de chaque page, comment lire la page de révision (frise, côte à côte / en dessous, fonds colorés, notes, flèches, cadres « À vérifier »), code couleur.

## Déroulé (d'une traite)

1. **Lire** : capture de la page entière (`get_screenshot`, maxDimension 16000), découpe par zones avec PIL, lecture zone par zone ; puis lecture des textes (`characters`) et des noms de calques des slides en read-only.
2. **Cartographier** : chapitres (bandeaux, lignes de séparation), sections (slides titres), notes et ce qu'elles commentent (flèches, proximité), repères de l'utilisateur (1, 2, 3, A, B).
2 bis. **L’arbre avant les cartes** (2026-12-19) : pour chaque section, écrire d’abord l’arbre indenté du contenu brut (règle → cas → sous-cas, frères au même niveau, miroirs marqués ⇄). Relire le brut contre l’arbre pour vérifier chaque niveau. Par défaut, ne pas demander de validation : construire directement, l’utilisateur veut un résultat juste du premier coup. Ne montrer l’arbre avant de construire que s’il le demande (par exemple quand il économise ses crédits). Les cartes et le placement découlent de l’arbre (un nœud = une carte ou un niveau dans un cadre), jamais d’un découpage paragraphe par paragraphe.
3. **Écrire les données** de chaque note au format `{kicker?, title?, blocks:[{l, k?, lead, t?}]}` (voir `references/moteur-rendu.js`, balisage `**gras**`, `{m:…}`, `{a:…}`, `{w:…}`, `{ob:…}`, `{pf:…}`, `{ok:…}`, `{no:…}`).
4. **Construire** un chapitre par appel `use_figma` : coller `references/moteur-rendu.js`, puis données + mise en page. Exemple complet : `references/exemple-chapitre-I.js` (fractions de hauteur pour viser une ligne de tableau ou un point numéroté : `s.y + f * s.height`).
5 bis. **Contre-lecture de la structure** : sur la capture, relire comme une tabulation et comparer à l’arbre ; tout écart de niveau se corrige avant de livrer.
5. **Vérifier** chaque chapitre par capture (zones denses : flèches, chevauchements, textes coupés) et corriger.
6. **Cadre « Pour toi »** à droite du chapitre : points bizarres, doublons retirés, phrases laissées telles quelles.
7. **Compte rendu court** (règle globale) : lien, ce qui est fait, points à trancher numérotés.

## Pièges techniques Figma

- Garder les styles en remplaçant du texte existant : `insertCharacters(i, repl, 'AFTER')` puis `deleteCharacters`. Jamais `characters = …` sur un texte stylé.
- Les retours à la ligne des notes sont souvent des **U+2028**, pas `\n`.
- Cloner une slide d'une autre page : `await page.loadAsync()` avant `children.find`. Une image dans un groupe : `findOne`.
- Flèches : `createVector` + `setVectorNetworkAsync` avec `strokeCap: 'ARROW_LINES'` sur le dernier sommet et `cornerRadius` sur les sommets.
- Texte qui passe à la ligne dans une carte : ajouter au parent auto-layout, puis `layoutSizingHorizontal = 'FILL'` et `textAutoResize = 'HEIGHT'`.
- Scratchpad : un dossier `shots/` peut disparaître d'une session à l'autre, le recréer.
