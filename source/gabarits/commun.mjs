/* Gabarit commun : head, en-tête, menu, pied de page, barre fixe du téléphone, voile, panneau d'ouverture,
   et composants partagés par les pages (emblème du logo, statut du secrétariat, appel final, carte de professionnel).
   Les conventions data-* sont celles que lisent le socle JavaScript et l'audit (voir le README). */
import { html, brut } from '../../outils/gabarit.mjs';

const navigation = (c) => c.site.navigation.filter((cle) => c.pages[cle] && (c.pages[cle].langues || c.langues).includes(c.l));

/* Emblème du logo (le cœur posé dans la main), redessiné en traits pour se tracer à l'écran.
   pathLength="1" : chaque trait se dessine de 0 à 1 (stroke-dashoffset), quelle que soit sa longueur. */
export function embleme({ classe = '', attrs = '' } = {}) {
  return html`<svg class="embleme ${classe}" viewBox="225 125 500 500" aria-hidden="true" focusable="false"${brut(attrs ? ' ' + attrs : '')}><g transform="translate(4 5)" fill="none" stroke="currentColor" stroke-linejoin="round" stroke-linecap="round"><circle class="embleme-cercle" cx="475" cy="370" r="232" stroke-width="9" pathLength="1"/><path class="embleme-trait" stroke-width="19" pathLength="1" d="M402 352 C356 318 336 284 344 254 C352 222 384 204 418 210 C440 214 456 228 503 280"/><path class="embleme-trait" stroke-width="19" pathLength="1" d="M478 246 C496 228 520 212 552 214 C592 218 614 252 606 292 C601 318 586 332 509 402"/><path class="embleme-trait" stroke-width="19" pathLength="1" d="M304 413 C350 381 432 374 474 402 C488 412 496 424 500 438"/><path class="embleme-trait" stroke-width="19" pathLength="1" d="M407 436 L468 468 L612 410 C634 402 650 428 628 448 C624 452 618 455 612 458 L436 545 L334 491"/></g></svg>`;
}

/* Statut du secrétariat : calculé à l'heure de Wemperhardt par site.js ; sans JavaScript, les horaires. */
export function statut(c, { classe = '', attrs = '' } = {}) {
  return html`<p class="statut ${classe}" data-statut${brut(attrs ? ' ' + attrs : '')}><span class="statut-point" aria-hidden="true"></span><span data-statut-texte>${c.t('commun.statutDefaut')}</span></p>`;
}

/* Numéro de téléphone insécable. */
export const tel = (numero) => html`<span class="tel">${numero}</span>`;

/* Fin de page ardoise, différente selon la page :
   - 'secretariat' (accueil) : le secrétariat, le numéro et les urgences ;
   - 'venir' (Professionnels) : l'adresse, l'itinéraire et le plan d'accès ;
   - 'trouver' (Le pôle) : une rangée de visages et l'annuaire. */
export function appelFinal(c, { id = 'appel', type = 'secretariat' } = {}) {
  const tete = (cle) => html`<p class="surtitre surtitre--clair">${c.t(cle + '.surtitre')}</p>
      <h2 class="appel-titre" data-anime="lignes">${c.t(cle + '.titre1')} <em>${c.t(cle + '.titre2')}</em></h2>
      <p class="appel-chapo">${c.t(cle + '.texte')}</p>`;
  const urgence = html`<p class="appel-urgence"><span class="appel-112" aria-hidden="true">112</span>${c.t('commun.fin.urgence')}</p>`;
  let visuel, texte;
  if (type === 'venir') {
    visuel = html`<div class="appel-embleme" data-effet="coeur-trace">${embleme({ classe: 'embleme--appel' })}</div>`;
    texte = html`${tete('commun.finVenir')}
      <p class="appel-actions">
        <a class="bouton bouton--clair" href="${c.site.contact.itineraire}" target="_blank" rel="noopener" data-survol="magnetique">${c.t('commun.itineraire')} <span class="visuellement-cache">(${c.t('commun.nouvelOnglet')})</span></a>
        ${c.lien('rendez-vous', { ancre: 'acces', classe: 'bouton bouton--contour-clair', texte: c.t('commun.finVenir.acces') })}
      </p>${urgence}`;
  } else if (type === 'trouver') {
    const visages = [...c.donnees.professionnels].sort((x, y) => x.rang - y.rang).slice(0, 6);
    visuel = html`<div class="appel-visages" data-effet="visages" aria-hidden="true">${visages.map((p, i) => html`<span class="appel-visage" style="--i:${i}">${c.media({ nom: p.image, alt: '', cadrage: p.cadrage, classe: 'appel-visage-media', sizes: '120px' })}</span>`)}</div>`;
    texte = html`${tete('commun.finTrouver')}
      <p class="appel-actions">
        ${c.lien('professionnels', { classe: 'bouton bouton--clair', texte: c.t('commun.finTrouver.action'), attrs: 'data-survol="magnetique"' })}
        <a class="bouton bouton--contour-clair" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appelerSecretariat')}</a>
      </p>${urgence}`;
  } else {
    visuel = html`<div class="appel-embleme" data-effet="coeur-trace">${embleme({ classe: 'embleme--appel' })}</div>`;
    texte = html`${tete('commun.fin')}
      <p class="appel-actions">
        <a class="bouton bouton--clair" href="tel:${c.site.contact.telephoneLien}" data-survol="magnetique">${c.t('commun.appeler')} ${tel(c.site.contact.telephone)}</a>
        ${c.lien('professionnels', { classe: 'bouton bouton--contour-clair', texte: c.t('commun.fin.professionnels') })}
      </p>
      ${statut(c, { classe: 'statut--clair' })}${urgence}`;
  }
  return html`<section class="appel appel--${type}" id="${id}">
  <div class="conteneur appel-grille">
    ${visuel}
    <div class="appel-texte">${texte}</div>
  </div>
</section>`;
}

/* Moyens de prendre rendez-vous : deux boutons de même forme (Appeler, Réserver sur Doctena). */
export function moyens(c, p, { court = false } = {}) {
  const liens = [];
  if (p.secretariat) liens.push(html`<a class="moyen" href="tel:${c.site.contact.telephoneLien}" aria-label="${c.s('commun.appelerSecretariat')} : ${c.site.contact.telephone}"><span class="moyen-pic" aria-hidden="true">☏</span>${court ? c.t('commun.secretariat') : c.t('commun.appelerSecretariat')}</a>`);
  if (p.tel) liens.push(html`<a class="moyen" href="tel:${p.telLien}" aria-label="${c.s('commun.appelerPro', { nom: p.nom })} : ${p.tel}"><span class="moyen-pic" aria-hidden="true">☏</span>${court ? c.t('commun.appelerCourt') : tel(p.tel)}</a>`);
  if (p.doctena) liens.push(html`<a class="moyen moyen--ligne" href="${p.doctena}" target="_blank" rel="noopener" aria-label="${c.s('commun.doctena')}, ${p.nom} (${c.s('commun.nouvelOnglet')})"><span class="moyen-pic" aria-hidden="true">↗</span>${court ? c.t('commun.doctenaCourt') : c.t('commun.doctena')}</a>`);
  return liens;
}

/* Pictogrammes dessinés dans le trait du logo (traits épais et arrondis), tracés au défilement. */
const PICTOS = {
  rdv: '<rect x="10" y="14" width="44" height="40" rx="8"/><path d="M10 26 H54 M22 8 V18 M42 8 V18 M24 40 l6 6 l12 -12"/>',
  domicile: '<path d="M10 30 L32 12 L54 30 M16 26 V54 H48 V26"/><path d="M27 54 V40 H37 V54"/>',
  secretariat: '<path d="M20 12 h8 l4 12 l-6 5 c4 8 10 14 18 18 l5 -6 l12 4 v8 c0 4 -3 7 -7 7 C30 60 10 40 10 19 c0 -4 3 -7 7 -7 z"/>',
  metiers: '<circle cx="22" cy="22" r="8"/><circle cx="44" cy="22" r="8"/><path d="M8 52 c0 -10 6 -16 14 -16 s14 6 14 16 M30 52 c0 -10 6 -16 14 -16 s14 6 14 16"/>',
  ascenseur: '<rect x="14" y="8" width="36" height="48" rx="8"/><path d="M24 28 l8 -8 l8 8 M24 38 l8 8 l8 -8"/>',
  escalier: '<path d="M8 54 H20 V42 H32 V30 H44 V18 H56"/>',
  parking: '<rect x="10" y="10" width="44" height="44" rx="12"/><path d="M26 44 V20 H35 a8 8 0 0 1 0 16 H26"/>',
};
export function picto(nom, { classe = '' } = {}) {
  return html`<svg class="picto-svg ${classe}" viewBox="0 0 64 64" aria-hidden="true" data-fx="trace" fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">${brut(PICTOS[nom] || '')}</svg>`;
}

function tete(c) {
  const p = c.page, cle = p.cle;
  const titre = c.s(`pages.${cle}.titre`), description = c.s(`pages.${cle}.description`);
  const ici = c.abs(c.url(cle));
  const imagePartage = c.abs(`/assets/partage/${p.partage === false ? 'accueil' : cle}-${c.l}.jpg`);
  const structure = c.donnees.structure ? JSON.stringify(c.donnees.structure).replace(/</g, '\\u003c') : '';
  return html`<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${titre}</title>
<meta name="description" content="${description}">
<meta name="robots" content="noindex, nofollow">
<link rel="canonical" href="${ici}">
<style>${brut(c.critique.css)}</style>
<script>${brut(c.critique.js)}</script>
${(c.site.polices || []).map((f) => html`<link rel="preload" href="${f}" as="font" type="font/woff2" crossorigin>\n`)}<link rel="stylesheet" href="${c.asset('css/socle.css')}">
<link rel="stylesheet" href="${c.asset('css/site.css')}">
<link rel="modulepreload" href="${c.asset('js/site.js')}">
<link rel="modulepreload" href="${c.asset('js/socle/index.js')}">
<script src="/assets/vendor/gsap.min.js" defer></script>
<script src="/assets/vendor/ScrollTrigger.min.js" defer></script>
<script src="/assets/vendor/SplitText.min.js" defer></script>
<script type="module" src="${c.asset('js/site.js')}"></script>
<meta name="theme-color" content="${c.site.couleurs.theme || c.site.couleurs.fond}">
<link rel="icon" href="/assets/images/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/assets/images/apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${c.site.nom}">
<meta property="og:locale" content="fr_FR">
<meta property="og:title" content="${titre}">
<meta property="og:description" content="${description}">
<meta property="og:url" content="${ici}">
<meta property="og:image" content="${imagePartage}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${c.s(`pages.${p.partage === false ? 'accueil' : cle}.partageAlt`)}">
<meta name="twitter:card" content="summary_large_image">
${structure ? html`<script type="application/ld+json">${brut(structure)}</script>` : ''}
</head>`;
}

function entete(c) {
  return html`<header data-entete>
  <div class="entete-rangee">
    <a class="entete-logo" href="${c.url('accueil')}" data-libelle="${c.libelle('accueil')}" aria-label="${c.s('commun.logoLien')}"${c.page.cle === 'accueil' ? brut(' aria-current="page"') : ''}>
      <img src="/assets/images/logo.svg" alt="" width="40" height="40"><span class="entete-nom"><b>${c.t('commun.nomCourt')}</b><small>${c.t('commun.lieuCourt')}</small></span>
    </a>
    <nav data-nav aria-label="${c.s('commun.navigation')}">
      <ul>${navigation(c).filter((k) => k !== 'accueil').map((k) => html`<li>${c.lien(k)}</li>`)}</ul>
    </nav>
    <div class="entete-actions">
      <a class="entete-tel" href="tel:${c.site.contact.telephoneLien}" aria-label="${c.s('commun.appeler')} ${c.s('commun.secretariat')} ${c.site.contact.telephone}">${tel(c.site.contact.telephone)}</a>
      ${c.site.actionEntete ? html`<a class="bouton" href="${c.url(c.site.actionEntete.page, c.site.actionEntete.ancre || '')}" data-libelle="${c.libelle(c.site.actionEntete.page)}"${c.page.cle === c.site.actionEntete.page ? brut(' aria-current="page"') : ''}>${c.t('commun.actionEntete')}</a>` : ''}
      <button type="button" data-menu-bouton aria-controls="menu" aria-expanded="false" data-libelle-ouvrir="${c.s('commun.menu')}" data-libelle-fermer="${c.s('commun.fermer')}"><span data-libelle-bouton>${c.t('commun.menu')}</span></button>
      <a class="menu-sansjs" href="#menu" data-menu-lien>${c.t('commun.menu')}</a>
    </div>
  </div>
</header>
<script>/* Avant le premier affichage : rangées de la navigation (même règle que ajusterNav dans assets/js/socle/entete.js)
   et hauteur réelle de l'en-tête, pour que rien ne saute quand le JavaScript du site prend la main. */
(function () {
  var h = document.documentElement, u = document.querySelector('[data-nav] ul'), e = document.querySelector('[data-entete]');
  if (u) {
    var deborde = function () { return u.scrollWidth > u.clientWidth + 1; }, c = deborde();
    if (c && window.matchMedia('(min-width: 900px)').matches) {
      h.classList.add('nav-deux-rangees'); c = deborde();
      if (c) { h.classList.add('nav-deux-lignes'); var a = u.querySelector('a'); c = !a || u.getBoundingClientRect().height > a.getBoundingClientRect().height * 2.5; }
      if (c) h.classList.remove('nav-deux-rangees', 'nav-deux-lignes');
    }
    if (c) h.classList.add('nav-compacte');
  }
  if (e) h.style.setProperty('--entete-h', Math.round(e.getBoundingClientRect().height) + 'px');
})();</script>
<span id="menu-ferme" aria-hidden="true"></span>
<div id="menu" data-menu role="dialog" aria-modal="true" aria-label="${c.s('commun.menu')}">
  <p class="menu-sansjs-fermer"><a href="#menu-ferme">${c.t('commun.fermer')}</a></p>
  <ul>${navigation(c).map((k, i) => html`<li style="--i:${i}">${c.lien(k, { classe: 'menu-lien' })}</li>`)}</ul>
  <p><a class="bouton" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')} ${tel(c.site.contact.telephone)}</a></p>
  <p class="menu-infos">${c.t('commun.horairesCourts')}<br>${c.t('commun.urgences')}</p>
</div>`;
}

function pied(c) {
  return html`<footer class="pied" id="pied">
  <div class="conteneur pied-grille">
    <div class="pied-marque">
      <p class="pied-logo"><img src="/assets/images/logo.svg" alt="" width="48" height="48"><span><b>${c.t('commun.nomCourt')}</b> ${c.t('commun.lieuCourt')}</span></p>
      <p>${c.site.contact.adresse} · ${c.site.contact.adresseDetail}</p>
      <p class="pied-contact"><a href="tel:${c.site.contact.telephoneLien}">${tel(c.site.contact.telephone)}</a><a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
    </div>
    <nav aria-label="${c.s('commun.sommaire')}">
      <ul class="pied-liens">${navigation(c).map((k) => html`<li>${c.lien(k)}</li>`)}<li><a href="${c.site.contact.itineraire}" target="_blank" rel="noopener">${c.t('commun.itineraire')} <span class="visuellement-cache">(${c.t('commun.nouvelOnglet')})</span></a></li><li><a href="#haut" data-sans-transition>${c.t('commun.retourHaut')}</a></li></ul>
    </nav>
  </div>
  <div class="conteneur pied-bas">
    <p><strong>${c.t('commun.urgenceCourte')}</strong><span class="pied-sep" aria-hidden="true"> · </span><br class="pied-br">${c.t('commun.horairesCourts')}</p>
    <p>${c.t('commun.mentions')} · ${c.t('commun.aCompleter')}<span class="pied-sep" aria-hidden="true"> · </span><br class="pied-br">${c.t('commun.confidentialite')} · ${c.t('commun.aCompleter')}</p>
    <p>${c.t('commun.maquette')}</p>
  </div>
</footer>`;
}

function barre(c) {
  const a = c.site.actionEntete;
  return html`<div data-barre-fixe>
  <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${c.t('commun.appeler')}</a>
  ${a ? html`<a class="bouton" href="${c.url(a.page, a.ancre || '')}" data-libelle="${c.libelle(a.page)}">${c.t('commun.actionBarre')}</a>` : ''}
</div>`;
}

/* Voile : sa forme (glisse, iris, vague, rideau) vient de donnees/site.json (formeVoile) ; voir assets/js/socle/voile.js. */
const FORMES_VOILE = ['glisse', 'iris', 'vague', 'rideau'];
function voile(c) {
  const forme = FORMES_VOILE.includes(c.site.formeVoile) ? c.site.formeVoile : 'glisse';
  const vagues = forme === 'vague'
    ? html`<svg class="voile-vague voile-vague--haut" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 120 C 240 20 480 20 720 70 S 1200 130 1440 40 V 120 H 0 Z"/></svg><svg class="voile-vague voile-vague--bas" viewBox="0 0 1440 120" preserveAspectRatio="none" aria-hidden="true"><path d="M0 0 C 240 100 480 100 720 50 S 1200 -10 1440 80 V 0 H 0 Z"/></svg>`
    : '';
  return html`<div data-voile data-forme="${forme}" aria-hidden="true">${vagues}<div class="voile-contenu"><img src="/assets/images/logo-clair.svg" alt="" width="72" height="72"><span data-voile-libelle>${c.libelle(c.page.cle)}</span></div></div>`;
}

export function page(c, contenu) {
  return html`<!doctype html>
<html lang="${c.l}" data-v="${c.v}"${c.site.curseur ? brut(' data-curseur') : ''}>
${tete(c)}
<body id="haut">
${voile(c)}
<div class="ouverture-panneau" data-ouverture aria-hidden="true">
  <div class="ouverture-objet" data-ouverture-objet>${embleme({ classe: 'embleme--intro' })}</div>
  <p class="ouverture-nom">${c.t('commun.nomCourt')} <span>${c.t('commun.lieuCourt')}</span></p>
  <p class="ouverture-ligne">${c.t('commun.introLigne')}</p>
</div>
<a class="evitement" href="#contenu">${c.t('commun.evitement')}</a>
${entete(c)}
<main id="contenu" tabindex="-1"${c.page.sansAction ? brut(' data-sans-action') : ''}${c.page.sansEffet ? brut(' data-sans-effet') : ''}>
${contenu}
</main>
${pied(c)}
${barre(c)}
<script type="application/json" id="donnees-horaires">${brut(JSON.stringify({ ...c.site.horaires, textes: Object.fromEntries(['statutOuvert', 'statutJusqua', 'statutBientot', 'statutDemain', 'statutJour', 'statutPlusTard', 'jours'].map((k) => [k, c.s('commun.' + k)])) }).replace(/</g, '\\u003c'))}</script>
</body>
</html>`;
}
