# Rapport d’audit

Projet : `pole-sante-wemperhardt-maquette` · 01/12/2026 18:14:06 · 5 min · 5 page(s) · audit complet (étapes : mesures, ecran)

## Résumé

- Statut : **2 échec(s)**
- Passe : `20261201-170843-complet-partiel` · version ?v=1
- Échecs : **2**
- À regarder : **5**
- Non lancé : **0**
- Contrôles passés : mesures (195), balayage (4), tient dans l’écran (8)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261201-160924-rapide | rapide | toutes | toutes | 22 | 23 | 1 | échecs |
| 20261201-162915-standard | standard | toutes | toutes | 33 | 18 | 1 | échecs |
| 20261201-164912-standard | standard | toutes | toutes | 6 | 12 | 1 | échecs |
| 20261201-170718-standard-cible-partiel | standard | /,/404,/le-pole,/rendez-vous | fichiers, mesures | 1 | 4 | 0 | échecs |
| **20261201-170843-complet-partiel** (celle-ci) | complet | toutes | mesures, ecran | 2 | 5 | 0 | échecs |

## Échecs

### contraste sur image (1)

- **contraste sur image** — `/404` — section#debut > div.conteneur.introuvable-texte > p.hero-actions:nth-of-type(2) > a.bouton.bouton--contour:nth-of-type(2) « Voir les professionnels » — 4.45:1 sur les 10 % de la photo les moins favorables (minimum 4.5:1) _(390×844 normal)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/professionnels` — div.conteneur.pros-tete-grille > div.pros-tete-texte:nth-of-type(1) > p.hero-actions:nth-of-type(3) > a.lien-fort:nth-of-type(2) « Secrétariat +352 20 33 15 97 » _(1000×560 sansJs)_

## À regarder

### section sans visuel (5)

- **section sans visuel** — `/` — section#reperes « Le pôle en quelques repères 12 professionnels de s » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/le-pole` — section#fonctionnement « FONCTIONNEMENT Comment ça marche 01 Uniquement sur » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 768×1024 normal, 1024×768 normal, 1000×560 normal, +30)_
- **section sans visuel** — `/le-pole` — section#fonctionnement « Comment ça marche 01 Uniquement sur rendez-vous Ch » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal, 844×390 sansJs, 844×390 sansWebgl)_
- **section sans visuel** — `/professionnels` — section#questions « QUESTIONS PRATIQUES Avant de venir Comment prendre » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 768×1024 normal, 1024×768 normal, 1280×720 normal, +30)_
- **section sans visuel** — `/professionnels` — section#questions « Avant de venir Comment prendre rendez-vous avec la » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 normal, 844×390 sansJs, 844×390 sansWebgl)_

## Non lancé

Tout a été lancé.


## Repères

- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /professionnels : aucune section épinglée ou plein écran.
- Tient dans l'écran /rendez-vous : aucune section épinglée ou plein écran.

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/404,/professionnels --seulement=fichiers,mesures
```
