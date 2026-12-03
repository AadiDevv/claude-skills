---
name: explorer-figma
description: >
  Méthode pour explorer une question d'interface dans Figma avant de coder :
  plusieurs pistes maquettées côte à côte (ordinateur et téléphone, vraies
  données), audit de l'existant, parcours utilisateurs, recommandation, puis
  lecture des commentaires Figma et report des décisions. PROPOSE ce skill en
  une ligne (sans le lancer) dès que l'utilisateur hésite sur une interface ou
  cherche des idées : « je sais pas trop », « j'ai manqué d'inspi », « c'est
  entassé », « ça fait vide », « fais-moi des propositions », « compare »,
  « quelle option », « on pourrait faire X ou Y », une refonte, une nouvelle
  rubrique, un choix de couleur, de mise en page ou de comportement (« page
  dédiée ou lecture directe ? »). Propose un parcours utilisateur quand la
  question porte sur l'enchaînement des écrans. Déclenche-le directement sur
  « fais-le sur Figma », « fais-moi un parcours utilisateur », ou un lien
  figma.com qui prolonge une exploration.
---

# Explorer dans Figma avant de coder

L'utilisateur tranche mieux en **voyant** les options côte à côte qu'en lisant une description. Ce skill reproduit la méthode qui a marché sur la refonte des cours gratuits de Médine Institut (fichier `p9rXTfxCpnGMZWawbaIzLI`, pages 00 à 09) : un fichier Figma par chantier, une page numérotée par question, des pistes réellement différentes avec le vrai contenu, une recommandation assumée, et rien de codé avant son choix.

## 1. Proposer au bon moment

Quand un signal de la description apparaît, **propose, ne lance pas** :

> Je peux te maquetter 3 ou 4 pistes dans Figma, côte à côte sur ordinateur et téléphone avec le vrai contenu, pour que tu choisisses en les voyant. Je le fais ?

Pour un parcours :

> Veux-tu que je cartographie le parcours dans Figma, tel qu'il est aujourd'hui puis tel que je le propose, étape par étape ?

Adapter l'outil à la taille de la question :
- **Petit choix** (un espacement, un libellé, deux variantes évidentes) : une maquette ASCII ou deux lignes dans le chat suffisent. Ne pas sortir Figma pour ça.
- **Vraie question de conception** (mise en page, couleur, comportement, enchaînement d'écrans, plusieurs écrans touchés) : Figma.

Une vision décrite par l'utilisateur n'est pas un feu vert pour coder. Le feu vert, c'est son choix d'une piste.

## 2. Avant de dessiner

1. **Charger le skill Figma `figma-use`** (obligatoire avant tout `use_figma`) : par le plugin s'il existe, sinon `get_figma_skill` avec `skill://figma/figma-use/SKILL.md`, et `figma-generate-design` pour des écrans complets.
2. **Charger `sections-media`** : chaque piste part d'un média porteur, pas du texte.
3. **Charger `anti-ui-ia`** : les maquettes sont de l'interface, les mêmes interdits s'appliquent (pas de boîte dans la boîte, pas de card par défaut, pas de sélection en vert clair à gros radius, icônes à côté des libellés d'action).
4. **Lire la DA du projet** (`globals.css`, `DA.md` ou équivalent) et la mémoire : le projet a peut-être déjà un fichier Figma. Si oui, ajouter une page dedans plutôt que créer un fichier.
5. **Récupérer le vrai contenu** : vrais titres, vraies durées, vrais textes arabes, vraies listes, pris dans la base ou les pages en cours. Jamais de lorem ipsum ni de chiffres inventés. Si une donnée manque, emprunter un vrai exemple ailleurs et **l'écrire sur la maquette** (« références reprises de la fiche 958 »).
6. Nouveau fichier : `whoami` pour le `planKey`, puis `create_new_file`. Nom : « Client · Rubrique · Sujet ».

## 3. Structure du fichier

Un fichier par chantier, des pages **numérotées** qui se lisent dans l'ordre :

| Page | Contenu |
|---|---|
| `00 · Lisez-moi` | Comment lire et commenter (touche C), tableau des décisions avec ma recommandation pour chacune, questions ouvertes |
| `01 · Existant` | Captures réelles de l'interface actuelle, ordinateur et téléphone, chaque problème **numéroté sur l'écran** avec une colonne de notes |
| `02 · Parcours` | Les parcours, chacun en deux rangées : aujourd'hui, puis proposé |
| `03 · Propositions` | Une décision par bloc (D1, D2…), 2 ou 3 options maquettées, avantages et limites |
| `04 · Direction UI` | Les écrans complets avec les options recommandées appliquées |
| `Composants` | Composants réutilisés par les maquettes (étape de parcours, lecteur, ligne de liste…) |
| `05 · …`, `06 · …` | Une page par question qui arrive ensuite (« 08 · En-tête de série », « 09 · Touches de couleur ») |

Pour une question isolée sur un projet qui a déjà son fichier : **une seule nouvelle page**, numérotée à la suite.

Créer une collection de variables reprenant les tokens de la DA (couleurs, radius) et peindre avec elles. Un ajout proposé à la DA (un gris, un radius) est créé comme variable **et signalé comme proposition** dans la page et dans le message.

## 4. Anatomie d'une page de comparaison

De haut en bas :

1. **Contexte** : le problème avec les mots de l'utilisateur (« l'en-tête fait entassé »), les contraintes, la règle que je me suis donnée (« une couleur nouvelle doit dire quelque chose, jamais servir de décor »).
2. **L'actuel**, au même format que les pistes, pour comparer.
3. **Les pistes**, chacune avec :
   - une lettre ou un numéro et un **nom parlant** (« A · Chapô et respiration », « 2 · Rubrication ») ;
   - l'écran ordinateur et l'écran téléphone côte à côte, avec le même contenu et dans le même état ;
   - une note dessous : ce qui change, ce que ça apporte, ce que ça coûte, et les mesures vérifiées (« la fiche commence 14 px plus bas », « contraste 5,5:1 sur le crème »).
4. **Un tableau comparatif** à partir de 3 pistes.
5. **Ma recommandation**, explicite, avec la raison, et les combinaisons possibles (« B se combine avec C »).

Règles :
- **3 ou 4 pistes**, réellement différentes : un autre mécanisme, pas une autre nuance. Si on peut deviner une piste à partir d'une autre, la remplacer.
- Au moins une piste doit sortir de l'évidence : c'est souvent elle qui débloque l'utilisateur quand il « manque d'inspi ».
- Montrer les états qui comptent (en lecture, sélectionné, vide, première visite), pas seulement l'état de repos.
- Une piste déconseillée peut figurer si l'utilisateur l'avait imaginée : la maquetter, puis dire pourquoi je la déconseille (« nos titres font 50 à 80 caractères, on n'en lirait qu'un tiers »).

## 5. Page « Existant »

- Captures réelles avec Playwright, ordinateur (1440) et téléphone (390), pastilles de dev masquées.
- Envoi dans Figma par `upload_assets` : l'outil renvoie une URL d'envoi par image, puis `curl -X POST -F "file=@capture.png;type=image/png" "<url>"`.
- Des pastilles numérotées posées **à côté** de l'élément visé (jamais sur le texte), et une colonne de notes qui reprend les numéros.

## 6. Page « Parcours »

- Créer d'abord un composant « Étape » avec des variantes (action de l'utilisateur, écran, friction, gain), puis assembler les parcours avec ses instances.
- Partir des situations réelles : découvrir un contenu depuis l'accueil, reprendre là où on s'était arrêté, suivre une série, retrouver un passage précis, arriver par un lien partagé. Ajouter celles propres au projet.
- Pour chaque étape : où il clique, ce qui se passe, ce qu'il perd ou doit chercher.
- Deux rangées par parcours : **aujourd'hui** (frictions marquées) puis **proposé**. Les décisions de la page Propositions renvoient aux étapes qu'elles corrigent.
- Si l'utilisateur veut un schéma libre plutôt que des écrans, FigJam (`generate_diagram`, skill `figma-generate-diagram`) convient aussi.

## 7. Technique `use_figma` (pièges vérifiés)

- **Une seule page par appel** : `await figma.setCurrentPageAsync(page)` en tête. Pour retoucher deux pages, faire deux appels.
- **Rendre la création idempotente** : supprimer la page ou le cadre du même nom avant de le recréer.
- **Un appel qui échoue laisse des nœuds à moitié construits** : les supprimer avant de relancer.
- **Charger les polices** avant tout texte (`loadFontAsync`, chaque style utilisé) ; vérifier d'abord avec `listAvailableFontsAsync`. Arabe : Amiri est disponible, Noto Naskh Arabic non. Le signe ﷺ demande une police arabe.
- **Peinture liée à une variable** : lui donner la couleur résolue en base (`valuesByMode`), sinon elle s'affiche en noir dans les composants. Elle **perd son opacité** : pour une couleur translucide, utiliser une couleur brute avec `opacity`.
- Un nœud texte n'a pas de padding : l'envelopper dans un cadre en auto-layout.
- `clone()` reste sur la page source : `appendChild` ensuite sur la page cible.
- Hauteur qui suit le contenu : `primaryAxisSizingMode = "AUTO"` ; largeur qui remplit : `layoutSizingHorizontal = "FILL"`.
- **Toujours regarder le résultat** : `get_screenshot` sur chaque écran construit, le lire vraiment, corriger, recapturer. Toute mesure citée dans une note est **mesurée** (`absoluteBoundingBox`), pas estimée.
- Le connecteur officiel (`get_metadata` sans nœud) ne liste que la première page : pour lire une autre page, demander à l'utilisateur son lien avec `node-id`.

## 8. Livrer

Message court, dans cet ordre :
1. Le lien **vers la page** (`…?node-id=39-2`), pas seulement vers le fichier.
2. Ce que contient la page, une puce par piste avec son nom et l'idée en une phrase.
3. Ma recommandation et pourquoi, les combinaisons possibles.
4. « Je n'ai rien codé : j'attends ton choix. Tu peux commenter dans Figma (touche C) ou me répondre ici. »

Puis noter dans la mémoire du projet : le fichier, la page, son `node-id`, les pistes, ma recommandation, « en attente ».

## 9. Lire les retours

- Si l'utilisateur répond dans le chat, partir de là.
- S'il a commenté dans Figma, le connecteur officiel ne lit pas les commentaires. Passer par l'API REST : `GET https://api.figma.com/v1/files/<fileKey>/comments?as_md=true` avec l'en-tête `X-Figma-Token`.
  - Il faut un jeton personnel. Celui du serveur MCP `Figma-pat` a déjà expiré une fois (401) : dans ce cas, demander un jeton à l'utilisateur, l'utiliser **seulement dans la commande**, ne l'écrire nulle part (ni fichier, ni mémoire, ni commit), et lui conseiller de le révoquer ensuite.
  - Situer chaque commentaire par `client_meta.node_id` et `node_offset`. Au besoin, lire la position des textes du cadre pour savoir quelle piste est visée.
  - Ne garder que les commentaires postérieurs au dernier passage, réponses comprises (`parent_id`).
- Résumer les décisions à l'utilisateur, sans en inventer : un « très bien » sur une piste ne tranche pas une autre question.

## 10. Après le choix

- Reporter la décision dans la doc du projet (`DA.md`, spec du chantier) avec la page et le `node-id` Figma, et ce qui a été écarté.
- Mettre à jour la mémoire : « choisi : … ».
- Si les retours demandent une version consolidée, créer une page « Écrans v2 » en clonant les écrans retenus, plutôt que de modifier les pages de comparaison : elles gardent la trace du choix.
- Coder seulement ce qui a été choisi, puis vérifier dans le navigateur que le rendu correspond à la maquette, aux mêmes largeurs. Committer seulement sur ordre.
