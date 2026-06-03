import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HeroesService, Heroe } from '../../services/heroes.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-hero',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-hero.component.html',
  styleUrls: ['./add-hero.component.scss']
})
export class AddHeroComponent {
  heroData: Heroe = {
    nombre: '',
    poder: '',
    fortaleza: '',
    resistencia: '',
    debilidad: '',
    imagen_url: ''
  };

  private heroService = inject(HeroesService);
  private router = inject(Router);
  fileNameSelected: string = '';

  onFileSelected(event: any) {
    const file: File = event.target.files[0];
    if (file) {
      this.fileNameSelected = file.name;
      this.heroData.imagen_url = file.name;
    }
  }

  get fullImagePath(): string {
    return `assets/images/${this.heroData.imagen_url || 'placeholder.png'}`;
  }

  onSubmit() {
    if (!this.heroData.nombre || !this.heroData.imagen_url) {
      alert('❌ Completa todos los campos');
      return;
    }

    this.heroService.createHero(this.heroData).subscribe({
      next: () => {
        alert(`✅ ${this.heroData.nombre} agregado con éxito`);
        this.router.navigate(['/catalog']);
      },
      error: (err: any) => {
        console.error('Error:', err);
        alert('❌ Error al crear héroe');
      }
    });
  }
}