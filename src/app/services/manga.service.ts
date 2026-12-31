import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_BASE_URL } from '../core/api-config';
import { Manga } from '../models/manga';

@Injectable({ providedIn: 'root' })
export class MangaService {
  private readonly http = inject(HttpClient);

  getMangas(): Observable<Manga[]> {
    return this.http.get<Manga[]>(`${API_BASE_URL}/mangas/`);
  }
}
