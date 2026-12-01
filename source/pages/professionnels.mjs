/* Professionnels : ouverture en mosaïque des visages qui se rangent, annuaire filtrable (domaines, recherche),
   une fiche par personne avec son propre lien (#slug), questions pratiques, appel final. */
import { html } from '../../outils/gabarit.mjs';
import { tel, appelFinal, moyens } from '../gabarits/commun.mjs';

export const page = { cle: 'professionnels', fichier: 'professionnels', imagePartage: 'equipe-1280.webp' };

export default (c) => {
  const pros = c.donnees.professionnels;
  const domaines = c.donnees.domaines;
  const secretaire = { slug: 'michele-heusdens', nom: c.s('professionnels.annuaire.secretariatNom'), metier: c.s('professionnels.annuaire.secretariatMetier') };
  return html`
<section class="pros-tete" id="debut">
  <div class="conteneur pros-tete-grille">
    <div class="pros-tete-texte">
      <p class="surtitre">${c.t('professionnels.tete.surtitre')}</p>
      <h1 class="titre-xl" data-anime="gsap"><span class="hl-m"><span class="hl">${c.t('professionnels.tete.titre1')}</span></span><span class="hl-m"><span class="hl"><em>${c.t('professionnels.tete.titre2')}</em></span></span></h1>
      <p class="chapo masque-ecran-bas" data-anime="gsap">${c.t('professionnels.tete.texte')}</p>
      <p class="hero-actions" data-anime="gsap">
        ${c.lien('rendez-vous', { classe: 'bouton', texte: c.t('professionnels.tete.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
        <a class="lien-fort" href="tel:${c.site.contact.telephoneLien}" data-info-cle>${c.t('commun.secretariat')} ${tel(c.site.contact.telephone)}</a>
      </p>
    </div>
    <div class="mosaique" data-mosaique data-iris-centre role="group" aria-label="${c.s('professionnels.tete.mosaique')}">
      ${[...pros].sort((x, y) => x.rang - y.rang).map((p, i) => html`<a class="tuile" style="--i:${i}" data-effet="mosaique" href="#${p.slug}" data-sans-transition aria-label="${p.nom}, ${p.metier}">${c.media({ nom: p.image, alt: '', cadrage: p.cadrage, classe: 'tuile-media', sizes: '(max-width: 760px) 22vw, 140px', priorite: i < 4 })}<span class="tuile-nom" aria-hidden="true"><b>${p.nom.replace(/^Dr /, '')}</b>${p.metier}</span></a>`)}
    </div>
  </div>
</section>

<section class="annuaire" id="annuaire">
  <div class="conteneur">
    <div class="annuaire-tete">
      <div>
        <h2 class="titre-l" data-anime="lignes">${c.t('professionnels.annuaire.titre')}</h2>
        <p class="chapo">${c.t('professionnels.annuaire.texte')}</p>
      </div>
      <form class="recherche" role="search" data-recherche>
        <label for="cherche-pro">${c.t('professionnels.annuaire.chercher')}</label>
        <input id="cherche-pro" type="search" name="q" placeholder="${c.s('professionnels.annuaire.exemple')}" autocomplete="off">
      </form>
    </div>
    <div class="filtres" role="group" aria-label="${c.s('professionnels.annuaire.domaines')}" data-filtres>
      ${domaines.map((d, i) => html`<button type="button" class="besoin" data-domaine="${d.cle}" aria-pressed="${i === 0 ? 'true' : 'false'}">${d.libelle}</button>`)}
    </div>
    <p class="orientation-compte" aria-live="polite" data-annuaire-compte data-modele="${c.s('professionnels.annuaire.compte')}" data-modele-un="${c.s('professionnels.annuaire.compteUn')}">${c.t('professionnels.annuaire.compte', { n: pros.length + 1 })}</p>
    <div class="fiches" data-fiches>
      ${pros.map((p) => html`<article class="fiche" id="${p.slug}" data-domaines="${p.domaines.join(' ')}" data-texte="${p.nom} ${p.metier}">
        ${c.media({ nom: p.image, alt: '', cadrage: p.cadrage, classe: 'fiche-media', sizes: '(max-width: 760px) 34vw, 180px' })}
        <div class="fiche-corps">
          <p class="fiche-metier">${p.metier}</p>
          <h3 class="fiche-nom">${p.nom}</h3>
          ${p.detail ? html`<p class="fiche-detail">${p.detail}</p>` : ''}
          <p class="fiche-moyens">${moyens(c, p)}</p>
          <p class="fiche-rdv">${c.lien('rendez-vous', { ancre: 'qui-appeler', params: `pro=${p.slug}`, classe: 'lien-fort', texte: c.t('professionnels.annuaire.rdv') })}</p>
        </div>
      </article>`)}
      <article class="fiche fiche--secretariat" id="${secretaire.slug}" data-domaines="secretariat" data-texte="${secretaire.nom} ${secretaire.metier}">
        ${c.media({ nom: 'secretariat', alt: '', cadrage: '55% 30%', classe: 'fiche-media', sizes: '(max-width: 760px) 34vw, 180px' })}
        <div class="fiche-corps">
          <p class="fiche-metier">${secretaire.metier}</p>
          <h3 class="fiche-nom">${secretaire.nom}</h3>
          <p class="fiche-detail">${c.t('professionnels.annuaire.secretariatDetail')}</p>
          <p class="fiche-moyens"><a class="moyen" href="tel:${c.site.contact.telephoneLien}"><span class="moyen-pic" aria-hidden="true">☏</span>${tel(c.site.contact.telephone)}</a></p>
        </div>
      </article>
    </div>
    <div class="annuaire-vide" data-annuaire-vide hidden>
      <p>${c.t('professionnels.annuaire.vide')}</p>
      <button type="button" class="bouton bouton--contour" data-tout-afficher>${c.t('professionnels.annuaire.toutAfficher')}</button>
    </div>
  </div>
</section>

<section class="questions" id="questions">
  <div class="conteneur questions-grille">
    <div class="questions-tete">
      <p class="surtitre">${c.t('professionnels.faq.surtitre')}</p>
      <h2 class="titre-l" data-anime="lignes">${c.t('professionnels.faq.titre')}</h2>
      <svg class="questions-trait" viewBox="0 0 300 40" preserveAspectRatio="none" aria-hidden="true" data-fx="trace"><path d="M4 30 C 70 6, 120 38, 180 18 S 270 8, 296 22" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>
      <a class="questions-plan" href="/assets/images/plan-acces-960.webp" target="_blank" rel="noopener" data-sans-transition>
        ${c.media({ nom: 'plan-acces', alt: c.s('rdv.acces.planAlt'), classe: 'questions-plan-media', sizes: '200px', attrs: 'data-fx="vitesse"' })}
        <span>${c.t('professionnels.faq.plan')} <span class="visuellement-cache">(${c.t('commun.nouvelOnglet')})</span></span>
      </a>
    </div>
    <div class="faq-liste" data-anime="cascade">
      ${c.donnees.faq.map((f) => html`<details class="faq-item"><summary>${f.q}</summary><p>${f.r}</p></details>`)}
    </div>
  </div>
</section>

${appelFinal(c, { type: 'venir' })}
`;
};
