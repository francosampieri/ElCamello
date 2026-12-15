import type { ImageMetadata } from 'astro';
import caminata from '../assets/medios/c16-actividad-caminata.webp';
import palestra from '../assets/medios/c16-actividad-palestra.webp';
import pileta from '../assets/medios/c16-actividad-pileta.webp';
import tobogan from '../assets/medios/c17-actividad-tobogan.webp';
import voley from '../assets/medios/c16-actividad-voley.webp';
import pool from '../assets/medios/c17-actividad-pool.webp';
import metegol from '../assets/medios/c16-actividad-metegol.webp';
import pingPong from '../assets/medios/c16-actividad-ping-pong.webp';
import camaElastica from '../assets/medios/c17-actividad-cama-elastica.webp';
import futbol from '../assets/medios/c17-actividad-futbol.webp';

type Actividad = {
  id: string;
  titulo: string;
  imagen?: { foto: ImageMetadata; alt: string };
};

// Selección de Franco para la revisión editorial de C-16, visible en desarrollo.
export const actividadesDelRecorrido: readonly Actividad[] = [
  { id: 'caminata', titulo: 'Caminata', imagen: { foto: caminata, alt: 'Una persona explora un paso rocoso' } },
  { id: 'palestra', titulo: 'Palestra', imagen: { foto: palestra, alt: 'Torre naranja de escalada entre árboles y montañas' } },
  { id: 'pileta', titulo: 'Pileta', imagen: { foto: pileta, alt: 'Pileta con deck de madera frente a las montañas' } },
  { id: 'tobogan', titulo: 'Tobogán acuático', imagen: { foto: tobogan, alt: 'Un chico baja por el tobogán acuático' } },
  { id: 'cama-elastica', titulo: 'Cama elástica', imagen: { foto: camaElastica, alt: 'Una persona salta con arnés en la cama elástica entre los árboles' } },
  { id: 'voley', titulo: 'Vóley', imagen: { foto: voley, alt: 'Jugadora junto a la red en una cancha de arena' } },
  { id: 'futbol', titulo: 'Fútbol', imagen: { foto: futbol, alt: 'Un chico patea una pelota en el césped' } },
  { id: 'pool', titulo: 'Pool', imagen: { foto: pool, alt: 'Mesa de pool roja en el interior de madera' } },
  { id: 'metegol', titulo: 'Metegol', imagen: { foto: metegol, alt: 'Grupo de personas juega al metegol al aire libre' } },
  { id: 'ping-pong', titulo: 'Ping-pong', imagen: { foto: pingPong, alt: 'Una jugadora devuelve la pelota en una mesa de ping-pong' } },
];
