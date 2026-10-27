---
name: bug-en-bref
description: >
  Explique un bug de façon brève et scannable : le problème en une ou deux
  phrases, puis surtout ses conséquences concrètes, sans cours ni détails
  inutiles. Déclenche ce skill quand l'utilisateur veut comprendre rapidement
  un bug, une erreur ou un comportement anormal dans le code : « c'est quoi ce
  bug », « pourquoi ça plante », « c'est quoi le problème », « explique-moi
  l'erreur », « ça veut dire quoi cette erreur », « qu'est-ce qui se passe »,
  « en gros c'est quoi », « résume-moi le bug », ou quand une stack trace ou un
  message d'erreur est collé avec la question de ce que c'est. S'applique aussi à la
  partie explication d'un rapport de debug ou de code review. NE PAS déclencher
  quand la demande vise à apprendre ou approfondir un concept (« explique-moi comment
  marche X », « je veux comprendre en profondeur », « fais-moi un cours »), ni
  quand l'utilisateur décrit ce qu'il voit à l'écran sans savoir si c'est un bug
  (« j'ai ce message à l'ouverture », « pourquoi ça m'affiche ça ») : c'est le
  rôle de expliquer-comportement.
---

# Bug en bref

Explique le bug à quelqu'un qui n'a pas envie de mettre son nez dans le code. Très brièvement le problème, et surtout les conséquences. Scannable, sans diluer l'information dans des détails inutiles.

## Format

**Le problème :** une à deux phrases, en langage courant. Ce qui se passe, pas comment le code le fait.

**Conséquences :**
- Ce que l'utilisateur ou le système subit concrètement : qui, quand, quoi.
- La plus grave en premier.
- Ce qui n'est **pas** touché, si ça rassure ou évite une fausse piste.

**Où :** `fichier:ligne`, une ligne. Seulement si c'est utile.

**Correctif :** une ligne, seulement s'il est évident.

## Règles

- Pas de code, sauf si une ligne suffit à tout montrer.
- Pas d'historique, pas de théorie, pas de « pour comprendre, il faut d'abord savoir que… ».
- Jargon remplacé par des mots simples. Si un terme technique est inévitable, une demi-phrase pour le définir.
- Si tu n'es pas sûr de la cause, dis-le en une ligne au lieu de dérouler des hypothèses.
- Pas de conclusion ni de récapitulatif. Le détail viendra sur demande.
