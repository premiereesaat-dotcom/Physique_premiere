# Prisme · physique-chimie en première STD2A

Site statique (HTML, CSS, JavaScript), sans serveur ni compte élève.
Tous les fichiers sont à la racine : il n'y a aucun dossier.

## Mettre en ligne sur GitHub Pages
1. Sur l'ordinateur, **dézippe** le fichier zip (clic droit, « Extraire tout »). Ne dépose jamais le zip lui-même sur GitHub.
2. Crée un **nouveau** dépôt sur GitHub, séparé d'Escalera, d'Encre et de Compas, par exemple `physique` : bouton « New », coche « Public », puis « Create repository ».
3. Clique sur « uploading an existing file » (ou « Add file » → « Upload files »).
4. Sélectionne tous les fichiers extraits (14 fichiers) et glisse-les ensemble dans la fenêtre. Clique sur « Commit changes ».
5. Dans le dépôt : Settings → Pages → Source « Deploy from a branch », branche `main`, dossier `/ (root)`. Enregistre.
6. Après une ou deux minutes, le site est à l'adresse `https://<ton-identifiant>.github.io/physique/`.

## Les fichiers
- `index.html` : la page. Chaque module a sa propre adresse (`#peinture`, `#peinture-act-6`…), et `#test` ouvre le test de départ.
- `style.css` : la mise en page, dont le mode lecture plein écran des ateliers.
- `app.js` : le fonctionnement (quiz, cartes, tris, calculs guidés pas à pas, ateliers en mode lecture, progression, bouton « Respirer »).
- `plan.js` : la liste des douze modules, chacun avec l'atelier qui l'accompagne.
- `positionnement.js` : les 15 questions du test de départ.
- `svg.js` : les pictogrammes et le dessin d'accueil, écrits à la main en SVG.
- `manifest.json`, `sw.js`, `icone.svg`, `icone-192.png`, `icone-512.png`, `apple-touch-icon.png` : ce qui permet d'installer le site comme une appli et de l'utiliser sans réseau. L'icône est un prisme dessiné au trait ; les PNG en sont de simples copies à la bonne taille.
- `module-peinture.js` : le premier module, « Fabriquer une peinture ».

Les onze autres modules sont déjà annoncés sur l'accueil (« Bientôt ») et apparaîtront tout seuls dès que leur fichier sera déposé :
- Voir et faire voir des objets : `module-couleurs.js`, `module-lumiere.js`, `module-sources.js`, `module-photo.js`, `module-invisible.js`.
- Connaître et transformer les matériaux : `module-materiaux.js`, `module-carbone.js`, `module-polymeres.js`, `module-metaux.js`, `module-verres.js`, `module-innovants.js`.

La progression est enregistrée dans le navigateur de chaque élève (localStorage). Rien n'est bloqué : tous les modules sont ouverts, et chaque activité peut être passée.

## Le module « Fabriquer une peinture »
Onze activités : mémo sur les constituants, cartes, tri des ingrédients, association technique ↔ liant, mémo sur le séchage, quiz, **atelier tempera à l'œuf en mode lecture**, débrief de l'atelier, deux calculs guidés (adapter une recette, pourcentage de pigment) et un bilan (70 % pour valider).

## L'atelier en mode lecture, mains libres
1. Mains propres, l'élève lit le matériel et la sécurité, règle le rythme (normal, plus lent, très lent), le bip et la lecture à voix haute, puis touche « Lancer ».
2. Le téléphone se pose debout. Les étapes défilent seules en très gros caractères, avec une barre de temps ; les temps d'attente affichent un grand compte à rebours. L'écran reste allumé (sur les navigateurs qui le permettent).
3. **Un toucher n'importe où met en pause**, un deuxième reprend : le coude ou une phalange propre suffit.
4. À la fin, l'appli demande de se laver les mains ; un toucher ouvre le débrief.
5. Au vidéoprojecteur : espace = pause, flèches ou télécommande de présentation = étape suivante ou précédente, Échap = quitter.

## Les calculs guidés pas à pas
Même méthode que Compas : chaque calcul est découpé en petites cases, avec un schéma en couleurs (rouge le pigment, bleu le liant, vert le résultat, jaune le nombre par lequel on multiplie).
- palier 1 : flèches et couleurs, avec l'explication sur chaque flèche ;
- palier 2 : les couleurs restent, les flèches s'effacent ;
- palier 3 : l'élève écrit directement le résultat, et « Montre-moi la méthode » réaffiche le schéma.
Aux paliers 1 et 2 vient ensuite « Refais-le en entier maintenant », puis « Avec d'autres valeurs », et le bouton « Je valide : j'ai appris à faire ». Un bouton « Un coup de pouce » aide à chaque case, et après deux essais la réponse s'affiche : rien n'est bloquant.

## Ajouter un module plus tard
Chaque module est **un seul fichier** `module-<nom>.js`. Dans le dépôt GitHub : « Add file » → « Upload files », dépose le fichier, puis « Commit changes ». Les douze noms sont déjà prévus dans `plan.js` et `sw.js` : il n'y a rien d'autre à changer.

## Bon à savoir
- Après un dépôt sur GitHub, le site met quelques minutes à se mettre à jour en ligne.
- Sur le téléphone, l'installation de l'appli peut prendre de 2 à 10 minutes : ne pas relancer, rester connecté (wifi de préférence). Ce message est aussi affiché dans l'appli, sous les instructions d'installation.
- Quand tu mets un fichier à jour, les élèves voient la nouvelle version à la deuxième ouverture de l'appli.
- Pour tester sur ton ordinateur avant de mettre en ligne : double-clic sur `index.html`. Tout marche, sauf l'installation et le mode hors ligne, qui demandent l'adresse en https de GitHub Pages.
- Programme suivi : physique-chimie de première STD2A, BO spécial n° 1 du 22 janvier 2019 (aucune révision trouvée en décembre 2026).
