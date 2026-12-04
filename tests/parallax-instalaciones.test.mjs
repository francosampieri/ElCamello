import assert from 'node:assert/strict';
import { test } from 'node:test';
import { calcularParallaxFoto } from '../src/scripts/parallax-instalaciones.ts';

test('el parallax se equilibra en el centro y contramueve la imagen a ambos lados', () => {
  assert.deepEqual(calcularParallaxFoto(500, 400, 1000), { desplazamiento: 0, escala: 1.1, recorte: 1.38 });
  const izquierda = calcularParallaxFoto(150, 400, 1000);
  const derecha = calcularParallaxFoto(850, 400, 1000);
  assert.ok(Math.abs(izquierda.desplazamiento - 47.6) < 1e-10);
  assert.ok(Math.abs(derecha.desplazamiento + 47.6) < 1e-10);
});

test('el foco amplía únicamente cerca del centro y recupera el tamaño al salir', () => {
  assert.equal(calcularParallaxFoto(500, 400, 1000).escala, 1.1);
  assert.equal(calcularParallaxFoto(-100, 400, 1000).escala, 1);
  const medio = calcularParallaxFoto(775, 400, 1000);
  assert.equal(medio.escala, 1.05);
  assert.equal(calcularParallaxFoto(225, 400, 1000).escala, medio.escala);
});

test('el desplazamiento está acotado al sobrante de imagen y no deja bordes vacíos', () => {
  for (const movil of [false, true]) {
    for (const ancho of [180, 320, 700]) {
      for (const centro of [-5000, 0, 500, 5000]) {
        const estado = calcularParallaxFoto(centro, ancho, 1000, movil);
        assert.ok(Math.abs(estado.desplazamiento) <= ancho * (estado.recorte - 1) / 2);
      }
    }
  }
});

test('celular reduce el movimiento y la ampliación sin cambiar el contrato de foco', () => {
  assert.deepEqual(calcularParallaxFoto(195, 300, 390, true), { desplazamiento: 0, escala: 1.07, recorte: 1.32 });
  assert.ok(Math.abs(calcularParallaxFoto(-1000, 300, 390, true).desplazamiento - 42) < 1e-10);
});

test('al cruzar el centro móvil hay un recorrido perceptible dentro del marco', () => {
  const entrada = calcularParallaxFoto(292.5, 300, 390, true);
  const salida = calcularParallaxFoto(97.5, 300, 390, true);
  assert.ok(Math.abs(entrada.desplazamiento + 21) < 1e-10);
  assert.ok(Math.abs(salida.desplazamiento - 21) < 1e-10);
  assert.ok(salida.desplazamiento - entrada.desplazamiento >= 40);
});

test('sin medidas disponibles no aplica transformaciones inválidas', () => {
  assert.deepEqual(calcularParallaxFoto(500, 0, 1000), { desplazamiento: 0, escala: 1, recorte: 1 });
  assert.deepEqual(calcularParallaxFoto(0, 300, 0), { desplazamiento: 0, escala: 1, recorte: 1 });
});
