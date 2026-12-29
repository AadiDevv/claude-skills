---
name: recuperer-tfs
description: >
  Récupérer les dernières sources C# ACD (branches Alpha et Prod) depuis TFS / Azure DevOps
  en ligne de commande, sans passer par Visual Studio qui est trop lent. Donne les commandes
  TF.exe prêtes à lancer : récupération, simulation, modifications en attente, et les erreurs
  connues. Déclenche ce skill dès que l'utilisateur veut mettre à jour son code C# local :
  « récupère Alpha », « récupère Prod », « récupérer les branches », « get-latest »,
  « get latest », « obtenir la dernière version », « mets à jour mes sources », « tf get »,
  « TF.exe », « Visual Studio prend 100 ans à récupérer », ou quand il faut vérifier que la
  copie locale est à jour avant de modifier du C#, ou sur une erreur TF30063 ou TF400030.
  NE PAS déclencher pour WinDev (géré par le GDS, pas par TFS) ni pour rédiger un
  commentaire d'archivage (skill conventions-acd).
---

# Récupérer Alpha et Prod depuis TFS

Toujours donner le chemin complet : `tf` seul n'est pas reconnu dans un PowerShell normal.

## Avant de lancer

- **Fermer Visual Studio** : ouvert, il peut verrouiller l'espace de travail (`TF400030`).
  C'est l'utilisateur qui le ferme, jamais Claude.
- PowerShell normal, **pas administrateur**.
- **Alpha puis Prod, jamais en même temps** : les deux partagent le même espace de travail.

## Récupérer

Alpha :

```powershell
& "C:\Program Files\Microsoft Visual Studio\18\Professional\Common7\IDE\CommonExtensions\Microsoft\TeamFoundation\Team Explorer\TF.exe" get "C:\Users\aasaty\Source\Workspaces\VisualStudio\Alpha" /recursive
```

Prod :

```powershell
& "C:\Program Files\Microsoft Visual Studio\18\Professional\Common7\IDE\CommonExtensions\Microsoft\TeamFoundation\Team Explorer\TF.exe" get "C:\Users\aasaty\Source\Workspaces\VisualStudio\Prod" /recursive
```

Ne jamais ajouter `/force` ni `/overwrite` sans accord explicite : ils peuvent écraser
des modifications locales.

## Vérifier sans rien télécharger

Ajouter `/preview` à la fin de la commande : elle liste ce qui serait récupéré. Le chemin
peut aussi être celui d'un seul fichier ou dossier, c'est plus rapide avant une petite modif.

Modifications en attente :

```powershell
& "C:\Program Files\Microsoft Visual Studio\18\Professional\Common7\IDE\CommonExtensions\Microsoft\TeamFoundation\Team Explorer\TF.exe" status "C:\Users\aasaty\Source\Workspaces\VisualStudio\Alpha" /recursive
```

`status` ne prouve pas que la connexion au serveur passe : il peut répondre alors que `get`
est refusé. Pour tester la connexion, utiliser `get ... /preview` sur un fichier.

## Erreurs connues

| Erreur | Sens | Quoi faire |
|---|---|---|
| `TF30063` : pas autorisé à accéder à dev.azure.com/acd-groupe | La commande n'est pas connectée | L'utilisateur la lance lui-même dans son PowerShell, sans `/noprompt`, et se connecte avec son compte ACD |
| `TF400030` : magasin de données local utilisé | Espace de travail verrouillé | Fermer Visual Studio, attendre, relancer |
| `tf` n'est pas reconnu | Chemin court | Utiliser le chemin complet |
| « Impossible de créer un fichier déjà existant » sur 2 fichiers XSD `CDAR` (Prod) | Déjà sur le disque, inconnus de TFS (vu en décembre 2026) | Le reste est à jour s'il n'y a que ceux-là. Ne rien supprimer sans accord |

## Règles pour Claude

- Une récupération modifie les fichiers locaux : la lancer seulement si l'utilisateur le demande.
- Si l'utilisateur demande de la lancer : d'abord `get ... /preview /noprompt` sur un seul
  fichier, avec un délai maximum. En cas de `TF30063`, ne pas insister : donner les commandes
  ci-dessus. Le 29/12/2026, la commande était refusée quand Claude la lançait, alors que
  l'utilisateur a pu la lancer de son côté.
- Si le test passe : lancer en arrière-plan avec un journal, Alpha puis Prod, et annoncer les
  conflits et les erreurs tels quels.
- Si `TF.exe` n'est plus à ce chemin (mise à jour de Visual Studio), le chercher sous
  `C:\Program Files\Microsoft Visual Studio\*\*\Common7\IDE\CommonExtensions\Microsoft\TeamFoundation\Team Explorer\`,
  puis mettre à jour ce skill.
