---
name: matiere
description: >
  Bibliothèque Matière (~/Documents/matiere) : voiles SVG remplis d'un dégradé et de
  matières de bruit (stries Stripes, nuages Cloud, soie, marbre, fumée, grain…). Claude
  choisit, compose, VOIT le rendu (planche d'aperçu + capture) et ajuste en autonomie avant
  de proposer. Déclenche dès qu'une section ou une page manque de fond, de profondeur ou de
  matière, qu'on parle de voile, forme de fond, dégradé sur une forme, texture, grain, bruit,
  stries, nuages, effet brossé, « fond un peu plus riche », « ça fait plat », « Matière »,
  « gradientframe », ou qu'on veut réutiliser les effets de la page gradientframe du portfolio.
  Se cumule avec design, sections-media et anti-ui-ia.
---

# Matière

Bibliothèque perso : `~/Documents/matiere`. Lire son `README.md`, puis `docs/recette.md`. Le reste de `docs/` à la demande.

## Le modèle

Une **recette** = forme (voile) + dégradé + matière(s) de bruit + bord déchiré + **un** mouvement, tout facultatif sauf forme et dégradé. Les **ambiances** (`nuages`, `pluie`, `nuit`, `givre`) sont des recettes complètes : `<Voile ambiance="pluie" degrade={tokens de la DA} />`. Même format pour le composant `<Voile>`, la planche d'aperçu et les échanges avec l'utilisateur. Quand l'utilisateur colle une recette JSON, c'est ce format.

## Démarche autonome

L'utilisateur veut des propositions qu'il n'aurait pas faites lui-même, sans passer une heure à régler. Donc :

1. **Partir du rôle** : ce que le voile fait pour le contenu (fond de lecture, point focal, raccord, grand fond) → la forme (`docs/formes.md`).
2. **Couleurs = tokens de la DA du projet** (`var(--…)`), jamais de hex inventé dans un site. Hex seulement dans les essais de planche.
3. **Explorer large** : écrire 4 à 8 recettes variées dans un tableau JSON (presets différents, ajustements de `fx`/`fy`, `seed`, `flou`, `fusion`, dégradé seul inclus). Les repères des réglages sont dans `docs/matieres.md`.
4. **Voir** : `npm run apercu -- essais.json <scratchpad>/essais.html` depuis `~/Documents/matiere`, servir le dossier (`python3 -m http.server 4799 --bind 127.0.0.1`), ouvrir dans le navigateur intégré à 1280 px de large, faire une capture. Fond sombre : `FOND="#…"`.
5. **Juger et resserrer** : garder 2 ou 3 recettes, en varier une seconde fois si besoin. Pas plus de deux tours.
6. **Intégrer** dans le site, avec `<Voile {...recette} className="…" />`, puis vérifier dans la vraie page.
7. **Montrer** à l'utilisateur la recette retenue (JSON) : il peut l'ajuster sur le banc d'essai et la renvoyer.

## Mouvement

Détails : `docs/mouvement.md`. Un seul champ, `mouvement: { type, … }` :
- `derive` (nuages lents ≥ 60 s ; pluie ~1.5 s vers le bas, `couches: 2`) et `scintille` (étoiles) : CSS pur, gratuits, même en grand fond.
- `bord` (éclats validés par l'utilisateur, aimant, érosion) et `pousse` (givre) : JavaScript, surface moyenne seulement.
- Déclencheur selon l'intention : `apparition` pour une entrée en scène, `defilement` pour accompagner la lecture, `survol` / `clic` sur une carte (le voile doit être enfant direct de l'élément qui réagit).
- Partir d'une ambiance quand elle colle, en remplaçant `degrade` par les tokens de la DA.
- `reflet` (bande de lumière, CSS) se combine à tout mouvement : pour une surface qui doit paraître lisse ou vitrée (givre, satin, verre), pas partout.
- Une seule animation JavaScript visible à la fois ; le mouvement doit servir le propos, pas décorer.
- Vérifier avec `npm run demo` ; pièges du navigateur intégré dans `docs/verifier.md`.

## Règles de goût

- Une matière forte par écran. Les autres voiles en dégradé seul ou en `grain`.
- Le voile ne passe jamais franc sous un paragraphe : à cheval sur un bord, derrière un visuel, ou très bas en opacité.
- Couper par le bord de la section donne de la profondeur ; une forme entière au milieu fait clip-art.
- Stripes / Soie / Satin brillent sur les formes inclinées. Cloud, Aurore, Étoiles sur les grands fonds masqués en fondu.
- 17 matières : ne pas toujours revenir à Stripes/Cloud. Topographie et Givre (densité négative) pour un sujet data/terrain/froid ; Encre et Béton pour un ton éditorial ou sobre ; Velours pour du chaud et profond.
- Le dégradé seul est souvent suffisant : le tester avant d'ajouter une matière.
- Respecter `anti-ui-ia` : pas de dégradé décoratif gratuit ; le voile doit servir un contenu.

## Performance

Une à deux matières visibles par écran ; `octaves` ≤ 4 sur grande surface ; ne pas animer les réglages du bruit sur une grande zone (la dérive, elle, est gratuite). Détails : `docs/performance.md`.

## Installer dans un site

Suivre la section « Installer dans un site » du README de Matière : `npm install` de l'archive GitHub d'un tag + `transpilePackages`. Jamais de lien `../matiere` : Turbopack et Docker ne le voient pas. Lire la doc Next du projet avant de toucher la config. Une modif de la bibliothèque n'atteint un site qu'après un nouveau tag (procédure dans le README).

## Enrichir (obligatoire)

Matière grandit à chaque usage. Quand une recette, une forme ou un réglage est **validé par l'utilisateur** :
- preset ou forme nouveaux → les ajouter dans `src/` et dans la doc correspondante, comme indiqué dans `docs/matieres.md` / `docs/formes.md` ;
- leçon de goût ou piège → l'ajouter ici, section « Règles de goût » ou « Performance » ;
- avancée de la feuille de route → mettre à jour `docs/feuille-de-route.md`.
Proposer le commit à l'utilisateur ; ne pas pousser sans accord.
