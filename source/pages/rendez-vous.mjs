/* Rendez-vous et accès : le numéro du secrétariat en très grand (il se compose chiffre par chiffre),
   « Qui appeler ? » (préréglé par ?pro=), demande de rappel simulée, horaires avec la journée du secrétariat
   et l'heure de Wemperhardt, accès, appel final. */
import { html } from '../../outils/gabarit.mjs';
import { statut, tel, moyens } from '../gabarits/commun.mjs';

export const page = { cle: 'rendez-vous', fichier: 'rendez-vous', imagePartage: 'secretariat-800.webp' };

export default (c) => {
  const pros = c.donnees.professionnels;
  const numero = c.site.contact.telephone;
  return html`
<section class="rdv-tete" id="debut">
  <div class="conteneur rdv-tete-grille">
    <div class="rdv-tete-texte">
      <p class="surtitre">${c.t('rdv.tete.surtitre')}</p>
      <h1 class="titre-l rdv-h1" data-anime="gsap"><span class="hl-m"><span class="hl">${c.t('rdv.tete.titre')}</span></span></h1>
      <a class="numero" href="tel:${c.site.contact.telephoneLien}" data-action-principale data-numero data-effet="numero" aria-label="${c.s('rdv.tete.numeroLibelle')}">${[...numero].map((ch) => ch === ' ' ? html`<span class="numero-espace"> </span>` : html`<span class="numero-chiffre">${ch}</span>`)}</a>
      <p class="chapo masque-ecran-bas" data-anime="gsap">${c.t('rdv.tete.texte')}</p>
      ${statut(c, { classe: 'hero-statut', attrs: 'data-info-cle data-anime="gsap"' })}
      <nav class="raccourcis" aria-label="${c.s('rdv.tete.raccourcis')}" data-anime="gsap">
        <a class="raccourci" href="#qui-appeler">${c.t('rdv.tete.lienQui')}</a>
        <a class="raccourci" href="#rappel">${c.t('rdv.tete.lienRappel')}</a>
        <a class="raccourci" href="#acces">${c.t('rdv.tete.lienAcces')}</a>
      </nav>
    </div>
    <div class="rdv-tete-visuel">
      ${c.media({ nom: 'secretariat', alt: c.s('rdv.tete.alt'), cadrage: '55% 30%', priorite: true, classe: 'rdv-tete-media', sizes: '(max-width: 760px) 70vw, 34vw', attrs: 'data-iris-centre data-fx="parallaxe" data-fx-force="6"', legende: c.t('rdv.tete.legende') })}
    </div>
  </div>
</section>

<section class="qui" id="qui-appeler">
  <div class="conteneur qui-grille">
    <div class="qui-tete">
      <p class="surtitre">${c.t('rdv.qui.surtitre')}</p>
      <h2 class="titre-l" data-anime="lignes">${c.t('rdv.qui.titre1')} <em>${c.t('rdv.qui.titre2')}</em></h2>
      <p class="chapo">${c.t('rdv.qui.texte')}</p>
      <div class="qui-liste" role="group" aria-label="${c.s('rdv.qui.choix')}" data-qui-liste>
        ${pros.map((p) => html`<button type="button" class="qui-nom" data-pro="${p.slug}" aria-pressed="false"><span>${p.nom}</span><small>${p.metier}</small></button>`)}
      </div>
    </div>
    <div class="aiguillage" data-aiguillage data-effet="aiguillage" aria-live="polite">
      <div class="aiguillage-vide" data-aiguillage-vide>
        <svg viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="50" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="4 7"/><path d="M40 62 L55 76 L82 46" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>
        <p>${c.t('rdv.qui.aucun')}</p>
      </div>
      ${pros.map((p) => html`<article class="aiguillage-carte" data-carte-pro="${p.slug}" hidden>
        ${c.media({ nom: p.image, alt: '', cadrage: p.cadrage, classe: 'aiguillage-media', sizes: '(max-width: 760px) 30vw, 160px' })}
        <div>
          <p class="fiche-metier">${p.metier}</p>
          <h3 class="fiche-nom">${p.nom}</h3>
          <p class="aiguillage-consigne">${p.secretariat ? c.t('rdv.qui.secretariat') : c.t('rdv.qui.direct')}${p.doctena ? html` ${c.t('rdv.qui.enLigne')}` : ''}</p>
          <p class="fiche-moyens">${moyens(c, p)}</p>
          <p><a class="lien-fort" href="#rappel" data-rappel-pro="${p.slug}">${c.t('rdv.qui.rappel')}</a></p>
        </div>
      </article>`)}
    </div>
  </div>
</section>

<section class="rappel" id="rappel">
  <div class="conteneur rappel-grille">
    <div class="rappel-tete">
      <p class="surtitre">${c.t('rdv.rappel.surtitre')}</p>
      <h2 class="titre-l" data-anime="lignes">${c.t('rdv.rappel.titre')}</h2>
      <p class="chapo">${c.t('rdv.rappel.texte')}</p>
      <svg class="rappel-dessin" viewBox="0 0 160 160" aria-hidden="true" data-fx="trace" data-visuel fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"><path d="M52 34 L66 34 L74 58 L62 68 C70 86 84 100 102 108 L112 96 L136 104 L136 118 C136 126 130 132 122 132 C78 130 40 92 38 48 C38 40 44 34 52 34 Z"/><path d="M104 22 C124 24 138 38 140 58"/><path d="M100 40 C112 42 120 50 122 62"/></svg>
    </div>
    <form class="formulaire carte-form" data-formulaire action="#" novalidate>
      <div class="champs-2">
        <div class="champ"><label for="r-prenom">${c.t('rdv.rappel.prenom')}</label><input id="r-prenom" name="prenom" autocomplete="given-name" required></div>
        <div class="champ"><label for="r-nom">${c.t('rdv.rappel.nom')}</label><input id="r-nom" name="nom" autocomplete="family-name" required></div>
      </div>
      <div class="champ"><label for="r-tel">${c.t('rdv.rappel.tel')}</label><input id="r-tel" name="tel" type="tel" autocomplete="tel" inputmode="tel" required></div>
      <div class="champ"><label for="r-pro">${c.t('rdv.rappel.pro')}</label>
        <select id="r-pro" name="pro"><option value="">${c.t('rdv.rappel.proIndifferent')}</option>${pros.map((p) => html`<option value="${p.slug}">${p.nom} · ${p.metier}</option>`)}</select></div>
      <fieldset class="champ choix">
        <legend>${c.t('rdv.rappel.moment')}</legend>
        <label><input type="radio" name="moment" value="matin"> ${c.t('rdv.rappel.matin')}</label>
        <label><input type="radio" name="moment" value="apres-midi"> ${c.t('rdv.rappel.apresMidi')}</label>
        <label><input type="radio" name="moment" value="indifferent" checked> ${c.t('rdv.rappel.indifferent')}</label>
      </fieldset>
      <div class="champ"><label for="r-message">${c.t('rdv.rappel.message')}</label><textarea id="r-message" name="message" rows="3" aria-describedby="r-aide"></textarea><p class="aide" id="r-aide">${c.t('rdv.rappel.messageAide')}</p></div>
      <p class="mention-donnees">${c.t('rdv.rappel.donnees')}</p>
      <button type="submit" class="bouton">${c.t('rdv.rappel.envoyer')}</button>
      <p class="aide">${c.t('rdv.rappel.simule')}</p>
      <p data-message-envoi role="status" tabindex="-1" hidden></p>
    </form>
  </div>
</section>

<section class="horaires" id="horaires">
  <div class="conteneur horaires-grille">
    <div>
      <p class="surtitre">${c.t('rdv.horaires.surtitre')}</p>
      <h2 class="titre-l" data-anime="lignes">${c.t('rdv.horaires.titre')}</h2>
      <dl class="horaires-liste">
        <dt>${c.t('rdv.horaires.secretariat')}</dt>
        <dd><span>${c.t('rdv.horaires.semaine')}</span> <strong>${c.t('rdv.horaires.plage')}</strong></dd>
      </dl>
      <p>${c.t('rdv.horaires.weekend')}</p>
      <p>${c.t('rdv.horaires.consultations')}</p>
    </div>
    <div class="journee" data-journee role="img" aria-label="${c.s('rdv.horaires.frise')}">
      <div class="journee-cadran">
        <svg viewBox="0 0 200 200" aria-hidden="true"><circle class="journee-fond" cx="100" cy="100" r="80" pathLength="1"/><circle class="journee-plage" cx="100" cy="100" r="80" pathLength="1"/></svg>
        <span class="journee-aiguille" data-journee-aiguille data-effet="journee" aria-hidden="true"></span>
        <p class="journee-heure" data-journee-heure aria-hidden="true">--:--</p>
        <span class="journee-repere journee-repere--0" aria-hidden="true">0 h</span><span class="journee-repere journee-repere--6" aria-hidden="true">6 h</span><span class="journee-repere journee-repere--12" aria-hidden="true">12 h</span><span class="journee-repere journee-repere--18" aria-hidden="true">18 h</span>
      </div>
      <div class="urgence-carte">
        <p class="urgence-112" aria-hidden="true">112</p>
        <p><strong>${c.t('rdv.horaires.urgence')}</strong><br>${c.t('rdv.horaires.urgenceTexte')}</p>
      </div>
    </div>
  </div>
</section>

<section class="acces" id="acces">
  <div class="conteneur acces-grille">
    <div class="acces-texte">
      <p class="surtitre">${c.t('rdv.acces.surtitre')}</p>
      <h2 class="titre-l" data-anime="lignes">${c.t('rdv.acces.titre1')} <em>${c.t('rdv.acces.titre2')}</em></h2>
      <p class="chapo">${c.t('rdv.acces.texte')}</p>
      <p class="acces-actions">
        <a class="bouton" href="${c.site.contact.itineraire}" target="_blank" rel="noopener">${c.t('commun.itineraire')} <span class="visuellement-cache">(${c.t('commun.nouvelOnglet')})</span></a>
        <a class="bouton bouton--contour" href="tel:${c.site.contact.telephoneLien}">${tel(c.site.contact.telephone)}</a>
      </p>
      <p class="acces-email">${c.t('rdv.acces.email')} <a href="mailto:${c.site.contact.email}">${c.site.contact.email}</a></p>
    </div>
    <div class="acces-visuels">
      ${c.media({ nom: 'entree', alt: c.s('pole.tete.alt'), cadrage: '44% 40%', classe: 'acces-entree', sizes: '(max-width: 760px) 56vw, 26vw', attrs: 'data-fx="parallaxe"' })}
      <a class="acces-plan" href="/assets/images/plan-acces-960.webp" target="_blank" rel="noopener" data-sans-transition>
        ${c.media({ nom: 'plan-acces', alt: c.s('rdv.acces.planAlt'), cadrage: '50% 50%', classe: 'acces-plan-media', sizes: '(max-width: 760px) 40vw, 16vw', attrs: 'data-fx="vitesse"' })}
        <span>${c.t('rdv.acces.plan')} <span class="visuellement-cache">(${c.t('commun.nouvelOnglet')})</span></span>
      </a>
    </div>
  </div>
</section>

`;
};
