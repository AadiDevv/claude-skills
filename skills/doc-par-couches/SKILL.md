---
name: doc-par-couches
description: >
  Organise et entretient la documentation d'un projet par niveaux de zoom
  (divulgation progressive + schémas inspirés du modèle C4) : une vue
  d'ensemble racine qui montre les acteurs et leurs échanges, puis une page
  par acteur ou outil pour le détail. Déclenche ce skill quand on crée, range
  ou complète la doc d'un projet, quand une nouvelle notion, un nouvel outil
  ou un nouveau composant apparaît et mérite d'être documenté, quand on
  ajoute ou met à jour un schéma d'architecture, et quand l'utilisateur dit
  « vue d'ensemble », « vision globale », « je reviens sur le projet »,
  « remets-moi dans le contexte », « explique-moi par couches », « par niveau
  de zoom », « par couche de zoom », « dézoome », « zoome sur X »,
  « documente ça », « ajoute-le à la doc », « doc par couches », « note de
  compréhension », « garde mon raisonnement ». Formulations
  approximatives acceptées : l'idée de zoom ou de couches suffit. NE PAS déclencher pour commenter du code (c'est
  comment-code) ni pour expliquer un concept en direct (c'est comprendre).
---

# Doc par couches

Une doc qui se lit comme une carte : d'abord le territoire entier, puis on zoome. En revenant sur un projet, la page racine suffit à retrouver la vision d'ensemble ; le détail n'est lu que s'il sert.

Deux références derrière cette méthode :
- **Divulgation progressive** : montrer l'essentiel d'abord, le détail seulement à la demande.
- **Modèle C4** (Simon Brown) : schémas d'architecture par niveaux de zoom (Contexte → Conteneurs → Composants → Code).

## Structure

```
doc/
├── README.md        ← niveau 0 : vue d'ensemble
├── <acteur>.md      ← niveau 1 : une page par acteur, outil ou brique
└── notes/           ← notes de compréhension, une par question
    └── <question>.md
```

**`README.md` (niveau 0)** contient seulement :
1. Le but du projet en deux phrases.
2. Un schéma « Contexte » : les acteurs et qui parle à qui.
3. Un tableau : acteur, rôle en une ligne, lien vers sa page.
4. Les flux principaux en quelques puces (ex. « je déploie : `helm` → API server → pods »).

**`<acteur>.md` (niveau 1)** : ce qu'est l'acteur, ses concepts, ses commandes, ses pièges, et un schéma plus zoomé si utile. Lien retour vers le README en tête de page.

Un acteur = tout ce qui joue un rôle distinct : un outil (Helm, kubectl), un service (API server, BDD), une brique du code (front, API), un service externe.

## Notes de compréhension (les panneaux au bord de la route)

La doc par couches est la route principale. Les notes de compréhension sont des panneaux à côté, à la manière du **Zettelkasten** : une note = une question que l'utilisateur s'est posée, pour retrouver son raisonnement en trois minutes quand la question revient.

- Emplacement : `doc/notes/<question-en-slug>.md`.
- Titre : la question telle que l'utilisateur la reposerait (« Pourquoi plusieurs releases d'un même chart ? »).
- Trois rubriques, courtes : **Ce que je croyais** / **Ce qui est vrai** / **Exemple**.
- Lien retour vers la page de l'acteur en tête ; la page de l'acteur liste ses notes dans une section « Notes de compréhension ». Rien dans le README.
- Créer une note quand une incompréhension a été levée en conversation (le « ce que je croyais » vient de ses mots à lui). Proposer la note en une ligne, l'écrire après validation.

## Flags d'usage (repris de Diátaxis)

Chaque page et chaque section qui change d'usage porte un flag en tête :

| Flag | Usage |
|---|---|
| 🎓 Apprendre | Exercice guidé, pas à pas |
| 🛠️ Faire | Recette pour une tâche précise |
| 📖 Consulter | Aide-mémoire, tableaux de référence |
| 💡 Comprendre | Le pourquoi, les notes de compréhension |

Ne pas mélanger deux usages dans une même section : la découper.

## Règles

- **Chaque page reste à son niveau.** Un détail qui descend dans le README est déplacé vers la page de l'acteur, en ne laissant qu'une ligne et un lien.
- **Une notion vit à un seul endroit.** Ailleurs, on fait un lien, on ne recopie pas.
- **Schémas en Mermaid**, dans la page qu'ils illustrent, au même niveau de zoom qu'elle. Pas plus de 7 à 9 boîtes par schéma : au-delà, découper en zoomant.
- **Ce qui n'existe pas encore** apparaît en pointillés dans les schémas, ou dans une section « Cible » séparée, jamais mêlé à l'existant sans le signaler.
- Format scannable : tableaux, puces courtes, pas de paragraphes longs.
- Respecter l'emplacement de doc déjà en place dans le projet (`doc/`, `docs/`…) plutôt que d'en créer un second.

## Entretien au fil de l'eau

À chaque avancée du projet, et pour **chaque** ajout proposé ou fait, même petit, même en cours de conversation :
0. Choisir d'abord le niveau : l'information décrit-elle les échanges entre acteurs (niveau 0, README) ou le fonctionnement d'un acteur (sa page) ? Dans le doute, la page de l'acteur, avec au plus une ligne et un lien dans le README. Annoncer ce choix quand on propose l'ajout (« dans `cluster.md`, une ligne dans le README »).
1. Nouvelle notion sur un acteur existant → compléter sa page.
2. Nouvel acteur → créer sa page **et** l'ajouter au README (tableau + schéma).
3. Les échanges entre acteurs changent → mettre à jour le schéma du README.
4. Le dire en une ligne à l'utilisateur (« ajouté à `doc/helm.md`, schéma racine mis à jour »).

Si la doc d'un projet existe déjà sans couches, proposer la réorganisation (fichiers à créer, renommer, déplacer) et attendre la validation avant de la faire.

## Reprise de projet

Quand l'utilisateur revient sur un projet ou demande le contexte : lire le README de la doc d'abord, résumer à partir de lui, puis n'ouvrir que la page de l'acteur concerné par la tâche.

À l'oral, même logique : répondre d'abord au niveau 0 (les acteurs et leurs échanges), puis proposer de zoomer sur un acteur. Ne descendre d'un niveau que sur demande.
