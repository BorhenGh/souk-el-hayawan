import { Component, model, output } from '@angular/core';
import { CATEGORIES_ANIMAUX, GOUVERNORATS } from '../../data/annonces';
import {
  CategorieFiltre,
  GouvernoratFiltre,
  isAnimalCategorie,
  isGouvernorat,
} from '../../data/annonce-filtres';

@Component({
  selector: 'app-home-search',
  imports: [],
  templateUrl: './home-search.html',
  styleUrl: './home-search.scss',
})
export class HomeSearch {
  // Filtres liés en double sens avec la page d'accueil : [(animal)], [(categorie)], [(gouvernorat)]
  readonly animal = model('');
  readonly categorie = model<CategorieFiltre>('');
  readonly gouvernorat = model<GouvernoratFiltre>('');

  // Clic sur « Rechercher » ou touche Entrée dans un champ
  readonly searchSubmitted = output<void>();

  protected readonly categories = CATEGORIES_ANIMAUX;
  protected readonly gouvernorats = GOUVERNORATS;

  protected onCategorieChange(value: string): void {
    this.categorie.set(isAnimalCategorie(value) ? value : '');
  }

  protected onGouvernoratChange(value: string): void {
    this.gouvernorat.set(isGouvernorat(value) ? value : '');
  }

  protected onSubmit(event: Event): void {
    // Pas de FormsModule : on empêche l'envoi natif du formulaire (rechargement de la page)
    event.preventDefault();
    this.searchSubmitted.emit();
  }
}
