import { Component, OnInit } from '@angular/core';
import { ProduitService } from '../../services/produit.service';
import { Produit } from '../../interfaces/produit';
import { faPen } from '@fortawesome/free-solid-svg-icons';
import { CommonModule } from '@angular/common';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-stocks',
  imports: [FaIconComponent, CommonModule, FormsModule],
  templateUrl: './stocks.component.html',
  styleUrls: ['./stocks.component.css']
})
export class StocksComponent implements OnInit {
  faPen = faPen; 
  produits: Produit[] = []; 
  commercantId: number = 200;
  isAddingProduct: boolean = false;
  isEditingProduct: boolean = false;
  productToEdit: Produit = { id_produit: 0, nom: '', description: '', Prix: 0, photos: '', stock: 0 };
  newProduct: Produit = { id_produit: 0, nom: '', description: '', Prix: 0, photos: '', stock: 0 };

  constructor(private produitService: ProduitService) { }

  ngOnInit(): void {
    const commercantId = localStorage.getItem('id_commercant');
    if (commercantId) {
      this.commercantId = parseInt(commercantId, 10);
      this.getProductsByCommerce(this.commercantId);
    } else {
      console.error('ID du commerçant non trouvé dans le localStorage.');
    }
  }

  // Récupérer les produits associés au commerçant
  getProductsByCommerce(commercantId: number): void {
    this.produitService.getProductsByCommercant(commercantId).subscribe((data) => {
      this.produits = data;
    }, (error) => {
      console.error('Erreur lors de la récupération des produits:', error);
    });
  }

  editProduct(productId: number): void {
    this.isEditingProduct = true;
    this.productToEdit = this.produits.find(p => p.id_produit === productId) || { id_produit: 0, nom: '', description: '', Prix: 0, photos: '', stock: 0 };
  }

  addProduct(): void {
    this.isAddingProduct = !this.isAddingProduct; 
  }

  onAddProductSubmit(): void {
    this.newProduct.commercantId = this.commercantId;
  
    this.produitService.addProduct(this.newProduct).subscribe(() => {
      this.getProductsByCommerce(this.commercantId); 
      this.isAddingProduct = false; 
      this.newProduct = { id_produit: 0, nom: '', description: '', Prix: 0, photos: '', stock: 0, commercantId: this.commercantId };
    });
  }

  onEditProductSubmit(): void {
    this.produitService.updateProduct(this.productToEdit).subscribe(() => {
        this.getProductsByCommerce(this.commercantId); 
        this.isEditingProduct = false;
        this.productToEdit = { id_produit: 0, nom: '', description: '', Prix: 0, photos: '', stock: 0 }; 
    }, (error) => {
        console.error('Erreur lors de la mise à jour du produit:', error);
    });
}

  
}

