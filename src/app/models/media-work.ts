export interface GalleryImage {
  id: number;
  image: string;
  alt_text: string;
}

export interface MediaWork {
  id: number;
  title: string;
  description: string;
  avis: string;
  release_date: string;
  genre: string;
  rateStars: number | string;
  Images: string | null;
  gif: string | null;
  gallery_images: GalleryImage[];
  developer?: string;
  publisher?: string;
  platform?: string;
  director?: string;
  producer?: string;
  author?: string;
  links?: string[];
}

export type WorkCategory = 'games' | 'movies' | 'mangas';
