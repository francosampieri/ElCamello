import { paraLectura } from './editorial.ts';
import { actividades, instalaciones } from './experiencias.ts';
import { resolverFoto } from './medios.ts';
import { identidad } from './parador.ts';

export function leerPresentacion(revision = false) {
  const { tituloPresentacion, presentacion, fortalezas } = identidad.unidades;
  const titulo = paraLectura(tituloPresentacion, revision);
  return {
    titulo,
    encabezado: titulo?.valor || 'Un lugar para compartir la montaña',
    fortalezas: paraLectura(fortalezas, revision)?.valor ?? [],
    introduccion: paraLectura(presentacion, revision),
  };
}

function proyectar(espacios: typeof instalaciones, revision: boolean) {
  return espacios.flatMap(({ id, unidades }) => {
    const titulo = paraLectura(unidades.titulo, revision);
    if (!titulo) return [];
    return [{
      id,
      titulo: titulo.valor,
      descripcion: paraLectura(unidades.descripcion, revision),
      temporada: unidades.temporada && paraLectura(unidades.temporada, revision)?.valor,
    }];
  });
}

export function leerEspacios(revision = false) {
  return {
    instalaciones: proyectar(instalaciones, revision),
    actividades: proyectar(actividades, revision),
  };
}

const vistas = [
  { id: 'predio-atardecer', rotulo: 'El predio al atardecer' },
  { id: 'pileta-deck', rotulo: 'Pileta y deck' },
  { id: 'relieve-montana', rotulo: 'El entorno de montaña' },
];

export function fotosDeContexto(existe: (referencia: string) => boolean) {
  return vistas.flatMap(vista => {
    const foto = resolverFoto(vista.id);
    return foto && existe(foto.referencia) ? [{ ...vista, ...foto }] : [];
  });
}
