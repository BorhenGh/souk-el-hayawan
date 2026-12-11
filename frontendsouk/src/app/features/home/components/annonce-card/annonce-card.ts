import { Component, computed, input } from '@angular/core';
import { Annonce, AnnonceType } from '../../data/annonces';

// Couleur du badge selon le type d'annonce
const TYPE_CLASSES: Record<AnnonceType, string> = {
  Vente: 'type-vente',
  Adoption: 'type-adoption',
  Don: 'type-don',
  Perdu: 'type-perdu',
  Trouvé: 'type-trouve',
};

const MONTANT = new Intl.NumberFormat('fr-FR');
const DATE_COURTE = new Intl.DateTimeFormat('fr-FR', { day: 'numeric', month: 'short' });
const DATE_LONGUE = new Intl.DateTimeFormat('fr-FR', {
  day: 'numeric',
  month: 'short',
  year: 'numeric',
});
const UN_JOUR_MS = 24 * 60 * 60 * 1000;

interface PrixAffiche {
  /** Petit texte avant le montant (« Récompense ») */
  prefixe: string | null;
  valeur: string;
  /** Texte d'information plutôt qu'un montant : affiché plus petit */
  discret: boolean;
}

// « 1 200 DT » : espaces insécables, le montant ne se coupe jamais en fin de ligne
function formatDinars(montant: number): string {
  return `${MONTANT.format(montant)} DT`;
}

function toPrixAffiche(annonce: Annonce): PrixAffiche {
  if (annonce.prixDT !== null) {
    return { prefixe: null, valeur: formatDinars(annonce.prixDT), discret: false };
  }
  if (annonce.recompenseDT !== null) {
    return { prefixe: 'Récompense', valeur: formatDinars(annonce.recompenseDT), discret: false };
  }
  switch (annonce.type) {
    case 'Adoption':
    case 'Don':
      return { prefixe: null, valeur: 'Gratuit', discret: false };
    case 'Trouvé':
      return { prefixe: null, valeur: 'Propriétaire recherché', discret: true };
    case 'Perdu':
      return { prefixe: null, valeur: 'Avis de recherche', discret: true };
    case 'Vente':
      return { prefixe: null, valeur: 'Prix à débattre', discret: true };
  }
}

// « Aujourd'hui », « Hier », « Il y a 3 jours », puis la date courte (« 27 nov. »)
function toDatePublication(iso: string, maintenant: Date): string {
  const [annee, mois, jour] = iso.split('-').map(Number);
  const date = new Date(annee, mois - 1, jour);
  const aujourdHui = new Date(
    maintenant.getFullYear(),
    maintenant.getMonth(),
    maintenant.getDate(),
  );
  const jours = Math.round((aujourdHui.getTime() - date.getTime()) / UN_JOUR_MS);

  if (jours === 0) {
    return "Aujourd'hui";
  }
  if (jours === 1) {
    return 'Hier';
  }
  if (jours > 1 && jours < 7) {
    return `Il y a ${jours} jours`;
  }
  const format = date.getFullYear() === maintenant.getFullYear() ? DATE_COURTE : DATE_LONGUE;
  // « 1er déc. » et non « 1 déc. »
  return `Le ${format.format(date).replace(/^1(?=\s)/, '1er')}`;
}

@Component({
  selector: 'app-annonce-card',
  imports: [],
  templateUrl: './annonce-card.html',
  styleUrl: './annonce-card.scss',
})
export class AnnonceCard {
  readonly annonce = input.required<Annonce>();

  protected readonly typeClass = computed(() => TYPE_CLASSES[this.annonce().type]);
  protected readonly prix = computed(() => toPrixAffiche(this.annonce()));
  protected readonly datePublication = computed(() =>
    toDatePublication(this.annonce().publieLe, new Date()),
  );
}
