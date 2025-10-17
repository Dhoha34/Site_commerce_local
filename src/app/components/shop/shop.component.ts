import { Component, OnInit } from '@angular/core';
import { Horaires } from '../../interfaces/horaires';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Observable, of, switchMap, tap, catchError, map } from 'rxjs';
import { ToastrService } from 'ngx-toastr';
import { UploadResponse } from '../../interfaces/upload-response';
import { environment } from '../../../environment/environment';
import { CommerceService } from '../../services/commerce.service';
import { LocalStorageService } from '../../services/localstorage.service';
import { Commerce } from '../../models/commerce.model';


@Component({
  selector: 'app-shop',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './shop.component.html',
  styleUrl: './shop.component.css',
})
export class ShopComponent implements OnInit {
  url: string = environment.apiUrl;
  commerceExist: boolean = false;
  commerceInfo: {
    id_commercant: number;
    nom: string;
    adresse: string;
    telephone: string;
    email: string;
    SIRET: string;
    descriptions: string;
    mots_cles: string;
    categories: string;
    photo: File[];
    photos: string;
    horaires: Horaires;
    lat: number;
    lng: number;
  } = {
      id_commercant: 0,
      nom: '',
      adresse: '',
      telephone: '',
      email: '',
      SIRET: '',
      descriptions: '',
      mots_cles: '',
      categories: '',
      photo: [],
      photos: '',
      horaires: {
        lundi: { ouverture: '', fermeture: '' },
        mardi: { ouverture: '', fermeture: '' },
        mercredi: { ouverture: '', fermeture: '' },
        jeudi: { ouverture: '', fermeture: '' },
        vendredi: { ouverture: '', fermeture: '' },
        samedi: { ouverture: '', fermeture: '' },
        dimanche: { ouverture: '', fermeture: '' },
      },
      lat: 0,
      lng: 0,
    };
  idCommercant: number = NaN;

  constructor(private http: HttpClient, public toastrService: ToastrService, private commerceService: CommerceService, private localStorageService: LocalStorageService) { }

  ngOnInit(): void {
    this.idCommercant = this.localStorageService.getIdCommercant();
    const infos = this.commerceService.getCommerceOfCommercant(this.idCommercant).subscribe({

      next: (infos) => {
        this.commerceExist = true;
        console.log(this.commerceExist)
        this.commerceInfo = {
          id_commercant: this.localStorageService.getIdCommercant(),
          nom: infos.nom || '',
          adresse: infos.adresse || '',
          telephone: infos.telephone || '',
          email: infos.email || '',
          SIRET: infos.SIRET || '',
          descriptions: infos.descriptions || '',
          mots_cles: infos.mots_cles || '',
          categories: infos.categories || '',
          photo: infos.photos || [],
          photos: infos.photoUrl || '',
          horaires: {
            lundi: { ouverture: '', fermeture: '' },
            mardi: { ouverture: '', fermeture: '' },
            mercredi: { ouverture: '', fermeture: '' },
            jeudi: { ouverture: '', fermeture: '' },
            vendredi: { ouverture: '', fermeture: '' },
            samedi: { ouverture: '', fermeture: '' },
            dimanche: { ouverture: '', fermeture: '' },
          },
          lat: infos.lat || 0,
          lng: infos.lng || 0
        };
      },
      error: (error) => {
        this.commerceExist = false;
        console.error('Erreur lors de la récupération du commerçant:', error);
      }
    })


  }

  // Fonction pour sauvegarder les informations du commerce
  saveCommerceInfo(): void {
    this.idCommercant = this.localStorageService.getIdCommercant();
    console.log("idCommercant (avant de créer ou mettre à jour):", this.idCommercant); // Vérification de la valeur

    if (this.idCommercant === 0) {
      console.error("Erreur: L'ID commerçant est manquant.");
      this.toastrService.error('Erreur', 'ID commerçant introuvable.');
      return;
    }

    // Mettre à jour l'ID dans commerceInfo pour qu'il soit toujours correct avant l'appel
    this.commerceInfo.id_commercant = this.idCommercant;

    this.calculateLatLng(this.commerceInfo.adresse).subscribe({
      next: () => {
        // Les coordonnées ont été mises à jour, maintenant on peut envoyer la requête pour créer ou mettre à jour le commerce
        if (this.commerceExist) {
          this.http.put<Commerce>(
            `${this.url}/commerces/update/${this.idCommercant}`,
            this.commerceInfo
          ).pipe(
            tap((response) => {
              this.toastrService.success('Succès', 'Les informations du commerce ont bien été mises à jour !');
            }),
            catchError((error) => {
              console.error("Erreur lors de l'appel de l'API:", error);
              this.toastrService.error('Erreur', 'Une erreur est survenue lors de la mise à jour des informations');
              return of(null);
            })
          ).subscribe();
        } else {
          // Vérifiez si tous les champs sont définis avant de faire la requête
          if (!this.commerceInfo.nom || !this.commerceInfo.adresse || !this.commerceInfo.telephone || !this.commerceInfo.email || !this.commerceInfo.SIRET || !this.commerceInfo.descriptions || !this.commerceInfo.mots_cles || !this.commerceInfo.categories) {
            console.error('Certains champs obligatoires sont manquants');
            console.log(this.commerceInfo)
            this.toastrService.error('Erreur', 'Veuillez remplir tous les champs obligatoires');
            return;
          }

          console.log(this.commerceInfo)
          this.http.post<Commerce>(
            `${this.url}/commerces/create`,
            this.commerceInfo
          ).pipe(
            tap((response) => {
              this.toastrService.success('Succès', 'Le commerce a été créé avec succès !');
            }),
            catchError((error) => {
              console.error("Erreur lors de l'appel de l'API:", error);
              this.toastrService.error('Erreur', 'Une erreur est survenue lors de la création du commerce');
              return of(null);
            })
          ).subscribe();
        }
      },
      error: (err) => {
        console.error('Erreur lors de la récupération des coordonnées:', err);
        this.toastrService.error('Erreur', 'Une erreur est survenue lors de la récupération des coordonnées');
      }
    });
  }



  // Fonction pour gérer la sélection des fichiers de photos
  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      const formData = new FormData();
      formData.append('photo', file);

      this.http.post<UploadResponse>(`${this.url}/upload`, formData).subscribe({
        next: (response: UploadResponse) => {
          if (response && 'url' in response) {
            // Stocker l'URL de la photo
            this.commerceInfo.photos = response.url;
          } else {
            console.error('Erreur: La réponse ne contient pas d\'URL');
          }
        },
        error: (error: any) => {
          console.error('Erreur lors de l\'upload de l\'image', error);
        }
      });
    } else {
      console.error('Aucun fichier sélectionné');
    }
  }


  // Fonction pour calculer la latitude et la longitude en fonction de l'adresse
  calculateLatLng(adresse: string): Observable<void> {
    const calculate = encodeURIComponent(adresse);
    return this.http
      .get(`https://nominatim.openstreetmap.org/search?q=${calculate}&format=json&addressdetails=1&limit=1`)
      .pipe(
        tap((response: any) => {
          if (response && response.length > 0) {
            this.commerceInfo.lat = parseFloat(response[0].lat);
            this.commerceInfo.lng = parseFloat(response[0].lon);
            console.log(this.commerceInfo.lat, this.commerceInfo.lng);
          } else {
            console.error('Erreur lors de la récupération des coordonnées de l\'adresse');
          }
        }),
        catchError((error) => {
          console.error('Erreur lors de la récupération des coordonnées de l\'adresse', error);
          return of();  // Retourne un Observable vide en cas d'erreur
        })
      );
  }

  // Fonction pour supprimer les informations du commerce
  deleteCommerceInfo(): void {
    const idCommerce = this.commerceInfo.id_commercant;

    if (idCommerce === 0) {
      console.error("Erreur: L'ID du commerce est manquant.");
      this.toastrService.error('Erreur', 'ID du commerce introuvable.');
      return;
    }

    if (!this.commerceExist) {
      console.error("Erreur: Aucun commerce à supprimer.");
      this.toastrService.error('Erreur', 'Aucun commerce à supprimer.');
      return;
    }

    this.http.delete(`${this.url}/commerces/${idCommerce}`).pipe(
      tap(() => {
        this.toastrService.success('Succès', 'Le commerce a été supprimé avec succès !');
        this.commerceExist = false;
        this.commerceInfo = {
          id_commercant: 0,
          nom: '',
          adresse: '',
          telephone: '',
          email: '',
          SIRET: '',
          descriptions: '',
          mots_cles: '',
          categories: '',
          photo: [],
          photos: '',
          horaires: {
            lundi: { ouverture: '', fermeture: '' },
            mardi: { ouverture: '', fermeture: '' },
            mercredi: { ouverture: '', fermeture: '' },
            jeudi: { ouverture: '', fermeture: '' },
            vendredi: { ouverture: '', fermeture: '' },
            samedi: { ouverture: '', fermeture: '' },
            dimanche: { ouverture: '', fermeture: '' },
          },
          lat: 0,
          lng: 0,
        }; // Réinitialise les informations du commerce
      }),
      catchError((error) => {
        console.error("Erreur lors de la suppression du commerce:", error);
        this.toastrService.error('Erreur', 'Une erreur est survenue lors de la suppression du commerce');
        return of(null);
      })
    ).subscribe();
  }

}
