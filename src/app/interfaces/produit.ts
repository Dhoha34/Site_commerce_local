export interface Produit {
  id_produit: number;
  nom: string;
  Prix: number;
  description: string;
  photos: string;
  stock: number;
  commercantId?: number;  // Ajoutez cette ligne pour le commercantId (optionnel)
}
