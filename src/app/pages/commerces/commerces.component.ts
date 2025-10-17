import { Component, OnInit } from '@angular/core';
import { CommerceService } from '../../services/commerce.service';
import { Router } from '@angular/router';
import { Commerce } from '../../models/commerce.model';

@Component({
  selector: 'app-commerces',
  templateUrl: './commerces.component.html',
  styleUrls: ['./commerces.component.css'],
})

export class CommercesComponent implements OnInit {
  commerces: Commerce[] = [];
  categories: string[] = [];  // Liste des catégories uniques
  commercesByCategory: { [category: string]: Commerce[] } = {};  // Commerce par catégorie

  constructor(private commerceService: CommerceService, private router: Router) { }

  ngOnInit(): void {
    this.fetchCategories();  // Appel de la méthode pour récupérer les catégories
  }

  // Récupère les catégories et les commerces associés
  fetchCategories(): void {
    this.commerceService.getUniCat().subscribe(data => {
      // Récupérer les catégories à partir des données retournées par getUniCat
      this.categories = data.map(item => item.categories);  
      // Pour chaque catégorie, récupérer les commerces associés
      this.categories.forEach(category => {
        this.fetchCommercesByCategory(category);
      });
    });
  }
  
  // Récupère les commerces pour chaque catégorie
  fetchCommercesByCategory(category: string): void {
    this.commerceService.getCommercesByCategory(category).subscribe(commerces => {
      // Une fois les commerces récupérés pour la catégorie, on les assigne à la catégorie dans commercesByCategory
      this.commercesByCategory[category] = commerces;
    });
  }
}
