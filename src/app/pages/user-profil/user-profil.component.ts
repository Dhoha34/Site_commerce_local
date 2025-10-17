// user-profil.component.ts
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { AuthService } from '../../services/auth.service';
import { faUser, faBox, faBullhorn, faBell, faCogs, faSignOutAlt } from '@fortawesome/free-solid-svg-icons';
import { LocalStorageService } from '../../services/localstorage.service';
import { Users } from '../../interfaces/users';
import { CheckoutService } from '../../services/checkout.service';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-user-profil',
  imports: [FormsModule, CommonModule, FaIconComponent],
  templateUrl: './user-profil.component.html',
  styleUrls: ['./user-profil.component.css']
})
export class UserProfilComponent implements OnInit {
  faUser = faUser;
  faBox = faBox;
  faBullhorn = faBullhorn;
  faBell = faBell;
  faCogs = faCogs;
  faSignOutAlt = faSignOutAlt;

  constructor(
    private http: HttpClient,
    private authService: AuthService,
    private localStorage: LocalStorageService,
    private checkoutService: CheckoutService,
    private userService: UserService,
  ) { }

  title = "Bienvenue";
  contact = "Mes coordonées";
  commandes = "Mes dernières commandes";
  annonces = "Déposer une annonce";
  alertes = "Mes alertes";
  compte = "Paramètre du compte";
  deconnexion = "Me déconnecter";
  suppression = "Supprimer mon compte";
  successMessage: string | null = null;
  failMessage: string | null = null;
  infos: Users | null = null;
  order: any[] = []; // Initialiser order comme un tableau vide
  orderDetailIndex: number | null = null;
  idUsager: number | null = null;

  usager = {
    nom: '',
    prenom: '',
    email: '',
    telephone: ""
  };

  sectionActive = 'coordonnees';

  annonce = {
    Pseudo: '',
    contenu: ''
  };

  ngOnInit(): void {
    const infos = this.localStorage.getCurrentUser();
    if (Array.isArray(infos)) {
      this.infos = infos[0];
      this.usager = {
        nom: this.infos.nom,
        prenom: this.infos.prenom,
        email: this.infos.email,
        telephone: this.infos.telephone
      }
    }
  }


  onEditProfil(): void {
    const idUsager = this.infos?.id_usager;

    if (!idUsager) {
      this.failMessage = "Utilisateur non trouvé";
      setTimeout(() => {
        this.failMessage = null;
      }, 2000)
      return;
    }

    const updatedUser: any = {
      nom: this.usager.nom,
      prenom: this.usager.prenom,
      email: this.usager.email,
      telephone: this.usager.telephone,
    };

    const newUser: Users = {
      ...updatedUser,
      id_usager: idUsager,
      mot_de_passe: this.infos?.mot_de_passe,
      type: this.infos?.type
    };

    this.userService.updateUser(idUsager, updatedUser).subscribe({
      next: (response) => {
        localStorage.removeItem('currentUser');
        this.userService.getUserByMail(this.usager.email).subscribe({
          next: (results: any) => {
            ;
            localStorage.setItem('currentUser', JSON.stringify(results));
          }
        })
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

  toggleDetails(index: number): void {
    if (this.orderDetailIndex === index) {
      this.orderDetailIndex = null;
    } else {
      this.orderDetailIndex = index;
    }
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

  afficherSection(section: string): void {
    this.sectionActive = section;

    if (section === 'commandes') {
      const idUsager = this.infos?.id_usager;
      if (idUsager !== undefined) {
        this.checkoutService.getCommandesByUsager(idUsager).subscribe({
          next: (data) => {
            this.order = data;
          },
          error: (error) => {
            console.error('Erreur lors de la récupération des commandes', error);
          },
        });
      } else {
        console.error('idUsager est undefined');
      }
    }
  }

  deconnecter() {
    this.authService.logout();
  }

  supprimerCompte(idUsager: any) {
    idUsager = this.infos?.id_usager;

    if (!idUsager) {
      this.failMessage = "Utilisateur non trouvé";
      setTimeout(() => {
        this.failMessage = null;
      }, 2000);
    } else {
      this.userService.deleteUsers(idUsager).subscribe({
        next: (response) => {
          this.successMessage = "Compte bien supprimé";
          setTimeout(() => {
            this.failMessage = null;
            this.authService.logout();
          }, 2000);
        },
        error: (error) => {
          this.failMessage = error.error ? error.error : "Erreur lors de la suppression";
          setTimeout(() => {
            this.failMessage = null;
          }, 2000);
        }
      });
    }
  }
}
