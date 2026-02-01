
export type TransitionType = 'fade' | 'slide' | 'zoom' | 'flip';

export interface AppSettings {
  slideshowSpeed: number;
  transitionType: TransitionType;
  autoPlay: boolean;
}

export interface SlideImage {
  id: string;
  url: string;
  source: 'local' | 'drive' | 'usb';
  title?: string;
}

export interface Course {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  instructor: string;
  schedule: string;
  imageUrl: string;
  slides?: SlideImage[];
}

export type Screen = 'home' | 'gallery' | 'slideshow' | 'editor' | 'settings' | 'sources';
