---
name: deployer-dll-proxy-windev
description: >
  Procédure pour passer une modification C# d'ACDNoyau ou d'ACDProxyWdl côté WinDev
  (DiaClient), en Alpha comme en Prod : compiler la solution proxy, puis copier les DLL
  vers le dossier ressources\DllDotNet du projet WinDev (génération du composant) et vers
  C:\AWCLIENT\<env>\DiaClientSQL (test en local). Déclenche ce skill dès que l'utilisateur
  parle de passage en prod ou en alpha de la proxy, de tester côté WinDev une modif du
  Noyau ou du proxy, ou demande quelles DLL copier, où les prendre, où les coller :
  « passage en prod », « passer en prod la proxy », « passage en alpha », « je passe la
  proxy en prod », « générer le composant », « je veux tester sur WinDev », « tester dans
  DiaClient », « tester en local », « déployer les DLL », « copier les DLL », « mettre à
  jour les DLL », « remplacer les DLL », « où je mets la DLL », « DllDotNet », « AWCLIENT »,
  « ma modif n'est pas prise en compte dans WinDev ». Déclenche aussi quand un correctif C#
  du Noyau ou du proxy vient d'être fait et que la prochaine étape est le test WinDev ou
  la génération du composant.
---

# Déployer les DLL du proxy vers WinDev (Alpha ou Prod)

WinDev n'appelle jamais ACDNoyau directement : il passe par ProxyWdl, qui embarque
les DLL du Noyau (références de projet). Pour qu'une modif C# soit prise en compte,
on recompile le proxy puis on remplace les DLL à deux endroits :

1. le dossier `ressources\DllDotNet` du projet WinDev, pour **générer le composant** ;
2. `C:\AWCLIENT\<env>\DiaClientSQL`, pour **tester en local**.

## Chemins (vérifiés sur le poste le 2026-10-28)

`<Env>` = `Alpha` ou `Prod` côté Visual Studio, `<ENV>` = `ALPHA` ou `PROD` côté WinDev,
`<env>` = `alpha` ou `prod` côté AWCLIENT.

| Rôle | Chemin |
|---|---|
| Solution à compiler (Debug) | `C:\Projets Visual Studio\VisualStudio\<Env>\Sources\ACDProxyWdl\ACDProxyWdl.sln` |
| Source des DLL | `C:\Projets Visual Studio\VisualStudio\<Env>\Sources\ACDProxyWdl\ProxyWdl\bin\Debug` |
| Destination 1 : composant WinDev | `C:\ProjetsWINDEV\<ENV>\ressources\DllDotNet` |
| Destination 2 : test local | `C:\AWCLIENT\<env>\DiaClientSQL` |

Il existe aussi `PROD_CLIENT` (WinDev) et `prod_client` (AWCLIENT) : ne les utiliser
que si l'utilisateur le demande. Si l'environnement n'est pas clair, demander.

## Les DLL à copier

La liste de référence = **les DLL présentes dans `DllDotNet`** de l'environnement visé.
Au 2026-10-28, en Prod, ce sont ces 8 DLL :

`ProxyWdl.dll`, `ACDDiaClientGestion.dll`, `ACDDiaClientMetier.dll`,
`ACDBaseSystemeGestion.dll`, `ACDPdfTools.dll`, `ACDSECU.dll`, `ACDSQL.dll`,
`AlgoMotCreux.dll`

Elles sont **toutes** copiées, même si la modif n'en touche qu'une, pour que le jeu
reste cohérent (sinon ça bugue).

## Règles

1. Compiler `ACDProxyWdl.sln` en Debug. Inutile de compiler `ACDNoyau.sln` avant :
   les projets du Noyau référencés sont recompilés avec le proxy.
2. Vérifier que la date des DLL de `bin\Debug` est postérieure aux modifs `.cs`.
   Sinon la compilation n'a pas pris la modif : recompiler.
3. Recalculer la liste depuis `DllDotNet` (elle peut évoluer), puis copier ces DLL
   vers **les deux** destinations.
4. **Dans `DllDotNet`, ne rien ajouter ni supprimer** : un fichier de `DllDotNet` absent
   de `bin\Debug` est laissé tel quel (ex. `ACDErrorViewerLibrary.dll`, dossier `ACDOCRRest`).
5. **Dans `AWCLIENT`, copier uniquement la liste issue de `DllDotNet`.** Ce dossier
   contient environ 80 autres DLL tierces (Microsoft.Graph, Newtonsoft.Json…) qui existent
   aussi dans `bin\Debug` : ne pas les écraser.
6. Montrer à l'utilisateur la liste des fichiers remplacés, avec leurs dates, par destination.

## Commande (PowerShell)

```powershell
$envVS = "Prod"; $envWD = "PROD"; $envAW = "prod"   # ou Alpha / ALPHA / alpha
$src = "C:\Projets Visual Studio\VisualStudio\$envVS\Sources\ACDProxyWdl\ProxyWdl\bin\Debug"
$dll = "C:\ProjetsWINDEV\$envWD\ressources\DllDotNet"
$aw  = "C:\AWCLIENT\$envAW\DiaClientSQL"

# Liste de référence : DLL de DllDotNet qui existent dans bin\Debug
$liste = Get-ChildItem $dll -File -Filter *.dll |
         Where-Object { Test-Path (Join-Path $src $_.Name) } |
         Select-Object -ExpandProperty Name

foreach ($dst in $dll, $aw) {
    "== $dst"
    foreach ($n in $liste) {
        try {
            Copy-Item (Join-Path $src $n) (Join-Path $dst $n) -Force -ErrorAction Stop
            "remplacé  {0,-28} {1:yyyy-MM-dd HH:mm}" -f $n, (Get-Item (Join-Path $dst $n)).LastWriteTime
        } catch { "ECHEC     $n : $($_.Exception.Message)" }
    }
}
```

Si une copie échoue parce que le fichier est utilisé, fermer WinDev et l'application
testée (DiaClient), puis relancer.

## Après la copie

- Relancer le projet WinDev pour qu'il recharge les DLL, puis générer le composant.
- Relancer DiaClient en local (depuis `AWCLIENT`) pour tester.
