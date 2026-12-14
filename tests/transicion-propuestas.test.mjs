import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calcularTransicionPropuestas } from '../src/scripts/transicion-propuestas.ts';

test('las tres bandas entran y salen escalonadas y el cálculo es reversible', () => {
  const altura = 800;
  const inicio = calcularTransicionPropuestas(0, altura);
  assert.deepEqual(inicio.entradas, [0, 0, 0]);
  assert.deepEqual(inicio.salidas, [0, 0, 0]);
  assert.equal(inicio.mostrarDestino, false);
  const entrando = calcularTransicionPropuestas(altura * 1.8 * .2, altura);
  assert.ok(entrando.entradas[0] > entrando.entradas[2]);
  assert.ok(entrando.entradas[2] > entrando.entradas[1]);
  assert.equal(entrando.mostrarDestino, false);
  const cubierta = calcularTransicionPropuestas(altura * 1.8 * .5, altura);
  assert.deepEqual(cubierta.entradas, [1, 1, 1]);
  assert.equal(cubierta.mostrarDestino, true);
  const saliendo = calcularTransicionPropuestas(altura * 1.8 * .7, altura);
  assert.ok(saliendo.salidas[0] > saliendo.salidas[1]);
  assert.ok(saliendo.salidas[1] > saliendo.salidas[2]);
  const final = calcularTransicionPropuestas(altura * 1.8, altura);
  assert.deepEqual(final.salidas, [1, 1, 1]);
  assert.equal(final.mostrarDestino, true);
  assert.deepEqual(calcularTransicionPropuestas(altura * 1.8 * .2, altura), entrando);
  assert.deepEqual(calcularTransicionPropuestas(-20, altura), inicio);
  assert.deepEqual(calcularTransicionPropuestas(100, 0), inicio);
});
