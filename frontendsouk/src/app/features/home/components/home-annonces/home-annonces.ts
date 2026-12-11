import { Component, computed, input, output } from '@angular/core';
import { Annonce } from '../../data/annonces';
import { AnnonceCard } from '../annonce-card/annonce-card';

@Component({
  selector: 'app-home-annonces',
  imports: [AnnonceCard],
  templateUrl: './home-annonces.html',
  styleUrl: './home-annonces.scss',
})
export class HomeAnnonces {
  // Annonces déjà filtrées par la recherche rapide
  readonly annonces = input.required<readonly Annonce[]>();
  // Nombre total d'annonces, avant filtre
  readonly total = input.required<number>();
  readonly filtersActive = input(false);

  readonly resetRequested = output<void>();

  protected readonly summary = computed(() => {
    const count = this.annonces().length;
    const total = this.total();

    if (!this.filtersActive()) {
      return `${total} annonce${total > 1 ? 's' : ''} en ligne`;
    }
    if (count === 0) {
      return `Aucune annonce sur ${total} ne correspond à votre recherche`;
    }
    return count > 1
      ? `${count} annonces sur ${total} correspondent à votre recherche`
      : `1 annonce sur ${total} correspond à votre recherche`;
  });
}
