import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service'; 
import { FaIconComponent } from '@fortawesome/angular-fontawesome';
import { faUsers, faStore, faFileAlt, faCogs, faUsersCog, faChartLine, faSignOutAlt } from '@fortawesome/free-solid-svg-icons';
import { ShoplistAdminComponent } from '../../components/shoplist-admin/shoplist-admin.component';


@Component({
  selector: 'app-admin',  
  imports: [ FaIconComponent,ShoplistAdminComponent],
  templateUrl: './admin.component.html',
  styleUrls: ['./admin.component.css']
})


export class AdminComponent {

  constructor(private authService: AuthService, private router: Router) {}

  // Titre
  title = "Tableau de bord";

  // Déclaration des icônes utilisées
  faUsers = faUsers;
  faStore = faStore;
  faFileAlt = faFileAlt;
  faCogs = faCogs;
  faUsersCog = faUsersCog;
  faChartLine = faChartLine;
  faSignOutAlt = faSignOutAlt;

  sectionActive = 'home'; // Section active initiale

  // Méthode pour afficher une section spécifique
  afficherSection(section: string) {
    this.sectionActive = section;
  }

  

   // Fonction de déconnexion
   deconnecter() {
    this.authService.logout(); // Appel de la méthode logout du service d'authentification
    this.router.navigate(['/login']); // Redirection vers la page de login après la déconnexion
  }

  // variables pour les données
  commandes: number = 120; // test
}
