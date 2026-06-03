import { Routes } from '@angular/router';
import { CatalogComponent } from './components/catalog/catalog.component';
import { LoginComponent } from './components/login/login.component';
import { FavoritesComponent } from './components/favorites/favorites.component';
import { AddHeroComponent } from './pages/add-hero/add-hero.component';
import { AboutComponent } from './pages/about/about/about.component';

// Estos componentes NO existen, los comentamos temporalmente
// import { UserRegistrationComponent } from './pages/user-registration/user-registration.component';
// import { AuthGuard } from './guards/auth.guard-guard';

export const routes: Routes = [
  { path: 'catalog', component: CatalogComponent },
  { path: 'login', component: LoginComponent },
  { path: 'favoritos', component: FavoritesComponent },
  { path: 'add-hero', component: AddHeroComponent },
  { path: 'about', component: AboutComponent },
  // { path: 'user-registration', component: UserRegistrationComponent },
  { path: '', redirectTo: '/catalog', pathMatch: 'full' },
  { path: '**', redirectTo: '/catalog' }
];