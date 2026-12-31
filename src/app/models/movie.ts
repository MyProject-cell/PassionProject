import { MediaWork } from './media-work';

export interface Movie extends MediaWork {
  director: string;
  producer: string;
}
