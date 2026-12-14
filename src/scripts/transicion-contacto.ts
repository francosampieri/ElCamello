import { prepararPunchContacto, prepararPunchUbicacion } from './punch-aparicion.ts';

const limitar = (valor: number) => Math.max(0, Math.min(1, valor));

export function calcularTransicionContacto(avance: number, altura: number) {
  if (!Number.isFinite(avance) || !Number.isFinite(altura) || altura <= 0) return { cobertura: 0, aparicion: 0 };
  return {
    cobertura: limitar(avance / (altura * .9)),
    aparicion: limitar((avance - altura * 1.05) / (altura * .65)),
  };
}

export function estadoPunchContacto(activo: boolean, cobertura: number, aparicion: number) {
  return aparicion > 0 || (activo && cobertura > .005);
}

export function conectarTransicionContacto(recorrido: HTMLElement) {
  const ubicacion = recorrido.querySelector<HTMLElement>('#ubicacion');
  const contacto = recorrido.querySelector<HTMLElement>('[data-contacto-transicion]');
  const ancla = recorrido.querySelector<HTMLElement>('[data-ancla-contacto]');
  if (!ubicacion || !ancla) return;
  prepararPunchUbicacion(ubicacion);
  if (!contacto) return;
  const punch = prepararPunchContacto(contacto);
  const reducido = matchMedia('(prefers-reduced-motion: reduce)');
  let cuadro = 0;
  let inicio = true;
  let punchActivo = false;

  function actualizar() {
    cuadro = 0;
    if (!recorrido || !ubicacion || !contacto) return;
    if (!recorrido.hasAttribute('data-animado')) {
      punch.mostrarVisibles();
      return;
    }
    const alto = innerHeight;
    const tope = Math.min(0, alto - ubicacion.offsetHeight);
    const avance = Math.max(0, tope - recorrido.getBoundingClientRect().top);
    const { cobertura, aparicion } = calcularTransicionContacto(avance, alto);
    recorrido.style.setProperty('--cobertura', String(cobertura));
    recorrido.style.setProperty('--aparicion', String(aparicion));
    const siguiente = estadoPunchContacto(punchActivo, cobertura, aparicion);
    if (siguiente !== punchActivo) {
      punchActivo = siguiente;
      contacto.toggleAttribute('data-punch-contacto-activo', punchActivo);
      if (punchActivo) punch.mostrar();
      else punch.reiniciar();
    }
    contacto.inert = !punchActivo || cobertura < .99;
    ubicacion.inert = cobertura > .01;
  }

  function solicitar() {
    if (!cuadro) cuadro = requestAnimationFrame(actualizar);
  }

  function medir() {
    if (!recorrido || !ubicacion || !contacto || !ancla) return;
    recorrido.removeAttribute('data-animado');
    contacto.inert = false;
    ubicacion.inert = false;
    ancla.removeAttribute('id');
    contacto.id = 'consulta';
    if (!reducido.matches && contacto.offsetHeight <= innerHeight) {
      const altoEscena = Math.max(innerHeight, ubicacion.offsetHeight);
      recorrido.style.setProperty('--alto-escena', `${altoEscena}px`);
      recorrido.style.setProperty('--tope-escena', `${Math.min(0, innerHeight - altoEscena)}px`);
      recorrido.style.setProperty('--inicio-visible', `${Math.max(0, altoEscena - innerHeight)}px`);
      contacto.removeAttribute('id');
      ancla.id = 'consulta';
      recorrido.setAttribute('data-animado', '');
      actualizar();
      if (inicio && location.hash === '#consulta') requestAnimationFrame(() => ancla.scrollIntoView());
    }
    inicio = false;
  }

  window.addEventListener('scroll', solicitar, { passive: true });
  window.addEventListener('llegada-navbar:posicionada', actualizar);
  window.addEventListener('resize', medir);
  reducido.addEventListener('change', medir);
  const observador = new IntersectionObserver(entradas => {
    if (!recorrido.hasAttribute('data-animado') && entradas.some(entrada => entrada.isIntersecting)) punch.mostrarVisibles();
  }, { threshold: .1 });
  observador.observe(contacto);
  document.fonts.ready.then(medir);
  medir();
  addEventListener('pagehide', evento => {
    if (evento.persisted) return;
    removeEventListener('scroll', solicitar);
    removeEventListener('llegada-navbar:posicionada', actualizar);
    removeEventListener('resize', medir);
    reducido.removeEventListener('change', medir);
    observador.disconnect();
    cancelAnimationFrame(cuadro);
  });
}
