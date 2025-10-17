import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environment/environment';

@Injectable({
  providedIn: 'root'
})
export class PromotionService {

  private apiUrl = `${environment.apiUrl}/promotions`;

  constructor(private http: HttpClient) { }

  // Méthode pour récupérer toutes les promotions. On retourne l'Observable qui émet les données des promotions.
  getAllPromotions(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}`);
  }

  // Méthode pour récupérer une promotion par son id
  getPromotionById(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/{$id}`);
  }

  // Méthode pour créer une nouvelle promotion 
  createPromotion(promotion: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}`, promotion);
  }

  // Méthode pour mettre à jour une promotion existante
  updatePromotion(id: number, promotion: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/${id}`, promotion);
  }

  // Méthode pour supprimer une promotion par son id 
  deletePromotion(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/${id}`);
  }

}
