---
name: comment-code
description: Add clear, structured JSDoc comments to TypeScript/JavaScript code — both on public APIs (functions, components, types, hooks) and on internal logic blocks. Trigger this skill whenever the user asks to "comment the code", "add comments", "document this", "ajouter des commentaires", "commenter le code", "documente ça", or any variation. Also trigger when the user shares a file or snippet and asks you to make it more readable or understandable. The goal is C#-style XML doc clarity adapted to TypeScript JSDoc: every reader should understand what a function does, why it exists, and how to use it — without reverse engineering the implementation.
---

## Objectif

Commenter le code de façon à ce qu'un développeur qui n'a jamais vu ce fichier puisse le comprendre en lisant les commentaires, sans avoir à analyser l'implémentation ligne par ligne.

La référence de qualité : les XML docs C# (`<summary>`, `<param>`, `<returns>`, `<remarks>`). Adapte ces conventions en JSDoc TypeScript.

---

## Deux niveaux de commentaires à produire

### Niveau 1 — Signatures publiques (JSDoc bloc)

Tout ce qui est exporté ou utilisé depuis l'extérieur doit avoir un bloc JSDoc complet :

- **Fonctions et hooks** : `@param`, `@returns`, et une description en `/** */` qui explique le POURQUOI et le comportement (pas juste le nom de la fonction reformulé).
- **Composants React** : documente les props et l'intention du composant.
- **Types et interfaces** : documente chaque champ non évident.
- **Constantes exportées** : une ligne suffît si c'est clair, plus si ça mérite.

**Format :**
```ts
/**
 * Récupère les praticiens filtrés par spécialité et disponibilité.
 * Retourne un tableau vide si aucun praticien ne correspond, sans lever d'exception.
 *
 * @param specialty - La spécialité médicale à filtrer (ex: "cardiologue")
 * @param available - Si true, exclut les praticiens sans créneaux disponibles
 * @returns Liste des praticiens correspondant aux critères
 */
export function getPractitioners(specialty: string, available: boolean): Practitioner[] {
```

### Niveau 2 — Logique interne (commentaires inline)

À l'intérieur des fonctions, commente les blocs dont la logique n'est pas immédiatement évidente :

- **Pourquoi** ce choix (une contrainte métier, un edge case, une workaround)
- **Ce qui se passe** dans les transformations complexes
- **Les conditions non triviales** (un `if` avec plusieurs clauses, une regex, un calcul)

Ne commente PAS ce qui est auto-explicite. Pas de `// increment counter` sur `count++`. L'objectif est de réduire la charge cognitive, pas de doubler le texte.

**Exemples :**
```ts
// Le cookie NEXT_LOCALE prend le dessus sur Accept-Language — comportement voulu
const locale = cookies().get('NEXT_LOCALE')?.value ?? 'fr'

// On évite JSON.parse sur une chaîne vide : Next.js peut retourner "" côté SSR
if (!raw || raw === 'undefined') return defaultValue
```

---

## Règles de style

1. **Écris en français** si le projet est en français, en anglais sinon. Suis la langue déjà utilisée dans les commentaires existants.
2. **Sois précis, pas exhaustif.** Une description de 2 lignes qui dit l'essentiel vaut mieux qu'un paragraphe générique.
3. **Pas de redite.** Si le nom de la fonction est `getUserById(id)`, inutile d'écrire "Récupère un utilisateur par son id". Dis ce qu'elle fait de spécial : lève-t-elle une erreur ? Retourne-t-elle null ? Cache-t-elle ?
4. **Les `@param` doivent expliquer le format ou les contraintes** quand ce n'est pas évident depuis le type seul. `id: string` peut valoir une précision comme "UUID v4" ou "slug URL-encodé".
5. **Respecte le code existant** — ne reformate pas, ne refactore pas, n'optimise pas. Ajoute uniquement les commentaires.

---

## Ce qu'il ne faut pas faire

- Commenter chaque ligne (bruit, pas signal)
- Reformuler le nom de la fonction dans la description (`getUserById` → "Gets a user by ID")
- Ajouter des `// TODO` ou des suggestions de refacto non demandées
- Supprimer ou modifier du code existant
- Mettre des commentaires sur des opérations triviales (`const x = 0 // initialize to 0`)

---

## Workflow

1. Lis le fichier entier pour comprendre le contexte global avant de commenter.
2. Identifie les exports et les fonctions importantes → applique Niveau 1.
3. Parcours la logique interne → applique Niveau 2 là où c'est utile.
4. Relis le résultat : chaque commentaire ajouté doit valoir son poids.
