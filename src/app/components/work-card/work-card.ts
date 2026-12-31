import { Component, HostListener, computed, input, signal } from '@angular/core';
import { mediaUrl } from '../../core/media-url';
import { GalleryImage, MediaWork, WorkCategory } from '../../models/media-work';

interface WorkDetail {
  label: string;
  value: string;
}

@Component({
  selector: 'app-work-card',
  templateUrl: './work-card.html',
  styleUrl: './work-card.css',
})
export class WorkCard {
  readonly work = input.required<MediaWork>();
  readonly category = input.required<WorkCategory>();
  readonly selectedImage = signal<GalleryImage | null>(null);
  readonly synopsis = computed(() => {
    const text = (this.work().description ?? '').trim();
    let blocks = text.split(/\r?\n+/).map(b => b.trim()).filter(Boolean);
    let lead = blocks.shift() ?? '';

    // Texte d'un seul bloc : on le découpe par phrases
    if (blocks.length === 0) {
      const sentences = text.split(/(?<=[.!?…])\s+(?=[A-ZÀ-Ü«])/);
      lead = sentences.shift() ?? '';
      blocks = [];
      for (let i = 0; i < sentences.length; i += 3) {
        blocks.push(sentences.slice(i, i + 3).join(' '));
      }
    }

    return { lead, paragraphs: blocks };
  });

  readonly galleryImages = computed(() => this.work().gallery_images ?? []);
  readonly details = computed<WorkDetail[]>(() => {
    const work = this.work();
    const values: Array<[string, string | number | undefined]> = [
      ['Genre', work.genre],
      ['Sortie', work.release_date],
      ['Note', work.rateStars === undefined ? undefined : `${work.rateStars} / 5`],
      ['Développeur', work.developer],
      ['Éditeur', work.publisher],
      ['Plateformes', work.platform],
      ['Réalisation', work.director],
      ['Production', work.producer],
      ['Auteur', work.author],
    ];

    return values
      .filter(([, value]) => value !== undefined && value !== '')
      .map(([label, value]) => ({ label, value: String(value) }));
  });

  imageUrl(path: string | null): string | null {
    return mediaUrl(path);
  }

  categoryLabel(): string {
    switch (this.category()) {
      case 'games':
        return 'Jeux vidéo';
      case 'movies':
        return 'Films';
      case 'mangas':
        return 'Mangas';
    }
  }

  openImage(image: GalleryImage): void {
    this.selectedImage.set(image);
  }

  closeImage(): void {
    this.selectedImage.set(null);
  }

  @HostListener('document:keydown.escape')
  onEscape(): void {
    this.closeImage();
  }
}
