/* Module — Verres et céramiques (thème « Connaître et transformer les matériaux », entrée « Matériaux minéraux »).
   Capacités du BO : constituant principal du verre, amorphe et cristallin ; verre minéral et « verre organique » ; rôle d'un fondant ;
   verres colorés ; céramique traditionnelle et céramique technique ; coloration des céramiques ; obtention et propriétés. */
window.MODULES = window.MODULES || {};
(function () {
  /* Atomes rangés (cristal) et atomes en désordre (verre), dessinés point par point. */
  const ordre = () => {
    let a = '', b = '';
    for (let i = 0; i < 6; i++) for (let j = 0; j < 5; j++) a += `<circle class="pt e" cx="${30 + i * 22}" cy="${40 + j * 22}" r="5"/>`;
    const des = [[200, 42], [224, 38], [250, 50], [276, 40], [300, 46], [208, 66], [236, 70], [262, 74], [290, 66], [314, 72], [196, 94], [222, 96], [248, 100], [276, 96], [304, 98], [210, 122], [238, 126], [264, 120], [292, 128], [318, 122], [200, 146], [228, 150], [254, 146], [282, 152], [310, 148]];
    des.forEach(([x, y]) => { b += `<circle class="pt" cx="${x}" cy="${y}" r="5"/>`; });
    return `<svg viewBox="0 0 340 190" class="graphe" role="img" aria-label="À gauche des atomes rangés : un cristal. À droite des atomes en désordre : un verre">${a}${b}
      <text class="et c" x="85" y="180">cristal : rangé</text><text class="et c" x="258" y="180">verre : amorphe</text></svg>`;
  };

  /* ---------- Calcul guidé : la recette d'un verre ---------- */
  const PAS = (d, palier) => window.PRISME.pasAPas(d, palier);
  const GUIDE6 = (exo, tirer) => k => window.PRISME.reprendre(exo, tirer, window.PRISME.palierDe(k, 6), k);
  const H = window.HASARD, nb = H.nb;
  const ING = { sable: 'de sable (silice)', soude: 'de carbonate de sodium (le fondant)', chaux: 'de calcaire (la chaux)' };
  function exoRecette(M, ing, p, palier) {
    const d = p / 100, r = Math.round(M * d * 1000) / 1000;
    return PAS({ q: `Un verrier prépare [r:${nb(M)} kg] de mélange. Il doit contenir [b:${p} %] ${ING[ing]}. Quelle masse en faut-il, en kg ?`,
      depart: `masse = [r:${nb(M)}] × [b:${p} %]`,
      pas: [{ q: `[b:${p} %] en nombre décimal : ${p} ÷ 100 = ?`, rep: d, fleche: 'un pourcentage, c\'est une division par 100', ligne: `[b:${p} %] = [j:${nb(d)}]` },
            { q: `[r:${nb(M)}] × [j:${nb(d)}] = ?`, rep: r, fleche: 'on multiplie la masse totale par ce nombre', ligne: `[v:${nb(r)}] kg ${ING[ing]}` }],
      fin: { q: 'Masse, en kg :', rep: r, unite: 'kg', aide: `${p} % = ${nb(d)}, puis ${nb(M)} × ${nb(d)}.` },
      bravo: `Il faut ${nb(r)} kg ${ING[ing]}.` }, palier);
  }
  const tirerRecette = k => {
    const ing = H.choix(['sable', 'soude', 'chaux']), p = { sable: 70, soude: 15, chaux: 10 }[ing];
    return [k < 2 ? H.choix([10, 20, 100]) : k < 4 ? H.choix([4, 30, 50, 200]) : H.choix([2.5, 12, 35, 7]), ing, p];
  };

  window.MODULES['verres'] = {
    intro: 'Un vitrail, une bouteille, un bol en grès, une prothèse de hanche : tous sont des matériaux **minéraux**, cuits au feu. Ce module explique pourquoi le verre est un solide « en **désordre** », à quoi sert un **fondant**, comment on colore un verre ou un émail, et ce qui distingue une **céramique** de potier d\'une céramique d\'ingénieur. L\'atelier : un **vitrail en sucre**.',
    activites: [
      { id: 'verre', type: 'lecon', titre: 'Le verre, un solide en désordre',
        consigne: 'Du sable, du feu, et des atomes qui n\'ont pas le temps de se ranger.',
        blocs: [
          { titre: 'Amorphe ou cristallin', fig: ordre,
            texte: 'Dans un **cristal** (le sel, le quartz, les métaux), les atomes sont **rangés** en motif régulier. Dans un **verre**, ils sont en **désordre**, comme figés dans un liquide : le verre est **amorphe**. C\'est pour cela qu\'il se ramollit progressivement à la chaleur au lieu de fondre d\'un coup.' },
          { titre: 'La recette du verre ordinaire',
            liste: ['De la **silice** (le **sable**), environ 70 % : le constituant principal.', 'Un **fondant**, le **carbonate de sodium** : il fait fondre le sable à une température bien plus basse (le sable seul fond vers 1 700 °C).', 'De la **chaux** (du calcaire) : elle rend le verre solide et insensible à l\'eau.'] },
          { titre: 'Colorer le verre',
            liste: ['**Oxyde de cobalt** : bleu profond.', '**Oxyde de cuivre** : bleu-vert, ou rouge selon la cuisson.', '**Oxyde de fer** : vert ou brun, la couleur des bouteilles.', '**Oxyde de manganèse** : violet.', '**Or** en particules minuscules : rouge rubis.'],
            exemple: 'Pour un vitrail, on peut colorer le verre dans la masse, peindre une **grisaille** ou un **jaune d\'argent** puis recuire, ou souffler un **verre plaqué** (une fine couche colorée sur du verre clair).' },
          { titre: 'Le « verre organique »',
            texte: 'Le **plexiglas** (PMMA) ressemble au verre, mais c\'est un **plastique**. Il est plus léger et casse moins, mais il se raye plus facilement et ne supporte pas la chaleur.',
            piege: 'Le plexiglas n\'est pas un verre minéral : il ne contient pas de silice.' }
        ] },
      { id: 'ceramique', type: 'lecon', titre: 'Les céramiques',
        consigne: 'De la terre cuite à la céramique des ingénieurs.',
        blocs: [
          { titre: 'La céramique traditionnelle',
            texte: 'On façonne de l\'**argile** mouillée, on la fait **sécher**, puis on la **cuit** : elle devient dure, et ne peut plus redevenir de l\'argile.',
            liste: ['**Terre cuite** : vers 900 à 1 000 °C, poreuse.', '**Faïence** : terre cuite couverte d\'un émail.', '**Grès** : vers 1 200 à 1 300 °C, dense et étanche.', '**Porcelaine** : à base de **kaolin**, vers 1 300 à 1 400 °C, blanche et translucide en couche fine.'] },
          { titre: 'Colorer une céramique',
            liste: ['L\'**engobe** : une argile colorée posée sur la pièce.', 'La **glaçure** ou l\'**émail** : une couche de verre cuite sur la pièce, colorée par des **oxydes métalliques**.', 'Le décor **sous** ou **sur** la glaçure, peint puis cuit.'] },
          { titre: 'La céramique technique',
            texte: 'Fabriquée à partir de poudres très pures (**alumine**, **zircone**), elle est très dure, résiste à la chaleur et à l\'usure : prothèses de hanche, couteaux en céramique, freins de voiture de course, isolants électriques.' }
        ] },
      { id: 'tri', type: 'tri', titre: 'Amorphe ou cristallin ?',
        consigne: 'Range chaque matériau.',
        categories: ['Amorphe (désordre)', 'Cristallin (rangé)'],
        items: [
          { t: 'Vitre de fenêtre', c: 0 }, { t: 'Sucre d\'orge', c: 0, pourquoi: 'Du sucre fondu refroidi vite : ses molécules n\'ont pas eu le temps de se ranger.' }, { t: 'Obsidienne (verre volcanique)', c: 0 }, { t: 'Glaçure d\'un bol', c: 0 },
          { t: 'Sel de cuisine', c: 1 }, { t: 'Sucre en morceaux', c: 1 }, { t: 'Quartz', c: 1 }, { t: 'Cuivre', c: 1 }
        ] },
      { id: 'oxydes', type: 'association', titre: 'Un oxyde, une couleur',
        consigne: 'Relie chaque ajout à la couleur qu\'il donne au verre ou à l\'émail.',
        paires: [['Oxyde de cobalt', 'Bleu profond'], ['Oxyde de fer', 'Vert bouteille ou brun'], ['Oxyde de manganèse', 'Violet'], ['Particules d\'or', 'Rouge rubis'], ['Oxyde de cuivre', 'Bleu-vert']] },
      { id: 'bol', type: 'ordre', titre: 'Fabriquer un bol émaillé',
        consigne: 'Touche les étapes dans l\'ordre.',
        etapes: ['Façonner l\'argile', 'Laisser sécher plusieurs jours', 'Première cuisson : le biscuit', 'Tremper dans l\'émail', 'Deuxième cuisson : l\'émail devient un verre'],
        bravo: 'Exact. L\'émail est cru et poudreux avant la cuisson : c\'est le feu qui le vitrifie.' },
      { id: 'vitrail', type: 'atelier', titre: 'Atelier · le vitrail en sucre, mains libres',
        consigne: 'Du sucre fondu refroidi vite devient un verre : transparent, dur et cassant. Lance le mode lecture, pose le téléphone.',
        materiel: ['200 g de sucre, 70 mL d\'eau, 2 cuillères à soupe de sirop de glucose', 'Colorants alimentaires', 'Une casserole, une plaque chauffante et un thermomètre de cuisine (tenus par le professeur)', 'Un tapis en silicone, des emporte-pièces huilés ou un dessin de vitrail glissé sous le tapis', 'Un morceau de sucre et une loupe'],
        securite: ['Le sucre fondu dépasse 150 °C et **colle à la peau** : c\'est le professeur qui chauffe et qui coule.', 'On ne touche pas le vitrail avant refroidissement complet.'],
        etapes: [
          { t: 'Pose le **tapis en silicone** sur la table, avec ton dessin de vitrail dessous. Place les emporte-pièces huilés.', d: 90 },
          { t: 'Le professeur met dans la casserole le **sucre**, l\'**eau** et le **sirop de glucose**, puis chauffe sans remuer.', d: 60 },
          { t: 'Le sirop bout. On attend qu\'il atteigne **150 °C** au thermomètre : toute l\'eau est partie.', d: 600, attente: true },
          { t: 'Hors du feu, le professeur ajoute quelques gouttes de **colorant**.', d: 30 },
          { t: 'Coulée fine dans les formes, par le professeur. Une couleur par zone de ton vitrail.', d: 120 },
          { t: 'Refroidissement. Ne touche pas.', d: 600, attente: true },
          { t: 'Démoule. Regarde à travers : ton vitrail est **transparent**. Tapote-le : il est dur et **cassant**, comme du verre.', d: 60 },
          { t: 'Regarde à la loupe un **morceau de sucre** : il est fait de petits cristaux brillants. Ton vitrail, lui, n\'en a pas : il est **amorphe**.', d: 60 },
          { t: 'Laisse un morceau de vitrail à l\'air jusqu\'à la prochaine séance. Observe s\'il devient collant et opaque.', d: 30 }
        ],
        fin: '**Bravo, tu as fabriqué un verre… de sucre.** Range ton poste ; la casserole se nettoie à l\'eau chaude.' },
      { id: 'debrief', type: 'qcm', titre: 'Débrief du vitrail en sucre',
        consigne: 'Compare ton vitrail à un vrai verre.',
        questions: [
          { q: 'Ton vitrail est transparent et cassant parce que ses molécules sont…', choix: ['en désordre : il est amorphe', 'rangées en cristaux', 'liquides'], ok: 0 },
          { q: 'Le sucre en morceaux, lui, est…', choix: ['amorphe', 'cristallin'], ok: 1 },
          { q: 'Le sirop de glucose empêchait le sucre de recristalliser. Dans un vrai verre, quel ingrédient abaisse la température de fusion ?', choix: ['Le fondant (carbonate de sodium)', 'Le colorant', 'L\'eau'], ok: 0 },
          { q: 'Si le vitrail devient opaque après quelques jours, c\'est que…', choix: ['l\'humidité a permis aux molécules de se ranger en cristaux', 'il a pris la lumière', 'le colorant a disparu'], ok: 0 },
          { q: 'Pour colorer un vrai vitrail en bleu, on ajoute…', choix: ['de l\'oxyde de cobalt', 'du colorant alimentaire', 'du sucre'], ok: 0 }
        ] },
      { id: 'g-recette', type: 'guide', titre: 'Pas à pas · La recette d\'un verre', n: 6,
        consigne: 'La masse totale [r:en rouge], le pourcentage [b:en bleu]. Verre ordinaire : 70 % de sable, 15 % de fondant, 10 % de chaux, et un peu d\'autres oxydes.',
        fabrique: GUIDE6(exoRecette, tirerRecette) },
      { id: 'bilan', type: 'qcm', titre: 'Bilan du module', final: true,
        consigne: 'Huit questions mélangées. 70 % pour valider.',
        questions: [
          { q: 'Le constituant principal du verre est…', choix: ['la silice (le sable)', 'le calcaire', 'l\'argile'], ok: 0 },
          { q: '« Amorphe » veut dire…', choix: ['dont les atomes sont en désordre', 'transparent', 'coloré'], ok: 0 },
          { q: 'Le fondant sert à…', choix: ['faire fondre le sable à plus basse température', 'colorer le verre', 'le rendre incassable'], ok: 0 },
          { q: 'Le plexiglas est…', choix: ['un verre minéral', 'un plastique'], ok: 1 },
          { q: 'Une céramique technique sert par exemple à faire…', choix: ['une prothèse de hanche', 'une bouteille', 'un vitrail'], ok: 0 },
          { q: 'La porcelaine est faite surtout à partir de…', choix: ['kaolin', 'sable', 'plexiglas'], ok: 0 },
          { q: 'On colore un émail de céramique avec…', choix: ['des oxydes métalliques', 'de l\'eau', 'du vernis'], ok: 0 },
          { q: '20 kg de mélange à 70 % de sable : combien de sable ?', choix: ['14 kg', '7 kg', '1,4 kg'], ok: 0, pourquoi: '20 × 0,70 = 14 kg.' }
        ] }
    ]
  };
})();
