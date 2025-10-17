import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Router } from '@angular/router';
import { BehaviorSubject } from 'rxjs';
import { environment } from '../../environment/environment';


@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private isAuthenticatedSubject = new BehaviorSubject<boolean>(false); // BehaviorSubject pour gérer l'état
  public isAuthenticated$ = this.isAuthenticatedSubject.asObservable();
  public redirectUrl: string | null = null; 
  private successMessage = new BehaviorSubject<string | null>(null); 
  public successMessage$ = this.successMessage.asObservable(); 
  private failMessage = new BehaviorSubject<string | null>(null); 
  public failMessage$ = this.failMessage.asObservable(); 
  url: string = environment.apiUrl;


  constructor(private httpClient: HttpClient, private router: Router) {
    this.isAuthenticatedSubject.next(!!localStorage.getItem('token'));
  }
  
  users: any;

  login(email: string, password: string) {
    // Envoi des identifiants au backend pour obtenir un token
    this.httpClient.post(`${this.url}/auth/login`, { email, password }).subscribe({
      next: (data: any) => {
        localStorage.setItem('token', data.token);
  
        // Récupère les informations de l'utilisateur avec l'email
        this.httpClient.get(`${this.url}/users/${email}`).subscribe({
          next: (results: any) => {
            this.users = results;
            localStorage.setItem('currentUser', JSON.stringify(results));
  
            // Vérification si l'email est présent dans la table des commerçants
            this.httpClient.get(`${this.url}/commercant/email/${email}`).subscribe({
              next: (commercantResult: any) => {
                if (commercantResult) {
                  localStorage.setItem('id_commercant', commercantResult.id_commercant);
                } else {
                }
              },
              error: (err) => {
                console.error("Erreur lors de la vérification du commerçant:", err);
              }
            });
  
            // Affiche un message de succès
            this.successMessage.next('Connexion réussie !');
  
            // Redirige vers l'URL sauvegardée ou vers la page d'accueil
            const redirectUrl = this.redirectUrl || '/';
            setTimeout(() => {
              this.router.navigateByUrl(redirectUrl);
            }, 1000);
  
            this.redirectUrl = null;
          },
          error: (err) => {
            console.error("Erreur lors de la récupération des informations de l'utilisateur:", err);
          },
        });
  
        this.isAuthenticatedSubject.next(true);
      },

      error: (err) => {
        this.isAuthenticatedSubject.next(false);
        console.error('Erreur de connexion:', err);
        this.failMessage.next('Email ou mot de passe incorrect');
        
        setTimeout(() => {
          this.failMessage.next(null);
        }, 2000);
      },
    });
  }
  
  // Méthode de déconnexion
  logout() {
    this.isAuthenticatedSubject.next(false);
    localStorage.removeItem('token'); 
    localStorage.removeItem('currentUser');
    localStorage.removeItem('id_commercant');
    this.router.navigateByUrl('/'); 
  }

  // Méthode pour vérifier si l'utilisateur est authentifié
  isAuth(): boolean {
    return this.isAuthenticatedSubject.value || !!localStorage.getItem('token');
  }

  // Méthode pour inscrire un nouvel utilisateur
  signUp(credentials: { 
    nom: string, 
    prenom: string, 
    email: string, 
    telephone: string, 
    motDePasse: string, 
    isCommercant: number
  }) {
    return this.httpClient.post(`${this.url}/auth/signup`, credentials);
  }

  isShopkeeper(): boolean {
    if(localStorage.getItem('id_commercant')){
    return true;
  }
    else{
      return false;
    }
  }

}
