import portadaCumple from '../assets/medios/c15-ficha-cumple-portada.webp';
import torta from '../assets/medios/c15-ficha-cumple-torta.webp';
import reunion from '../assets/medios/c16-cumpleanos-reunion.webp';
import mesas from '../assets/medios/c16-cumpleanos-mesas.webp';
import cumplePalestra from '../assets/medios/c16-cumpleanos-palestra.webp';
import empresasPortada from '../assets/medios/c16-empresas-voley-portada.webp';
import empresasPalestra from '../assets/medios/c16-empresas-palestra.webp';
import empresasVoley from '../assets/medios/c16-empresas-voley.webp';
import empresasComida from '../assets/medios/c16-empresas-comida.webp';
import portadaPrimaria from '../assets/medios/c16-primaria-img-4719.webp';
import grupoEnCesped from '../assets/medios/c15-propuesta-primaria.webp';
import tobogan from '../assets/medios/c16-primaria-tobogan.webp';
import caminata from '../assets/medios/c16-primaria-caminata.webp';
import cueva from '../assets/medios/c16-primaria-cueva.webp';
import { propuestasDeMuestra } from './propuestas-diseno.ts';
import { actividadesDeMuestra, instalacionesDeMuestra } from './recorrido-parador.ts';
import type { ImageMetadata } from 'astro';

type FotoDeMuestra = { foto: ImageMetadata; alt: string; foco: string; focoMovil?: string };

const [equipo, cumple] = propuestasDeMuestra;
const [, palestra, , juegos] = actividadesDeMuestra;
const [quincho] = instalacionesDeMuestra;

export const fotosEnRevision: ReadonlyMap<string, ImageMetadata> = new Map([
  ['c16-empresas-voley-portada.webp', empresasPortada],
  ['c16-empresas-palestra.webp', empresasPalestra],
  ['c16-empresas-voley.webp', empresasVoley],
  ['c16-empresas-comida.webp', empresasComida],
  ['c15-ficha-cumple-torta.webp', torta],
  ['c16-cumpleanos-reunion.webp', reunion],
  ['c16-cumpleanos-mesas.webp', mesas],
  ['c16-cumpleanos-palestra.webp', cumplePalestra],
  ['c16-primaria-img-4719.webp', portadaPrimaria],
  ['c15-parador-juegos.webp', juegos.foto],
  ['c15-propuesta-primaria.webp', grupoEnCesped],
  ['c16-primaria-tobogan.webp', tobogan],
  ['c16-primaria-caminata.webp', caminata],
  ['c16-primaria-cueva.webp', cueva],
]);

// Tomas de referencia para probar la composición. Solo se leen en desarrollo.
export const portadasDeFicha: Readonly<Record<string, FotoDeMuestra | undefined>> = {
  'cumpleanos-adultos': { ...cumple, foto: portadaCumple, foco: '50% 48%', focoMovil: '49% 44%' },
};

export const fotosDeFicha: Readonly<Record<string, readonly FotoDeMuestra[] | undefined>> = {
  empresas: [equipo, palestra, quincho],
};
