import type { ImageMetadata } from 'astro';
import { archivoFoto } from './fotos.ts';
import { fotosDeContexto } from './presentacion-parador.ts';

type FotoGaleria = { foto: ImageMetadata; alt: string; foco: string };

const fotosPublicas = fotosDeContexto(referencia => Boolean(archivoFoto(referencia))).flatMap(({ referencia, textoAlternativo }) => {
  const foto = archivoFoto(referencia);
  return foto ? [{ foto, alt: textoAlternativo, foco: 'center' }] : [];
});
export const fotosGaleria: readonly FotoGaleria[] = import.meta.env.DEV
  ? (await import('./galeria-muestra.ts')).fotosEnRevision
  : fotosPublicas;
export const fotosFranja = fotosGaleria.slice(0, 7);
