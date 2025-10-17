// src/app/commerce-detail/commerce-detail.component.ts
import { AfterViewChecked, AfterViewInit, Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommerceService } from '../../services/commerce.service';
import { MapService } from '../../services/maps.service';
import { FaIconComponent } from "@fortawesome/angular-fontawesome";
import { faPhone } from '@fortawesome/free-solid-svg-icons';
import { faStore } from '@fortawesome/free-solid-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';


@Component({
  selector: 'app-commerce-detail',
  templateUrl: './commerce-detail.component.html',
  styleUrls: ['./commerce-detail.component.css'],
  imports: [FaIconComponent],
})
export class CommerceDetailComponent implements OnInit, AfterViewInit, AfterViewChecked {
  commerce: any;
  horaires: any;
  title: any;

  faEnvelope = faEnvelope;
  faPhone = faPhone;
  faStore = faStore;

  constructor(
    private route: ActivatedRoute,
    private commerceService: CommerceService,
    private mapService: MapService,
  ) { }

  ngOnInit(): void {
    const nom = this.route.snapshot.paramMap.get('nom');
    if (nom) {
      this.commerceService.getCommercesByName(nom).subscribe(data => {
        this.commerce = data[0];
        this.initializeMap();
      });
      this.commerceService.getHoraires(nom).subscribe(tab => {
        this.horaires = tab;
      });
    }
  }

  // Méthode pour initialiser la carte avec les coordonnées et les infoemations du commerce
  initializeMap(): void {
    // Réinitialise la carte avant de l'initialiser à nouveau
    this.mapService.cleanupMap();
    // Délai la carte sinon elle ne s'affiche pas
    setTimeout(() => {
      const adresse = this.commerce.adresse;
      if (adresse) {
        this.mapService.initMap(this.commerce.lat, this.commerce.lng, 16);
        const popupContent = `<b>${this.commerce.nom}</b><br/>${adresse}`;
        // Ajouter un marqueur à la carte avec la popup
        this.mapService.addMarker(this.commerce.lat, this.commerce.lng, popupContent);
      }
    }, 100);
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.mapService.invalidateMapSize();
    }, 100);
  }

  // Après que la vue a été vérifiée pour des changements
  ngAfterViewChecked(): void {
    // Invalide la taille de la carte à chaque changement détecté dans la vue
    this.mapService.invalidateMapSize();
  }
}
