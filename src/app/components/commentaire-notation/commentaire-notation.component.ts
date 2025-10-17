import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms'; 
import { CommonModule } from '@angular/common';
import { CommentaireService } from '../../services/commentaire.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-commentaire-notation',
  imports: [FormsModule, CommonModule], 
  templateUrl: './commentaire-notation.component.html',
  styleUrls: ['./commentaire-notation.component.css']
})
export class CommentaireNotationComponent {

  constructor(private commentaireService: CommentaireService) {}

  title = 'Laissez votre avis et une note !';

  contenu: string = '';
  note: number = 5; 
  id_usager: string = '';
  id_commerce: string = '';
  
  // Tableau des étoiles pour itérer avec ngFor
  stars: number[] = [1, 2, 3, 4, 5];

  // Méthode pour mettre à jour la note sélectionnée par l'utilisateur 
  setRating(rate: number): void {
    this.note = rate;
  }

  // Méthode qui sera appelée lors de la soumission du formulaire
 onSubmit(): void {
    
    if (this.contenu.trim() === '') {
      alert('Veuillez ajouter un commentaire.');
      return;
    }

    if (this.note === null || this.note === undefined) {
      alert('Veuillez sélectionner une note.');
      return;
    }

    // Appel du service pour envoyer les données
    this.commentaireService.ajouterCommentaire(this.contenu, this.note, this.id_usager, this.id_commerce)
      .subscribe({
        next: (response) => {
          console.log('Commentaire ajouté avec succès:', response);
          alert('Merci pour votre commentaire !');

          // Réinitialisation des champs après soumission réussie
          this.contenu = '';
          this.note = 5;
        },
        error: (error) => {
          console.error('Erreur lors de l\'ajout du commentaire:', error);
          alert('Une erreur est survenue. Veuillez réessayer.');
        }
      });
  }

}
