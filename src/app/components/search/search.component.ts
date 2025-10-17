import { Component, inject, OnInit, OnDestroy } from '@angular/core';
import { CommerceService } from '../../services/commerce.service';
import { FaIconComponent } from "@fortawesome/angular-fontawesome";
import { faSearch } from '@fortawesome/free-solid-svg-icons';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router, ActivatedRoute, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';


@Component({
  selector: 'app-search',
  imports: [CommonModule, FaIconComponent, FormsModule, RouterModule],
  templateUrl: './search.component.html',
  styleUrl: './search.component.css'
})
export class SearchComponent implements OnInit, OnDestroy {
  query: string = ""; // Propriété pour stocker la requête de recherche
  results: any[] = []; // Propriété pour stocker les résultats de recherche
  errorMessage: string[] | null = null; // Propriété pour stocker le message d'erreur
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private routerSubscription!: Subscription; // Utilisation de ! pour indiquer à TypeScript que cette propriété sera initialisée plus tard.

  faSearch = faSearch;

  constructor(private commerceService: CommerceService) { }

  // Méthode qui permet d'écouter les changemants de naviagation
  ngOnInit(): void {
    this.routerSubscription = this.router.events.subscribe(event => {
      if (event instanceof NavigationEnd) {
        this.clearResults(); 
      }
    });
  }

  // Méthode qui permet de se désabonner des événements de navigation pour éviter les fuites de mémoire lorsque le composant est détruit.
  ngOnDestroy(): void {
    if (this.routerSubscription) {
      this.routerSubscription.unsubscribe();
    }
  }

  // Méthode appelée lors de la soumission du formulaire de recherche
  onSearch(): void {
    this.errorMessage = null;
    this.commerceService.searchCommerces(this.query).subscribe({
      next: data => {
        this.results = data; 

        if (this.results.length === 0) {
          this.errorMessage = [
            "Aucun commerce ne correspond à votre recherche.",
            "Veuillez essayer un autre mot."
          ];
        } else {
          
          this.errorMessage = null;

          
          const exactMatch = this.results.find(commerce => commerce.nom.toLowerCase() === this.query.toLowerCase());
          if (exactMatch) {
            this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
              this.router.navigate([`/commerce`, exactMatch.nom]); // Redirige vers la page du commerce
            });
          } else {
          
            this.results = data.filter((commerce: any) =>
              commerce.nom.toLowerCase().includes(this.query.toLowerCase()) ||
              (commerce.mots_cles && commerce.mots_cles.toLowerCase().includes(this.query.toLowerCase()))
            );
          }
        }
      }
    });
  }

  // Méthode pour vider les résultats de recherche
  clearResults(): void {
    this.results = [];
  }

  // Méthode appelée lors du clic sur un lien de résultat de recherche
  onNavigate(nom: string): void {
    this.clearResults(); 
    this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
    this.router.navigate([`/commerce`, nom]); 
    });

  }
}
