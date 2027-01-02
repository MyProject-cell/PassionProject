import { Component, input, output } from '@angular/core';
import { mediaUrl } from '../../core/media-url';
import { MediaWork } from '../../models/media-work';

@Component({
  selector: 'app-work-picker',
  templateUrl: './work-picker.html',
  styleUrl: './work-picker.css',
})
export class WorkPicker {
  readonly works = input.required<MediaWork[]>();
  readonly selectedId = input.required<number>();
  readonly picked = output<number>();

  thumbnail(work: MediaWork): string | null {
    return mediaUrl(work.gallery_images?.[0]?.image ?? work.Images ?? work.gif);
  }
}
