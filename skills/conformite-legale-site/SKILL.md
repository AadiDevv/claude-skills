---
name: conformite-legale-site
description: >
  Conformité légale d'un site web en France (freelance, client entreprise ou association) :
  mentions légales, politique de confidentialité, RGPD (registre, durées, sous-traitants
  hors UE, mineurs), cookies et mesure d'audience, CGV, droit et bouton de rétractation,
  médiateur de la consommation, accessibilité, droits sur images et polices, règles des
  associations et des séjours. Donne la checklist par type de site, les questions à poser
  au client, des gabarits de pages et l'intégration Next.js + Payload (pages modifiables
  dans le CMS, liens du pied de page, mention ou case sous les formulaires). Déclenche ce
  skill dès qu'on CRÉE un site ou démarre un projet client, dès qu'on AJOUTE un formulaire
  (contact, inscription, candidature, dépôt de fichier, avis, newsletter), un PAIEMENT ou
  une réservation payante (PayPal, Stripe…), un outil de MESURE D'AUDIENCE ou un service
  tiers qui dépose des traceurs (Google Analytics, Matomo, pixel, vidéo YouTube, carte),
  ou un envoi de données vers un service externe (Telegram, Google Sheets, e-mail). Et sur
  « mentions légales », « RGPD », « CGV », « cookies », « bandeau », « politique de
  confidentialité », « c'est légal ? », « on a le droit ? », « mise en ligne », « avant de
  lancer le site ». Se cumule avec design et dev-o-top.
---

# Conformité légale d'un site

Un site livré sans ses obligations légales expose le client (amendes, litiges) et le
freelance (devoir de conseil). Ce skill fait le point **au moment où l'obligation
naît** : création du site, nouveau formulaire, paiement, outil d'audience. Le but n'est
pas de remplacer un juriste, c'est d'arriver chez lui (ou de livrer) avec un dossier
complet et des pages déjà en place.

## Posture

- Raisonner comme un avocat en droit du numérique, mais **dire ce qui est sûr et ce qui
  ne l'est pas**. Les lignes marquées ⚖️ dans `references/obligations.md` sont à faire
  valider par un juriste ; le dire au client, ne jamais les présenter comme acquises.
- Le droit bouge (bouton de rétractation depuis le 19 juin 2026, plateforme RLL fermée en
  juillet 2025, e-reporting en 2027…). L'inventaire est daté : **au-delà de 6 mois après
  sa date, revérifier** sur service-public.fr, cnil.fr, economie.gouv.fr, legifrance
  avant d'affirmer, et mettre l'inventaire à jour.
- **Ne jamais inventer une donnée légale** (SIRET, RNA, adresse, médiateur, hébergeur,
  durée de conservation). Laisser un `[À FOURNIR : …]` visible et le lister dans les
  décisions du client. Une mention légale fausse vaut une mention absente.
- Le meilleur dispositif est celui qu'on n'a pas besoin d'afficher : pas de traceur
  soumis à consentement = pas de bandeau ; pas de donnée inutile = rien à protéger.
  Proposer d'abord ces options, c'est aussi la règle « UX avant tout ».

## Déroulé

### 1. Qualifier le site (profils cumulables)

| Profil | Signal |
|---|---|
| A. Vitrine | aucune saisie, aucun paiement |
| B. Collecte | un formulaire, un dépôt de fichier, un avis, un envoi vers un service tiers |
| C. Vente | un paiement, une réservation payante, un abonnement |
| D. Association | le client est une association loi 1901 |
| + Traceurs | outil d'audience, pixel, vidéo ou carte intégrée, chat tiers |
| + Mineurs | public d'enfants ou d'adolescents |
| + Séjour | hébergement ou transport vendu avec la prestation |

Lire le code pour le vérifier plutôt que de se fier à la description : chercher les
formulaires, routes d'API, appels à des services externes (`fetch` vers Telegram, Google,
PayPal…), scripts tiers, `iframe`, polices chargées depuis un CDN.

### 2. Dresser la checklist

Lire `references/obligations.md` (tableau « Synthèse par profil » en fin de fichier,
détail et sources au-dessus). Produire la liste de ce qui s'applique, avec pour chaque
ligne : présent / absent / à vérifier, et ⚖️ si un juriste doit valider.

### 3. Recueillir les informations du client

Lire `references/questionnaire-client.md` et ne poser **que** les questions des profils
concernés. Questions courtes, en termes simples (le client n'est pas juriste), une à la
fois si on discute en direct, ou en liste à transmettre au client.

### 4. Rédiger les pages

Partir des gabarits de `gabarits/` : `mentions-legales.md`, `politique-confidentialite.md`
(cookies inclus), `cgv.md`, `accessibilite.md`, `mentions-formulaires.md`. Supprimer les
blocs qui ne s'appliquent pas plutôt que de les laisser vides. Ton clair et direct, dans
la langue du site ; un visiteur doit comprendre ce qu'on fait de ses données.

### 5. Intégrer dans le projet

Pour un projet Next.js + Payload, lire `references/integration-next-payload.md` : pages
au contenu modifiable dans le CMS, liens du pied de page, mention ou case sous chaque
formulaire, bouton de rétractation, bandeau si et seulement si nécessaire. Toujours sur
une branche, sans commit sans ordre, et en suivant les règles du projet (CLAUDE.md :
migrations, dictionnaires, tokens).

### 6. Rendre compte

Le dossier du client (état, registre des traitements, informations à fournir, points à
valider, journal) vit dans Notion, base de connaissances, sous la page du projet : page
« Conformité légale — <client> » avec une base inline « Registre des traitements » (une
ligne par formulaire). Modèle : le dossier Médine Institut (Projets › Medine institut).
Lire les instructions Notion de l'utilisateur avant d'y écrire. Le repo du projet ne
garde qu'un lien.

Compte rendu court : ce qui est en place, ce qui manque, puis numérotés à la fin :
informations à fournir par le client, points ⚖️ à faire valider par un juriste, actions
hors code (adhérer à un médiateur, tenir le registre, signer un DPA, déclarer une
exemption d'accessibilité…).

## Cas de déclenchement en cours de projet

| Événement | Vérifier au minimum |
|---|---|
| Nouveau site | profils A à D, mentions légales, pied de page, hébergeur réel |
| Nouveau formulaire | finalité, base légale, mention sous le formulaire, champs nécessaires seulement, durée, destinataires, mise à jour de la politique et du registre |
| Dépôt de fichiers | stockage privé, accès restreint, durée courte, données sensibles |
| Envoi vers un service tiers | pays, garantie de transfert (DPF, clauses types), contrat de sous-traitance, ajout dans la politique |
| Paiement | CGV, case d'acceptation, rétractation (ou exception justifiée) et son bouton, médiateur, facture, accessibilité EAA, rôle du prestataire de paiement |
| Mesure d'audience / script tiers | exemption CNIL possible ? sinon bandeau conforme ; polices et vidéos sans fuite vers des tiers |
| Public mineur | qui remplit le formulaire (parent), données minimales, images d'enfants |
