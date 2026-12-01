/* Page 404 aux couleurs du pôle : un mur sauge et une porte fermée (image générée), retour à l'accueil. */
import { html } from '../../outils/gabarit.mjs';
import { embleme } from '../gabarits/commun.mjs';

export const page = { cle: '404', fichier: '404', langues: ['fr'], partage: false };

export default (c) => html`
<section class="introuvable" id="debut">
  ${c.media({ nom: 'grok/page-404', alt: c.s('introuvable.alt'), cadrage: '62% 50%', priorite: true, classe: 'introuvable-fond', sizes: '100vw', attrs: 'data-fx="parallaxe" data-fx-force="6"' })}
  <div class="conteneur introuvable-texte">
    <span class="introuvable-embleme" data-effet="coeur-trace" data-iris-centre>${embleme({ classe: 'embleme--404' })}</span>
    <h1 class="titre-xl" data-anime="gsap"><span class="hl-m"><span class="hl">${c.t('introuvable.titre1')}</span></span><span class="hl-m"><span class="hl"><em>${c.t('introuvable.titre2')}</em></span></span></h1>
    <p class="chapo" data-anime="gsap">${c.t('introuvable.texte')}</p>
    <p class="hero-actions" data-anime="gsap">
      ${c.lien('accueil', { classe: 'bouton', texte: c.t('introuvable.retour'), attrs: 'data-action-principale' })}
      ${c.lien('professionnels', { classe: 'bouton bouton--contour', texte: c.t('introuvable.professionnels') })}
    </p>
  </div>
</section>
`;
