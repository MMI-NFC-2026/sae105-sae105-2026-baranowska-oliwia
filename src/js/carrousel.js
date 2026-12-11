// Pages : /index.html et /hector.html.
// Source : TD R112, carrousel horizontal avec flex, overflow et scroll snap.
// https://moodle.univ-fcomte.fr/mod/page/view.php?id=798831
// Modèle IA : ChatGPT (GPT-6). Prompt résumé : garder le carrousel d’Hector et
// ajouter celui des cartes de l’accueil avec les boutons Précédent et Suivant.
// Prompt utilisateur : « tu peux ajouter le carrousel, les commentaires ».

const pisteCarrousel = document.querySelector('.carrousel');
const commandesCarrousel = document.querySelector('.carrousel__boutons');
const [precedentCarrousel, suivantCarrousel] = commandesCarrousel.querySelectorAll('button');
const statutCarrousel = commandesCarrousel.querySelector('[role="status"]');
const nombreCartes = pisteCarrousel.children.length;

function positionCarrousel() {
  const page = Math.round(pisteCarrousel.scrollLeft / pisteCarrousel.clientWidth);
  return Math.max(0, Math.min(page, nombreCartes - 1));
}

function mettreAJourCarrousel() {
  const page = positionCarrousel();
  precedentCarrousel.setAttribute('aria-disabled', String(page === 0));
  suivantCarrousel.setAttribute('aria-disabled', String(page === nombreCartes - 1));

  const message = pisteCarrousel.dataset.libelle + ' ' + (page + 1) + ' sur ' + nombreCartes;
  if (statutCarrousel.textContent !== message) {
    statutCarrousel.textContent = message;
  }
}

function deplacerCarrousel(direction) {
  const destination = positionCarrousel() + direction;
  if (destination >= 0 && destination < nombreCartes) {
    pisteCarrousel.scrollTo({ left: destination * pisteCarrousel.clientWidth });
  }
}

precedentCarrousel.addEventListener('click', () => deplacerCarrousel(-1));
suivantCarrousel.addEventListener('click', () => deplacerCarrousel(1));

pisteCarrousel.classList.add('carrousel--actif');
pisteCarrousel.tabIndex = 0;
pisteCarrousel.addEventListener('scroll', mettreAJourCarrousel);
window.addEventListener('resize', mettreAJourCarrousel);
mettreAJourCarrousel();
commandesCarrousel.hidden = false;
