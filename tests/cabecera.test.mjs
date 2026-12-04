import assert from 'node:assert/strict';
import { test } from 'node:test';
import { conectarCabeceraOculta } from '../src/scripts/cabecera-oculta.ts';

function preparar(t) {
  const anteriores = new Map();
  const poner = (nombre, valor) => {
    anteriores.set(nombre, Object.getOwnPropertyDescriptor(globalThis, nombre));
    Object.defineProperty(globalThis, nombre, { configurable: true, writable: true, value: valor });
  };
  t.after(() => {
    for (const [nombre, descriptor] of anteriores) {
      if (descriptor) Object.defineProperty(globalThis, nombre, descriptor);
      else delete globalThis[nombre];
    }
  });
  const ventana = new EventTarget();
  ventana.scrollY = 0;
  const pantalla = Object.assign(new EventTarget(), { matches: true });
  const atributos = new Set();
  const cabecera = Object.assign(new EventTarget(), {
    querySelector: () => null,
    removeAttribute: nombre => atributos.delete(nombre),
    toggleAttribute: (nombre, activo) => activo ? atributos.add(nombre) : atributos.delete(nombre),
  });
  class Elemento {
    closest() { return this; }
    getAttribute() { return '#propuestas'; }
  }
  let cuadro;
  poner('window', ventana);
  poner('document', { documentElement: { scrollHeight: 8000, clientWidth: 1440 } });
  poner('innerHeight', 900);
  poner('matchMedia', () => pantalla);
  poner('Element', Elemento);
  poner('requestAnimationFrame', callback => { cuadro = callback; return 1; });
  conectarCabeceraOculta(cabecera);
  return {
    oculta: () => atributos.has('data-escondida'),
    scroll(y, antesDelEvento = () => {}) {
      ventana.scrollY = y;
      antesDelEvento();
      ventana.dispatchEvent(new Event('scroll'));
      cuadro?.();
    },
    elegir() {
      const evento = new Event('click');
      Object.defineProperty(evento, 'target', { value: new Elemento() });
      cabecera.dispatchEvent(evento);
    },
    gesto(tipo, datos = {}) {
      const evento = new Event(tipo);
      for (const [clave, valor] of Object.entries(datos)) Object.defineProperty(evento, clave, { value: valor });
      ventana.dispatchEvent(evento);
    },
  };
}

test('el scroll de un enlace mantiene la barra visible hasta la siguiente rueda manual', t => {
  const nav = preparar(t);
  nav.elegir();
  nav.scroll(600);
  nav.scroll(1800);
  assert.equal(nav.oculta(), false);
  nav.gesto('wheel');
  nav.scroll(1900);
  assert.equal(nav.oculta(), true);
  nav.scroll(1700);
  assert.equal(nav.oculta(), false);
});

test('elegir otra sección vuelve a proteger la barra y el teclado o toque reanudan el scroll normal', t => {
  const nav = preparar(t);
  nav.scroll(500);
  assert.equal(nav.oculta(), true);
  nav.elegir();
  assert.equal(nav.oculta(), false);
  nav.scroll(1500);
  nav.gesto('keydown', { key: 'ArrowDown' });
  nav.scroll(1600);
  assert.equal(nav.oculta(), true);
  nav.elegir();
  nav.scroll(2000);
  nav.gesto('touchmove');
  nav.scroll(2100);
  assert.equal(nav.oculta(), true);
});

test('la rueda conserva la dirección si el navegador ya actualizó scrollY antes de entregarla', t => {
  const nav = preparar(t);
  nav.elegir();
  nav.scroll(1500);
  nav.scroll(1750, () => nav.gesto('wheel'));
  assert.equal(nav.oculta(), true);
});
