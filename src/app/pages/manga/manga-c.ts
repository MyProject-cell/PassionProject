import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WorkCard } from '../../components/work-card/work-card';
import { Manga } from '../../models/manga';
import { MangaService } from '../../services/manga.service';

@Component({
  selector: 'app-manga-c',
  imports: [RouterLink, WorkCard],
  templateUrl: './manga-c.html',
})
export class MangaC {
  readonly category = 'mangas' as const;
  private readonly mangaService = inject(MangaService);
  readonly mangas = signal<Manga[]>([]);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);

  constructor() {
    this.mangaService.getMangas().subscribe({
      next: (mangas) => {
        this.mangas.set(mangas);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Impossible de charger les mangas. Vérifiez que l’API est disponible.');
        this.loading.set(false);
      }
    });
  }

}
