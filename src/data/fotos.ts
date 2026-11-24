import type { ImageMetadata } from 'astro';
import pileta from '../assets/medios/pileta-deck.webp';
import predio from '../assets/medios/predio-atardecer.webp';
import montana from '../assets/medios/relieve-montana.webp';

// Solo se importan derivados preparados para incluir en el sitio.
const fotos: Readonly<Record<string, ImageMetadata | undefined>> = {
  'pileta-deck.webp': pileta,
  'predio-atardecer.webp': predio,
  'relieve-montana.webp': montana,
};

export function archivoFoto(referencia: string) {
  return Object.hasOwn(fotos, referencia) ? fotos[referencia] : undefined;
}
