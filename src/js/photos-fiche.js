// Pages : /index.html, /animaux.html, /gaia.html et /hector.html.
// Modèle IA : ChatGPT (GPT-6). Prompt résumé : ouvrir les photos en grand,
// avec la légende si elle existe, Précédent, Suivant et Fermer. Étendre
// ensuite le clic à toutes les photos d’animaux, y compris les cartes.
// Demande détaillée : ticket GitHub #3, « Voir les photos des animaux en grand ».
// Prompts utilisateur : « tu peux ajouter le src js photos fiches stp »
// et « mais non faut que ca fonctionne sur toutes les images d'animaux ».

const fenetrePhoto = document.querySelector('.photo-grande');
const figure = fenetrePhoto.querySelector('figure');
const legende = figure.querySelector('figcaption');
const commandesPhotos = fenetrePhoto.querySelector('.photo-grande__commandes');
const statutPhoto = fenetrePhoto.querySelector('.photo-grande__statut');
const imageAgrandie = document.createElement('img');

figure.prepend(imageAgrandie);

let photosAffichees = [];
let indexPhoto = 0;
let boutonOuverture;

function afficherPhoto(index) {
  indexPhoto = (index + photosAffichees.length) % photosAffichees.length;
  const photo = photosAffichees[indexPhoto];
  const legendeOrigine = photo.closest('figure')?.querySelector('figcaption');

  imageAgrandie.src = photo.currentSrc || photo.src;
  imageAgrandie.alt = photo.alt;
  legende.textContent = legendeOrigine?.textContent.trim() || '';
  legende.hidden = legende.textContent === '';
  statutPhoto.textContent = 'Photo ' + (indexPhoto + 1) + ' sur ' + photosAffichees.length;
}

function activerPhotos(selecteur) {
  const photos = Array.from(document.querySelectorAll(selecteur));

  photos.forEach(photo => {
    const bouton = document.createElement('button');
    bouton.type = 'button';
    bouton.className = 'ouvrir-photo';
    bouton.setAttribute('aria-label', 'Agrandir la photo : ' + photo.alt);
    bouton.setAttribute('aria-haspopup', 'dialog');

    photo.before(bouton);
    bouton.append(photo);

    bouton.addEventListener('click', () => {
      boutonOuverture = bouton;
      photosAffichees = photos.filter(image => !image.closest('[hidden]'));
      commandesPhotos.hidden = photosAffichees.length === 1;
      afficherPhoto(photosAffichees.indexOf(photo));
      fenetrePhoto.showModal();
    });
  });
}

activerPhotos('.fiche-animal__portrait img, .fiche-animal__galerie img');
activerPhotos('.accroche__photo, .carte-animal__photo');

fenetrePhoto.querySelector('.photo-grande__precedente').addEventListener('click', () => {
  afficherPhoto(indexPhoto - 1);
});

fenetrePhoto.querySelector('.photo-grande__suivante').addEventListener('click', () => {
  afficherPhoto(indexPhoto + 1);
});

fenetrePhoto.querySelector('.photo-grande__fermer').addEventListener('click', () => {
  fenetrePhoto.close();
});

fenetrePhoto.addEventListener('close', () => {
  boutonOuverture?.focus({ preventScroll: true });
});
