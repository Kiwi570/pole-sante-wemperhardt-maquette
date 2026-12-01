# Rapport d’audit

Projet : `pole-sante-wemperhardt-maquette` · 01/12/2026 17:45:14 · 16 min · 5 page(s) · audit standard

## Résumé

- Statut : **33 échec(s)**
- Passe : `20261201-162915-standard` · version ?v=1
- Échecs : **33**
- À regarder : **18**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (55), balayage (4), films d’ouverture (8), films de transition (8), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (5), liens et boutons (5), liens profonds (16), liens vers la page en cours (4), changements de hauteur (4), tient dans l’écran (5), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (9), souris immobile (4), vitesse (4), captures (1)

## Grille wouahou

| Point | État | Détail |
|---|---|---|
| 1. L’effet signature se manipule | ✗ absent | aucun data-grille="manipuler" sur l’accueil |
| 2. L’intro devient la page | ✓ présent | objet d’ouverture sur 4 page(s), versObjet dans l’intro |
| 3. La transition reprend le motif | ✓ présent | voile en vague |
| 4. Quelque chose relie les sections et les pages | ✗ absent | sur aucune page |
| 5. Un titre fait l’événement sur chaque page | ✗ absent | sur aucune page |
| 6. La scène est un geste du métier | · sans objet | aucune scène épinglée marquée ni galerie générique |
| 7. L’action principale a un retour physique | ✗ absent | sur aucune page |

Le script vérifie les marques (`data-grille`, `data-iris-centre`, forme du voile, `versObjet`) ; la force et la justesse de chaque point se jugent sur les captures et les films.

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261201-160924-rapide | rapide | toutes | toutes | 22 | 23 | 1 | échecs |
| **20261201-162915-standard** (celle-ci) | standard | toutes | toutes | 33 | 18 | 1 | échecs |

## Échecs

### zone tactile sous 44 px (9)

- **zone tactile sous 44 px** — `/` — div.conteneur:nth-of-type(2) > div.orientation:nth-of-type(2) > div.besoins > button.besoin:nth-of-type(1) « Tout le pôle » — 105 × 40 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/` — div.conteneur:nth-of-type(2) > div.orientation:nth-of-type(2) > div.besoins > button.besoin:nth-of-type(2) « Bébé et enfant » — 124 × 40 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/` — div.conteneur:nth-of-type(2) > div.orientation:nth-of-type(2) > div.besoins > button.besoin:nth-of-type(3) « Grossesse et naissance » — 176 × 40 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/` — div.conteneur:nth-of-type(2) > div.orientation:nth-of-type(2) > div.besoins > button.besoin:nth-of-type(4) « Dos, douleurs, mouvement » — 198 × 40 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/` — div.conteneur:nth-of-type(2) > div.orientation:nth-of-type(2) > div.besoins > button.besoin:nth-of-type(5) « Alimentation » — 113 × 40 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/` — div.conteneur:nth-of-type(2) > div.orientation:nth-of-type(2) > div.besoins > button.besoin:nth-of-type(6) « Émotions et relations » — 164 × 40 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/` — div.conteneur:nth-of-type(2) > div.orientation:nth-of-type(2) > div.besoins > button.besoin:nth-of-type(7) « Soin des pieds » — 122 × 40 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/` — div.conteneur:nth-of-type(2) > div.orientation:nth-of-type(2) > div.besoins > button.besoin:nth-of-type(8) « Gestes du quotidien » — 157 × 40 px _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansWebgl)_
- **zone tactile sous 44 px** — `/rendez-vous` — section#debut > div.conteneur.rdv-tete-grille > div.rdv-tete-texte:nth-of-type(1) > a.numero « + 3 5 2 2 0 3 3 1 5 9 7 » — 243 × 34 px _(320×568 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/404` — section#debut > div.conteneur.introuvable-texte > p.hero-actions:nth-of-type(2) > a.bouton:nth-of-type(1) « Revenir à l'accueil » _(844×390 normal)_

### contraste sur image (8)

- **contraste sur image** — `/404` — section#debut > div.conteneur.introuvable-texte > p.chapo:nth-of-type(1) « La page demandée n'existe pas ou plus. Le pôle, lu » — 4.13:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/404` — section#debut > div.conteneur.introuvable-texte > p.hero-actions:nth-of-type(2) > a.bouton.bouton--contour:nth-of-type(2) « Voir les professionnels » — 3.88:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal, 1366×768 normal)_
- **contraste sur image** — `/404` — h1.titre-xl > span.hl-m:nth-of-type(2) > span.hl > em « nulle part. » — 2.92:1 sur les 10 % de la photo les moins favorables (minimum 3:1) _(1366×768 normal)_
- **contraste sur image** — `/404` — section#debut > div.conteneur.introuvable-texte > p.chapo:nth-of-type(1) « La page demandée n'existe pas ou plus. Le pôle, lu » — 3.27:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(1366×768 normal)_
- **contraste sur image** — `/le-pole` — section#debut > div.conteneur.pole-tete-grille > div.pole-tete-texte:nth-of-type(1) > p.surtitre:nth-of-type(1) « LE PÔLE » — 3.61:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/le-pole` — section#debut > div.conteneur.pole-tete-grille > div.pole-tete-texte:nth-of-type(1) > p.chapo.masque-ecran-bas:nth-of-type(2) « Centre médical et paramédical pluridisciplinaire,  » — 3.45:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_
- **contraste sur image** — `/le-pole` — section#debut > div.conteneur.pole-tete-grille > div.pole-tete-texte:nth-of-type(1) > p.surtitre:nth-of-type(1) « LE PÔLE » — 2.04:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(1366×768 normal)_
- **contraste sur image** — `/le-pole` — h1.titre-xl > span.hl-m:nth-of-type(2) > span.hl > em « douze » — 2.07:1 sur les 10 % de la photo les moins favorables (minimum 3:1) _(1366×768 normal)_

### contraste insuffisant (8)

- **contraste insuffisant** — `/le-pole` — div.conteneur > ol.cartes-4.fx-fini > li.carte-f:nth-of-type(1) > span.carte-f-n « 01 » — 2.91:1 (minimum 3:1) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 1920×1080 normal, 1366×768 normal, +2)_
- **contraste insuffisant** — `/le-pole` — div.conteneur > ol.cartes-4.fx-fini > li.carte-f:nth-of-type(2) > span.carte-f-n « 02 » — 2.91:1 (minimum 3:1) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 1920×1080 normal, 1366×768 normal, +2)_
- **contraste insuffisant** — `/le-pole` — div.conteneur > ol.cartes-4.fx-fini > li.carte-f:nth-of-type(3) > span.carte-f-n « 03 » — 2.91:1 (minimum 3:1) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 1920×1080 normal, 1366×768 normal, +2)_
- **contraste insuffisant** — `/le-pole` — div.conteneur > ol.cartes-4.fx-fini > li.carte-f:nth-of-type(4) > span.carte-f-n « 04 » — 2.91:1 (minimum 3:1) _(390×844 normal, 768×1024 normal, 320×568 normal, 844×390 normal, 1920×1080 normal, 1366×768 normal, +2)_
- **contraste insuffisant** — `/le-pole` — div.conteneur > ol.cartes-4 > li.carte-f:nth-of-type(1) > span.carte-f-n « 01 » — 2.91:1 (minimum 3:1) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/le-pole` — div.conteneur > ol.cartes-4 > li.carte-f:nth-of-type(2) > span.carte-f-n « 02 » — 2.91:1 (minimum 3:1) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/le-pole` — div.conteneur > ol.cartes-4 > li.carte-f:nth-of-type(3) > span.carte-f-n « 03 » — 2.91:1 (minimum 3:1) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/le-pole` — div.conteneur > ol.cartes-4 > li.carte-f:nth-of-type(4) > span.carte-f-n « 04 » — 2.91:1 (minimum 3:1) _(390×844 sansJs, 1366×768 sansJs, 320×568 sansJs)_

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/le-pole` — .carte-f:nth-child(1) > .carte-f-n[aria-hidden="true"] ; .carte-f:nth-child(2) > .carte-f-n[aria-hidden="true"] ; .carte-f:nth-child(3) > .carte-f-n[aria-hidden="true"] — Elements must meet minimum color contrast ratio thresholds _(390×844 normal, 1366×768 normal)_

### débordement horizontal (1)

- **débordement horizontal** — `/rendez-vous` — page large de 405 px — largeurs : 320, 360, 400, 800 px _(balayage 320–1920 normal)_

### positions non recalculées après un changement de hauteur (5)

- **positions non recalculées après un changement de hauteur** — `/professionnels` — Corps et mouvement — décalage de 9 px _(1366×768)_
- **positions non recalculées après un changement de hauteur** — `/professionnels` — Nutrition — décalage de 5 px _(1366×768)_
- **positions non recalculées après un changement de hauteur** — `/professionnels` — Psychologie et relation — décalage de 948 px _(1366×768)_
- **positions non recalculées après un changement de hauteur** — `/professionnels` — Secrétariat — décalage de 4 px _(1366×768)_
- **positions non recalculées après un changement de hauteur** — `/rendez-vous` — Dr Evangelia GkiougkiPédiatre — décalage de 754 px _(1366×768)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `rendez-vous.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 1 de donnees/site.json

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### section sans visuel (5)

- **section sans visuel** — `/` — section#reperes « Le pôle en quelques repères 12 professionnels de s » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 320×568 normal, 844×390 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/le-pole` — section#fonctionnement « FONCTIONNEMENT Comment ça marche 01 Uniquement sur » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 390×844 sansJs, 1920×1080 normal, 1366×768 normal, +4)_
- **section sans visuel** — `/le-pole` — section#fonctionnement « Comment ça marche 01 Uniquement sur rendez-vous Ch » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_
- **section sans visuel** — `/professionnels` — section#questions « QUESTIONS PRATIQUES Avant de venir Comment prendre » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 768×1024 normal, 320×568 normal, 390×844 sansJs, 1366×768 normal, 1920×1080 normal, +4)_
- **section sans visuel** — `/professionnels` — section#questions « Avant de venir Comment prendre rendez-vous avec la » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_

### texte de contenu sous 13 px (ordinateur) (5)

- **texte de contenu sous 13 px (ordinateur)** — `/` — div.lieux-grille:nth-of-type(2) > article.lieu-carte.lieu-carte--decale:nth-of-type(2) > figure.media.lieu-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/404` — section#debut > figure.media.introuvable-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/le-pole` — section#debut > figure.media.pole-fond > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/le-pole` — section#analyses > div.conteneur.duo > figure.media.duo-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/le-pole` — section#priorite > div.conteneur.duo > figure.media.duo-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### typographie française (1)

- **typographie française** — `/rendez-vous` — section#acces > div.conteneur.acces-grille > div.acces-texte:nth-of-type(1) > p.acces-email:nth-of-type(4) « E-mail : pole.sante.w@gmail.com » — espace insécable manquante avant ou après « : » _(1366×768 normal)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/professionnels` — écran différent à la même position après rechargement (14.1 %), voir comparaisons/rechargement-professionnels-*.png _(1366×768)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Audit standard : étapes lourdes sur /, /le-pole, /professionnels, /rendez-vous.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2795 ms depuis le premier octet
- Ouverture /le-pole (1366×768) : 2699 ms depuis le premier octet
- Ouverture /professionnels (1366×768) : 2657 ms depuis le premier octet
- Ouverture /rendez-vous (1366×768) : 2583 ms depuis le premier octet
- Ouverture / (390×844) : 2753 ms depuis le premier octet
- Ouverture /le-pole (390×844) : 2692 ms depuis le premier octet
- Ouverture /professionnels (390×844) : 2647 ms depuis le premier octet
- film de l'ouverture /professionnels 390×844 : réussi à la tentative 3 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /rendez-vous (390×844) : 2557 ms depuis le premier octet
- bords de l’écran / 1920×1080 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 348 images d’intro, 14 de voile et 93 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /professionnels : aucune section épinglée ou plein écran.
- Tient dans l'écran /rendez-vous : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 400, tâche la plus longue 0 ms
- Fluidité /le-pole 1366×768 (molette) : 0 % d'images lentes sur 334, tâche la plus longue 0 ms
- Fluidité /professionnels 1366×768 (molette) : 0 % d'images lentes sur 231, tâche la plus longue 0 ms
- Fluidité /rendez-vous 1366×768 (molette) : 0 % d'images lentes sur 298, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1432, tâche la plus longue 0 ms
- Fluidité /le-pole 390×844 (doigt) : 0 % d'images lentes sur 1355, tâche la plus longue 0 ms
- Fluidité /professionnels 390×844 (doigt) : 0 % d'images lentes sur 1358, tâche la plus longue 0 ms
- Fluidité /rendez-vous 390×844 (doigt) : 0 % d'images lentes sur 1359, tâche la plus longue 0 ms
- Vitesse / : 0.58 s de calcul au chargement (téléphone ralenti).
- Vitesse /le-pole : 0.46 s de calcul au chargement (téléphone ralenti).
- Vitesse /professionnels : 0.55 s de calcul au chargement (téléphone ralenti).
- Vitesse /rendez-vous : 0.50 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/404,/le-pole,/rendez-vous,/professionnels --seulement=fichiers,mesures,parcours
```
