import { propuestas } from './propuestas.ts';
import type { Propuesta } from './propuestas.ts';
import { inventarioEditorial, paraLectura, revisarReferencias } from './editorial.ts';
import type { CatalogoReferenciable, Unidad } from './editorial.ts';
import { contacto, consultaGeneral, identidad } from './parador.ts';
import { instalaciones, actividades } from './experiencias.ts';
import { faqs } from './preguntas.ts';
import { medios, resolverFoto } from './medios.ts';

export const catalogo = {
  identidad,
  contacto,
  consultaGeneral,
  propuestas,
  instalaciones,
  actividades,
  faqs,
  medios,
};

export function buscarPropuesta(id: string, fuente: readonly Propuesta[] = catalogo.propuestas) {
  return fuente.find((propuesta) => propuesta.id === id);
}

export const rutaRevisionPropuestas = '/revision-propuestas/';

export function rutasDeRevision(fuente = propuestas) {
  return fuente.map(({ id }) => ({ id, href: rutaRevisionPropuestas + id + '/' }));
}

type ProblemaRuta = { tipo: 'slug-invalido' | 'slug-duplicado'; slug: string; ids: string[] };
const formatoSlug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export function resolverRutasPublicas(fuente = propuestas) {
  const porSlug = new Map<string, Propuesta[]>();
  const problemas: ProblemaRuta[] = [];
  const destinos: { id: string; slug: string; href: string }[] = [];

  for (const propuesta of fuente) {
    const { slug } = propuesta.unidades;
    if (slug.estado !== 'confirmado') continue;
    const valor = slug.valor;
    if (valor.trim() !== valor || !formatoSlug.test(valor)) {
      problemas.push({ tipo: 'slug-invalido', slug: valor, ids: [propuesta.id] });
      continue;
    }
    const registros = porSlug.get(valor) ?? [];
    registros.push(propuesta);
    porSlug.set(valor, registros);
  }

  for (const [slug, registros] of porSlug) {
    if (registros.length > 1) {
      problemas.push({ tipo: 'slug-duplicado', slug, ids: registros.map(propuesta => propuesta.id) });
      continue;
    }
    const [propuesta] = registros;
    const { titulo } = propuesta.unidades;
    if (titulo.estado === 'confirmado' && titulo.valor.trim()) {
      destinos.push({ id: propuesta.id, slug, href: '/propuestas/' + slug + '/' });
    }
  }
  return { destinos, problemas };
}

type OpcionesDeLectura = {
  revision?: boolean;
  fuente?: Pick<typeof catalogo, 'propuestas' | 'faqs' | 'medios'>;
  existeFoto?: (referencia: string) => boolean;
};

function leerFotos(mediosDePropuesta: Unidad<string[]>, fuente: typeof medios,
  revision: boolean, existeFoto: (referencia: string) => boolean) {
  const seleccion = paraLectura(mediosDePropuesta, revision);
  return [...new Set(seleccion?.valor)].flatMap(idMedio => {
    const foto = resolverFoto(idMedio, fuente);
    const contexto = paraLectura(foto?.contexto, revision);
    if (!foto || !contexto?.valor.trim() || !existeFoto(foto.referencia)) return [];
    return [{
      id: idMedio,
      referencia: foto.referencia,
      textoAlternativo: foto.textoAlternativo,
      provisional: seleccion?.estado === 'provisional' || contexto.estado === 'provisional',
    }];
  });
}

export function leerPropuesta(
  id: string,
  { revision = false, fuente = catalogo, existeFoto = () => false }: OpcionesDeLectura = {},
) {
  const propuesta = buscarPropuesta(id, fuente.propuestas);
  if (!propuesta) return;

  const { titulo, publico, resumen, descripcion, incluidos, opcionales, duracion, capacidad, precio, medios } = propuesta.unidades;
  const preguntas = fuente.faqs.filter(pregunta => pregunta.referencias?.propuestas?.includes(id));

  return {
    id,
    titulo: paraLectura(titulo, revision),
    publico: paraLectura(publico, revision),
    resumen: paraLectura(resumen, revision),
    descripcion: paraLectura(descripcion, revision),
    incluidos: paraLectura(incluidos, revision),
    opcionales: paraLectura(opcionales, revision),
    duracion: paraLectura(duracion, revision),
    capacidad: paraLectura(capacidad, revision),
    precio: revision ? paraLectura(precio, true) : undefined,
    faqs: preguntas.flatMap(({ unidades }) => paraLectura(unidades.contenido, revision) ?? []),
    fotos: leerFotos(medios, fuente.medios, revision, existeFoto),
    revisiones: revision ? inventarioEditorial({ propuestas: [propuesta], faqs: preguntas }) : [],
  };
}

export function listarPendientes() {
  return inventarioEditorial({
    identidad: [catalogo.identidad],
    contacto: [catalogo.contacto],
    consultaGeneral: [catalogo.consultaGeneral],
    propuestas: catalogo.propuestas,
    instalaciones: catalogo.instalaciones,
    actividades: catalogo.actividades,
    faqs: catalogo.faqs,
    medios: catalogo.medios,
  });
}

export function validarCatalogo(fuente: CatalogoReferenciable & Partial<Pick<typeof catalogo, 'identidad'>> = catalogo) {
  const problemas = revisarReferencias(fuente);
  const retratos = fuente.identidad?.unidades.retratos;
  if (retratos && 'valor' in retratos) {
    const idsMedios = new Set(fuente.medios.map(medio => medio.id));
    for (const id of new Set(retratos.valor)) {
      if (!idsMedios.has(id)) {
        problemas.push({
          tipo: 'referencia-inexistente',
          ubicacion: `identidad.${fuente.identidad?.id}.retratos`,
          destino: `medios.${id}`,
        });
      }
    }
  }
  return problemas;
}
