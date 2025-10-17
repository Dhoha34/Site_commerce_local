import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../../services/user.service'; 
import {  User } from '../../models/users.model';


@Component({
  selector: 'shop-list',
  imports: [ CommonModule],
  templateUrl: './shoplist-admin.component.html',
  styleUrls: ['./shoplist-admin.component.css']
})

export class ShoplistAdminComponent implements OnInit {
  users: User[] = [];  

  constructor(private userService: UserService) { }

  ngOnInit(): void {
    this.userService.getFilteredUsers().subscribe(users => {
      this.users = users; 
    });
  }

  validateAsCommercant(user: User): void {
    const commercant = {
      nom: user.nom,
      prenom: user.prenom,
      email: user.email,
      mot_de_passe: user.mot_de_passe,
    }

    this.userService.addCommercant(commercant).subscribe({
    next: (response) => {
        this.users = this.users.filter(u => u.id_usager !== user.id_usager); 
      },
      error: (error) => {
        console.error('Erreur lors de l\'ajout du commerçant:', error);
      }
    });
  }

  refusCommercant(user: User): void {
    this.userService.refusCommercant(user.id_usager).subscribe({
      next: (response) => {
      
        this.users = this.users.filter(u => u.id_usager !== user.id_usager); 
      },
      error: (error) => {
        console.error('Erreur lors du refus de l\'usager:', error);
      }
    });
  }
}


