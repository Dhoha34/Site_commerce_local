import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Produit } from '../interfaces/produit';
import { environment } from '../../environment/environment';

@Injectable({
  providedIn: 'root'
})
export class ProduitService {

  private apiUrl = environment.apiUrl;

  constructor(private http: HttpClient) { }

  productFromCommerces(commerce: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/produits/${commerce}`);
  }
  
  allProduct():Observable<any>{
    return this.http.get<any>(`${this.apiUrl}/produits`)
  }
    addProduct(produit: Produit): Observable<any> {
      return this.http.post<any>(`${this.apiUrl}/produits`, produit);
    }
      
    updateProduct(produit: Produit): Observable<any> {
      return this.http.put<any>(`${this.apiUrl}/produits/${produit.id_produit}`, produit);
    }
        
    getProductsByCommercant(commercantId: number): Observable<Produit[]> {
      return this.http.get<Produit[]>(`${this.apiUrl}/produits/commercant/${commercantId}`);
    }
  
  
}
