import pileta from '../assets/medios/pileta-deck.webp';
import palestra from '../assets/medios/c15-parador-palestra.webp';
import voley from '../assets/medios/c15-parador-voley.webp';
import juegos from '../assets/medios/c15-parador-juegos.webp';
import quincho from '../assets/medios/c15-parador-quincho.webp';
import living from '../assets/medios/c15-parador-living.webp';
import dormitorio from '../assets/medios/c15-parador-dormitorio.webp';

// Selección de diseño C-15. Los rótulos, medios y encuadres se revisarán antes de publicar.
export const actividadesDeMuestra = [
  { titulo: 'Pileta', foto: pileta, alt: 'Pileta al aire libre junto al deck y las montañas', foco: '48% 64%' },
  { titulo: 'Palestra', foto: palestra, alt: 'Una persona escala la palestra naranja del parador', foco: '54% 42%' },
  { titulo: 'Vóley', foto: voley, alt: 'Un grupo juega al vóley al aire libre', foco: '56% 50%' },
  { titulo: 'Juegos', foto: juegos, alt: 'Un grupo juega al metegol al aire libre', foco: 'center 53%' },
];

export const instalacionesDeMuestra = [
  { titulo: 'Quinchos', foto: quincho, alt: 'Quincho junto al césped y las montañas', foco: 'center 65%' },
  { titulo: 'Living', foto: living, alt: 'Interior de madera con una mesa y sillas', foco: 'center 66%' },
  { titulo: 'Habitaciones', foto: dormitorio, alt: 'Habitación de madera con cuchetas', foco: 'center 55%' },
];
