/* Module — Choisir une lampe (thème « Voir et faire voir des objets », entrée « Utiliser des sources de lumière »).
   Capacités du BO : caractériser une source par son spectre ; phénomènes à l'œuvre dans les lampes ; sécurité ; fibre optique ;
   caractéristiques du laser ; température de couleur et indice de rendu des couleurs ; choisir une lampe selon l'usage et l'environnement. */
window.MODULES = window.MODULES || {};
(function () {
  /* Trois spectres dessinés à la main, sur le même axe de 400 à 700 nm. */
  const spectres = () => {
    const X = l => 40 + (l - 400) * .9, base = [62, 142, 222];
    const cadre = (y, nom) => `<path class="axe" d="M40 ${y}H310M40 ${y}V${y - 58}"/><text class="et" x="44" y="${y - 50}">${nom}</text>`;
    let d = cadre(base[0], 'halogène : continu') + `<path class="crb" d="M40 ${base[0] - 8}C120 ${base[0] - 16} 220 ${base[0] - 34} 310 ${base[0] - 48}"/>`;
    d += cadre(base[1], 'tube fluorescent : des raies');
    [[436, 30], [546, 46], [578, 20], [611, 40], [490, 10]].forEach(([l, h]) => { d += `<path class="crb b" d="M${X(l)} ${base[1]}V${base[1] - h}"/>`; });
    d += cadre(base[2], 'LED blanche : un pic et une bosse') + `<path class="crb" d="M40 ${base[2] - 2}C${X(430)} ${base[2] - 4} ${X(440)} ${base[2] - 50} ${X(452)} ${base[2] - 50}S${X(475)} ${base[2] - 12} ${X(490)} ${base[2] - 14}S${X(540)} ${base[2] - 32} ${X(565)} ${base[2] - 32}S${X(660)} ${base[2] - 8} 310 ${base[2] - 4}"/>`;
    [400, 500, 600, 700].forEach(l => { d += `<text class="gd c" x="${X(l)}" y="238">${l}</text>`; });
    return `<svg viewBox="0 0 340 250" class="graphe" role="img" aria-label="Spectres d'une lampe halogène, d'un tube fluorescent et d'une LED blanche">${d}</svg>`;
  };
  /* La fibre optique : la lumière rebondit sur la paroi et reste prisonnière du cœur. */
  const fibre = () => `<svg viewBox="0 0 340 120" class="graphe" role="img" aria-label="Rayon de lumière qui rebondit dans une fibre optique">
      <path class="plein" d="M10 30H330V90H10z"/><path class="t" d="M10 30H330M10 90H330"/><path class="t" d="M10 20H330M10 100H330" stroke-dasharray="3 4"/>
      <path class="t b" d="M10 70L50 30L110 90L170 30L230 90L290 30L330 70"/>
      <text class="gd" x="12" y="14">gaine</text><text class="gd" x="14" y="62">cœur</text>
    </svg>`;
  /* Couleur d'une lumière selon sa température de couleur (approximation classique), pour le curseur. */
  const kelvin = K => {
    const t = K / 100; let r, g, b;
    r = t <= 66 ? 255 : 329.7 * Math.pow(t - 60, -0.1332);
    g = t <= 66 ? 99.47 * Math.log(t) - 161.12 : 288.12 * Math.pow(t - 60, -0.0755);
    b = t >= 66 ? 255 : t <= 19 ? 0 : 138.52 * Math.log(t - 10) - 305.04;
    const c = v => Math.round(Math.min(255, Math.max(0, v)));
    return `rgb(${c(r)},${c(g)},${c(b)})`;
  };

  /* ---------- Calcul guidé : l'efficacité lumineuse ---------- */
  const PAS = (d, palier) => window.PRISME.pasAPas(d, palier);
  const GUIDE6 = (exo, tirer) => k => window.PRISME.reprendre(exo, tirer, window.PRISME.palierDe(k, 6), k);
  const H = window.HASARD, nb = H.nb;
  function exoEfficacite(phi, P, palier) {
    const e = phi / P;
    return PAS({ q: `Une lampe envoie [r:${nb(phi)} lm] et consomme [b:${nb(P)} W]. Quelle est son efficacité lumineuse, en lumens par watt ?`,
      depart: `efficacité = [r:flux] ÷ [b:puissance]`,
      pas: [{ q: `[r:${nb(phi)}] ÷ [b:${nb(P)}] = ?`, rep: e, fleche: 'on divise la lumière produite par l\'électricité consommée', ligne: `[v:${nb(e)}] lm par watt`, aide: `${nb(phi)} ÷ ${nb(P)}.` }],
      fin: { q: 'Efficacité, en lm/W :', rep: e, aide: `${nb(phi)} ÷ ${nb(P)}.` },
      bravo: e >= 70 ? `${nb(e)} lm/W : c'est une LED, sobre en électricité.` : `${nb(e)} lm/W : c'est une lampe halogène, qui gaspille l'essentiel en chaleur.` }, palier);
  }
  const LAMPES = [[800, 8], [630, 42], [1500, 15], [450, 30], [1200, 10], [2400, 20], [960, 12], [1050, 7], [300, 20]];
  const tirerEfficacite = k => k < 2 ? H.choix(LAMPES.slice(0, 4)) : k < 4 ? H.choix(LAMPES.slice(2, 7)) : H.choix(LAMPES.slice(4));

  window.MODULES['sources'] = {
    intro: 'Une même peinture n\'a pas la même couleur sous une ampoule de salon, sous un néon de bureau ou à la lumière du jour. Ce module t\'apprend à lire l\'emballage d\'une lampe : **kelvins**, **IRC**, lumens et watts. Tu verras aussi comment fonctionnent les LED, les lasers et la fibre optique, et l\'atelier compare **une peinture sous trois lampes**.',
    activites: [
      { id: 'spectres', type: 'lecon', titre: 'Chaque lampe a son spectre',
        consigne: 'Le spectre, c\'est la « recette » de la lumière d\'une lampe : combien de chaque couleur.',
        blocs: [
          { titre: 'Trois façons de produire de la lumière', fig: spectres,
            liste: ['**Incandescence** : un filament très chaud brille (soleil, bougie, halogène). Le spectre est **continu** : toutes les couleurs, beaucoup de rouge.',
              '**Décharge dans un gaz** : un courant traverse un gaz qui émet des **raies** de couleurs précises (enseigne au néon, tube fluorescent, lampe au sodium des rues).',
              '**Électroluminescence** : une LED émet de la lumière quand le courant la traverse. Une LED blanche est une LED **bleue** recouverte d\'une poudre qui rend du **jaune** : un pic bleu et une bosse.'] },
          { titre: 'Lumière chaude ou froide : les kelvins',
            texte: 'La **température de couleur** se lit en kelvins (K) sur l\'emballage.',
            liste: ['1 800 K : une bougie.', '2 700 K : une ampoule « blanc chaud », jaune et douce.', '4 000 K : un blanc neutre.', '6 500 K : la lumière du jour, un peu bleutée.'],
            piege: 'C\'est à l\'envers de l\'intuition : **plus le nombre de kelvins est haut, plus la lumière paraît froide**, bleutée.' },
          { titre: 'L\'indice de rendu des couleurs (IRC)',
            texte: 'L\'**IRC**, sur 100, dit si une lampe montre fidèlement les couleurs. Le soleil et l\'halogène font 100. Une bonne LED fait **90 ou plus** ; une LED bas de gamme, environ 80 : les rouges et les teintes chair y paraissent ternes.',
            exemple: 'Pour peindre, photographier une œuvre ou éclairer une exposition, on choisit un IRC d\'au moins 90.' }
        ] },
      { id: 'kelvins', type: 'explore', titre: 'Le curseur des kelvins',
        consigne: 'Une nature morte éclairée par une lampe dont tu règles la température de couleur.',
        curseurs: [{ nom: 'K', label: 'Température de couleur (K)', min: 1800, max: 8000, pas: 100, val: 4000 }],
        dessin: v => { const c = kelvin(v.K); return `<svg viewBox="0 0 300 200" class="graphe" role="img" aria-label="Nature morte éclairée"><rect x="10" y="10" width="280" height="180" rx="14" fill="${c}" stroke="currentColor" stroke-width="2"/>
          <g fill="none" stroke="#2a2440" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><path d="M30 150H270"/><path d="M90 150c-20-6-24-40 0-52 10-4 20 0 24 6 6-8 20-8 26 2 14 22 0 42-20 44z"/><path d="M114 104c0-8 4-14 10-18"/><path d="M180 150V80h34v70"/><path d="M188 80c0-14 18-14 18 0"/><circle cx="236" cy="138" r="12"/></g></svg>`; },
        legende: v => v.K <= 2000 ? 'Une lumière de bougie : très orangée.' : v.K <= 3200 ? 'Blanc chaud : l\'ambiance d\'un salon.' : v.K <= 4500 ? 'Blanc neutre : un bureau, une salle de classe.' : 'Lumière du jour : idéale pour juger des couleurs, un peu froide.',
        defis: [
          { consigne: 'Éclaire comme une **bougie**.', test: v => v.K <= 2000 },
          { consigne: 'Choisis un **blanc chaud** d\'ampoule de salon.', test: v => v.K >= 2600 && v.K <= 3000 },
          { consigne: 'Choisis la **lumière du jour**.', test: v => v.K >= 6000 && v.K <= 6600, bravo: '6 500 K : la référence des ateliers et des photographes.' }
        ] },
      { id: 'tri-lampes', type: 'tri', titre: 'Comment ces lampes produisent-elles leur lumière ?',
        consigne: 'Range chaque source.',
        categories: ['Incandescence : quelque chose de très chaud', 'Décharge dans un gaz', 'Électroluminescence (LED)'],
        items: [
          { t: 'Le soleil', c: 0 }, { t: 'Une bougie', c: 0 }, { t: 'Une lampe halogène', c: 0 },
          { t: 'Une enseigne au néon', c: 1 }, { t: 'Un tube fluorescent de bureau', c: 1 }, { t: 'Un lampadaire orange au sodium', c: 1 },
          { t: 'Une ampoule LED', c: 2 }, { t: 'Le flash du téléphone', c: 2 }
        ] },
      { id: 'laser', type: 'lecon', titre: 'Laser, fibre optique, sécurité',
        consigne: 'Deux sources très utilisées en design lumière.',
        blocs: [
          { titre: 'Le laser',
            liste: ['**Une seule couleur** (une seule longueur d\'onde) : il est **monochromatique**.', '**Un faisceau fin**, qui s\'élargit très peu : il est **directif**.', '**Toute l\'énergie concentrée** sur un petit point : il est **intense**.'],
            piege: '**On ne pointe jamais un laser vers un œil**, même un petit pointeur : la lumière concentrée peut brûler la rétine. Les lasers sont classés selon leur danger : en classe, seulement des lasers de faible classe, jamais à hauteur de visage.' },
          { titre: 'La fibre optique', fig: fibre,
            texte: 'Un fil de verre ou de plastique très fin. La lumière y **rebondit sur la paroi** sans pouvoir sortir (c\'est la **réflexion totale**) et suit le fil, même courbé.',
            exemple: 'Luminaires en ciel étoilé, textiles lumineux, éclairage de vitrine : la lampe reste cachée, seule la lumière voyage.' },
          { titre: 'Choisir une lampe pour la planète',
            liste: ['L\'**efficacité lumineuse**, en lumens par watt : une LED en donne environ 100, un halogène environ 15.', 'La **durée de vie** : 15 000 à 25 000 heures pour une LED, environ 2 000 pour un halogène.', 'La **fin de vie** : les LED et les tubes fluorescents se rapportent en magasin ou en déchetterie, pour être recyclés.'] }
        ] },
      { id: 'cartes', type: 'cartes', titre: 'Lire l\'emballage d\'une lampe',
        consigne: 'Retourne chaque carte.',
        items: [
          { recto: '2 700 K', verso: 'Une lumière chaude, jaune.', svg: 'sources' },
          { recto: '6 500 K', verso: 'Une lumière du jour, un peu bleutée.' },
          { recto: 'IRC 95', verso: 'Les couleurs sont très fidèles : bon pour peindre et exposer.' },
          { recto: '800 lm', verso: 'La quantité de lumière envoyée : comme une ancienne ampoule de 60 W.' },
          { recto: '8 W', verso: 'L\'électricité consommée chaque seconde.' },
          { recto: 'Monochromatique', verso: 'Une seule couleur, une seule longueur d\'onde : c\'est le cas du laser.' }
        ] },
      { id: 'trois-lampes', type: 'atelier', titre: 'Atelier · une peinture sous trois lampes, mains libres',
        consigne: 'Une même peinture regardée sous trois lumières. Lance le mode lecture, pose le téléphone.',
        materiel: ['Une petite peinture ou un nuancier avec du rouge, du vert, des teintes chair', 'Trois lampes : une ampoule LED 2 700 K, une LED 6 500 K, une lampe bon marché ou un néon', 'Une tablette ou un second téléphone pour les photos', 'Une pièce qu\'on peut assombrir'],
        securite: ['Les lampes halogènes chauffent : ne les touche pas après usage.', 'Ne regarde pas une lampe nue en face.'],
        etapes: [
          { t: 'Pose la peinture contre un mur, la tablette en face, à un mètre. Assombris la pièce.', d: 45 },
          { t: 'Allume seulement la **lampe 2 700 K**. Regarde les blancs et les bleus : ils jaunissent.', d: 40 },
          { t: 'Prends une **photo** sans aucune retouche.', d: 25 },
          { t: 'Éteins-la et allume la **lampe 6 500 K**. Les bleus reviennent, les rouges se calment.', d: 40 },
          { t: 'Prends une **photo** au même endroit.', d: 25 },
          { t: 'Éteins-la et allume la **lampe bon marché**. Regarde les rouges et les teintes chair.', d: 40 },
          { t: 'Prends une **photo**.', d: 25 },
          { t: 'Lis l\'emballage de chaque lampe : note les **kelvins** et l\'**IRC**.', d: 60 },
          { t: 'Rallume la pièce et éteins les lampes. Compare les trois photos.', d: 40 }
        ],
        fin: '**Bravo, tu as vu l\'effet du spectre d\'une lampe sur une œuvre.** Laisse refroidir les lampes avant de les ranger.' },
      { id: 'debrief', type: 'qcm', titre: 'Débrief des trois lampes',
        consigne: 'Mains propres ? Analyse tes trois photos.',
        questions: [
          { q: 'Sous la lampe 2 700 K, les blancs paraissaient…', choix: ['jaunâtres', 'bleutés', 'inchangés'], ok: 0 },
          { q: 'La lampe qui rend le mieux les rouges a…', choix: ['l\'IRC le plus élevé', 'le plus de watts', 'le moins de kelvins'], ok: 0 },
          { q: 'Pour photographier une œuvre pour un catalogue, tu choisis…', choix: ['6 500 K et IRC 95', '2 700 K et IRC 80', 'n\'importe quelle lampe'], ok: 0 },
          { q: 'Pourquoi la même peinture change-t-elle de couleur ?', choix: ['Elle renvoie seulement les couleurs que la lampe lui envoie', 'La peinture chauffe', 'L\'appareil photo se trompe'], ok: 0, pourquoi: 'Si une couleur manque dans le spectre de la lampe, l\'objet ne peut pas la renvoyer.' }
        ] },
      { id: 'g-eff', type: 'guide', titre: 'Pas à pas · L\'efficacité lumineuse', n: 6,
        consigne: 'La lumière produite [r:en rouge], l\'électricité consommée [b:en bleu]. Plus le résultat est grand, plus la lampe est sobre.',
        fabrique: GUIDE6(exoEfficacite, tirerEfficacite) },
      { id: 'bilan', type: 'qcm', titre: 'Bilan du module', final: true,
        consigne: 'Huit questions mélangées. 70 % pour valider.',
        questions: [
          { q: 'Une lampe halogène produit sa lumière par…', choix: ['incandescence', 'décharge dans un gaz', 'électroluminescence'], ok: 0 },
          { q: 'Le spectre d\'une enseigne au néon est fait…', choix: ['de toutes les couleurs', 'de quelques raies', 'seulement d\'UV'], ok: 1 },
          { q: 'Une lumière de 6 500 K paraît…', choix: ['chaude et jaune', 'froide et bleutée', 'rouge'], ok: 1 },
          { q: 'Pour juger les couleurs d\'une peinture, on vise un IRC…', choix: ['d\'au moins 90', 'de 50', 'peu importe'], ok: 0 },
          { q: 'Le laser est…', choix: ['monochromatique et directif', 'blanc et diffus', 'sans danger pour les yeux'], ok: 0 },
          { q: 'Dans une fibre optique, la lumière…', choix: ['rebondit sur la paroi et suit le fil', 'est absorbée', 'sort par les côtés'], ok: 0 },
          { q: 'Une LED de 1 000 lm consomme 10 W. Son efficacité vaut…', choix: ['10 lm/W', '100 lm/W', '1 010 lm/W'], ok: 1, pourquoi: '1 000 ÷ 10 = 100 lm/W.' },
          { q: 'Une LED en fin de vie va…', choix: ['à la poubelle ordinaire', 'au point de collecte pour être recyclée', 'au compost'], ok: 1 }
        ] }
    ]
  };
})();
