import type { ImageMetadata } from 'astro';
import terraza from '../assets/medios/c16-instalacion-quincho-terraza.webp';
import mesas from '../assets/medios/c16-instalacion-quincho-mesas.webp';
import habitaciones from '../assets/medios/c16-instalacion-habitaciones.webp';
import living from '../assets/medios/c16-instalacion-living.webp';
import exterior from '../assets/medios/c17-instalacion-exterior.webp';
import parrillas from '../assets/medios/c17-instalacion-parrillas.webp';

type Instalacion = {
  id: string;
  titulo: string;
  foto: ImageMetadata;
  alt: string;
  foco: string;
  encuadre?: 'izquierda';
};

// Selección de Franco para la revisión editorial de C-16, visible en desarrollo.
export const instalacionesDelRecorrido: readonly Instalacion[] = [
  { id: 'quincho-terraza', titulo: 'Quincho', foto: terraza, alt: 'Mesas altas con banquetas en la terraza junto a los árboles', foco: '50% 56%' },
  { id: 'quincho-mesas', titulo: 'Quincho', foto: mesas, alt: 'Mesas largas de madera en el césped junto al quincho', foco: '53% 59%' },
  { id: 'habitaciones', titulo: 'Habitaciones', foto: habitaciones, alt: 'Habitación revestida en madera con camas y cuchetas', foco: '50% 55%' },
  { id: 'living', titulo: 'Living', foto: living, alt: 'Mesa con sillas junto a los ventanales del living', foco: '50% 58%' },
  { id: 'exterior', titulo: 'Exterior', foto: exterior, alt: 'Vista exterior del quincho y el césped entre los árboles', foco: '50% 55%' },
  { id: 'parrillas', titulo: 'Parrillas', foto: parrillas, alt: 'Parrilla de ladrillo y horno del quincho', foco: '50% 55%', encuadre: 'izquierda' },
];
