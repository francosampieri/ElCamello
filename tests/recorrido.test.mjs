import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calcularAjusteFinal, calcularEstadoActividades, calcularGuiaSalida, calcularProgresoCentrado, calcularReservaSalida } from '../src/scripts/recorrido-parador.ts';

test('el foco sigue la posición real de las actividades y distingue las ya recorridas', () => {
  const filas = [{ centro: 100, alto: 100 }, { centro: 200, alto: 100 }, { centro: 300, alto: 100 }];
  const estado = calcularEstadoActividades(filas, 200, false);
  assert.equal(estado.activa, 1);
  assert.deepEqual(estado.focos, [0, 1, 0]);
  assert.deepEqual(estado.pasadas, [true, false, false]);
});

test('el foco móvil transiciona y es reversible entre dos actividades', () => {
  const filas = [{ centro: 100, alto: 100 }, { centro: 200, alto: 100 }];
  const cuarto = calcularEstadoActividades(filas, 125, true);
  assert.deepEqual(cuarto.focos, [.84375, .15625]);
  const medio = calcularEstadoActividades(filas, 150, true);
  assert.deepEqual(medio.focos, [.5, .5]);
  assert.deepEqual(calcularEstadoActividades(filas, 125, true), cuarto);
  assert.deepEqual(calcularEstadoActividades([], 100, true), { activa: 0, focos: [], pasadas: [] });
});

test('la siguiente sección entra cuando la última actividad alcanza la guía de foco', () => {
  assert.equal(calcularReservaSalida(900, 450, 200), 350);
  assert.equal(calcularReservaSalida(844, 469, 86), 332);
  assert.equal(calcularReservaSalida(568, 550, 80), 0);
});

test('al detenerse la lista el foco avanza hasta la última actividad y se revierte al subir', () => {
  assert.equal(calcularGuiaSalida(450, 350, 450), 450);
  assert.equal(calcularGuiaSalida(450, 350, 350), 450);
  assert.equal(calcularGuiaSalida(450, 350, 175), 625);
  assert.equal(calcularGuiaSalida(450, 350, 0), 800);
  assert.equal(calcularGuiaSalida(450, 350, -40), 800);
  assert.equal(calcularGuiaSalida(450, 350, -40, 760), 760);
  assert.equal(calcularGuiaSalida(450, 350, 175), 625);
  assert.equal(calcularGuiaSalida(450, 0, 0), 450);
});

test('la última fila sube una fila más sin consumir más recorrido del disponible', () => {
  assert.equal(calcularAjusteFinal(350, 200), 200);
  assert.equal(calcularAjusteFinal(332, 86), 86);
  assert.equal(calcularAjusteFinal(40, 80), 40);
  assert.equal(calcularAjusteFinal(0, 80), 0);
});

test('el centrado acompaña la entrada del fondo y termina cuando llega arriba de la pantalla', () => {
  assert.equal(calcularProgresoCentrado(300, 300), 0);
  assert.equal(calcularProgresoCentrado(150, 300), .5);
  assert.equal(calcularProgresoCentrado(0, 300), 1);
  assert.equal(calcularProgresoCentrado(-200, 300), 1);
});

test('el centrado es reversible, suaviza los extremos y no se adelanta a la entrada', () => {
  assert.equal(calcularProgresoCentrado(400, 300), 0);
  assert.equal(calcularProgresoCentrado(225, 300), .15625);
  assert.equal(calcularProgresoCentrado(75, 300), .84375);
  assert.equal(calcularProgresoCentrado(225, 300), .15625);
});
