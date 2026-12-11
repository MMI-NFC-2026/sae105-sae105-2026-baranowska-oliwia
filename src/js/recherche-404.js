// Page : /404.html.
// Modèle IA : ChatGPT (GPT-6). Prompt résumé : compléter la page 404
// avec une recherche sur les pages du site et un retour vers l’accueil.
// Prompt utilisateur : « complete la page 404 ».

const formulaire = document.getElementById('recherche-site');
const champ = document.getElementById('terme-recherche');
const statut = document.getElementById('statut-recherche');
const liste = document.getElementById('pages-recherche');
const pages = liste.querySelectorAll('li');

function simplifier(texte) {
  return texte.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '');
}

formulaire.addEventListener('submit', (evenement) => {
  evenement.preventDefault();
  const mots = simplifier(champ.value).trim().split(/\s+/).filter(Boolean);

  if (mots.length === 0) {
    liste.hidden = true;
    statut.textContent = 'Saisissez un mot pour lancer la recherche.';
    return;
  }

  let total = 0;
  for (const page of pages) {
    const titreEtMots = simplifier(page.textContent + ' ' + page.dataset.mots);
    const correspond = mots.every((mot) => titreEtMots.includes(mot));
    page.hidden = !correspond;
    total += Number(correspond);
  }

  liste.hidden = total === 0;
  statut.textContent = total === 0
    ? 'Aucune page trouvée. Essayez un autre mot.'
    : total === 1 ? '1 page trouvée.' : `${total} pages trouvées.`;
});

liste.hidden = true;
formulaire.hidden = false;
