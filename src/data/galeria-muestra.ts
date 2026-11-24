import hamaca from '../assets/medios/c15-galeria-hamaca.webp';
import nieve from '../assets/medios/c15-galeria-nieve.webp';
import piletaAerea from '../assets/medios/c15-galeria-pileta-aerea.webp';
import entrada from '../assets/medios/c15-galeria-entrada.webp';
import terraza from '../assets/medios/c15-galeria-terraza.webp';
import lucesNieve from '../assets/medios/c15-galeria-luces-nieve.webp';
import montana from '../assets/medios/c15-galeria-montana.webp';
import { actividadesDeMuestra, instalacionesDeMuestra } from './recorrido-parador.ts';

// Selección provisional de C-15, visible en desarrollo.
export const fotosDeMuestra = [
  { foto: hamaca, alt: 'Hamaca de tela entre los pinos', foco: '55% 53%' },
  { foto: piletaAerea, alt: 'El deck y la pileta vistos desde arriba', foco: '50% 45%' },
  actividadesDeMuestra[1],
  { foto: nieve, alt: 'El quincho y las mesas de madera cubiertos de nieve', foco: '50% 66%' },
  instalacionesDeMuestra[1],
  { foto: montana, alt: 'Ladera de la montaña entre los pinos de Cacheuta', foco: '50% 56%' },
  { foto: entrada, alt: 'Pórtico y tranquera de madera entre los pinos', foco: '50% 70%' },
  instalacionesDeMuestra[0],
  { foto: terraza, alt: 'Mesas largas de madera en la terraza', foco: '50% 64%' },
  instalacionesDeMuestra[2],
  { foto: lucesNieve, alt: 'Luces sobre un sendero nevado al pie de la palestra', foco: '50% 63%' },
];
