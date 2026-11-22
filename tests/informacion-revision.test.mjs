import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { cargar, cerrar, levantar, raiz } from './soporte/astro.mjs';

const rutaRevision = '/revision-informacion/';
const secciones = ['nosotros', 'ubicacion', 'preguntas-frecuentes', 'consulta'];
let dev;
let preview;

after(async () => {
  await Promise.all([dev, preview].filter(Boolean).map(cerrar));
});

test('la revisión en desarrollo entrega cuatro secciones con destinos únicos en orden', async () => {
  dev ??= levantar('dev');
  const respuesta = await cargar(await dev.url, rutaRevision);
  assert.equal(respuesta.status, 200, 'Debe responder la ruta de revisión local');
  const html = await respuesta.text();
  const ids = [...html.matchAll(/<section\b[^>]*\bid="([^"]+)"/g)].map(([, id]) => id);
  assert.deepEqual(ids, secciones);
  const todosLosIds = [...html.matchAll(/\bid="([^"]+)"/g)].map(([, id]) => id);
  for (const id of secciones) {
    assert.ok(html.includes(`href="${rutaRevision}#${id}"`), id);
    assert.equal(todosLosIds.filter(valor => valor === id).length, 1);
  }
});

test('la revisión señala pendientes del catálogo y da acceso solo a los enlaces reales disponibles', async () => {
  dev ??= levantar('dev');
  const respuesta = await cargar(await dev.url, rutaRevision);
  const html = await respuesta.text();
  assert.match(html, /Historia provisional[\s\S]*cerro El Camello[\s\S]*familia.*más de 15 años/);
  assert.match(html, /Cacheuta, Mendoza[\s\S]*href="https:\/\/maps\.app\.goo\.gl\/UcHsSwvudnN9VFFT9"[^>]*>Cómo llegar/);
  assert.match(html, /<summary\b[^>]*>¿Podemos quedarnos a dormir\?<\/summary>[\s\S]*Respuesta provisional[\s\S]*Consultá por disponibilidad y condiciones/);
  assert.match(html, /Quisiera conocer las actividades y opciones para visitar El Camello con mi grupo/);
  assert.match(html, /Pendientes editoriales[\s\S]*Identificar y aprobar los retratos[\s\S]*Confirmar la dirección escrita[\s\S]*Confirmar las indicaciones/);
  assert.doesNotMatch(html, /<img\b|href="https:\/\/wa\.me|<iframe\b|¿Podemos conversar la dinámica|Quisiera armar una propuesta a medida/);
});

test('la salida estática conserva inicio y fichas y excluye la revisión y sus datos', async () => {
  preview ??= levantar('preview');
  const base = await preview.url;
  assert.equal((await cargar(base, rutaRevision)).status, 404);
  const inicio = await cargar(base, '/');
  assert.equal(inicio.status, 200);
  assert.doesNotMatch(await inicio.text(), /#(?:nosotros|ubicacion|preguntas-frecuentes|consulta)"|revision-informacion|Historia provisional/);
  assert.equal((await cargar(base, '/revision-propuestas/empresas/')).status, 404);
  dev ??= levantar('dev');
  const ficha = await cargar(await dev.url, '/revision-propuestas/empresas/');
  assert.equal(ficha.status, 200);
  assert.match(await ficha.text(), /¿Podemos conversar la dinámica del encuentro\?/);
  const dist = join(raiz, 'dist');
  const archivos = readdirSync(dist, { recursive: true });
  assert.ok(!archivos.some(ruta => /revision-informacion/.test(ruta)));
  for (const ruta of archivos.filter(nombre => nombre.endsWith('.html'))) {
    const html = readFileSync(join(dist, ruta), 'utf8');
    assert.doesNotMatch(html, /UcHsSwvudnN9VFFT9|historia provisional|Pendientes editoriales|Quisiera conocer las actividades/i);
  }
});
