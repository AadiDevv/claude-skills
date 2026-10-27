---
name: conventions-acd
description: >
  Conventions de travail de l'entreprise ACD (iSuite, ACDNoyau, DiaClient,
  WinDev, TFS), à alimenter au fil du temps. Contient notamment le format des
  commentaires d'archivage TFS. Déclenche ce skill dès qu'il faut rédiger,
  proposer ou vérifier un commentaire d'archivage, de check-in ou de commit sur
  un projet ACD : « archiver », « archivage », « commentaire d'archivage »,
  « check-in », « ensemble de modifications », « message de commit », « je
  commite », « TFS », ou quand un correctif vient d'être fait et qu'il reste à
  l'archiver. Déclenche aussi quand l'utilisateur demande « c'est quoi la
  convention ACD pour X » ou veut ajouter une nouvelle convention d'entreprise.
---

# Conventions ACD

Conventions observées dans l'entreprise. Chaque section indique sa source.
Pour en ajouter une : nouvelle section `##`, avec la règle, 2-3 exemples réels
et la source.

## Commentaire d'archivage TFS

Source : historique TFS d'iSuite (captures fournies par l'utilisateur, octobre 2026).

### Format

```
[N°fiche] Projet[ / Module] - Description
```

- `[N°fiche]` : numéro de la fiche du sprint, entre crochets. `[0]` s'il n'y a pas de fiche.
- `Projet` : la solution ou la couche touchée, telle qu'on la nomme dans l'équipe
  (voir la liste ci-dessous).
- ` / Module` : optionnel, pour préciser la zone (écran, domaine, classe métier).
  Plusieurs projets touchés : les séparer par ` / `.
- ` - ` puis une description courte en français, sans point final, qui dit ce qui
  change (pas comment).
- Plusieurs archivages pour une même fiche : même préfixe, avec « suite » ou « 2 »
  en fin de description.

### Noms de projet rencontrés

`ACDNoyau`, `ACDiSuiteExpertWeb`, `ACDiSuiteExpertWebApiCore`, `ACDiSuiteExpert`,
`iSuiteExpertWeb`, `DiaClientMetier`, `ACDDiaClientCom`, `ACDMetierCreationFactureX`,
`ACDPaie`, `ACDDSN`, `ACD.EspaceClient.WebApi`, `AcdMcpServer`, `ACDAssistant`.
Pour un nouveau projet, reprendre le nom de la solution ou du `.csproj`.

### Exemples réels

```
[1983958] ACDNoyau / GestionAcces - Correction actualisation des jetons compta suite au changement de theme de Ts Facture
[1983617] ACDiSuiteExpertWebApiCore / APICompta - ajout date de révision dans endpoint get dossier
[1984074] ACDiSuiteExpertWeb / ACDNoyau - Ajout l'onglet Logs de la fenêtre paramètre
[1976199] DiaClientMetier - Fix sur colonne TIER.TIER_BAP_BAE_AUTOMATIQUE absente - suite
[0] ACDAssistant - Ajout référence projet iSuite pour pipeline Git
```

### Règles pour Claude

- Ne jamais inventer le numéro de fiche : le demander s'il n'est pas connu.
- Proposer le commentaire, ne pas archiver soi-même.
