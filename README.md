# Prisme · physique-chimie en première STD2A

Site statique (HTML, CSS, JavaScript), sans serveur ni compte élève.
Tous les fichiers sont à la racine : il n'y a aucun dossier.

## Mettre en ligne sur GitHub Pages
1. Sur l'ordinateur, **dézippe** le fichier zip (clic droit, « Extraire tout »). Ne dépose jamais le zip lui-même sur GitHub.
2. Crée un **nouveau** dépôt sur GitHub, séparé d'Escalera, d'Encre et de Compas, par exemple `physique` : bouton « New », coche « Public », puis « Create repository ».
3. Clique sur « uploading an existing file » (ou « Add file » → « Upload files »).
4. Sélectionne tous les fichiers extraits (25 fichiers) et glisse-les ensemble dans la fenêtre. Clique sur « Commit changes ».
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
- Les douze modules, un fichier chacun, avec leurs propres dessins et leur atelier en mode lecture :
  - Voir et faire voir des objets : `module-peinture.js` (tempera à l'œuf), `module-couleurs.js` (ombres colorées), `module-lumiere.js` (dessin à double lecture), `module-sources.js` (une peinture sous trois lampes), `module-photo.js` (chambre noire), `module-invisible.js` (jouer au restaurateur).
  - Connaître et transformer les matériaux : `module-materiaux.js` (boîte d'échantillons), `module-carbone.js` (sculpture moléculaire), `module-polymeres.js` (bioplastique), `module-metaux.js` (gravure à l'eau-forte), `module-verres.js` (vitrail en sucre), `module-innovants.js` (pont de papier).

La progression est enregistrée dans le navigateur de chaque élève (localStorage). Rien n'est bloqué : tous les modules sont ouverts, et chaque activité peut être passée.

## Ce que contient chaque module
Un ou deux mémos avec schémas, des cartes, un tri ou une association, un quiz, l'**atelier en mode lecture**, un débrief de l'atelier, un calcul guidé pas à pas (sauf « L'appareil photo » et « Voir sous la peinture », qui n'ont pas de calcul au programme) et un bilan (70 % pour valider).

Les calculs guidés : doser une recette et pourcentage de pigment (peinture), facteur de pureté (couleurs), éclairement en lux (lumière), efficacité lumineuse (lampes), masse volumique (matériaux), hydrogènes d'un alcane (carbone), indice de polymérisation (plastiques), équilibrer une oxydoréduction (métaux), recette d'un verre (verres), score pondéré d'un matériau (composites).

## L'atelier en mode lecture, mains libres
1. Mains propres, l'élève lit le matériel et la sécurité, règle le rythme (normal, plus lent, très lent), le bip et la lecture à voix haute, puis touche « Lancer ».
2. Le téléphone se pose debout. Les étapes défilent seules en très gros caractères, avec une barre de temps ; les temps d'attente affichent un grand compte à rebours. L'écran reste allumé (sur les navigateurs qui le permettent).
3. **Un toucher n'importe où met en pause**, un deuxième reprend : le coude ou une phalange propre suffit.
4. À la fin, l'appli demande de se laver les mains ; un toucher ouvre le débrief.
5. Au vidéoprojecteur : espace = pause, flèches ou télécommande de présentation = étape suivante ou précédente, Échap = quitter.

## Les calculs guidés pas à pas
Même méthode que Compas : chaque calcul est découpé en petites cases, avec un schéma en couleurs (rouge et bleu pour les données, vert pour le résultat, jaune pour le nombre intermédiaire).
- palier 1 : flèches et couleurs, avec l'explication sur chaque flèche ;
- palier 2 : les couleurs restent, les flèches s'effacent ;
- palier 3 : l'élève écrit directement le résultat, et « Montre-moi la méthode » réaffiche le schéma.
Aux paliers 1 et 2 vient ensuite « Refais-le en entier maintenant », puis « Avec d'autres valeurs », et le bouton « Je valide : j'ai appris à faire ». Un bouton « Un coup de pouce » aide à chaque case, et après deux essais la réponse s'affiche : rien n'est bloquant.

## Mettre à jour
Chaque module est **un seul fichier** `module-<nom>.js`. Dans le dépôt GitHub : « Add file » → « Upload files », dépose le ou les fichiers, puis « Commit changes ». GitHub remplace les anciens, la progression des élèves est conservée.

## Historique des mises à jour
- Première version : le socle et le module « Fabriquer une peinture ».
- Les onze autres modules et le prisme redessiné (le rayon entre exactement sur la face du prisme) : ajouter les onze `module-*.js`, et remplacer `svg.js`, `index.html`, `sw.js`, `icone.svg`, `icone-192.png`, `icone-512.png`, `apple-touch-icon.png` et `README.md`. Le plus simple : déposer tous les fichiers du zip.

## Bon à savoir
- Après un dépôt sur GitHub, le site met quelques minutes à se mettre à jour en ligne.
- Sur le téléphone, l'installation de l'appli peut prendre de 2 à 10 minutes : ne pas relancer, rester connecté (wifi de préférence). Ce message est aussi affiché dans l'appli, sous les instructions d'installation.
- Quand tu mets un fichier à jour, les élèves voient la nouvelle version à la deuxième ouverture de l'appli.
- Pour tester sur ton ordinateur avant de mettre en ligne : double-clic sur `index.html`. Tout marche, sauf l'installation et le mode hors ligne, qui demandent l'adresse en https de GitHub Pages.
- Programme suivi : physique-chimie de première STD2A, BO spécial n° 1 du 22 janvier 2019 (aucune révision trouvée en décembre 2026).
