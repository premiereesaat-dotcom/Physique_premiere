/* Module — Les molécules du carbone (thème « Connaître et transformer les matériaux », entrée « Matériaux organiques »).
   Capacités du BO : décrire l'atome de carbone (structure électronique, tétravalence) ; passer d'une représentation à une autre
   (développée, semi-développée, topologique) ; reconnaître alcanes, alcènes, aromatiques ; repérer un groupe caractéristique
   (alcool, acide carboxylique, ester, amine, amide) avec une table ; visualiser des molécules en 3D. */
window.MODULES = window.MODULES || {};
(function () {
  /* ---------- Molécules dessinées à la main ---------- */
  const mol = (contenu, w = 200, h = 110, label = 'Molécule') => `<svg viewBox="0 0 ${w} ${h}" class="graphe" role="img" aria-label="${label}"><g class="t" stroke-width="2.4">${contenu}</g></svg>`;
  const txt = (x, y, t, cls = '') => `<text class="et c ${cls}" x="${x}" y="${y}" stroke="none">${t}</text>`;
  /* Zigzag de n carbones, à partir de (x, y) ; renvoie les sommets. */
  const zig = (n, x = 20, y = 70, dx = 32, dy = 22) => Array.from({ length: n }, (_, i) => [x + i * dx, i % 2 ? y - dy : y]);
  const ligne = pts => `<path d="M${pts.map(p => p.join(' ')).join('L')}"/>`;
  const double = (a, b) => { const k = 5, nx = -(b[1] - a[1]), ny = b[0] - a[0], l = Math.hypot(nx, ny); return `<path d="M${a[0] + nx / l * k} ${a[1] + ny / l * k}L${b[0] + nx / l * k} ${b[1] + ny / l * k}"/>`; };
  const butane = () => mol(ligne(zig(4, 40)), 200, 100, 'Butane en formule topologique');
  const propene = () => { const p = zig(3, 50); return mol(ligne(p) + double(p[0], p[1]), 200, 100, 'Propène en formule topologique'); };
  const ethanol = () => { const p = zig(2, 50); return mol(ligne(p.concat([[114, 70]])) + txt(132, 75, 'OH'), 200, 100, 'Éthanol en formule topologique'); };
  const acide = () => mol('<path d="M40 70L80 48L120 70"/><path d="M80 48V18M86 48V18"/>' + txt(84, 14, 'O') + txt(140, 75, 'OH'), 200, 100, 'Acide éthanoïque en formule topologique');
  const benzene = () => mol('<path d="M100 14L140 37V83L100 106L60 83V37z"/><path d="M106 26L132 41M132 79L106 94M68 78V42"/>', 200, 120, 'Benzène, un cycle aromatique');
  const ethanolDev = () => `<svg viewBox="0 0 260 130" class="graphe" role="img" aria-label="Éthanol en formule développée"><g class="t" stroke-width="2">
      <path d="M40 65H76M104 65H136M164 65H196M224 65H230"/><path d="M90 25V51M90 79V105M150 25V51M150 79V105"/></g>
      <g class="et">${[['H', 30, 70], ['C', 90, 70], ['C', 150, 70], ['O', 210, 70], ['H', 244, 70], ['H', 90, 20], ['H', 90, 122], ['H', 150, 20], ['H', 150, 122]].map(([t, x, y]) => `<text class="c" x="${x}" y="${y}">${t}</text>`).join('')}</g></svg>`;

  /* ---------- Calcul guidé : les hydrogènes d'un alcane ---------- */
  const PAS = (d, palier) => window.PRISME.pasAPas(d, palier);
  const GUIDE6 = (exo, tirer) => k => window.PRISME.reprendre(exo, tirer, window.PRISME.palierDe(k, 6), k);
  const H = window.HASARD;
  const NOMS = { 3: 'propane', 4: 'butane', 5: 'pentane', 6: 'hexane', 7: 'heptane', 8: 'octane', 9: 'nonane', 10: 'décane' };
  function exoAlcane(n, palier) {
    const m = n - 2, hb = 2 * 3, hm = m * 2, tot = hb + hm;
    return PAS({ q: `Le ${NOMS[n]} est un alcane en zigzag de ${n} carbones, sans ramification. Combien a-t-il d'atomes d'hydrogène ?`,
      depart: `[r:2 carbones au bout] et [b:${m} carbones au milieu]`,
      pas: [{ q: `Un carbone au bout a 1 voisin carbone. Avec 4 liaisons, il porte 3 H. Pour les deux bouts : [r:2] × 3 = ?`, rep: hb, fleche: 'chaque bout porte 3 hydrogènes', ligne: `[r:${hb}] H aux bouts`, aide: 'Un carbone fait 4 liaisons : 1 vers son voisin, il en reste 3 pour des H.' },
            { q: `Un carbone du milieu a 2 voisins, il porte 2 H. Pour ceux du milieu : [b:${m}] × 2 = ?`, rep: hm, fleche: 'chaque carbone du milieu porte 2 hydrogènes', ligne: `[b:${hm}] H au milieu` },
            { q: `Au total : [r:${hb}] + [b:${hm}] = ?`, rep: tot, fleche: 'on additionne', ligne: `C[v:${n}]H[v:${tot}]` }],
      fin: { q: 'Nombre d\'atomes d\'hydrogène :', rep: tot, aide: `2 × 3 + ${m} × 2 = ${tot}.` },
      bravo: `Le ${NOMS[n]} s'écrit C${n}H${tot}. Pour tout alcane : 2 fois plus d'hydrogènes que de carbones, plus 2.` }, palier);
  }
  const tirerAlcane = k => [k < 2 ? H.choix([3, 4, 5]) : k < 4 ? H.choix([5, 6, 7]) : H.choix([7, 8, 9, 10])];

  window.MODULES['carbone'] = {
    intro: 'Le bois, le papier, les plastiques, l\'huile de lin, les solvants de l\'atelier : tous sont faits de **molécules de carbone**. Ce module t\'apprend la règle d\'or du carbone (**4 liaisons**), à dessiner une molécule en **zigzag**, et à reconnaître les grandes familles. Dans l\'atelier, tu sculptes des molécules en pâte à modeler.',
    activites: [
      { id: 'atome', type: 'lecon', titre: 'Le carbone et ses quatre liaisons',
        consigne: 'Une règle à retenir, et tout le reste en découle.',
        blocs: [
          { titre: 'Un atome qui se lie quatre fois',
            texte: 'L\'atome de carbone a **6 électrons** : 2 sur la première couche, **4 sur la couche externe**. Pour être stable, il partage ces 4 électrons avec ses voisins : il fait toujours **4 liaisons**. On dit qu\'il est **tétravalent**.',
            liste: ['Carbone C : **4** liaisons.', 'Oxygène O : **2** liaisons.', 'Azote N : **3** liaisons.', 'Hydrogène H : **1** liaison.'],
            exemple: 'Une double liaison compte pour 2 : dans C=O, le carbone a encore 2 liaisons libres.' },
          { titre: 'Trois façons d\'écrire la même molécule', fig: ethanolDev,
            liste: ['**Développée** : tous les atomes et toutes les liaisons. Ci-contre, l\'éthanol (l\'alcool à brûler).', '**Semi-développée** : on regroupe les H avec leur carbone : CH₃–CH₂–OH.', '**Topologique** : un **zigzag**. Chaque coin et chaque bout est un carbone, les H du carbone ne sont pas dessinés, les autres atomes (O, N) sont écrits.'] },
          { titre: 'L\'éthanol en zigzag', fig: ethanol,
            texte: 'Deux traits, deux carbones, puis OH au bout. C\'est l\'écriture des chimistes… et un beau motif graphique.' }
        ] },
      { id: 'familles', type: 'lecon', titre: 'Les grandes familles',
        consigne: 'Les hydrocarbures, puis les molécules qui portent un groupe d\'atomes en plus.',
        blocs: [
          { titre: 'Les hydrocarbures : seulement C et H',
            liste: ['**Alcanes** : uniquement des liaisons simples. Le butane du briquet, le white-spirit (un mélange d\'alcanes).', '**Alcènes** : au moins une **double liaison** C=C. Elle est réactive.', '**Aromatiques** : un **cycle de 6 carbones** avec des doubles liaisons alternées. Le toluène de certains diluants.'] },
          { titre: 'Un alcane, un alcène', fig: butane, texte: 'Le butane : un zigzag de 4 carbones, liaisons simples.' },
          { titre: 'Le propène', fig: propene, texte: 'Le double trait marque une double liaison C=C : c\'est un alcène.' },
          { titre: 'Le benzène', fig: benzene, texte: 'Le cycle aromatique : un hexagone avec trois doubles liaisons.' },
          { titre: 'Les groupes caractéristiques',
            liste: ['**Alcool** : –OH. L\'éthanol.', '**Acide carboxylique** : –COOH. L\'acide éthanoïque du vinaigre.', '**Ester** : –COO– entre deux chaînes. Les huiles, les arômes de fruits, le dissolvant.', '**Amine** : –NH₂.', '**Amide** : –CO–NH–. Le nylon, et les protéines de la laine et de la soie.'],
            exemple: 'L\'huile de lin est un ester qui contient beaucoup de doubles liaisons C=C. Ce sont elles qui réagissent avec le dioxygène quand la peinture à l\'huile sèche.' }
        ] },
      { id: 'cartes', type: 'cartes', titre: 'Les groupes à reconnaître',
        consigne: 'Retourne chaque carte.',
        items: [
          { recto: '–OH', verso: 'Groupe **alcool**.', ex: 'Éthanol.', svg: 'carbone' },
          { recto: '–COOH', verso: 'Groupe **acide carboxylique**.', ex: 'Le vinaigre.' },
          { recto: '–COO–', verso: 'Groupe **ester**.', ex: 'Huile de lin, arôme de banane.' },
          { recto: '–NH₂', verso: 'Groupe **amine**.' },
          { recto: '–CO–NH–', verso: 'Groupe **amide**.', ex: 'Nylon, laine, soie.' },
          { recto: 'C=C', verso: 'Double liaison : la molécule est un **alcène**, ou en contient un morceau.' }
        ] },
      { id: 'reconnaitre', type: 'association', titre: 'Lis les zigzags', figures: true,
        consigne: 'Relie chaque formule topologique à son nom.',
        paires: [[butane(), 'Butane : un alcane'], [propene(), 'Propène : un alcène'], [ethanol(), 'Éthanol : un alcool'], [acide(), 'Acide éthanoïque : un acide'], [benzene(), 'Benzène : un aromatique']] },
      { id: 'tri', type: 'tri', titre: 'Range les substances de l\'atelier',
        consigne: 'Chaque substance dans sa famille.',
        categories: ['Alcane', 'Alcène', 'Aromatique', 'Alcool', 'Acide', 'Ester', 'Amide'],
        items: [
          { t: 'White-spirit', c: 0 }, { t: 'Gaz butane', c: 0 }, { t: 'Éthylène (fabrique les plastiques)', c: 1 }, { t: 'Toluène', c: 2 },
          { t: 'Alcool à brûler', c: 3 }, { t: 'Vinaigre blanc', c: 4 }, { t: 'Huile de lin', c: 5 }, { t: 'Dissolvant (acétate d\'éthyle)', c: 5 }, { t: 'Fil de nylon', c: 6 }
        ] },
      { id: 'sculpture', type: 'atelier', titre: 'Atelier · sculpture moléculaire, mains libres',
        consigne: 'Pâte à modeler et cure-dents : tu construis les molécules en volume. Lance le mode lecture, pose le téléphone.',
        materiel: ['Pâte à modeler de quatre couleurs : noir (C), blanc (H), rouge (O), bleu (N)', 'Une boîte de cure-dents', 'Une feuille pour poser les modèles'],
        securite: ['Les cure-dents piquent : pointes vers la table.'],
        etapes: [
          { t: 'Fais des boules : 6 **noires** (carbone), 14 **blanches** (hydrogène), 3 **rouges** (oxygène). Les noires un peu plus grosses.', d: 180 },
          { t: 'Plante **4 cure-dents** dans une boule noire, bien écartés, comme les pieds d\'un trépied plus un en haut. C\'est un **tétraèdre**.', d: 60 },
          { t: 'Ajoute une boule blanche au bout de chaque cure-dent : voici le **méthane**, CH₄.', d: 60 },
          { t: 'Construis l\'**éthanol** : C relié à C, puis un O avec 2 liaisons, puis un H. Complète chaque carbone jusqu\'à **4 liaisons**.', d: 180 },
          { t: 'Compte les liaisons de chaque boule : noir 4, rouge 2, blanc 1. Corrige si besoin.', d: 60 },
          { t: 'Construis une **chaîne de 4 carbones**. Regarde-la de côté : elle fait un **zigzag**, comme la formule topologique.', d: 150 },
          { t: 'Remplace une liaison entre deux carbones par **deux cure-dents** : une **double liaison**. Essaie de tourner : ça bloque.', d: 90 },
          { t: 'Pose tes molécules sur la feuille et écris leur nom à côté.', d: 60 }
        ],
        fin: '**Bravo, tu as sculpté des molécules en trois dimensions.** Range la pâte par couleur et lave-toi les mains.' },
      { id: 'debrief', type: 'qcm', titre: 'Débrief de la sculpture',
        consigne: 'Mets des mots sur ce que tu as construit.',
        questions: [
          { q: 'Combien de cure-dents partent d\'une boule noire ?', choix: ['2', '3', '4'], ok: 2, pourquoi: 'Le carbone fait toujours 4 liaisons.' },
          { q: 'Et d\'une boule rouge (oxygène) ?', choix: ['1', '2', '4'], ok: 1 },
          { q: 'Ta chaîne de 4 carbones vue de côté formait…', choix: ['une ligne droite', 'un zigzag', 'un cercle'], ok: 1, pourquoi: 'C\'est pour cela que la formule topologique est un zigzag.' },
          { q: 'La double liaison empêchait de tourner. Une molécule avec C=C est…', choix: ['un alcane', 'un alcène', 'un alcool'], ok: 1 },
          { q: 'Pour l\'éthanol, il te fallait combien de boules blanches ?', choix: ['4', '6', '8'], ok: 1, pourquoi: 'C₂H₆O : 6 hydrogènes.' }
        ] },
      { id: 'g-alcane', type: 'guide', titre: 'Pas à pas · Les hydrogènes d\'un alcane', n: 6,
        consigne: 'Les carbones du bout [r:en rouge], ceux du milieu [b:en bleu]. On applique la règle des 4 liaisons à chacun.',
        fabrique: GUIDE6(exoAlcane, tirerAlcane) },
      { id: 'bilan', type: 'qcm', titre: 'Bilan du module', final: true,
        consigne: 'Huit questions mélangées. 70 % pour valider.',
        questions: [
          { q: 'Un atome de carbone fait toujours…', choix: ['2 liaisons', '3 liaisons', '4 liaisons'], ok: 2 },
          { q: 'Le carbone a combien d\'électrons sur sa couche externe ?', choix: ['2', '4', '6'], ok: 1 },
          { q: 'Dans une formule topologique, chaque coin du zigzag est…', choix: ['un hydrogène', 'un carbone', 'un oxygène'], ok: 1 },
          { q: 'Une molécule avec une double liaison C=C est…', choix: ['un alcane', 'un alcène', 'un aromatique'], ok: 1 },
          { q: 'Un cycle de 6 carbones avec trois doubles liaisons est…', choix: ['aromatique', 'un alcane', 'un ester'], ok: 0 },
          { q: 'Le groupe –OH est celui des…', choix: ['acides', 'alcools', 'amines'], ok: 1 },
          { q: 'L\'huile de lin appartient à la famille des…', choix: ['esters', 'alcanes', 'amines'], ok: 0 },
          { q: 'Le pentane (5 carbones) a combien d\'hydrogènes ?', choix: ['10', '12', '14'], ok: 1, pourquoi: '2 × 3 + 3 × 2 = 12 : C₅H₁₂.' }
        ] }
    ]
  };
})();
