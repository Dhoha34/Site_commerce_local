import { Component } from '@angular/core';

@Component({
  selector: 'app-sales',
  imports: [],
  templateUrl: './sales.component.html',
  styleUrl: './sales.component.css'
})
export class SalesComponent {

  promotions = [
    { name: 'Promotion 1', date: '2025-02-10', description: 'Description de la promotion 1' },
    { name: 'Promotion 2', date: '2025-03-15', description: 'Description de la promotion 2' },
  ];

  addPromotion() {
  }

  editPromotion(promotion: any) {
  }

  deletePromotion(promotion: any) {
  }
}
