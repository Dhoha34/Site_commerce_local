import { Component, OnInit } from '@angular/core';
import { MapService } from '../../services/maps.service';
import { PromotionService } from '../../services/promotion.service';
import { Router } from '@angular/router';
import { CarouselComponent } from '../../components/carousel/carousel.component';
import { CommerceService } from '../../services/commerce.service';
import * as L from 'leaflet'; // Ajoutez cette ligne pour importer Leaflet


@Component({
  selector: 'app-home',
  imports: [CarouselComponent],
  templateUrl: './home.component.html',
  styleUrl: './home.component.css'
})
export class HomeComponent implements OnInit {

  title = "Retrouvez nos magasins";
  promotions: any[] = [];
  commerces: any[] = [];



  constructor(private promotionService: PromotionService, private router: Router, private commerceService: CommerceService, private mapService: MapService) { }

  ngOnInit(): void {
    this.loadPromotions();
    this.loadCommerces();
  }

  // Méthode pour initialiser la carte avec les coordonnées et les informations du commerce
  initializeMap(): void {
    this.mapService.cleanupMap();
    setTimeout(() => {
      if (this.commerces.length > 0) {
        const firstCommerce = this.commerces[0];
        this.mapService.initMap(firstCommerce.lat, firstCommerce.lng, 15);
        // Ajouter un marqueur pour chaque commerce
        this.commerces.forEach(commerce => {
          // Contenu de la popup pour chaque commerce
          const popupContent = `<b>${commerce.nom}</b><br/>${commerce.adresse}`;
          //Créer un nouveau marqueur pour chaque commerce
          const marker = L.marker([commerce.lat, commerce.lng]);
          marker.bindPopup(popupContent);
          // Ajoute le marqueur à la carte 
          marker.addTo(this.mapService.map!);
        })
      }
    }, 100);
  }

  // Méthode pour charger les promotions depuis le service
  loadPromotions(): void {
    this.promotionService.getAllPromotions().subscribe((data) => {
      this.promotions = data;
    });
  }

  // Méthode pour charger les commerces depuis le service et initialiser la carte
  loadCommerces(): void {
    this.commerceService.getCommerces().subscribe((data) => {
      this.commerces = data;
      this.initializeMap(); // Initialiser la carte après avoir chargé les commerces
    });
  }
}
