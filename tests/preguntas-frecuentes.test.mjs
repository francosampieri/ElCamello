import assert from 'node:assert/strict';
import { test } from 'node:test';
import { conectarPreguntasFrecuentes } from '../src/scripts/preguntas-frecuentes.ts';

function preparar(t, reducido) {
  const originales = new Map();
  for (const [nombre, valor] of Object.entries({
    matchMedia: () => ({ matches: reducido }),
    getComputedStyle: () => ({ opacity: '1' }),
  })) {
    originales.set(nombre, Object.getOwnPropertyDescriptor(globalThis, nombre));
    Object.defineProperty(globalThis, nombre, { configurable: true, writable: true, value: valor });
  }
  t.after(() => originales.forEach((descriptor, nombre) => descriptor ? Object.defineProperty(globalThis, nombre, descriptor) : delete globalThis[nombre]));
  const animaciones = [];
  const animar = () => {
    const animacion = { finished: Promise.resolve(), cancelada: false, cancel() { this.cancelada = true; } };
    animaciones.push(animacion);
    return animacion;
  };
  function panel(indice) {
    const resumen = new EventTarget();
    const respuesta = { scrollHeight: 50, getBoundingClientRect: () => ({ height: 50 }), animate: animar };
    const atributos = new Set();
    const pregunta = {
      open: false, animate: animar,
      querySelector: selector => selector === 'summary' ? resumen : respuesta,
      removeAttribute: nombre => atributos.delete(nombre),
      hasAttribute: nombre => atributos.has(nombre),
      toggleAttribute: (nombre, activo) => activo ? atributos.add(nombre) : atributos.delete(nombre),
    };
    return { id: `panel-${indice}`, pregunta, resumen, hidden: false, inert: false,
      setAttribute() {}, querySelectorAll: () => [pregunta] };
  }
  const paneles = [panel(0), panel(1)];
  const botones = paneles.map((_, indice) => Object.assign(new EventTarget(), { id: `tab-${indice}`, setAttribute() {}, focus() {} }));
  const lista = { hidden: true, querySelectorAll: () => botones };
  const raiz = { dataset: {}, querySelectorAll: selector => selector === '[data-faq-panel]' ? paneles : [], querySelector: () => lista };
  conectarPreguntasFrecuentes(raiz);
  return { paneles, botones, animaciones };
}

for (const reducido of [true, false]) {
  test(`las preguntas se cierran al regresar a una categoría (movimiento reducido: ${reducido})`, async t => {
    const { paneles, botones, animaciones } = preparar(t, reducido);
    paneles[0].resumen.dispatchEvent(new Event('click', { cancelable: true }));
    assert.equal(paneles[0].pregunta.open, true);
    const animacionRespuesta = animaciones[0];
    botones[1].dispatchEvent(new Event('click'));
    await new Promise(resolve => setImmediate(resolve));
    botones[0].dispatchEvent(new Event('click'));
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(paneles[0].hidden, false);
    assert.equal(paneles[0].pregunta.open, false);
    if (animacionRespuesta) {
      assert.equal(animacionRespuesta.cancelada, true);
      animacionRespuesta.onfinish?.();
      assert.equal(paneles[0].pregunta.open, false);
    }
  });
}
