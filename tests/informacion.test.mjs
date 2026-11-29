import assert from 'node:assert/strict';
import { test } from 'node:test';
import { catalogo, leerPropuesta, listarPendientes, validarCatalogo } from '../src/data/contenido.ts';
import { confirmado, pendiente, provisional } from '../src/data/editorial.ts';
import { leerNosotros, leerUbicacion } from '../src/data/informacion-practica.ts';
import { agruparPreguntasGenerales, leerPreguntasGenerales } from '../src/data/preguntas.ts';

test('Nosotros lee el borrador de la familia en revisión y registra el faltante de C-04', () => {
  const vista = leerNosotros({ revision: true, existeFoto: () => true });
  assert.equal(vista.historia.estado, 'provisional');
  assert.match(vista.historia.valor, /complejo recreativo y turístico ubicado en Cacheuta, Mendoza/);
  assert.match(vista.historia.valor, /familia con más de 15 años de trayectoria/);
  assert.deepEqual(vista.fotos, []);
  assert.equal(leerNosotros().historia, undefined);
  const faltante = listarPendientes().find(item => item.ubicacion === 'identidad.el-camello.retratos');
  assert.equal(faltante.estado, 'pendiente');
  assert.match(faltante.fuente, /faltantes-c04/);
});

test('un retrato sin selección, contexto aprobado o derivado no interrumpe la lectura del relato', () => {
  const historia = confirmado('Relato familiar de prueba', 'Fixture');
  const id = catalogo.medios[0].id;
  const opciones = {
    revision: true,
    existeFoto: () => true,
    fuente: {
      identidad: { ...catalogo.identidad, unidades: { ...catalogo.identidad.unidades, historia, retratos: provisional([id], 'Fixture') } },
      medios: catalogo.medios,
    },
  };
  assert.deepEqual(leerNosotros(opciones), { historia, fotos: [] });
  opciones.fuente.identidad.unidades.retratos = confirmado([id], 'Fixture');
  assert.deepEqual(leerNosotros(opciones), { historia, fotos: [] });
  opciones.fuente.medios = catalogo.medios.map(medio => ({
    ...medio, unidades: { ...medio.unidades, contexto: confirmado('Contexto de prueba', 'Fixture') },
  }));
  assert.deepEqual(leerNosotros({ ...opciones, existeFoto: () => false }), { historia, fotos: [] });
  assert.equal(leerNosotros(opciones).fotos[0].id, id);
});

test('la validación detecta las referencias rotas en la selección de retratos', () => {
  const unidad = confirmado([catalogo.medios[0].id, 'retrato-inexistente'], 'Fixture');
  const identidad = {
    ...catalogo.identidad, unidades: { ...catalogo.identidad.unidades, retratos: unidad },
  };
  assert.deepEqual(validarCatalogo({ ...catalogo, identidad }), [{
    tipo: 'referencia-inexistente',
    ubicacion: 'identidad.el-camello.retratos',
    destino: 'medios.retrato-inexistente',
  }]);
  assert.deepEqual(validarCatalogo(), []);
});

function ubicacionCon(unidades = {}, revision = false) {
  return leerUbicacion(revision, {
    ...catalogo,
    contacto: { ...catalogo.contacto, unidades: { ...catalogo.contacto.unidades, ...unidades } },
  });
}

test('la ubicación real muestra el enlace confirmado mientras dirección e indicaciones siguen pendientes', () => {
  const vista = leerUbicacion();
  assert.equal(vista.localidad.valor, 'Cacheuta, Mendoza');
  assert.equal(vista.direccion, undefined);
  assert.equal(vista.indicaciones, undefined);
  assert.equal(vista.hrefMapa, 'https://maps.app.goo.gl/UcHsSwvudnN9VFFT9');
  assert.match(catalogo.contacto.unidades.enlaceMapa.fuente, /Franco/);
  const inventario = listarPendientes().map(item => item.ubicacion);
  assert.ok(inventario.includes('contacto.canales.direccion'));
  assert.ok(inventario.includes('contacto.canales.indicaciones'));
  assert.ok(!inventario.includes('contacto.canales.enlaceMapa'));
});

test('dirección e indicaciones se leen de forma independiente aunque falte el enlace', () => {
  const enlaceMapa = pendiente('Falta el mapa');
  const vacia = ubicacionCon({ enlaceMapa }, true);
  assert.equal(vacia.localidad.valor, 'Cacheuta, Mendoza');
  assert.equal(vacia.direccion, undefined);
  assert.equal(vacia.indicaciones, undefined);
  assert.equal(vacia.hrefMapa, undefined);

  const direccion = confirmado('Dirección de prueba', 'Fixture');
  const indicaciones = provisional('Indicaciones de prueba', 'Revisar');
  assert.equal(ubicacionCon({ direccion, indicaciones, enlaceMapa }).direccion, direccion);
  assert.equal(ubicacionCon({ direccion, indicaciones, enlaceMapa }).indicaciones, undefined);
  assert.equal(ubicacionCon({ direccion, indicaciones, enlaceMapa }, true).indicaciones, indicaciones);
  assert.equal(ubicacionCon({ direccion, indicaciones, enlaceMapa }, true).hrefMapa, undefined);
  const soloIndicaciones = ubicacionCon({ indicaciones: confirmado('Indicaciones confirmadas', 'Fixture'), enlaceMapa });
  assert.equal(soloIndicaciones.direccion, undefined);
  assert.equal(soloIndicaciones.indicaciones.valor, 'Indicaciones confirmadas');
});

test('el enlace de mapa exige confirmación y un destino HTTPS absoluto utilizable', () => {
  const valor = 'https://mapa.example/entrada?opcion=acceso#punto';
  assert.equal(ubicacionCon({ enlaceMapa: confirmado(valor, 'Fixture') }).hrefMapa, valor);
  assert.equal(ubicacionCon({ enlaceMapa: provisional(valor, 'Revisar') }, true).hrefMapa, undefined);
  for (const valor of ['', '/entrada', '//mapa.example/entrada', 'https:mapa.example', 'http://mapa.example', 'javascript:alert(1)', 'https://']) {
    const enlaceMapa = confirmado(valor, 'Fixture');
    assert.equal(ubicacionCon({ enlaceMapa }).hrefMapa, undefined, valor);
    assert.equal(ubicacionCon({ enlaceMapa }, true).hrefMapa, undefined, valor);
  }
});

test('la lectura de preguntas distingue estados, textos utilizables y vínculos a una o más fichas', () => {
  const texto = { pregunta: '¿Pregunta de prueba?', respuesta: 'Respuesta informativa.' };
  const general = { id: 'general', unidades: { contenido: confirmado(texto, 'Fixture') } };
  const borrador = { id: 'borrador', categoria: 'el-parador', unidades: { contenido: provisional(texto, 'Revisar') } };
  const vacia = { id: 'vacia', unidades: { contenido: confirmado({ ...texto, respuesta: ' ' }, 'Fixture') } };
  const propia = { ...general, id: 'propia', referencias: { propuestas: ['empresas'] } };
  const compartida = { ...general, id: 'compartida', referencias: { propuestas: ['empresas', 'primaria-padres'] } };
  const fuente = [general, borrador, vacia, propia, compartida];
  assert.deepEqual(leerPreguntasGenerales(false, fuente), [general.unidades.contenido]);
  assert.deepEqual(leerPreguntasGenerales(true, fuente), [general.unidades.contenido, borrador.unidades.contenido]);
  assert.deepEqual(leerPreguntasGenerales(true, [vacia, propia, compartida]), []);
  assert.deepEqual(agruparPreguntasGenerales(false, fuente), [
    { id: 'reservas', nombre: 'Reservas', preguntas: [general.unidades.contenido] },
  ]);
  assert.deepEqual(agruparPreguntasGenerales(true, fuente).map(({ id }) => id), ['reservas', 'el-parador']);
  assert.equal(leerPropuesta('empresas', { fuente: { ...catalogo, faqs: fuente } }).faqs.length, 2);
  assert.equal(leerPropuesta('primaria-padres', { fuente: { ...catalogo, faqs: fuente } }).faqs.length, 1);
});

test('la pregunta de pernocte indica la capacidad de camas y pide consultar por campamentos', () => {
  const pernocte = leerPreguntasGenerales(true).find(({ valor }) => valor.pregunta.includes('dormir'));
  assert.equal(pernocte.estado, 'provisional');
  assert.match(pernocte.valor.respuesta, /camas para 16 personas/);
  assert.match(pernocte.valor.respuesta, /Si querés organizar un campamento, consultanos/);
  assert.deepEqual(leerPreguntasGenerales(), []);
});
