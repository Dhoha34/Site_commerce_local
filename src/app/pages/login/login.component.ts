import { Component, OnInit } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms'; // Importation des modules nécessaires pour le formulaire
import { AuthService } from '../../services/auth.service';   // Importation du service d'authentification
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  imports: [FormsModule, CommonModule], // FormsModule pour utiliser les formulaires dans Angular
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'] 
})
export class LoginComponent implements OnInit{

  // Titre du formulaire
  title = "Déjà adhérent ?";

  // Libellés des champs utilisés dans l'interface utilisateur pour indiquer le texte des champs de formulaire
  mot_de_passe = "Mot de passe";
  mail = "Email";

  // Déclaration des variables
  email: string = '';
  password: string = '';
  successMessage: string | null = null;
  failMessage: string | null = null;

  constructor(private authService: AuthService, private router: Router) {}

  ngOnInit(): void {
    this.authService.successMessage$.subscribe((message) => {
      this.successMessage = message;
    })
    this.authService.failMessage$.subscribe((fail) =>{
      this.failMessage= fail;
    })
  }

  // Méthode pour soumettre le formulaire
  onSubmit(form: NgForm) {
    
    if (this.email && this.password) {  
      this.authService.login(this.email, this.password)
    } else {
      this.failMessage = "Il y a une erreur avec les informations saisies"
      setTimeout(()=> {
        this.failMessage = null;
      }, 5000)
    }
    
  }
}
