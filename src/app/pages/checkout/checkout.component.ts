import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CheckoutService } from '../../services/checkout.service';
import { FormsModule } from '@angular/forms';
import { CartService } from '../../services/cart.service';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.css'],
  imports: [FormsModule],
})
export class CheckoutComponent implements OnInit {
  selectedMagasin: number | null = null; 
  selectedPaiement: string | null = null;
  prixTotal: number = 0;
  produit: any[] = [];
  panierComplet: any[] = [];
  panier = JSON.parse(localStorage.getItem('panier') || '[]'); 
  currentUser = JSON.parse(localStorage.getItem('currentUser') || '{}'); 
  id_commande = Date.now();
  date = new Date().toISOString().split('T')[0];
  numero_commande = 0;
  id_usager = this.currentUser[0].id_usager;
  successMessage: string | null = null;
  failMessage: string | null = null;
  commerceUnique: string[] = [];
  etat: string = "en cours";


  constructor(
    private router: Router,
    private checkoutService: CheckoutService, 
    private cartService: CartService,
  ) { }

  ngOnInit(): void {
    this.commerceUnique = Array.from(new Set(this.panier.map((item: any) => item.commerce)));
    this.calculerPrixTotal();
  }

  calculerPrixTotal(): void {
    this.prixTotal = this.panier.reduce((total: any, item: any) => {
      const prixProduit = parseFloat(item.prix); 
      const quantite = item.quantite;
      return total + (prixProduit * quantite);
    }, 0);
  
    const fraisPreparation = 20;
    const tauxTaxes = 0.12;
  
    const prixAvecTaxes = this.prixTotal * (1 + tauxTaxes);
    this.prixTotal = prixAvecTaxes + fraisPreparation;
  
    this.prixTotal = parseFloat(this.prixTotal.toFixed(2));
  }


  generateOrderNumber(): string {
    const letters = Array.from({ length: 3 }, () =>
      String.fromCharCode(Math.floor(Math.random() * 26) + 65)
    ).join('');

    const numbers = Array.from({ length: 14 }, () =>
      Math.floor(Math.random() * 10)
    ).join('');

    return `${letters} ${numbers}`;
  }


  creerCommande() {

    const commandeData = {
      date: this.date,
      numero_commande: this.generateOrderNumber(),
      id_usager: this.id_usager,
      magasin_retrait: this.selectedMagasin,
      etat: this.etat,
      paiement: this.selectedPaiement,
      produits: this.panier.map((produit: any) => ({
        id_produit: produit.id_produit,
        quantite: produit.quantite
      }))
    };

    if (!this.panier.length || !this.id_usager) {
      this.failMessage = 'Le panier ou l\'utilisateur n\'est pas valide';
      return;
    }


    // Appeler le service pour créer la commande
    this.checkoutService.creerCommande(commandeData).subscribe(
      (response) => {
            this.cartService.clearCartFromLocalStorage()
            this.successMessage = "Votre commande à bien été prise en compte"
            setTimeout(() => {
              this.router.navigate(['/']);
            }, 3000);
      },
      (error) => {
        this.failMessage = 'Erreur lors de la création de la commande:', error;
        // Afficher un message d'erreur ou notifier l'utilisateur
      }
    );
  }
}
