---
name: windev
description: >
  Point d'entrée de toute tâche WinDev chez ACD (DiaClient, composants GRC,
  Planning, GI, SQL, EXE, OUTILS…) : le code se lit dans les sources binaires de
  C:\ProjetsWINDEV\ALPHA avec le skill wdtool (jamais sur le lecteur N:), comment
  chercher une procédure, lire un événement, décrire une fenêtre.
  Déclenche ce skill dès qu'une demande touche du WinDev ou du WLangage : une
  fenêtre (F…, .wdw), une classe (.wdc), un état (.wde), une collection de
  procédures (.wdg), un composant, une fiche de sprint sur un écran DiaClient,
  « WinDev », « WLangage », « fenêtre », « composant Planning », « champ table »,
  « colonne de la table », « export Excel » dans un écran WinDev, « où est
  appelée la procédure X », « lis le code de », « wdtool », ou un chemin
  sous C:\ProjetsWINDEV. Charger AVANT de lire le moindre fichier WinDev, puis
  charger le skill wdtool.
---

# WinDev chez ACD

## Source de vérité : les sources de C:\ProjetsWINDEV\ALPHA, lues avec wdtool

Le code WinDev se lit **exclusivement** dans `C:\ProjetsWINDEV\ALPHA`, avec le
skill **`wdtool`** (charger `wdtool:wdtool` : il donne le chemin du binaire
`bin\wdtool.exe` et toutes les commandes).

**Ne jamais aller sur `N:\dev\cyril\Conversion_WINDEV_TXT`**, ni sur aucune autre
conversion texte, même si une note, une fiche ou un message collé y renvoie : la
signaler comme obsolète et passer par wdtool. C'est un partage réseau lent et en
retard sur le projet.

Racines présentes : `COMPOSANTS` (AUTRES, GI, GRC, OUTILS, SQL), `EXE`, `Noyau`,
`OUTILS`, `OutilsAzur`, `OutilsDiaCLient`, `SERVICES`, `ressources`.

On peut aller voir ailleurs en complément (ACDNoyau C#, schéma BDD…), jamais comme
base de lecture du code WinDev.

## Démarche

| Question | Commande wdtool |
|---|---|
| Où est définie / utilisée X ? | `search --raw -i "X" "<dossier du composant>"` |
| Que contient ce fichier ? | `code --list --raw <fichier>` |
| Code d'une procédure / d'un événement | `code --raw --procedure <Nom> <fichier>` (événement : `CHAMP#n`, donné par `--list` ou `search`) |
| Contrôles d'une fenêtre (types, libellés, onglets) | `windows <fichier.wdw>` |

- Chercher dans le dossier du composant (ex. `COMPOSANTS\GRC\Composant GED`), pas
  sur toute la racine `ALPHA` sauf besoin réel.
- **Ignorer les résultats sous `cache.gestion de sources\`** : copie de la gestion
  de sources, doublon du fichier réel.
- Les numéros de ligne sont **relatifs à la section** (procédure ou événement),
  pas au fichier. Les citer sous la forme `Fichier.wdw[section]:ligne`, comme la
  sortie de `search --raw`.
- Ne jamais extraire le code avec strings/grep sur les binaires, ni lire le
  dossier `.cpl` (`.wcw`, `.wbw`, `.wrw` : du compilé). Toujours passer par wdtool.
- Si wdtool ne lit pas un fichier (erreur, contrôles absents) : **s'arrêter et le
  dire**, avec le chemin exact et le message. Ne pas forcer, ne pas se rabattre
  sur `N:`.

## Trouver une fonction dans l'interface

Pour dire à l'utilisateur **où cliquer** (onglet du ruban, bouton, bandeau,
écran), lire d'abord la doc utilisateur de DiaClient :
`N:\dev\Outils\Skills_Claude\Projet_doc_dia\01 Utilisateur` (`Ruban\<Onglet>\`,
`Bandeau\`, `Guides\`). C'est de la documentation, pas une conversion de code :
la règle « jamais sur `N:` » ne s'applique pas ici.

Si la doc ne répond pas :
- l'action du ruban est un `CAS ID_…` de `EXE\DiaClient\design7\menu.wdw`
  (`prvclickAX`) ;
- son emplacement se lit dans les constantes de sécurité d'ACDNoyau
  (commentaire « Accès au menu <Onglet>-<Bouton> », par ex. dans
  `ACDDiaClientGestion.xml`).

Ne jamais proposer un chemin deviné : chercher dans ces sources, sinon dire
« je ne sais pas ».

## Modifier

On ne modifie pas les fichiers WinDev (sources de `C:\ProjetsWINDEV`).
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
| `wdtool:wdtool` | Lecture du code : recherche, procédures, événements, description des fenêtres |
| `windev-guide-modif` | Mise en forme du livrable d'une modif : guide HTML pas à pas, code complet surligné, copie en un clic |
| `deployer-dll-proxy-windev` | Tester côté WinDev une modif C# du Noyau / proxy (copie des DLL) |
