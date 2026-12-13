/* Module — L'appareil photo (thème « Voir et faire voir des objets », entrée « Produire des images photographiques »).
   Capacités du BO : position, taille et sens de l'image d'un objet par une lentille convergente (graphiquement) ;
   schéma d'un reflex ; œil réduit et appareil photo ; téléobjectif et grand-angle ; réglages (tirage, temps de pose, ouverture) ;
   photographie numérique et argentique. */
window.MODULES = window.MODULES || {};
(function () {
  const f1 = v => Math.round(v * 10) / 10;
  /* Construction de l'image par une lentille convergente, tracée à la main avec les trois rayons particuliers.
     d = distance objet-lentille, en distances focales (d > 1 : image réelle et renversée). */
  const lentille = (d, opts = {}) => {
    const O = 190, Y0 = 110, f = 34, h = 40;
    const xa = O - d * f, oa = d * f * f / (d * f - f), xi = O + oa, hi = -h * oa / (d * f);
    const B = [xa, Y0 - h], Bi = [xi, Y0 - hi];
    const seg = (p, q, cls) => `<path class="${cls}" d="M${f1(p[0])} ${f1(p[1])}L${f1(q[0])} ${f1(q[1])}"/>`;
    let s = `<path class="axe" d="M4 ${Y0}H336"/>`;
    s += `<path class="t e" d="M${O} 22V198M${O - 6} 30l6-8 6 8M${O - 6} 190l6 8 6-8"/>`;
    s += `<circle class="pt e" cx="${O - f}" cy="${Y0}" r="3"/><circle class="pt e" cx="${O + f}" cy="${Y0}" r="3"/><text class="gd c" x="${O - f}" y="${Y0 + 16}">F</text><text class="gd c" x="${O + f}" y="${Y0 + 16}">F'</text><text class="gd c" x="${O + 8}" y="${Y0 + 16}">O</text>`;
    s += `<path class="t" d="M${f1(xa)} ${Y0}V${Y0 - h}M${f1(xa) - 5} ${Y0 - h + 8}l5-8 5 8" stroke-width="3"/><text class="et c" x="${f1(xa)}" y="${Y0 - h - 6}">objet</text>`;
    if (opts.rayons !== false) {
      s += seg(B, [O, Y0 - h], 't b') + seg([O, Y0 - h], Bi, 't b');
      s += seg(B, Bi, 't b');
      s += seg(B, [O, Bi[1]], 't b') + seg([O, Bi[1]], Bi, 't b');
    }
    if (xi < 336) s += `<path class="t" d="M${f1(xi)} ${Y0}V${f1(Bi[1])}" stroke-width="3"/><path class="t" d="M${f1(xi) - 5} ${f1(Bi[1]) - 8}l5 8 5-8" stroke-width="3"/><text class="et c" x="${f1(Math.min(xi, 316))}" y="${f1(Math.min(Bi[1] + 18, 214))}">image</text>`;
    return `<svg viewBox="0 0 340 220" class="graphe" role="img" aria-label="Construction de l'image d'un objet par une lentille convergente">${s}</svg>`;
  };
  /* Un reflex vu en coupe, dessiné au trait, avec ses six pièces numérotées. */
  const reflex = () => `<svg viewBox="0 0 340 224" class="graphe" role="img" aria-label="Schéma d'un appareil reflex en coupe">
      <path class="t" d="M100 70H290V190H100z"/><path class="t" d="M150 70L175 30H215L240 70"/>
      <path class="t" d="M20 95H100V165H20z"/><path class="t e" d="M34 100c-8 15-8 45 0 60M54 100c8 15 8 45 0 60"/>
      <path class="t b" d="M72 100V118M72 142V160"/>
      <path class="t" d="M150 160L210 100" stroke-width="3"/>
      <path class="t" d="M262 90V180" stroke-width="3"/><path class="t b" d="M276 88V182" stroke-width="5"/>
      <path class="t" d="M240 50h40"/>
      <path class="t" d="M4 130H180L180 130" stroke-dasharray="4 4"/><path class="t" d="M180 130V48" stroke-dasharray="4 4"/>
      <g class="et"><text x="34" y="90">1</text><text x="66" y="90">2</text><text x="160" y="185">3</text><text x="190" y="24">4</text><text x="256" y="84">5</text><text x="282" y="84">6</text></g>
      <text class="gd" x="4" y="204">1 objectif · 2 diaphragme · 3 miroir</text><text class="gd" x="4" y="218">4 prisme · 5 obturateur · 6 capteur</text>
    </svg>`;

  window.MODULES['photo'] = {
    intro: 'Un appareil photo, c\'est un œil en boîte : une **lentille** qui forme une image, un **capteur** qui l\'enregistre, et trois réglages qui changent tout. Ce module te fait construire l\'image d\'une lentille, choisir le bon réglage pour l\'effet voulu, et fabriquer une **chambre noire** comme les peintres d\'autrefois.',
    activites: [
      { id: 'lentille', type: 'lecon', titre: 'La lentille forme une image',
        consigne: 'Une loupe, un objectif, le cristallin de ton œil : tous sont des lentilles convergentes.',
        blocs: [
          { titre: 'Une image renversée', fig: () => lentille(2.6),
            texte: 'Une **lentille convergente** (plus épaisse au centre) fait converger la lumière. D\'un objet lointain, elle forme une **image réelle**, **renversée**, qu\'on peut recevoir sur un écran ou un capteur.',
            liste: ['**O** est le centre de la lentille, **F\'** son foyer. La distance OF\' est la **distance focale**.', 'Plus l\'objet s\'approche de la lentille, plus l\'image s\'éloigne et grandit.'] },
          { titre: 'Construire l\'image avec trois rayons',
            etapes: ['Le rayon qui passe par le **centre O** ne dévie pas.', 'Le rayon qui arrive **parallèle à l\'axe** ressort en passant par le foyer **F\'**.', 'Le rayon qui passe par le foyer **F** ressort **parallèle à l\'axe**.', 'Là où les rayons se croisent : le sommet de l\'image.'],
            piege: 'Deux rayons suffisent pour trouver l\'image ; le troisième sert à vérifier.' }
        ] },
      { id: 'manip', type: 'explore', titre: 'Déplace l\'objet',
        consigne: 'Approche ou éloigne l\'objet de la lentille. Regarde l\'image.',
        curseurs: [{ nom: 'd', label: 'Distance objet-lentille (en distances focales)', min: 1.5, max: 5, pas: 0.1, val: 3 }],
        dessin: v => lentille(v.d),
        legende: v => { const g = 1 / (v.d - 1); return `Image renversée, ${Math.abs(g - 1) < 0.06 ? '**de la même taille** que l\'objet' : g > 1 ? `**${String(Math.round(g * 10) / 10).replace('.', ',')} fois plus grande**` : `**${String(Math.round(10 / g) / 10).replace('.', ',')} fois plus petite**`}.`; },
        defis: [
          { consigne: 'Obtiens une image **de la même taille** que l\'objet.', test: v => Math.abs(v.d - 2) < 0.06, bravo: 'À deux distances focales, l\'image a la même taille que l\'objet.' },
          { consigne: 'Obtiens une image **plus grande** que l\'objet.', test: v => v.d < 1.9, bravo: 'Objet proche : image grande et lointaine. C\'est le principe du projecteur.' },
          { consigne: 'Obtiens une image **trois fois plus petite**.', test: v => Math.abs(v.d - 4) < 0.06, bravo: 'Objet lointain : petite image, proche du foyer. C\'est le cas d\'un paysage photographié.' }
        ] },
      { id: 'reflex', type: 'lecon', titre: 'L\'appareil et l\'œil',
        consigne: 'Six pièces, et leurs cousines dans l\'œil.',
        blocs: [
          { titre: 'Le reflex', fig: reflex,
            liste: ['**1 Objectif** : les lentilles qui forment l\'image.', '**2 Diaphragme** : un trou réglable qui dose la lumière.', '**3 Miroir** : il renvoie l\'image vers le viseur, et se relève au déclenchement.', '**4 Prisme** : il redresse l\'image pour l\'œil du photographe.', '**5 Obturateur** : un rideau qui s\'ouvre pendant le **temps de pose**.', '**6 Capteur** : il enregistre l\'image (ou la pellicule, en argentique).'] },
          { titre: 'L\'œil, un appareil photo vivant',
            liste: ['cristallin ↔ objectif', 'iris (la pupille) ↔ diaphragme', 'rétine ↔ capteur', 'paupière ↔ obturateur'],
            exemple: 'Pour faire la mise au point, l\'appareil **déplace l\'objectif** (on change le **tirage**). L\'œil, lui, **déforme son cristallin**.' },
          { titre: 'Numérique ou argentique',
            texte: 'Le **capteur numérique** est couvert de millions de petites cellules, les **pixels**, qui transforment la lumière en signal électrique. La **pellicule argentique** contient des grains de sel d\'argent qui noircissent à la lumière ; il faut ensuite la développer chimiquement.' }
        ] },
      { id: 'organes', type: 'association', titre: 'Chaque pièce a son rôle',
        consigne: 'Relie chaque pièce à ce qu\'elle fait.',
        paires: [['Objectif', 'Forme l\'image'], ['Diaphragme', 'Dose la lumière par la taille de son trou'], ['Obturateur', 'Laisse passer la lumière pendant le temps de pose'], ['Capteur', 'Enregistre l\'image'], ['Miroir', 'Envoie l\'image vers le viseur'], ['Rétine', 'Le capteur de l\'œil']] },
      { id: 'reglages', type: 'lecon', titre: 'Trois réglages, trois effets',
        consigne: 'Ce que les photographes règlent avant chaque photo.',
        blocs: [
          { titre: 'L\'ouverture : le flou d\'arrière-plan',
            liste: ['**Grande ouverture** (f/1,8, f/2,8) : un grand trou, beaucoup de lumière, et une **faible profondeur de champ** : le sujet net, le fond flou. Idéal pour un portrait.', '**Petite ouverture** (f/11, f/16) : un petit trou, peu de lumière, une **grande profondeur de champ** : tout est net. Idéal pour un paysage.'],
            piege: 'Le chiffre est à l\'envers : f/2 est un **grand** trou, f/16 un **petit**.' },
          { titre: 'Le temps de pose : figer ou filer',
            liste: ['**Court** (1/1000 s) : le mouvement est **figé** (une goutte, un sauteur).', '**Long** (1/15 s, ou plusieurs secondes) : ce qui bouge laisse une **traînée** (eau soyeuse, light painting). Il faut poser l\'appareil.', 'Trop long avec trop de lumière : photo **surexposée**, trop claire. Trop court dans le noir : **sous-exposée**, trop sombre.'] },
          { titre: 'La focale : grand-angle ou téléobjectif',
            liste: ['**Courte focale** (moins de 35 mm) : **grand-angle**, on voit large, idéal en intérieur ou pour l\'architecture.', '**Longue focale** (plus de 85 mm) : **téléobjectif**, on voit loin et serré, idéal pour un oiseau ou un détail de façade.'] }
        ] },
      { id: 'effets', type: 'tri', titre: 'Quel réglage pour quel effet ?',
        consigne: 'Range chaque effet voulu sous le bon réglage.',
        categories: ['Grande ouverture (f/2)', 'Petite ouverture (f/16)', 'Temps de pose court', 'Temps de pose long', 'Téléobjectif'],
        items: [
          { t: 'Un portrait avec le fond tout flou', c: 0 }, { t: 'Un paysage net du premier plan à l\'horizon', c: 1 },
          { t: 'Figer une éclaboussure de peinture', c: 2 }, { t: 'Une cascade à l\'aspect soyeux', c: 3 }, { t: 'Dessiner avec une lampe dans le noir', c: 3 },
          { t: 'Photographier une gargouille en haut d\'une cathédrale', c: 4 }
        ] },
      { id: 'chambre', type: 'atelier', titre: 'Atelier · la chambre noire, mains libres',
        consigne: 'Une boîte, un trou, et l\'image du monde apparaît à l\'envers. Lance le mode lecture, pose le téléphone.',
        materiel: ['Une boîte à chaussures', 'Du papier calque et du papier aluminium', 'Une aiguille, des ciseaux ou un cutter, du ruban adhésif', 'Une loupe (facultatif)', 'Un tissu sombre ou une veste', 'Une fenêtre lumineuse ou un objet bien éclairé'],
        securite: ['Le cutter coupe vers l\'extérieur, la main qui tient la boîte derrière la lame.', 'Ne vise jamais le soleil avec la loupe, ni avec la boîte.'],
        etapes: [
          { t: 'Découpe une **fenêtre** d\'environ 8 cm sur 8 cm au fond de la boîte.', d: 90 },
          { t: 'Colle du **papier calque** sur cette fenêtre : ce sera l\'**écran**.', d: 60 },
          { t: 'Sur la face opposée, découpe un carré de 2 cm et couvre-le de **papier aluminium**.', d: 60 },
          { t: 'Perce l\'aluminium avec l\'aiguille : un **tout petit trou** bien rond.', d: 30 },
          { t: 'Ferme la boîte. Pose le tissu sur ta tête et l\'arrière de la boîte, comme un photographe ancien.', d: 40 },
          { t: 'Vise la fenêtre lumineuse. Sur le calque apparaît l\'image… **à l\'envers**.', d: 60 },
          { t: 'Agrandis le trou avec un crayon : l\'image devient **plus lumineuse** mais **plus floue**.', d: 60 },
          { t: 'Si tu as une loupe, place-la devant le grand trou. Avance-la ou recule-la : à une certaine distance, l\'image devient **nette et lumineuse**. C\'est la **mise au point**.', d: 90 },
          { t: 'Dessine sur le calque les grandes lignes de l\'image, comme les peintres qui utilisaient la chambre noire.', d: 180 }
        ],
        fin: '**Bravo, tu as construit un appareil photo sans pellicule.** Range le cutter et les chutes de carton.' },
      { id: 'debrief', type: 'qcm', titre: 'Débrief de la chambre noire',
        consigne: 'Mets des mots sur ce que tu as vu.',
        questions: [
          { q: 'L\'image sur le calque était…', choix: ['droite', 'renversée', 'en couleurs inversées'], ok: 1, pourquoi: 'Les rayons se croisent dans le trou : le haut de l\'objet arrive en bas de l\'écran.' },
          { q: 'Agrandir le trou rend l\'image plus lumineuse mais plus floue. Dans un appareil, c\'est le rôle…', choix: ['du diaphragme', 'du capteur', 'du miroir'], ok: 0 },
          { q: 'Avec la loupe, l\'image est à la fois nette et lumineuse parce que la lentille…', choix: ['fait converger la lumière en un point', 'colore la lumière', 'agrandit le trou'], ok: 0 },
          { q: 'Déplacer la loupe pour avoir une image nette, c\'est…', choix: ['régler le temps de pose', 'faire la mise au point', 'changer de focale'], ok: 1 },
          { q: 'Dans ta boîte, quel élément joue le rôle du capteur ?', choix: ['Le papier calque', 'L\'aluminium', 'Le tissu'], ok: 0 }
        ] },
      { id: 'bilan', type: 'qcm', titre: 'Bilan du module', final: true,
        consigne: 'Huit questions mélangées. 70 % pour valider.',
        questions: [
          { q: 'L\'image d\'un objet lointain par une lentille convergente est…', choix: ['droite et plus grande', 'renversée et plus petite', 'renversée et plus grande'], ok: 1 },
          { q: 'Le rayon qui passe par le centre O de la lentille…', choix: ['ne dévie pas', 'passe par F\'', 'ressort parallèle à l\'axe'], ok: 0 },
          { q: 'Un rayon parallèle à l\'axe ressort en passant par…', choix: ['O', 'F', 'F\''], ok: 2 },
          { q: 'Dans l\'œil, le rôle du diaphragme est joué par…', choix: ['la rétine', 'l\'iris', 'le cristallin'], ok: 1 },
          { q: 'Pour un portrait au fond flou, on choisit…', choix: ['f/2', 'f/16', 'un temps de pose long'], ok: 0 },
          { q: 'Une photo trop claire est…', choix: ['sous-exposée', 'surexposée', 'floue'], ok: 1 },
          { q: 'Un grand-angle a une focale…', choix: ['courte', 'longue'], ok: 0 },
          { q: 'Pour figer un mouvement rapide, on choisit un temps de pose…', choix: ['court', 'long'], ok: 0 }
        ] }
    ]
  };
})();
