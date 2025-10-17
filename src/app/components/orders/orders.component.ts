import { Component, OnInit } from '@angular/core';
import { CheckoutService } from '../../services/checkout.service';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faPen } from '@fortawesome/free-solid-svg-icons';
import { faCcMastercard, faPaypal } from '@fortawesome/free-brands-svg-icons';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-orders',
  imports: [FaIconComponent, CommonModule],
  templateUrl: './orders.component.html',
  styleUrls: ['./orders.component.css']
})
export class OrdersComponent implements OnInit {

  faPen = faPen;
  faCcMastercard = faCcMastercard;
  faPaypal = faPaypal;
  commandes: any[] = [];  
  orderDetailIndex: number | null = null;
    nombreCommandes: number = 10;

  idCommercant: number = 200;

  constructor(private checkoutService: CheckoutService) {}

  ngOnInit(): void { 
    const idCommercant = localStorage.getItem('id_commercant');
    if (idCommercant) {
      this.idCommercant = parseInt(idCommercant, 10);
      this.fetchCommandesCommercant(this.idCommercant);
    }else{
      console.error('ID du commerçant non trouvé dans le localStorage.');
    }  
  }

  // Fonction pour récupérer les commandes du commerçant
  fetchCommandesCommercant(idCommercant: number): void {
    this.checkoutService.getCommandesByCommercant(idCommercant)
      .subscribe(
        (data) => {
          this.commandes = data;  // Stocker les commandes récupérées
        },
        (error) => {
          console.error('Erreur lors de la récupération des commandes:', error);
        }
      );
  }

  getEtatLabel(etat: string): string {
    switch (etat) {
      case 'pret':
        return 'Prêt à récupérer';
      case 'en cours':
        return 'En cours de traitement';
      case 'terminee':
        return 'Commande Terminée';
      case 'annule':
        return 'Annulé';
      default:
        return '';
    }
  }

  toggleDetails(index: number): void {
    if (this.orderDetailIndex === index) {
      this.orderDetailIndex = null;
    } else {
      this.orderDetailIndex = index;
    }
  }

  showEtatMenu(commandeId: number): void {
    const commande = this.commandes.find(c => c.id_commande === commandeId);
    if (commande) {
      commande.showMenu = !commande.showMenu;  
    }
  }

  updateOrderState(idCommande: number, event: Event): void {
    const commande = this.commandes.find(c => c.id_commande === idCommande);
    if (commande) {
      const selectElement = event.target as HTMLSelectElement;
      commande.etat = selectElement.value; // Récupération de la valeur du select
      this.checkoutService.updateOrderState(idCommande, commande.etat).subscribe(
        (response) => {
          console.log('État de la commande mis à jour avec succès');
        },
        (error) => {
          console.error('Erreur lors de la mise à jour de l\'état de la commande:', error);
        }
      );
    }
    this.fetchNombreCommandesCommercant(this.idCommercant);
  }

  fetchNombreCommandesCommercant(idCommercant: number): void {
    this.checkoutService.getNombreCommandeByCommercant(idCommercant)
      .subscribe(
        (data) => {
          this.nombreCommandes = data.nombreCommandes;  // Stocker le nombre de commandes récupéré
        },
        (error) => {
          console.error('Erreur lors de la récupération du nombre de commandes:', error);
        }
      );
  }

}
