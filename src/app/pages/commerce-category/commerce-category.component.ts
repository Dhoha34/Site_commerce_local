import { Component, OnInit } from '@angular/core';
import { CommerceService } from '../../services/commerce.service';
import { ActivatedRoute } from '@angular/router';
import { Commerce } from '../../models/commerce.model';

@Component({
  selector: 'app-commerce-category',
  templateUrl: './commerce-category.component.html',
  styleUrls: ['./commerce-category.component.css'],
})

export class CommerceCategoryComponent implements OnInit {
  commerces: any;
  title: string = '';     // Titre dynamique pour afficher la catégorie
  commercesByCategory: { [category: string]: Commerce[] } = {};  // Commerce de la catégorie
  
  constructor(private commerceService: CommerceService, private route: ActivatedRoute) { }
  
  ngOnInit(): void {
    const categories = this.route.snapshot.paramMap.get('category');
    if (categories) {
      this.title = categories;

      this.commerceService.getCommercesByCategory(categories).subscribe(data => {
        this.commerces = data;
      })
    }
  }
}