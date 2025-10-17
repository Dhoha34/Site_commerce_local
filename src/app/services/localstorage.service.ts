import { Injectable } from '@angular/core';
import { Users } from '../interfaces/users';

@Injectable({
  providedIn: 'root',
})
export class LocalStorageService {
  private cartKey = 'panier';
  private userKey = 'currentUser'; 
  private idCommercant = "id_commercant";

  
  addToCart(id_produit: number, commerce: string, prix: number): void {
    let panier = this.getCart();
    const produitIndex = panier.findIndex((item) =>
      item.id_produit === id_produit,
    );
    if (produitIndex !== -1) {
      panier[produitIndex].quantite += 1;
    } else {
      panier.push({ 
        id_produit,
        quantite: 1,
        prix,
        commerce
      });
    }
    localStorage.setItem(this.cartKey, JSON.stringify(panier));
  }

  // Récupérer le panier temporaire
  getCart(): any[] {
    return JSON.parse(localStorage.getItem(this.cartKey) || '[]');
  }

  setCart(panier: any[]): void {
    localStorage.setItem(this.cartKey, JSON.stringify(panier));
  }

  // Vider le panier temporaire
  clearCart(): void {
    localStorage.removeItem(this.cartKey);
  }

  // Récupérer l'utilisateur connecté
  getCurrentUser(): Users[] | null {
    const userJson = localStorage.getItem(this.userKey);
    return userJson ? JSON.parse(userJson) : null;
  }

  getIdCommercant(): number {
    const idCommercant = localStorage.getItem(this.idCommercant)
    return idCommercant ? JSON.parse(idCommercant) : 0;  
  }

  // Définir l'utilisateur connecté
  setCurrentUser(user: Users): void {
    localStorage.setItem(this.userKey, JSON.stringify(user));
  }

  // Supprimer l'utilisateur connecté
  removeCurrentUser(): void {
    localStorage.removeItem(this.userKey);
  }
}