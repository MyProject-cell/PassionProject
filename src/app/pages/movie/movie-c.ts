import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WorkCard } from '../../components/work-card/work-card';
import { Movie } from '../../models/movie';
import { MovieService } from '../../services/movie.service';

@Component({
  selector: 'app-movie-c',
  imports: [RouterLink, WorkCard],
  templateUrl: './movie-c.html',
})
export class MovieC {
  readonly category = 'movies' as const;
  private readonly movieService = inject(MovieService);
  readonly movies = signal<Movie[]>([]);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);

  constructor() {
    this.movieService.getMovies().subscribe({
      next: (movies) => {
        this.movies.set(movies);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Impossible de charger les films. Vérifiez que l’API est disponible.');
        this.loading.set(false);
      }
    });
  }

}
