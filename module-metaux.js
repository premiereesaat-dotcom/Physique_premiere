/* Module — Métaux, rouille et alliages (thème « Connaître et transformer les matériaux », entrée « Matériaux métalliques »).
   Capacités du BO : oxydation, réduction, couple oxydant/réducteur ; équation d'oxydoréduction par les demi-équations ;
   tests de cations ; réactions spontanées et forcées ; action des acides ; métaux nobles ; rouille et passivation ;
   protection contre la corrosion ; cycle de vie d'un métal ; aspect de surface ; alliages (inox, bronze, laiton). */
window.MODULES = window.MODULES || {};
(function () {
  /* Rouille et alumine, en coupe : une croûte poreuse qui laisse passer l'air et l'eau, ou une peau fine et étanche. */
  const corrosion = () => `<svg viewBox="0 0 340 170" class="graphe" role="img" aria-label="La rouille poreuse laisse passer l'eau et l'air, la couche d'alumine protège l'aluminium">
      <rect class="t" x="16" y="100" width="140" height="40"/><text class="et c" x="86" y="126">fer</text>
      <path class="plein b t" d="M16 100l10-14 8 8 10-16 8 12 12-10 6 14 12-8 10 12 10-16 10 10 12-8 6 8V100z"/>
      <g class="t e"><path d="M40 40V86M34 78l6 8 6-8"/><path d="M110 40V90M104 82l6 8 6-8"/></g><text class="gd c" x="75" y="32">eau et air passent</text>
      <rect class="t" x="186" y="100" width="140" height="40"/><text class="et c" x="256" y="126">aluminium</text>
      <path class="t b" d="M186 96H326" stroke-width="4"/>
      <g class="t e"><path d="M220 40V84M214 76l6 8 6-8"/><path d="M290 40V84M284 76l6 8 6-8"/></g><path class="t b" d="M210 72l20 16M230 72l-20 16M280 72l20 16M300 72l-20 16"/>
      <text class="gd c" x="256" y="32">la couche fine bloque tout</text>
      <text class="et c" x="86" y="162">rouille : poreuse</text><text class="et c" x="256" y="162">alumine : étanche</text>
    </svg>`;

  /* ---------- Calcul guidé : équilibrer une oxydoréduction ---------- */
  const PAS = (d, palier) => window.PRISME.pasAPas(d, palier);
  const GUIDE6 = (exo, tirer) => k => window.PRISME.reprendre(exo, tirer, window.PRISME.palierDe(k, 6), k);
  const H = window.HASARD;
  const EXP = { 1: '⁺', 2: '²⁺', 3: '³⁺' };
  const ppcm = (a, b) => { let m = Math.max(a, b); while (m % a || m % b) m++; return m; };
  const coef = c => c === 1 ? '' : c + ' ';
  function exoRedox(A, n, B, m, palier) {
    const L = ppcm(n, m), a = L / n, b = L / m;
    return PAS({ q: `Le métal [r:${A}] (qui devient ${A}${EXP[n]}) réagit avec les ions [b:${B}${EXP[m]}] (qui deviennent ${B}). Équilibre l'équation à l'aide des deux demi-équations.`,
      depart: `[r:${A} → ${A}${EXP[n]} + ${n} e⁻]     [b:${B}${EXP[m]} + ${m} e⁻ → ${B}]`,
      pas: [{ q: `Combien d'électrons [r:${A}] perd-il (oxydation) ?`, rep: n, fleche: `${A} perd des électrons : il est oxydé`, ligne: `[r:${A}] perd [r:${n}] e⁻` },
            { q: `Combien d'électrons un ion [b:${B}${EXP[m]}] gagne-t-il (réduction) ?`, rep: m, fleche: `${B}${EXP[m]} gagne des électrons : il est réduit`, ligne: `[b:${B}${EXP[m]}] gagne [b:${m}] e⁻` },
            { q: `Les électrons perdus doivent être tous gagnés. Plus petit nombre commun aux tables de ${n} et de ${m} ?`, rep: L, fleche: 'on cherche le même nombre d\'électrons des deux côtés', ligne: `[j:${L}] électrons échangés`, aide: `Cherche le plus petit nombre qui est à la fois dans la table de ${n} et dans celle de ${m}.` },
            { q: `Combien de [r:${A}] faut-il ? [j:${L}] ÷ [r:${n}] = ?`, rep: a, fleche: `nombre de ${A}`, ligne: `[v:${coef(a) || '1 '}]${A}` },
            { q: `Combien de [b:${B}${EXP[m]}] faut-il ? [j:${L}] ÷ [b:${m}] = ?`, rep: b, fleche: `nombre de ${B}${EXP[m]}`, ligne: `[v:${coef(a)}${A} + ${coef(b)}${B}${EXP[m]} → ${coef(a)}${A}${EXP[n]} + ${coef(b)}${B}]` }],
      fin: [{ q: `Nombre devant ${A} :`, rep: a, aide: `${L} électrons échangés, ÷ ${n}.` }, { q: `Nombre devant ${B}${EXP[m]} :`, rep: b, aide: `${L} électrons échangés, ÷ ${m}.` }],
      bravo: `${coef(a)}${A} + ${coef(b)}${B}${EXP[m]} → ${coef(a)}${A}${EXP[n]} + ${coef(b)}${B} : ${L} électrons passent de ${A} à ${B}${EXP[m]}.` }, palier);
  }
  const COUPLES = [['Fe', 2, 'Cu', 2], ['Zn', 2, 'Cu', 2], ['Cu', 2, 'Ag', 1], ['Zn', 2, 'Ag', 1], ['Fe', 2, 'Ag', 1], ['Al', 3, 'Ag', 1], ['Al', 3, 'Cu', 2], ['Al', 3, 'Fe', 2]];
  const tirerRedox = k => k < 2 ? H.choix(COUPLES.slice(0, 2)) : k < 4 ? H.choix(COUPLES.slice(2, 6)) : H.choix(COUPLES.slice(5));

  window.MODULES['metaux'] = {
    intro: 'Pourquoi une grille rouille et pas une casserole en aluminium ? Comment le graveur creuse-t-il sa plaque de cuivre ? Tout cela, c\'est de l\'**oxydoréduction** : des électrons qui passent d\'un atome à un autre. Ce module t\'apprend à les suivre, à protéger un métal, et à reconnaître les **alliages** des sculpteurs et des orfèvres. L\'atelier : la **gravure à l\'eau-forte**.',
    activites: [
      { id: 'redox', type: 'lecon', titre: 'Des électrons qui changent de main',
        consigne: 'Deux mots, oxydation et réduction, et ils vont toujours ensemble.',
        blocs: [
          { titre: 'Oxydation et réduction',
            liste: ['Une **oxydation** est une **perte d\'électrons**. Le métal fer devient un ion fer : Fe → Fe²⁺ + 2 e⁻.', 'Une **réduction** est un **gain d\'électrons**. L\'ion cuivre devient du cuivre métal : Cu²⁺ + 2 e⁻ → Cu.', 'Ce qui perd les électrons est le **réducteur** ; ce qui les gagne est l\'**oxydant**. Cu²⁺/Cu est un **couple oxydant/réducteur**.'],
            exemple: 'Un clou de fer dans une solution bleue de sulfate de cuivre se couvre de cuivre rouge : Fe + Cu²⁺ → Fe²⁺ + Cu. Le fer a donné ses électrons aux ions cuivre.' },
          { titre: 'Écrire l\'équation',
            etapes: ['Écris les deux **demi-équations** : celle du métal qui perd des électrons, celle de l\'ion qui en gagne.', 'Fais en sorte que le nombre d\'électrons **perdus** soit égal au nombre d\'électrons **gagnés**.', 'Additionne : les électrons disparaissent de l\'équation finale.'] },
          { titre: 'Spontanée ou forcée',
            liste: ['**Spontanée** : la réaction se fait toute seule, comme le clou dans le sulfate de cuivre.', '**Forcée** : un générateur (une pile) oblige les électrons à aller dans l\'autre sens. C\'est l\'**électrolyse**, qui sert à cuivrer, chromer ou dorer un objet.'] },
          { titre: 'Reconnaître les ions avec la soude',
            texte: 'Quelques gouttes de soude font apparaître un **précipité** coloré : **bleu** pour Cu²⁺, **vert** pour Fe²⁺, **rouille** pour Fe³⁺, **blanc** pour Zn²⁺ et Al³⁺.' }
        ] },
      { id: 'corrosion', type: 'lecon', titre: 'Rouille, passivation, métaux nobles',
        consigne: 'Pourquoi certains métaux tiennent des siècles.',
        blocs: [
          { titre: 'Rouille et alumine', fig: corrosion,
            liste: ['Le **fer** réagit avec le dioxygène et l\'eau : il **rouille**. La rouille est **poreuse** et s\'effrite : l\'eau et l\'air continuent de passer, la corrosion **continue** jusqu\'au cœur.', 'L\'**aluminium** s\'oxyde aussi, mais sa couche d\'**alumine** est fine, étanche et collée au métal : elle le **protège**. C\'est la **passivation**.'] },
          { titre: 'Les acides et les métaux nobles',
            texte: 'Un acide attaque beaucoup de métaux : le zinc ou le fer y font des bulles de **dihydrogène**. L\'**or**, l\'**argent** et le **platine** s\'oxydent très difficilement : ce sont des **métaux nobles**, d\'où leur usage en bijouterie et en dorure.' },
          { titre: 'Protéger et décorer un métal',
            liste: ['**Peinture, vernis** : une barrière contre l\'air et l\'eau.', '**Galvanisation** : une couche de **zinc**, qui s\'oxyde à la place du fer.', '**Chromage**, **dorure** : un dépôt de métal par électrolyse.', '**Anodisation** : on épaissit la couche d\'alumine ; encore poreuse, elle peut être **teinte** de toutes les couleurs.', '**Patine** : une corrosion voulue, comme le vert-de-gris d\'un bronze.'] },
          { titre: 'Le cycle de vie',
            texte: 'Du **minerai** (bauxite pour l\'aluminium, hématite pour le fer) au métal, il faut beaucoup d\'énergie. Le métal est ensuite fondu, laminé, forgé, usiné. Il se **recycle sans fin** : recycler l\'aluminium économise environ 95 % de l\'énergie nécessaire pour le produire à partir du minerai.' }
        ] },
      { id: 'alliages', type: 'cartes', titre: 'Les alliages des artisans',
        consigne: 'Un alliage est un mélange d\'un métal avec d\'autres éléments. Retourne chaque carte.',
        items: [
          { recto: 'Bronze', verso: 'Cuivre + étain.', ex: 'Sculpture, cloches, médailles.', svg: 'metaux' },
          { recto: 'Laiton', verso: 'Cuivre + zinc.', ex: 'Poignées, instruments de musique, bijoux fantaisie.' },
          { recto: 'Acier', verso: 'Fer + un peu de carbone (moins de 2 %).', ex: 'Outils, structures.' },
          { recto: 'Acier inoxydable', verso: 'Fer + chrome (au moins 10,5 %), souvent + nickel. Le chrome le passive.', ex: 'Couverts, mobilier urbain.' },
          { recto: 'Or 18 carats', verso: '75 % d\'or + argent et cuivre, pour le rendre plus dur.', ex: 'Bijouterie.' },
          { recto: 'Métal noble', verso: 'Un métal qui s\'oxyde très difficilement.', ex: 'Or, argent, platine.' }
        ] },
      { id: 'tri', type: 'tri', titre: 'Oxydation ou réduction ?',
        consigne: 'Range chaque transformation.',
        categories: ['Oxydation : perte d\'électrons', 'Réduction : gain d\'électrons'],
        items: [
          { t: 'Fe → Fe²⁺ + 2 e⁻', c: 0 }, { t: 'Zn → Zn²⁺ + 2 e⁻', c: 0 }, { t: 'Une grille qui rouille', c: 0 }, { t: 'Al → Al³⁺ + 3 e⁻', c: 0 },
          { t: 'Cu²⁺ + 2 e⁻ → Cu', c: 1 }, { t: 'Ag⁺ + e⁻ → Ag', c: 1 }, { t: 'Le cuivre qui se dépose sur le clou', c: 1, pourquoi: 'Les ions Cu²⁺ gagnent des électrons et deviennent du cuivre métal : réduction.' }
        ] },
      { id: 'protection', type: 'association', titre: 'Le bon traitement',
        consigne: 'Relie chaque objet au traitement qui le protège ou le décore.',
        paires: [['Une glissière d\'autoroute en acier', 'Galvanisation (zinc)'], ['Un boîtier d\'ordinateur en aluminium coloré', 'Anodisation teinte'], ['Une statue en bronze verdie', 'Patine'],
          ['Un portail en fer', 'Peinture antirouille'], ['Un cadre doré', 'Dorure à la feuille ou par électrolyse']] },
      { id: 'gravure', type: 'atelier', titre: 'Atelier · la gravure à l\'eau-forte, mains libres',
        consigne: 'Le perchlorure de fer creuse le cuivre là où tu as gratté le vernis. Lance le mode lecture, pose le téléphone loin du bain.',
        materiel: ['Une petite plaque de cuivre', 'Du vernis à graver (ou un marqueur permanent épais comme réserve)', 'Une pointe sèche ou un clou', 'Du ruban adhésif d\'emballage', 'Un bac en plastique avec du perchlorure de fer (préparé par le professeur)', 'Une pince en plastique, de l\'eau, de l\'alcool ou de l\'acétone, du papier absorbant'],
        securite: ['**Gants, lunettes et blouse** obligatoires. Le perchlorure de fer est corrosif et tache définitivement.', 'C\'est le **professeur** qui plonge et sort la plaque du bain.', 'Le bain usé ne va jamais dans l\'évier : il est récupéré pour être traité.'],
        etapes: [
          { t: 'Dégraisse la plaque : frotte-la avec un peu de blanc de Meudon et d\'eau, rince, sèche. Ne touche plus la face avec les doigts.', d: 90 },
          { t: 'Couvre la face de **vernis** (ou noircis-la entièrement au marqueur). Laisse sécher.', d: 180, attente: true },
          { t: 'Protège le **dos** et les **bords** avec le ruban adhésif.', d: 60 },
          { t: 'Dessine à la **pointe** : gratte le vernis pour mettre le cuivre à nu. Seuls ces traits seront creusés.', d: 360 },
          { t: 'Le professeur plonge la plaque dans le **perchlorure de fer**. Les ions Fe³⁺ **oxydent** le cuivre mis à nu, qui passe en solution.', d: 45 },
          { t: 'Temps de **morsure**. Plus il est long, plus les traits sont profonds et noirs à l\'impression.', d: 900, attente: true },
          { t: 'Le professeur sort la plaque avec la pince et la rince longuement à l\'eau.', d: 60 },
          { t: 'Enlève le vernis à l\'alcool ou à l\'acétone, avec du papier absorbant. Ton dessin est **creusé** dans le cuivre.', d: 120 },
          { t: 'Range les gants et le papier sale dans le sac prévu, pas à la poubelle ordinaire.', d: 40 }
        ],
        fin: '**Bravo, ta plaque est gravée.** Retire les gants en les retournant, puis lave-toi les mains.' },
      { id: 'debrief', type: 'qcm', titre: 'Débrief de la gravure',
        consigne: 'Mets des mots de chimiste sur ton geste d\'artiste.',
        questions: [
          { q: 'Dans le bain, le cuivre mis à nu…', choix: ['est oxydé : il perd des électrons', 'est réduit : il gagne des électrons', 'ne réagit pas'], ok: 0, pourquoi: 'Cu → Cu²⁺ + 2 e⁻ : il passe en solution, d\'où le creux.' },
          { q: 'Les ions Fe³⁺ du bain jouent le rôle…', choix: ['d\'oxydant', 'de réducteur', 'de vernis'], ok: 0 },
          { q: 'Le vernis protège le cuivre parce qu\'il…', choix: ['empêche le bain de toucher le métal', 'réagit avec le bain', 'rend le cuivre noble'], ok: 0 },
          { q: 'Cette réaction s\'est faite sans pile. Elle est…', choix: ['spontanée', 'forcée'], ok: 0 },
          { q: 'Une morsure plus longue donne…', choix: ['des traits plus profonds', 'des traits plus fins', 'aucune différence'], ok: 0 }
        ] },
      { id: 'g-redox', type: 'guide', titre: 'Pas à pas · Équilibrer une oxydoréduction', n: 6,
        consigne: 'Le métal qui perd des électrons [r:en rouge], l\'ion qui en gagne [b:en bleu], le nombre d\'électrons échangés [j:surligné]. Autant d\'électrons perdus que gagnés.',
        fabrique: GUIDE6(exoRedox, tirerRedox) },
      { id: 'bilan', type: 'qcm', titre: 'Bilan du module', final: true,
        consigne: 'Huit questions mélangées. 70 % pour valider.',
        questions: [
          { q: 'Une oxydation est…', choix: ['une perte d\'électrons', 'un gain d\'électrons', 'une perte d\'oxygène'], ok: 0 },
          { q: 'Dans Cu²⁺ + 2 e⁻ → Cu, l\'ion Cu²⁺ est…', choix: ['réduit', 'oxydé'], ok: 0 },
          { q: 'Pourquoi le fer rouille-t-il jusqu\'au cœur ?', choix: ['La rouille est poreuse et laisse passer l\'eau et l\'air', 'Le fer est un métal noble', 'La rouille attire l\'eau'], ok: 0 },
          { q: 'L\'aluminium résiste à la corrosion grâce à…', choix: ['sa couche d\'alumine étanche', 'sa couleur', 'son poids léger'], ok: 0 },
          { q: 'Le bronze est un alliage de…', choix: ['cuivre et étain', 'cuivre et zinc', 'fer et chrome'], ok: 0 },
          { q: 'L\'acier inoxydable contient surtout du fer et…', choix: ['du chrome', 'de l\'or', 'de l\'étain'], ok: 0 },
          { q: 'Un dépôt de cuivre obtenu avec une pile est une réaction…', choix: ['spontanée', 'forcée'], ok: 1 },
          { q: 'Al → Al³⁺ + 3 e⁻ et Cu²⁺ + 2 e⁻ → Cu. Combien d\'électrons échangés au minimum ?', choix: ['5', '6', '3'], ok: 1, pourquoi: '6 est dans la table de 3 et dans celle de 2 : 2 Al + 3 Cu²⁺ → 2 Al³⁺ + 3 Cu.' }
        ] }
    ]
  };
})();
