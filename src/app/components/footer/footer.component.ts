import { Component } from '@angular/core';
import { FaIconComponent } from "@fortawesome/angular-fontawesome";
import { faPhone } from '@fortawesome/free-solid-svg-icons';
import { faFacebook } from '@fortawesome/free-brands-svg-icons';
import { faTwitter } from '@fortawesome/free-brands-svg-icons';
import { faInstagram } from '@fortawesome/free-brands-svg-icons';
import { faStore } from '@fortawesome/free-solid-svg-icons';
import { faEnvelope } from '@fortawesome/free-solid-svg-icons';


@Component({
  selector: 'app-footer',
  imports: [FaIconComponent],
  standalone: true,
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  title: string = "Nous contacter";
  contact: string = " contact-service@frontignan.com";
  phone: string = " 06 22 07 08 09";
  droit: string = "&copy; 2025 Site Web. Tous droits réservés.";
  mention: string = "Mentions légales";
  plan: string = "Plan du site";
  admin: string = "Espace Aministration";

  faEnvelope = faEnvelope;
  faPhone = faPhone;
  faFacebook = faFacebook;
  faTwitter = faTwitter;
  faInstagram = faInstagram;
  faStore = faStore;
}
