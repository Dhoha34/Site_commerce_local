import { AfterViewInit, Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-carousel',
  imports: [CommonModule],
  templateUrl: './carousel.component.html',
  styleUrl: './carousel.component.css'
})
export class CarouselComponent {
  titleC: string = "En ce moment dans nos boutiques :";
  // Propriété d'entrée pour les promotions
  @Input() promotions: any[] = [];
}
