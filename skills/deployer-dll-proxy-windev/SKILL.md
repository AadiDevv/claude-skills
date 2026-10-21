---
name: deployer-dll-proxy-windev
description: >
  Procédure pour tester dans WinDev (DiaClient) une modification C# faite dans
  ACDNoyau ou ACDProxyWdl : compiler la solution proxy puis remplacer les DLL
  du dossier commun C:\ProjetsWINDEV\ALPHA\ressources\DllDotNet. Déclenche ce
  skill dès que l'utilisateur veut tester côté WinDev une modif du Noyau ou du
  proxy, ou demande quelles DLL copier, où les prendre, où les coller :
  « je veux tester sur WinDev », « tester dans DiaClient », « déployer les DLL »,
  « copier les DLL », « mettre à jour les DLL », « remplacer les DLL »,
  « où je mets la DLL », « DllDotNet », « ma modif n'est pas prise en compte
  dans WinDev ». Déclenche aussi quand un correctif C# du Noyau vient d'être
  fait et que la prochaine étape est le test WinDev.
---

# Déployer les DLL du proxy pour tester dans WinDev

WinDev n'appelle jamais ACDNoyau directement : il passe par ProxyWdl, qui embarque
les DLL du Noyau (références de projet). Pour tester une modif C#, on recompile le
proxy et on remplace les DLL du dossier commun lu par les projets WinDev.

## Chemins

- Solution à compiler : `C:\Projets Visual Studio\VisualStudio\Alpha\Sources\ACDProxyWdl\ACDProxyWdl.sln` (Debug)
- Source des DLL : `C:\Projets Visual Studio\VisualStudio\Alpha\Sources\ACDProxyWdl\ProxyWdl\bin\Debug`
- Destination : `C:\ProjetsWINDEV\ALPHA\ressources\DllDotNet`

## Règles

1. Compiler `ACDProxyWdl.sln` en Debug. Inutile de compiler `ACDNoyau.sln` avant :
   les projets du Noyau référencés sont recompilés avec le proxy.
2. Remplacer **toutes** les DLL déjà présentes dans `DllDotNet` par celles de même
   nom dans `bin\Debug`, même si la modif ne les touche pas : le jeu doit rester cohérent.
3. **Ne rien ajouter** : un fichier de `bin\Debug` absent de `DllDotNet` n'y est pas copié.
4. **Ne rien supprimer** : un fichier de `DllDotNet` absent de `bin\Debug` est laissé
   tel quel et signalé (ex. `ACDErrorViewerLibrary.dll`).
5. Montrer à l'utilisateur la liste des fichiers remplacés et ignorés, avec leurs dates.

## Commande (PowerShell)

```powershell
$src = "C:\Projets Visual Studio\VisualStudio\Alpha\Sources\ACDProxyWdl\ProxyWdl\bin\Debug"
$dst = "C:\ProjetsWINDEV\ALPHA\ressources\DllDotNet"
foreach ($f in Get-ChildItem $dst -File) {
    $s = Join-Path $src $f.Name
    if (Test-Path $s) {
        Copy-Item $s $f.FullName -Force
        "remplacé  {0}  ({1:yyyy-MM-dd HH:mm})" -f $f.Name, (Get-Item $s).LastWriteTime
    } else {
        "ignoré    {0}  (absent de bin\Debug)" -f $f.Name
    }
}
```

Si une copie échoue parce que le fichier est utilisé, fermer WinDev et l'application
testée, puis relancer.

## Vérifier avant de tester

- La date de la DLL modifiée dans `bin\Debug` doit être postérieure à la modif du `.cs`.
  Sinon, la compilation n'a pas pris la modif : recompiler.
- Relancer le projet WinDev après la copie, pour qu'il recharge les DLL.
