import {
  Component,
  DOCUMENT,
  ElementRef,
  computed,
  inject,
  signal,
  viewChild,
} from '@angular/core';
import { HomeAnnonces } from '../../components/home-annonces/home-annonces';
import { HomeSearch } from '../../components/home-search/home-search';
import {
  CategorieFiltre,
  GouvernoratFiltre,
  filterAnnonces,
  hasActiveFilters,
} from '../../data/annonce-filtres';
import { ANNONCES } from '../../data/annonces';

interface Category {
  title: string;
  description: string;
  tone: 'green' | 'sand' | 'clay' | 'sky';
  // Tracé SVG de l'icône (viewBox 24x24, trait)
  icon: string;
}

interface Step {
  title: string;
  description: string;
}

@Component({
  selector: 'app-home',
  imports: [HomeSearch, HomeAnnonces],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {
  private readonly document = inject(DOCUMENT);
  private readonly listingsSection = viewChild.required<ElementRef<HTMLElement>>('listingsSection');
  private readonly listingsTitle = viewChild.required<ElementRef<HTMLElement>>('listingsTitle');

  // Annonces les plus récentes d'abord (dates au format AAAA-MM-JJ)
  private readonly annonces = [...ANNONCES].sort((a, b) => b.publieLe.localeCompare(a.publieLe));
  protected readonly totalAnnonces = this.annonces.length;

  // Filtres de la recherche rapide, liés en double sens avec <app-home-search>
  protected readonly animal = signal('');
  protected readonly categorie = signal<CategorieFiltre>('');
  protected readonly gouvernorat = signal<GouvernoratFiltre>('');

  private readonly filtres = computed(() => ({
    animal: this.animal(),
    categorie: this.categorie(),
    gouvernorat: this.gouvernorat(),
  }));

  protected readonly filteredAnnonces = computed(() =>
    filterAnnonces(this.annonces, this.filtres()),
  );
  protected readonly filtersActive = computed(() => hasActiveFilters(this.filtres()));

  protected readonly categories: Category[] = [
    {
      title: 'Vente',
      description:
        'Achetez ou vendez chiens, chats, oiseaux, chevaux ou bétail en toute simplicité.',
      tone: 'green',
      icon: 'M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82zM7 7h.01',
    },
    {
      title: 'Adoption',
      description: 'Offrez un foyer à un animal qui attend une famille. L’adoption est gratuite.',
      tone: 'clay',
      icon: 'M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z',
    },
    {
      title: 'Dons',
      description: 'Vous ne pouvez plus garder votre animal ? Confiez-le à quelqu’un de confiance.',
      tone: 'sand',
      icon: 'M20 12v10H4V12M2 7h20v5H2zM12 22V7M12 7H7.5a2.5 2.5 0 0 1 0-5C11 2 12 7 12 7zM12 7h4.5a2.5 2.5 0 0 0 0-5C13 2 12 7 12 7z',
    },
    {
      title: 'Perdus & Trouvés',
      description: 'Signalez un animal perdu ou trouvé et aidez-le à retrouver sa famille.',
      tone: 'sky',
      icon: 'M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0zM15 10a3 3 0 1 1-6 0 3 3 0 0 1 6 0z',
    },
  ];

  protected readonly steps: Step[] = [
    {
      title: 'Créez votre compte',
      description: 'Inscrivez-vous gratuitement en quelques secondes.',
    },
    {
      title: 'Publiez votre annonce',
      description: 'Ajoutez des photos, une description et la ville où se trouve l’animal.',
    },
    {
      title: 'Échangez en confiance',
      description: 'Discutez avec les personnes intéressées et suivez nos conseils de sécurité.',
    },
  ];

  protected resetFilters(): void {
    this.animal.set('');
    this.categorie.set('');
    this.gouvernorat.set('');
  }

  // « Voir les annonces » et « Rechercher » : défilement jusqu'à la section des annonces,
  // puis focus sur son titre pour les personnes qui naviguent au clavier
  protected scrollToListings(): void {
    const reduceMotion =
      this.document.defaultView?.matchMedia('(prefers-reduced-motion: reduce)').matches ?? false;

    this.listingsSection().nativeElement.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
    });
    this.listingsTitle().nativeElement.focus({ preventScroll: true });
  }
}
