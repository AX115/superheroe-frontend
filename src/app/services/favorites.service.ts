import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Heroe } from './heroes.service';

@Injectable({ providedIn: 'root' })
export class FavoritesService {
  private http = inject(HttpClient);
  private apiUrl = '/api/heroes/favorites';

  private getHeaders(): HttpHeaders {
    const token = localStorage.getItem('token');
    return new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
  }

  addFavorite(heroeId: number): Observable<any> {
    return this.http.post(this.apiUrl, { heroId: heroeId }, { headers: this.getHeaders() });
  }

  getFavorites(): Observable<Heroe[]> {
    return this.http.get<Heroe[]>(this.apiUrl, { headers: this.getHeaders() });
  }

  removeFavorite(heroeId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${heroeId}`, { headers: this.getHeaders() });
  }
}