# claude-skills

Mes skills Claude Code personnels, versionnés.

## Fonctionnement

Chaque dossier de `skills/` est relié par lien symbolique dans `~/.claude/skills/`.
Claude Code lit les skills de `~/.claude/skills/` dans **tous les projets**, donc :

- **Modifier un skill** → éditer ici, c'est actif immédiatement partout. Rien à migrer.
- **Ajouter un skill** → créer `skills/<nom>/SKILL.md`, puis lancer `./install.sh` une fois.
- **Nouvelle machine** → cloner le repo, lancer `./install.sh`.

`~/.claude/skills/synced/` est géré par claude.ai : ne pas y toucher.

## Global ou projet ?

- **Ici (global)** : ma façon de travailler, valable dans tous les projets.
- **Dans le projet** (`<repo>/.claude/skills/`) : ce qui dépend d'un projet (DA, conventions).
  Ces skills vivent avec le code du projet, pas ici.

## Skills

| Skill | Rôle |
|---|---|
| `anti-ui-ia` | Signatures « UI générée par IA » à éviter, avant toute UI ou revue visuelle |
| `bug-en-bref` | Explication brève et scannable d'un bug : problème + conséquences |
| `comprendre` | Mentor socratique pour comprendre un concept, en 3 niveaux (express, guidé, approfondi) |
| `comment-code` | Commentaires JSDoc structurés |
| `compte-rendu` | Compte rendu technique (C#, WinDev…) : fiche HTML à étapes avec vrais extraits surlignés par défaut, ou rapport d'analyse à présenter (causes, preuves, correctifs, plan de test) |
| `conventions-acd` | Conventions de l'entreprise ACD (commentaires d'archivage TFS…), à enrichir |
| `deployer-dll-proxy-windev` | Compiler le proxy et remplacer les DLL de `DllDotNet` pour tester une modif C# dans WinDev |
| `design` | Chef d'orchestre des sessions design : situations → skills, bibliothèque de composants, inspirations |
| `dashboard-editorial` | Style « entre-deux » des interfaces d'outil (back-office, admin) : rigueur d'un dashboard, calme d'une page éditoriale |
| `doc-par-couches` | Doc de projet par niveaux de zoom : vue d'ensemble des acteurs, puis une page par acteur (divulgation progressive, C4) |
| `dev-o-top` | Posture dev senior rigoureux, toutes technos : aucune modif sans accord, simplicité, changements chirurgicaux (aussi via « tu es un dev o top ») |
| `expliquer-comportement` | Explique un comportement observé à l'écran par couches (couche 1 surface par défaut, code sur demande) |
| `explorer-figma` | Pistes d'interface et parcours utilisateurs maquettés dans Figma avant de coder, lecture des commentaires |
| `sections-media` | Conception content-driven : chaque section part d'un média porteur ; palette média par projet |
| `mode-pilote` | Gros chantier mené depuis une session principale : spec commune, sessions parallèles par vagues, vérification et assemblage (orchestrateur / exécutants) |
| `nextjs-senior-dev` | Prise de contexte d'un projet Next.js |
| `notes-de-cours-figma` | Refonte d'un tableau Figma de notes de cours en fiche scannable (style « deux colonnes »), calquée sur la disposition de l'utilisateur, chapitre par chapitre |
| `recuperer-tfs` | Récupérer Alpha et Prod (C#) depuis TFS en ligne de commande, sans Visual Studio : commandes, simulation, erreurs connues |
| `conformite-legale-site` | Obligations légales d'un site en France : checklist par type de site, questions au client, gabarits (mentions, confidentialité, CGV, accessibilité, formulaires), intégration Next + Payload |
| `tac-au-tac` | Discussion concise : une question ou une proposition par message |
| `windev` | Skill parent WinDev : source de vérité (conversion texte sur `N:`), lecture des `.wdw` convertis, renvoie vers ses sous-skills |
| `windev-guide-modif` | Sous-skill de `windev` : livrable d'une modif en guide HTML (code complet, ajouts surlignés, copie en un clic) |
