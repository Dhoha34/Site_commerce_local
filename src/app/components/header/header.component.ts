import { Component, OnInit } from '@angular/core';
import { FaIconComponent } from "@fortawesome/angular-fontawesome";
import { faStore,faCartShopping, faDoorOpen } from '@fortawesome/free-solid-svg-icons';
import { CommerceService } from '../../services/commerce.service';
import { SearchComponent } from '../search/search.component';
import { ModeToggleComponent } from '../mode-toggle/mode-toggle.component';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-header',
  imports: [FaIconComponent, SearchComponent, ModeToggleComponent],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css'
})
export class HeaderComponent implements OnInit {

  titleP: string = "Les Pépites de Frontignan";
  titleS: string = "Nos commerces locaux";
  titleHome: string = "Accueil";
  titleCat: string = "Nos commerces par catégories";
  titleSignup: string = "S'inscrire";
  Profile: string = ""
  isAuthenticated = false;
  profil: string ="";
  espace: string = " Se connecter";

  faStore = faStore;
  faPanier = faCartShopping;
  faQuit = faDoorOpen;


  commerces: any[] = [];
  constructor(private commerceService: CommerceService, private authService: AuthService) { }

  ngOnInit(): void {
    this.fetchCommerces();
    const idCommercant = localStorage.getItem('id_commercant');
    if (idCommercant) {
      this.Profile = "Mon compte et commerce"
      this.profil = 'shopkeeperProfil'; 
    } else {
      this.Profile = "Mon compte";
      this.profil = 'userProfil';
    }
    this.authService.isAuthenticated$.subscribe((isAuth) => {
      this.isAuthenticated = isAuth;
    });

  }

  fetchCommerces(): void {
    this.commerceService.getUniCat().subscribe(data => {
      this.commerces = data;
    });
  }


  logout(): void {
    this.authService.logout(); 
    this.isAuthenticated = false;
  }

}

