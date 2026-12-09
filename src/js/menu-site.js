// Pages : /index.html, /animaux.html, /gaia.html, /hector.html,
// /le-refuge.html, /contact.html, /mentions-legales.html et /404.html.
// Aperçu : http://127.0.0.1:8765/index.html. Indiquer l’URL publiée au rendu.
// Aide ChatGPT (GPT-6) : « c'est pas comme sur figma, regard ».
// Le menu recouvre toute la page. Le dialogue natif rend le fond inerte,
// gère la touche Échap et conserve le focus dans le menu ouvert.
// https://developer.mozilla.org/fr/docs/Web/HTML/Reference/Elements/dialog

const boutonMenu = document.getElementById('ouvrir-menu-site');
const menuSite = document.getElementById('menu-site');

if (boutonMenu && menuSite && typeof menuSite.showModal === 'function') {
  boutonMenu.hidden = false;

  boutonMenu.addEventListener('click', () => {
    menuSite.showModal();
    boutonMenu.setAttribute('aria-expanded', 'true');
  });

  menuSite.addEventListener('close', () => {
    boutonMenu.setAttribute('aria-expanded', 'false');
    boutonMenu.focus();
  });
}
