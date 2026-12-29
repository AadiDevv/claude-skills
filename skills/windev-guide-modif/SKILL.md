---
name: windev-guide-modif
description: >
  Produit le livrable d'une modification WinDev sous forme de guide HTML pas à
  pas : chaque événement à modifier est redonné EN ENTIER, les lignes à ajouter
  surlignées en vert, les lignes à compléter en jaune (partie nouvelle marquée),
  les lignes à supprimer en rouge, avec un bouton « Copier le code complet » pour
  remplacer l'événement d'un coup dans l'éditeur. Sous-skill de `windev` (charger
  `windev` d'abord). Déclenche ce skill dès qu'une modification WinDev est prête
  à être transmise à l'utilisateur : fiche de sprint, correctif, ajout de champ
  ou de colonne dans une fenêtre, un état ou une classe, ou quand l'utilisateur
  demande « donne-moi le code à coller », « montre-moi où ajouter », « fais-moi
  le guide », « surligne ce que je dois rajouter », « c'est pas intuitif ».
  Ne jamais livrer une modif WinDev sous forme de consignes « insère X après Y ».
---

# Guide de modification WinDev (HTML surligné)

Sous-skill de [`windev`](../windev/SKILL.md) : la lecture du code se fait avec le
skill `wdtool` sur `C:\ProjetsWINDEV\ALPHA` (jamais sur `N:`), ce skill ne couvre
que la mise en forme du livrable.

## Pourquoi

L'utilisateur applique la modif à la main dans l'éditeur WinDev. Des consignes du
type « après la ligne X, ajoute Y » l'obligent à déchiffrer. Le guide lui montre
l'événement complet, avec les changements visibles d'un coup d'œil, et lui permet
de tout remplacer par copier-coller.

## Procédure

1. **Extraire** chaque événement ou procédure à modifier dans un fichier du
   scratchpad, avec wdtool, depuis Git Bash (la redirection PowerShell changerait
   l'encodage). `tail -n +2` retire la ligne d'en-tête `// === … ===`, pour que les
   numéros de ligne du fichier soient ceux de la section :
   ```bash
   "<wdtool.exe>" code --raw --procedure "<Nom ou CHAMP#n>" "<fichier .wdw>" | tail -n +2 > "<scratchpad>/<Nom>.wl"
   ```
   Noter ensuite `from` / `to` (première et dernière ligne du code, en général
   `1` et le nombre de lignes) et les lignes d'ancrage des modifications. Dans la
   spec, donner ce fichier en `source` avec `"indentYaml": 0`.
2. **Écrire la spec JSON** dans le scratchpad, sur le modèle de
   [`exemples/sprint24-FPlanningVersIPaie.json`](exemples/sprint24-FPlanningVersIPaie.json).
3. **Générer** :
   ```bash
   node "<dossier du skill>/scripts/generer-guide.js" <spec.json> <sortie.html>
   ```
   Sortie : dans le dossier de travail de la session (pas dans un dossier de
   composant sous gestion de sources), nommée `Fiche_<sprint>_<élément>.html`.
4. **Vérifier** dans le navigateur intégré : ouvrir le fichier, contrôler qu'il y a
   bien autant de lignes vertes, jaunes et rouges que de modifications prévues. Contrôler
   aussi que le nombre de lignes du code copié = lignes d'origine + ajouts − suppressions.
5. **Livrer** : lien vers le fichier + 3-4 lignes (comment le lire, le point
   d'attention principal). Ne pas recopier le code dans la réponse.

## Spec JSON

```json
{
  "titre": "Sprint N : ce que fait la modif",
  "titreOnglet": "Sprint N Element",
  "sousTitre": "Fenêtre <b>FNom</b> · Composant X",
  "source": "<scratchpad>/BTN_Y#18.wl",
  "indentYaml": 0,
  "etapes": [
    { "titre": "Créer les champs", "ou": ["Champ <b>TABLE</b>", "Colonnes"],
      "alerte": "Point piège en gras",
      "tableau": { "entetes": ["Nom", "Type", "Titre"], "lignes": [["COL_X", "Texte", "X"]] } },
    { "titre": "Bouton Y", "ou": ["Champ <b>BTN_Y</b>", "événement <b>Clic</b>"],
      "notes": ["ce qui change, en une ligne par point"],
      "from": 1, "to": 119,
      "appends": { "12": ", COL_X" },
      "after":   { "71": ["\t\t\tligne ajoutée après la 71"] },
      "before":  { "4": ["ligne ajoutée avant la 4"] },
      "suppr":   [14] },
    { "titre": "Tester", "liste": ["cas 1", "cas 2"] }
  ]
}
```

- Une étape avec `from`/`to` = un bloc de code (numérotation automatique 1, 2, 3…).
  Une étape sans `from` = étape libre (`tableau`, `liste`, `html`, `alerte`).
- `appends` : texte ajouté en fin de ligne existante (surligné jaune).
- `after` / `before` : lignes insérées (vert). Indentation en `\t`, alignée sur
  la ligne voisine (vérifier les tabulations réelles avec `sed -n 'Np' | cat -A`).
- `suppr` : lignes barrées en rouge, exclues du code copié.
- Le code d'origine est relu dans `source` : ne jamais le recopier dans la spec.

## Relire un code collé par l'utilisateur

Même format, jamais une liste de remarques en texte. Enregistrer son code tel quel
(tabulations comprises) dans un fichier du scratchpad, le donner en `source` de
l'étape avec `"indentYaml": 0`, et surligner les corrections (`suppr`, `after`,
`appends`). Pour un extrait partiel d'événement, mettre `"extrait": true` : pas de
bouton de copie, puisque coller l'extrait écraserait le reste de l'événement.
Finir par une étape `liste` « Le reste est bon ».

## Règles de contenu

- Respecter le style du code existant (syntaxe française, `osql:ColNom`, schéma
  `oXlsCellule = … / .Valeur = … / oExcel[…] = oXlsCellule`…).
- Signaler en `alerte` tout piège d'ordre (colonnes remplies par position via
  `TableAjouteLigne`/`TableAjouteFils` → nouvelles colonnes en fin de table).
- Un bug préexistant repéré en passant : le mentionner dans la réponse, ne pas le
  corriger dans le guide sans accord.
