import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calcularTransicionContacto, estadoPunchContacto } from '../src/scripts/transicion-contacto.ts';

test('el barrido cubre la vista antes de que aparezca Contacto y es reversible', () => {
  const altura = 800;
  assert.deepEqual(calcularTransicionContacto(0, altura), { cobertura: 0, aparicion: 0 });
  assert.deepEqual(calcularTransicionContacto(altura * .45, altura), { cobertura: .5, aparicion: 0 });
  assert.deepEqual(calcularTransicionContacto(altura * .9, altura), { cobertura: 1, aparicion: 0 });
  assert.deepEqual(calcularTransicionContacto(altura * 1.05, altura), { cobertura: 1, aparicion: 0 });
  const intermedio = calcularTransicionContacto(altura * 1.4, altura);
  assert.ok(intermedio.aparicion > 0 && intermedio.aparicion < 1);
  assert.deepEqual(calcularTransicionContacto(altura * 1.8, altura), { cobertura: 1, aparicion: 1 });
  assert.deepEqual(calcularTransicionContacto(altura * .45, altura), { cobertura: .5, aparicion: 0 });
  assert.deepEqual(calcularTransicionContacto(-100, altura), { cobertura: 0, aparicion: 0 });
  assert.deepEqual(calcularTransicionContacto(100, 0), { cobertura: 0, aparicion: 0 });
});

test('Punch de Contacto permanece al retroceder y se reinicia solo al salir', () => {
  assert.equal(estadoPunchContacto(false, 1, 0), false);
  assert.equal(estadoPunchContacto(false, 1, .1), true);
  assert.equal(estadoPunchContacto(true, 1, 0), true);
  assert.equal(estadoPunchContacto(true, .4, 0), true);
  assert.equal(estadoPunchContacto(true, 0, 0), false);
  assert.equal(estadoPunchContacto(true, .001, 0), false);
  assert.equal(estadoPunchContacto(false, 1, .1), true);
});
