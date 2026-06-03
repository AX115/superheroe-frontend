import { Component, OnInit, inject, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { FavoritesService } from '../../services/favorites.service';
import { AuthService } from '../../services/auth.service';
import { Heroe } from '../../services/heroes.service';

@Component({
  selector: 'app-favorites',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './favorites.component.html',
  styleUrls: ['./favorites.component.scss']
})
export class FavoritesComponent implements OnInit {
  favorites: Heroe[] = [];
  loading: boolean = true;
  error: string | null = null;

  private favoritesService = inject(FavoritesService);
  private auth = inject(AuthService);
  private router = inject(Router);
  private cdr = inject(ChangeDetectorRef);

  ngOnInit(): void {
    this.loadFavorites();
  }

  loadFavorites(): void {
    this.loading = true;
    
    if (!this.auth.isLoggedIn()) {
      this.error = 'Debes iniciar sesión para ver tus favoritos.';
      this.loading = false;
      return;
    }
    
    this.favoritesService.getFavorites().subscribe({
      next: (data: Heroe[]) => {
        this.favorites = data.map(hero => ({ ...hero, esFavorito: true }));
        this.loading = false;
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        console.error('Error:', err);
        this.error = 'No se pudieron cargar tus favoritos.';
        this.loading = false;
      }
    });
  }

  removeFromFavorites(heroe: Heroe): void {
    if (!heroe.id) return;
    
    this.favoritesService.removeFavorite(heroe.id).subscribe({
      next: () => {
        this.favorites = this.favorites.filter(h => h.id !== heroe.id);
        alert(`💔 ${heroe.nombre} eliminado de favoritos`);
        this.cdr.detectChanges();
      },
      error: (err: any) => {
        console.error('Error:', err);
        alert('❌ No se pudo eliminar');
      }
    });
  }
}