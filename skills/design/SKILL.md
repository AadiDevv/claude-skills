---
name: design
description: >
  Chef d'orchestre de toute session de design de site : choisit et croise les skills
  design (sections-media, anti-ui-ia, explorer-figma…), consulte la bibliothèque de
  composants et les inspirations, et propose d'enrichir la bibliothèque. Déclenche dès
  qu'on conçoit, maquette, varie, revoit ou code l'interface d'un site : section, page,
  hero, landing, wireframe, maquette Figma, DA, « on attaque le design ».
---

# Session design

Principe directeur de l'utilisateur : **montrer à chaque visiteur ce dont il a besoin, au moment où il en a besoin**. Orienter plutôt qu'exposer.

## 1. Avant de concevoir

- Lire la doc du projet : décisions de design, palette média, DA si elle existe.
- Relire la **page entière** telle qu'elle est validée (version à jour), pas seulement la section en cours : noter le pattern de chaque section. C'est ce relevé qui sert au contrôle de variété (`sections-media`, étape 2).
- Parcourir la **bibliothèque** `~/Documents/personal-dev-library` (`components/`, `solutions/`, `patterns/`, un README par élément) : y chercher une pièce qui répond au besoin ou une piste d'inspiration. C'est une source d'idées, jamais une limite : la meilleure proposition peut venir d'ailleurs.
- Consulter les **inspirations** notées par l'utilisateur : la page Notion « Inspirations » (https://app.notion.com/p/40486687ea01803cba5ce0119515f275) et le bloc « Inspiration » de la page du projet s'il en a une.

## 2. Situations et skills de base

Point de départ, à compléter ou croiser autrement si le cas le demande :

| Situation | Skills |
| --- | --- |
| Nouveau projet de site | méthode Notion « Méthode de conception d'un site » (https://app.notion.com/p/40486687ea0181f3916cf88caf5588d2), puis `sections-media` (palette média) |
| Concevoir ou varier une section, une page | `sections-media` + `anti-ui-ia` |
| Comparer des pistes, maquetter dans Figma | `explorer-figma` (il charge les deux précédents) |
| Interface d'outil : back-office, admin, tableau de bord | `dashboard-editorial` + `anti-ui-ia` ; `sections-media` seulement pour l'illustration d'un écran |
| Revue visuelle (« ça fait IA », « c'est lambda ») | `anti-ui-ia`, puis `sections-media` si c'est trop texte |
| Coder une section validée | la bibliothèque d'abord, puis `anti-ui-ia` ; `nextjs-senior-dev` pour un projet Next.js |
| Fond, profondeur, matière d'une section (voile, dégradé, bruit) | `matiere` |
| Trancher une décision avec l'utilisateur | `tac-au-tac` |

## 3. Enrichir la bibliothèque

Quand un pattern, un composant ou une solution est **validé par l'utilisateur** et réutilisable ailleurs, proposer en une ligne de l'ajouter à `personal-dev-library`. S'il accepte, suivre les règles d'ajout du README de la bibliothèque.

## Règles communes

- Images : respecter les interdits de l'utilisateur notés en mémoire (pas de 'awra découverte ; en cas de doute, pas de personne).
- Médias générés par IA acceptés comme provisoires, toujours signalés.
- Vrai contenu seulement : chiffres et témoignages fournis, jamais inventés.
