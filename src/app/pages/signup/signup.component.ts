import { Component } from '@angular/core';
import { NgForm, FormsModule } from '@angular/forms'; 
import { AuthService } from '../../services/auth.service';  
import { CommonModule } from '@angular/common';  
import { Router } from '@angular/router';


@Component({
  selector: 'app-signup',
  imports: [FormsModule, CommonModule], 
  templateUrl: './signup.component.html',
  styleUrls: ['./signup.component.css']
})

export class SignupComponent {
  title = "Nous rejoindre";
  
  nom: string = '';
  prenom: string = '';
  email: string = '';
  telephone: string = '';
  motDePasse: string = '';
  passwordConfirm: string = '';
  isLoading: boolean = false;
  successMessage: string | null = null;
  failMessage: string | null = null;
  isCommercant: number = 0;  

  constructor(private authService: AuthService, private router: Router){}
  

  onSubmit(form: NgForm) {
    if (!form.valid){
      this.failMessage = "Remplissez correctement les champs";
      setTimeout(()=> {
        this.failMessage = null;
      }, 2000)
      return;
    }

    if (this.motDePasse !== this.passwordConfirm) {
      this.failMessage = "Les mots de passe ne correspondent pas.";
      setTimeout(()=> {
        this.failMessage = null;
      }, 2000);
      return;
    }

    if (this.isLoading) return;
    this.isLoading = true;

    const credentials = {
      nom: this.nom,
      prenom: this.prenom,
      email: this.email,
      telephone: this.telephone,
      motDePasse: this.motDePasse,
      isCommercant: this.isCommercant,
    };

    this.authService.signUp(credentials).subscribe({
      next: (response) => {
        this.isLoading = false;
        this.successMessage = 'Votre inscription a été réalisée avec succès !';
        setTimeout(()=>{
          this.router.navigate(['/login']);
        },1000)
      },
      error: (error) => {
        console.error('Erreur lors de l\'inscription:', error);
        this.isLoading = false;
        this.successMessage = '';
      }
    });
  }
}
