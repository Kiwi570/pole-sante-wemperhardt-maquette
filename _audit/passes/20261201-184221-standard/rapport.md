# Rapport d’audit

Projet : `pole-sante-wemperhardt-maquette` · 01/12/2026 19:58:05 · 16 min · 5 page(s) · audit standard

## Résumé

- Statut : **9 échec(s)**
- Passe : `20261201-184221-standard` · version ?v=2
- Échecs : **9**
- À regarder : **23**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (55), balayage (4), films d’ouverture (8), films de transition (8), bords de l’écran (5), intro accélérable et passable (7), menu (1), clavier (5), liens et boutons (5), liens profonds (16), liens vers la page en cours (4), changements de hauteur (4), tient dans l’écran (5), fluidité (8), défilement selon l’appareil (5), mouvement (8), effets du plan (10), souris immobile (3), vitesse (4), captures (1)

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

## Échecs

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/` — li.portrait:nth-of-type(8) > div.portrait-volet > div.face.face--avant:nth-of-type(1) > p.portrait-metier:nth-of-type(1) « Psychomotricienne » — avec li.portrait:nth-of-type(9) > div.portrait-volet > div.face.face--avant:nth-of-type(1) > p.portrait-metier:nth-of-type(1) « Diététicienne » _(320×568 normal, 320×568 sansJs)_

### zone tactile sous 44 px (8)

- **zone tactile sous 44 px** — `/professionnels` — section#debut > div.conteneur.pros-tete-grille > div.mosaique:nth-of-type(2) > a.tuile:nth-of-type(1) « Virgile Halbardier, Kinésithérapeute » — 27 × 84 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/professionnels` — section#debut > div.conteneur.pros-tete-grille > div.mosaique:nth-of-type(2) > a.tuile:nth-of-type(2) « Danute Paulauskaite, Ergothérapeute » — 27 × 36 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/professionnels` — section#debut > div.conteneur.pros-tete-grille > div.mosaique:nth-of-type(2) > a.tuile:nth-of-type(3) « Céline Baltaci, Psychologue clinicienne » — 27 × 84 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/professionnels` — section#debut > div.conteneur.pros-tete-grille > div.mosaique:nth-of-type(2) > a.tuile:nth-of-type(4) « Nadia Bastos, Sage-femme » — 27 × 36 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/professionnels` — section#debut > div.conteneur.pros-tete-grille > div.mosaique:nth-of-type(2) > a.tuile:nth-of-type(5) « Thierry Paquay, Ostéopathe » — 27 × 84 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/professionnels` — section#debut > div.conteneur.pros-tete-grille > div.mosaique:nth-of-type(2) > a.tuile:nth-of-type(6) « Dr Evangelia Gkiougki, Pédiatre » — 27 × 36 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/professionnels` — section#debut > div.conteneur.pros-tete-grille > div.mosaique:nth-of-type(2) > a.tuile:nth-of-type(7) « Daria Bojanic, Diététicienne » — 27 × 84 px _(844×390 normal)_
- **zone tactile sous 44 px** — `/professionnels` — section#debut > div.conteneur.pros-tete-grille > div.mosaique:nth-of-type(2) > a.tuile:nth-of-type(8) « Enaelle Graff, Psychomotricienne » — 27 × 36 px _(844×390 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `rendez-vous.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### journal du projet (1)

- **journal du projet** — aucune entrée pour la version 2 de donnees/site.json

### grille : effet signature qui ne se manipule pas (point 1) (1)

- **grille : effet signature qui ne se manipule pas (point 1)** — `/` — aucun élément data-grille="manipuler" sur l’accueil : objet à attraper, faire tourner ou glisser (module objet-a-faire-tourner, lumiere-au-pointeur…)

### grille : rien ne relie les sections (point 4) (1)

- **grille : rien ne relie les sections (point 4)** — sur aucune page : élément du métier qui relie les sections et les pages (fil dans la marge, objet unique qui change, lumière qui passe, carte, folio, frise), marqué data-grille="fil"

### grille : aucun titre ne fait l’événement (point 5) (1)

- **grille : aucun titre ne fait l’événement (point 5)** — sur aucune page : titre fabriqué par le métier, axe de police animé ou titre joué avec l’image (modules axes-au-defilement, titre-cousu, texte-grave-en-direct), marqué data-grille="typo"

### grille : action principale sans retour physique (point 7) (1)

- **grille : action principale sans retour physique (point 7)** — ajout au panier, réservation, envoi ou filtre : quelque chose de l’objet part, se pose ou se transforme (module envol-vers-le-panier, tampon « reçu »), marqué data-grille="retour"

### section sans visuel (6)

- **section sans visuel** — `/` — section#reperes « Le pôle en quelques repères 12 professionnels de s » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 390×844 normal, 844×390 normal, 320×568 normal, 390×844 sansJs, 1920×1080 normal, +5)_
- **section sans visuel** — `/le-pole` — section#fonctionnement « FONCTIONNEMENT Comment ça marche 01 Uniquement sur » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 768×1024 normal, 390×844 sansJs, 1366×768 normal, 1920×1080 normal, +4)_
- **section sans visuel** — `/le-pole` — section#equipe « L'équipe du pôle Une équipe, un étage. Une partie  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 320×568 normal, 390×844 sansJs, 390×844 sansWebgl, 320×568 sansJs)_
- **section sans visuel** — `/le-pole` — section#equipe-photo « Une équipe, un étage. Une partie de l'équipe du pô » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(768×1024 normal, 844×390 normal, 1366×768 normal, 1920×1080 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **section sans visuel** — `/le-pole` — section#fonctionnement « Comment ça marche 01 Uniquement sur rendez-vous Ch » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_
- **section sans visuel** — `/professionnels` — section#debut « Les professionnels du pôle. Prendre rendez-vous Se » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_

### texte de contenu sous 13 px (ordinateur) (8)

- **texte de contenu sous 13 px (ordinateur)** — `/` — li.portrait:nth-of-type(1) > div.portrait-volet > div.face.face--avant:nth-of-type(1) > p.portrait-metier:nth-of-type(1) « KINÉSITHÉRAPEUTE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.portrait:nth-of-type(2) > div.portrait-volet > div.face.face--avant:nth-of-type(1) > p.portrait-metier:nth-of-type(1) « ERGOTHÉRAPEUTE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.portrait:nth-of-type(3) > div.portrait-volet > div.face.face--avant:nth-of-type(1) > p.portrait-metier:nth-of-type(1) « PSYCHOLOGUE CLINICIENNE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.portrait:nth-of-type(7) > div.portrait-volet > div.face.face--avant:nth-of-type(1) > p.portrait-metier:nth-of-type(1) « DIÉTÉTICIENNE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.portrait:nth-of-type(8) > div.portrait-volet > div.face.face--avant:nth-of-type(1) > p.portrait-metier:nth-of-type(1) « PSYCHOMOTRICIENNE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.portrait:nth-of-type(9) > div.portrait-volet > div.face.face--avant:nth-of-type(1) > p.portrait-metier:nth-of-type(1) « DIÉTÉTICIENNE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.portrait:nth-of-type(10) > div.portrait-volet > div.face.face--avant:nth-of-type(1) > p.portrait-metier:nth-of-type(1) « PÉDICURE SPÉCIALISÉE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — li.portrait:nth-of-type(12) > div.portrait-volet > div.face.face--avant:nth-of-type(1) > p.portrait-metier:nth-of-type(1) « PSYCHOLOGUE POUR ENFANTS » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1920×1080 normal, 1366×768 normal, 1366×768 sansJs, 1366×768 sansWebgl)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/` — à 85 ms (différence 21 %) (films/retour-arrière-390.png) _(390×844 retour arrière)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/` — écran différent à la même position après rechargement (10.3 %), voir comparaisons/rechargement-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/professionnels` — écran différent à la même position après rechargement (14.4 %), voir comparaisons/rechargement-professionnels-*.png _(1366×768)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=2
- Audit standard : étapes lourdes sur /, /le-pole, /professionnels, /rendez-vous.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2819 ms depuis le premier octet
- Ouverture /le-pole (1366×768) : 2736 ms depuis le premier octet
- film de l'ouverture /le-pole 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /professionnels (1366×768) : 2684 ms depuis le premier octet
- Ouverture /rendez-vous (1366×768) : 2684 ms depuis le premier octet
- Ouverture / (390×844) : 2764 ms depuis le premier octet
- Ouverture /le-pole (390×844) : 2690 ms depuis le premier octet
- film de l'ouverture /le-pole 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /professionnels (390×844) : 2652 ms depuis le premier octet
- Ouverture /rendez-vous (390×844) : 2614 ms depuis le premier octet
- bords de l’écran /professionnels 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 340 images d’intro, 12 de voile et 94 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /professionnels : aucune section épinglée ou plein écran.
- Tient dans l'écran /rendez-vous : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 326, tâche la plus longue 0 ms
- Fluidité /le-pole 1366×768 (molette) : 0 % d'images lentes sur 337, tâche la plus longue 0 ms
- Fluidité /professionnels 1366×768 (molette) : 0 % d'images lentes sur 223, tâche la plus longue 0 ms
- Fluidité /rendez-vous 1366×768 (molette) : 0 % d'images lentes sur 241, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1437, tâche la plus longue 0 ms
- Fluidité /le-pole 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /professionnels 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Fluidité /rendez-vous 390×844 (doigt) : 0 % d'images lentes sur 1346, tâche la plus longue 0 ms
- Vitesse / : 0.64 s de calcul au chargement (téléphone ralenti).
- Vitesse /le-pole : 0.51 s de calcul au chargement (téléphone ralenti).
- Vitesse /professionnels : 0.51 s de calcul au chargement (téléphone ralenti).
- Vitesse /rendez-vous : 0.41 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --pages=/,/professionnels --seulement=fichiers,mesures
```
