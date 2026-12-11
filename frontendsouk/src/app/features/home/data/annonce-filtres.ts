import {
  AnimalCategorie,
  Annonce,
  CATEGORIES_ANIMAUX,
  GOUVERNORATS,
  Gouvernorat,
} from './annonces';

/* =====================================
   FILTRES DE LA RECHERCHE RAPIDE
   '' = pas de filtre (toutes les catégories, toute la Tunisie)
   ===================================== */

export type CategorieFiltre = AnimalCategorie | '';
export type GouvernoratFiltre = Gouvernorat | '';

export interface AnnonceFiltres {
  /** Texte libre : nom, race ou mot de la description */
  animal: string;
  categorie: CategorieFiltre;
  gouvernorat: GouvernoratFiltre;
}

export function isAnimalCategorie(value: string): value is AnimalCategorie {
  return CATEGORIES_ANIMAUX.some((categorie) => categorie.value === value);
}

export function isGouvernorat(value: string): value is Gouvernorat {
  return (GOUVERNORATS as readonly string[]).includes(value);
}

export function hasActiveFilters(filtres: AnnonceFiltres): boolean {
  return filtres.animal.trim() !== '' || filtres.categorie !== '' || filtres.gouvernorat !== '';
}

export function filterAnnonces(annonces: readonly Annonce[], filtres: AnnonceFiltres): Annonce[] {
  const termes = toWords(filtres.animal).map(toRoot);

  return annonces.filter(
    (annonce) =>
      (filtres.categorie === '' || annonce.categorie === filtres.categorie) &&
      (filtres.gouvernorat === '' || annonce.gouvernorat === filtres.gouvernorat) &&
      matchesText(annonce, termes),
  );
}

// Chaque mot cherché doit être le début d'un mot de l'annonce : « chat » trouve « Chat »,
// mais « rat » ne trouve pas « gratuite ».
function matchesText(annonce: Annonce, termes: string[]): boolean {
  if (termes.length === 0) {
    return true;
  }

  const mots = toWords(`${annonce.titre} ${annonce.animal} ${annonce.description}`);
  return termes.every((terme) => mots.some((mot) => mot.startsWith(terme)));
}

// Minuscules, sans accents (« Âne » → « ane », « Chèvre » → « chevre »), découpé en mots
function toWords(texte: string): string[] {
  return texte
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((mot) => mot !== '');
}

// Pluriel simple : « chats » → « chat », « chevaux » → « cheval »
function toRoot(mot: string): string {
  if (mot.length <= 3) {
    return mot;
  }
  if (mot.endsWith('aux')) {
    return `${mot.slice(0, -3)}al`;
  }
  return mot.replace(/[sx]$/, '');
}
