# Obligations légales d'un site freelance (France)

> Inventaire générique, valable pour tous les sites clients.
> Recherches du 2026-12-11 sur les sources officielles (service-public, CNIL, DGCCRF,
> Légifrance) et, à défaut, sur des cabinets d'avocats ; chaque ligne dit sa fiabilité.
>
> **Ceci n'est pas un avis juridique.** Les lignes marquées ⚖️ sont à faire valider par
> un juriste avant la mise en ligne du site concerné.

## Les 4 profils de site

| Profil | Exemple | Ce qui s'ajoute |
|---|---|---|
| **A. Vitrine** | présentation, pas de formulaire | socle : mentions légales, hébergeur, droits sur les médias |
| **B. Collecte** | formulaire de contact, inscription, candidature, avis | + RGPD complet (politique, registre, durées, consentement, sous-traitants) |
| **C. Vente en ligne** | paiement, réservation payante | + Code de la consommation (CGV, rétractation, médiateur, accessibilité, facturation) |
| **D. Association** | loi 1901 | mentions propres (RNA), règles fiscales si recettes lucratives |

Un site cumule les profils (Médine : B + C, et D si c'est une association).
Les cookies et la mesure d'audience se greffent sur n'importe quel profil.

---

## 1. Mentions légales (profil A et plus)

- **Quand** : tout site d'un professionnel, d'une entreprise ou d'une association, quelle
  que soit sa taille.
- **Quoi** : page accessible depuis toutes les pages (lien en pied de page) avec :
  - éditeur : nom ou dénomination, forme juridique, adresse du siège, téléphone, e-mail ;
  - numéro d'immatriculation : SIREN/SIRET (RCS ou RNE), ou **numéro RNA** pour une
    association ; capital social pour une société ; n° de TVA intracommunautaire si assujetti ;
  - **directeur de la publication** (personne physique, en général le dirigeant) ;
  - **hébergeur** : nom, adresse, téléphone ;
  - profession réglementée : ordre, titre, règles applicables (si concerné).
- **Risque** : délit, jusqu'à 1 an de prison et 75 000 € (personne physique), 375 000 €
  (personne morale). Poursuites rares, mais une condamnation à 6 000 € existe (2014).
- **Fiabilité** : sûr sur le principe et les montants. La loi SREN du 21 mai 2024 a
  renuméroté la LCEN (l'ancien art. 6 III n'existe plus) : citer « LCEN » sans numéro
  d'article dans les gabarits.
- Sources : [service-public F37351](https://entreprendre.service-public.gouv.fr/vosdroits/F37351),
  [Bercy](https://www.economie.gouv.fr/entreprises/site-internet-mentions-obligatoires),
  [CMS, condamnation](https://cms.law/fr/fra/legal-updates/le-defaut-de-mentions-legales-peut-conduire-a-la-condamnation-penale-de-l-rsquo-editeur-du-site).

**Hébergeur, piège fréquent** : c'est celui qui stocke le site (le VPS : OVH, Hetzner,
Scaleway…), pas le logiciel de déploiement (Dokploy, Coolify, Vercel n'est hébergeur que
s'il sert le site). Base de données et stockage de fichiers sont des sous-traitants RGPD,
à citer dans la politique de confidentialité, pas forcément dans les mentions légales.

## 2. Données personnelles, RGPD (profil B et plus)

### 2.1 Politique de confidentialité
- **Quand** : dès qu'on collecte une donnée (formulaire, e-mail, numéro WhatsApp, fichier,
  adresse IP en journal serveur).
- **Quoi** (art. 13 RGPD), par traitement : responsable et contact, finalité, **base
  légale** (contrat, consentement, intérêt légitime, obligation légale), destinataires et
  sous-traitants, transferts hors UE et leur garantie, **durée de conservation**, droits
  (accès, rectification, effacement, opposition, limitation, portabilité, retrait du
  consentement), droit de saisir la CNIL, caractère obligatoire ou non des champs.
- **Risque** : amende CNIL jusqu'à 20 M€ ou 4 % du CA ; en pratique, pour les petites
  structures, procédure simplifiée avec amendes de quelques milliers d'euros (ex. 3 000 €
  pour une société d'un salarié). Risque réputationnel et plainte d'un usager.
- **Fiabilité** : sûr.

### 2.2 Information sous chaque formulaire
- **Quoi** : une mention courte sous le formulaire (qui traite, pourquoi, lien vers la
  politique). **Pas de case à cocher** quand la base légale est le contrat ou l'intérêt
  légitime (inscription, candidature, contact) : une case « j'accepte » y est inutile,
  voire trompeuse. **Case non pré-cochée** seulement pour ce qui repose sur le
  consentement : lettre d'information, prospection, réutilisation d'un avis en
  témoignage public, données sensibles.
- **Fiabilité** : sûr sur le principe (CNIL) ; ⚖️ choix de la base légale par traitement.

### 2.3 Registre des traitements
- **Quand** : obligatoire dès que le traitement n'est pas occasionnel, donc en pratique
  pour toute structure qui collecte via son site, même sous 250 salariés.
- **Quoi** : document interne (tableur suffit), une fiche par traitement (art. 30). Non
  publié, à présenter à la CNIL sur demande. Modèle CNIL disponible.
- **Risque** : manquement relevé à chaque contrôle CNIL.
- Source : [CNIL, registre](https://www.cnil.fr/fr/RGPD-le-registre-des-activites-de-traitement).

### 2.4 Durées de conservation
- **Quoi** : une durée par traitement, appliquée réellement (suppression ou archivage).
  Repères CNIL : prospect sans suite 3 ans après le dernier contact ; client : durée de la
  relation puis archivage (pièces comptables 10 ans) ; candidat non retenu 2 ans maximum
  avec son accord ; journaux techniques 6 mois à 1 an.
- **Fiabilité** : repères sûrs ; ⚖️ durées retenues pour chaque client.

### 2.5 Sous-traitants et transferts hors UE
- **Quoi** : lister chaque prestataire qui touche aux données, vérifier qu'il offre un
  contrat de sous-traitance (DPA, art. 28) et, s'il est hors UE, la garantie du transfert.
- État au 2026-12-11 :
  - **États-Unis** (Google, Cloudflare, PayPal Inc., Vercel…) : le Data Privacy Framework
    reste valide (arrêt du Tribunal de l'UE du 3 septembre 2025, Latombe). Un pourvoi
    devant la Cour de justice reste possible. Vérifier que le prestataire est certifié DPF.
  - **PayPal** pour l'Europe : PayPal (Europe) S.à r.l., Luxembourg ; PayPal est en partie
    **responsable de traitement** pour ses propres obligations (lutte anti-fraude), pas
    seulement sous-traitant.
  - **Telegram** : données des usagers européens stockées aux Pays-Bas selon Telegram,
    mais transferts possibles vers des entités du groupe à Dubaï et aux îles Vierges
    britanniques sous clauses contractuelles types ; pas de décision d'adéquation pour les
    Émirats. Pas de contrat de sous-traitance proposé aux utilisateurs de l'API Bot (à
    vérifier). ⚖️ **Point faible** : éviter d'y faire passer des données personnelles,
    ou le dire clairement dans la politique.
  - **Neon, Cloudflare R2, Google Sheets** : choisir la région UE quand elle existe et
    le noter dans le registre.
- **Fiabilité** : DPF sûr ; Telegram ⚖️.
- Sources : [Tribunal UE, communiqué 106/25](https://curia.europa.eu/jcms/jcms/p1_5228816/fr),
  [Club des juristes](https://www.leclubdesjuristes.com/societe/numerique/le-tribunal-de-lunion-europeenne-valide-le-data-privacy-framework-12069/).

### 2.6 Fichiers déposés et données sensibles
- CV, diplômes, pièces d'identité : stockage privé (pas d'URL publique), accès restreint,
  durée courte. **Convictions religieuses** = donnée sensible (art. 9) : ne pas la
  collecter sauf nécessité, et alors consentement explicite ou exception (organisme à but
  religieux pour ses membres). ⚖️

### 2.7 Mineurs
- En France, un mineur consent seul à partir de **15 ans** pour les services en ligne
  fondés sur le consentement ; en dessous, consentement conjoint du parent (loi
  Informatique et Libertés, art. 45). Pour une inscription à des cours (contrat), c'est le
  parent qui contracte : formulaire rempli par le représentant légal, champ « inscrire mon
  enfant », données de l'enfant minimales. Politique de confidentialité rédigée aussi pour
  être comprise par un adolescent (recommandation CNIL).
- **Images d'enfants** (photos de cours, vidéos) : autorisation écrite des deux parents
  en principe. ⚖️
- Source : [CNIL, recommandation 4](https://www.cnil.fr/fr/recommandation-4-rechercher-le-consentement-dun-parent-pour-les-mineurs-de-moins-de-15-ans).

## 3. Cookies et traceurs (dès qu'il y en a)

- **Exemptés de consentement** : cookies strictement nécessaires (session d'admin, panier,
  choix de langue, mémorisation du refus), et mesure d'audience **configurée selon
  l'exemption CNIL** (Matomo bien réglé, données non réutilisées par le fournisseur,
  finalité limitée à la mesure, lien d'opposition dans la politique).
- **Soumis à consentement** : Google Analytics standard, pixels Meta/TikTok, vidéos YouTube
  intégrées (utiliser youtube-nocookie ou un clic pour charger), cartes Google Maps,
  chats tiers, polices Google Fonts chargées depuis Google (transfert d'IP : héberger les
  polices sur le site, ce que fait `next/font`).
- **Bandeau** quand il y a consentement : « Tout refuser » aussi visible et facile que
  « Tout accepter », rien déposé avant le choix, choix modifiable à tout moment (lien en
  pied de page), consentement conservé 6 mois, preuve conservée.
- **Sans traceur soumis à consentement : pas de bandeau.** C'est la meilleure option UX.
- **Risque** : sanctions CNIL régulières, y compris pour des PME.
- Note : selon un site tiers, la CNIL ne tient plus de liste publique des outils exemptés
  depuis le 1er janvier 2026 ; c'est à l'éditeur de prouver la conformité (outil
  d'auto-évaluation CNIL de juillet 2025). À vérifier.
- Source : [CNIL, mesure d'audience](https://www.cnil.fr/fr/cookies-solutions-pour-la-mesure-daudience).

## 4. Vente en ligne (profil C)

### 4.1 CGV
- **Quand** : toute vente à un consommateur, y compris par une association.
- **Quoi** : identité du vendeur, caractéristiques du service, prix TTC et frais, modalités
  de paiement et d'exécution, **droit de rétractation** (ou son exclusion motivée),
  conditions d'annulation et de remboursement, garanties, **médiateur**, droit applicable.
  Acceptation par case non pré-cochée au moment de payer, CGV téléchargeables.
- **Risque** : amende administrative (DGCCRF) jusqu'à 3 000 € / 15 000 € par manquement
  d'information précontractuelle ; clauses abusives réputées non écrites.
- Source : [service-public, e-commerce](https://entreprendre.service-public.gouv.fr/vosdroits/F23455).

### 4.2 Droit de rétractation : 14 jours, et nouveau bouton
- 14 jours à compter de la conclusion du contrat pour un service.
- **Depuis le 19 juin 2026** (ordonnance 2026-2 et décret 2026-3 du 5 janvier 2026,
  transposant la directive 2023/2673) : **fonction de rétractation en ligne** obligatoire,
  gratuite, dédiée, visible pendant tout le délai, libellée « renoncer au contrat ici » ou
  équivalent sans ambiguïté, suivie d'une confirmation et d'un accusé de réception sur
  support durable (e-mail).
- **Exceptions** (art. L221-28), à appliquer avec prudence :
  - service pleinement exécuté avant la fin du délai, commencé à la demande expresse du
    consommateur qui renonce à son droit (case dédiée, non pré-cochée) ;
  - **hébergement, transport, restauration, loisirs fournis à une date déterminée** : pas
    de rétractation. Pertinent pour un séjour ou une session à date fixe. ⚖️
- **Risque** : sans information, délai prolongé de 12 mois ; amende administrative.
- Sources : [Bercy, rétractation](https://www.economie.gouv.fr/particuliers/mes-droits-conso/bien-consommer/vente-distance-tout-savoir-sur-votre-droit-de-retractation),
  [Que Choisir](https://www.quechoisir.org/actualite-achats-en-ligne-les-sites-doivent-desormais-proposer-un-bouton-de-retractation-n177246/).
  ⚖️ texte exact de l'ordonnance non lu sur Légifrance.

### 4.3 Médiateur de la consommation
- **Quand** : tout professionnel qui vend à des consommateurs (associations comprises dès
  qu'elles vendent).
- **Quoi** : adhérer à un médiateur référencé par la CECMC (coût annuel ou par dossier),
  afficher son nom, son site et ses coordonnées dans les CGV et sur le site.
- **Lien vers la plateforme européenne RLL/ODR** : **à retirer**, la plateforme est fermée
  depuis le 20 juillet 2025 (règlement 2024/3228). Beaucoup de gabarits l'ont encore.
- **Risque** : 3 000 € (personne physique) / 15 000 € (personne morale) ; la DGCCRF a
  contrôlé près de 10 000 professionnels sur ce point en 2025.
- Sources : [service-public F33338](https://entreprendre.service-public.gouv.fr/vosdroits/F33338),
  [EUR-Lex 2024/3228](https://eur-lex.europa.eu/eli/reg/2024/3228/oj/fra).

### 4.4 Accessibilité (directive européenne, depuis le 28 juin 2025)
- **Quand** : services de **commerce électronique** vendus à des consommateurs. Un site
  vitrine sans tunnel d'achat n'est pas concerné par cette directive.
- **Exemption** : microentreprise de services (moins de 10 personnes **et** CA ou bilan
  ≤ 2 M€). L'exemption se déclare auprès de la DGCCRF (démarche en ligne). ⚖️ portée
  exacte de l'exemption discutée par les avocats.
- **Quoi sinon** : conformité aux exigences (en pratique RGAA / WCAG 2.1 AA) et
  information sur l'accessibilité du service dans les conditions générales.
- **Déclaration d'accessibilité RGAA** (loi de 2005, art. 47) : obligatoire pour le public
  et les entreprises de plus de 250 M€ de CA ; non obligatoire pour un client freelance
  typique, mais bonne pratique à publier.
- **Risque** : contravention de 5e classe, injonction DGCCRF ; signalements possibles sur
  SignalConso.
- Source : [DGCCRF, directive accessibilité](https://www.economie.gouv.fr/dgccrf/les-fiches-pratiques/professionnels-vos-produits-et-services-doivent-etre-conformes-la-directive-accessibilite).
- **Notre pratique** : viser WCAG AA dans tous les cas (contraste, clavier, libellés,
  textes alternatifs) ; c'est aussi la règle « UX avant tout » du starter.

### 4.5 Facturation
- Facture ou reçu remis au client (mentions : n°, date, identité, RNA/SIRET, détail,
  prix, TVA ou mention d'exonération, ex. « TVA non applicable, art. 293 B du CGI »).
- **Facturation électronique** : réception obligatoire pour les assujettis à la TVA
  depuis le 1er septembre 2026 ; **e-reporting des ventes aux particuliers** pour les
  PME, micro-entreprises et associations assujetties à partir du **1er septembre 2027**.
  Une association non assujettie à la TVA est hors champ. ⚖️ à valider avec le comptable.
- Source : [service-public A18953](https://entreprendre.service-public.gouv.fr/actualites/A18953).

### 4.6 Voyages et séjours
- Vendre un **séjour** (hébergement + autre service touristique, ou transport +
  hébergement) peut constituer un **forfait touristique** : immatriculation **Atout
  France**, garantie financière, assurance RC pro, contrat et information précontractuelle
  propres au Code du tourisme. Les dispenses pour associations sont étroites (fédération
  garante, activité occasionnelle pour ses membres…). ⚖️ **Point critique**, à faire
  valider avant de vendre en ligne un séjour à l'étranger.
- Source : Code du tourisme, art. L211-1 et L211-18 ([Légifrance](https://www.legifrance.gouv.fr/codes/id/LEGIARTI000006812802/2026-08-06)).

## 5. Propriété intellectuelle (tous profils)

- **Photos, vidéos, illustrations** : licence ou cession écrite pour chaque média (banque
  d'images : vérifier la licence ; photographe : contrat de cession). Images générées par
  IA : vérifier les conditions de l'outil.
- **Droit à l'image** : autorisation écrite des personnes reconnaissables (deux parents
  pour un mineur).
- **Polices** : licence web (Google Fonts = licence libre OFL, OK ; police payante :
  licence web nécessaire). Héberger localement (voir cookies).
- **Textes, logos** : appartiennent au client ; contrat freelance qui précise la cession
  des droits sur le code et la maquette au client.
- **Crédits** : mention des auteurs dans les mentions légales quand la licence l'exige.
- **Risque** : contrefaçon, réclamations de banques d'images (montants de plusieurs
  centaines d'euros par image).

## 6. Association (profil D)

- Mentions légales : **numéro RNA** (W…) et SIRET si l'association en a un ; président
  comme directeur de la publication en général.
- Vente de prestations : mêmes obligations consommateur qu'une entreprise (CGV,
  médiateur, rétractation, facturation).
- Recettes lucratives : impôts commerciaux possibles au-delà de seuils ; immatriculation
  Sirene nécessaire dans certains cas. ⚖️ comptable.
- Dons : reçu fiscal seulement si l'association est d'intérêt général ou cultuelle
  reconnue ; jamais promettre une réduction d'impôt sans vérification.

## 7. Autres points selon le cas

- **Avis et témoignages publiés** : informer sur leur modération et leur vérification
  (Code de la consommation, art. L111-7-2) dès qu'on affiche des avis de clients.
- **Prospection** (WhatsApp, SMS, e-mail) : consentement préalable pour un particulier,
  sauf client existant pour des services analogues ; lien de désinscription.
- **Abonnements** : résiliation en ligne « en 3 clics » obligatoire depuis juin 2023.
- **Prix barrés, promotions** : règles d'annonce de réduction (prix de référence).
- **Signalement de contenus** : si le site héberge des contenus d'utilisateurs publics
  (forum, commentaires), dispositif de signalement (DSA).

## Synthèse par profil

| Obligation | A Vitrine | B Collecte | C Vente | D Asso |
|---|---|---|---|---|
| Mentions légales | ✅ | ✅ | ✅ | ✅ + RNA |
| Politique de confidentialité | si journaux/traceurs | ✅ | ✅ | ✅ |
| Mention sous formulaire | | ✅ | ✅ | |
| Registre des traitements | | ✅ | ✅ | ✅ |
| Durées de conservation appliquées | | ✅ | ✅ | |
| Sous-traitants / hors UE | hébergeur | ✅ | ✅ + paiement | |
| Bandeau cookies | si traceurs | si traceurs | si traceurs | |
| CGV | | | ✅ | si vente |
| Bouton de rétractation | | | ✅ (sauf exception) | |
| Médiateur | | | ✅ | si vente |
| Accessibilité EAA | conseillé | conseillé | ✅ sauf micro | |
| Facturation / e-reporting | | | ✅ | si assujettie |
| Séjours (Atout France) | | | si séjour | |
| Droits médias et polices | ✅ | ✅ | ✅ | ✅ |
| Mineurs | | si enfants | si enfants | |
