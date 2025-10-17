import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environment/environment';


@Injectable({
  providedIn: 'root'
})
export class CommentaireService {

  private apiUrl = `${environment.apiUrl}/commentairesNotation`;  

  constructor(private http: HttpClient) {}

  // Méthode pour envoyer un commentaire au backend
  ajouterCommentaire(contenu: string, note: number | null, id_usager: string, id_produit: string): Observable<any> {
    const body = {
      contenu: contenu,
      note: note,
      id_usager: id_usager,
      id_produit: id_produit
    };

    return this.http.post(this.apiUrl, body, {
      headers: {
        'Content-Type': 'application/json'  
      }
    });
  }
}
