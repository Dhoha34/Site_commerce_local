import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class GeocodeService {

  private apiUrl = 'https://nominatim.openstreetmap.org/search';

  constructor(private http: HttpClient) {}

  geocodeAddress(address: string): Observable<any> {
    const params = new HttpParams()
      .set('q', address)  // L'adresse à géocoder
      .set('format', 'json')  // Le format de la réponse
      .set('addressdetails', '1');  // Inclure des détails supplémentaires

    return this.http.get<any[]>(this.apiUrl, { params });
  }
}
