const galerie = document.getElementById('galerie-hector');
const commandes = document.querySelector('.carrousel-hector__boutons');
const [precedent, suivant] = commandes.querySelectorAll('button');
const statut = commandes.querySelector('[role="status"]');
const nombrePhotos = galerie.children.length;

function positionActuelle() {
  return Math.round(galerie.scrollLeft / galerie.clientWidth);
}

function mettreAJourCommandes() {
  const page = positionActuelle();
  precedent.setAttribute('aria-disabled', String(page === 0));
  suivant.setAttribute('aria-disabled', String(page === nombrePhotos - 1));
  const message = 'Photo ' + (page + 1) + ' sur ' + nombrePhotos;
  if (statut.textContent !== message) {
    statut.textContent = message;
  }
}

precedent.addEventListener('click', () => {
  if (positionActuelle() > 0) {
    galerie.scrollBy({ left: -galerie.clientWidth });
  }
});

suivant.addEventListener('click', () => {
  if (positionActuelle() < nombrePhotos - 1) {
    galerie.scrollBy({ left: galerie.clientWidth });
  }
});

galerie.classList.add('carrousel-hector--actif');
galerie.tabIndex = 0;
galerie.addEventListener('scroll', mettreAJourCommandes);
window.addEventListener('resize', mettreAJourCommandes);
mettreAJourCommandes();
commandes.hidden = false;
