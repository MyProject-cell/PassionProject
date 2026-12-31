import { RenderMode, ServerRoute } from '@angular/ssr';

export const serverRoutes: ServerRoute[] = [
  {
    path: '',
    renderMode: RenderMode.Prerender
  },
  {
    path: 'games',
    renderMode: RenderMode.Client
  },
  {
    path: 'mangas',
    renderMode: RenderMode.Client
  },
  {
    path: 'movies',
    renderMode: RenderMode.Client
  },
  {
    path: '**',
    renderMode: RenderMode.Client
  }
];
