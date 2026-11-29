---
name: dashboard-editorial
description: >
  Style « entre-deux » pour les interfaces d'outil : la rigueur d'un dashboard
  avec le calme d'une page éditoriale. Déclenche ce skill pour concevoir,
  maquetter ou coder l'interface d'un back-office, d'un espace admin, d'un
  tableau de bord ou d'un outil interne livré à un client, et quand
  l'utilisateur parle du « style entre-deux », du « style E » ou du
  « dashboard éditorial ». Se cumule avec design, anti-ui-ia et explorer-figma.
---

# Dashboard éditorial

**Un outil de travail sérieux, qui respire et s'adresse à quelqu'un.**

La rigueur d'un dashboard (des blocs nettement délimités, une grille stable, des filets fins, peu d'arrondi) avec le calme d'une page éditoriale (peu de choses par écran, une ligne par info, des blancs généreux).

Ce style est né d'un aller-retour : une première série trop illustrative (pastels, gros arrondis, « appli fun », jugée pas pro), puis une série trop dashboard (dense, neutre, sans vie). L'entre-deux garde la structure de la seconde et la chaleur de la première.

## Les principes

- **L'essentiel d'abord, le détail ailleurs.** Un écran montre 2 ou 3 infos utiles et pousse le reste vers l'onglet dédié (Statistiques…). Chaque texte apporte une information nouvelle ; chaque chiffre affiché sert une décision.
- **La couleur informe.** Chaque teinte correspond à un type (site, messages, avis) et revient partout où ce type apparaît : compteur du menu, chiffre de la tâche, pastille de non-lu. Tout le reste est neutre.
- **Le client en touches.** Son logo et sa couleur sombre sur une ou deux surfaces pleines (menu, bloc « Votre site »), son accent sur l'onglet actif et le bouton principal. Typo, grille et formes appartiennent à l'outil et restent identiques d'un client à l'autre.
- **Les chiffres et les titres parlent avant les phrases.** Une police d'affichage avec du caractère pour les titres et les nombres, une police neutre pour le texte : le contraste de taille et de graisse fait la hiérarchie.
- **Une icône plutôt qu'un mot**, chaque fois qu'elle suffit : trait fin, un seul jeu d'icônes, une icône devant chaque onglet et chaque action.
- **Une illustration géométrique par écran**, posée là où il y a un état ou une action (site en ligne, page à publier), aux couleurs du client.

## Repères de mise en œuvre

Valeurs de départ, à ajuster à l'œil sur l'écran réel :

| Élément | Repère |
| --- | --- |
| Blocs | fond blanc sur un fond gris très clair, filet de 1 px, rayon 6 px, marges intérieures de 24 px |
| Boutons, onglets | rayon 4 px ; le bouton principal à la couleur du client, les autres en contour |
| Page | marges de 40 à 44 px, 24 px entre les blocs |
| Texte | 14 à 15 px ; titres de bloc 18 px ; titre d'écran 28 à 32 px |
| Une tâche, un message | une seule ligne : chiffre ou nom, libellé, action directe à droite |
| Menu | groupes (le quotidien, le site, les modules), réglages et compte collés en bas ; un module non débloqué reste visible, grisé avec un cadenas |
| Polices (back-office d'Aaditya) | Bricolage Grotesque (titres, chiffres) + Geist (texte) |
| Icônes | Lucide |

## Exemple de référence

Back-office d'Aaditya, écran d'accueil : Figma `AVDRHRWrKQroAzfAVE7Gdy`, page `03 · Styles dashboard`, piste « E · Entre-deux » (node `20:6`). Les pistes A à D de la même page et la page `02 · Styles` montrent les deux extrêmes écartés.

## Avant de livrer

Pour chaque écran, vérifier :

1. On comprend en trois secondes ce qui est à faire.
2. Chaque couleur vive correspond à un type ou à un état, et ce type a toujours cette couleur.
3. Le client se reconnaît (logo, couleur sombre), et l'écran reste celui de l'outil.
4. Chaque bloc respire : on peut retirer une ligne de texte sans perdre d'information ? Alors la retirer.
