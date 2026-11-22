import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { cargar, cerrar, compilar, levantar } from './soporte/astro.mjs';
import { crearFixtureInformacion, historiaFixture, mapaFixture, mensajeFixture, numeroFixture, retratoFixture } from './soporte/fixture-informacion.mjs';

let fixture;
let dev;
let fixtureIncompleta;
let devIncompleto;

after(async () => {
  await Promise.all([dev, devIncompleto].filter(Boolean).map(cerrar));
  fixture?.borrar();
  fixtureIncompleta?.borrar();
});

async function cargarFixture() {
  fixture ??= crearFixtureInformacion();
  dev ??= levantar('dev', fixture.raizFixture);
  const respuesta = await cargar(await dev.url, '/prueba-informacion/');
  assert.equal(respuesta.status, 200);
  return respuesta.text();
}

test('Nosotros muestra el relato confirmado con el retrato autorizado', async () => {
  const html = await cargarFixture();
  assert.ok(html.includes(historiaFixture), 'El HTML debe incluir la historia familiar aprobada');
  const retrato = html.match(new RegExp('<img\\b[^>]*alt="' + retratoFixture + '"[^>]*>'))?.[0];
  assert.ok(retrato, 'El HTML debe incluir el retrato con el contexto aprobado');
  const src = retrato.match(/src="([^"]+)"/)?.[1];
  assert.ok(src);
  assert.equal((await cargar(await dev.url, src.replaceAll('&amp;', '&'))).status, 200);
});

test('Ubicación muestra datos confirmados y un enlace directo al mapa', async () => {
  const html = await cargarFixture();
  assert.match(html, /Cacheuta, Mendoza[\s\S]*Dirección sintética[\s\S]*Indicaciones sintéticas/);
  assert.ok(html.includes(`href="${mapaFixture}"`));
  assert.match(html, />Cómo llegar<\/a>/);
  assert.doesNotMatch(html, /<(?:iframe|script|img|link)\b[^>]*(?:src|href)="https:\/\/mapa\.example/);
});

test('las preguntas generales confirmadas usan detalles nativos inicialmente cerrados', async () => {
  const html = await cargarFixture();
  const bloque = html.match(/<section\b[^>]*id="preguntas-frecuentes"[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(bloque, 'Debe existir la sección de preguntas frecuentes');
  assert.match(bloque, /<details\b[^>]*>\s*<summary\b[^>]*>¿Pregunta general confirmada\?<\/summary>[\s\S]*Respuesta general confirmada\./);
  assert.doesNotMatch(bloque, /<details\b[^>]*\bopen(?:=|\s|>)|<script\b|¿Podemos conversar la dinámica/);
});

test('el cierre da acceso directo al Instagram oficial y a WhatsApp con el mensaje general', async () => {
  const html = await cargarFixture();
  const bloque = html.match(/<section\b[^>]*id="consulta"[^>]*>[\s\S]*?<\/section>/)?.[0];
  assert.ok(bloque, 'Debe existir el cierre de contacto');
  assert.match(bloque, /href="https:\/\/www\.instagram\.com\/parador_elcamello\/"/);
  const href = bloque.match(/href="(https:\/\/wa\.me\/[^"]+)"/)?.[1];
  assert.ok(href, 'La consulta general confirmada debe tener enlace a WhatsApp');
  const destino = new URL(href);
  assert.equal(destino.pathname, '/' + numeroFixture);
  assert.deepEqual([...destino.searchParams], [['text', mensajeFixture]]);
  assert.doesNotMatch(bloque, /<iframe\b|<script\b|<(?:img|link)\b[^>]*instagram|Consulta personalizada/);
});

test('la composición pública cubre el contacto, localidad y dirección con los demás datos pendientes', async () => {
  fixtureIncompleta ??= crearFixtureInformacion({ incompleta: true });
  devIncompleto ??= levantar('dev', fixtureIncompleta.raizFixture);
  const base = await devIncompleto.url;
  const respuesta = await cargar(base, '/prueba-informacion/');
  assert.equal(respuesta.status, 200);
  const html = await respuesta.text();
  assert.match(html, /Cacheuta, Mendoza[\s\S]*Dirección sintética/);
  assert.match(html, /id="consulta"[\s\S]*href="https:\/\/www\.instagram\.com\/parador_elcamello\/"/);
  assert.doesNotMatch(html, /<img\b|\bid="nosotros"|\bid="preguntas-frecuentes"|wa\.me|mapa\.example|Indicaciones sin confirmar|más de 15 años/);
  const revision = await cargar(base, '/revision-informacion/');
  assert.equal(revision.status, 200);
  const revisionHtml = await revision.text();
  assert.match(revisionHtml, /Historia provisional[\s\S]*más de 15 años/);
  assert.match(revisionHtml, /Indicaciones sin confirmar[\s\S]*Revisar el enlace al mapa/);
  assert.match(revisionHtml, /<details\b[^>]*>\s*<summary\b[^>]*>¿Podemos quedarnos a dormir\?<\/summary>[\s\S]*Respuesta provisional/);
  assert.doesNotMatch(revisionHtml, /<img\b|href="[^"]*(?:wa\.me|mapa\.example)|¿Podemos conversar la dinámica/);
});

test('el build de la composición publica solo el retrato aprobado que usa el HTML', () => {
  fixture ??= crearFixtureInformacion();
  compilar(fixture.raizFixture);
  const dist = join(fixture.raizFixture, 'dist');
  const html = readFileSync(join(dist, 'prueba-informacion/index.html'), 'utf8');
  assert.match(html, /<img\b[^>]*alt="Retrato de prueba con identidad y uso aprobados"/);
  const archivos = readdirSync(dist, { recursive: true });
  assert.ok(archivos.some(ruta => /retrato-fixture.*\.webp$/.test(ruta)));
  assert.ok(!archivos.some(ruta => /retrato-pendiente-fixture.*\.webp$/.test(ruta)));
});
