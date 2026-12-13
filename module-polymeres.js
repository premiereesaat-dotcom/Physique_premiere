/* Module — Plastiques et fibres (thème « Connaître et transformer les matériaux », entrée « Polymères naturels et synthétiques »).
   Capacités du BO : polyaddition et polycondensation ; motif et indice de polymérisation ; synthèse d'un (bio)polymère ;
   thermoplastiques et thermodurcissables ; adjuvants ; température de transition vitreuse ; biosourcé et biodégradable ;
   cycle de vie des plastiques, élastomères et fibres ; tests de reconnaissance ; teinture d'une fibre. */
window.MODULES = window.MODULES || {};
(function () {
  /* Des chaînes de perles : libres (thermoplastique) ou reliées en réseau (thermodurcissable). */
  const chaines = () => {
    const perle = (x, y, cls = '') => `<circle class="t ${cls}" cx="${x}" cy="${y}" r="5" fill="var(--carte)"/>`;
    const chaine = (pts, cls) => `<path class="t" d="M${pts.map(p => p.join(' ')).join('L')}"/>${pts.map(p => perle(p[0], p[1], cls)).join('')}`;
    let g = '', dr = '';
    [[20, 40], [20, 80], [20, 120]].forEach(([x, y], i) => { g += chaine(Array.from({ length: 7 }, (_, k) => [x + k * 20, y + (k % 2 ? 10 : 0) + i * 2]), i === 1 ? 'b' : ''); });
    [[190, 40], [190, 80], [190, 120]].forEach(([x, y]) => { dr += chaine(Array.from({ length: 7 }, (_, k) => [x + k * 20, y + (k % 2 ? 10 : 0)])); });
    dr += '<path class="t b" d="M210 50V80M250 50V80M290 50V80M230 90V120M270 90V120" stroke-width="3"/>';
    return `<svg viewBox="0 0 340 170" class="graphe" role="img" aria-label="À gauche des chaînes libres, à droite des chaînes reliées en réseau">${g}${dr}
      <text class="et c" x="80" y="160">thermoplastique</text><text class="et c" x="250" y="160">thermodurcissable</text></svg>`;
  };

  /* ---------- Calcul guidé : l'indice de polymérisation ---------- */
  const PAS = (d, palier) => window.PRISME.pasAPas(d, palier);
  const GUIDE6 = (exo, tirer) => k => window.PRISME.reprendre(exo, tirer, window.PRISME.palierDe(k, 6), k);
  const H = window.HASARD, nb = H.nb;
  function exoIndice(nom, m, M, palier) {
    const n = M / m;
    return PAS({ q: `Une chaîne de ${nom} a une masse molaire de [r:${nb(M)} g/mol]. Son motif pèse [b:${nb(m)} g/mol]. Combien de fois le motif est-il répété ?`,
      depart: `n = [r:masse de la chaîne] ÷ [b:masse du motif]`,
      pas: [{ q: `[r:${nb(M)}] ÷ [b:${nb(m)}] = ?`, rep: n, fleche: 'on divise la masse de la chaîne par celle d\'un motif', ligne: `n = [v:${nb(n)}]`, aide: `${nb(M)} ÷ ${nb(m)}. Tu peux d'abord simplifier les zéros.` }],
      fin: { q: 'Indice de polymérisation n :', rep: n, aide: `${nb(M)} ÷ ${nb(m)}.` },
      bravo: `Le motif est répété ${nb(n)} fois. Plus n est grand, plus les chaînes sont longues, et plus le plastique est résistant.` }, palier);
  }
  const CHAINES = [['polyéthylène', 28, 28000], ['polyéthylène', 28, 56000], ['polystyrène', 104, 52000], ['PVC', 62.5, 125000], ['polypropylène', 42, 84000], ['PMMA', 100, 300000], ['polyéthylène', 28, 280000], ['PVC', 62.5, 31250]];
  const tirerIndice = k => k < 2 ? H.choix(CHAINES.slice(0, 3)) : k < 4 ? H.choix(CHAINES.slice(2, 6)) : H.choix(CHAINES.slice(4));

  window.MODULES['polymeres'] = {
    intro: 'Un sac, une bouteille, un pull polaire, une résine de moulage : tous sont des **polymères**, de très longues molécules faites d\'un même motif répété des milliers de fois. Ce module t\'apprend à distinguer les plastiques qui se **refondent** de ceux qui ne fondent **jamais**, à ne pas confondre **biosourcé** et **biodégradable**, et te fait fabriquer un **bioplastique**.',
    activites: [
      { id: 'collier', type: 'lecon', titre: 'Un motif répété mille fois',
        consigne: 'L\'image du collier de perles suffit pour presque tout comprendre.',
        blocs: [
          { titre: 'Le polymère',
            texte: 'Un **polymère** est une très longue molécule formée en accrochant ensemble des milliers de petites molécules, les **monomères**. Le morceau qui se répète s\'appelle le **motif**. Le nombre de répétitions est l\'**indice de polymérisation** n.',
            exemple: 'L\'éthylène (un petit alcène) devient le polyéthylène des sacs. Une chaîne de polyéthylène peut compter des dizaines de milliers de motifs.' },
          { titre: 'Deux façons d\'accrocher les perles',
            liste: ['**Polyaddition** : les monomères, qui ont une double liaison C=C, s\'additionnent sans rien perdre. Polyéthylène, PVC, polystyrène, PMMA.', '**Polycondensation** : en s\'accrochant, deux monomères libèrent une petite molécule, souvent de l\'eau. Polyesters (PET des bouteilles), polyamides (nylon).'] },
          { titre: 'Les polymères naturels',
            texte: 'La nature en fabrique aussi : la **cellulose** du coton, du lin et du papier ; l\'**amidon** de la pomme de terre ; les **protéines** de la laine et de la soie ; le **caoutchouc** de l\'hévéa.' }
        ] },
      { id: 'familles', type: 'lecon', titre: 'Fondre ou ne jamais fondre',
        consigne: 'La question qui décide du moulage… et du recyclage.',
        blocs: [
          { titre: 'Thermoplastiques et thermodurcissables', fig: chaines,
            liste: ['**Thermoplastique** : des chaînes séparées, qui glissent les unes sur les autres quand on chauffe. Il **ramollit**, se moule, se **recycle**. PE, PP, PET, PVC, PS, PMMA, PLA.', '**Thermodurcissable** : des chaînes **reliées en réseau** par des ponts. Une fois durci, il ne fond plus : chauffé, il brûle. Résine époxy, résine polyester, mélamine, bakélite.', '**Élastomère** : des chaînes peu reliées, qui s\'étirent et reviennent. Caoutchouc, silicone de moulage.'] },
          { titre: 'La température de transition vitreuse',
            texte: 'En dessous de sa **température de transition vitreuse**, un polymère est **rigide et cassant** ; au-dessus, il devient **souple**. Le PMMA (environ 105 °C) est rigide dans la pièce ; le caoutchouc (bien en dessous de 0 °C) est souple, sauf dans un congélateur très froid.' },
          { titre: 'Les adjuvants',
            liste: ['**Plastifiants** : ils assouplissent (le PVC des nappes et des tuyaux).', '**Colorants et pigments**.', '**Charges** : elles rigidifient ou réduisent le coût.', '**Anti-UV**, **ignifugeants** : contre le soleil, contre le feu.'] },
          { titre: 'Biosourcé n\'est pas biodégradable',
            liste: ['**Biosourcé** : fabriqué à partir de plantes (maïs, canne à sucre) au lieu du pétrole.', '**Biodégradable** : décomposé par des micro-organismes en eau, CO₂ et matière organique.', 'Le **PLA** est biosourcé, mais il ne se dégrade bien qu\'en compost industriel. Le « polyéthylène vert » est biosourcé, et **pas du tout** biodégradable.'] }
        ] },
      { id: 'tri', type: 'tri', titre: 'Thermoplastique, thermodurcissable ou élastomère ?',
        consigne: 'Range chaque objet.',
        categories: ['Thermoplastique', 'Thermodurcissable', 'Élastomère'],
        items: [
          { t: 'Bouteille d\'eau en PET', c: 0 }, { t: 'Plaque de plexiglas', c: 0 }, { t: 'Fil d\'imprimante 3D en PLA', c: 0, pourquoi: 'On le fait fondre dans la buse : thermoplastique.' }, { t: 'Sac en polyéthylène', c: 0 },
          { t: 'Résine époxy d\'inclusion', c: 1, pourquoi: 'Une fois durcie, elle ne refond pas : thermodurcissable.' }, { t: 'Assiette en mélamine', c: 1 },
          { t: 'Pneu de vélo', c: 2 }, { t: 'Moule en silicone', c: 2 }
        ] },
      { id: 'fibres', type: 'lecon', titre: 'Les fibres et la teinture',
        consigne: 'Du mouton au pull polaire.',
        blocs: [
          { titre: 'Trois origines',
            liste: ['**Naturelles** : coton, lin (cellulose) ; laine, soie (protéines).', '**Artificielles** : un polymère naturel transformé. La viscose, faite de cellulose de bois.', '**Synthétiques** : des polymères issus du pétrole. Polyester, nylon (polyamide), acrylique.'] },
          { titre: 'Teindre une fibre',
            texte: 'On teint avec un **colorant**, qui se **dissout** dans le bain et **pénètre** la fibre. Pour fixer les colorants naturels, on utilise souvent un **mordant** comme l\'alun.',
            exemple: 'Pelures d\'oignon : jaune-orangé. Curcuma : jaune vif. Chou rouge : du violet au vert selon l\'acidité du bain.' },
          { titre: 'Reconnaître un plastique sans le brûler',
            etapes: ['Dans l\'**eau** : le PE et le PP **flottent** (moins denses que l\'eau). Le PS, le PET, le PVC coulent.', 'Dans l\'**eau très salée** : le PS remonte, le PET et le PVC restent au fond.', 'Le **code de recyclage** (triangle avec un chiffre) dit aussi le plastique : 1 PET, 2 PEHD, 3 PVC, 4 PEBD, 5 PP, 6 PS.'] }
        ] },
      { id: 'cartes', type: 'cartes', titre: 'Les mots des polymères',
        consigne: 'Retourne chaque carte.',
        items: [
          { recto: 'Monomère', verso: 'La petite molécule de départ.', ex: 'L\'éthylène.', svg: 'polymeres' },
          { recto: 'Motif', verso: 'Le morceau qui se répète dans la chaîne.' },
          { recto: 'Indice de polymérisation', verso: 'Le nombre de motifs dans une chaîne : n = masse de la chaîne ÷ masse du motif.' },
          { recto: 'Plastifiant', verso: 'Adjuvant qui assouplit un plastique.' },
          { recto: 'Biosourcé', verso: 'Fabriqué à partir de plantes.' },
          { recto: 'Biodégradable', verso: 'Décomposé par des micro-organismes.' }
        ] },
      { id: 'bioplastique', type: 'atelier', titre: 'Atelier · le bioplastique à l\'amidon, mains libres',
        consigne: 'Deux recettes, avec et sans glycérine, pour voir l\'effet d\'un plastifiant. Lance le mode lecture, pose le téléphone.',
        materiel: ['Fécule de pomme de terre (ou de maïs)', 'Glycérine (en pharmacie) et vinaigre blanc', 'Eau, une cuillère à soupe et une cuillère à café', 'Une petite casserole et une plaque chauffante (tenue par le professeur)', 'Papier sulfurisé, moules en silicone, pigment ou colorant alimentaire'],
        securite: ['La plaque et le mélange chaud **brûlent** : c\'est le professeur qui chauffe et qui verse.', 'Rien n\'est à goûter, même si les ingrédients sont alimentaires.'],
        etapes: [
          { t: 'Recette A : dans la casserole, **1 cuillère à soupe de fécule**, **4 cuillères à soupe d\'eau**, **1 cuillère à café de vinaigre**, **1 cuillère à café de glycérine**.', d: 90 },
          { t: 'Ajoute une pointe de pigment ou deux gouttes de colorant. Mélange à froid, sans grumeaux.', d: 45 },
          { t: 'Chauffage à feu doux par le professeur, en remuant sans arrêt. Le mélange s\'épaissit et devient **translucide** : l\'amidon forme un gel.', d: 300, attente: true },
          { t: 'Le professeur coule le gel sur le papier sulfurisé ou dans un moule. Étale en couche de 2 à 3 mm.', d: 60 },
          { t: 'Recette B : la même chose, **sans glycérine**. Prépare-la à froid pendant que la casserole est rincée.', d: 90 },
          { t: 'Chauffage de la recette B, toujours en remuant.', d: 300, attente: true },
          { t: 'Coulée de la recette B à côté de la A. Note bien laquelle est laquelle.', d: 60 },
          { t: 'Laisse sécher **deux jours** à l\'air. Tu compareras la souplesse des deux plaques à la prochaine séance.', d: 30 }
        ],
        fin: '**Bravo, tu as synthétisé un biopolymère.** Laisse sécher, rince la casserole à l\'eau chaude et lave-toi les mains.' },
      { id: 'debrief', type: 'qcm', titre: 'Débrief du bioplastique (après séchage)',
        consigne: 'Compare tes deux plaques sèches.',
        questions: [
          { q: 'La plaque sans glycérine est cassante, celle avec glycérine est souple. La glycérine est un…', choix: ['pigment', 'plastifiant', 'solvant'], ok: 1, pourquoi: 'Elle se glisse entre les chaînes et les rend plus mobiles.' },
          { q: 'L\'amidon est un polymère…', choix: ['naturel', 'synthétique', 'métallique'], ok: 0 },
          { q: 'Ton bioplastique est…', choix: ['biosourcé et biodégradable', 'issu du pétrole', 'thermodurcissable'], ok: 0, pourquoi: 'Fabriqué à partir d\'une plante, et décomposé par les micro-organismes.' },
          { q: 'Le gel est devenu translucide en chauffant parce que…', choix: ['les grains d\'amidon se sont ouverts et leurs chaînes se sont dispersées dans l\'eau', 'le vinaigre s\'est évaporé', 'le pigment s\'est dissous'], ok: 0 }
        ] },
      { id: 'g-indice', type: 'guide', titre: 'Pas à pas · L\'indice de polymérisation', n: 6,
        consigne: 'La masse d\'une chaîne [r:en rouge], la masse d\'un motif [b:en bleu]. On cherche combien de perles compte le collier.',
        fabrique: GUIDE6(exoIndice, tirerIndice) },
      { id: 'bilan', type: 'qcm', titre: 'Bilan du module', final: true,
        consigne: 'Huit questions mélangées. 70 % pour valider.',
        questions: [
          { q: 'Un polymère est…', choix: ['un motif répété un très grand nombre de fois', 'un mélange de métaux', 'un solvant'], ok: 0 },
          { q: 'Dans une polycondensation, il se forme aussi…', choix: ['une petite molécule, souvent de l\'eau', 'de la lumière', 'rien d\'autre'], ok: 0 },
          { q: 'Un thermoplastique…', choix: ['ramollit à la chaleur et se recycle', 'ne fond jamais', 'est toujours naturel'], ok: 0 },
          { q: 'Une résine époxy durcie est…', choix: ['thermoplastique', 'thermodurcissable', 'un élastomère'], ok: 1 },
          { q: 'Un plastique biosourcé est forcément biodégradable.', choix: ['Vrai', 'Faux'], ok: 1, pourquoi: 'Le polyéthylène « vert » est biosourcé et ne se dégrade pas.' },
          { q: 'La laine et la soie sont faites de…', choix: ['cellulose', 'protéines', 'pétrole'], ok: 1 },
          { q: 'Une chaîne de 84 000 g/mol, motif de 42 g/mol : n = ?', choix: ['200', '2 000', '20 000'], ok: 1, pourquoi: '84 000 ÷ 42 = 2 000.' },
          { q: 'Un plastique qui flotte sur l\'eau est sans doute…', choix: ['du polyéthylène ou du polypropylène', 'du PVC', 'du PET'], ok: 0 }
        ] }
    ]
  };
})();
