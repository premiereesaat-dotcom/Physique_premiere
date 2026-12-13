/* Le plan du parcours Prisme : un module = un fichier module-<id>.js.
   Un module apparaît tout seul dès que son fichier est en ligne. Tout est ouvert :
   on travaille dans l'ordre qu'on veut. "niveau" annonce l'atelier qui va avec le module.
   Programme suivi : physique-chimie de première STD2A (BO spécial n° 1 du 22 janvier 2019). */
window.PLAN = [
  { id: 'peinture', famille: 'Voir et faire voir des objets', niveau: 'Atelier · tempera à l\'œuf', titre: 'Fabriquer une peinture', dessin: 'peinture',
    resume: 'Pigment, liant, solvant, charge : ce qu\'il y a dans un tube. Pourquoi l\'huile sèche lentement et l\'aquarelle vite. Doser sa recette.' },
  { id: 'couleurs', famille: 'Voir et faire voir des objets', niveau: 'Atelier · ombres colorées', titre: 'Créer des couleurs', dessin: 'couleurs',
    resume: 'Mélanger des lumières ou mélanger des pigments : deux synthèses opposées. Le gamut, ou pourquoi le fluo d\'écran s\'imprime terne.' },
  { id: 'lumiere', famille: 'Voir et faire voir des objets', niveau: 'Atelier · dessin à double lecture', titre: 'La lumière, visible et invisible', dessin: 'lumiere',
    resume: 'Du violet au rouge, puis les UV et les infrarouges. La fluorescence, et combien de lux pour une œuvre fragile.' },
  { id: 'sources', famille: 'Voir et faire voir des objets', niveau: 'Atelier · une peinture sous trois lampes', titre: 'Choisir une lampe', dessin: 'sources',
    resume: 'Lumière chaude ou froide en kelvins, indice de rendu des couleurs, LED, laser et fibre optique.' },
  { id: 'photo', famille: 'Voir et faire voir des objets', niveau: 'Atelier · chambre noire', titre: 'L\'appareil photo', dessin: 'photo',
    resume: 'La lentille, l\'œil et l\'appareil. Ouverture, temps de pose, focale : quel réglage pour quel effet.' },
  { id: 'invisible', famille: 'Voir et faire voir des objets', niveau: 'Atelier · retouches invisibles', titre: 'Voir sous la peinture', dessin: 'invisible',
    resume: 'UV, infrarouge, rayons X : comment les laboratoires de musée lisent un tableau sans y toucher.' },

  { id: 'materiaux', famille: 'Connaître et transformer les matériaux', niveau: 'Atelier · boîte d\'échantillons', titre: 'Les familles de matériaux', dessin: 'materiaux',
    resume: 'Organique, métal, minéral, composite. Masse volumique, chaud ou froid au toucher, souple ou rigide.' },
  { id: 'carbone', famille: 'Connaître et transformer les matériaux', niveau: 'Atelier · sculpture moléculaire', titre: 'Les molécules du carbone', dessin: 'carbone',
    resume: 'Le carbone et ses quatre liaisons, les molécules en zigzag, les familles alcool, acide, ester.' },
  { id: 'polymeres', famille: 'Connaître et transformer les matériaux', niveau: 'Atelier · bioplastique', titre: 'Plastiques et fibres', dessin: 'polymeres',
    resume: 'Un motif répété mille fois. Thermoplastique ou thermodurcissable, biosourcé ou biodégradable, teindre une fibre.' },
  { id: 'metaux', famille: 'Connaître et transformer les matériaux', niveau: 'Atelier · gravure à l\'eau-forte', titre: 'Métaux, rouille et alliages', dessin: 'metaux',
    resume: 'Oxydation et réduction, rouille et passivation, protéger et colorer un métal, bronze et laiton.' },
  { id: 'verres', famille: 'Connaître et transformer les matériaux', niveau: 'Atelier · vitrail en sucre', titre: 'Verres et céramiques', dessin: 'verres',
    resume: 'Le verre, un solide en désordre. Fondant, oxydes colorants, céramique traditionnelle ou technique.' },
  { id: 'innovants', famille: 'Connaître et transformer les matériaux', niveau: 'Atelier · pont de papier', titre: 'Composites et choix d\'un matériau', dessin: 'innovants',
    resume: 'Matrice et renfort, matériaux innovants, et les cinq critères pour choisir le bon matériau.' }
];
