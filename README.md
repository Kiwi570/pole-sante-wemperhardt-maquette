# Pôle Santé Wemperhardt · maquette

Maquette de présentation du nouveau site du Pôle Santé Wemperhardt (centre médical et paramédical, 28, Op der Haart, Wemperhardt).
Adresse de la maquette : https://pole-sante-wemperhardt-maquette.vercel.app

Direction « La main tendue » : lin et sauge du logo, ardoise et sapin, Fraunces douce et Figtree. Le cœur posé dans la main (logo) se trace à l'ouverture, revient au voile de transition et à la fin de chaque page.

## Pages
- **Accueil** : l'équipe devant l'entrée, « Pour qui venez-vous ? » (les besoins allument les bons portraits), trois façons de prendre rendez-vous, au cabinet ou à domicile, repères, le chemin jusqu'à la porte.
- **Professionnels** : mosaïque des visages, annuaire filtrable (domaines, recherche), une fiche par personne avec son propre lien (`/professionnels#nom-prenom`), questions pratiques.
- **Le pôle** : fonctionnement, laboratoire Ketterthill à la même entrée, accessibilité, « Votre santé, notre priorité », l'équipe en plein écran.
- **Rendez-vous et accès** : le numéro du secrétariat, « Qui appeler ? » (préréglé par `?pro=nom-prenom`), demande de rappel simulée, horaires avec l'heure de Wemperhardt, accès.
- **404**.

## Informations à fournir par le client (à compléter)
- Mentions légales : éditeur, responsable de publication, numéro d'immatriculation (RCS ou autorisation d'établissement), hébergeur de la maquette : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (adresse lue dans les conditions de Vercel le 1er décembre 2026 ; l'hébergeur du site final peut être différent).
- Politique de confidentialité (RGPD) : responsable du traitement, finalité du formulaire de rappel, durée de conservation, droits des personnes.
- Assurances et autorisations d'exercer des professionnels, si le client souhaite les afficher.
- Crédits des illustrations générées (Grok) : les garder signalées « Illustration générée » sur le site final.
- Photo de la pédiatre, Dr Evangelia Gkiougki, en meilleure définition (celle du site actuel ne fait que 397 px de large).
- Horaires et fermetures : le statut « joignable maintenant » suppose le secrétariat fermé les jours fériés légaux du Luxembourg ; à confirmer, avec les congés éventuels.
- Spécialités, langues parlées et horaires de chaque professionnel (le site actuel ne donne que le métier et le téléphone).
- Code postal de l'adresse (absent du site actuel).

## Ce qui a été retiré ou remplacé faute d'information
- Le formulaire actuel demande le **matricule** (numéro d'identification national) en champ obligatoire : retiré de la demande de rappel (donnée sensible, à éviter dans un formulaire web).
- La « vidéo de fonctionnement » annoncée dans le menu du site actuel n'existe pas : remplacée par la page Le pôle.
- La photo de banque d'images (stéthoscope) n'est pas reprise.

## À la mise en ligne définitive
- Retirer : `noindex` (balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`), formulaire de rappel simulé (le relier à un vrai envoi), mentions « à compléter » du pied de page.
- Garder : la mention « Illustration générée » sur les images créées par IA.

## Technique
Site statique (HTML, CSS, JavaScript) généré depuis `donnees/` et `source/` par `node outils/generer.mjs`. Ne jamais modifier les pages `.html` à la main. Images : `plan-images.json` et le pipeline de la bibliothèque des maquettes. Audit : `node _audit/audit.mjs` (rapport dans `_audit/rapport/`).
