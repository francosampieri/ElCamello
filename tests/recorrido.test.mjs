import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calcularProgresoCentrado, calcularTrasladoTitulos } from '../src/scripts/recorrido-parador.ts';

test('en móvil la lista espera hasta la tercera actividad y luego conserva el foco en el centro', () => {
  for (const [foco, esperado] of [[0, 0], [1, 0], [2, 0], [2.5, -25], [3, -50], [4, -100]]) {
    assert.equal(calcularTrasladoTitulos(foco, 50, 250, 2), esperado);
  }
});

test('el escritorio conserva su recorrido y los extremos no dejan huecos en la lista', () => {
  assert.equal(calcularTrasladoTitulos(1, 80, 480, 1), 0);
  assert.equal(calcularTrasladoTitulos(1.5, 80, 480, 1), -40);
  assert.equal(calcularTrasladoTitulos(9, 50, 250, 2), -250);
  assert.equal(calcularTrasladoTitulos(9, 50, 0, 2), 0);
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
