---
name: windev
description: >
  Point d'entrée de toute tâche WinDev chez ACD (DiaClient, composants GRC,
  Planning, GI, SQL, EXE, OUTILS…) : où lire le code source (conversion texte
  dans N:\dev\cyril\Conversion_WINDEV_TXT, source de vérité), comment lire un
  .wdw/.wdc/.wde converti, et quoi faire quand un source n'est pas en texte.
  Déclenche ce skill dès qu'une demande touche du WinDev ou du WLangage : une
  fenêtre (F…, .wdw), une classe (.wdc), un état (.wde), une collection de
  procédures (.wdg), un composant, une fiche de sprint sur un écran DiaClient,
  « WinDev », « WLangage », « fenêtre », « composant Planning », « champ table »,
  « colonne de la table », « export Excel » dans un écran WinDev, ou un chemin
  sous C:\ProjetsWINDEV. Charger AVANT de lire le moindre fichier WinDev.
---

# WinDev chez ACD

## Source de vérité : la conversion texte

Le code WinDev se lit **exclusivement** dans :

`N:\dev\cyril\Conversion_WINDEV_TXT`

sauf si l'utilisateur dit autre chose. On peut aller voir ailleurs en complément
(ACDNoyau C#, schéma BDD…), jamais comme base de lecture du code WinDev.

L'arborescence reproduit celle de `C:\ProjetsWINDEV\ALPHA` :

| Conversion texte (lire ici) | Projet réel (modifié dans l'éditeur WinDev) |
|---|---|
| `N:\dev\cyril\Conversion_WINDEV_TXT\COMPOSANTS\GRC\Composant Planning\FPlanningVersIPaie.wdw` | `C:\ProjetsWINDEV\ALPHA\COMPOSANTS\GRC\Composant Planning\FPlanningVersIPaie.wdw` |

Racines présentes : `COMPOSANTS` (AUTRES, GI, GRC, OUTILS, SQL), `EXE`, `Noyau`,
`OUTILS`, `OutilsAzur`, `OutilsDiaCLient`, `SERVICES`, `ressources`.

Le lecteur `N:` est un partage réseau lent : ne jamais lancer de `find`/recherche
récursive sur toute la racine. Descendre par le chemin miroir de `C:\ProjetsWINDEV`
(ou demander le chemin).

## Ne jamais lire les binaires de C:\ProjetsWINDEV

Les `.wdw`/`.wdc`/`.wde` de `C:\ProjetsWINDEV\...` sont binaires et compressés
(en-tête `PCS`), et les fichiers du dossier `.cpl` (`.wcw`, `.wbw`, `.wrw`) sont du
compilé. Ne pas tenter d'en extraire le code avec strings/grep.

Si un élément cherché n'existe pas en texte dans la conversion (absent ou binaire) :
**s'arrêter et le dire tout de suite**, avec le chemin exact, puis demander s'il
existe une version texte ailleurs ou s'il faut la régénérer. Ne pas forcer.

## Lire un fichier converti

Format YAML exporté par WinDev 29 :

- `controls :` liste les champs ; chaque champ a `name`, `type`, `properties`
  (x, y, width, height) et `code_elements` → `p_codes`.
- Le code WLangage est dans `code : |1+` ou `code : |1-`, indenté. Un `p_code`
  avec `enabled : false` et sans `code` = événement vide.
- Les colonnes d'une table sont des sous-champs de la table (chercher le nom de
  la table puis ses `name : COL_…`).
- `internal_properties` (base64) : opaque, à ignorer.
- Fichier souvent > 25 000 tokens : lire par tranches (offset/limit) ou Grep sur
  le nom du champ/de la procédure.

Vérifier la date du fichier converti : s'il est plus ancien que la dernière
modification connue dans `C:\ProjetsWINDEV`, le signaler (la conversion peut
être en retard sur le projet).

## Modifier

On ne modifie pas les fichiers WinDev (ni la conversion texte, ni les binaires).
L'utilisateur fait la modification dans l'éditeur WinDev, après extraction de
l'élément de la gestion de sources. Le livrable est donc :

1. les champs à créer (nom, type, titre, position),
2. le code WLangage exact à coller, événement par événement, en reprenant le
   style du code existant (classes `CLSQL`, `oSql:Col(n, sId)`, syntaxe française),
3. les étapes de test et la réintégration.

Ce livrable se fait **toujours** sous forme de guide HTML surligné (événement
complet, lignes ajoutées en vert, bouton de copie) : charger le sous-skill
[`windev-guide-modif`](../windev-guide-modif/SKILL.md). Jamais de consignes du
type « insère X après la ligne Y ».

## Expliquer un comportement

Quand l'utilisateur demande pourquoi un écran WinDev se comporte de telle façon
(message à l'ouverture, liste vide…), répondre avec le skill
[`expliquer-comportement`](../expliquer-comportement/SKILL.md) : couche 1 (vue
utilisateur, sans code) par défaut, code seulement sur demande.

## Sous-skills

| Skill | Rôle |
|---|---|
| `windev-guide-modif` | Mise en forme du livrable d'une modif : guide HTML pas à pas, code complet surligné, copie en un clic |
| `deployer-dll-proxy-windev` | Tester côté WinDev une modif C# du Noyau / proxy (copie des DLL) |
