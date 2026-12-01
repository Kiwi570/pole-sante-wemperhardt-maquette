/* Pôle Santé Wemperhardt : effets propres au client. Le socle gère l'ouverture, le voile, l'en-tête, le menu,
   les mesures et la bibliothèque d'effets (lignes, cascade, rideau, parallaxe, zoom, trace, mots géants, plein écran…).
   Effets du plan (data-effet) : coeur-trace, arche, orientation, mosaique, chemin, numero, medaillon, aiguillage, journee. */
import { demarrer, versObjet, boucle, rafraichir, aller } from './socle/index.js?v=2';

const gsap = window.gsap;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const NB = ' ';

/* ---------- Heure de Wemperhardt et statut du secrétariat ---------- */
let H = null;
try { H = JSON.parse($('#donnees-horaires').textContent); } catch { H = null; }

function maintenantLieu() {
  const f = new Intl.DateTimeFormat('en-GB', { timeZone: (H && H.fuseau) || 'Europe/Luxembourg', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', weekday: 'short', hourCycle: 'h23' });
  const p = Object.fromEntries(f.formatToParts(new Date()).map((x) => [x.type, x.value]));
  const jour = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(p.weekday);
  return { iso: `${p.year}-${p.month}-${p.day}`, jour, min: (+p.hour % 24) * 60 + +p.minute, h: +p.hour % 24, m: +p.minute };
}
const enMin = (hhmm) => { const [h, m] = hhmm.split(':').map(Number); return h * 60 + m; };
const heureTexte = (min) => { const h = Math.floor(min / 60), m = min % 60; return m ? `${h}${NB}h${NB}${String(m).padStart(2, '0')}` : `${h}${NB}h`; };
const plusJours = (iso, n) => { const d = new Date(`${iso}T12:00:00Z`); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); };
const plages = (iso, jour) => (H.feries || []).includes(iso) ? [] : (H.semaine[String(jour)] || []);
const remplir = (s, v) => s.replace(/\{(\w+)\}/g, (_, k) => v[k] ?? '');

function statutDuMoment() {
  if (!H) return null;
  const t = maintenantLieu();
  const aujourdhui = plages(t.iso, t.jour);
  for (const [d, f] of aujourdhui) {
    const a = enMin(d), b = enMin(f);
    if (t.min >= a && t.min < b) {
      const reste = b - t.min;
      return { ouvert: true, texte: reste <= 30 ? remplir(H.textes.statutBientot, { minutes: reste }) : `${H.textes.statutOuvert} · ${remplir(H.textes.statutJusqua, { heure: heureTexte(b) })}` };
    }
    if (t.min < a) return { ouvert: false, texte: remplir(H.textes.statutPlusTard, { heure: heureTexte(a) }) };
  }
  const jours = H.textes.jours.split(',');
  for (let n = 1; n <= 12; n++) {
    const iso = plusJours(t.iso, n), jour = (t.jour + n) % 7, p = plages(iso, jour);
    if (p.length) {
      const heure = heureTexte(enMin(p[0][0]));
      return { ouvert: false, texte: n === 1 ? remplir(H.textes.statutDemain, { heure }) : remplir(H.textes.statutJour, { jour: jours[jour], heure }) };
    }
  }
  return null;
}

function majStatut() {
  const s = statutDuMoment();
  if (!s) return;
  $$('[data-statut]').forEach((el) => {
    const t = $('[data-statut-texte]', el);
    if (t && t.textContent !== s.texte) t.textContent = s.texte;
    el.classList.toggle('est-ouvert', s.ouvert);
  });
  const heure = $('[data-journee-heure]');
  if (heure) { const m = maintenantLieu(); heure.textContent = `${String(m.h).padStart(2, '0')}:${String(m.m).padStart(2, '0')}`; }
}

/* ---------- Entrée de la page : titre en lignes, textes, objets propres à chaque ouverture ---------- */
const hasard = (a, b) => a + Math.random() * (b - a);
function entreePage(tl, t) {
  const h1 = $('main h1[data-anime="gsap"]');
  if (h1) {
    tl.set(h1, { opacity: 1 }, t);
    tl.fromTo($$('.hl', h1), { yPercent: 112, y: 0 }, { yPercent: 0, y: 0, duration: 0.85, stagger: 0.11, ease: 'power3.out' }, t);
  }
  const autres = $$('main [data-anime="gsap"]').filter((e) => e !== h1);
  if (autres.length) tl.fromTo(autres, { opacity: 0, y: 18 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power3.out' }, t + 0.2);
  if ($('.hero-sceau')) tl.fromTo('.hero-sceau', { opacity: 0, scale: 0.2, rotate: -50 }, { opacity: 1, scale: 1, rotate: 0, duration: 0.7, ease: 'back.out(1.7)' }, t + 0.35);
  const tuiles = $$('.tuile');
  if (tuiles.length) {
    tl.fromTo(tuiles, { opacity: 0, x: () => hasard(-110, 110), y: () => hasard(-70, 70), rotate: () => hasard(-16, 16), scale: 0.6 },
      { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1, duration: 0.7, stagger: { each: 0.025, from: 'random' }, ease: 'power3.out' }, t - 0.1);
  }
  const chiffres = $$('.numero-chiffre');
  if (chiffres.length) tl.fromTo(chiffres, { opacity: 0, yPercent: -70 }, { opacity: 1, yPercent: 0, duration: 0.45, stagger: 0.025, ease: 'back.out(2.2)' }, t + 0.1);
  const traits404 = $$('.embleme--404 .embleme-cercle, .embleme--404 .embleme-trait');
  if (traits404.length) tl.fromTo(traits404, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.8, stagger: 0.1, ease: 'power2.inOut' }, t - 0.2);
  const med = $('.medaillon-media img');
  if (med) tl.fromTo(med, { scale: 1.18 }, { scale: 1, duration: 1, ease: 'power3.out' }, t);
  return tl;
}

/* ---------- Effets au défilement ---------- */
function effetsDefilement() {
  if (!gsap || !window.ScrollTrigger) return;
  /* coeur-trace : le cœur du logo se dessine en arrivant sur l'appel final. */
  $$('.appel-embleme').forEach((el) => {
    gsap.fromTo($$('.embleme-cercle, .embleme-trait', el), { strokeDashoffset: 1 }, {
      strokeDashoffset: 0, stagger: 0.12, ease: 'none',
      scrollTrigger: { trigger: el, start: 'top 90%', end: 'bottom 55%', scrub: 0.6 },
    });
  });
  /* arche : la photo d'équipe descend doucement, le sceau tourne. */
  const arche = $('.hero-arche');
  if (arche) {
    const st = { trigger: '.hero', start: 'top top', end: 'bottom top', scrub: 0.4 };
    gsap.fromTo(arche, { y: 0 }, { y: 70, ease: 'none', scrollTrigger: st });
    gsap.fromTo($('img', arche), { scale: 1 }, { scale: 1.08, ease: 'none', scrollTrigger: { ...st } });
    if ($('.hero-sceau .embleme')) gsap.fromTo('.hero-sceau .embleme', { rotate: 0 }, { rotate: 120, ease: 'none', scrollTrigger: { ...st } });
  }
  /* anneau du sceau : la phrase du pôle tourne doucement autour du cœur (seulement à l'écran). */
  const anneau = $('[data-anneau]');
  /* respiration : la photo d'équipe respire très doucement (seulement à l'écran). */
  const respire = $('.hero-arche picture');
  if (respire) boucle(respire, (dt, t) => { respire.style.scale = (1.025 + 0.025 * Math.sin(t * 0.55)).toFixed(4); });
  if (anneau) { let a = 0; boucle(anneau, (dt) => { a = (a + dt * 9) % 360; anneau.style.rotate = `${a.toFixed(2)}deg`; }); }
  /* orientation : la rangée des besoins s'ouvre quand la section arrive (zoom depuis la gauche, sans chevaucher le texte voisin). */
  if ($('.besoins')) gsap.fromTo('.besoins', { scale: 0.9 }, { scale: 1, ease: 'none', scrollTrigger: { trigger: '.pourqui', start: 'top bottom', end: 'top 30%', scrub: 0.5 } });
  /* mosaique : chaque colonne de visages glisse à sa vitesse. */
  const tuiles = $$('.tuile');
  if (tuiles.length) {
    const vitesses = [-14, 8, -6, 14];
    tuiles.forEach((tu, i) => gsap.fromTo(tu, { yPercent: 0 }, { yPercent: vitesses[i % 4], ease: 'none', scrollTrigger: { trigger: '.pros-tete', start: 'top top', end: 'bottom top', scrub: 0.5 } }));
  }
  /* chemin : le trait se remplit du parking jusqu'à la porte, les étapes s'allument. */
  const plein = $('.chemin-plein');
  if (plein) {
    gsap.fromTo(plein, { scaleY: 0 }, { scaleY: 1, ease: 'none', scrollTrigger: { trigger: '[data-chemin]', start: 'top 70%', end: 'bottom 60%', scrub: 0.5 } });
    $$('[data-etape]').forEach((e) => window.ScrollTrigger.create({ trigger: e, start: 'top 66%', end: 'max', toggleClass: { targets: e, className: 'atteinte' } }));
    $$('.etape-point').forEach((p) => gsap.fromTo(p, { scale: 0.7 }, { scale: 1, ease: 'back.out(2)', scrollTrigger: { trigger: p, start: 'top 80%', end: 'top 60%', scrub: 0.5 } }));
  }
  /* numero : le grand numéro se resserre doucement au défilement (jamais sur le titre voisin). */
  if ($('.numero')) gsap.fromTo('.numero', { scale: 1 }, { scale: 0.94, transformOrigin: '0% 50%', ease: 'none', scrollTrigger: { trigger: '.rdv-tete', start: 'top top', end: 'bottom top', scrub: 0.4 } });
  /* medaillon : la photo de l'entrée descend et pivote un peu. */
  if ($('.medaillon')) gsap.fromTo('.medaillon', { y: 0, rotate: 0 }, { y: 36, rotate: -3, ease: 'none', scrollTrigger: { trigger: '.pole-tete', start: 'top top', end: 'bottom top', scrub: 0.5 } });
  /* aiguillage : le panneau de réponse arrive avec la section. */
  if ($('.aiguillage')) gsap.fromTo('.aiguillage', { y: 50 }, { y: 0, ease: 'none', scrollTrigger: { trigger: '.qui', start: 'top bottom', end: 'top 25%', scrub: 0.5 } });
  /* visages : les visages de la fin de page glissent chacun à sa vitesse. */
  $$('.appel-visage').forEach((v, i) => gsap.fromTo(v, { yPercent: [10, -6, 14, -10, 6, -14][i % 6] }, { yPercent: 0, ease: 'none', scrollTrigger: { trigger: '.appel', start: 'top bottom', end: 'center center', scrub: 0.5 } }));
  /* journee : la plage d'ouverture se trace et l'aiguille rejoint l'heure de Wemperhardt. */
  const aiguille = $('[data-journee-aiguille]');
  if (aiguille) {
    const m = maintenantLieu();
    const angle = 180 + ((m.h * 60 + m.m) / 1440) * 360;
    const st = { trigger: '[data-journee]', start: 'top 85%', end: 'center 50%', scrub: 0.6 };
    gsap.fromTo('.journee-plage', { strokeDasharray: '0 1' }, { strokeDasharray: '0.3958 1', ease: 'none', scrollTrigger: st });
    gsap.fromTo(aiguille, { rotate: 180 }, { rotate: angle, ease: 'none', scrollTrigger: { ...st } });
  }
}

/* ---------- Orientation de l'accueil : les besoins font passer les bons portraits devant ---------- */
/* Déplacement en douceur (FLIP) : on mesure, on réordonne, puis chaque carte glisse de son ancienne place à la nouvelle. */
function glisserVersOrdre(liste, cartes, ordre) {
  const avant = new Map(cartes.map((c) => [c, c.getBoundingClientRect()]));
  ordre.forEach((c) => liste.appendChild(c));
  if (!gsap) return;
  cartes.forEach((c) => {
    const a = avant.get(c), b = c.getBoundingClientRect();
    const dx = a.left - b.left, dy = a.top - b.top;
    if (Math.abs(dx) > 1 || Math.abs(dy) > 1) gsap.fromTo(c, { x: dx, y: dy }, { x: 0, y: 0, duration: 0.6, ease: 'power3.inOut', overwrite: true });
  });
}

function orientation() {
  const o = $('[data-orientation]');
  if (!o) return;
  const boutons = $$('[data-besoin]', o), liste = $('[data-portraits]', o), compte = $('[data-orientation-compte]', o), barre = $('[data-besoins-barre]', o);
  const cartes = $$('.portrait', o);
  const initial = [...cartes];
  const guillemets = (s) => s.replace(/« /g, `«${NB}`).replace(/ »/g, `${NB}»`);
  boutons.forEach((b) => b.addEventListener('click', () => {
    const k = b.dataset.besoin;
    boutons.forEach((x) => x.setAttribute('aria-pressed', String(x === b)));
    const garde = (c) => k === 'tous' || c.dataset.besoins.split(' ').includes(k);
    const choisies = initial.filter(garde);
    cartes.forEach((c) => c.classList.toggle('allume', garde(c) && k !== 'tous'));
    o.classList.toggle('filtre-actif', k !== 'tous');
    compte.textContent = guillemets(k === 'tous' ? remplir(o.dataset.compteTous, { n: cartes.length }) : remplir(o.dataset.compteBesoin, { n: choisies.length, besoin: b.textContent.trim() }));
    glisserVersOrdre(liste, cartes, k === 'tous' ? initial : [...choisies, ...initial.filter((c) => !garde(c))]);
    b.scrollIntoView({ block: 'nearest', inline: 'center' });
    /* La réponse reste sous les yeux : la grille remonte juste sous la barre des besoins. */
    const haut = liste.getBoundingClientRect().top, bas = barre ? barre.getBoundingClientRect().bottom : 0;
    if (haut > innerHeight * 0.55 || haut < bas) aller(window.scrollY + haut - bas - 16);
  }));
  if (barre && 'IntersectionObserver' in window) {
    const repere = document.createElement('span');
    repere.setAttribute('aria-hidden', 'true');
    barre.before(repere);
    new IntersectionObserver(([e]) => barre.classList.toggle('est-collee', !e.isIntersecting && e.boundingClientRect.top < 0), { rootMargin: '-90px 0px 0px 0px' }).observe(repere);
  }
}

/* ---------- Portraits qui se retournent : les contacts au dos ---------- */
function portraits() {
  $$('.portrait-retourner').forEach((btn) => {
    const carte = btn.closest('.portrait'), dos = $('.face--dos', carte);
    const basculer = (ouvert) => {
      carte.classList.toggle('retourne', ouvert);
      btn.setAttribute('aria-expanded', String(ouvert));
      if (dos) dos.inert = !ouvert;
    };
    btn.addEventListener('click', () => {
      const ouvert = !carte.classList.contains('retourne');
      if (ouvert) $$('.portrait.retourne').forEach((x) => { if (x !== carte) { x.classList.remove('retourne'); const b2 = $('.portrait-retourner', x); b2 && b2.setAttribute('aria-expanded', 'false'); const d2 = $('.face--dos', x); if (d2) d2.inert = true; } });
      basculer(ouvert);
    });
    carte.addEventListener('keydown', (e) => { if (e.key === 'Escape' && carte.classList.contains('retourne')) { basculer(false); btn.focus(); } });
  });
}

/* ---------- Annuaire : domaines et recherche (accents, majuscules et pluriels ignorés) ---------- */
function annuaire() {
  const zone = $('[data-fiches]');
  if (!zone) return;
  const fiches = $$('.fiche', zone), boutons = $$('[data-domaine]'), champ = $('#cherche-pro');
  const compte = $('[data-annuaire-compte]'), vide = $('[data-annuaire-vide]');
  const norm = (s) => s.normalize('NFD').replace(/\p{Diacritic}/gu, '').toLowerCase().replace(/[-'’]/g, ' ').replace(/(\w)s\b/g, '$1').trim();
  let domaine = 'tous', q = '', minuterie = 0;
  const garde = (f) => (domaine === 'tous' || f.dataset.domaines.split(' ').includes(domaine)) && (!q || norm(f.dataset.texte).includes(q));
  function appliquer() {
    const partent = fiches.filter((f) => !f.hidden && !garde(f));
    partent.forEach((f) => f.classList.add('sort'));
    clearTimeout(minuterie);
    minuterie = setTimeout(() => {
      const arrivent = [];
      fiches.forEach((f) => { const v = garde(f); if (v && f.hidden) arrivent.push(f); f.hidden = !v; f.classList.remove('sort'); });
      const n = fiches.filter((f) => !f.hidden).length;
      compte.textContent = n === 1 ? compte.dataset.modeleUn : remplir(compte.dataset.modele, { n });
      vide.hidden = n > 0;
      rafraichir();
      if (gsap && arrivent.length) gsap.fromTo(arrivent, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35, stagger: 0.03, ease: 'power2.out' });
      const haut = $('#annuaire');
      if (haut && haut.getBoundingClientRect().top < 0 && zone.getBoundingClientRect().bottom < innerHeight * 0.5) window.scrollTo({ top: window.scrollY + haut.getBoundingClientRect().top, behavior: 'instant' });
    }, partent.length ? 180 : 0);
  }
  boutons.forEach((b) => b.addEventListener('click', () => { domaine = b.dataset.domaine; boutons.forEach((x) => x.setAttribute('aria-pressed', String(x === b))); appliquer(); }));
  if (champ) {
    champ.addEventListener('input', () => { q = norm(champ.value); appliquer(); });
    champ.form && champ.form.addEventListener('submit', (e) => e.preventDefault());
  }
  const tout = $('[data-tout-afficher]');
  if (tout) tout.addEventListener('click', () => { domaine = 'tous'; q = ''; if (champ) champ.value = ''; boutons.forEach((x, i) => x.setAttribute('aria-pressed', String(i === 0))); appliquer(); });
}

/* ---------- Qui appeler ? (préréglé par ?pro=) et demande de rappel ---------- */
function aiguillage() {
  const liste = $('[data-qui-liste]');
  if (!liste) return;
  const boutons = $$('[data-pro]', liste), cartes = $$('[data-carte-pro]'), vide = $('[data-aiguillage-vide]'), choixRappel = $('#r-pro');
  const panneau = $('[data-aiguillage]'), place = panneau && panneau.parentElement, suivant = panneau && panneau.nextElementSibling;
  const telephone = window.matchMedia('(max-width: 760px)');
  telephone.addEventListener('change', () => { if (!telephone.matches && panneau && panneau.parentElement !== place) { place.insertBefore(panneau, suivant); rafraichir(); } });
  function choisir(slug, animer = true) {
    const carte = cartes.find((c) => c.dataset.cartePro === slug);
    if (!carte) return;
    boutons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.pro === slug)));
    cartes.forEach((c) => { c.hidden = c !== carte; });
    if (vide) vide.hidden = true;
    if (choixRappel) choixRappel.value = slug;
    /* Téléphone : la réponse s'ouvre sous le nom touché ; ordinateur : elle reste à côté de la liste. */
    const bouton = boutons.find((b) => b.dataset.pro === slug);
    if (telephone.matches && bouton) { bouton.after(panneau); if (animer) requestAnimationFrame(() => panneau.scrollIntoView({ block: 'nearest', behavior: 'smooth' })); }
    rafraichir();
    if (animer && gsap) gsap.fromTo(carte, { opacity: 0, x: 24 }, { opacity: 1, x: 0, duration: 0.45, ease: 'power3.out' });
  }
  boutons.forEach((b) => b.addEventListener('click', () => choisir(b.dataset.pro)));
  const pro = new URLSearchParams(location.search).get('pro');
  if (pro) choisir(pro, false);
  $$('[data-rappel-pro]').forEach((a) => a.addEventListener('click', () => { if (choixRappel) choixRappel.value = a.dataset.rappelPro; }));
}

demarrer({
  preparer() {
    majStatut();
    setInterval(majStatut, 60000);
    orientation();
    portraits();
    annuaire();
    aiguillage();
    effetsDefilement();
  },
  /* Intro (moins de 3 s) : le cœur du logo se trace, bat une fois, glisse jusqu'à l'objet d'ouverture
     de la page (photo d'équipe, mosaïque, médaillon, secrétaire) et le panneau s'ouvre depuis lui. */
  jouer() {
    if (!gsap) return null;
    const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
    tl.fromTo($$('.embleme--intro .embleme-cercle, .embleme--intro .embleme-trait'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.7, stagger: 0.09, ease: 'power2.inOut' }, 0);
    tl.fromTo('.ouverture-nom, .ouverture-ligne', { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.08 }, 0.15);
    tl.to('.ouverture-objet .embleme', { scale: 1.1, duration: 0.16, yoyo: true, repeat: 1, ease: 'power1.inOut', transformOrigin: '50% 50%' }, 0.8);
    tl.to('.ouverture-nom, .ouverture-ligne', { opacity: 0, duration: 0.22 }, 0.92);
    versObjet(tl, { a: 1.0 });
    entreePage(tl, 1.5);
    return tl;
  },
  etatFinal() {
    if (!gsap) return;
    $$('main [data-anime="gsap"]').forEach((el) => el.classList.add('vu'));
    gsap.set('main [data-anime="gsap"]', { opacity: 1, y: 0 });
    gsap.set('.hl', { yPercent: 0, y: 0 });
    gsap.set('.tuile', { opacity: 1, x: 0, y: 0, rotate: 0, scale: 1 });
    gsap.set('.numero-chiffre', { opacity: 1, yPercent: 0 });
    gsap.set('.hero-sceau', { opacity: 1, scale: 1, rotate: 0 });
    gsap.set('.embleme--404 .embleme-cercle, .embleme--404 .embleme-trait', { strokeDashoffset: 0 });
    gsap.set('.medaillon-media img', { scale: 1 });
  },
  arrivee() {
    if (!gsap) return;
    entreePage(gsap.timeline({ defaults: { ease: 'power3.out' } }), 0.12);
  },
});
