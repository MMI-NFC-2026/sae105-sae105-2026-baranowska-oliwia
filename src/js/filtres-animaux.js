// Page : /animaux.html.
// Modèle IA : ChatGPT (GPT-6). Prompt résumé : compléter la page Animaux
// avec les animaux du kit et les filtres par espèce et par âge.
// Prompt utilisateur : « pour le animaux.html tu peux completer les zone ou ya ecris " a completer" ».

const formulaireFiltres = document.getElementById('formulaire-filtres');
const filtres = new URLSearchParams(location.search);
const espece = filtres.get('espece') || '';
const age = filtres.get('age') || '';

const choixEspece = formulaireFiltres.elements.espece;
const choixAge = formulaireFiltres.elements.age;
choixEspece.value = espece;
choixAge.value = age;

let nombre = 0;
for (const carte of document.querySelectorAll('#liste-animaux .carte-animal')) {
  const correspond = (!choixEspece.value || carte.dataset.espece === choixEspece.value)
    && (!choixAge.value || carte.dataset.age === choixAge.value);
  carte.hidden = !correspond;
  nombre += Number(correspond);
}

const titreListe = document.getElementById('titre-liste');
if (nombre === 0) {
  titreListe.textContent = 'Aucun animal ne correspond à ces filtres';
} else if (nombre === 1) {
  titreListe.textContent = '1 animal à l’adoption';
} else {
  titreListe.textContent = nombre + ' animaux à l’adoption';
}
