import { Commercant, User } from '../models/users.model';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environment/environment';

@Injectable({
    providedIn: 'root'
})
export class UserService {

    private apiUrl = environment.apiUrl;  

    constructor(private http: HttpClient) { }

    getUsers(): Observable<User[]> {
        return this.http.get<User[]>(`${this.apiUrl}/users/`);
    }

    getCommercants(): Observable<Commercant[]> {
        return this.http.get<Commercant[]>(`${this.apiUrl}/commercant/`);
    }

    getCommercantsbyId(id_commercant: number): Observable<Commercant>{
        return this.http.get<Commercant>(`${this.apiUrl}/commercant/${id_commercant}`);
    }

    deleteUsers(id_usager: number): Observable<User> { 
        return this.http.delete<User>(`${this.apiUrl}/users/${id_usager}`);
    }

    getFilteredUsers(): Observable<User[]> {
        return new Observable((observer) => {
            this.getUsers().subscribe(users => {
                this.getCommercants().subscribe(commercants => {
                    const commercantMail = commercants.map(commercant => commercant.email);
                    const filteredUsers = users.filter(user =>
                        user.isCommercant >= 1 && !commercantMail.includes(user.email) 
                    );
                    observer.next(filteredUsers); 
                    observer.complete();
                });
            });
        });
    }
    getUserByMail(email: string): Observable<User> {
     return this.http.get<User>(`${this.apiUrl}/users/${email}`)
        }

    addCommercant(commercant: {
        nom: string,
        prenom: string,
        email: string,
        mot_de_passe: string,
    }) {
        return this.http.post<Commercant>(`${this.apiUrl}/commercant/commercant/`, commercant);
    }

    refusCommercant(id_usager: number): Observable<any> {
        return this.http.put(`${this.apiUrl}/commercant/refuser/${id_usager}`, {});
    }
    
    updateUser(id_usager: number, usager: any):Observable<any>{
        return this.http.put<any>(`${this.apiUrl}/users/${id_usager}`, usager)
    }

    updateCommercant(id_commercant: number, updateCommercant: any):Observable<any>{
        return this.http.put<any>(`${this.apiUrl}/commercant/${id_commercant}`, updateCommercant)
    }

}