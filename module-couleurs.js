/* Module — Créer des couleurs (thème « Voir et faire voir des objets », entrée « Créer et analyser des couleurs »).
   Capacités du BO : utiliser les synthèses additive et soustractive en design et métiers d'art ; déterminer la longueur d'onde
   dominante et le facteur de pureté d'une couleur sur le diagramme de chromaticité ; utiliser le gamut d'un appareil. */
window.MODULES = window.MODULES || {};
(function () {
  /* ---------- Dessins faits à la main ---------- */
  /* Trois cercles qui se chevauchent : lumières qui s'additionnent (fond noir) ou pigments qui se soustraient (fond blanc). */
  const cercles = mode => {
    const add = mode === 'add';
    const c = add ? ['#ff2a2a', '#2adf2a', '#2a5aff'] : ['#00b7eb', '#e6007e', '#ffe600'];
    const n = add ? ['rouge', 'vert', 'bleu'] : ['cyan', 'magenta', 'jaune'];
    return `<svg viewBox="0 0 220 200" class="graphe" role="img" aria-label="${add ? 'Synthèse additive : rouge, vert et bleu donnent du blanc au centre' : 'Synthèse soustractive : cyan, magenta et jaune donnent du noir au centre'}">
      <rect x="0" y="0" width="220" height="200" rx="12" fill="${add ? '#000' : '#fff'}" stroke="currentColor" stroke-width="1.5"/>
      <g style="mix-blend-mode:${add ? 'screen' : 'multiply'};isolation:isolate">
        <circle cx="84" cy="78" r="50" fill="${c[0]}" style="mix-blend-mode:${add ? 'screen' : 'multiply'}"/>
        <circle cx="136" cy="78" r="50" fill="${c[1]}" style="mix-blend-mode:${add ? 'screen' : 'multiply'}"/>
        <circle cx="110" cy="122" r="50" fill="${c[2]}" style="mix-blend-mode:${add ? 'screen' : 'multiply'}"/>
      </g>
      <g font-size="12" font-weight="700" fill="${add ? '#fff' : '#000'}">
        <text x="40" y="52">${n[0]}</text><text x="150" y="52">${n[1]}</text><text x="95" y="190">${n[2]}</text>
      </g>
    </svg>`;
  };

  /* Le diagramme de chromaticité, tracé à la main à partir des coordonnées du bord (le « fer à cheval »).
     Le blanc W, et en option : le triangle d'un écran (gamut), un point P et la droite W → P → bord. */
  const BORD = [[380, .1741, .0050], [460, .1440, .0297], [470, .1241, .0578], [480, .0913, .1327], [490, .0454, .2950], [500, .0082, .5384], [510, .0139, .7502],
    [520, .0743, .8338], [530, .1547, .8059], [540, .2296, .7543], [550, .3016, .6923], [560, .3731, .6245], [570, .4441, .5547], [580, .5125, .4866],
    [590, .5752, .4242], [600, .6270, .3725], [620, .6915, .3083], [700, .7347, .2653]];
  const W = [.3127, .3290];
  const X = x => 34 + x * 400, Y = y => 336 - y * 400;
  const f1 = v => Math.round(v * 10) / 10;
  const chroma = (o = {}) => {
    let d = `<path class="gr" d="M${X(0)} ${Y(0)}H${X(.8)}M${X(0)} ${Y(0)}V${Y(.9)}"/>`;
    d += `<path class="t" d="M${BORD.map(b => `${f1(X(b[1]))} ${f1(Y(b[2]))}`).join('L')}z"/>`;
    const etiquettes = o.etiquettes || [460, 480, 490, 500, 520, 540, 560, 580, 600, 700];
    BORD.filter(b => etiquettes.includes(b[0])).forEach(b => {
      const dx = b[1] - W[0], dy = b[2] - W[1], l = Math.hypot(dx, dy);
      const tx = X(b[1] + dx / l * .045), ty = Y(b[2] + dy / l * .045);
      d += `<circle class="pt e" cx="${f1(X(b[1]))}" cy="${f1(Y(b[2]))}" r="2.5"/><text class="gd c" x="${f1(tx)}" y="${f1(ty + 4)}">${b[0]}</text>`;
    });
    if (o.gamut) d += `<path class="plein t e" d="M${X(.64)} ${Y(.33)}L${X(.30)} ${Y(.60)}L${X(.15)} ${Y(.06)}z"/><text class="et" x="${X(.33)}" y="${Y(.5)}">écran</text>`;
    if (o.lambda) {
      const b = BORD.find(z => z[0] === o.lambda), p = o.purete;
      const P = [W[0] + p * (b[1] - W[0]), W[1] + p * (b[2] - W[1])];
      d += `<path class="t b" d="M${f1(X(W[0]))} ${f1(Y(W[1]))}L${f1(X(b[1]))} ${f1(Y(b[2]))}" stroke-dasharray="5 4"/>`;
      d += `<circle class="pt" cx="${f1(X(P[0]))}" cy="${f1(Y(P[1]))}" r="5"/><text class="et" x="${f1(X(P[0]) + 8)}" y="${f1(Y(P[1]) - 6)}">P</text>`;
      if (o.montrer) d += `<circle class="pt" cx="${f1(X(b[1]))}" cy="${f1(Y(b[2]))}" r="5"/>`;
    }
    d += `<circle cx="${f1(X(W[0]))}" cy="${f1(Y(W[1]))}" r="5" fill="var(--bg)" stroke="currentColor" stroke-width="2"/><text class="et" x="${f1(X(W[0]) - 22)}" y="${f1(Y(W[1]) + 18)}">W</text>`;
    return `<svg viewBox="0 0 360 360" class="graphe" role="img" aria-label="Diagramme de chromaticité">${d}</svg>`;
  };

  /* ---------- Calcul guidé : le facteur de pureté ---------- */
  const PAS = (d, palier) => window.PRISME.pasAPas(d, palier);
  const GUIDE6 = (exo, tirer) => k => window.PRISME.reprendre(exo, tirer, window.PRISME.palierDe(k, 6), k);
  const H = window.HASARD, nb = H.nb;
  function exoPurete(wp, ws, palier) {
    const p = wp / ws, P = Math.round(p * 100);
    return PAS({ q: `Sur le diagramme, tu mesures [r:WP = ${nb(wp)} cm] (du blanc à la couleur) et [b:WS = ${nb(ws)} cm] (du blanc jusqu'au bord). Quel est le facteur de pureté, en % ?`,
      depart: `pureté = [r:WP] ÷ [b:WS]`,
      pas: [{ q: `[r:${nb(wp)}] ÷ [b:${nb(ws)}] = ?`, rep: p, fleche: 'on divise la distance blanc → couleur par la distance blanc → bord', ligne: `[r:${nb(wp)}] ÷ [b:${nb(ws)}] = [j:${nb(p)}]`, aide: `${nb(wp)} ÷ ${nb(ws)}. Écris un nombre décimal.` },
            { q: `En pourcentage : [j:${nb(p)}] × 100 = ?`, rep: P, fleche: 'on multiplie par 100', ligne: `pureté = [v:${P} %]` }],
      fin: { q: 'Facteur de pureté, en % :', rep: P, aide: `${nb(wp)} ÷ ${nb(ws)} = ${nb(p)}, puis × 100.` },
      bravo: P >= 80 ? `${P} % : une couleur très saturée, presque une lumière d'arc-en-ciel.` : P <= 30 ? `${P} % : une couleur pâle, proche du blanc.` : `${P} % : une couleur moyennement saturée.` }, palier);
  }
  const MESURES = [[3, 5], [2, 4], [4, 5], [1, 4], [3, 6], [6, 8], [1.5, 5], [2.4, 6], [4.5, 9], [3.5, 7], [2.7, 9], [5.6, 7]];
  const tirerPurete = k => k < 2 ? H.choix(MESURES.slice(0, 5)) : k < 4 ? H.choix(MESURES.slice(3, 8)) : H.choix(MESURES.slice(6));

  window.MODULES['couleurs'] = {
    intro: 'Un rouge à l\'écran et le même rouge imprimé ne se fabriquent pas du tout de la même façon. Avec des **lumières**, les couleurs s\'**ajoutent** jusqu\'au blanc ; avec des **pigments**, elles s\'**enlèvent** jusqu\'au noir. Ce module t\'apprend les deux synthèses, la lecture du **diagramme de chromaticité**, et t\'accompagne dans l\'atelier des **ombres colorées**.',
    activites: [
      { id: 'deux', type: 'lecon', titre: 'Deux façons de mélanger les couleurs',
        consigne: 'Regarde bien le centre des deux dessins : c\'est toute la différence.',
        blocs: [
          { titre: 'La synthèse additive : des lumières', fig: () => cercles('add'),
            texte: 'Sur un écran, un vidéoprojecteur ou une scène de théâtre, on **ajoute des lumières**. Les trois couleurs de base sont le **rouge**, le **vert** et le **bleu** (RVB).',
            liste: ['rouge + vert = **jaune**', 'rouge + bleu = **magenta**', 'vert + bleu = **cyan**', 'rouge + vert + bleu = **blanc**'] },
          { titre: 'La synthèse soustractive : des pigments, des filtres', fig: () => cercles('sous'),
            texte: 'Une peinture, une encre ou un filtre **absorbe** une partie de la lumière blanche et renvoie le reste. Chaque couche **enlève** des couleurs. Les trois couleurs de base sont le **cyan**, le **magenta** et le **jaune** (CMJ, les cartouches de l\'imprimante).',
            liste: ['cyan + jaune = **vert**', 'magenta + jaune = **rouge**', 'cyan + magenta = **bleu**', 'cyan + magenta + jaune = **noir** (en théorie ; en vrai, un brun sombre : d\'où la cartouche noire, le N de CMJN)'] },
          { titre: 'La couleur d\'un objet',
            texte: 'Un objet n\'a pas de couleur « à lui » : il renvoie une partie de la lumière qu\'il reçoit. Une tomate éclairée en lumière blanche renvoie le rouge et absorbe le reste. Éclairée en **lumière verte**, elle n\'a rien à renvoyer : elle paraît **noire**.',
            piege: 'Le « rouge, jaune, bleu » des primaires de peinture apprises petit est une approximation : le vrai trio des imprimeurs est cyan, magenta, jaune. Un magenta et un cyan donnent des violets et des verts bien plus vifs.' }
        ] },
      { id: 'melangeur', type: 'explore', titre: 'Le mélangeur de lumières',
        consigne: 'Trois projecteurs, rouge, vert et bleu. Règle leur intensité et relève les défis.',
        curseurs: [{ nom: 'R', label: 'Rouge', min: 0, max: 255, pas: 15, val: 255 }, { nom: 'V', label: 'Vert', min: 0, max: 255, pas: 15, val: 0 }, { nom: 'B', label: 'Bleu', min: 0, max: 255, pas: 15, val: 0 }],
        dessin: v => `<svg viewBox="0 0 300 200" class="graphe" role="img" aria-label="Couleur obtenue"><rect x="10" y="10" width="280" height="130" rx="14" fill="rgb(${v.R},${v.V},${v.B})" stroke="currentColor" stroke-width="2"/>
          ${[['R', '#e33', 40], ['V', '#2b2', 130], ['B', '#36f', 220]].map(([k, c, x]) => `<rect x="${x}" y="${190 - v[k] / 255 * 40}" width="40" height="${v[k] / 255 * 40}" fill="${c}"/><rect x="${x}" y="150" width="40" height="40" fill="none" stroke="currentColor" stroke-width="1.5"/>`).join('')}</svg>`,
        legende: v => v.R + v.V + v.B === 0 ? 'Aucune lumière : **noir**.' : 'Plus un curseur est haut, plus ce projecteur éclaire fort.',
        defis: [
          { consigne: 'Fabrique du **jaune** (sans bleu).', test: v => v.R >= 210 && v.V >= 210 && v.B <= 30, bravo: 'Rouge + vert = jaune. Ça surprend toujours !' },
          { consigne: 'Fabrique du **cyan**.', test: v => v.R <= 30 && v.V >= 210 && v.B >= 210, bravo: 'Vert + bleu = cyan.' },
          { consigne: 'Fabrique du **magenta**.', test: v => v.R >= 210 && v.V <= 30 && v.B >= 210, bravo: 'Rouge + bleu = magenta.' },
          { consigne: 'Fabrique du **blanc**.', test: v => v.R >= 240 && v.V >= 240 && v.B >= 240, bravo: 'Les trois lumières à fond : du blanc.' },
          { consigne: 'Fabrique un **orange**.', test: v => v.R >= 225 && v.V >= 90 && v.V <= 165 && v.B <= 30, bravo: 'Beaucoup de rouge, un peu de vert.' }
        ] },
      { id: 'tri-synth', type: 'tri', titre: 'Additive ou soustractive ?',
        consigne: 'Pour chaque situation, les couleurs s\'ajoutent-elles (lumières) ou s\'enlèvent-elles (matière) ?',
        categories: ['Additive : des lumières', 'Soustractive : des pigments, des filtres'],
        items: [
          { t: 'L\'écran de ton téléphone', c: 0 }, { t: 'Un vidéoprojecteur', c: 0 }, { t: 'Trois projecteurs de théâtre sur la scène', c: 0 }, { t: 'Un ruban LED qui change de couleur', c: 0 },
          { t: 'Une imprimante à jet d\'encre', c: 1 }, { t: 'Deux gouaches mélangées sur la palette', c: 1, pourquoi: 'Chaque pigment absorbe une partie de la lumière : c\'est soustractif.' },
          { t: 'Deux glacis d\'aquarelle superposés', c: 1 }, { t: 'Deux filtres de couleur l\'un sur l\'autre', c: 1, pourquoi: 'Chaque filtre arrête une partie de la lumière : soustractif.' }
        ] },
      { id: 'assoc', type: 'association', titre: 'Les mélanges à connaître',
        consigne: 'Relie chaque mélange à son résultat.',
        paires: [['Lumières rouge + verte', 'Jaune'], ['Lumières verte + bleue', 'Cyan'], ['Lumières rouge + verte + bleue', 'Blanc'],
          ['Encres cyan + jaune', 'Vert'], ['Encres magenta + jaune', 'Rouge'], ['Encres cyan + magenta + jaune', 'Noir (presque)']] },
      { id: 'diagramme', type: 'lecon', titre: 'Le diagramme de chromaticité et le gamut',
        consigne: 'Le « fer à cheval » des imprimeurs, des photographes et des fabricants d\'écrans.',
        blocs: [
          { titre: 'Toutes les couleurs que l\'œil voit', fig: () => chroma({ gamut: true }),
            liste: ['Le **bord courbe** porte les couleurs de l\'arc-en-ciel, les plus **saturées**, avec leur longueur d\'onde en nanomètres (nm).',
              'Le point **W** est le **blanc**. Plus une couleur est proche de W, plus elle est pâle.',
              'Le triangle est le **gamut** d\'un écran : toutes les couleurs qu\'il sait afficher. Tout ce qui est hors du triangle, l\'écran ne peut pas le montrer.'] },
          { titre: 'Le gamut en pratique',
            texte: 'Une imprimante a un gamut **plus petit** qu\'un écran, surtout dans les verts et les bleus vifs. C\'est pour cela qu\'un vert fluo qui éclate à l\'écran s\'imprime terne : il est **hors gamut**.',
            exemple: 'Avant d\'imprimer une affiche, les graphistes font un « épreuvage » : le logiciel montre à l\'écran les couleurs telles que l\'imprimante pourra les rendre.' },
          { titre: 'Lire une couleur sur le diagramme', fig: () => chroma({ lambda: 580, purete: .6, montrer: true, etiquettes: [480, 500, 520, 560, 580, 600] }),
            etapes: ['Trace la droite qui part du blanc **W** et passe par la couleur **P**.', 'Prolonge-la jusqu\'au bord : la graduation lue est la **longueur d\'onde dominante** (ici 580 nm, un jaune-orangé).',
              'Mesure **WP** et **WS** (du blanc au bord) : le **facteur de pureté** est WP ÷ WS. Ici 0,6, soit 60 %.'] }
        ] },
      { id: 'quiz-diag', type: 'qcm', titre: 'Lire le diagramme',
        consigne: 'Regarde le point P et la droite qui part du blanc.',
        questions: [
          { q: 'Quelle est la longueur d\'onde dominante de P ?', fig: () => chroma({ lambda: 500, purete: .5 }), choix: ['500 nm', '580 nm', '460 nm'], ok: 0, pourquoi: 'La droite W → P touche le bord à 500 nm : un vert bleuté.' },
          { q: 'Quelle est la longueur d\'onde dominante de P ?', fig: () => chroma({ lambda: 600, purete: .7 }), choix: ['520 nm', '600 nm', '480 nm'], ok: 1, pourquoi: 'La droite touche le bord vers 600 nm : un orangé.' },
          { q: 'Une couleur très proche du point W est…', choix: ['très saturée', 'pâle, presque blanche', 'forcément rouge'], ok: 1 },
          { q: 'Un vert fluo s\'imprime terne parce que…', choix: ['l\'encre est vieille', 'il est hors du gamut de l\'imprimante', 'le papier absorbe le vert'], ok: 1 },
          { q: 'Le gamut d\'un écran, c\'est…', choix: ['l\'ensemble des couleurs qu\'il peut afficher', 'sa luminosité maximale', 'sa taille en pouces'], ok: 0 }
        ] },
      { id: 'ombres', type: 'atelier', titre: 'Atelier · les ombres colorées, mains libres',
        consigne: 'Un atelier à faire dans une salle sombre, en groupe. Lance le mode lecture et pose le téléphone à côté des lampes.',
        materiel: ['Trois lampes torches à LED blanches', 'Des filtres rouge, vert et bleu (gélatines d\'éclairage ou papier cellophane), des élastiques', 'Une grande feuille blanche scotchée au mur : l\'écran', 'Un petit objet posé debout : un crayon, une figurine', 'Une salle qu\'on peut assombrir'],
        securite: ['Ne braque pas les lampes dans les yeux des autres.', 'Dans le noir, range les sacs et les chaises pour ne pas trébucher.'],
        etapes: [
          { t: 'Fixe un **filtre rouge** sur la première lampe, un **vert** sur la deuxième, un **bleu** sur la troisième.', d: 60 },
          { t: 'Pose l\'objet à 20 cm de l\'écran blanc. Place les trois lampes côte à côte, à un mètre, un peu écartées.', d: 45 },
          { t: 'Éteins la lumière de la salle. Allume **seulement la lampe rouge**. L\'écran est rouge, l\'ombre est **noire**.', d: 30 },
          { t: 'Allume aussi la **lampe verte**. Regarde l\'écran : il devient **jaune**.', d: 30 },
          { t: 'Regarde maintenant les **deux ombres** : l\'une est rouge, l\'autre verte. Chaque ombre reçoit la lumière d\'une seule lampe.', d: 40 },
          { t: 'Allume la **lampe bleue**. L\'écran devient presque **blanc**.', d: 30 },
          { t: 'Observe les **trois ombres** : cyan, magenta, jaune. Chacune est l\'écran blanc **moins une lumière**.', d: 50 },
          { t: 'Approche l\'objet des lampes : les ombres grandissent et se chevauchent. Cherche une ombre **noire** : là, plus aucune lumière n\'arrive.', d: 50 },
          { t: 'Mets ta main devant la lampe verte, puis la bleue, puis la rouge. Note quelle ombre disparaît à chaque fois.', d: 60 },
          { t: 'Rallume la salle et éteins les lampes.', d: 20 }
        ],
        fin: '**Bravo, tu as fait de la synthèse additive avec trois lampes.** Range les filtres à plat, ils se froissent vite.' },
      { id: 'debrief', type: 'qcm', titre: 'Débrief des ombres colorées',
        consigne: 'Mets des mots sur ce que tu as vu.',
        questions: [
          { q: 'Avec les lampes rouge et verte, l\'écran était jaune. C\'est la synthèse…', choix: ['additive', 'soustractive'], ok: 0, pourquoi: 'Des lumières qui s\'ajoutent sur l\'écran.' },
          { q: 'L\'objet bloque la lampe bleue. Son ombre reçoit le rouge et le vert. Elle est…', choix: ['bleue', 'jaune', 'noire'], ok: 1, pourquoi: 'Rouge + vert = jaune.' },
          { q: 'L\'objet bloque la lampe rouge. Son ombre est…', choix: ['cyan', 'magenta', 'rouge'], ok: 0, pourquoi: 'Il reste le vert et le bleu : cyan.' },
          { q: 'Une ombre noire apparaît quand…', choix: ['l\'objet bloque les trois lampes à la fois', 'on éteint la lampe rouge', 'l\'écran est trop loin'], ok: 0 },
          { q: 'Où retrouve-t-on cet effet en dehors du labo ?', choix: ['Sur une scène de théâtre éclairée en couleurs', 'Dans un mélange de gouaches', 'Dans une imprimante'], ok: 0 }
        ] },
      { id: 'g-purete', type: 'guide', titre: 'Pas à pas · Le facteur de pureté', n: 6,
        consigne: 'La distance du blanc à la couleur [r:en rouge], la distance du blanc au bord [b:en bleu]. Plus le résultat est proche de 100 %, plus la couleur est saturée.',
        fabrique: GUIDE6(exoPurete, tirerPurete) },
      { id: 'bilan', type: 'qcm', titre: 'Bilan du module', final: true,
        consigne: 'Huit questions mélangées. 70 % pour valider.',
        questions: [
          { q: 'Lumière rouge + lumière verte = ?', choix: ['marron', 'jaune', 'blanc'], ok: 1 },
          { q: 'Encre cyan + encre jaune = ?', choix: ['vert', 'bleu', 'blanc'], ok: 0 },
          { q: 'Les trois couleurs de base d\'un écran sont…', choix: ['cyan, magenta, jaune', 'rouge, vert, bleu', 'rouge, jaune, bleu'], ok: 1 },
          { q: 'Un T-shirt blanc éclairé en lumière rouge paraît…', choix: ['blanc', 'rouge', 'noir'], ok: 1, pourquoi: 'Il renvoie toute la lumière qu\'il reçoit, c\'est-à-dire du rouge.' },
          { q: 'Un citron (jaune) éclairé en lumière bleue paraît…', choix: ['jaune', 'vert', 'presque noir'], ok: 2, pourquoi: 'Le jaune absorbe le bleu : il n\'a presque rien à renvoyer.' },
          { q: 'Sur le diagramme, les couleurs les plus saturées sont…', choix: ['au centre, près du blanc', 'sur le bord courbe'], ok: 1 },
          { q: 'Le gamut d\'une imprimante est, comparé à celui d\'un écran…', choix: ['plus grand', 'plus petit', 'identique'], ok: 1 },
          { q: 'WP = 2 cm et WS = 8 cm. Le facteur de pureté vaut…', choix: ['25 %', '40 %', '80 %'], ok: 0, pourquoi: '2 ÷ 8 = 0,25, soit 25 %.' }
        ] }
    ]
  };
})();
