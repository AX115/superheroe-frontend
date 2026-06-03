import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

// Definir la interfaz Heroe
export interface Heroe {
  id?: number;
  nombre: string;
  poder: string;
  fortaleza: string;
  resistencia: string;
  debilidad: string;
  imagen_url: string;
  esFavorito?: boolean;
}

@Injectable({
  providedIn: 'root'
})
export class HeroesService {
  private readonly API_URL = '/api';

  constructor(private http: HttpClient) { }

  getCatalog(): Observable<Heroe[]> {
    console.log('Llamando a getCatalog');
    return this.http.get<Heroe[]>(`${this.API_URL}/heroes/catalog`);
  }

  addFavorite(heroId: number): Observable<any> {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No se encontró el token');
    }
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(`${this.API_URL}/heroes/favorites`, { heroId }, { headers });
  }

  // Agregar el método createHero
  createHero(hero: Heroe): Observable<any> {
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('No se encontró el token');
    }
    const headers = new HttpHeaders({
      'Authorization': `Bearer ${token}`
    });
    return this.http.post(`${this.API_URL}/heroes`, hero, { headers });
  }
}