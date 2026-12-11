# Notes de projet

Pour chaque section, note au fil de la semaine tes choix et tes difficultés : ce que tu as essayé, ce qui n’a pas marché, ce que tu as retenu. Quelques lignes suffisent, mais aucune section ne reste vide.

## La maquette

Je me suis appuyée sur la version mobile de Figma pour retrouver la place des titres, des photos et des boutons. J’ai choisi de retirer la légende du portrait d’Hector. La maquette a aussi évolué avec les demandes du client, avec le bloc de parrainage et les vues qui montrent les photos agrandies.

## Le HTML

J’ai avancé une page à la fois dans VS Code. J’ai gardé la même structure pour l’en-tête et le pied de page, puis adapté les titres et les sections au contenu de chaque page. En intégrant les photos, j’ai compris que le chemin écrit dans `src` doit correspondre au nom du fichier et à sa place dans le dossier `medias`.

## Le CSS

J’ai mis les styles communs dans `style.css` pour retrouver les mêmes couleurs et les mêmes boutons sur le site. Au début, le contenu de l’accueil s’affichait comme prévu, mais le menu et le pied de page étaient différents de Figma. En reprenant leurs règles communes, j’ai mieux compris comment une modification du CSS peut se répercuter sur plusieurs pages.

## Le défi de ma charte

Ma charte est « Minimal technique ». Sur l’accueil, le quadrillage est dessiné en CSS avec deux dégradés répétés, un dans chaque sens. J’ai utilisé `background-clip: text` pour mettre le dégradé violet et bleu-vert dans les lettres du titre. Le CSS prévoit aussi une couleur unie si le dégradé ne s’affiche pas ou si les couleurs forcées sont activées.

## L’accessibilité

J’ai retenu que les images doivent avoir une description quand elles apportent une information et que chaque champ du formulaire doit avoir un libellé. Le type des champs courriel et téléphone permet au mobile d’afficher un clavier adapté. Les vérifications avec ChatGPT ont aussi confirmé qu’on peut ouvrir une photo avec Entrée, fermer la fenêtre avec Échap et retrouver la photo avec le focus.

## Le poids des pages

Les photos sont en WebP et plusieurs images situées plus bas se chargent quand on s’en approche. Pour la vidéo du refuge, je voulais un clip court et sans parole. La vidéo utilisée dure environ 13 secondes et pèse 1,4 Mo. Le lecteur affiche d’abord une image d’aperçu pour éviter de charger la vidéo dès l’ouverture de la page.

## Le JavaScript

Les scripts sont regroupés dans `src/js`. J’ai compris qu’il y a deux interactions sur la fiche d’Hector. Les boutons sous la galerie font défiler ses deux photos, et un clic sur une photo ouvre une fenêtre avec ses propres boutons. Quand j’ai remarqué que les photos des cartes ne s’agrandissaient pas, j’ai demandé d’étendre le même script à l’accueil et à la liste des animaux. Les tests ont aussi vérifié que la fenêtre tient compte des filtres de la liste.

## L’IA
J’ai travaillé sur mon site dans VS Code, page par page. J’ai intégré les textes, les images et le CSS, puis j’ai regardé le résultat avec Go Live pour voir ce qui s’affichait correctement. J’ai aussi fait mes commits moi-même et pris des décisions sur la maquette. Par exemple, j’ai choisi d’enlever la légende du portrait d’Hector parce qu’elle ne m’apportait pas d’information utile.

Quand je bloquais ou que je voyais un écart avec Figma, j’ai demandé à ChatGPT de m’aider à comprendre ce qui posait problème, à corriger le code et à compléter les parties qui manquaient. Par exemple, j’avais collé le CSS dans style.css, mais je ne voyais pas le résultat attendu sur le menu et le pied de page. L’IA m’a aidée à comprendre où placer les règles communes et comment les réutiliser sur les autres pages.

Pour certaines demandes, ChatGPT a aussi écrit ou ajouté du code directement, notamment pour l’agrandissement des photos. Au début, le zoom était présent sur les fiches de Gaïa et d’Hector. En essayant le site, j’ai remarqué que les photos des cartes ne s’ouvraient pas. J’ai demandé d’étendre le zoom à toutes les photos d’animaux. Ça m’a aidée à comprendre qu’une interaction peut fonctionner sur une page et manquer sur une autre si le script ne cible pas les mêmes images.
