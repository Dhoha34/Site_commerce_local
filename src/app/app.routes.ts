import { Routes } from '@angular/router';
import { CommercesComponent } from './pages/commerces/commerces.component';
import { CommerceDetailComponent } from './pages/commerce-detail/commerce-detail.component';
import { LoginComponent } from './pages/login/login.component';
import { HomeComponent } from './pages/home/home.component';
import { SignupComponent } from './pages/signup/signup.component';
import { CommentaireNotationComponent } from './components/commentaire-notation/commentaire-notation.component';
import { CommerceCategoryComponent } from './pages/commerce-category/commerce-category.component';
import { BoutiqueComponent } from './pages/boutique/boutique.component';
import { UserProfilComponent } from './pages/user-profil/user-profil.component';
import { CartComponent } from './pages/panier/cart.component';
import { CheckoutComponent } from './pages/checkout/checkout.component';
import { AuthGuard } from './guards/auth.guard';
import { ShopkeeperProfilComponent } from './pages/shopkeeper-profil/shopkeeper-profil.component';
import { AdminComponent } from './pages/admin/admin.component';
import { ShopkeeperGuard } from './guards/commercant.guard';
import { UnauthorizedComponent } from './pages/unauthorized/unauthorized.component';
import { PlanComponent } from './pages/plan/plan.component';
import { LegalMentionsComponent } from './components/legal-mentions/legal-mentions.component';

// Configuration des routes utilisée par le routeur utilisée par Angular pour naviguer entre les pages (ou composants)

export const routes: Routes = [
    { path: '', component: HomeComponent }, // Page d'accueil
    { path: 'commerce', component: CommercesComponent },
    { path: 'commerce/:nom', component: CommerceDetailComponent },
    { path: 'commerce/category/:category', component: CommerceCategoryComponent },
    { path: "boutique/:commerce", component: BoutiqueComponent },
    { path: 'login', component: LoginComponent },
    { path: 'commentairesNotation', component: CommentaireNotationComponent },
    { path: 'signup', component: SignupComponent },
    { path: 'userProfil', component: UserProfilComponent, canActivate: [AuthGuard] },
    { path: 'panier', component: CartComponent },
    { path: 'checkout', component: CheckoutComponent, canActivate: [AuthGuard] },
    { path: 'shopkeeperProfil', component: ShopkeeperProfilComponent, canActivate: [AuthGuard, ShopkeeperGuard] },
    { path: 'admin', component: AdminComponent, canActivate: [AuthGuard, ShopkeeperGuard] },
    { path: 'unauthorized', component: UnauthorizedComponent },
    { path: 'plan', component: PlanComponent },
    { path: 'legal', component: LegalMentionsComponent },
];
