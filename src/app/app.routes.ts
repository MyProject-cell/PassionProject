import { Routes } from '@angular/router';
import { Home } from './pages/home/home';
import { GameC } from './pages/game/game-c';
import { MangaC } from './pages/manga/manga-c';
import { MovieC } from './pages/movie/movie-c';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'games', component: GameC },
  { path: 'mangas', component: MangaC },
  { path: 'movies', component: MovieC }
];
