/* Test de départ : une ou deux questions par module, sans calcul compliqué.
   Ce n'est pas une note : le test montre par où commencer. Chaque question renvoie au module qui aide le plus. */
window.POSITIONNEMENT = [
  { module: 'peinture', q: 'Dans la tempera, le jaune d\'œuf sert…', choix: ['à donner la couleur', 'à coller le pigment sur le support', 'à rendre la peinture plus liquide'], ok: 1 },
  { module: 'peinture', q: 'Une peinture à l\'huile sèche…', choix: ['parce que l\'eau s\'évapore', 'parce que l\'huile réagit avec l\'air', 'parce que l\'huile s\'évapore'], ok: 1 },
  { module: 'couleurs', q: 'Sur un écran, rouge + vert + bleu donnent…', choix: ['du noir', 'du marron', 'du blanc'], ok: 2 },
  { module: 'couleurs', q: 'En peinture, cyan + jaune donnent…', choix: ['du vert', 'du violet', 'du rouge'], ok: 0 },
  { module: 'lumiere', q: 'Quelle lumière décolore les œuvres exposées au soleil ?', choix: ['Les infrarouges', 'Les ultraviolets', 'La lumière rouge'], ok: 1 },
  { module: 'lumiere', q: 'L\'éclairement se mesure en…', choix: ['watts', 'lux', 'kelvins'], ok: 1 },
  { module: 'sources', q: 'Une lampe de 2 700 K donne une lumière…', choix: ['chaude, jaune', 'froide, bleutée', 'invisible'], ok: 0 },
  { module: 'photo', q: 'Pour un fond très flou en photo, on…', choix: ['ferme le diaphragme', 'ouvre grand le diaphragme', 'allonge le temps de pose'], ok: 1 },
  { module: 'invisible', q: 'Pour voir le dessin au carbone caché sous une peinture, on utilise…', choix: ['les infrarouges', 'une loupe', 'une lampe très forte'], ok: 0 },
  { module: 'materiaux', q: 'Une plaque de métal paraît plus froide qu\'une planche de bois à la même température, parce que…', choix: ['le métal est vraiment plus froid', 'le métal conduit mieux la chaleur', 'le bois produit de la chaleur'], ok: 1 },
  { module: 'carbone', q: 'Un atome de carbone fait toujours…', choix: ['2 liaisons', '3 liaisons', '4 liaisons'], ok: 2 },
  { module: 'polymeres', q: 'Un plastique qu\'on peut ramollir à la chaleur et remouler est…', choix: ['thermoplastique', 'thermodurcissable', 'biodégradable'], ok: 0 },
  { module: 'metaux', q: 'Le bronze est un mélange de…', choix: ['fer et carbone', 'cuivre et étain', 'cuivre et zinc'], ok: 1 },
  { module: 'verres', q: 'Le verre est fait surtout de…', choix: ['sable (silice)', 'calcaire', 'plastique'], ok: 0 },
  { module: 'innovants', q: 'Dans le papier mâché, le papier joue le rôle…', choix: ['de la matrice', 'du renfort', 'du pigment'], ok: 1 }
];
