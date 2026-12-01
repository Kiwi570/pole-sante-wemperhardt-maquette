/* Le pôle : ouverture plein cadre (mur sauge) avec la photo de l'entrée en médaillon, fonctionnement en quatre cartes,
   laboratoire à la même entrée, accessibilité (pictogrammes qui se tracent), « Votre santé, notre priorité »,
   l'équipe qui s'ouvre en plein écran, appel final. */
import { html } from '../../outils/gabarit.mjs';
import { appelFinal, picto } from '../gabarits/commun.mjs';

export const page = { cle: 'le-pole', fichier: 'le-pole', imagePartage: 'entree-800.webp' };

const ICONES_F = ['rdv', 'domicile', 'secretariat', 'metiers'];
const ICONES_A = { a1: 'ascenseur', a2: 'escalier', a3: 'parking' };

export default (c) => html`
<section class="pole-tete" id="debut">
  ${c.media({ nom: 'grok/pole-ouverture', alt: '', cadrage: '60% 50%', priorite: true, classe: 'pole-fond', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
  <div class="conteneur pole-tete-grille">
    <div class="pole-tete-texte">
      <p class="surtitre">${c.t('pole.tete.surtitre')}</p>
      <h1 class="titre-xl" data-anime="gsap"><span class="hl-m"><span class="hl">${c.t('pole.tete.titre1')}</span></span><span class="hl-m"><span class="hl"><em>${c.t('pole.tete.titre2a')}</em> ${c.t('pole.tete.titre2b')}</span></span></h1>
      <p class="chapo masque-ecran-bas" data-anime="gsap">${c.t('pole.tete.texte')}</p>
      <p class="hero-actions" data-anime="gsap">
        <a class="bouton" href="#acces" data-action-principale data-survol="magnetique">${c.t('pole.tete.action')}</a>
        <span class="info-pastille" data-info-cle>${c.t('pole.tete.info')}</span>
      </p>
    </div>
    <div class="medaillon" data-medaillon data-effet="medaillon">
      ${c.media({ nom: 'entree', alt: c.s('pole.tete.alt'), cadrage: '44% 40%', priorite: true, classe: 'medaillon-media', sizes: '(max-width: 760px) 60vw, 30vw', attrs: 'data-iris-centre' })}
    </div>
  </div>
</section>

<section class="fonctionnement" id="fonctionnement">
  <div class="conteneur">
    <div class="tete-section">
      <p class="surtitre">${c.t('pole.fonctionnement.surtitre')}</p>
      <h2 class="titre-l" data-anime="lignes">${c.t('pole.fonctionnement.titre')}</h2>
    </div>
    <ol class="cartes-4">
      ${[1, 2, 3, 4].map((n) => html`<li class="carte-f"><span class="carte-f-tete" aria-hidden="true"><span class="carte-f-n">0${n}</span>${picto(ICONES_F[n - 1], { classe: 'carte-f-picto' })}</span><h3>${c.t(`pole.fonctionnement.c${n}titre`)}</h3><p>${c.t(`pole.fonctionnement.c${n}texte`)}</p></li>`)}
    </ol>
  </div>
</section>

<section class="analyses" id="analyses">
  <div class="conteneur duo">
    ${c.media({ nom: 'grok/pole-analyses', alt: c.s('pole.analyses.alt'), cadrage: '50% 55%', classe: 'duo-media', sizes: '(max-width: 760px) 92vw, 46vw', attrs: 'data-anime="rideau"' })}
    <div class="duo-texte">
      <p class="surtitre">${c.t('pole.analyses.surtitre')}</p>
      <h2 class="titre-l" data-anime="lignes">${c.t('pole.analyses.titre1')} <em>${c.t('pole.analyses.titre2')}</em></h2>
      <p class="chapo">${c.t('pole.analyses.texte')}</p>
    </div>
  </div>
</section>

<section class="acces-pole" id="acces">
  <div class="conteneur">
    <div class="tete-section tete-section--centre">
      <p class="surtitre">${c.t('pole.acces.surtitre')}</p>
      <h2 class="titre-l" data-anime="lignes">${c.t('pole.acces.titre')}</h2>
    </div>
    <ul class="pictos">
      ${['a1', 'a2', 'a3'].map((k) => html`<li class="picto">${picto(ICONES_A[k])}<h3>${c.t(`pole.acces.${k}titre`)}</h3><p>${c.t(`pole.acces.${k}texte`)}</p></li>`)}
    </ul>
    <p class="centre">${c.lien('rendez-vous', { ancre: 'acces', classe: 'bouton bouton--contour', texte: c.t('pole.acces.lien') })}</p>
  </div>
</section>

<section class="priorite" id="priorite">
  <div class="conteneur duo duo--inverse">
    ${c.media({ nom: 'grok/pole-hygiene', alt: c.s('pole.priorite.alt'), cadrage: '50% 50%', classe: 'duo-media', sizes: '(max-width: 760px) 92vw, 46vw', attrs: 'data-fx="parallaxe"' })}
    <div class="duo-texte">
      <p class="surtitre">${c.t('pole.priorite.surtitre')}</p>
      <h2 class="titre-l" data-anime="lignes">${c.t('pole.priorite.titre1')} <em>${c.t('pole.priorite.titre2')}</em></h2>
      <p class="chapo">${c.t('pole.priorite.texte')}</p>
    </div>
  </div>
</section>

<section class="equipe-mobile" id="equipe-photo">
  <div class="conteneur">
    <p class="equipe-mobile-mots" aria-hidden="true"><em>${c.t('pole.equipe.mot1')}</em> ${c.t('pole.equipe.mot2')}</p>
    ${c.media({ nom: 'equipe-large', alt: c.s('pole.equipe.alt'), cadrage: '51% 50%', classe: 'equipe-mobile-media', sizes: '92vw', attrs: 'data-fx="zoom"', legende: c.t('pole.equipe.legende') })}
  </div>
</section>

<section class="equipe-ecran" id="equipe" data-fx="plein-ecran">
  <h2 class="visuellement-cache">${c.t('pole.equipe.titre')}</h2>
  <div class="equipe-collant" data-collant>
    ${c.media({ nom: 'equipe-large', alt: c.s('pole.equipe.alt'), cadrage: '51% 50%', classe: 'equipe-media', sizes: '100vw' })}
    <p class="equipe-mot equipe-mot--g" data-fx-ecarte="g" aria-hidden="true">${c.t('pole.equipe.mot1')}</p>
    <p class="equipe-mot equipe-mot--d" data-fx-ecarte="d" aria-hidden="true">${c.t('pole.equipe.mot2')}</p>
    <p class="equipe-legende" data-fx-apres>${c.t('pole.equipe.legende')}</p>
  </div>
</section>

${appelFinal(c, { type: 'trouver' })}
`;

