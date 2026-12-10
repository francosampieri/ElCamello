import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calcularApilado, calcularVisibilidadBoton, calcularEntradaPrimera, calcularIntervaloMovil } from '../src/scripts/pila-propuestas.ts';

const alturas = [600, 600, 600];

test('la tarjeta siguiente espera fuera de pantalla hasta que la anterior se fija', () => {
  assert.equal(calcularIntervaloMovil(844, 93, 420, 36), 295);
  assert.equal(calcularIntervaloMovil(568, 100, 450, 36), 0);
  assert.equal(calcularIntervaloMovil(844, 105, 420, 24), 295);
});

test('la primera tarjeta espera a que asome la sección y extiende la entrada hasta antes del sticky', () => {
  assert.equal(calcularEntradaPrimera(900, 900, 690, 120), 120);
  assert.equal(calcularEntradaPrimera(792, 900, 690, 120), 120);
  assert.equal(calcularEntradaPrimera(396, 900, 690, 120), 60);
  assert.ok(calcularEntradaPrimera(210, 900, 690, 120) > 0);
  assert.equal(calcularEntradaPrimera(0, 900, 690, 120), 0);
  assert.equal(calcularEntradaPrimera(396, 900, 690, 120), 60);
});

test('la entrada se adapta a la escena móvil y no desplaza elementos sin geometría válida', () => {
  assert.equal(calcularEntradaPrimera(844, 844, 493, 72), 72);
  assert.equal(calcularEntradaPrimera(760, 844, 493, 72), 72);
  assert.ok(Math.abs(calcularEntradaPrimera(446.92, 844, 493, 72) - 36) < .001);
  assert.equal(calcularEntradaPrimera(150, 844, 493, 72), 0);
  assert.equal(calcularEntradaPrimera(0, 0, 493, 72), 0);
  assert.equal(calcularEntradaPrimera(400, 844, 0, 72), 0);
});

test('el botón exterior se apaga antes de que la próxima tarjeta lo alcance', () => {
  assert.equal(calcularVisibilidadBoton(100, 100, 600, 500, true), 1);
  assert.equal(calcularVisibilidadBoton(100, 100, 508, 500, true), 0);
  assert.equal(calcularVisibilidadBoton(100, 100, 536, 500, true), .5);
});

test('el siguiente botón aparece al acomodarse y el último permanece disponible', () => {
  assert.equal(calcularVisibilidadBoton(200, 100, undefined, 600, false), 0);
  assert.equal(calcularVisibilidadBoton(128, 100, undefined, 600, false), .5);
  assert.equal(calcularVisibilidadBoton(100, 100, undefined, 600, false), 1);
});

test('antes de superponerse, las propuestas conservan su tamaño y luz', () => {
  assert.deepEqual(calcularApilado([220, 940, 1660], alturas, 220, 18), [
    { escala: 1, oscuridad: 0 }, { escala: 1, oscuridad: 0 }, { escala: 1, oscuridad: 0 },
  ]);
});

test('al entrar la segunda tarjeta, solo se reduce y oscurece la anterior', () => {
  const [primera, segunda, tercera] = calcularApilado([220, 529, 1249], alturas, 220, 18);
  assert.equal(primera.escala, .975);
  assert.ok(Math.abs(primera.oscuridad - (1 - Math.sqrt(.8))) < 1e-12);
  assert.deepEqual([segunda, tercera], [{ escala: 1, oscuridad: 0 }, { escala: 1, oscuridad: 0 }]);
});

test('la última tarjeta queda completa delante de las otras dos', () => {
  const estados = calcularApilado([220, 238, 256], alturas, 220, 18);
  assert.deepEqual(estados.map(e => e.escala), [.9, .95, 1]);
  assert.ok(Math.abs(estados[0].oscuridad - .36) < 1e-12);
  assert.ok(Math.abs(estados[1].oscuridad - .2) < 1e-12);
  assert.equal(estados[2].oscuridad, 0);
});

test('la cobertura parcial se acumula y se revierte al subir', () => {
  const mitad = calcularApilado([220, 238, 547], alturas, 220, 18);
  assert.deepEqual(mitad.map(e => e.escala), [.925, .975, 1]);
  calcularApilado([220, 238, 256], alturas, 220, 18);
  assert.deepEqual(calcularApilado([220, 238, 547], alturas, 220, 18), mitad);
  assert.deepEqual(calcularApilado([220, 940, 1660], alturas, 220, 18).map(e => e.escala), [1, 1, 1]);
});

test('una pila vacía, una sola tarjeta y alturas aún no medidas no generan transformaciones inválidas', () => {
  assert.deepEqual(calcularApilado([], [], 100), []);
  assert.deepEqual(calcularApilado([100], [0], 100), [{ escala: 1, oscuridad: 0 }]);
  assert.deepEqual(calcularApilado([100, 118], [0, 0], 100, 18), [{ escala: 1, oscuridad: 0 }, { escala: 1, oscuridad: 0 }]);
});

test('la reducción tiene un límite aunque se agreguen más propuestas', () => {
  const estados = calcularApilado([100, 118, 136, 154, 172, 190, 208], Array(7).fill(600), 100, 18);
  assert.equal(estados[0].escala, .8);
  assert.deepEqual(estados.at(-1), { escala: 1, oscuridad: 0 });
  assert.ok(Math.abs(estados[0].oscuridad - (1 - .8 ** 6)) < 1e-12);
});
