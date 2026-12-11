/* =====================================
   ANNONCES DE DÉMONSTRATION
   Le backend n'existe pas encore : les annonces sont statiques.
   Photos réelles de Wikimedia Commons, affichées en lien direct
   avec leur auteur et leur licence (crédit obligatoire).
   ===================================== */

export type AnnonceType = 'Vente' | 'Adoption' | 'Don' | 'Perdu' | 'Trouvé';

export type AnimalCategorie = 'pets' | 'livestock' | 'poultry';

export interface CategorieOption {
  value: AnimalCategorie;
  label: string;
}

export const CATEGORIES_ANIMAUX: readonly CategorieOption[] = [
  { value: 'pets', label: 'Animaux de compagnie' },
  { value: 'livestock', label: "Animaux d'élevage" },
  { value: 'poultry', label: 'Volailles' },
];

// Les 24 gouvernorats de Tunisie, par ordre alphabétique
export const GOUVERNORATS = [
  'Ariana',
  'Béja',
  'Ben Arous',
  'Bizerte',
  'Gabès',
  'Gafsa',
  'Jendouba',
  'Kairouan',
  'Kasserine',
  'Kébili',
  'Le Kef',
  'Mahdia',
  'Manouba',
  'Médenine',
  'Monastir',
  'Nabeul',
  'Sfax',
  'Sidi Bouzid',
  'Siliana',
  'Sousse',
  'Tataouine',
  'Tozeur',
  'Tunis',
  'Zaghouan',
] as const;

export type Gouvernorat = (typeof GOUVERNORATS)[number];

export interface AnnoncePhoto {
  url: string;
  alt: string;
  /** Page de la photo sur Wikimedia Commons */
  page: string;
  author: string;
  license: string;
  licenseUrl: string;
  /** Cadrage (CSS object-position) quand l'animal n'est pas au centre */
  position?: string;
}

export interface Annonce {
  id: number;
  titre: string;
  type: AnnonceType;
  animal: string;
  categorie: AnimalCategorie;
  gouvernorat: Gouvernorat;
  ville: string;
  /** Prix de vente, null si gratuit ou sans objet */
  prixDT: number | null;
  /** Récompense promise pour un animal perdu */
  recompenseDT: number | null;
  age: string;
  description: string;
  /** Date de publication au format AAAA-MM-JJ */
  publieLe: string;
  photo: AnnoncePhoto;
}

export const ANNONCES: readonly Annonce[] = [
  {
    id: 1,
    titre: 'Brebis Barbarine à grosse queue',
    type: 'Vente',
    animal: 'Mouton (brebis de race Barbarine)',
    categorie: 'livestock',
    gouvernorat: 'Kairouan',
    ville: 'Haffouz',
    prixDT: 950,
    recompenseDT: null,
    age: '3 ans',
    description:
      "Brebis de race Barbarine à grosse queue, élevée au pâturage et à l'orge. Bonne mère, déjà deux agnelages, vaccinée.",
    publieLe: '2026-12-08',
    photo: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a0/Brebis_Barbarine.JPG/960px-Brebis_Barbarine.JPG',
      alt: "Brebis Barbarine à toison blanche, tête noire et grosse queue, dans un champ labouré bordé d'oliviers",
      page: 'https://commons.wikimedia.org/wiki/File:Brebis_Barbarine.JPG',
      author: 'Ramagri',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
  },
  {
    id: 2,
    titre: 'Chèvre laitière de pays',
    type: 'Vente',
    animal: 'Chèvre',
    categorie: 'livestock',
    gouvernorat: 'Nabeul',
    ville: 'El Haouaria',
    prixDT: 450,
    recompenseDT: null,
    age: '3 ans',
    description:
      'Chèvre de pays, bonne laitière, habituée au parcours sur le djebel. Vaccinée, facile à manipuler.',
    publieLe: '2026-12-03',
    photo: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Ch%C3%A8vre_%C3%A0_Haouaria.jpg/960px-Ch%C3%A8vre_%C3%A0_Haouaria.jpg',
      alt: 'Chèvre noire et fauve à poils longs qui marche sur des rochers calcaires, sous un ciel bleu',
      page: 'https://commons.wikimedia.org/wiki/File:Ch%C3%A8vre_%C3%A0_Haouaria.jpg',
      author: 'El Golli Mohamed',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
  },
  {
    id: 3,
    titre: 'Jument barbe de 9 ans',
    type: 'Vente',
    animal: 'Cheval barbe (jument)',
    categorie: 'livestock',
    gouvernorat: 'Ariana',
    ville: 'La Soukra',
    prixDT: 8500,
    recompenseDT: null,
    age: '9 ans',
    description:
      'Jument barbe alezane, calme et bien dressée, montée régulièrement en club. Carnet de vaccination à jour.',
    publieLe: '2026-11-27',
    photo: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d1/Barbe_Horse_01.jpg/960px-Barbe_Horse_01.jpg',
      alt: 'Jument barbe alezane avec une liste blanche et un licol, debout dans une carrière de sable',
      page: 'https://commons.wikimedia.org/wiki/File:Barbe_Horse_01.jpg',
      author: 'IssamBarhoumi',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
  },
  {
    id: 4,
    titre: 'Dromadaire de selle à Douz',
    type: 'Vente',
    animal: 'Dromadaire',
    categorie: 'livestock',
    gouvernorat: 'Kébili',
    ville: 'Douz',
    prixDT: 7500,
    recompenseDT: null,
    age: '7 ans',
    description:
      'Dromadaire mâle dressé pour la selle et la randonnée, habitué aux touristes. Visible à Douz, près de la zone des dunes.',
    publieLe: '2026-11-21',
    photo: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Douz_Camels_%2839634864445%29.jpg/960px-Douz_Camels_%2839634864445%29.jpg',
      alt: "Dromadaires sellés qui attendent sur le sable aux portes du désert, l'un couché au premier plan",
      page: 'https://commons.wikimedia.org/wiki/File:Douz_Camels_(39634864445).jpg',
      author: 'David Stanley',
      license: 'CC BY 2.0',
      licenseUrl: 'https://creativecommons.org/licenses/by/2.0',
    },
  },
  {
    id: 5,
    titre: 'Poules pondeuses arbi',
    type: 'Vente',
    animal: 'Poule pondeuse',
    categorie: 'poultry',
    gouvernorat: 'Monastir',
    ville: 'Sayada',
    prixDT: 32,
    recompenseDT: null,
    age: '8 mois',
    description:
      'Poules arbi en pleine ponte, élevées en plein air. Prix à l’unité, plusieurs disponibles ; un coq est aussi à vendre.',
    publieLe: '2026-12-06',
    photo: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d3/Poule_02%2C_Sayada_Tunisie_mai_2013.jpg/960px-Poule_02%2C_Sayada_Tunisie_mai_2013.jpg',
      alt: 'Poule noire aux plumes du cou cuivrées et à crête rouge, sur un sol clair et caillouteux',
      page: 'https://commons.wikimedia.org/wiki/File:Poule_02,_Sayada_Tunisie_mai_2013.jpg',
      author: "Habib M'henni",
      license: 'CC BY-SA 3.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/3.0',
    },
  },
  {
    id: 6,
    titre: 'Pigeon domestique reproducteur',
    type: 'Vente',
    animal: 'Pigeon',
    categorie: 'poultry',
    gouvernorat: 'Sfax',
    ville: 'Sakiet Ezzit',
    prixDT: 35,
    recompenseDT: null,
    age: '1 an',
    description:
      'Pigeon domestique, bon reproducteur, habitué au pigeonnier. Prix à l’unité ; d’autres sujets sont disponibles.',
    publieLe: '2026-12-01',
    photo: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/8e/Pigeon_biset-_tunisie.jpg/960px-Pigeon_biset-_tunisie.jpg',
      alt: 'Pigeon gris et blanc aux pattes rouges, vu de profil sur un rebord parsemé de graines',
      page: 'https://commons.wikimedia.org/wiki/File:Pigeon_biset-_tunisie.jpg',
      author: 'Skander zarrad',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
  },
  {
    id: 7,
    titre: 'Chat blanc aux yeux vairons à adopter',
    type: 'Adoption',
    animal: 'Chat',
    categorie: 'pets',
    gouvernorat: 'Tunis',
    ville: 'Sidi Bou Saïd',
    prixDT: null,
    recompenseDT: null,
    age: 'Environ 2 ans',
    description:
      "Chat blanc aux yeux vairons, très calme, cherche une famille. Stérilisé et vermifugé, adoption gratuite contre l'engagement d'en prendre soin.",
    publieLe: '2026-12-09',
    photo: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Cat_with_heterochromia_in_Sidi_Bou_Said_Tunisa_01.jpg/960px-Cat_with_heterochromia_in_Sidi_Bou_Said_Tunisa_01.jpg',
      alt: 'Chat blanc aux yeux vairons, un bleu et un ambré, couché devant une grille de fenêtre bleue de Sidi Bou Saïd',
      page: 'https://commons.wikimedia.org/wiki/File:Cat_with_heterochromia_in_Sidi_Bou_Said_Tunisa_01.jpg',
      author: 'Yamen',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
  },
  {
    id: 8,
    titre: 'Jeune chien croisé à adopter',
    type: 'Adoption',
    animal: 'Chien (croisé berger)',
    categorie: 'pets',
    gouvernorat: 'Sousse',
    ville: 'Hammam Sousse',
    prixDT: null,
    recompenseDT: null,
    age: '5 mois',
    description:
      'Jeune chien croisé berger, joueur et affectueux, recueilli dans la rue. Vacciné, idéal pour une maison avec jardin.',
    publieLe: '2026-12-04',
    photo: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/3/36/Young_mixed-breed_dog_%28aka%29.jpg/960px-Young_mixed-breed_dog_%28aka%29.jpg',
      alt: "Jeune chien croisé berger fauve, noir et blanc, avec un collier en cuir, couché dans l'herbe",
      page: 'https://commons.wikimedia.org/wiki/File:Young_mixed-breed_dog_(aka).jpg',
      author: 'André Karwath aka Aka',
      license: 'CC BY-SA 2.5',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/2.5',
      position: '30% center',
    },
  },
  {
    id: 9,
    titre: 'Trois lapins à donner',
    type: 'Don',
    animal: 'Lapin',
    categorie: 'pets',
    gouvernorat: 'Béja',
    ville: 'Testour',
    prixDT: null,
    recompenseDT: null,
    age: '2 mois',
    description:
      'Je donne trois jeunes lapins nés à la maison, faute de place. Ils sont sevrés et mangent seuls.',
    publieLe: '2026-11-30',
    photo: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Lapin_en_cage%2C_Tunisie.jpeg/960px-Lapin_en_cage%2C_Tunisie.jpeg',
      alt: "Tête d'un lapin fauve et blanc dans un clapier grillagé, contre d'autres lapins",
      page: 'https://commons.wikimedia.org/wiki/File:Lapin_en_cage,_Tunisie.jpeg',
      author: "Habib M'henni",
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
  },
  {
    id: 10,
    titre: 'Sloughi perdu à Bazina',
    type: 'Perdu',
    animal: 'Sloughi (lévrier tunisien)',
    categorie: 'pets',
    gouvernorat: 'Bizerte',
    ville: 'Bazina',
    prixDT: null,
    recompenseDT: 300,
    age: '4 ans',
    description:
      "Sloughi sable au masque noir, disparu pendant une sortie dans les champs près de Bazina. Il répond au nom de « Rih ». Il est craintif : merci de ne pas le poursuivre et de signaler où vous l'avez vu.",
    publieLe: '2026-12-07',
    photo: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/44/Sloughi_Bazina_Bizerte.jpg/960px-Sloughi_Bazina_Bizerte.jpg',
      alt: 'Sloughi couleur sable au museau sombre, debout dans un champ vert parsemé de pierres blanches',
      page: 'https://commons.wikimedia.org/wiki/File:Sloughi_Bazina_Bizerte.jpg',
      author: 'Smailtn',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
  },
  {
    id: 11,
    titre: 'Canari perdu à Gabès',
    type: 'Perdu',
    animal: 'Canari',
    categorie: 'pets',
    gouvernorat: 'Gabès',
    ville: 'Gabès (Jara)',
    prixDT: null,
    recompenseDT: 50,
    age: '2 ans',
    description:
      'Canari jaune orangé envolé de mon balcon, quartier Jara. Il chante beaucoup le matin et vient facilement vers une cage ouverte.',
    publieLe: '2026-12-10',
    photo: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/6/62/A_yellow_domestic_canary_on_a_stick.jpg',
      alt: 'Canari jaune orangé perché sur un bâton en bois, sur fond gris',
      page: 'https://commons.wikimedia.org/wiki/File:A_yellow_domestic_canary_on_a_stick.jpg',
      author: 'Yavor Momchilov Uzunov',
      license: 'CC0',
      licenseUrl: 'http://creativecommons.org/publicdomain/zero/1.0/deed.en',
    },
  },
  {
    id: 12,
    titre: 'Âne trouvé près de Bizerte',
    type: 'Trouvé',
    animal: 'Âne',
    categorie: 'livestock',
    gouvernorat: 'Bizerte',
    ville: 'Ras Jebel',
    prixDT: null,
    recompenseDT: null,
    age: 'Adulte',
    description:
      "Âne brun trouvé seul près de la route de Ras Jebel, avec un licol en corde. Il est à l'abri chez nous : son propriétaire peut le récupérer en le décrivant.",
    publieLe: '2026-12-05',
    photo: {
      url: 'https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/I_am_a_beautifull_donkey_in_a_beautifull_island_%28MCPA_of_La_Galite_Archipelago%29.jpg/960px-I_am_a_beautifull_donkey_in_a_beautifull_island_%28MCPA_of_La_Galite_Archipelago%29.jpg',
      alt: 'Âne brun foncé au museau blanc, avec un licol en corde, devant la mer',
      page: 'https://commons.wikimedia.org/wiki/File:I_am_a_beautifull_donkey_in_a_beautifull_island_(MCPA_of_La_Galite_Archipelago).jpg',
      author: 'Anis Zarrouk',
      license: 'CC BY-SA 4.0',
      licenseUrl: 'https://creativecommons.org/licenses/by-sa/4.0',
    },
  },
];
