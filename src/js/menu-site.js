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
