# Intégration Next.js + Payload

Patron pour le starter (Next.js App Router, Payload 3, Lexical, i18n par URL `/fr`,
`/en`). Adapter aux conventions du projet : lire son CLAUDE.md, ses docs `CONTENU.md` et
`ROUTING.md`, et la doc Next de `node_modules/next/dist/docs/` avant d'écrire une route
(les APIs changent d'une version à l'autre).

## 1. Où vit le contenu

Le texte des pages légales est **éditorial** : le client doit pouvoir le corriger (adresse,
médiateur, durées) sans développeur. Il va donc dans Payload, jamais en dur ni en JSON.

**Collection `pages-legales`** (groupe admin « Informations légales ») :

| Champ | Type | Note |
|---|---|---|
| `page` | select, unique, requis | `mentions-legales`, `confidentialite`, `cgv`, `accessibilite` (et `cgu` si besoin) ; fixe l'URL, non modifiable par le client |
| `titre` | text, localized | |
| `contenu` | richText (Lexical), localized | rempli depuis les gabarits du skill |
| `miseAJour` | date | affichée en tête : « Dernière mise à jour : … » |

Une collection plutôt que 4 globals : un seul schéma, une seule migration, un seul
composant d'affichage. Accès : lecture publique, écriture admin (reprendre le
`globalAccess` / `collectionAccess` du projet) ; hook de revalidation comme les autres
contenus.

Contenu initial : écrire les gabarits remplis dans la base de dev, puis en prod par l'API
REST (voir la doc du projet sur l'écriture en prod) ; laisser les `[À FOURNIR : …]`
visibles plutôt qu'inventer.

**Ne pas oublier** (règle du starter) : `npm run migrate:create -- pages_legales` puis
`npx payload generate:types`, fichiers générés committés avec le reste.

## 2. Routes

Une route statique par page, toutes branchées sur le même composant serveur :

```
app/[lang]/(app)/mentions-legales/page.tsx
app/[lang]/(app)/confidentialite/page.tsx
app/[lang]/(app)/cgv/page.tsx
app/[lang]/(app)/accessibilite/page.tsx
```

Chaque `page.tsx` appelle un utilitaire `getPageLegale(page, lang)` (requête Payload
`find` avec `where: { page: { equals } }`, `locale: lang`) et rend `<PageLegale />`.
Contenu rendu avec `RichText` de `@payloadcms/richtext-lexical/react`, dans une
colonne de lecture étroite et une typographie lisible ; sommaire d'ancres si la page
dépasse un écran. Page absente en base : `notFound()`.

URLs en français même en anglais si le projet ne traduit pas les slugs ; sinon suivre
`ROUTING.md`. Métadonnées : `robots: { index: true }` (ces pages doivent être trouvables).

## 3. Pied de page

Une ligne ou colonne « Informations légales » sur **toutes** les pages, y compris les
pages de formulaire et de paiement :

- Mentions légales · Confidentialité · CGV (si vente) · Accessibilité
- « Gérer les cookies » seulement s'il existe un bandeau (rouvre le choix)
- « Renoncer au contrat ici » si vente (voir §5), ou dans l'espace client

Libellés des liens dans les dictionnaires (`dict.footer.legal.*`), pas en dur.

## 4. Sous chaque formulaire

Un petit texte juste au-dessus du bouton d'envoi, lisible (pas de gris trop pâle :
contraste AA), avec un lien vers `/confidentialite#ancre-du-traitement`. Gabarits dans
`gabarits/mentions-formulaires.md`.

- Le texte est éditorial (responsable, finalité, durée) : champ textarea `mentionDonnees`
  dans le global ou la collection qui porte déjà le contenu de la page du formulaire,
  avec une valeur par défaut issue du gabarit.
- **Case à cocher seulement pour ce qui repose sur le consentement** (newsletter,
  publication d'un avis, prospection, donnée sensible) : non pré-cochée, une case par
  finalité, refus sans conséquence sur l'envoi du formulaire principal. Enregistrer la
  valeur et la date avec la réponse (preuve).
- Paiement : case « J'ai lu et j'accepte les CGV » (lien) obligatoire avant de payer, et
  si la prestation démarre pendant le délai de rétractation, case séparée de demande
  d'exécution immédiate et de renonciation, avec son texte exact dans le gabarit CGV.
- Mineurs : formulaire libellé pour le parent (« Vos coordonnées », « Votre enfant »).

## 5. Bouton de rétractation (vente, depuis le 19 juin 2026)

Quand la rétractation s'applique :

- page `/[lang]/retractation` liée depuis le pied de page et l'e-mail de confirmation,
  libellé du lien sans ambiguïté (« Renoncer au contrat ici ») ;
- formulaire minimal : nom, e-mail ou n° de commande, confirmation explicite
  (« Confirmer ma rétractation ») ;
- enregistrement dans une collection `demandes-retractation` (date, commande, e-mail) et
  **accusé de réception par e-mail** immédiat ;
- remboursement sous 14 jours, par le même moyen de paiement.

Si une exception s'applique (prestation à date fixe, exécution immédiate acceptée), ne pas
afficher de bouton trompeur mais écrire l'exception dans les CGV et sur la page de
paiement. ⚖️

## 6. Cookies et traceurs

Ordre de préférence :

1. **Aucun traceur soumis à consentement** : polices via `next/font` (servies par le
   site), vidéos YouTube en `youtube-nocookie.com` chargées au clic, pas de carte Google
   intégrée (lien vers la carte à la place), pas de pixel. → pas de bandeau ; une section
   « Cookies » dans la politique suffit.
2. **Mesure d'audience exemptée** (Matomo auto-hébergé ou cloud, configuré selon le
   guide CNIL : cookies first-party, IP anonymisée, pas de croisement, durée de vie
   limitée) + lien d'opposition dans la politique. → pas de bandeau.
3. **Traceurs soumis à consentement** : bandeau maison ou outil de gestion du
   consentement ; « Tout refuser » au même niveau que « Tout accepter », aucun script
   chargé avant le choix, choix gardé 6 mois, lien « Gérer les cookies » permanent.

Vérifier avec l'onglet Réseau du navigateur qu'aucune requête vers un tiers ne part
avant le choix (Google Fonts, YouTube, analytics…).

## 7. Admin et données

- Fichiers déposés (CV, pièces) : collection d'upload à accès admin seulement, URL non
  publique, suppression au terme de la durée de conservation (tâche planifiée ou
  procédure manuelle documentée).
- Collections qui stockent des réponses : noter leur durée de conservation dans la
  description admin du champ ou de la collection, pour que le client la voie.
- Journaux d'erreurs : ne pas y copier le contenu complet des formulaires.

## 8. Vérification avant livraison

- Les 4 liens du pied de page répondent en 200 sur chaque langue.
- Aucun `[À FOURNIR` ne reste en prod (recherche dans la base ou sur les pages).
- Chaque formulaire a sa mention ; chaque case de consentement est non cochée par défaut.
- Aucun appel réseau tiers avant consentement (si bandeau).
- Paiement : CGV acceptées avant le bouton de paiement, e-mail de confirmation avec les
  CGV (support durable) et le lien de rétractation.
