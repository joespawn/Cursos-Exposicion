
import { Course, AppSettings, SlideImage } from './types';

/**
 * Utilidad optimizada para convertir enlaces de Google Drive en imágenes directas.
 * Utiliza el endpoint lh3.googleusercontent.com que es más rápido y estable.
 */
export const getDirectLink = (url: string): string => {
  if (!url) return '';
  if (url.includes('drive.google.com')) {
    const match = url.match(/\/d\/(.+?)\/(view|edit|share)/) || 
                  url.match(/id=(.+?)(&|$)/) ||
                  url.match(/\/file\/d\/(.+?)(\/|$)/);
    const id = match ? match[1] : null;
    // Formato ultra-estable para previsualizaciones de Drive
    return id ? `https://lh3.googleusercontent.com/d/${id}` : url;
  }
  return url;
};

export const INITIAL_COURSES: Course[] = [
  {
    id: '1',
    title: 'Ven, sígueme — Para el hogar y la Iglesia: Antiguo Testamento 2026',
    subtitle: 'Clase de Escuela Dominical de Adultos',
    description: 'Profundice su conversión y llegue a ser más como Jesucristo a través del estudio inspirado del Antiguo Testamento. Un viaje visual y espiritual diseñado para la edificación familiar.',
    instructor: 'Hno. José Eduardo Reyna Moreno',
    schedule: 'Domingos Clase de Escuela Dominical',
    imageUrl: 'https://images.unsplash.com/photo-1504052434569-70ad5836ab65?auto=format&fit=crop&q=80&w=1920',
    slides: [
      { id: 's1', url: 'https://drive.google.com/file/d/1BwsG5F0JqhSIBStCnQZzlRQmQjOanWoc/view?usp=drive_link', source: 'drive', title: 'Genealogía de Gloria 1' },
      { id: 's2', url: 'https://drive.google.com/file/d/1AcUOxu_1--_n-6QFbeb0TJTt0DCMtpho/view?usp=drive_link', source: 'drive', title: 'Genealogía de Gloria 2' },
      { id: 's3', url: 'https://drive.google.com/file/d/17-4jNsUf2vACa0i1wRf7BsqrLmnY1_aU/view?usp=drive_link', source: 'drive', title: 'Genealogía de Gloria 3' },
      { id: 's4', url: 'https://drive.google.com/file/d/1Se86Ikb6DTkXmPOcCTW0SP7oGzs2LmwU/view?usp=drive_link', source: 'drive', title: 'Genealogía de Gloria 4' },
      { id: 's5', url: 'https://drive.google.com/file/d/1Hcejj3ZG5duwnp85OG_yULF-vi59ivOt/view?usp=drive_link', source: 'drive', title: 'Genealogía de Gloria 5' },
      { id: 's6', url: 'https://drive.google.com/file/d/1NF5DZWcL5N5PSin4qEML0sPmppNsVWyy/view?usp=drive_link', source: 'drive', title: 'Genealogía de Gloria 6' },
      { id: 's7', url: 'https://drive.google.com/file/d/1FVmzP3oJOhRIvN8hFXXknl4d_8zoexD4/view?usp=drive_link', source: 'drive', title: 'Genealogía de Gloria 7' },
      { id: 's8', url: 'https://drive.google.com/file/d/15iF0iCpPiDxk86L-8IQD5IClpe0XRHnA/view?usp=drive_link', source: 'drive', title: 'Genealogía de Gloria 8' },
      { id: 's9', url: 'https://drive.google.com/file/d/1gBQJQ7j11whnUSzdLCqY8fgCCpJEjRs_/view?usp=drive_link', source: 'drive', title: 'Genealogía de Gloria 9' },
      { id: 's10', url: 'https://drive.google.com/file/d/1ql-desh01e6U8Z0jl7TTXO7V12OAEwsn/view?usp=drive_link', source: 'drive', title: 'Genealogía de Gloria 10' },
      { id: 's11', url: 'https://drive.google.com/file/d/1XSyGaIgyfHdujlLrYZGSvGfFU2blOQtl/view?usp=drive_link', source: 'drive', title: 'Genealogía de Gloria 11' },
      { id: 's12', url: 'https://drive.google.com/file/d/1uP7_FbLYD11PojcLjmUUXfTGa3aryIPj/view?usp=drive_link', source: 'drive', title: 'Genealogía de Gloria 12' },
      { id: 's13', url: 'https://drive.google.com/file/d/1LiK4A-0oGGnOEf_j28R7P59gULZ1OYkI/view?usp=drive_link', source: 'drive', title: 'Genealogía de Gloria 13' },
      { id: 's14', url: 'https://drive.google.com/file/d/1hqgm4Xnzlfwq8up0ZZREm3yXWM2Fz87k/view?usp=drive_link', source: 'drive', title: 'Genealogía de Gloria 14' },
      { id: 's15', url: 'https://drive.google.com/file/d/15bI764h4Cl4Pw2U5TUXwSNZCHl1lhK2Z/view?usp=drive_link', source: 'drive', title: 'Genealogía de Gloria 15' }
    ]
  },
  {
    id: '2',
    title: 'Matrimonio y Relaciones Familiares',
    subtitle: 'Fortalecimiento del Matrimonio',
    description: 'Estrategias y principios espirituales para fortalecer los lazos familiares y encontrar gozo eterno en las relaciones del hogar.',
    instructor: 'Hno. José Eduardo Reyna Moreno',
    schedule: 'Miércoles 7:00 P.M.',
    imageUrl: 'https://images.unsplash.com/photo-1511895426328-dc8714191300?auto=format&fit=crop&q=80&w=1920',
    slides: []
  },
  {
    id: '3',
    title: 'Grafoscopía del Futuro',
    subtitle: 'Tecnología y Análisis Forense',
    description: 'Innovación aplicada al análisis de firmas digitales y biométricos. Un curso técnico-forense con visión de vanguardia.',
    instructor: 'Hno. José Eduardo Reyna Moreno',
    schedule: 'Sábados 10:00 A.M.',
    imageUrl: 'https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1920',
    slides: []
  }
];

export const DEFAULT_SETTINGS: AppSettings = {
  slideshowSpeed: 5000,
  transitionType: 'slide',
  autoPlay: true
};
