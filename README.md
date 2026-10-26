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
| `deployer-dll-proxy-windev` | Compiler le proxy et remplacer les DLL de `DllDotNet` pour tester une modif C# dans WinDev |
| `doc-par-couches` | Doc de projet par niveaux de zoom : vue d'ensemble des acteurs, puis une page par acteur (divulgation progressive, C4) |
| `dev-o-top` | Posture dev senior rigoureux (« tu es un dev o top ») |
| `explorer-figma` | Pistes d'interface et parcours utilisateurs maquettés dans Figma avant de coder, lecture des commentaires |
| `nextjs-senior-dev` | Prise de contexte d'un projet Next.js |
| `tac-au-tac` | Discussion concise : une question ou une proposition par message |
| `windev` | Source de vérité WinDev (conversion texte sur `N:`), lecture des `.wdw` convertis, livrable à coller dans l'éditeur |
