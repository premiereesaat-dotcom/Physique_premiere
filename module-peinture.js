/* Module — Fabriquer une peinture (thème « Voir et faire voir des objets », entrée « Produire des images en peinture »).
   Capacités du BO : citer les constituants d'une peinture (pigments, solvants, liants, charges, siccatifs, additifs),
   expliquer le séchage d'une peinture à l'huile et d'une peinture à l'eau, fabriquer une peinture. */
window.MODULES = window.MODULES || {};
(function () {
  /* ---------- Dessins faits à la main ---------- */
  /* Une couche de peinture vue en coupe, très agrandie : des grains de pigment pris dans le film de liant, posé sur le support. */
  const coupe = () => {
    const grains = [[46, 74, 7], [74, 80, 5], [98, 70, 8], [126, 78, 6], [152, 72, 7], [180, 80, 5], [204, 70, 8], [232, 77, 6], [60, 92, 5], [112, 92, 6], [166, 93, 5], [218, 92, 6], [86, 60, 5], [140, 58, 5], [194, 58, 5]];
    return `<svg viewBox="0 0 360 170" class="graphe" role="img" aria-label="Coupe d'une couche de peinture : grains de pigment dans le liant, sur le support">
      <path class="plein" d="M30 104C30 70 40 50 60 48h190c18 0 22 20 22 56z"/>
      <path class="t" d="M30 104C30 70 40 50 60 48h190c18 0 22 20 22 56"/>
      ${grains.map(([x, y, r]) => `<circle class="pt" cx="${x}" cy="${y}" r="${r}"/>`).join('')}
      <rect class="t" x="20" y="104" width="264" height="26"/>
      <path class="gr" d="M32 130l20-26M62 130l20-26M92 130l20-26M122 130l20-26M152 130l20-26M182 130l20-26M212 130l20-26M242 130l20-26" stroke="currentColor" stroke-width="1.2"/>
      <path class="t" d="M292 66h-28M292 118h-14M24 30l22 34"/>
      <text class="et" x="296" y="70">liant</text>
      <text class="et" x="296" y="122">support</text>
      <text class="et" x="6" y="24">grains de pigment</text>
      <path class="t b" d="M140 42V18M132 26l8-8 8 8"/>
      <text class="et" x="152" y="26">solvant qui s'en va</text>
    </svg>`;
  };
  /* Deux façons de sécher : l'eau qui s'évapore, ou l'huile qui réagit avec le dioxygène de l'air. */
  const sechage = () => `<svg viewBox="0 0 340 190" class="graphe" role="img" aria-label="À gauche l'eau s'évapore de la couche, à droite le dioxygène de l'air entre dans la couche d'huile et relie les molécules">
      <text class="et c" x="80" y="18">à l'eau</text>
      <text class="et c" x="256" y="18">à l'huile</text>
      <path class="t" d="M170 10v170" stroke-dasharray="3 5"/>
      <rect class="t" x="14" y="120" width="134" height="22"/><rect class="t" x="192" y="120" width="134" height="22"/>
      <path class="plein" d="M14 120h134v-24H14z"/>
      <g class="t e">
        <path d="M40 92V44M34 54l6-10 6 10"/><path d="M80 92V36M74 46l6-10 6 10"/><path d="M120 92V44M114 54l6-10 6 10"/>
      </g>
      <text class="gd" x="16" y="166">l'eau s'évapore :</text><text class="gd" x="16" y="180">quelques minutes</text>
      <path class="plein b" d="M192 120h134v-24H192z"/>
      <path class="t" d="M198 108l12-8 12 8 12-8 12 8M262 108l12-8 12 8 12-8 12 8"/>
      <path class="t b" d="M246 108h16"/>
      <g class="t b"><path d="M220 40v40M214 72l6 8 6-8"/><path d="M290 40v40M284 72l6 8 6-8"/></g>
      <text class="et c" x="255" y="58">O₂</text>
      <text class="gd" x="194" y="166">l'huile réagit avec l'air :</text>
      <text class="gd" x="194" y="180">des jours, des semaines</text>
    </svg>`;

  /* ---------- Calculs guidés pas à pas (trois paliers, puis « refais-le en entier ») ---------- */
  const PAS = (d, palier) => window.PRISME.pasAPas(d, palier);
  const GUIDE6 = (exo, tirer) => k => window.PRISME.reprendre(exo, tirer, window.PRISME.palierDe(k, 6), k);
  const H = window.HASARD, nb = H.nb;

  /* Adapter une recette : a g de pigment pour b g de liant ; combien de liant pour c g de pigment ? */
  function exoRecette(a, b, coef, palier) {
    const c = a * coef, L = b * coef;
    return PAS({ q: `Ta recette : [r:${nb(a)} g] de pigment pour [b:${nb(b)} g] de liant. Combien de liant pour [v:${nb(c)} g] de pigment ?`,
      depart: `[r:${nb(a)} g] de pigment  →  [b:${nb(b)} g] de liant`,
      pas: [{ q: `Par combien a-t-on multiplié le pigment ? [v:${nb(c)}] ÷ [r:${nb(a)}] = ?`, rep: coef, fleche: 'on cherche par combien on multiplie le pigment',
              ligne: `[r:${nb(a)}] × [j:${nb(coef)}] = [v:${nb(c)}] g de pigment`, aide: `Divise la nouvelle quantité par l'ancienne : ${nb(c)} ÷ ${nb(a)}.` },
            { q: `On multiplie le liant par le même nombre : [b:${nb(b)}] × [j:${nb(coef)}] = ?`, rep: L, fleche: 'on multiplie le liant par le même nombre',
              ligne: `[b:${nb(b)}] × [j:${nb(coef)}] = [v:${nb(L)}] g de liant`, aide: `${nb(b)} × ${nb(coef)}.` }],
      fin: { q: 'Masse de liant, en grammes :', rep: L, unite: 'g', aide: `${nb(c)} ÷ ${nb(a)} = ${nb(coef)}, puis ${nb(b)} × ${nb(coef)} = ${nb(L)}.` },
      bravo: `Pour ${nb(c)} g de pigment, il faut ${nb(L)} g de liant : la recette garde les mêmes proportions, donc la même peinture.` }, palier);
  }
  const tirerRecette = k => {
    const a = H.choix([4, 6, 8, 10, 12, 20]), b = H.choix([4, 6, 8, 10, 12]);
    const coef = k < 2 ? H.choix([2, 3]) : k < 4 ? H.choix([1.5, 4, 0.5]) : H.choix([2.5, 1.5, 0.5, 5]);
    return [a, b, coef];
  };

  /* Pourcentage de pigment : p g de pigment et l g de liant ; quelle part de la peinture est du pigment ? */
  function exoPourcent(p, l, palier) {
    const T = p + l, f = p / T, P = Math.round(f * 100);
    return PAS({ q: `Tu mélanges [r:${nb(p)} g] de pigment et [b:${nb(l)} g] de liant. Quel pourcentage de la peinture est du pigment ?`,
      depart: `[r:${nb(p)} g] de pigment  +  [b:${nb(l)} g] de liant`,
      pas: [{ q: `La masse totale : [r:${nb(p)}] + [b:${nb(l)}] = ?`, rep: T, fleche: 'on additionne pigment et liant', ligne: `total : [v:${nb(T)}] g` },
            { q: `La part du pigment : [r:${nb(p)}] ÷ [v:${nb(T)}] = ?`, rep: f, fleche: 'on divise le pigment par le total', ligne: `[r:${nb(p)}] ÷ [v:${nb(T)}] = [j:${nb(f)}]`,
              aide: `${nb(p)} ÷ ${nb(T)}. Écris un nombre décimal, par exemple 0,25.` },
            { q: `En pourcentage : [j:${nb(f)}] × 100 = ?`, rep: P, fleche: 'on multiplie par 100', ligne: `[v:${P} %] de pigment` }],
      fin: { q: 'Pourcentage de pigment :', rep: P, aide: `Total ${nb(T)} g, puis ${nb(p)} ÷ ${nb(T)} = ${nb(f)}, puis × 100.` },
      bravo: `La peinture contient ${P} % de pigment et ${100 - P} % de liant.` }, palier);
  }
  const DOSAGES = [[5, 15], [6, 14], [8, 12], [3, 9], [4, 16], [9, 11], [12, 18], [6, 24], [7, 13], [15, 35], [10, 40], [13, 7]];
  const tirerPourcent = k => k < 2 ? H.choix(DOSAGES.slice(0, 4)) : k < 4 ? H.choix(DOSAGES.slice(3, 8)) : H.choix(DOSAGES.slice(6));

  window.MODULES['peinture'] = {
    intro: 'Un tube de gouache, un pot d\'acrylique, la tempera que tu fabriques à l\'atelier : c\'est toujours la même idée. Une **poudre colorée** collée par une **colle**, rendue fluide par un **liquide** qui s\'en va en séchant. Ce module te donne les mots du métier, explique pourquoi certaines peintures sèchent en dix minutes et d\'autres en dix jours, et t\'accompagne pendant l\'atelier **tempera à l\'œuf**, téléphone posé.',
    activites: [
      { id: 'tube', type: 'lecon', titre: 'Ce qu\'il y a dans une peinture',
        consigne: 'Lis, regarde le schéma. Six mots, et tu sais lire l\'étiquette de n\'importe quel tube.',
        blocs: [
          { titre: 'Trois ingrédients indispensables', fig: coupe,
            liste: ['Le **pigment** : une poudre colorée, très fine, qui **ne se dissout pas**. C\'est lui qui donne la couleur.',
              'Le **liant** : la colle. Il entoure chaque grain, le fixe au support, et forme un film en séchant.',
              'Le **solvant** ou **diluant** : le liquide qui rend la peinture fluide. Il s\'évapore en séchant.'] },
          { titre: 'Trois ingrédients en plus',
            liste: ['Les **charges** : des poudres blanches bon marché (craie, kaolin, talc) qui donnent du corps, rendent mat, et coûtent moins cher que le pigment.',
              'Les **siccatifs** : ils font sécher plus vite une peinture à l\'huile.',
              'Les **additifs** : un conservateur (quelques gouttes de vinaigre dans la tempera), un épaississant, un produit qui aide le pigment à se mélanger.'],
            exemple: 'Gouache = pigment + gomme arabique (liant) + eau (diluant) + beaucoup de charge, d\'où son aspect mat et couvrant.' },
          { titre: 'Pigment ou colorant ?',
            texte: 'Un **colorant** se **dissout** dans le liquide, comme le sirop dans l\'eau : il sert à teindre un tissu ou à faire une encre. Un **pigment** reste en grains, comme du sable dans l\'eau : il faut un liant pour le coller.',
            piege: 'Mettre du pigment dans de l\'eau seule ne fait pas une peinture : une fois sec, il repart en poussière au moindre frottement. Sans liant, rien ne tient.' },
          { titre: 'Le liant décide de la technique',
            liste: ['**Tempera** : jaune d\'œuf.', '**Aquarelle** et **gouache** : gomme arabique (une sève d\'acacia).', '**Huile** : huile de lin.', '**Acrylique** : une résine acrylique en minuscules billes dans l\'eau.'] }
        ] },
      { id: 'mots', type: 'cartes', titre: 'Les mots du métier',
        consigne: 'Retourne chaque carte. Essaie de dire la définition avant de la lire.',
        items: [
          { recto: 'Pigment', verso: 'Poudre colorée très fine, insoluble, qui donne la couleur.', ex: 'Ocre jaune, outremer, blanc de titane.', svg: 'couleurs' },
          { recto: 'Liant', verso: 'La colle de la peinture : il fixe le pigment au support et forme le film.', ex: 'Jaune d\'œuf, gomme arabique, huile de lin.', svg: 'peinture' },
          { recto: 'Solvant, diluant', verso: 'Le liquide qui rend la peinture fluide, puis s\'évapore.', ex: 'Eau, essence de térébenthine, white-spirit.' },
          { recto: 'Charge', verso: 'Poudre blanche bon marché qui donne du corps et de la matité.', ex: 'Craie (blanc de Meudon), kaolin, talc.' },
          { recto: 'Siccatif', verso: 'Additif qui accélère le séchage d\'une peinture à l\'huile.', ex: 'Siccatif de Courtrai.' },
          { recto: 'Additif', verso: 'Petite quantité ajoutée pour conserver, épaissir ou mieux mélanger.', ex: 'Quelques gouttes de vinaigre dans la tempera.' },
          { recto: 'Colorant', verso: 'Matière colorée qui se dissout. Elle teint, elle ne couvre pas.', ex: 'Encre, teinture pour tissu.' },
          { recto: 'Émulsion', verso: 'Mélange stable d\'eau et de matière grasse, en fines gouttelettes.', ex: 'Le jaune d\'œuf, la mayonnaise, le liant acrylique.' }
        ] },
      { id: 'ranger', type: 'tri', titre: 'Range les ingrédients',
        consigne: 'Touche un ingrédient, puis la boîte qui lui correspond.',
        categories: ['Pigment', 'Liant', 'Solvant ou diluant', 'Charge', 'Siccatif ou additif'],
        bravo: 'Tout est rangé : tu sais lire une recette de peinture.',
        items: [
          { t: 'Ocre rouge', c: 0 }, { t: 'Bleu outremer', c: 0 }, { t: 'Blanc de titane', c: 0 },
          { t: 'Jaune d\'œuf', c: 1, pourquoi: 'Le jaune d\'œuf colle le pigment : c\'est le liant de la tempera.' },
          { t: 'Gomme arabique', c: 1 }, { t: 'Huile de lin', c: 1, pourquoi: 'L\'huile de lin ne s\'évapore pas : elle durcit et colle le pigment. C\'est un liant.' },
          { t: 'Eau', c: 2 }, { t: 'Essence de térébenthine', c: 2 },
          { t: 'Craie (blanc de Meudon)', c: 3, pourquoi: 'La craie est blanche mais elle ne colore presque pas : c\'est une charge, pas un pigment.' }, { t: 'Kaolin', c: 3 },
          { t: 'Siccatif de Courtrai', c: 4 }, { t: 'Gouttes de vinaigre (conservateur)', c: 4 }
        ] },
      { id: 'techniques', type: 'association', titre: 'Chaque technique a son liant',
        consigne: 'Relie chaque technique à son liant.',
        paires: [
          ['Tempera', 'Jaune d\'œuf'],
          ['Aquarelle', 'Gomme arabique, pigment très fin, transparente'],
          ['Gouache', 'Gomme arabique avec beaucoup de charge, opaque'],
          ['Peinture à l\'huile', 'Huile de lin'],
          ['Acrylique', 'Résine acrylique en billes dans l\'eau']
        ] },
      { id: 'secher', type: 'lecon', titre: 'Comment une peinture sèche',
        consigne: 'Deux façons de sécher, et une question à se poser : est-ce que ça repart à l\'eau une fois sec ?',
        blocs: [
          { titre: 'Séchage physique : l\'eau s\'en va', fig: sechage,
            texte: 'Dans l\'**aquarelle**, la **gouache** et l\'**acrylique**, l\'eau **s\'évapore**. Il ne se passe pas de réaction chimique : c\'est un séchage **physique**. Il prend quelques minutes.',
            liste: ['Aquarelle et gouache : la gomme arabique se redissout dans l\'eau. On peut retravailler une couche sèche au pinceau mouillé.',
              'Acrylique : en séchant, les billes de résine se soudent en un film. Une fois sec, il ne repart plus à l\'eau. Lave tes pinceaux tout de suite !'] },
          { titre: 'Séchage chimique : l\'huile réagit avec l\'air',
            texte: 'L\'**huile de lin** ne s\'évapore pas. Elle **réagit avec le dioxygène de l\'air** : ses molécules s\'accrochent les unes aux autres et forment un film dur. C\'est un séchage **chimique**, qui prend des jours pour être sec au toucher, et des mois à cœur.',
            exemple: 'Un siccatif accélère cette réaction. Une couche d\'huile épaisse sèche en surface d\'abord : dessous, elle reste molle longtemps.',
            piege: 'L\'huile ne sèche pas « en s\'évaporant » : une peinture à l\'huile qui sèche prend même un tout petit peu de masse, puisqu\'elle fixe le dioxygène de l\'air.' },
          { titre: 'Et la tempera ?',
            texte: 'Les deux à la fois. D\'abord l\'eau du jaune d\'œuf s\'évapore : sec au toucher en quelques minutes. Ensuite, lentement, les **protéines** et les **matières grasses** du jaune durcissent : au bout de quelques semaines, la couche ne repart plus à l\'eau.' }
        ] },
      { id: 'quiz-sechage', type: 'qcm', titre: 'Sec ou pas sec ?',
        consigne: 'Une explication suit chaque réponse.',
        questions: [
          { q: 'Une aquarelle sèche…', choix: ['parce que l\'eau s\'évapore', 'parce que la gomme réagit avec l\'air', 'parce que le pigment absorbe l\'eau'], ok: 0, pourquoi: 'L\'eau s\'évapore : c\'est un séchage physique.' },
          { q: 'Une peinture à l\'huile sèche…', choix: ['en quelques minutes', 'en quelques jours au toucher', 'seulement si on la chauffe'], ok: 1, pourquoi: 'L\'huile de lin réagit lentement avec le dioxygène de l\'air.' },
          { q: 'Ta gouache sèche repart quand tu passes un pinceau mouillé. Pourquoi ?', choix: ['Son liant se redissout dans l\'eau', 'Elle n\'était pas sèche', 'Le pigment est soluble'], ok: 0, pourquoi: 'La gomme arabique se redissout : le séchage est réversible.' },
          { q: 'Pourquoi faut-il laver un pinceau à l\'acrylique tout de suite ?', choix: ['Le film d\'acrylique sec ne repart plus à l\'eau', 'L\'acrylique attaque les poils', 'L\'acrylique sèche en réagissant avec l\'air'], ok: 0, pourquoi: 'Les billes de résine se soudent en un film insoluble dans l\'eau.' },
          { q: 'Un siccatif sert à…', choix: ['éclaircir une couleur', 'faire sécher plus vite une peinture à l\'huile', 'diluer la peinture'], ok: 1 },
          { q: 'Le séchage de l\'huile de lin est…', choix: ['physique', 'chimique', 'impossible sans soleil'], ok: 1, pourquoi: 'Une réaction chimique avec le dioxygène transforme l\'huile en film solide.' }
        ] },
      { id: 'tempera', type: 'atelier', titre: 'Atelier · tempera à l\'œuf, mains libres',
        consigne: 'Prépare ton poste, règle le rythme, lance le mode lecture, et pose ton téléphone debout. Tu n\'auras plus à y toucher.',
        materiel: ['Un œuf frais', 'Un petit pot (ou une coquille) et une cuillère à café', 'De l\'eau propre', 'Une plaque de verre ou une soucoupe, et un couteau à palette', 'Des **pigments** en poudre : ocre, terre de Sienne, outremer, blanc de titane…', 'Pinceaux, papier épais ou carton, essuie-tout'],
        securite: ['Les pigments en poudre ne doivent pas voler : verse doucement, **ne souffle jamais dessus**, mouille-les tout de suite.',
          'Rien à la bouche : ni pinceau, ni doigt, ni nourriture sur la table.', 'Allergie à l\'œuf ? Préviens ton professeur avant de commencer.'],
        etapes: [
          { t: 'Casse l\'œuf et **sépare le jaune du blanc**. Garde le jaune dans une moitié de coquille.', d: 40, fig: 'peinture' },
          { t: 'Fais rouler le jaune sur un essuie-tout pour enlever le blanc qui reste.', d: 30 },
          { t: 'Pince la **membrane** du jaune au-dessus du pot et perce-la. Laisse couler le jaune, jette la membrane.', d: 40 },
          { t: 'Ajoute **autant d\'eau que de jaune** et mélange. Voilà ton **liant** : une émulsion.', d: 45 },
          { t: 'Verse un petit tas de **pigment** sur la plaque. Doucement, sans souffler.', d: 25 },
          { t: 'Ajoute quelques gouttes d\'eau et écrase au couteau jusqu\'à une **pâte lisse**. Le pigment mouillé ne vole plus.', d: 60 },
          { t: 'Ajoute à peu près **autant de liant que de pâte**, et mélange bien.', d: 45 },
          { t: 'Passe une **touche test** sur le papier, en couche fine.', d: 30 },
          { t: 'Laisse sécher la touche test. Regarde la surface devenir **mate** : l\'eau s\'évapore.', d: 150, attente: true },
          { t: 'Frotte la touche du bout du doigt. Ça **poudre** ? Pas assez de liant : ajoute un peu de jaune. Ça tient ? Ta peinture est prête.', d: 45 },
          { t: 'Peins en **couches fines**. La tempera sèche vite : avance par petites touches.', d: 90 },
          { t: 'Lave tes pinceaux à l\'eau **tout de suite**, avant que le jaune ne durcisse.', d: 40 }
        ],
        fin: '**Bravo, tu as fabriqué une peinture.** Jette les restes d\'œuf, range ton poste et lave-toi bien les mains.' },
      { id: 'debrief', type: 'qcm', titre: 'Débrief de l\'atelier',
        consigne: 'Mains propres ? Mets des mots de physicien sur ce que tu viens de faire.',
        questions: [
          { q: 'Dans ta tempera, quel ingrédient est le **liant** ?', choix: ['L\'eau', 'Le jaune d\'œuf', 'Le pigment'], ok: 1, pourquoi: 'Le jaune d\'œuf colle les grains de pigment et forme le film.' },
          { q: 'Pourquoi a-t-on mouillé le pigment avant d\'ajouter le jaune ?', choix: ['Pour qu\'il ne vole pas et se mélange bien', 'Pour changer sa couleur', 'Pour le dissoudre'], ok: 0, pourquoi: 'Un pigment ne se dissout pas : on le mouille pour qu\'il ne se respire pas et pour bien séparer les grains.' },
          { q: 'Ta touche test poudrait sous le doigt. Que manquait-il ?', choix: ['Du pigment', 'Du liant', 'De l\'eau'], ok: 1, pourquoi: 'Pas assez de colle autour des grains : ils se détachent.' },
          { q: 'La touche est devenue mate en séchant. Que s\'est-il passé ?', choix: ['L\'eau s\'est évaporée', 'Le pigment a changé de couleur', 'Le jaune a réagi avec la lumière'], ok: 0, pourquoi: 'Un séchage physique : l\'eau du liant est partie.' },
          { q: 'Le jaune d\'œuf mélange de l\'eau et des matières grasses sans qu\'elles se séparent. On dit que c\'est…', choix: ['une solution', 'une émulsion', 'un alliage'], ok: 1 },
          { q: 'Dans un mois, ta tempera repartira-t-elle à l\'eau ?', choix: ['Oui, comme une gouache', 'Non, le jaune aura durci', 'Seulement à l\'eau chaude'], ok: 1, pourquoi: 'Les protéines et les matières grasses du jaune durcissent lentement : le film devient insoluble.' }
        ] },
      { id: 'g-recette', type: 'guide', titre: 'Pas à pas · Adapter une recette', n: 6,
        consigne: 'Le pigment [r:en rouge], le liant [b:en bleu], la nouvelle quantité [v:en vert], le nombre par lequel on multiplie [j:surligné]. Pour garder la même peinture, on multiplie tout par le même nombre.',
        fabrique: GUIDE6(exoRecette, tirerRecette) },
      { id: 'g-pourcent', type: 'guide', titre: 'Pas à pas · Le pourcentage de pigment', n: 6,
        consigne: 'Le pigment [r:en rouge], le liant [b:en bleu], le total [v:en vert]. Les fabricants indiquent souvent la part de pigment : plus elle est haute, plus la peinture couvre.',
        fabrique: GUIDE6(exoPourcent, tirerPourcent) },
      { id: 'bilan', type: 'qcm', titre: 'Bilan du module', final: true,
        consigne: 'Huit questions mélangées. 70 % pour valider le module, et tu peux le refaire autant que tu veux.',
        questions: [
          { q: 'Quel ingrédient donne sa couleur à une peinture ?', choix: ['Le liant', 'Le pigment', 'La charge'], ok: 1, pourquoi: 'Le pigment, une poudre colorée insoluble.' },
          { q: 'Le liant de l\'aquarelle est…', choix: ['l\'huile de lin', 'la gomme arabique', 'le jaune d\'œuf'], ok: 1 },
          { q: 'La craie ajoutée à une gouache est…', choix: ['un pigment', 'un solvant', 'une charge'], ok: 2, pourquoi: 'Elle donne du corps et de la matité, mais presque pas de couleur.' },
          { q: 'Un pigment, dans l\'eau…', choix: ['se dissout', 'reste en grains', 'disparaît'], ok: 1, pourquoi: 'C\'est la différence avec un colorant, qui se dissout.' },
          { q: 'Une peinture à l\'huile sèche par…', choix: ['évaporation de l\'huile', 'réaction de l\'huile avec le dioxygène de l\'air', 'absorption par le papier'], ok: 1 },
          { q: 'Une acrylique sèche ne repart plus à l\'eau, parce que…', choix: ['les billes de résine se sont soudées en film', 'elle a réagi avec la lumière', 'l\'eau est restée piégée'], ok: 0 },
          { q: 'Recette : 4 g de pigment pour 6 g de liant. Pour 12 g de pigment, il faut…', choix: ['14 g de liant', '18 g de liant', '24 g de liant'], ok: 1, pourquoi: '12 ÷ 4 = 3, donc 6 × 3 = 18 g.' },
          { q: '6 g de pigment et 14 g de liant : la peinture contient…', choix: ['6 % de pigment', '30 % de pigment', '43 % de pigment'], ok: 1, pourquoi: 'Total 20 g, 6 ÷ 20 = 0,3, soit 30 %.' }
        ] }
    ]
  };
})();
