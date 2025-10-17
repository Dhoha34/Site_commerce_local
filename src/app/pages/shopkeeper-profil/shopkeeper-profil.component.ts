import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faStore } from '@fortawesome/free-solid-svg-icons';
import { faUser } from '@fortawesome/free-solid-svg-icons';
import { faSignOutAlt } from '@fortawesome/free-solid-svg-icons';
import { faBoxes } from '@fortawesome/free-solid-svg-icons';
import { faCalendarCheck } from '@fortawesome/free-solid-svg-icons';
import { faShoppingCart } from '@fortawesome/free-solid-svg-icons';
import { faTags } from '@fortawesome/free-solid-svg-icons';
import { CommonModule } from '@angular/common';
import { OrdersComponent } from '../../components/orders/orders.component';
import { StocksComponent } from '../../components/stocks/stocks.component';
import { EventsComponent } from '../../components/events/events.component';
import { SalesComponent } from '../../components/sales/sales.component';
import { ShopComponent } from '../../components/shop/shop.component';
import { CheckoutService } from '../../services/checkout.service';
import { LocalStorageService } from '../../services/localstorage.service';
import { UserService } from '../../services/user.service';
import { Commercant } from '../../models/users.model';
import { AuthService } from '../../services/auth.service';
import { CommerceService } from '../../services/commerce.service';



@Component({
  selector: 'app-shopkeeper-profil',
  imports: [FaIconComponent, FormsModule, CommonModule, OrdersComponent, StocksComponent, EventsComponent, SalesComponent, ShopComponent],
  templateUrl: './shopkeeper-profil.component.html',
  styleUrl: './shopkeeper-profil.component.css'
})
export class ShopkeeperProfilComponent implements OnInit {

  title: string = "Bienvenue dans votre espace";
  contact: string = "Mes coordonnées";
  shop: string = "Mon commerce";
  stock: string = "Gérer mon stock";
  event: string = "Nos événements";
  order: string = "Commandes";
  signOut: string = "Déconnexion";
  sale: string = "Nos promotions";
  nombreCommandes: number = 10;
  idCommercant: number = 0;
  lastname: string = "Nom";
  firstname: string = "Prénom";
  mail: string = "Email";
  phone: string = "Téléphone";
  modif: string = "Modifier";
  successMessage: string | null = null;
  failMessage: string | null = null;
  usager = {
    nom: '',
    prenom: '',
    email: '',
  };
  infos: any = {};

  faStore = faStore;
  faUser = faUser;
  faSignOutAlt = faSignOutAlt;
  faBoxes = faBoxes;
  faCalendarCheck = faCalendarCheck;
  faShoppingCart = faShoppingCart;
  faTags = faTags;

  sectionActive = 'coordonnees';

  constructor(
    private checkoutService: CheckoutService,
    private localStorageService: LocalStorageService,
    private userService: UserService,
    private authService: AuthService,
  ) { }

  ngOnInit(): void {
    this.idCommercant = this.localStorageService.getIdCommercant();
    const infos = this.userService.getCommercantsbyId(this.idCommercant).subscribe(
      (infos) => {
        this.usager = {
          nom: infos.nom,
          prenom: infos.prenom,
          email: infos.email
        }
      },
      (error) => {
        console.error('Erreur lors de la récupération du commerçant:', error);
      }
    );

    this.fetchNombreCommandesCommercant(this.idCommercant);
  };

  afficherSection(section: string) {
    this.sectionActive = section;
  }

  fetchNombreCommandesCommercant(idCommercant: number): void {
    this.checkoutService.getNombreCommandeByCommercant(idCommercant)
      .subscribe({
        next: (data) => {
          this.nombreCommandes = data.nombreCommandes;
        },
        error: (error) => {
          console.error('Erreur lors de la récupération du nombre de commandes:', error);
        }
  });
  }
  onEditProfil(): void {

    const updatedCommercant: any = {
      nom: this.usager.nom,
      prenom: this.usager.prenom,
      email: this.usager.email,
    };


    this.userService.updateCommercant(this.idCommercant, updatedCommercant).subscribe({
      next: (response) => {
        this.successMessage = "Profil mis à jour";
        setTimeout(() => {
          this.successMessage = null;
        }, 2000)
      },
      error: (error) => {
        this.failMessage = "Erreur lors de la mise à jour des informations"
        setTimeout(() => {
          this.failMessage = null;
        }, 2000)
      }
    });
  }

  deconnecter() {
    this.authService.logout();
  }

}
