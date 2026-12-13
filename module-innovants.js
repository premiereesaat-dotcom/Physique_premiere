/* Module — Composites et choix d'un matériau (thème « Connaître et transformer les matériaux »,
   entrées « Utiliser des matériaux innovants » et « Choisir un matériau en fonction d'un besoin, dans le respect de l'environnement »).
   Capacités du BO : définir un composite (matrice et renfort) ; extraire des informations sur composites, cristaux liquides,
   nanomatériaux, agro-matériaux, textiles intelligents ; justifier le choix d'un matériau (propriétés, aspect, mise en œuvre, coût, environnement). */
window.MODULES = window.MODULES || {};
(function () {
  /* Un composite en coupe : des fibres de renfort noyées dans la matrice. */
  const composite = () => {
    let f = '';
    for (let i = 0; i < 6; i++) f += `<path class="t b" d="M30 ${52 + i * 16}C110 ${46 + i * 16} 210 ${60 + i * 16} 310 ${52 + i * 16}" stroke-width="3"/>`;
    return `<svg viewBox="0 0 340 190" class="graphe" role="img" aria-label="Des fibres de renfort noyées dans une matrice">
      <path class="plein t" d="M20 40H320V150H20z"/>${f}
      <path class="t" d="M300 30l14-14M318 160l-8-8"/><text class="et" x="236" y="16">renfort (fibres)</text><text class="et" x="214" y="180">matrice (colle, résine)</text>
    </svg>`;
  };

  /* ---------- Calcul guidé : la note pondérée d'un matériau ---------- */
  const PAS = (d, palier) => window.PRISME.pasAPas(d, palier);
  const GUIDE6 = (exo, tirer) => k => window.PRISME.reprendre(exo, tirer, window.PRISME.palierDe(k, 6), k);
  const H = window.HASARD;
  function exoNote(mat, n1, c1, n2, c2, n3, c3, palier) {
    const p1 = n1 * c1, p2 = n2 * c2, p3 = n3 * c3, t = p1 + p2 + p3;
    return PAS({ q: `Pour une lampe, le ${mat} obtient : aspect [r:${n1}/5] (importance [b:×${c1}]), coût [r:${n2}/5] ([b:×${c2}]), environnement [r:${n3}/5] ([b:×${c3}]). Quel est son score total ?`,
      depart: `score = [r:note] × [b:importance] + … + …`,
      pas: [{ q: `Aspect : [r:${n1}] × [b:${c1}] = ?`, rep: p1, fleche: 'chaque note est multipliée par son importance', ligne: `aspect : [j:${p1}]` },
            { q: `Coût : [r:${n2}] × [b:${c2}] = ?`, rep: p2, fleche: 'même chose pour le coût', ligne: `coût : [j:${p2}]` },
            { q: `Environnement : [r:${n3}] × [b:${c3}] = ?`, rep: p3, fleche: 'même chose pour l\'environnement', ligne: `environnement : [j:${p3}]` },
            { q: `Total : [j:${p1}] + [j:${p2}] + [j:${p3}] = ?`, rep: t, fleche: 'on additionne', ligne: `score = [v:${t}]` }],
      fin: { q: 'Score total :', rep: t, aide: `${n1} × ${c1} + ${n2} × ${c2} + ${n3} × ${c3}.` },
      bravo: `Score : ${t}. On calcule le même score pour chaque matériau candidat, et le plus haut l'emporte… sauf si un critère éliminatoire s'y oppose.` }, palier);
  }
  const MATS = ['bois', 'carton', 'aluminium', 'verre', 'plastique recyclé', 'papier mâché'];
  const tirerNote = k => {
    const c = k < 2 ? [1, 1, 1].map(() => H.choix([1, 2])) : [1, 1, 1].map(() => H.choix([1, 2, 3]));
    return [H.choix(MATS), H.ent(1, 5), c[0], H.ent(1, 5), c[1], H.ent(1, 5), c[2]];
  };

  window.MODULES['innovants'] = {
    intro: 'Le béton armé, la fibre de carbone, le papier mâché : des **composites**, qui marient deux matériaux pour cumuler leurs qualités. Ce module présente aussi les **matériaux innovants** du programme, puis la grande question du designer : **quel matériau choisir**, et pourquoi ? L\'atelier : le **pont de papier**.',
    activites: [
      { id: 'composites', type: 'lecon', titre: 'Matrice et renfort',
        consigne: 'Deux matériaux qui se complètent valent mieux qu\'un.',
        blocs: [
          { titre: 'Le composite', fig: composite,
            liste: ['La **matrice** tient l\'ensemble, donne la forme et protège (résine, colle, béton, terre).', 'Le **renfort**, souvent des fibres, apporte la **résistance** (fibres de verre ou de carbone, acier, papier, paille).'],
            exemple: 'Béton armé : le béton résiste à l\'écrasement, l\'acier à la traction. Ensemble, ils font des ponts.' },
          { titre: 'Des composites partout',
            liste: ['**Fibre de carbone + résine époxy** : vélos, raquettes, mobilier très léger.', '**Fibre de verre + résine polyester** : coques de bateau, sculptures moulées.', '**Papier + colle** : le papier mâché.', '**Paille + terre** : le torchis des maisons anciennes.', 'Et dans la nature : le **bois** (fibres de cellulose dans de la lignine), l\'**os**.'] }
        ] },
      { id: 'innovants', type: 'lecon', titre: 'Les matériaux innovants',
        consigne: 'Cinq familles au programme, à connaître par un exemple chacune.',
        blocs: [
          { titre: 'Cristaux liquides',
            texte: 'Des molécules allongées qui coulent comme un liquide, mais s\'**orientent** ensemble comme dans un cristal. Une petite tension électrique les fait tourner : c\'est le principe des **écrans LCD**. Certains changent de couleur avec la température : les **thermochromes**.' },
          { titre: 'Nanomatériaux',
            texte: 'Des grains de moins de **100 nanomètres**. À cette taille, les propriétés changent : des **particules d\'or** paraissent rouges (le rouge des vitraux médiévaux), du dioxyde de titane en nanoparticules rend un verre **autonettoyant**. Leurs effets sur la santé sont encore étudiés.' },
          { titre: 'Agromatériaux',
            texte: 'Des matériaux issus de l\'agriculture : **béton de chanvre**, isolants en paille ou en laine de mouton, composites en **fibres de lin**, emballages et « cuir » en **mycélium** de champignon. Ils stockent du carbone et se recyclent souvent mieux.' },
          { titre: 'Textiles intelligents',
            texte: 'Des tissus qui réagissent : ils changent de couleur avec la chaleur ou les UV, s\'illuminent grâce à des fibres optiques ou des LED, chauffent, ou mesurent le pouls.' }
        ] },
      { id: 'tri', type: 'tri', titre: 'Matrice ou renfort ?',
        consigne: 'Dans chaque composite, range chaque ingrédient.',
        categories: ['Matrice', 'Renfort'],
        items: [
          { t: 'Le béton du béton armé', c: 0 }, { t: 'Les barres d\'acier du béton armé', c: 1 },
          { t: 'La résine époxy d\'un cadre de vélo', c: 0 }, { t: 'Les fibres de carbone d\'un cadre de vélo', c: 1 },
          { t: 'La colle du papier mâché', c: 0 }, { t: 'Les bandes de papier du papier mâché', c: 1 },
          { t: 'La terre du torchis', c: 0 }, { t: 'La paille du torchis', c: 1 }
        ] },
      { id: 'assoc', type: 'association', titre: 'Un matériau innovant, un usage',
        consigne: 'Relie chaque matériau à un usage.',
        paires: [['Cristaux liquides', 'Écran d\'ordinateur'], ['Nanoparticules d\'or', 'Rouge d\'un vitrail'], ['Béton de chanvre', 'Mur isolant d\'une maison'], ['Mycélium', 'Emballage qui se composte'], ['Encre thermochrome', 'Tasse qui change de motif avec le café chaud']] },
      { id: 'choisir', type: 'lecon', titre: 'Choisir un matériau',
        consigne: 'La capacité qui rassemble tout le thème.',
        blocs: [
          { titre: 'Cinq critères',
            etapes: ['**Propriétés physiques** : solidité, masse volumique, isolation, résistance à l\'eau, à la chaleur.', '**Aspect** : couleur, brillance, toucher, transparence.', '**Mise en œuvre** : facile à couper, mouler, assembler ? Avec quels outils ?', '**Coût** : du matériau et de sa transformation.', '**Environnement** : énergie pour le produire, transport, durée de vie, recyclage.'] },
          { titre: 'Le cycle de vie',
            texte: 'On suit le matériau de sa **naissance** (extraction, culture) à sa **fin de vie** (réemploi, recyclage, compost, décharge). Un matériau qui dure longtemps et se recycle bien peut être meilleur qu\'un matériau « naturel » jeté vite.',
            exemple: 'L\'aluminium demande beaucoup d\'énergie à produire, mais il se recycle sans fin avec peu d\'énergie. Le bois local stocke du carbone, mais il craint l\'eau s\'il n\'est pas protégé.' },
          { titre: 'Le score pondéré',
            texte: 'On note chaque matériau candidat sur chaque critère, on multiplie chaque note par l\'**importance** du critère pour le projet, et on additionne. Le calcul guidé de ce module t\'entraîne.' }
        ] },
      { id: 'fiche', type: 'fiche', titre: 'Fiche · choisir un matériau',
        consigne: 'Une fiche à imprimer et remplir pour ton projet de design.',
        sections: [
          { titre: '1. Le besoin', lignes: [['Objet', 'Que doit-il faire ? Où sera-t-il ?'], ['Contraintes', 'Poids, taille, eau, chaleur, lumière…'], ['Critère éliminatoire', 'Ce qui exclut un matériau d\'office']] },
          { titre: '2. Les candidats', lignes: [['Matériau 1', 'Famille, avantages, défauts'], ['Matériau 2', 'Famille, avantages, défauts'], ['Matériau 3', 'Famille, avantages, défauts']] },
          { titre: '3. Les cinq critères', lignes: [['Propriétés', 'note /5 × importance'], ['Aspect', 'note /5 × importance'], ['Mise en œuvre', 'note /5 × importance'], ['Coût', 'note /5 × importance'], ['Environnement', 'note /5 × importance']] },
          { titre: '4. Le choix', lignes: [['Score', 'Total de chaque candidat'], ['Mon choix', 'Le matériau retenu'], ['Ma justification', 'Deux phrases, avec les mots du cours']] }
        ] },
      { id: 'pont', type: 'atelier', titre: 'Atelier · le pont de papier, mains libres',
        consigne: 'Une bande de papier seule, puis renforcée : tu mesures l\'effet d\'un composite. Lance le mode lecture, pose le téléphone.',
        materiel: ['Des bandes de papier journal', 'De la colle à papier peint (ou farine et eau)', 'Des bandes de gaze plâtrée (facultatif)', 'Deux piles de livres de même hauteur, écartées de 20 cm', 'Un gobelet et des pièces ou des billes pour charger', 'Un film plastique pour protéger la table'],
        securite: ['La colle à papier peint irrite les yeux : ne te frotte pas les yeux, lave-toi les mains à la fin.'],
        etapes: [
          { t: 'Pose une **bande de papier seule** entre les deux piles de livres. Pose le gobelet au milieu.', d: 45 },
          { t: 'Ajoute des pièces une par une jusqu\'à ce que le pont **s\'effondre**. Note le nombre.', d: 90 },
          { t: 'Prépare un nouveau pont : **trois couches** de papier encollées, superposées sur le film plastique.', d: 240 },
          { t: 'Prépare un troisième pont : trois couches de papier encollées, avec une **bande de gaze plâtrée** au milieu, si tu en as.', d: 240 },
          { t: 'Laisse **sécher**. Si la séance se termine, les tests se feront la prochaine fois.', d: 900, attente: true },
          { t: 'Teste le pont en **papier mâché** : ajoute des pièces jusqu\'à la rupture. Note le nombre.', d: 120 },
          { t: 'Teste le pont **avec gaze** de la même façon.', d: 120 },
          { t: 'Compare les trois nombres. Range les ponts du plus faible au plus solide.', d: 60 }
        ],
        fin: '**Bravo, tu as testé un composite.** Range la colle, jette le film plastique et lave-toi les mains.' },
      { id: 'debrief', type: 'qcm', titre: 'Débrief du pont de papier',
        consigne: 'Analyse tes résultats.',
        questions: [
          { q: 'Dans le papier mâché, la colle est…', choix: ['la matrice', 'le renfort'], ok: 0 },
          { q: 'Le papier mâché sec porte bien plus que la bande seule, parce que…', choix: ['la colle relie les fibres en une plaque rigide', 'il est plus lourd', 'le papier a changé de nature'], ok: 0 },
          { q: 'La gaze ajoute surtout…', choix: ['un renfort supplémentaire', 'de la couleur', 'de la colle'], ok: 0 },
          { q: 'Pour un objet de design en papier mâché, quel critère est le plus faible ?', choix: ['La résistance à l\'eau', 'Le coût', 'L\'aspect'], ok: 0, pourquoi: 'Le papier et la colle à base d\'eau craignent l\'humidité, sauf avec un vernis.' }
        ] },
      { id: 'g-note', type: 'guide', titre: 'Pas à pas · Le score d\'un matériau', n: 6,
        consigne: 'Les notes [r:en rouge], l\'importance de chaque critère [b:en bleu]. On multiplie, puis on additionne.',
        fabrique: GUIDE6(exoNote, tirerNote) },
      { id: 'bilan', type: 'qcm', titre: 'Bilan du module', final: true,
        consigne: 'Huit questions mélangées. 70 % pour valider.',
        questions: [
          { q: 'Un composite est fait…', choix: ['d\'une matrice et d\'un renfort', 'de deux métaux fondus ensemble', 'd\'un seul matériau très pur'], ok: 0 },
          { q: 'Dans une coque en fibre de verre et résine, la résine est…', choix: ['la matrice', 'le renfort'], ok: 0 },
          { q: 'Les écrans LCD utilisent…', choix: ['des cristaux liquides', 'des nanoparticules d\'or', 'du chanvre'], ok: 0 },
          { q: 'Un nanomatériau a des grains de moins de…', choix: ['100 nanomètres', '1 millimètre', '1 mètre'], ok: 0 },
          { q: 'Le béton de chanvre est un…', choix: ['agromatériau', 'métal', 'cristal liquide'], ok: 0 },
          { q: 'Lequel n\'est pas un des cinq critères de choix ?', choix: ['Le coût', 'L\'impact environnemental', 'La couleur préférée du client… et seulement elle'], ok: 2, pourquoi: 'L\'aspect compte, mais avec les quatre autres critères.' },
          { q: 'Notes 4 × 2 et 3 × 1 et 5 × 3 : le score vaut…', choix: ['26', '12', '30'], ok: 0, pourquoi: '8 + 3 + 15 = 26.' },
          { q: 'Le cycle de vie d\'un matériau va…', choix: ['de son extraction à sa fin de vie', 'de l\'achat à la vente', 'de la fabrication à l\'emballage'], ok: 0 }
        ] }
    ]
  };
})();
