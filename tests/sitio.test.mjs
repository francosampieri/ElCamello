import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { cargar, cerrar, compilar, levantar, raiz } from './soporte/astro.mjs';
import { crearFixturePropuestas, numeroFixture, mensajeFixture, slugFixture, correoFixture } from './soporte/fixture-propuestas.mjs';

function canalesRenderizados(html) {
  return Array.from(html.matchAll(/<(?<elemento>a|button)\b(?<atributos>[^>]*\bdata-canal="(?<canal>[^"]+)"[^>]*)>/g), coincidencia => coincidencia.groups);
}

const desarrollo = levantar('dev');
after(() => cerrar(desarrollo));

test('la principal de desarrollo reúne las secciones y enlaza sus cuatro fichas', async () => {
  const base = await desarrollo.url;
  const respuesta = await cargar(base, '/');
  assert.equal(respuesta.status, 200);
  const html = await respuesta.text();
  const secciones = ['presentacion', 'el-parador', 'propuestas', 'nosotros', 'ubicacion', 'preguntas-frecuentes', 'consulta'];
  let anterior = -1;
  for (const id of secciones) {
    const posicion = html.indexOf(`id="${id}"`);
    assert.ok(posicion > anterior, `Falta la sección ${id} en el orden esperado`);
    assert.match(html, new RegExp(`href="/#${id}"`));
    anterior = posicion;
  }
  const ids = ['empresas', 'cumpleanos-adultos', 'cumpleanos-infantiles', 'primaria-padres'];
  for (const id of ids) {
    const ruta = `/propuestas/${id}/`;
    assert.ok(html.includes(`href="${ruta}"`), `Falta el enlace a ${id}`);
    const ficha = await cargar(base, ruta);
    assert.equal(ficha.status, 200);
    const detalle = await ficha.text();
    assert.match(detalle, /href="\/#propuestas"[^>]*>\s*Volver a las propuestas/);
    const portada = detalle.indexOf('data-portada-propuesta');
    const fotos = detalle.indexOf('data-franja-galeria');
    const preguntas = detalle.indexOf('id="preguntas-propuesta"');
    assert.ok(portada >= 0 && portada < fotos && fotos < preguntas, `Falta portada, franja o preguntas en ${id}`);
    const incluidos = detalle.match(/<section\b[^>]*aria-labelledby="incluidos"[\s\S]*?<\/section>/)?.[0];
    assert.match(incluidos ?? '', /Qué incluye[\s\S]*Duración y horario[\s\S]*Capacidad/, id);
    assert.doesNotMatch(detalle, /Datos para organizarte/);
    assert.doesNotMatch(detalle, /href="https:\/\/wa\.me\//);
  }
  assert.doesNotMatch(html, /<h3[^>]*>Recursos Humanos de empresas|href="https:\/\/wa\.me\//);
  assert.match(html, /<html lang="es"/);
  assert.match(html, /<a[^>]+href="#contenido"[^>]*>Saltar al contenido/);
  const cabecera = html.match(/<header\b[\s\S]*?<\/header>/)?.[0];
  assert.ok(cabecera);
  assert.match(cabecera, /data-navegacion-escritorio/);
  assert.match(cabecera, /data-camello/);
  assert.match(cabecera, /href="\/#preguntas-frecuentes"[^>]*>Preguntas<\/a>/);
  assert.match(cabecera, /href="\/#preguntas-frecuentes"[^>]*>Preguntas frecuentes<\/a>/);
  assert.equal((cabecera.match(/href="\/#galeria"[^>]*>Galería<\/a>/g) ?? []).length, 2);
  assert.match(cabecera, /<summary\b[^>]*aria-label="Menú principal"/);
  assert.match(cabecera, /<img\b[^>]*parador-el-camello/);
  assert.doesNotMatch(cabecera, /href="https:\/\/wa\.me\//);
  assert.match(html, /https:\/\/maps\.app\.goo\.gl\/UcHsSwvudnN9VFFT9/);
  const presentacion = html.slice(html.indexOf('id="presentacion"'), html.indexOf('id="el-parador"'));
  assert.match(presentacion, /<h1\b[^>]*>La montaña para tu grupo<\/h1>/);
  assert.equal((presentacion.match(/<p\b[^>]*\bdata-enfasis-presentacion(?=[\s=>])/g) ?? []).length, 3);
  assert.match(presentacion, /El predio queda en exclusiva para tu grupo\./);
  assert.match(presentacion, /Armamos el encuentro a tu medida\./);
  const parador = html.slice(html.indexOf('id="el-parador"'), html.indexOf('id="propuestas"'));
  assert.match(parador, /data-recorrido-actividades/);
  assert.match(parador, /data-recorrido-instalaciones/);
  for (const texto of ['Pileta', 'Palestra', 'Vóley', 'Juegos', 'Quinchos', 'Living', 'Habitaciones']) {
    assert.ok(parador.includes(texto), texto);
  }
  const fotos = Array.from(parador.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g), coincidencia => coincidencia[1].replaceAll('&amp;', '&'));
  assert.equal(fotos.length, 7);
  for (const foto of fotos) assert.equal((await cargar(base, foto)).status, 200, foto);

  const propuestas = html.slice(html.indexOf('id="propuestas"'), html.indexOf('id="nosotros"'));
  assert.equal((propuestas.match(/\sdata-panel-propuesta(?:\s|>)/g) ?? []).length, 3);
  assert.match(propuestas, /href="\/propuestas\/cumpleanos-infantiles\/"[\s\S]*Armá tu propuesta/);
  for (const id of ids.filter(id => id !== 'cumpleanos-infantiles')) {
    assert.match(propuestas, new RegExp(`href="/propuestas/${id}/"[^>]*>\\s*Ver más`));
  }

  const nosotros = html.slice(html.indexOf('id="nosotros"'), html.indexOf('id="ubicacion"'));
  assert.match(nosotros, /class="[^"]*banda-nosotros/);
  assert.match(nosotros, /El cerro El Camello le da nombre al parador/);
  const retrato = nosotros.match(/<img\b[^>]*\bsrc="([^"]+)"[^>]*\balt="Retrato provisional generado con IA"/)?.[1];
  assert.ok(retrato);
  assert.equal((await cargar(base, retrato.replaceAll('&amp;', '&'))).status, 200);

  const ubicacion = html.slice(html.indexOf('id="ubicacion"'), html.indexOf('id="preguntas-frecuentes"'));
  assert.match(ubicacion, /<h2\b[^>]*>Cómo llegar<\/h2>/);
  assert.match(ubicacion, /href="https:\/\/maps\.app\.goo\.gl\/UcHsSwvudnN9VFFT9"[^>]*>\s*Abrir en Google Maps/);
  const paisaje = ubicacion.match(/<img\b[^>]*\bsrc="([^"]*c15-ubicacion-paisaje[^"]*)"/)?.[1];
  assert.ok(paisaje);
  assert.equal((await cargar(base, paisaje.replaceAll('&amp;', '&'))).status, 200);

  const preguntas = html.slice(html.indexOf('id="preguntas-frecuentes"'), html.indexOf('id="consulta"'));
  assert.match(preguntas, /<h2\b[^>]*>Preguntas Frecuentes<\/h2>/);
  assert.match(preguntas, /role="tablist"[^>]*\bhidden\b/);
  assert.equal((preguntas.match(/role="tab"/g) ?? []).length, 3);
  assert.equal((preguntas.match(/\bdata-faq-panel(?=[\s=>])/g) ?? []).length, 3);
  assert.match(preguntas, /<details\b[^>]*name="faq-nosotros"[\s\S]*¿De dónde viene el nombre El Camello\?/);

  const canales = canalesRenderizados(html);
  assert.deepEqual(canales.map(({ canal, elemento }) => [canal, elemento]), [['whatsapp', 'button'], ['gmail', 'button'], ['instagram', 'a']]);
  for (const canal of canales.slice(0, 2)) assert.match(canal.atributos, /\bdisabled\b/);
  assert.match(canales[2].atributos, /href="https:\/\/www\.instagram\.com\/parador_elcamello\/"/);

  const pie = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0];
  assert.ok(pie);
  assert.match(pie, /La montaña para tu grupo/);
  assert.match(pie, /src="[^"]*valle-atardecer/);
  assert.match(pie, /alt="Parador El Camello"/);
  assert.match(pie, /<button\b[^>]*\baria-label="WhatsApp"[^>]*disabled/);
  assert.match(pie, /<button\b[^>]*\baria-label="Correo electrónico"[^>]*disabled/);
  assert.match(pie, /<a\b[^>]*href="https:\/\/www\.instagram\.com\/parador_elcamello\/"[^>]*aria-label="Instagram"/);
  assert.doesNotMatch(pie, /href="\/#/);
});

test('la franja de la principal abre la galería y permite volver a la sección', async () => {
  const base = await desarrollo.url;
  const principal = await (await cargar(base, '/')).text();
  const seccion = principal.match(/<section\b[^>]*id="galeria"[\s\S]*?<\/section>/)?.[0];
  assert.ok(seccion, 'La principal debe mostrar la franja de Galería');
  assert.match(seccion, /^<section\b[^>]*\btabindex="-1"/);
  assert.ok(principal.indexOf(seccion) > principal.indexOf('id="consulta"'));
  assert.ok(principal.indexOf(seccion) < principal.indexOf('<footer'));
  const destino = seccion.match(/href="([^"]*)"[^>]*>\s*Ver todas las fotos/)?.[1];
  assert.equal(destino, '/galeria/');
  const respuesta = await cargar(base, destino);
  assert.equal(respuesta.status, 200);
  const html = await respuesta.text();
  assert.match(html, /<h1\b[^>]*>Galería<\/h1>/);
  assert.match(html, /href="\/#galeria"/);
  assert.match(html, /<main\b[^>]*\bclass="contenido-inmersivo"/);
  assert.doesNotMatch(html, /<button\b|data-cabecera|<footer\b/);
  const fotos = Array.from(html.matchAll(/<img\b[^>]*?\bsrc="([^"]+)"[^>]*?\balt="([^"]+)"/g))
    .filter(([, src]) => !src.includes('parador-el-camello'));
  assert.ok(fotos.length >= 12, 'La galería de desarrollo debe ofrecer una selección amplia sin JavaScript');
  for (const [, src] of fotos) assert.equal((await cargar(base, src.replaceAll('&amp;', '&'))).status, 200, src);
});

test('las vistas retiradas y las fichas inexistentes ya no tienen ruta', async () => {
  const base = await desarrollo.url;
  for (const ruta of ['/prototipo-visual/', '/revision-parador/', '/revision-propuestas/', '/revision-informacion/', '/propuestas/inexistente/']) {
    assert.equal((await cargar(base, ruta)).status, 404, ruta);
  }
});

test('el build público reúne los bloques disponibles y protege los borradores', () => {
  compilar();
  const dist = join(raiz, 'dist');
  const html = readFileSync(join(dist, 'index.html'), 'utf8');
  assert.match(html, /href="\/galeria\//);
  const galeria = readFileSync(join(dist, 'galeria', 'index.html'), 'utf8');
  assert.match(galeria, /href="\/#galeria"/);
  assert.doesNotMatch(galeria, /c15-galeria-/);
  for (const id of ['presentacion', 'el-parador', 'propuestas', 'ubicacion', 'consulta']) {
    assert.ok(html.includes(`id="${id}"`), id);
  }
  assert.doesNotMatch(html, /#nosotros|#preguntas-frecuentes|Team building en la montaña|Recursos Humanos de empresas|wa\.me|tiene más de 15 años/);
  assert.doesNotMatch(html, /href="\/propuestas\//);
  assert.doesNotMatch(html, /data-recorrido-actividades|data-recorrido-instalaciones|data-panel-propuesta|c15-(?:parador|propuesta|nosotros|ubicacion)-/);
  const presentacion = html.slice(html.indexOf('id="presentacion"'), html.indexOf('id="el-parador"'));
  assert.match(presentacion, /<h1\b[^>]*>Un lugar para compartir la montaña<\/h1>/);
  assert.match(presentacion, /Exclusividad/);
  assert.doesNotMatch(presentacion, /La montaña para tu grupo|Armamos el encuentro a tu medida\./);
  assert.match(html, /href="https:\/\/maps\.app\.goo\.gl\/UcHsSwvudnN9VFFT9"[^>]*>\s*Abrir en Google Maps/);
  assert.deepEqual(canalesRenderizados(html).map(({ canal }) => canal), ['instagram']);
  const pie = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0];
  assert.ok(pie);
  assert.match(pie, /Un lugar para compartir la montaña/);
  assert.doesNotMatch(pie, /aria-label="(WhatsApp|Correo electrónico)"|La montaña para tu grupo/);
  assert.equal(existsSync(join(dist, 'propuestas')), false);
  assert.equal(existsSync(join(dist, '404.html')), true);
  assert.ok(readdirSync(dist, { recursive: true }).every(archivo => !/c15-(parador|propuesta|nosotros|ubicacion)-/.test(archivo)));
  assert.ok(readdirSync(dist).every(archivo => !/^(revision-|prototipo-)/.test(archivo)));
});

test('un build con datos aprobados conecta la principal, la ficha pública y su WhatsApp', () => {
  const fixture = crearFixturePropuestas();
  try {
    compilar(fixture.raizFixture);
    const dist = join(fixture.raizFixture, 'dist');
    const inicio = readFileSync(join(dist, 'index.html'), 'utf8');
    const ficha = readFileSync(join(dist, 'propuestas', slugFixture, 'index.html'), 'utf8');
    assert.ok(inicio.includes(`href="/propuestas/${slugFixture}/"`));
    assert.match(inicio, /id="nosotros"/);
  assert.doesNotMatch(inicio, /c15-nosotros-|Retrato provisional generado con IA/);
    const inicioPreguntas = inicio.indexOf('id="preguntas-frecuentes"');
    assert.notEqual(inicioPreguntas, -1);
    const preguntas = inicio.slice(inicioPreguntas, inicio.indexOf('</section>', inicioPreguntas));
    assert.match(preguntas, /¿Pregunta general de prueba\?/);
    assert.doesNotMatch(preguntas, /role="tablist"|¿De dónde viene el nombre El Camello\?/);
    const canales = canalesRenderizados(inicio);
    assert.deepEqual(canales.map(({ canal, elemento }) => [canal, elemento]), [['whatsapp', 'a'], ['gmail', 'a'], ['instagram', 'a']]);
    assert.ok(canales[0].atributos.includes(`href="https://wa.me/${numeroFixture}?text=${encodeURIComponent(mensajeFixture)}"`));
    assert.ok(canales[1].atributos.includes(`href="mailto:${correoFixture}"`));
    const cabecera = ficha.match(/<header\b[\s\S]*?<\/header>/)?.[0];
    assert.ok(cabecera?.includes(`href="https://wa.me/${numeroFixture}?text=${encodeURIComponent(mensajeFixture)}"`));
    assert.match(cabecera, /href="\/#propuestas"[^>]*aria-current="true"/);
    assert.match(ficha, /<h1\b[^>]*>Jornada de equipo de prueba<\/h1>/);
    assert.match(ficha, /data-portada-propuesta/);
    assert.doesNotMatch(ficha, /data-franja-galeria|id="preguntas-propuesta"|c15-(?:ficha|propuesta)-/);
    assert.ok(ficha.includes(`https://wa.me/${numeroFixture}?text=${encodeURIComponent(mensajeFixture)}`));
    assert.match(ficha, /href="\/#propuestas"/);
    const pie = ficha.match(/<footer\b[\s\S]*?<\/footer>/)?.[0];
    assert.ok(pie?.includes(`href="https://wa.me/${numeroFixture}?text=${encodeURIComponent(mensajeFixture)}"`));
    assert.ok(pie?.includes(`href="mailto:${correoFixture}"`));
    assert.doesNotMatch(ficha, /15[.,]?001|De 10 a 20 h|Duración y horario|Recursos Humanos de empresas/);
    assert.ok(readdirSync(dist, { recursive: true }).every(archivo => !archivo.includes('foto-pendiente-fixture')));
  } finally {
    fixture.borrar();
  }
});
