import type { ImageMetadata } from 'astro';
import { archivoFoto } from './fotos.ts';
import { fotosDeContexto } from './presentacion-parador.ts';

type FotoGaleria = { foto: ImageMetadata; alt: string; foco: string };

const fotosPublicas = fotosDeContexto(referencia => Boolean(archivoFoto(referencia))).flatMap(({ referencia, textoAlternativo }) => {
  const foto = archivoFoto(referencia);
  return foto ? [{ foto, alt: textoAlternativo, foco: 'center' }] : [];
});
const muestra = import.meta.env.DEV ? (await import('./galeria-muestra.ts')).fotosDeMuestra : [];

export const fotosGaleria: readonly FotoGaleria[] = [
  ...fotosPublicas.slice(0, 1),
  ...muestra.slice(0, 1),
  ...fotosPublicas.slice(1, 2),
  ...muestra.slice(1, 5),
  ...fotosPublicas.slice(2),
  ...muestra.slice(5),
];
export const fotosFranja = fotosGaleria.slice(0, 7);
