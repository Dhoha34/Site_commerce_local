import { Component, OnInit } from '@angular/core';
import { CartService } from '../../services/cart.service';
import { LocalStorageService } from '../../services/localstorage.service';
import { ProduitService } from '../../services/produit.service';
import { Produit } from '../../models/produit.model';
import { FaIconComponent } from "@fortawesome/angular-fontawesome";
import { faTrash } from '@fortawesome/free-solid-svg-icons';
import { FormsModule } from '@angular/forms';



@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.css'],
  imports: [FaIconComponent, FormsModule],
})
export class CartComponent implements OnInit {
  panier: any[] = [];
  panierComplet: any[] = [];
  produits: Produit[] = []; 
  stock: any[] = [];
  faTrash = faTrash

  constructor(
    private cartService: CartService,
    private localStorageService: LocalStorageService,
    private productService: ProduitService,
  ) {}

  ngOnInit(): void {
    // Récupérer les produits de la boutique
    this.productService.allProduct().subscribe(listes => {
      this.produits = listes;
      this.loadPanier();
    });
  }

  // Charger le panier depuis le localStorage et associer les infos des produits
  loadPanier(): void {
    const panier = this.localStorageService.getCart(); 
    this.panier = panier;
  
    
    this.panierComplet = panier.map(item => {
      // Trouver le produit dans la liste des produits de la boutique
      const produit = this.produits.find((p: Produit) => p.id_produit === item.id_produit);
      
      // Si le produit est trouvé, on retourne un objet contenant à la fois les données du produit et du panier
      return produit ? {
        ...item,        // Conserver l'id_produit et quantité (quantité du panier)
        ...produit,     // Ajouter les autres informations du produit (prix, nom, stock, etc.)
      } : item;
    });
  }

  updateQuantity(id_produit: number, action: 'increase' | 'decrease'): void {
    const index = this.panierComplet.findIndex(item => item.id_produit === id_produit);
    
    if (index !== -1) {
      const item = this.panierComplet[index];
      
      if (action === 'increase' && item.quantite < item.stock) {
        item.quantite += 1;
      } else if (action === 'decrease' && item.quantite > 1) {
        item.quantite -= 1;
      }
      
      this.localStorageService.setCart(this.panierComplet);
    }
  }

  updateQuantityManually(id_produit: number, nouvelleQuantite: number): void {
    const index = this.panierComplet.findIndex(item => item.id_produit === id_produit);
    
    if (index !== -1) {
      const item = this.panierComplet[index];
      
      if (nouvelleQuantite >= 1 && nouvelleQuantite <= item.stock) {
        item.quantite = nouvelleQuantite;
        
        this.localStorageService.setCart(this.panierComplet);
      } else {
        item.quantite = Math.min(Math.max(nouvelleQuantite, 1), item.stock);
      }
    }
  }
  
  formatPrix(prix: number): string {
    return (prix||0).toFixed(2); 
  }  

  
  removeFromCart(id_produit: number): void {
    this.panierComplet = this.panierComplet.filter(item => item.id_produit !== id_produit);
    this.localStorageService.setCart(this.panierComplet);
  }

  
  transferCart(id_utilisateur: number): void {
    const panierTemporaire = this.localStorageService.getCart();
    this.cartService.transferCart(id_utilisateur).subscribe({
      next: () => {
        alert('Panier transféré avec succès !');
        this.localStorageService.clearCart();
      },
      error: (err) => console.error('Erreur lors du transfert du panier', err),
    });
  }

  get prixTotal(): number {
    return this.panierComplet.reduce((total, item) => {
      return total + (item.Prix * item.quantite);
    }, 0);
  }
  
}