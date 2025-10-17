import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class ShopkeeperGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router) {}

  canActivate(
    next: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean> | Promise<boolean> | boolean {
    
    // Vérifier si l'utilisateur est authentifié
    if (!this.authService.isAuth()) {
      this.router.navigate(['/login']);  
      return false;
    }
    
    // Vérifier si l'utilisateur a le rôle de commerçant
    if (!this.authService.isShopkeeper()) {
      this.router.navigate(['/unauthorized']); 
      return false;
    }

    return true; 
  }
}
