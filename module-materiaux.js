/* Module — Les familles de matériaux (thème « Connaître et transformer les matériaux », entrée « Généralités sur les matériaux »).
   Capacités du BO : distinguer les grandes classes de matériaux utilisées en design et métiers d'art ; comparer expérimentalement
   des caractéristiques physiques (masse volumique, élasticité, conductivité thermique, absorption acoustique). */
window.MODULES = window.MODULES || {};
(function () {
  /* L'éprouvette graduée avant et après avoir plongé l'échantillon : le niveau monte du volume de l'objet. */
  const eprouvette = (v1 = 50, v2 = 60) => {
    const Y = v => 190 - v * 2.2;
    const tube = (x, v, objet) => `<path class="t" d="M${x} 20V190q0 10 10 10h20q10 0 10-10V20"/>
      ${[20, 40, 60].map(g => `<path class="t" d="M${x} ${Y(g)}h10"/><text class="gd g" x="${x - 4}" y="${Y(g) + 4}">${g}</text>`).join('')}
      <path class="plein" d="M${x} ${Y(v)}H${x + 40}V190q0 10-10 10H${x + 10}q-10 0-10-10z"/><path class="t e" d="M${x} ${Y(v)}h40"/>
      ${objet ? `<rect class="t" x="${x + 12}" y="164" width="16" height="22" fill="var(--carte)"/>` : ''}`;
    return `<svg viewBox="0 0 300 230" class="graphe" role="img" aria-label="Mesure d'un volume par déplacement d'eau">
      ${tube(70, v1, false)}${tube(200, v2, true)}
      <text class="et c" x="90" y="222">avant : ${v1} mL</text><text class="et c" x="220" y="222">après : ${v2} mL</text>
      <path class="t b" d="M130 110h50M170 102l10 8-10 8"/>
    </svg>`;
  };

  /* ---------- Calcul guidé : la masse volumique ---------- */
  const PAS = (d, palier) => window.PRISME.pasAPas(d, palier);
  const GUIDE6 = (exo, tirer) => k => window.PRISME.reprendre(exo, tirer, window.PRISME.palierDe(k, 6), k);
  const H = window.HASARD, nb = H.nb;
  const TABLE = [[1.2, 'du plexiglas'], [1.4, 'du PVC'], [2.5, 'du verre'], [2.7, 'de l\'aluminium'], [7.8, 'de l\'acier'], [8.9, 'du cuivre']];
  function exoRho(m, v1, v2, palier) {
    const V = v2 - v1, r = Math.round(m / V * 100) / 100;
    const mat = TABLE.reduce((a, b) => Math.abs(b[0] - r) < Math.abs(a[0] - r) ? b : a);
    return PAS({ q: `Un échantillon pèse [r:${nb(m)} g]. Plongé dans l'éprouvette, il fait monter l'eau de [b:${nb(v1)} mL] à [b:${nb(v2)} mL]. Quelle est sa masse volumique, en g/cm³ ?`,
      depart: `ρ = [r:m] ÷ [v:V]`,
      pas: [{ q: `Son volume : [b:${nb(v2)}] − [b:${nb(v1)}] = ?`, rep: V, fleche: 'le volume de l\'objet, c\'est la montée de l\'eau (1 mL = 1 cm³)', ligne: `V = [v:${nb(V)}] cm³` },
            { q: `Sa masse volumique : [r:${nb(m)}] ÷ [v:${nb(V)}] = ?`, rep: r, fleche: 'on divise la masse par le volume', ligne: `ρ = [v:${nb(r)}] g/cm³`, aide: `${nb(m)} ÷ ${nb(V)}.` }],
      fin: { q: 'Masse volumique, en g/cm³ :', rep: r, aide: `V = ${nb(v2)} − ${nb(v1)} = ${nb(V)} cm³, puis ${nb(m)} ÷ ${nb(V)}.` },
      bravo: `ρ = ${nb(r)} g/cm³ : d'après la table, c'est sans doute ${mat[1]}. Plus lourd que l'eau (1 g/cm³), il coule.` }, palier);
  }
  const ECH = [[27, 50, 60], [25, 40, 50], [78, 50, 60], [12, 30, 40], [54, 40, 60], [39, 50, 55], [14, 30, 40], [89, 40, 50], [7.5, 20, 25]];
  const tirerRho = k => k < 2 ? H.choix(ECH.slice(0, 4)) : k < 4 ? H.choix(ECH.slice(2, 7)) : H.choix(ECH.slice(4));

  window.MODULES['materiaux'] = {
    intro: 'Bois, métal, verre, plastique, céramique : un designer choisit ses matériaux comme un peintre ses couleurs. Ce module range les matériaux en **quatre familles** et t\'apprend à les comparer : **masse volumique**, chaud ou froid au toucher, souple ou cassant, sonore ou étouffé. L\'atelier : la **boîte d\'échantillons**, comme dans une matériauthèque d\'école de design.',
    activites: [
      { id: 'familles', type: 'lecon', titre: 'Quatre familles de matériaux',
        consigne: 'Presque tout objet se range dans l\'une de ces familles.',
        blocs: [
          { titre: 'Les familles',
            liste: ['**Organiques** : ils viennent du vivant ou du pétrole, à base de carbone. Bois, papier, cuir, textiles, plastiques.',
              '**Métalliques** : fer, acier, aluminium, cuivre, laiton, or. Brillants, bons conducteurs.',
              '**Minéraux** : pierre, verre, céramique, plâtre, béton. Durs, souvent cassants, résistants à la chaleur.',
              '**Composites** : un mélange de deux matériaux qui se complètent, comme le béton armé ou la fibre de carbone.'] },
          { titre: 'La masse volumique : lourd pour sa taille ?', fig: () => eprouvette(50, 60),
            texte: 'La **masse volumique** ρ (rhô) dit combien pèse un centimètre cube de matériau : **ρ = m ÷ V**, en g/cm³. L\'eau vaut 1 g/cm³ : ce qui est moins dense **flotte**, ce qui est plus dense **coule**.',
            liste: ['liège 0,2 · bois 0,5 à 0,8 · plexiglas 1,2 · verre 2,5 · aluminium 2,7 · acier 7,8 · cuivre 8,9 · or 19,3'],
            exemple: 'Pour mesurer le volume d\'un objet de forme compliquée, on le plonge dans une éprouvette : l\'eau monte exactement de son volume. 1 mL = 1 cm³.' },
          { titre: 'Trois autres propriétés à sentir avec les mains',
            liste: ['**Conductivité thermique** : un métal paraît **froid** parce qu\'il emporte vite la chaleur de ta main. Le bois, le liège, la laine paraissent tièdes : ce sont des **isolants**. Ils sont pourtant à la même température !',
              '**Élasticité** : un matériau élastique reprend sa forme (caoutchouc, ressort, règle en acier). Un matériau **plastique** garde la déformation (pâte à modeler, plomb). Un matériau **fragile** casse sans se déformer (verre, céramique).',
              '**Absorption acoustique** : les matériaux mous et poreux (feutre, mousse, liège) étouffent le son ; les matériaux durs et lisses (carrelage, verre, béton) le renvoient.'] }
        ] },
      { id: 'tri-familles', type: 'tri', titre: 'Range les matériaux',
        consigne: 'Touche un matériau, puis sa famille.',
        categories: ['Organique', 'Métallique', 'Minéral', 'Composite'],
        items: [
          { t: 'Bois de chêne', c: 0 }, { t: 'Feutre de laine', c: 0 }, { t: 'Plexiglas', c: 0, pourquoi: 'Le plexiglas est un plastique : il est organique, malgré son nom de « verre organique ».' }, { t: 'Cuir', c: 0 },
          { t: 'Laiton', c: 1 }, { t: 'Aluminium', c: 1 },
          { t: 'Porcelaine', c: 2 }, { t: 'Verre de bouteille', c: 2 }, { t: 'Plâtre', c: 2 },
          { t: 'Béton armé', c: 3 }, { t: 'Fibre de carbone et résine', c: 3 }
        ] },
      { id: 'assoc', type: 'association', titre: 'Le bon matériau pour la bonne propriété',
        consigne: 'Relie chaque besoin au matériau qui y répond le mieux.',
        paires: [['Un manche de casserole qui ne brûle pas la main', 'Bois'], ['Un panneau qui étouffe le bruit dans une salle', 'Feutre ou mousse'],
          ['Un objet léger qui flotte', 'Liège'], ['Une plaque qui diffuse vite la chaleur', 'Aluminium'], ['Un élastique de reliure', 'Caoutchouc']] },
      { id: 'cartes', type: 'cartes', titre: 'Les mots des matériaux',
        consigne: 'Retourne chaque carte.',
        items: [
          { recto: 'Masse volumique', verso: 'La masse d\'un cm³ de matériau : ρ = m ÷ V.', ex: 'Aluminium : 2,7 g/cm³.', svg: 'materiaux' },
          { recto: 'Conducteur thermique', verso: 'Matériau qui transporte bien la chaleur. Il paraît froid au toucher.', ex: 'Métaux, pierre.' },
          { recto: 'Isolant thermique', verso: 'Matériau qui transporte mal la chaleur. Il paraît tiède.', ex: 'Bois, liège, laine, mousse.' },
          { recto: 'Élastique', verso: 'Il reprend sa forme après déformation.', ex: 'Caoutchouc, ressort.' },
          { recto: 'Fragile', verso: 'Il casse net, sans se déformer avant.', ex: 'Verre, céramique.' },
          { recto: 'Absorbant acoustique', verso: 'Il étouffe le son au lieu de le renvoyer.', ex: 'Feutre, mousse, liège.' }
        ] },
      { id: 'echantillons', type: 'atelier', titre: 'Atelier · la boîte d\'échantillons, mains libres',
        consigne: 'Tu mesures, touches, fais sonner et plies une série d\'échantillons. Lance le mode lecture, pose le téléphone.',
        materiel: ['Des petits échantillons : bois, liège, aluminium, verre (bords polis), plexiglas, feutre, carreau de céramique', 'Une balance de cuisine au gramme', 'Une éprouvette graduée (ou un verre doseur) et de l\'eau', 'Une fiche par échantillon : nom, famille, masse, volume, observations'],
        securite: ['Les échantillons de verre et de céramique doivent avoir des bords polis ou adoucis.', 'Essuie l\'eau renversée tout de suite : le sol devient glissant.'],
        etapes: [
          { t: 'Range tes échantillons en **quatre familles** sur la table : organiques, métalliques, minéraux, composites.', d: 60 },
          { t: 'Pose chaque échantillon une seconde sur ta joue. Classe-les du plus **froid** au plus **tiède**.', d: 90 },
          { t: 'Pèse le premier échantillon qui coule. Note sa **masse** en grammes.', d: 40 },
          { t: 'Remplis l\'éprouvette à moitié. Note le **niveau de départ** en mL.', d: 40 },
          { t: 'Plonge l\'échantillon doucement. Note le **nouveau niveau**. La différence est son **volume** en cm³.', d: 60 },
          { t: 'Recommence avec deux autres échantillons qui coulent.', d: 180 },
          { t: 'Pose le liège et le bois sur l\'eau : ils **flottent**, leur masse volumique est plus petite que celle de l\'eau.', d: 30 },
          { t: 'Tapote chaque échantillon avec un crayon. Lequel **sonne**, lequel **étouffe** le son ?', d: 60 },
          { t: 'Plie doucement le feutre, le plexiglas fin, une chute d\'aluminium. Lequel revient, lequel reste plié ?', d: 60 },
          { t: 'Essuie les échantillons et range-les dans la boîte.', d: 40 }
        ],
        fin: '**Bravo, tes fiches matériaux sont prêtes.** Le calcul de la masse volumique t\'attend dans l\'activité suivante.' },
      { id: 'debrief', type: 'qcm', titre: 'Débrief de la boîte d\'échantillons',
        consigne: 'Mains sèches ? Mets des mots sur tes observations.',
        questions: [
          { q: 'L\'aluminium paraissait plus froid que le liège. Pourquoi ?', choix: ['Il conduit mieux la chaleur et l\'emporte de ta joue', 'Il était vraiment plus froid', 'Il est plus lourd'], ok: 0, pourquoi: 'Ils étaient à la même température : c\'est la conductivité thermique qui change la sensation.' },
          { q: 'Un objet qui flotte sur l\'eau a une masse volumique…', choix: ['plus petite que 1 g/cm³', 'plus grande que 1 g/cm³', 'égale à zéro'], ok: 0 },
          { q: 'Le niveau d\'eau est monté de 50 mL à 58 mL. Le volume de l\'objet est…', choix: ['8 cm³', '58 cm³', '108 cm³'], ok: 0 },
          { q: 'Le feutre étouffait le son du crayon. C\'est un bon…', choix: ['conducteur thermique', 'absorbant acoustique', 'matériau fragile'], ok: 1 },
          { q: 'Le plexiglas est rangé dans les matériaux…', choix: ['minéraux, comme le verre', 'organiques, c\'est un plastique'], ok: 1 }
        ] },
      { id: 'g-rho', type: 'guide', titre: 'Pas à pas · La masse volumique', n: 6,
        consigne: 'La masse [r:en rouge], les niveaux d\'eau [b:en bleu], le volume [v:en vert]. On trouve le volume, puis on divise.',
        fabrique: GUIDE6(exoRho, tirerRho) },
      { id: 'bilan', type: 'qcm', titre: 'Bilan du module', final: true,
        consigne: 'Huit questions mélangées. 70 % pour valider.',
        questions: [
          { q: 'Le cuir appartient à la famille des matériaux…', choix: ['organiques', 'minéraux', 'métalliques'], ok: 0 },
          { q: 'La porcelaine est un matériau…', choix: ['minéral', 'organique', 'composite'], ok: 0 },
          { q: 'La masse volumique se calcule par…', choix: ['m × V', 'm ÷ V', 'V ÷ m'], ok: 1 },
          { q: 'Un objet de 40 g et de 16 cm³ a une masse volumique de…', choix: ['2,5 g/cm³', '640 g/cm³', '0,4 g/cm³'], ok: 0, pourquoi: '40 ÷ 16 = 2,5 g/cm³ : c\'est du verre.' },
          { q: 'Le liège flotte parce que…', choix: ['sa masse volumique est inférieure à celle de l\'eau', 'il est imperméable', 'il est organique'], ok: 0 },
          { q: 'Un métal paraît froid au toucher parce que…', choix: ['il conduit bien la chaleur', 'il est toujours plus froid', 'il est brillant'], ok: 0 },
          { q: 'Un matériau qui reprend sa forme est…', choix: ['élastique', 'fragile', 'plastique'], ok: 0 },
          { q: 'Pour une salle de musique calme, on tapisse les murs de…', choix: ['carrelage', 'feutre ou mousse', 'verre'], ok: 1 }
        ] }
    ]
  };
})();
