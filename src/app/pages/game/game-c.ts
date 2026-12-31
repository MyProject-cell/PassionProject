import { Component, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { WorkCard } from '../../components/work-card/work-card';
import { Game } from '../../models/game';
import { GameService } from '../../services/game.service';

@Component({
  selector: 'app-game-c',
  imports: [RouterLink, WorkCard],
  templateUrl: './game-c.html',
  styleUrl: './game-c.css',
})
export class GameC {
  readonly category = 'games' as const;
  private readonly gameService = inject(GameService);
  readonly games = signal<Game[]>([]);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);

  constructor() {
    this.gameService.getGames().subscribe({
      next: (games) => {
        this.games.set(games);
        this.loading.set(false);
      },
      error: () => {
        this.error.set('Impossible de charger les jeux. Vérifiez que l’API est disponible.');
        this.loading.set(false);
      }
    });
  }

}
