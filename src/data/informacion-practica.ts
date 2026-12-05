import { catalogo } from './contenido.ts';
import { paraLectura } from './editorial.ts';
import { resolverFoto } from './medios.ts';

type FuenteNosotros = Pick<typeof catalogo, 'identidad' | 'medios'>;

export function leerNosotros(
  { revision = false, fuente = catalogo, existeFoto = () => false }: {
    revision?: boolean;
    fuente?: FuenteNosotros;
    existeFoto?: (referencia: string) => boolean;
  } = {},
) {
  const { historia, retratos } = fuente.identidad.unidades;
  const fotos = retratos.estado === 'confirmado' ? [...new Set(retratos.valor)].flatMap(id => {
    const foto = resolverFoto(id, fuente.medios);
    const contexto = foto?.contexto;
    if (!foto || contexto?.estado !== 'confirmado' || !contexto.valor.trim() || !existeFoto(foto.referencia)) return [];
    return [{ id, referencia: foto.referencia, textoAlternativo: foto.textoAlternativo, contexto: contexto.valor }];
  }) : [];

  return { historia: paraLectura(historia, revision), fotos };
}

type FuenteUbicacion = Pick<typeof catalogo, 'identidad' | 'contacto'>;

function urlHttpsAbsoluta(valor: string) {
  if (!/^https:\/\/[^/]/i.test(valor) || /\s|\\/.test(valor) || !URL.canParse(valor)) return;
  const url = new URL(valor);
  if (url.hostname && !url.username && !url.password) return valor;
}

export function leerUbicacion(revision = false, fuente: FuenteUbicacion = catalogo) {
  const { direccion, indicaciones, enlaceMapa, mapaEmbebido, traslado } = fuente.contacto.unidades;
  const hrefMapa = enlaceMapa.estado === 'confirmado' ? urlHttpsAbsoluta(enlaceMapa.valor) : undefined;
  const embed = paraLectura(mapaEmbebido, false)?.valor;
  return {
    localidad: paraLectura(fuente.identidad.unidades.localidad, revision),
    direccion: paraLectura(direccion, revision),
    indicaciones: paraLectura(indicaciones, revision),
    hrefMapa,
    srcMapa: hrefMapa && hrefMapa === embed?.hrefMapa ? urlHttpsAbsoluta(embed.src) : undefined,
    traslado: paraLectura(traslado, revision),
  };
}
