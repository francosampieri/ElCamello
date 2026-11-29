import assert from 'node:assert/strict';
import { test } from 'node:test';
import { confirmado, pendiente, provisional } from '../src/data/editorial.ts';
import { resolverWhatsApp } from '../src/data/whatsapp.ts';
import * as contenido from '../src/data/contenido.ts';

test('lee el título, los servicios, las condiciones y la FAQ propios de una propuesta', () => {
  const ficha = contenido.leerPropuesta('empresas', { revision: true, existeFoto: () => true });

  assert.equal(ficha?.titulo.valor, 'Team Building en la montaña');
  assert.deepEqual(ficha.incluidos.valor, [
    'Uso exclusivo de todo el predio',
    'Organización de torneos de fútbol y vóley',
    'Cierre con entrega de premios',
  ]);
  assert.deepEqual(ficha.opcionales.valor, ['Traslado', 'Gastronomía', 'DJ']);
  assert.equal(ficha.duracion.valor, 'De 10:00 a 20:00 horas');
  assert.equal(ficha.capacidad.valor, 'De 10 a 35 personas');
  assert.equal(ficha.portada?.referencia, 'c16-empresas-voley-portada.webp');
  assert.deepEqual(ficha.fotos.map(foto => foto.referencia), [
    'c16-empresas-palestra.webp', 'c16-empresas-voley.webp', 'c16-empresas-comida.webp',
  ]);
  assert.deepEqual(ficha.faqs.map(faq => faq.valor), [{
    pregunta: '¿Podemos organizar nuestras propias actividades?',
    respuesta: 'Sí. Pueden armar su propia jornada, combinar sus actividades con los torneos que organizamos o simplemente disfrutar del predio en exclusiva. Ustedes eligen cómo quieren pasar el día.',
  }, {
    pregunta: '¿Podemos conocer el parador antes de reservar?',
    respuesta: 'Sí. Podemos coordinar una visita para que recorran el predio y para planear en conjunto la jornada y las actividades que mejor se adapten a su equipo.',
  }]);
});

test('las tres propuestas conservan identidad y solo reciben sus propios servicios y FAQs', () => {
  const ids = ['empresas', 'cumpleanos-adultos', 'primaria-padres'];
  const opciones = { revision: true };
  const [empresas, adultos, primaria] = ids.map(id => contenido.leerPropuesta(id, opciones));

  assert.equal(new Set([empresas, adultos, primaria].map(ficha => ficha.titulo.valor)).size, 3);
  assert.deepEqual(adultos.incluidos.valor, ['Uso exclusivo de todo el predio', 'Cocina equipada y vajilla']);
  assert.deepEqual(adultos.opcionales.valor, [
    'Traslados', 'Torta de cumpleaños', 'Gastronomía', 'DJ', 'Iluminación', 'Barra de bebidas', 'Show',
    'Juegos de living', 'Cotillón', 'Decoración', 'Peloteros', 'Animación',
  ]);
  assert.deepEqual(primaria.incluidos.valor, [
    'Recreación con coordinadores', 'Uso exclusivo de todo el predio', 'Cocina equipada y vajilla',
  ]);
  assert.deepEqual(primaria.opcionales.valor, ['Traslados', 'Gastronomía']);
  assert.equal(primaria.duracion.valor, 'De 10 a 19 h');
  assert.equal(primaria.capacidad.valor, 'Consultar');
  assert.deepEqual([adultos, primaria].map(ficha => ficha.faqs.map(({ valor }) => valor.pregunta)), [
    ['¿Podemos llevar nuestra propia comida?'],
    ['Faltante'],
  ]);
  assert.equal(primaria.faqs[0].valor.respuesta, 'Faltante');
  assert.deepEqual(contenido.leerPropuesta('primaria-padres').faqs, []);
  assert.equal(adultos.faqs[0].valor.respuesta, 'Sí. Pueden traer su comida y usar la cocina equipada y las parrillas del parador. Si prefieren que nos encarguemos nosotros, ofrecemos gastronomía a medida para tu cumpleaños.');
  assert.equal(contenido.leerPropuesta('desconocida', opciones), undefined);
});

test('una edición del título se lee desde la misma fuente por ID', () => {
  const titulo = confirmado('Nombre acordado en el fixture', 'Fixture');
  const fuente = {
    ...contenido.catalogo,
    propuestas: contenido.catalogo.propuestas.map(propuesta =>
      propuesta.id === 'empresas' ? { ...propuesta, unidades: { ...propuesta.unidades, titulo } } : propuesta
    ),
  };
  assert.equal(contenido.leerPropuesta('empresas', { fuente, revision: true }).titulo, titulo);
  assert.equal(contenido.leerPropuesta('empresas', { fuente }).titulo, titulo);
});

test('el desarrollo usa borradores del catálogo y la lectura pública los omite', () => {
  const interna = contenido.leerPropuesta('empresas', { revision: true });
  assert.equal(interna.titulo.estado, 'provisional');
  assert.equal(interna.duracion.estado, 'provisional');
  assert.equal(interna.faqs[0].estado, 'provisional');

  const publica = contenido.leerPropuesta('empresas', { existeFoto: () => true });
  assert.equal(publica.titulo, undefined);
  assert.equal(publica.duracion, undefined);
  assert.deepEqual(publica.faqs, []);
  assert.equal(publica.portada, undefined);
  assert.deepEqual(publica.fotos, []);
  assert.equal(publica.incluidos, undefined);
  assert.equal(publica.opcionales.estado, 'confirmado');
});

function fuenteCon(unidades, medios = contenido.catalogo.medios) {
  return {
    ...contenido.catalogo,
    medios,
    propuestas: contenido.catalogo.propuestas.map(propuesta =>
      propuesta.id === 'empresas' ? { ...propuesta, unidades: { ...propuesta.unidades, ...unidades } } : propuesta
    ),
  };
}

test('una foto exige un derivado y una asociación editorial válida para el entorno', () => {
  const existeFoto = nombre => nombre === 'foto-confirmada.webp';
  const publicada = {
    id: 'seleccionada',
    recurso: { tipo: 'imagen', referencia: 'foto-confirmada.webp' },
    unidades: { textoAlternativo: confirmado('Sector del predio de prueba', 'Fixture'), contexto: confirmado('Vista del predio', 'Fixture') },
  };
  const sinArchivo = { ...publicada, id: 'sin-archivo', recurso: { ...publicada.recurso, referencia: 'sin-archivo.webp' } };
  const sinContexto = { ...publicada, id: 'sin-contexto', unidades: { ...publicada.unidades, contexto: pendiente('Identificar') } };
  const sinAlt = { ...publicada, id: 'sin-alt', unidades: { ...publicada.unidades, textoAlternativo: confirmado(' ', 'Fixture') } };
  const ids = ['seleccionada', 'sin-archivo', 'sin-contexto', 'sin-alt', 'desconocido'];
  const catalogoMedios = [publicada, sinArchivo, sinContexto, sinAlt];

  const sinAsociacion = fuenteCon({ medios: pendiente('Seleccionar') }, catalogoMedios);
  assert.deepEqual(contenido.leerPropuesta('empresas', { fuente: sinAsociacion, existeFoto }).fotos, []);
  const enRevision = fuenteCon({ medios: provisional(ids, 'Elegir selección') }, catalogoMedios);
  assert.deepEqual(contenido.leerPropuesta('empresas', { fuente: enRevision, existeFoto }).fotos, []);
  const fotosRevision = contenido.leerPropuesta('empresas', { fuente: enRevision, existeFoto, revision: true }).fotos;
  assert.deepEqual(fotosRevision.map(foto => foto.id), ['seleccionada']);

  const fuente = fuenteCon({ medios: confirmado(ids, 'Fixture') }, catalogoMedios);
  const ficha = contenido.leerPropuesta('empresas', { fuente, existeFoto });
  assert.deepEqual(ficha.fotos.map(foto => [foto.id, foto.textoAlternativo]), [
    ['seleccionada', 'Sector del predio de prueba'],
  ]);
  assert.deepEqual(contenido.leerPropuesta('empresas', { fuente, existeFoto: () => false }).fotos, []);
  assert.deepEqual(contenido.leerPropuesta('primaria-padres', { fuente, existeFoto, revision: true }).fotos, []);
});

test('genera la URL pública de un slug confirmado, con título confirmado y el mismo ID', () => {
  const { propuestas } = fuenteCon({ titulo: confirmado('Encuentro confirmado', 'Fixture'), slug: confirmado('jornada-equipo', 'Fixture') });
  assert.deepEqual(contenido.resolverRutasPublicas(propuestas).destinos, [
    { id: 'empresas', slug: 'jornada-equipo', href: '/propuestas/jornada-equipo/' },
  ]);
});

test('las fichas de desarrollo mantienen rutas por ID o la ruta raíz elegida y requieren un título utilizable', () => {
  assert.deepEqual(contenido.rutasDeDesarrollo().map(ruta => ruta.href), [
    '/propuestas/empresas/',
    '/cumpleanos',
    '/propuestas/primaria-padres/',
  ]);
  const sinTitulo = fuenteCon({ titulo: pendiente('Redactar') }).propuestas;
  assert.ok(contenido.rutasDeDesarrollo(sinTitulo).every(ruta => ruta.id !== 'empresas'));
});

test('omite slugs pendientes, títulos sin confirmar y slugs confirmados de formato inválido', () => {
  const titulo = confirmado('Encuentro', 'Fixture');
  const slug = confirmado('jornada-equipo', 'Fixture');
  assert.deepEqual(contenido.resolverRutasPublicas(), { destinos: [], problemas: [] });
  assert.deepEqual(contenido.resolverRutasPublicas(fuenteCon({ slug }).propuestas), { destinos: [], problemas: [] });
  assert.deepEqual(contenido.resolverRutasPublicas(fuenteCon({ titulo, slug: pendiente('Definir') }).propuestas), { destinos: [], problemas: [] });
  assert.deepEqual(contenido.resolverRutasPublicas(fuenteCon({ titulo: confirmado(' ', 'Fixture'), slug }).propuestas), { destinos: [], problemas: [] });

  for (const valor of ['', '../jornada', 'tarde--equipo', 'Tarde', 'a/b', 'a%2Fb', 'jornada\n']) {
    const fuente = fuenteCon({ titulo, slug: confirmado(valor, 'Fixture') });
    assert.deepEqual(contenido.resolverRutasPublicas(fuente.propuestas), {
      destinos: [],
      problemas: [{ tipo: 'slug-invalido', slug: valor, ids: ['empresas'] }],
    });
  }
});

test('una colisión confirmada omite ambas rutas incluso si una no tiene título confirmado', () => {
  const slug = confirmado('encuentro', 'Fixture');
  const { propuestas } = fuenteCon({ slug, titulo: confirmado('Empresas', 'Fixture') });
  const fuente = propuestas.map(propuesta => propuesta.id === 'primaria-padres'
    ? { ...propuesta, unidades: { ...propuesta.unidades, slug } }
    : propuesta);
  assert.deepEqual(contenido.resolverRutasPublicas(fuente), {
    destinos: [],
    problemas: [{ tipo: 'slug-duplicado', slug: 'encuentro', ids: ['empresas', 'primaria-padres'] }],
  });
});

test('al corregir un slug público desaparece la URL anterior y la revisión conserva su ID', () => {
  const titulo = confirmado('Empresas', 'Fixture');
  const anterior = fuenteCon({ titulo, slug: confirmado('jornada', 'Fixture') }).propuestas;
  const corregida = fuenteCon({ titulo, slug: confirmado('jornada-2', 'Fixture') }).propuestas;
  assert.deepEqual(contenido.resolverRutasPublicas(anterior).destinos.map(ruta => ruta.href), ['/propuestas/jornada/']);
  assert.deepEqual(contenido.resolverRutasPublicas(corregida).destinos.map(ruta => ruta.href), ['/propuestas/jornada-2/']);
  assert.deepEqual(contenido.rutasDeDesarrollo(corregida), contenido.rutasDeDesarrollo(anterior));
});

test('una propuesta sin texto aprobado no hereda el mensaje general ni otro ámbito', () => {
  const fuente = {
    numero: confirmado('541100000000', 'Fixture'),
    general: confirmado('General de prueba', 'Fixture'),
    personalizado: confirmado('Personalizado de prueba', 'Fixture'),
    propuestas: fuenteCon({ mensajeWhatsApp: provisional('Mensaje de empresas de prueba', 'Revisar') }).propuestas,
  };
  const empresas = resolverWhatsApp({ tipo: 'propuesta', id: 'empresas' }, fuente);
  assert.deepEqual(empresas, { estado: 'no-disponible', motivo: 'mensaje-pendiente' });
  assert.equal(resolverWhatsApp({ tipo: 'personalizado' }, fuente).estado, 'disponible');
  assert.deepEqual(resolverWhatsApp({ tipo: 'propuesta', id: 'desconocida' }, fuente), {
    estado: 'no-disponible', motivo: 'propuesta-desconocida',
  });
});
