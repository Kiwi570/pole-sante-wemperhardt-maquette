# Rapport d’audit

Projet : `pole-sante-wemperhardt-maquette` · 01/12/2026 17:14:46 · 5 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison

## Résumé

- Statut : **22 échec(s)**
- Passe : `20261201-160924-rapide` · version ?v=1
- Échecs : **22**
- À regarder : **23**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), grille wouahou (3), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (16), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (9), souris immobile (1), vitesse (1), captures (1)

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

### image de partage (4)

- **image de partage** — `index.html` — fichier introuvable : /assets/partage/accueil-fr.jpg
- **image de partage** — `le-pole.html` — fichier introuvable : /assets/partage/le-pole-fr.jpg
- **image de partage** — `professionnels.html` — fichier introuvable : /assets/partage/professionnels-fr.jpg
- **image de partage** — `rendez-vous.html` — fichier introuvable : /assets/partage/rendez-vous-fr.jpg

### texte sous 12 px (1)

- **texte sous 12 px** — `/` — div.entete-rangee > a.entete-logo > span.entete-nom > small « WEMPERHARDT » — 11.5 px _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### textes qui se chevauchent (5)

- **textes qui se chevauchent** — `/` — div.conteneur:nth-of-type(2) > div.orientation:nth-of-type(2) > div.besoins > button.besoin:nth-of-type(8) « Gestes du quotidien » — avec section#pour-qui > div.conteneur:nth-of-type(2) > div.orientation:nth-of-type(2) > p.orientation-compte:nth-of-type(1) « 12 professionnels au 1er étage » _(1366×768 normal, 390×844 normal, 390×844 sansWebgl)_
- **textes qui se chevauchent** — `/` — div.conteneur:nth-of-type(2) > div.orientation:nth-of-type(2) > div.besoins > button.besoin:nth-of-type(5) « Alimentation » — avec section#pour-qui > div.conteneur:nth-of-type(2) > div.orientation:nth-of-type(2) > p.orientation-compte:nth-of-type(1) « 12 professionnels au 1er étage » _(844×390 normal)_
- **textes qui se chevauchent** — `/` — div.conteneur:nth-of-type(2) > div.orientation:nth-of-type(2) > div.besoins > button.besoin:nth-of-type(6) « Émotions et relations » — avec section#pour-qui > div.conteneur:nth-of-type(2) > div.orientation:nth-of-type(2) > p.orientation-compte:nth-of-type(1) « 12 professionnels au 1er étage » _(844×390 normal)_
- **textes qui se chevauchent** — `/` — ul.portraits > li.portrait:nth-of-type(7) > a.portrait-lien > span.portrait-metier:nth-of-type(1) « PSYCHOMOTRICIENNE » — avec ul.portraits > li.portrait:nth-of-type(8) > a.portrait-lien > span.portrait-nom:nth-of-type(2) « Daria Bojanic » _(320×568 sansJs)_
- **textes qui se chevauchent** — `/` — ul.reperes-liste > li.repere:nth-of-type(3) > p.repere-valeur:nth-of-type(1) > span « – 18 h » — avec ul.reperes-liste > li.repere:nth-of-type(4) > p.repere-valeur:nth-of-type(1) > strong « 1 » _(320×568 sansJs)_

### photo faible affichée en grand (4)

- **photo faible affichée en grand** — `/` — article.lieu-carte:nth-of-type(1) > figure.media.lieu-media > picture > img « L'entrée du Pôle Santé : enseignes du pôle et du l » — entree (3/5, faible, 35 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/` — article.lieu-carte.lieu-carte--decale:nth-of-type(2) > figure.media.lieu-media > picture > img « Porte d'entrée d'une maison au petit matin » — grok/domicile (4/5, faible, 35 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_
- **photo faible affichée en grand** — `/` — article.lieu-carte:nth-of-type(1) > figure.media.lieu-media > picture > img « L'entrée du Pôle Santé : enseignes du pôle et du l » — entree (3/5, faible, 38 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_
- **photo faible affichée en grand** — `/` — article.lieu-carte.lieu-carte--decale:nth-of-type(2) > figure.media.lieu-media > picture > img « Porte d'entrée d'une maison au petit matin » — grok/domicile (4/5, faible, 38 % de l'écran) : en vignette, ou une meilleure image _(390×844 normal)_

### contraste insuffisant (6)

- **contraste insuffisant** — `/` — ul.reperes-liste.fx-fini > li.repere:nth-of-type(2) > p.repere-valeur:nth-of-type(1) > span « étage » — 3.24:1 (minimum 4.5:1) _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **contraste insuffisant** — `/` — ul.reperes-liste.fx-fini > li.repere:nth-of-type(3) > p.repere-valeur:nth-of-type(1) > span « – 18 h » — 3.24:1 (minimum 4.5:1) _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **contraste insuffisant** — `/` — ul.reperes-liste.fx-fini > li.repere:nth-of-type(4) > p.repere-valeur:nth-of-type(1) > span « labo » — 3.24:1 (minimum 4.5:1) _(390×844 normal, 390×844 sansWebgl, 844×390 normal)_
- **contraste insuffisant** — `/` — ul.reperes-liste > li.repere:nth-of-type(2) > p.repere-valeur:nth-of-type(1) > span « étage » — 3.24:1 (minimum 4.5:1) _(390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/` — ul.reperes-liste > li.repere:nth-of-type(3) > p.repere-valeur:nth-of-type(1) > span « – 18 h » — 3.24:1 (minimum 4.5:1) _(390×844 sansJs, 320×568 sansJs)_
- **contraste insuffisant** — `/` — ul.reperes-liste > li.repere:nth-of-type(4) > p.repere-valeur:nth-of-type(1) > span « labo » — 3.24:1 (minimum 4.5:1) _(390×844 sansJs, 320×568 sansJs)_

### accessibilité (axe) : color-contrast (2)

- **accessibilité (axe) : color-contrast** — `/` — p[data-fx-rangee=""]:nth-child(1) ; p[data-sens="-1"] — Elements must meet minimum color contrast ratio thresholds _(1366×768 normal)_
- **accessibilité (axe) : color-contrast** — `/` — p[data-fx-rangee=""]:nth-child(1) ; p[data-sens="-1"] ; .repere:nth-child(2) > .repere-valeur > span — Elements must meet minimum color contrast ratio thresholds _(390×844 normal)_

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

### texte de contenu sous 13 px (ordinateur) (14)

- **texte de contenu sous 13 px (ordinateur)** — `/` — section#debut > div.hero-texte:nth-of-type(1) > p.surtitre.hero-surtitre:nth-of-type(1) « CENTRE MÉDICAL ET PARAMÉDICAL · WEMPERHARDT » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.portraits.fx-fini > li.portrait:nth-of-type(2) > a.portrait-lien > span.portrait-metier:nth-of-type(1) « ERGOTHÉRAPEUTE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.portraits.fx-fini > li.portrait:nth-of-type(3) > a.portrait-lien > span.portrait-metier:nth-of-type(1) « KINÉSITHÉRAPEUTE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.portraits.fx-fini > li.portrait:nth-of-type(4) > a.portrait-lien > span.portrait-metier:nth-of-type(1) « PSYCHOLOGUE CLINICIENNE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.portraits.fx-fini > li.portrait:nth-of-type(7) > a.portrait-lien > span.portrait-metier:nth-of-type(1) « PSYCHOMOTRICIENNE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.portraits.fx-fini > li.portrait:nth-of-type(8) > a.portrait-lien > span.portrait-metier:nth-of-type(1) « DIÉTÉTICIENNE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.portraits.fx-fini > li.portrait:nth-of-type(9) > a.portrait-lien > span.portrait-metier:nth-of-type(1) « PÉDICURE SPÉCIALISÉE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.portraits.fx-fini > li.portrait:nth-of-type(10) > a.portrait-lien > span.portrait-metier:nth-of-type(1) « DIÉTÉTICIENNE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — ul.portraits.fx-fini > li.portrait:nth-of-type(11) > a.portrait-lien > span.portrait-metier:nth-of-type(1) « PSYCHOLOGUE POUR ENFANTS » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#rendez-vous > div.conteneur.rdv-grille > div.rdv-texte:nth-of-type(2) > p.surtitre:nth-of-type(1) « PRENDRE RENDEZ-VOUS » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#cabinet-ou-domicile > div.conteneur > div.tete-section.tete-section--centre:nth-of-type(1) > p.surtitre « OÙ CONSULTER » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.lieux-grille:nth-of-type(2) > article.lieu-carte.lieu-carte--decale:nth-of-type(2) > figure.media.lieu-media > figcaption.mention-ia « Illustration générée » — 12.0 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#chemin > div.conteneur.chemin-grille > div.chemin-tete:nth-of-type(1) > p.surtitre:nth-of-type(1) « VENIR AU PÔLE » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — section#appel > div.conteneur.appel-grille > div.appel-texte:nth-of-type(2) > p.surtitre.surtitre--clair:nth-of-type(1) « UNE QUESTION, UN RENDEZ-VOUS ? » — 12.8 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (3)

- **section sans visuel** — `/` — section#reperes « Le pôle en quelques repères 12 professionnels de s » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/` — section#chemin « VENIR AU PÔLE Du parking jusqu'à la porte. 28, Op  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/` — section#chemin « Du parking jusqu'à la porte. 28, Op der Haart, à W » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal)_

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
- Audit rapide : étapes lourdes sur /.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2813 ms depuis le premier octet
- Ouverture / (390×844) : 2744 ms depuis le premier octet
- Bords de l’écran : 77 images d’intro, 2 de voile et 19 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Fluidité / 1366×768 (molette) : 0 % d'images lentes sur 403, tâche la plus longue 70 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1415, tâche la plus longue 0 ms
- Vitesse / : 0.61 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --seulement=fichiers,mesures
```
