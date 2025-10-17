import { Component, OnInit } from '@angular/core';
import { Produit } from '../../models/produit.model';
import { ProduitService } from '../../services/produit.service';
import { ActivatedRoute } from '@angular/router';
import { LocalStorageService } from '../../services/localstorage.service';


@Component({
  selector: 'app-boutique',
  imports: [],
  templateUrl: './boutique.component.html',
  styleUrl: './boutique.component.css'
})

export class BoutiqueComponent implements OnInit {
  produits: any;
  panier: any[] = [];
  title: string = "";
  produitsByCommerce: { [commerce: string]: Produit[] } = {};
  addPanier: string | null = null;

  constructor(
    private produitService: ProduitService,
    private route: ActivatedRoute,
    private localStorageService: LocalStorageService,
  ) { }

  ngOnInit(): void {
    const commerce = this.route.snapshot.paramMap.get('commerce');
    if (commerce) {
      this.title = commerce;
      this.produitService.productFromCommerces(commerce).subscribe(results => {
        this.produits = results;
      })
    }
    this.panier = this.localStorageService.getCart();
  }

  ajouterAuPanier(id_produit: number): void {
    const commerce = this.title;
        const produit = this.produits.find((p: any) => p.id_produit === id_produit);
      if (produit) {
      const prix = produit.Prix;
      this.localStorageService.addToCart(id_produit, commerce, prix); 
      this.addPanier = 'Produit ajouté au panier !';
      
      setTimeout(() => {
        this.addPanier = null;
      }, 2000);
    } else {
      console.error('Produit non trouvé');
    }
  }
  

}
  


