// Pages : /index.html, /animaux.html, /gaia.html, /hector.html, /le-refuge.html,
// /contact.html, /mentions-legales.html et /404.html.
// Modèle IA : ChatGPT (GPT-6). Prompt résumé : corriger l’en-tête et le menu
// qui s’affichaient différemment de la maquette dans Go Live.
// Le dialogue natif rend le fond inerte et permet de fermer le menu avec Échap.
// Prompt utilisateur : « y'a un truc qui va pas quand je vais sur le go live tout est bien juste pas le footer et le header avec le menu et tout genre c'est pas comme sur figma, regard ».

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
