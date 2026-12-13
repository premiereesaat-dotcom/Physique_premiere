/* Module — La lumière, visible et invisible (thème « Voir et faire voir des objets », entrée « Généralités sur la lumière »).
   Capacités du BO : relier fréquence, longueur d'onde et énergie d'un photon ; expliquer la luminescence ; intervalle du visible ;
   situer γ, X, UV, visible, IR, micro-ondes, ondes hertziennes ; flux lumineux et éclairement ; utiliser un luxmètre. */
window.MODULES = window.MODULES || {};
(function () {
  /* Couleur approchée d'une lumière de longueur d'onde l (en nm), pour les dessins. Hors du visible : rien. */
  const couleurDe = l => {
    let r = 0, g = 0, b = 0;
    if (l >= 380 && l < 440) { r = (440 - l) / 60; b = 1; } else if (l < 490) { g = (l - 440) / 50; b = 1; } else if (l < 510) { g = 1; b = (510 - l) / 20; }
    else if (l < 580) { r = (l - 510) / 70; g = 1; } else if (l < 645) { r = 1; g = (645 - l) / 65; } else if (l <= 780) { r = 1; }
    const f = l < 420 ? .3 + .7 * (l - 380) / 40 : l > 700 ? .3 + .7 * (780 - l) / 80 : 1;
    const c = v => Math.round(255 * Math.pow(Math.max(0, v * f), .8));
    return l < 380 || l > 780 ? null : `rgb(${c(r)},${c(g)},${c(b)})`;
  };
  /* Le spectre visible, dessiné bande par bande, avec les UV et les infrarouges de part et d'autre. */
  const spectre = () => {
    let d = '';
    for (let l = 380; l < 780; l += 5) d += `<rect x="${60 + (l - 380) * .55}" y="40" width="3" height="50" fill="${couleurDe(l)}"/>`;
    [400, 500, 600, 700, 800].forEach(l => { const x = 60 + (l - 380) * .55; d += `<path class="axe" d="M${x} 92v8"/><text class="gd c" x="${x}" y="114">${l}</text>`; });
    return `<svg viewBox="0 0 340 150" class="graphe" role="img" aria-label="Spectre visible de 400 à 800 nanomètres, entre les ultraviolets et les infrarouges">
      <rect class="t" x="60" y="40" width="220" height="50"/>${d}
      <text class="et c" x="30" y="70">UV</text><text class="et c" x="310" y="70">IR</text>
      <path class="t" d="M14 82h30M296 82h30" stroke-dasharray="3 4"/>
      <text class="gd c" x="170" y="132">longueur d'onde (nm)</text>
      <text class="gd" x="60" y="30">violet</text><text class="gd g" x="280" y="30">rouge</text>
    </svg>`;
  };
  /* Une ondulation dessinée avec sa longueur d'onde : courte (beaucoup d'énergie) ou longue (peu). */
  const onde = () => {
    const vague = (y, lam, n) => { let d = `M20 ${y}`; for (let x = 20; x < 320; x += lam / 2) d += `q${lam / 4} ${n * -18} ${lam / 2} 0`, n = -n; return `<path class="t" d="${d}"/>`; };
    return `<svg viewBox="0 0 340 170" class="graphe" role="img" aria-label="Une onde courte, très énergétique, et une onde longue, peu énergétique">
      ${vague(50, 24, 1).replace('class="t"', 'class="t b"')}${vague(130, 90, 1)}
      <text class="et" x="20" y="18">UV : onde courte, photons très énergétiques</text>
      <text class="et" x="20" y="100">IR : onde longue, photons peu énergétiques</text>
      <path class="t" d="M20 158h90" /><path class="t" d="M20 152v12M110 152v12"/><text class="gd" x="118" y="162">une longueur d'onde λ</text>
    </svg>`;
  };

  /* ---------- Calcul guidé : l'éclairement en lux ---------- */
  const PAS = (d, palier) => window.PRISME.pasAPas(d, palier);
  const GUIDE6 = (exo, tirer) => k => window.PRISME.reprendre(exo, tirer, window.PRISME.palierDe(k, 6), k);
  const H = window.HASARD, nb = H.nb;
  function exoLux(L, l, phi, palier) {
    const S = Math.round(L * l * 1e6) / 1e6, E = Math.round(phi / S);
    return PAS({ q: `Un flux lumineux de [r:${nb(phi)} lm] tombe sur une surface de [b:${nb(L)} m × ${nb(l)} m]. Quel est l'éclairement, en lux ?`,
      depart: `E = [r:Φ] ÷ [b:S]`,
      pas: [{ q: `La surface : [b:${nb(L)}] × [b:${nb(l)}] = ?`, rep: S, fleche: 'on calcule la surface : longueur × largeur', ligne: `S = [b:${nb(S)}] m²` },
            { q: `L'éclairement : [r:${nb(phi)}] ÷ [b:${nb(S)}] = ?`, rep: E, fleche: 'on divise le flux par la surface', ligne: `E = [v:${nb(E)}] lux` }],
      fin: { q: 'Éclairement, en lux :', rep: E, unite: 'lux', aide: `S = ${nb(L)} × ${nb(l)} = ${nb(S)} m², puis E = ${nb(phi)} ÷ ${nb(S)}.` },
      bravo: E <= 50 ? `${nb(E)} lux : parfait pour un dessin ou un textile fragile au musée.` : E <= 200 ? `${nb(E)} lux : l'éclairage d'une salle de peintures dans un musée.` : `${nb(E)} lux : de quoi travailler à sa table, mais trop pour une œuvre sur papier.` }, palier);
  }
  const SALLES = [[2, 2, 800], [3, 2, 1800], [4, 2, 4000], [5, 4, 1000], [2, 1.5, 600], [2.5, 2, 750], [4, 3, 6000], [0.5, 0.4, 10], [1.2, 0.5, 90], [1.5, 1, 225]];
  const tirerLux = k => k < 2 ? H.choix(SALLES.slice(0, 4)) : k < 4 ? H.choix(SALLES.slice(3, 7)) : H.choix(SALLES.slice(6));

  window.MODULES['lumiere'] = {
    intro: 'La lumière que l\'on voit n\'est qu\'une toute petite partie des ondes qui nous entourent. Juste à côté, les **ultraviolets** décolorent les œuvres et font briller les surligneurs ; les **infrarouges** chauffent. Ce module te fait parcourir le spectre, comprendre la **fluorescence**, et mesurer la lumière en **lux**, comme les régisseurs d\'exposition.',
    activites: [
      { id: 'spectre', type: 'lecon', titre: 'Le spectre de la lumière',
        consigne: 'Une seule bande de 400 à 800 nm, et tout le reste est invisible.',
        blocs: [
          { titre: 'La lumière visible', fig: spectre,
            texte: 'La lumière est une **onde électromagnétique**. Sa **longueur d\'onde**, notée λ (lambda), se mesure en **nanomètres** (1 nm = un milliardième de mètre). L\'œil voit de **400 nm** (violet) à **800 nm** (rouge) environ.',
            liste: ['En dessous de 400 nm : les **ultraviolets** (UV), invisibles.', 'Au-dessus de 800 nm : les **infrarouges** (IR), invisibles aussi, mais on les sent sur la peau : c\'est la chaleur d\'un radiateur.'] },
          { titre: 'Toute l\'échelle des ondes',
            texte: 'De la plus courte à la plus longue longueur d\'onde :',
            etapes: ['rayons **γ** (gamma) : radioactivité', 'rayons **X** : radiographie', '**UV** : soleil, lumière noire', '**visible**', '**IR** : chaleur, télécommandes', '**micro-ondes** : four, wifi', '**ondes hertziennes** : radio, télévision'] },
          { titre: 'Le photon : un grain d\'énergie', fig: onde,
            texte: 'La lumière transporte son énergie par petits paquets, les **photons**. Plus la longueur d\'onde est **courte**, plus la **fréquence** est grande et plus chaque photon transporte d\'**énergie**.',
            exemple: 'Un photon UV a assez d\'énergie pour casser les molécules des pigments et du papier : c\'est pour cela que le soleil décolore une affiche. Un photon rouge ou infrarouge n\'en a pas assez.',
            piege: 'Le visible n\'est pas « au milieu » de tout : c\'est une bande minuscule. Les rayons X et les ondes radio sont la même chose que la lumière, avec une autre longueur d\'onde.' }
        ] },
      { id: 'curseur', type: 'explore', titre: 'Parcours le spectre',
        consigne: 'Fais glisser la longueur d\'onde. Où commence l\'invisible ?',
        curseurs: [{ nom: 'l', label: 'Longueur d\'onde λ (nm)', min: 300, max: 900, pas: 10, val: 550 }],
        dessin: v => { const c = couleurDe(v.l); return `<svg viewBox="0 0 300 170" class="graphe" role="img" aria-label="Couleur de la lumière choisie"><rect x="10" y="10" width="280" height="110" rx="14" fill="${c || '#000'}" stroke="currentColor" stroke-width="2"/>${c ? '' : `<text x="150" y="72" text-anchor="middle" fill="#fff" font-size="18" font-weight="700">${v.l < 380 ? 'UV : invisible' : 'infrarouge : invisible'}</text>`}<text class="gd c" x="150" y="150">${v.l} nm</text></svg>`; },
        legende: v => v.l < 380 ? 'Ultraviolet : invisible, et très énergétique.' : v.l > 780 ? 'Infrarouge : invisible, on le sent comme de la chaleur.' : v.l < 450 ? 'Violet, bleu : les photons visibles les plus énergétiques.' : v.l < 570 ? 'Les verts : l\'œil y est le plus sensible.' : 'Jaunes, orangés, rouges.',
        defis: [
          { consigne: 'Trouve un **vert franc**.', test: v => v.l >= 520 && v.l <= 550 },
          { consigne: 'Trouve un **rouge**.', test: v => v.l >= 630 && v.l <= 760 },
          { consigne: 'Passe dans les **ultraviolets**.', test: v => v.l < 380, bravo: 'En dessous de 400 nm environ, l\'œil ne voit plus rien.' },
          { consigne: 'Passe dans les **infrarouges**.', test: v => v.l > 780 }
        ] },
      { id: 'echelle', type: 'ordre', titre: 'Range l\'échelle des ondes',
        consigne: 'Touche les ondes de la **plus courte** à la **plus longue** longueur d\'onde.',
        etapes: ['Rayons γ', 'Rayons X', 'Ultraviolets', 'Lumière visible', 'Infrarouges', 'Micro-ondes', 'Ondes hertziennes (radio)'],
        bravo: 'Exact. Et l\'énergie des photons suit l\'ordre inverse : les γ sont les plus énergétiques.' },
      { id: 'lumi', type: 'lecon', titre: 'La fluorescence',
        consigne: 'Pourquoi un surligneur brille sous la lumière noire.',
        blocs: [
          { titre: 'Absorber de l\'UV, rendre du visible',
            texte: 'Certaines matières **absorbent** des photons UV, très énergétiques, puis **réémettent** une lumière visible. C\'est la **luminescence**. On voit briller l\'objet alors que la lampe envoie surtout de l\'invisible.',
            liste: ['**Fluorescence** : la matière brille seulement pendant qu\'on l\'éclaire (surligneur, eau tonique, dents, papier blanc).', '**Phosphorescence** : elle continue de briller un moment après (étoiles à coller au plafond).'] },
          { titre: 'Le papier qui brille',
            texte: 'Le papier de bureau contient souvent un **azurant optique** : une matière fluorescente qui transforme un peu d\'UV en bleu, pour paraître plus blanc. Sous lumière noire, il brille en bleu. Le papier ancien, le kraft et beaucoup de papiers d\'art n\'en ont pas.',
            exemple: 'Les restaurateurs utilisent cette propriété : sous UV, un vernis ancien et un repeint récent ne brillent pas de la même façon.' },
          { titre: 'Mesurer la lumière',
            liste: ['Le **flux lumineux** Φ, en **lumens** (lm) : toute la lumière qu\'envoie une lampe.', 'L\'**éclairement** E, en **lux** : la lumière reçue par chaque mètre carré. E = Φ ÷ S.', 'On le mesure avec un **luxmètre**.'],
            exemple: 'Au musée : environ 50 lux pour les dessins, aquarelles et textiles, 150 à 200 lux pour les peintures. Une table de travail : 300 à 500 lux.' }
        ] },
      { id: 'cartes', type: 'cartes', titre: 'Les mots de la lumière',
        consigne: 'Retourne chaque carte.',
        items: [
          { recto: 'Longueur d\'onde λ', verso: 'La taille d\'une ondulation, en nanomètres pour la lumière.', ex: 'Le visible : de 400 à 800 nm.' },
          { recto: 'Photon', verso: 'Un grain de lumière, qui transporte une petite quantité d\'énergie.', ex: 'Photon UV : beaucoup d\'énergie.' },
          { recto: 'Fréquence', verso: 'Le nombre d\'ondulations par seconde, en hertz. Plus λ est courte, plus la fréquence est grande.' },
          { recto: 'Luminescence', verso: 'Une matière absorbe de l\'énergie et la rend sous forme de lumière.', ex: 'Fluorescence, phosphorescence.' },
          { recto: 'Lumen (lm)', verso: 'L\'unité du flux lumineux : la lumière émise par une source.', ex: 'Ampoule LED courante : 800 lm.' },
          { recto: 'Lux', verso: 'L\'unité de l\'éclairement : la lumière reçue par mètre carré.', ex: 'Dessin au musée : 50 lux.' }
        ] },
      { id: 'double', type: 'atelier', titre: 'Atelier · le dessin à double lecture, mains libres',
        consigne: 'Un dessin visible le jour, un autre qui n\'apparaît que sous lumière noire. Lance le mode lecture, pose le téléphone.',
        materiel: ['Une lampe UV-A (« lumière noire », 365 ou 395 nm)', 'Un stylo à encre invisible UV, et un surligneur jaune', 'Deux papiers : une feuille de bureau et un papier kraft ou aquarelle', 'Crayon, gouache ou crayons de couleur', 'Un verre d\'eau tonique (facultatif)'],
        securite: ['**Ne regarde jamais la lampe UV en face** et ne la braque pas vers les yeux de quelqu\'un.', 'Allume la lampe seulement le temps d\'observer.'],
        etapes: [
          { t: 'Sur le papier kraft ou aquarelle, fais un **dessin simple** au crayon ou à la gouache : un paysage, un visage.', d: 240 },
          { t: 'Avec le **stylo invisible**, ajoute un **second dessin** ou un message par-dessus. Tu ne le vois presque pas.', d: 120 },
          { t: 'Dans un coin, fais une petite tache de **surligneur jaune**.', d: 20 },
          { t: 'Assombris la pièce et allume la **lampe UV** au-dessus du dessin.', d: 30 },
          { t: 'Le **dessin caché** apparaît : l\'encre absorbe l\'UV et rend de la lumière visible. C\'est la **fluorescence**.', d: 40 },
          { t: 'Regarde la tache de surligneur : elle brille fort. Elle aussi est fluorescente.', d: 30 },
          { t: 'Pose côte à côte la **feuille de bureau** et le **papier kraft**. Lequel brille en bleu ? C\'est l\'**azurant optique**.', d: 45 },
          { t: 'Si tu as de l\'eau tonique, éclaire le verre : elle brille en bleu.', d: 30 },
          { t: 'Éteins la lampe UV. Le dessin caché disparaît aussitôt : ce n\'est pas de la phosphorescence.', d: 30 }
        ],
        fin: '**Bravo, ton dessin à double lecture est prêt.** Range la lampe et le stylo, et rallume la pièce.' },
      { id: 'debrief', type: 'qcm', titre: 'Débrief de l\'atelier',
        consigne: 'Mets des mots sur ce que tu as vu.',
        questions: [
          { q: 'La lampe UV envoie surtout…', choix: ['de la lumière invisible', 'de la lumière rouge', 'de la chaleur'], ok: 0 },
          { q: 'L\'encre invisible brille parce qu\'elle…', choix: ['réfléchit la lumière de la lampe', 'absorbe l\'UV et réémet du visible', 'chauffe'], ok: 1, pourquoi: 'C\'est la définition de la luminescence.' },
          { q: 'Le dessin s\'éteint dès qu\'on éteint la lampe : c\'est de la…', choix: ['fluorescence', 'phosphorescence'], ok: 0 },
          { q: 'La feuille de bureau brille en bleu, le kraft non. Pourquoi ?', choix: ['La feuille de bureau contient un azurant optique', 'Le kraft est plus épais', 'La feuille de bureau est mouillée'], ok: 0 },
          { q: 'Pourquoi ne faut-il pas regarder la lampe UV en face ?', choix: ['Les photons UV sont assez énergétiques pour abîmer l\'œil', 'Elle éblouit en rouge', 'Elle chauffe trop'], ok: 0 }
        ] },
      { id: 'g-lux', type: 'guide', titre: 'Pas à pas · L\'éclairement en lux', n: 6,
        consigne: 'Le flux lumineux [r:en rouge], la surface éclairée [b:en bleu]. Utile pour régler l\'éclairage d\'une exposition.',
        fabrique: GUIDE6(exoLux, tirerLux) },
      { id: 'bilan', type: 'qcm', titre: 'Bilan du module', final: true,
        consigne: 'Huit questions mélangées. 70 % pour valider.',
        questions: [
          { q: 'L\'œil voit les longueurs d\'onde d\'environ…', choix: ['4 à 8 nm', '400 à 800 nm', '4 000 à 8 000 nm'], ok: 1 },
          { q: 'Une onde de 300 nm est…', choix: ['un ultraviolet', 'un infrarouge', 'du rouge'], ok: 0 },
          { q: 'Quels photons transportent le plus d\'énergie ?', choix: ['Les infrarouges', 'Les rouges', 'Les ultraviolets'], ok: 2, pourquoi: 'Plus la longueur d\'onde est courte, plus le photon est énergétique.' },
          { q: 'Les rayons X ont une longueur d\'onde…', choix: ['plus courte que le visible', 'plus longue que le visible', 'égale à celle du vert'], ok: 0 },
          { q: 'Un surligneur qui brille sous lumière noire est…', choix: ['fluorescent', 'phosphorescent', 'radioactif'], ok: 0 },
          { q: 'L\'éclairement se mesure en…', choix: ['lumens', 'lux', 'nanomètres'], ok: 1 },
          { q: 'Une lampe envoie 600 lm sur 3 m². L\'éclairement vaut…', choix: ['200 lux', '1 800 lux', '603 lux'], ok: 0, pourquoi: '600 ÷ 3 = 200 lux.' },
          { q: 'Pour exposer un dessin fragile, on vise environ…', choix: ['50 lux', '500 lux', '5 000 lux'], ok: 0 }
        ] }
    ]
  };
})();
