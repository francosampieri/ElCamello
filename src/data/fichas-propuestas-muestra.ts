import portadaCumple from '../assets/medios/c15-ficha-cumple-portada.webp';
import torta from '../assets/medios/c15-ficha-cumple-torta.webp';
import luces from '../assets/medios/c15-ficha-cumple-luces.webp';
import { propuestasDeMuestra } from './propuestas-diseno.ts';
import { actividadesDeMuestra, instalacionesDeMuestra } from './recorrido-parador.ts';
import type { ImageMetadata } from 'astro';

type FotoDeMuestra = { foto: ImageMetadata; alt: string; foco: string; focoMovil?: string };

const [equipo, cumple, primaria] = propuestasDeMuestra;
const [pileta, palestra, , juegos] = actividadesDeMuestra;
const [quincho] = instalacionesDeMuestra;

// Tomas de referencia para probar la composición. Solo se leen en desarrollo.
export const fotosDeFicha: Readonly<Record<string, readonly FotoDeMuestra[] | undefined>> = {
  empresas: [equipo, palestra, quincho],
  'cumpleanos-adultos': [
    { ...cumple, foto: portadaCumple, foco: '50% 48%', focoMovil: '49% 44%' },
    { foto: torta, alt: 'Torta de cumpleaños en el jardín', foco: '50% 45%' },
    { foto: luces, alt: 'Guirnaldas encendidas sobre el jardín al anochecer', foco: '50% 57%' },
  ],
  'cumpleanos-infantiles': [quincho, juegos, pileta],
  'primaria-padres': [primaria, juegos, pileta],
};
