import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../core/api-config';
import { Game } from '../models/game';

@Injectable({ providedIn: 'root' })
export class GameService {
  private readonly http = inject(HttpClient);

  getGames(): Observable<Game[]> {
    return this.http.get<Game[]>(`${API_BASE_URL}/games/`);
  }
}
