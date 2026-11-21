import archivos from 'virtual:fotos-de-propuestas';

export function archivoFoto(referencia: string) {
  if (Object.hasOwn(archivos, referencia)) return archivos[referencia];
}
