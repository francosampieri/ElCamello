import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { cargar, cerrar, compilar, levantar, raiz } from './soporte/astro.mjs';
import { crearFixturePropuestas, mensajes, numeroFixture } from './soporte/fixture-propuestas.mjs';

const servidores = [];
let fixture;
const sesiones = new Map();

function servidor(comando, cwd) {
  const clave = JSON.stringify([comando, cwd]);
  if (!sesiones.has(clave)) {
    const instancia = levantar(comando, cwd);
    sesiones.set(clave, instancia);
    servidores.push(instancia);
  }
  return sesiones.get(clave).url;
}

function devDeFixture() {
  fixture ??= crearFixturePropuestas();
  return servidor('dev', fixture.raizFixture);
}

after(async () => {
  await Promise.all(servidores.map(cerrar));
  fixture?.borrar();
}, { timeout: 5000 });

test('el conjunto muestra los cuatro públicos y deja el contacto personalizado al final', async () => {
  const base = await devDeFixture();
  const response = await cargar(base, '/prueba-conjunto/');
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<section\b[^>]*id="propuestas"/);
  assert.match(html, /Jornada de equipo de prueba[\s\S]*Cumpleaños de adultos de prueba[\s\S]*Cumpleaños infantil de prueba[\s\S]*Encuentro de primaria de prueba[\s\S]*Armá tu propuesta/);
  assert.match(html, /href="\/propuestas\/jornada-equipo-prueba\/"[^>]*aria-label="Ver propuesta · Jornada de equipo de prueba"/);
  assert.match(html, /href="\/propuestas\/adultos-prueba\/"[^>]*aria-label="Ver propuesta · Cumpleaños de adultos de prueba"/);
  assert.match(html, /href="\/propuestas\/infantil-prueba\/"[^>]*aria-label="Ver propuesta · Cumpleaños infantil de prueba"/);
  assert.doesNotMatch(html, /href="[^"]*(?:primaria-invalida|arma-tu-propuesta)|Imagen ausente de prueba|Pileta con deck/);
  assert.equal((html.match(/<img\b/g) ?? []).length, 1);
  assert.match(html, /<img\b[^>]*alt="Árboles, guirnaldas y mesas del predio al atardecer"/);
});

test('la foto disponible del conjunto responde y un bloque sin destino conserva su resumen', async () => {
  const base = await devDeFixture();
  const html = await (await cargar(base, '/prueba-conjunto/')).text();
  const primaria = html.match(/<li\b[^>]*>\s*<h3\b[^>]*>Encuentro de primaria de prueba<\/h3>[\s\S]*?<\/li>/)?.[0] ?? '';
  assert.match(primaria, /Resumen confirmado de prueba/);
  assert.doesNotMatch(primaria, /<a\b|<img\b/);

  const src = html.match(/<img\b[^>]*\bsrc="([^"]+)"/)?.[1];
  assert.ok(src, 'Falta la URL del derivado en el HTML');
  const foto = await cargar(base, src.replaceAll('&amp;', '&'));
  assert.equal(foto.status, 200);
  assert.match(foto.headers.get('content-type'), /^image\/webp/);
});

test('la ficha entrega un título propio, secciones semánticas, hora, foto, FAQ y regreso', async () => {
  const base = await devDeFixture();
  const response = await cargar(base, '/prueba-detalle/empresas/');
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<h1\b[^>]*>\s*Jornada de equipo de prueba\s*<\/h1>/);
  assert.match(html, /Descripción exclusiva de empresas de prueba/);
  assert.match(html, /<h2\b[^>]*>Incluidos<\/h2>[\s\S]*?<ul\b[^>]*>[\s\S]*?Actividades deportivas organizadas[\s\S]*?<\/ul>[\s\S]*?<h2\b[^>]*>Opcionales<\/h2>[\s\S]*?<ul\b[^>]*>[^]*?Gastronomía/);
  assert.match(html, /<dl\b[^>]*>[\s\S]*?<dt\b[^>]*>Duración y horario<\/dt>[\s\S]*?<dd\b[^>]*>Horario revisado de prueba<\/dd>/);
  assert.match(html, /<img\b[^>]*alt="Árboles, guirnaldas y mesas del predio al atardecer"/);
  assert.match(html, /<h2\b[^>]*>Preguntas frecuentes<\/h2>[\s\S]*?¿Pregunta propia de prueba\?[\s\S]*?Respuesta aprobada de prueba/);
  assert.match(html, /href="\/"[^>]*>Volver al inicio/);
  assert.doesNotMatch(html, /¿Compartimos el parador|¿Podemos conversar la dinámica|Imagen ausente de prueba|Pileta con deck|15[.,]?001|Capacidad a conversar/);
  assert.equal((await cargar(base, '/')).status, 200);
});

test('una ficha diferente queda legible con su público y opcionales aunque falten fotos y preguntas', async () => {
  const base = await devDeFixture();
  const response = await cargar(base, '/prueba-detalle/cumpleanos-infantiles/');
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /<h1\b[^>]*>\s*Cumpleaños infantil de prueba\s*<\/h1>/);
  assert.match(html, /Familias que organizan cumpleaños infantiles[\s\S]*Opcionales[\s\S]*Pelotero/);
  assert.doesNotMatch(html, /<img\b|Preguntas frecuentes|Pregunta propia de prueba|Descripción exclusiva de empresas|<h2\b[^>]*>Incluidos<\/h2>/);
});

function verificarWhatsApp(html, texto) {
  const enlaces = [...html.matchAll(/href="(https:\/\/wa\.me\/[^"]+)"/g)].map(coincidencia => coincidencia[1]);
  assert.equal(enlaces.length, 1, 'Se esperaba un solo enlace al ámbito solicitado');
  const destino = new URL(enlaces[0]);
  assert.equal(destino.origin, 'https://wa.me');
  assert.equal(destino.pathname, '/' + numeroFixture);
  assert.deepEqual([...destino.searchParams], [['text', texto]]);
  assert.match(destino.search, /%C2%BF/);
  if (texto.includes('+')) assert.match(destino.search, /%2B/);
  if (texto.includes('&')) assert.match(destino.search, /%26/);
}

test('cada ficha usa su propio mensaje confirmado y el conjunto usa el personalizado', async () => {
  const base = await devDeFixture();
  for (const [ambito, mensaje] of Object.entries(mensajes)) {
    const ruta = ambito === 'personalizado' ? '/prueba-conjunto/' : '/prueba-detalle/' + ambito + '/';
    const respuesta = await cargar(base, ruta);
    assert.equal(respuesta.status, 200, ruta);
    verificarWhatsApp(await respuesta.text(), mensaje);
  }
});

const revisiones = [
  ['empresas', 'Team building en la montaña'],
  ['cumpleanos-adultos', 'Cumpleaños entre montañas'],
  ['cumpleanos-infantiles', 'Cumpleaños infantiles al aire libre'],
  ['primaria-padres', 'Día de campo para compañeros de primaria'],
];

test('la revisión enlaza y sirve los cuatro detalles directos por ID y ofrece regreso al conjunto', async () => {
  const base = await servidor('dev');
  const listado = await cargar(base, '/revision-propuestas/');
  assert.equal(listado.status, 200);
  const html = await listado.text();
  assert.match(html, /Revisión de propuestas[\s\S]*Textos de ejemplo para revisar/);
  assert.match(html, /Armá tu propuesta[\s\S]*Quisiera armar una propuesta a medida/);
  assert.doesNotMatch(html, /href="https:\/\/wa\.me|href="\/propuestas\//);

  for (const [id, titulo] of revisiones) {
    const ruta = '/revision-propuestas/' + id + '/';
    assert.ok(html.includes(`href="${ruta}"`));
    const respuesta = await cargar(base, ruta);
    assert.equal(respuesta.status, 200, ruta);
    const ficha = await respuesta.text();
    assert.ok(ficha.match(/<h1\b[^>]*>([^<]+)<\/h1>/)?.[1] === titulo, titulo);
    assert.match(ficha, /href="\/revision-propuestas\/"[^>]*>\s*Volver a las propuestas/);
    assert.match(ficha, /Mensaje para WhatsApp/);
    assert.doesNotMatch(ficha, /href="https:\/\/wa\.me/);
  }
});

test('la revisión señala ejemplos y faltantes en la ficha correspondiente', async () => {
  const base = await servidor('dev');
  const ficha = await (await cargar(base, '/revision-propuestas/empresas/')).text();
  assert.match(ficha, /Team building en la montaña[\s\S]*Título de ejemplo para revisar/);
  assert.match(ficha, /Duración y horario[\s\S]*De 10 a 20 h[\s\S]*Ejemplo para revisar/);
  assert.match(ficha, /Precio[\s\S]*25\.000[\s\S]*Ejemplo para revisar/);
  assert.match(ficha, /¿Podemos conversar la dinámica del encuentro\?/);
  assert.match(ficha, /Faltan fotos preparadas para esta propuesta/);
  assert.match(ficha, /Seleccionar medios en C-04/);
  assert.doesNotMatch(ficha, /<img\b|¿Cuántas personas pueden asistir\?/);
  const otra = await (await cargar(base, '/revision-propuestas/primaria-padres/')).text();
  assert.doesNotMatch(otra, /25\.000|¿Podemos conversar la dinámica/);
  assert.match(otra, /Todavía no hay preguntas para esta propuesta/);
});

test('un ID inexistente responde 404 con regreso al conjunto local y sin contenido de otra ficha', async () => {
  const base = await servidor('dev');
  const respuesta = await cargar(base, '/revision-propuestas/id-desconocido/');
  assert.equal(respuesta.status, 404);
  assert.equal(respuesta.statusText, 'Not Found');
  const html = await respuesta.text();
  assert.match(html, /No encontramos esa página/);
  assert.match(html, /href="\/revision-propuestas\/"[^>]*>Volver a las propuestas/);
  assert.doesNotMatch(html, /Team building en la montaña|Cumpleaños entre montañas/);
});

test('el build aislado genera solo las fichas aprobadas, con enlaces concordantes y una 404 útil', async () => {
  fixture ??= crearFixturePropuestas();
  const salida = compilar(fixture.raizFixture);
  const base = await servidor('preview', fixture.raizFixture);
  const conjunto = await (await cargar(base, '/prueba-conjunto/')).text();

  for (const [slug, titulo, mensaje] of [
    ['jornada-equipo-prueba', 'Jornada de equipo de prueba', mensajes.empresas],
    ['adultos-prueba', 'Cumpleaños de adultos de prueba', mensajes['cumpleanos-adultos']],
    ['infantil-prueba', 'Cumpleaños infantil de prueba', mensajes['cumpleanos-infantiles']],
  ]) {
    const ruta = '/propuestas/' + slug + '/';
    assert.ok(conjunto.includes(`href="${ruta}" aria-label="Ver propuesta · ${titulo}"`), ruta);
    const respuesta = await cargar(base, ruta);
    assert.equal(respuesta.status, 200, ruta);
    const html = await respuesta.text();
    assert.ok(html.includes(`>${titulo}</h1>`), titulo);
    assert.match(html, /href="\/"[^>]*>Volver al inicio/);
    verificarWhatsApp(html, mensaje);
    assert.doesNotMatch(html, /25\.000|15[.,]?001|Ejemplo para revisar|revision-propuestas|Pileta con deck|¿Podemos conversar la dinámica/);
  }
  assert.match(salida, /Slug público inválido "\.\.\/primaria-invalida".*primaria-padres/);
  assert.doesNotMatch(conjunto, /href="[^"]*(?:primaria-invalida|arma-tu-propuesta)/);
  const archivos = readdirSync(join(fixture.raizFixture, 'dist'), { recursive: true });
  assert.ok(archivos.some(nombre => /predio-atardecer.*\.webp$/.test(nombre)));
  assert.deepEqual(archivos.filter(nombre => /(?:pileta-deck|relieve-montana|sin-archivo-fixture).*\.webp$/.test(nombre)), []);
  const desconocida = await cargar(base, '/propuestas/slug-desconocido/');
  assert.equal(desconocida.status, 404);
  assert.match(await desconocida.text(), /No encontramos esa página[\s\S]*href="\/"[^>]*>Volver al inicio/);
  assert.equal((await cargar(base, '/revision-propuestas/empresas/')).status, 404);
});

test('el build del catálogo actual conserva inicio y excluye fichas, rutas internas y datos sin aprobar', async () => {
  const base = await servidor('preview');
  assert.equal((await cargar(base, '/')).status, 200);
  const rutasNoPublicadas = [
    '/propuestas/eventos-para-empresas/', '/propuestas/cumpleanos-adultos/',
    '/propuestas/cumpleanos-infantiles/', '/propuestas/dia-de-campo-primaria/',
    '/revision-propuestas/', '/revision-propuestas/empresas/',
  ];
  for (const ruta of rutasNoPublicadas) {
    const respuesta = await cargar(base, ruta);
    assert.equal(respuesta.status, 404, ruta);
    assert.match(await respuesta.text(), /No encontramos esa página[\s\S]*href="\/"[^>]*>Volver al inicio/);
  }
  const dist = join(raiz, 'dist');
  const salidas = readdirSync(dist, { recursive: true });
  assert.ok(salidas.every(ruta => !/(^|[\\/])(?:propuestas|revision-propuestas)([\\/]|$)/i.test(ruta)));
  assert.deepEqual(salidas.filter(nombre => /\.(?:webp|jpe?g|png)$/i.test(nombre)), []);
  for (const ruta of salidas.filter(nombre => nombre.endsWith('.html'))) {
    const html = readFileSync(join(dist, ruta), 'utf8');
    assert.doesNotMatch(html, /revision-propuestas|<img\b|wa\.me|Team building en la montaña|¿Podemos conversar la dinámica|25\.000|De 10 a 20 h/);
  }
});
