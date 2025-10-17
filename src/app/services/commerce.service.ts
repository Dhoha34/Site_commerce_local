// src/app/commerce.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Commerce } from '../models/commerce.model';
import { environment } from '../../environment/environment';


@Injectable({
  providedIn: 'root'
})
export class CommerceService {

  private apiUrl = `${environment.apiUrl}/commerces`;

  constructor(private http: HttpClient) { }


  getCommerces(): Observable<Commerce[]> {
    return this.http.get<Commerce[]>(this.apiUrl);
  }

  getCommerceById(id: number): Observable<any> {
    return this.http.get<Commerce[]>(`${this.apiUrl}/id/${id}`);
  }

  getCommerceOfCommercant(id_commercant: number): Observable<any> {
    return this.http.get<Commerce[]>(`${this.apiUrl}/commercant/${id_commercant}`);
  }

  getCommercesByCategory(category: string): Observable<Commerce[]> {
    return this.http.get<any[]>(`${this.apiUrl}/category/${category}`);
  }

  getCommercesByName(nom: string): Observable<Commerce[]> {
    return this.http.get<Commerce[]>(`${this.apiUrl}/${nom}`);
  }

  getUniCat(): Observable<any[]> {
    return this.http.get<Commerce[]>(`${this.apiUrl}/unique/unique`)
  }

  getHoraires(nom: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/horaires/${nom}`)
  }

  searchCommerces(query: string): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/search?q=${query}`);
  }
}

