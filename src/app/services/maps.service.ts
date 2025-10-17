import { Injectable } from '@angular/core';
import * as L from 'leaflet';
import 'leaflet-defaulticon-compatibility';


@Injectable({
  providedIn: 'root',
})
export class MapService {
  public map: L.Map | undefined;
  private marker: L.Marker | undefined;

  constructor() { }

  // Fonction pour initialiser la carte
  public initMap(lat: number, lng: number, zoom: number = 18): void {
    if (this.map) {
      return;
    }
    this.map = L.map('map', {
      center: [lat, lng],
      zoom: zoom,
    });

    // Ajout des tuiles OpenStreetMap
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
      maxZoom: 22,
      attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(this.map);
  }

  //Fonction pour adapter le marqueur avec la page
  public addMarker(lat: number, lng: number, popupContent: string): void {
    if (!this.map) {
      console.error('La carte n\'est pas encore initialisée.');
      return;
    }
    if (this.marker) {
      this.marker.setLatLng([lat, lng]);
      this.marker.setPopupContent(popupContent);
    } else {
      this.marker = L.marker([lat, lng]).addTo(this.map);
      this.marker.bindPopup(popupContent).openPopup();
    }
  }

  // Fonction pour mettre à jour le centre de la carte
  public cleanupMap(): void {
    if (this.map) {
      this.map.remove();
      this.map = undefined;
    }
    this.marker = undefined;
  }

  // Fonction pour invalider la taille de la carte (utile après modification dynamique de la taille de l'écran)
  public invalidateMapSize(): void {
    if (this.map) {
      this.map.invalidateSize();
    }
  }
}
