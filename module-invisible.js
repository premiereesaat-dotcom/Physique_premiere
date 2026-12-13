/* Module — Voir sous la peinture (thème « Voir et faire voir des objets », entrée « Produire des images de l'invisible »).
   Capacité du BO : extraire et exploiter des informations sur les principes et techniques d'analyse scientifique des objets d'art,
   pour les connaître, les conserver ou les restaurer. */
window.MODULES = window.MODULES || {};
(function () {
  /* Un tableau en coupe : vernis, couches de peinture, dessin préparatoire, préparation, support. Chaque rayonnement s'arrête à son niveau. */
  const couches = () => `<svg viewBox="0 0 340 220" class="graphe" role="img" aria-label="Coupe d'un tableau : chaque rayonnement révèle une couche différente">
      <path class="t" d="M20 70H230"/><text class="gd" x="236" y="74">vernis</text>
      <path class="plein" d="M20 70H230V110H20z"/><text class="gd" x="236" y="94">peinture</text>
      <path class="t b" d="M40 116h20l10-6 12 8 14-4h30" stroke-width="2.5"/><text class="gd" x="236" y="118">dessin</text>
      <path class="t" d="M20 110H230V130H20z"/><text class="gd" x="236" y="134">préparation</text>
      <path class="t" d="M20 130H230V160H20z"/><path class="gr" d="M30 140h190M30 150h190" stroke="currentColor"/><text class="gd" x="236" y="152">support</text>
      <g class="t e"><path d="M50 20V66M44 58l6 8 6-8"/><path d="M110 20V112M104 104l6 8 6-8"/><path d="M180 20V200M174 192l6 8 6-8"/></g>
      <text class="et c" x="50" y="14">UV</text><text class="et c" x="110" y="14">IR</text><text class="et c" x="180" y="14">X</text>
      <text class="gd" x="186" y="214">traverse tout</text>
    </svg>`;

  window.MODULES['invisible'] = {
    intro: 'Avant de restaurer un tableau, les laboratoires de musée le regardent avec des lumières **invisibles**. Les **UV** montrent les retouches, les **infrarouges** le dessin caché sous la peinture, les **rayons X** les repentirs du peintre. Tout cela **sans toucher l\'œuvre**. Dans l\'atelier, tu joues au restaurateur.',
    activites: [
      { id: 'techniques', type: 'lecon', titre: 'Lire un tableau sans y toucher',
        consigne: 'Chaque rayonnement s\'arrête à une profondeur différente.',
        blocs: [
          { titre: 'Un tableau, c\'est un mille-feuille', fig: couches,
            texte: 'Sous la surface : le **vernis**, plusieurs **couches de peinture**, parfois un **dessin préparatoire**, la **préparation** blanche et le **support**. Chaque rayonnement traverse plus ou moins de couches.' },
          { titre: 'Sous ultraviolets : les retouches',
            texte: 'Éclairé en UV, un **vernis ancien** devient **fluorescent**, d\'un voile laiteux verdâtre. Les **repeints récents**, posés par-dessus, apparaissent en **taches sombres**. Le restaurateur sait ainsi ce qui est d\'origine.' },
          { titre: 'En infrarouge : le dessin caché',
            texte: 'Les infrarouges **traversent** beaucoup de couches de peinture, mais ils sont **absorbés par le carbone** (fusain, pierre noire, encre). Une caméra infrarouge révèle le **dessin préparatoire** et les hésitations du peintre : c\'est la **réflectographie infrarouge**.' },
          { titre: 'Aux rayons X : les repentirs et les pigments',
            liste: ['La **radiographie** traverse tout le tableau. Les pigments au **plomb** (blanc de plomb) arrêtent les rayons X : on voit une première version recouverte, un **repentir**, et même les clous du châssis.',
              'La **fluorescence X** dit quels **éléments chimiques** sont présents en un point : du plomb, du mercure (vermillon), du cuivre (azurite, malachite)… donc quels pigments ont été utilisés, et parfois si une œuvre est un faux.'] },
          { titre: 'Et la lumière visible ?',
            texte: 'Une lampe posée presque à plat, la **lumière rasante**, révèle le **relief** : empâtements, coups de pinceau, craquelures, déformations du support.' }
        ] },
      { id: 'cartes', type: 'cartes', titre: 'Les techniques du laboratoire',
        consigne: 'Retourne chaque carte.',
        items: [
          { recto: 'Photographie sous UV', verso: 'Le vernis ancien fluoresce, les repeints apparaissent sombres.', svg: 'invisible' },
          { recto: 'Réflectographie infrarouge', verso: 'Les IR traversent la peinture et révèlent le dessin au carbone.' },
          { recto: 'Radiographie X', verso: 'Les rayons X traversent tout ; le plomb les arrête. On voit les repentirs.' },
          { recto: 'Fluorescence X', verso: 'Elle identifie les éléments chimiques des pigments, sans prélèvement.' },
          { recto: 'Lumière rasante', verso: 'Une lumière presque à plat montre le relief de la surface.' },
          { recto: 'Repentir', verso: 'Une partie que le peintre a modifiée en repeignant par-dessus.' }
        ] },
      { id: 'assoc', type: 'association', titre: 'Que veut savoir le restaurateur ?',
        consigne: 'Relie chaque question à la technique qui y répond.',
        paires: [['Y a-t-il des retouches récentes ?', 'Photographie sous UV'], ['Le peintre a-t-il fait un dessin avant de peindre ?', 'Réflectographie infrarouge'],
          ['Une autre composition est-elle cachée dessous ?', 'Radiographie X'], ['Quel pigment rouge a été utilisé ?', 'Fluorescence X'], ['La couche picturale se soulève-t-elle ?', 'Lumière rasante']] },
      { id: 'ordre', type: 'ordre', titre: 'Range les rayonnements',
        consigne: 'Touche les rayonnements de la **plus courte** à la **plus longue** longueur d\'onde.',
        etapes: ['Rayons X', 'Ultraviolets', 'Lumière visible (rasante)', 'Infrarouges'],
        bravo: 'C\'est le même ordre que l\'échelle des ondes du module sur la lumière.' },
      { id: 'cas', type: 'qcm', titre: 'Étude de cas',
        consigne: 'Tu es au laboratoire. Lis chaque observation et conclus.',
        questions: [
          { q: 'Sous UV, un portrait montre un voile laiteux, avec trois taches sombres sur la joue. Conclusion ?', choix: ['La joue a été retouchée après le vernissage', 'Le peintre a utilisé du plomb', 'Le tableau est un faux'], ok: 0, pourquoi: 'Les repeints posés sur un vernis ancien ne fluorescent pas comme lui : ils paraissent sombres.' },
          { q: 'En infrarouge, on voit sous un paysage des traits fins qui placent l\'horizon et les arbres. Ce sont…', choix: ['des craquelures', 'le dessin préparatoire au carbone', 'des retouches'], ok: 1 },
          { q: 'La radiographie montre une tête tournée vers la gauche, alors que le personnage regarde à droite. C\'est…', choix: ['un repentir', 'une restauration', 'une erreur de la machine'], ok: 0 },
          { q: 'La fluorescence X trouve du titane dans un blanc daté de 1650. Que penser ?', choix: ['C\'est normal', 'C\'est suspect : le blanc de titane n\'existe que depuis le XXe siècle', 'Le titane vient du vernis'], ok: 1, pourquoi: 'Un pigment plus récent que la date annoncée signale un repeint, ou un faux.' },
          { q: 'Pourquoi ces techniques sont-elles précieuses pour une œuvre ?', choix: ['Elles ne l\'abîment pas', 'Elles nettoient la peinture', 'Elles la rendent plus claire'], ok: 0 }
        ] },
      { id: 'restaurateur', type: 'atelier', titre: 'Atelier · jouer au restaurateur, mains libres',
        consigne: 'Tu caches un dessin et des retouches, un camarade les retrouve. Lance le mode lecture, pose le téléphone.',
        materiel: ['Deux feuilles de papier fin (papier machine)', 'Un crayon graphite gras (4B) ou un fusain', 'De la gouache blanche et une couleur claire', 'Deux blancs : un surligneur ou un blanc fluorescent, et une gouache blanche ordinaire', 'Une lampe UV-A et une lampe de poche ordinaire'],
        securite: ['**Ne regarde jamais la lampe UV en face**, ne la braque pas vers les yeux.', 'Le fusain salit : garde un chiffon à portée de main.'],
        etapes: [
          { t: 'Sur la première feuille, fais un **dessin préparatoire** au crayon gras : une silhouette, une maison.', d: 120 },
          { t: 'Recouvre-le d\'une **couche fine** de gouache claire. Change la composition : déplace un bras, une fenêtre. Tu fais un **repentir**.', d: 240 },
          { t: 'Laisse sécher.', d: 180, attente: true },
          { t: 'Sur la seconde feuille, peins un aplat de couleur. Fais **deux petites retouches** : l\'une au blanc fluorescent, l\'autre à la gouache blanche ordinaire.', d: 180 },
          { t: 'Échange tes feuilles avec un camarade. Tu es maintenant **restaurateur**.', d: 30 },
          { t: 'Feuille 1 : regarde-la **par transparence**, devant une fenêtre ou une lampe. Le dessin caché réapparaît, comme sur une radiographie.', d: 60 },
          { t: 'Feuille 2 : assombris la pièce et éclaire avec la **lampe UV**. Une retouche brille, l\'autre non.', d: 60 },
          { t: 'Éclaire maintenant les deux feuilles en **lumière rasante** avec la lampe de poche, posée presque à plat. Cherche le relief des coups de pinceau.', d: 60 },
          { t: 'Note tes conclusions : où sont le repentir et les retouches ?', d: 90 }
        ],
        fin: '**Bravo, restaurateur.** Range les lampes, rallume la pièce et lave-toi les mains.' },
      { id: 'debrief', type: 'qcm', titre: 'Débrief de l\'atelier',
        consigne: 'Compare ton jeu aux vraies techniques.',
        questions: [
          { q: 'Regarder par transparence, c\'est une imitation de…', choix: ['la radiographie X', 'la photographie sous UV', 'la lumière rasante'], ok: 0, pourquoi: 'Une lumière qui traverse toute l\'œuvre : comme les rayons X, mais avec de la lumière visible.' },
          { q: 'Dans un vrai laboratoire, pour voir un dessin au carbone sous la peinture, on utilise plutôt…', choix: ['les infrarouges', 'les UV', 'une loupe'], ok: 0 },
          { q: 'Sous UV, la retouche au blanc fluorescent brillait. Pourquoi ?', choix: ['Elle absorbe l\'UV et réémet de la lumière visible', 'Elle est plus épaisse', 'Elle est encore humide'], ok: 0 },
          { q: 'La lumière rasante montre…', choix: ['le relief de la surface', 'les couleurs cachées', 'les éléments chimiques'], ok: 0 }
        ] },
      { id: 'bilan', type: 'qcm', titre: 'Bilan du module', final: true,
        consigne: 'Huit questions mélangées. 70 % pour valider.',
        questions: [
          { q: 'Pour repérer des retouches récentes, on photographie le tableau…', choix: ['sous UV', 'en infrarouge', 'aux rayons X'], ok: 0 },
          { q: 'La réflectographie infrarouge révèle…', choix: ['le vernis', 'le dessin préparatoire au carbone', 'les clous du châssis'], ok: 1 },
          { q: 'Les rayons X sont surtout arrêtés par…', choix: ['les pigments au plomb', 'le vernis', 'le dessin au fusain'], ok: 0 },
          { q: 'Un repentir est…', choix: ['une partie modifiée par le peintre lui-même', 'une retouche de restaurateur', 'une craquelure'], ok: 0 },
          { q: 'La fluorescence X permet de connaître…', choix: ['les éléments chimiques des pigments', 'l\'âge du bois', 'le nom du peintre'], ok: 0 },
          { q: 'La lumière rasante est…', choix: ['une lumière visible posée presque à plat', 'un rayonnement invisible', 'une lumière laser'], ok: 0 },
          { q: 'De la plus courte à la plus longue longueur d\'onde :', choix: ['X, UV, visible, IR', 'IR, visible, UV, X', 'UV, X, IR, visible'], ok: 0 },
          { q: 'Ces analyses servent à…', choix: ['connaître, conserver et restaurer les œuvres', 'nettoyer les tableaux', 'remplacer la restauration'], ok: 0 }
        ] }
    ]
  };
})();
