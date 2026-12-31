import { MediaWork } from './media-work';

export interface Game extends MediaWork {
  developer: string;
  publisher: string;
  platform: string;
}
