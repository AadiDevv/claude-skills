---
name: mode-pilote
description: >
  Mode pilote (orchestrateur / exécutants) : mener un gros chantier depuis une
  session principale qui écrit une spec commune, découpe le travail en sessions
  Claude parallèles, les lance par vagues selon leurs dépendances, puis vérifie
  et assemble. Déclenche quand l'utilisateur dit « mode pilote », « session
  pilote », « orchestre », « par vagues », « répartis en plusieurs sessions »,
  « comme pour la refonte de Médine » ; quand il donne un cahier des charges et
  demande comment répartir le travail ; et quand il revient sur un chantier déjà
  mené ainsi. Si un chantier couvre plusieurs sujets indépendants sans qu'il
  l'ait demandé, le proposer en une ligne. Pas pour une tâche qui tient dans une
  seule session.
---

# Mode pilote

Cette session est le **pilote** : elle cadre, écrit la spec, lance, vérifie, assemble.
Chaque autre session est une **exécutante** : un sujet, sa branche, ses échanges avec
l'utilisateur. Une **vague** regroupe les sessions qui peuvent tourner en même temps.

Reprise d'un chantier déjà lancé : lire le suivi de la spec commune et l'état des sessions,
puis reprendre à l'étape où il en est.

## 1. Étudier avant de découper

Lire le cahier des charges, puis ce qu'il touche vraiment : code, données en ligne,
chantiers ouverts, branches et worktrees non fusionnés, anciennes specs du même sujet.

Terminé quand on a la liste des **écarts** entre le document et la réalité (prix différents,
règle oubliée, décision contredite) et la liste des fichiers que plusieurs sujets se
partagent. Ces écarts sont la raison d'être de l'étape : un écart non vu part dans toutes
les sessions à la fois.

## 2. Proposer le découpage

Un tableau : vague, session, contenu, ce qui sera à brainstormer avec l'utilisateur. Puis les
points à trancher, numérotés, chacun avec une recommandation.

- **Une session = un sujet que l'utilisateur peut suivre seul**, avec ses propres fichiers.
  Deux sujets sur les mêmes fichiers font une seule session, ou deux vagues.
- **Ce dont les autres dépendent part en premier** (schéma, données, contrat d'API).
- **Design et code peuvent être deux phases d'une même session** : le design avance pendant
  que les données se construisent.
- **3 sessions en parallèle au plus** : l'utilisateur répond à chacune, et la machine porte
  leurs serveurs.
- Si une ou deux sessions suffisent, le dire et ne pas utiliser ce mode.

Terminé quand l'utilisateur a validé le découpage. Rien n'est lancé avant.

## 3. Écrire la spec commune

Une branche commune partie de la branche principale, et un fichier de spec dans la doc du
projet, commité en local (les sessions partent de cette branche, elles ne voient que ce qui
est commité). La validation du découpage vaut accord pour ce commit de doc, pas pour les
suivants. Le cahier des charges est copié à côté, tel quel. La spec contient :

1. **Tranché** : les décisions de l'utilisateur, datées. Elles l'emportent sur le cahier.
2. **Contrat** : ce que les sessions partagent (adresses, forme des données, noms, vocabulaire).
3. **Qui touche à quoi** : fichiers de chaque session, et ceux qu'elle laisse aux autres.
   Une seule session possède le schéma de base.
4. **Règles de travail** : mise en place du worktree, port de dev de chacune, secrets à
   neutraliser dans le `.env` copié s'ils visent de vrais services.
5. **Points ouverts** par session.
6. **Suivi** : une ligne par session (branche, état, prochaine action), tenue par elle.

Terminé quand une session qui ne connaît pas cette conversation pourrait travailler avec ce
seul fichier.

## 4. Lancer une vague

Une session par sujet, dans son worktree, partie de la branche commune. Chaque brief dit :

- quoi lire en premier (la spec commune) et quels skills charger ;
- le livrable, et ce qui reste hors de son sujet ;
- le rythme : **questions à l'utilisateur, pistes, son choix, puis code** ;
- quand c'est terminé, avec les vérifications attendues ;
- commit local après l'accord de l'utilisateur ; push et fusion reviennent au pilote.

Sans outil pour ouvrir des sessions, donner les briefs prêts à coller.

Terminé quand la vague tourne, que le tableau de bord du projet est à jour et que
l'utilisateur sait à quelle session répondre d'abord : celle qui débloque les autres.

## 5. Suivre

À chaque retour d'une session :

- **Contrôler** le diff, les types et les tests avant de dire que c'est fini : son message est
  un rapport, pas une preuve. Dire ce qui n'a pas été vérifié.
- **Relayer** ce qui concerne une autre session (champ manquant, décision qui change le
  contrat), sans parler au nom de l'utilisateur.
- **Repérer ce qui change la taille du chantier** et le dire tout de suite.
- **Point court** : ce qui est fait, ce qui attend l'utilisateur et où, ce que ça débloque.

La vague suivante part quand ses dépendances sont fusionnées dans la branche commune.
Chaque fusion se fait sur l'accord explicite de l'utilisateur.

## 6. Assembler

Fusionner les branches une par une dans la branche commune, dans l'ordre des dépendances, en
relançant build et tests après chacune. Faire ce qui n'appartenait à personne (liens
internes, redirections, libellés). Tester les parcours complets.

Terminé quand le chantier entier est vérifié ensemble et que l'utilisateur a la liste de ce
qu'il doit faire lui-même à la mise en ligne. Une seule mise en ligne, sur son ordre.
