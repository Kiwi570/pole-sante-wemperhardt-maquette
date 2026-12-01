/* Accueil : l'équipe dans l'arche (intro : le cœur du logo se trace puis s'ouvre sur la photo),
   orientation « Pour qui venez-vous ? » sur les douze portraits, trois façons de prendre rendez-vous,
   au cabinet ou à domicile, repères, chemin jusqu'à la porte, appel final. */
import { html } from '../../outils/gabarit.mjs';
import { embleme, statut, tel, appelFinal, moyens } from '../gabarits/commun.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'equipe-1280.webp' };

export default (c) => {
  const pros = c.donnees.professionnels;
  const besoins = c.donnees.besoins;
  return html`
<section class="hero" id="debut">
  <div class="hero-texte">
    <p class="surtitre hero-surtitre masque-ecran-tres-bas">${c.t('accueil.hero.surtitre')}</p>
    <h1 class="hero-titre titre-xl" data-anime="gsap"><span class="hl-m"><span class="hl">${c.t('accueil.hero.titre1')}</span></span><span class="hl-m"><span class="hl"><em>${c.t('accueil.hero.titre2a')}</em> ${c.t('accueil.hero.titre2b')}</span></span></h1>
    <p class="hero-chapo masque-ecran-bas" data-anime="gsap">${c.t('accueil.hero.texte')}</p>
    <p class="hero-actions" data-anime="gsap">
      <a class="bouton" href="tel:${c.site.contact.telephoneLien}" data-action-principale data-survol="magnetique">${c.t('accueil.hero.action')}</a>
      ${c.lien('professionnels', { classe: 'bouton bouton--contour', texte: c.t('accueil.hero.secondaire') })}
    </p>
    ${statut(c, { classe: 'hero-statut', attrs: 'data-info-cle data-anime="gsap"' })}
  </div>
  <div class="hero-visuel">
    ${c.media({ nom: 'equipe', alt: c.s('accueil.hero.alt'), cadrage: '51% 52%', priorite: true, classe: 'hero-arche', sizes: '(max-width: 760px) 92vw, 52vw', attrs: 'data-iris-centre data-effet="arche"' })}
    <span class="hero-sceau" aria-hidden="true" data-superpose>${embleme({ classe: 'embleme--sceau' })}<svg class="sceau-anneau" viewBox="0 0 200 200" data-anneau data-audit-ignorer><defs><path id="anneau-trace" d="M100,100 m-84,0 a84,84 0 1,1 168,0 a84,84 0 1,1 -168,0"/></defs><text><textPath href="#anneau-trace" textLength="520">${c.t('accueil.hero.anneau')}</textPath></text></svg></span>
  </div>
</section>

<section class="pourqui" id="pour-qui">
  <div class="ruban-geant" data-fx="mots-geants" aria-hidden="true" data-ruban data-visuel data-audit-ignorer>
    <p data-fx-rangee data-texte="${[1, 2, 3].map(() => c.s('accueil.ruban.ligne1')).join(' ')}"></p>
    <p data-fx-rangee data-sens="-1" data-texte="${[1, 2, 3].map(() => c.s('accueil.ruban.ligne2')).join(' ')}"></p>
  </div>
  <div class="conteneur">
    <div class="tete-section">
      <p class="surtitre">${c.t('accueil.pourqui.surtitre')}</p>
      <h2 class="titre-l" data-anime="lignes">${c.t('accueil.pourqui.titre1')} <em>${c.t('accueil.pourqui.titre2')}</em></h2>
      <p class="chapo">${c.t('accueil.pourqui.texte')}</p>
    </div>
    <div class="orientation" data-orientation data-compte-tous="${c.s('accueil.pourqui.compteTous')}" data-compte-besoin="${c.s('accueil.pourqui.compte')}">
      <div class="besoins-barre" data-besoins-barre>
        <div class="besoins" data-effet="orientation" role="group" aria-label="${c.s('accueil.pourqui.groupe')}">
          ${besoins.map((b, i) => html`<button type="button" class="besoin" data-besoin="${b.cle}" aria-pressed="${i === 0 ? 'true' : 'false'}">${b.libelle}</button>`)}
        </div>
        <p class="orientation-compte" aria-live="polite" data-orientation-compte>${c.t('accueil.pourqui.compteTous', { n: pros.length })}</p>
      </div>
      <p class="orientation-indice"><span class="indice-souris">${c.t('accueil.pourqui.indiceSouris')}</span><span class="indice-doigt">${c.t('accueil.pourqui.indice')}</span></p>
      <ul class="portraits" data-portraits data-anime="cascade">
        ${[...pros].sort((x, y) => x.rang - y.rang).map((p) => html`<li class="portrait" data-besoins="${p.besoins.join(' ')}" data-rang="${p.rang}">
          <div class="portrait-volet">
            <div class="face face--avant">
              ${c.media({ nom: p.image, alt: '', cadrage: p.cadrage, classe: 'portrait-media', sizes: '(max-width: 760px) 30vw, 200px' })}
              <p class="portrait-metier">${p.metier}</p>
              <p class="portrait-nom">${p.nom}</p>
              <span class="portrait-indice" aria-hidden="true">↻</span>
              ${c.lien('professionnels', { ancre: p.slug, classe: 'portrait-sansjs lien-fort', texte: c.t('accueil.pourqui.ficheContacts') })}
            </div>
            <div class="face face--dos" data-face="dos" id="dos-${p.slug}" inert>
              <p class="portrait-metier">${p.metier}</p>
              <p class="portrait-nom">${p.nom}</p>
              <p class="portrait-moyens">${moyens(c, p)}</p>
              ${c.lien('professionnels', { ancre: p.slug, classe: 'lien-fort portrait-fiche', texte: c.t('accueil.pourqui.fiche') })}
            </div>
          </div>
          <button type="button" class="portrait-retourner" aria-expanded="false" aria-controls="dos-${p.slug}" aria-label="${c.s('accueil.pourqui.retourner', { nom: p.nom })}" data-superpose></button>
        </li>`)}
      </ul>
      <p class="orientation-pied"><span class="orientation-note">${c.t('accueil.pourqui.note')}</span>${c.lien('professionnels', { ancre: 'annuaire', classe: 'bouton bouton--contour', texte: c.t('accueil.pourqui.tous') })}</p>
    </div>
  </div>
</section>

<section class="rdv" id="rendez-vous">
  <div class="conteneur rdv-grille">
    <div class="rdv-visuel">
      ${c.media({ nom: 'secretariat', alt: c.s('rdv.tete.alt'), cadrage: '55% 30%', classe: 'rdv-media', sizes: '(max-width: 760px) 92vw, 36vw', attrs: 'data-anime="rideau"', legende: c.t('accueil.rdv.legende') })}
    </div>
    <div class="rdv-texte">
      <p class="surtitre">${c.t('accueil.rdv.surtitre')}</p>
      <h2 class="titre-l" data-anime="lignes">${c.t('accueil.rdv.titre1')} <em>${c.t('accueil.rdv.titre2')}</em></h2>
      <p class="chapo">${c.t('accueil.rdv.texte')}</p>
      <ol class="voies" data-anime="cascade">
        <li class="voie"><span class="voie-n" aria-hidden="true">1</span><div><h3>${c.t('accueil.rdv.v1titre')}</h3><p>${c.t('accueil.rdv.v1texte')}</p><p><a class="lien-fort" href="tel:${c.site.contact.telephoneLien}">${tel(c.site.contact.telephone)}</a></p></div></li>
        <li class="voie"><span class="voie-n" aria-hidden="true">2</span><div><h3>${c.t('accueil.rdv.v2titre')}</h3><p>${c.t('accueil.rdv.v2texte')}</p><p>${c.lien('professionnels', { ancre: 'annuaire', classe: 'lien-fort', texte: c.t('accueil.rdv.v2lien') })}</p></div></li>
        <li class="voie"><span class="voie-n" aria-hidden="true">3</span><div><h3>${c.t('accueil.rdv.v3titre')}</h3><p>${c.t('accueil.rdv.v3texte')}</p><p>${c.lien('rendez-vous', { ancre: 'qui-appeler', classe: 'lien-fort', texte: c.t('accueil.rdv.v3lien') })}</p></div></li>
      </ol>
    </div>
  </div>
</section>

<section class="lieux" id="cabinet-ou-domicile">
  <div class="conteneur">
    <div class="tete-section tete-section--centre">
      <p class="surtitre">${c.t('accueil.lieux.surtitre')}</p>
      <h2 class="titre-l" data-anime="lignes">${c.t('accueil.lieux.titre1')} <em>${c.t('accueil.lieux.titre2')}</em></h2>
    </div>
    <div class="lieux-grille">
      <article class="lieu-carte">
        ${c.media({ nom: 'entree', alt: c.s('accueil.lieux.altCabinet'), cadrage: '44% 45%', classe: 'lieu-media', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-fx="zoom"' })}
        <h3>${c.t('accueil.lieux.cabinetTitre')}</h3>
        <p>${c.t('accueil.lieux.cabinetTexte')}</p>
      </article>
      <article class="lieu-carte lieu-carte--decale">
        ${c.media({ nom: 'grok/domicile', alt: c.s('accueil.lieux.altDomicile'), cadrage: '50% 50%', classe: 'lieu-media', sizes: '(max-width: 760px) 92vw, 40vw', attrs: 'data-fx="zoom"' })}
        <h3>${c.t('accueil.lieux.domicileTitre')}</h3>
        <p>${c.t('accueil.lieux.domicileTexte')}</p>
      </article>
    </div>
  </div>
</section>

<section class="reperes" id="reperes">
  <div class="conteneur">
    <h2 class="visuellement-cache">${c.t('accueil.chiffres.titre')}</h2>
    <ul class="reperes-liste" data-anime="cascade">
      ${c.donnees.chiffres.map((x) => html`<li class="repere"><p class="repere-valeur">${x.compteur ? html`<strong data-compteur="${x.valeur}">${x.valeur}</strong>` : html`<strong>${x.valeur}</strong>`}${x.unite ? html` <span>${x.unite}</span>` : ''}</p><p class="repere-libelle">${x.libelle}</p></li>`)}
    </ul>
  </div>
</section>

<section class="chemin" id="chemin">
  <div class="conteneur chemin-grille">
    <div class="chemin-tete">
      <p class="surtitre">${c.t('accueil.chemin.surtitre')}</p>
      <h2 class="titre-l" data-anime="lignes">${c.t('accueil.chemin.titre1')} <em>${c.t('accueil.chemin.titre2')}</em></h2>
      <p class="chapo">${c.t('accueil.chemin.texte')}</p>
      <p class="chemin-actions"><a class="bouton" href="${c.site.contact.itineraire}" target="_blank" rel="noopener">${c.t('accueil.chemin.itineraire')} <span class="visuellement-cache">(${c.t('commun.nouvelOnglet')})</span></a>${c.lien('rendez-vous', { ancre: 'acces', classe: 'bouton bouton--contour', texte: c.t('accueil.chemin.lien') })}</p>
      <a class="chemin-plan" href="/assets/images/plan-acces-960.webp" target="_blank" rel="noopener" data-sans-transition>
        ${c.media({ nom: 'plan-acces', alt: c.s('rdv.acces.planAlt'), classe: 'chemin-plan-media', sizes: '190px', attrs: 'data-fx="vitesse"' })}
        <span>${c.t('rdv.acces.plan')} <span class="visuellement-cache">(${c.t('commun.nouvelOnglet')})</span></span>
      </a>
    </div>
    <div class="chemin-etapes" data-chemin>
      <span class="chemin-rail" aria-hidden="true"></span><span class="chemin-plein" aria-hidden="true" data-effet="chemin"></span>
      <ol>
        ${[1, 2, 3, 4].map((n) => html`<li class="etape" data-etape><span class="etape-point" aria-hidden="true">${n}</span><h3>${c.t(`accueil.chemin.e${n}titre`)}</h3><p>${c.t(`accueil.chemin.e${n}texte`)}</p></li>`)}
      </ol>
    </div>
  </div>
</section>

${appelFinal(c, { type: 'secretariat' })}
`;
};
