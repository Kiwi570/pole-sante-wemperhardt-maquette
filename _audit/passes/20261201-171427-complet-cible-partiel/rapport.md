# Rapport d’audit

Projet : `pole-sante-wemperhardt-maquette` · 01/12/2026 18:17:13 · 3 min · 3 page(s) · audit complet ciblé sur /,/404,/professionnels (étapes : fichiers, mesures)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261201-171427-complet-cible-partiel` · version ?v=1
- Échecs : **1**
- À regarder : **5**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (117), balayage (2)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261201-160924-rapide | rapide | toutes | toutes | 22 | 23 | 1 | échecs |
| 20261201-162915-standard | standard | toutes | toutes | 33 | 18 | 1 | échecs |
| 20261201-164912-standard | standard | toutes | toutes | 6 | 12 | 1 | échecs |
| 20261201-170718-standard-cible-partiel | standard | /,/404,/le-pole,/rendez-vous | fichiers, mesures | 1 | 4 | 0 | échecs |
| 20261201-170843-complet-partiel | complet | toutes | mesures, ecran | 2 | 5 | 0 | échecs |
| **20261201-171427-complet-cible-partiel** (celle-ci) | complet | /,/404,/professionnels | fichiers, mesures | 1 | 5 | 0 | échecs |

## Échecs

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/professionnels` — div.conteneur.pros-tete-grille > div.pros-tete-texte:nth-of-type(1) > p.hero-actions:nth-of-type(3) > a.lien-fort:nth-of-type(2) « Secrétariat +352 20 33 15 97 » _(1000×560 sansJs)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `rendez-vous.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (4)

- **section sans visuel** — `/` — section#reperes « Le pôle en quelques repères 12 professionnels de s » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 844×390 normal, 320×568 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/professionnels` — section#questions « QUESTIONS PRATIQUES Avant de venir Comment prendre » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 768×1024 normal, 1024×768 normal, 1000×560 normal, +30)_
- **section sans visuel** — `/professionnels` — section#debut « Les professionnels du pôle. Prendre rendez-vous Se » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal, 844×390 sansWebgl)_
- **section sans visuel** — `/professionnels` — section#questions « Avant de venir Comment prendre rendez-vous avec la » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal, 844×390 sansJs, 844×390 sansWebgl)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 3 étape(s) notée(s), 43 min de travail, 20 min d’attente de l’utilisateur.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/professionnels --seulement=fichiers,mesures
```
