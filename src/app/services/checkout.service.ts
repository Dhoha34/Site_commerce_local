import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environment/environment';


@Injectable({
  providedIn: 'root',
})
export class CheckoutService {

  // URL de l'API backend pour créer une commande
  private apiUrl = `${environment.apiUrl}/cart`;

  constructor(private httpClient: HttpClient) {}
  
  // Méthode pour créer une commande
  creerCommande(commandeData: any): Observable<any> {
    return this.httpClient.post<any>(`${this.apiUrl}/add`, commandeData);
  }

  creerCommandeProduit(commandeData: any): Observable<any> {
    return this.httpClient.post<any>(`${this.apiUrl}/addProduits`, commandeData.produits);
  }

  getCommandesByUsager(idUsager: number): Observable<any> {
    return this.httpClient.get<any>(`${this.apiUrl}/${idUsager}`);
  }

  getCommandesByCommercant(idCommercant: number): Observable<any> {
    return this.httpClient.get<any>(`${this.apiUrl}/commandes/commercant/${idCommercant}`);
  }

  getNombreCommandeByCommercant(idCommercant: number): Observable<any> {
    return this.httpClient.get<any>(`${this.apiUrl}/nombre/${idCommercant}`);
  }

  updateOrderState(commandeId: number, newEtat: string): Observable<any> {
    return this.httpClient.put(`${this.apiUrl}/commandes/${commandeId}`, { etat: newEtat });
  }

}
