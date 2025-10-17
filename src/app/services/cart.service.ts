import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../environment/environment';


@Injectable({
  providedIn: 'root',
})
export class CartService {
  private apiUrl = `${environment.apiUrl}/cart`;

  constructor(private http: HttpClient) {}

  addToCart(id_utilisateur: number, id_produit: number, quantité: number): Observable<any> {
    let cart = this.getCartFromLocalStorage();
    const existingProduct = cart.find(item => item.id_produit === id_produit);

    if (existingProduct) {
      existingProduct.quantité += quantité;
    } else {
      cart.push({ id_utilisateur, id_produit, quantité });
    }
    this.saveCartToLocalStorage(cart); 

    return this.http.post(`${this.apiUrl}/add`, { id_utilisateur, id_produit, quantité });
  }

  transferCart(id_utilisateur: number): Observable<any> {
    const cart = this.getCartFromLocalStorage();
    
    return this.http.post(`${this.apiUrl}/transfer`, { id_utilisateur, panier: cart }).pipe(
      tap(() => {
        this.clearCartFromLocalStorage();
      })
    );
  }

  getCart(id_utilisateur: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/${id_utilisateur}`);
  }

  // Fonction pour récupérer le panier depuis le localStorage
  private getCartFromLocalStorage(): any[] {
    const cart = localStorage.getItem('panier');
    return cart ? JSON.parse(cart) : [];
  }

  // Fonction pour enregistrer le panier dans le localStorage
  private saveCartToLocalStorage(cart: any[]): void {
    localStorage.setItem('panier', JSON.stringify(cart));
  }

  // Fonction pour vider le panier dans le localStorage
  public clearCartFromLocalStorage(): void {
    localStorage.removeItem('panier');
  }
}
