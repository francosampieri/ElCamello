const reducido = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
const sincronizarVisibilidad = () => document.documentElement.toggleAttribute('data-punch-pausado', document.hidden);
if (typeof document !== 'undefined') {
  document.addEventListener('visibilitychange', sincronizarVisibilidad);
  sincronizarVisibilidad();
}

export function elementoEnPantalla(elemento: HTMLElement) {
  const rect = elemento.getBoundingClientRect();
  // Un elemento aún en escala cero conserva el centro de su caja original.
  const alto = rect.height || elemento.offsetHeight;
  const ancho = rect.width || elemento.offsetWidth;
  const arriba = rect.height ? rect.top : rect.top - alto / 2;
  const izquierda = rect.width ? rect.left : rect.left - ancho / 2;
  return arriba < innerHeight && arriba + alto > 0 && izquierda < innerWidth && izquierda + ancho > 0;
}

export function completarPunch(elemento: HTMLElement) {
  for (const animacion of elemento.getAnimations({ subtree: true })) {
    if ('animationName' in animacion && animacion.animationName === 'aparicion-punch') animacion.cancel();
  }
  elemento.removeAttribute('data-punch-animando');
  elemento.setAttribute('data-punch-listo', '');
  if (elemento.hasAttribute('data-punch-mapa')) elemento.inert = false;
}

function prepararTitulo(titulo: HTMLElement) {
  if (titulo.hasAttribute('data-punch-preparado')) return;
  const texto = titulo.textContent?.trim() ?? '';
  titulo.setAttribute('aria-label', texto);
  let indice = 0;
  const partes = texto.split(/\s+/).flatMap((palabra, posicion) => {
    const grupo = document.createElement('span');
    grupo.className = 'punch-palabra';
    grupo.setAttribute('aria-hidden', 'true');
    for (const caracter of palabra) {
      const letra = document.createElement('span');
      letra.className = 'punch-letra';
      letra.style.setProperty('--orden-punch', String(indice++));
      letra.textContent = caracter;
      grupo.append(letra);
    }
    return posicion ? [document.createTextNode(' '), grupo] : [grupo];
  });
  titulo.replaceChildren(...partes);
}

function preparar(elemento: HTMLElement) {
  if (elemento.hasAttribute('data-punch-titulo')) prepararTitulo(elemento);
  elemento.setAttribute('data-punch-preparado', '');
  if (elemento.hasAttribute('data-punch-mapa') && !elemento.hasAttribute('data-punch-listo') && !reducido()) elemento.inert = true;
}

function mostrar(elemento: HTMLElement) {
  if (elemento.hasAttribute('data-punch-listo')) return;
  if (document.documentElement.hasAttribute('data-llegada-navbar') && !elementoEnPantalla(elemento)) return;
  if (reducido() || document.documentElement.hasAttribute('data-llegada-navbar')) {
    completarPunch(elemento);
    return;
  }
  elemento.setAttribute('data-punch-listo', '');
  elemento.setAttribute('data-punch-animando', '');
  if (elemento.hasAttribute('data-punch-mapa')) {
    elemento.addEventListener('animationend', evento => {
      if (evento.target === elemento && evento.animationName === 'aparicion-punch') elemento.inert = false;
    }, { once: true });
  }
}

const UMBRAL_UBICACION = .9;

export function reiniciarPunchUbicacion(ubicacion: HTMLElement | null = document.getElementById('ubicacion')) {
  if (!ubicacion) return;
  const reducido = matchMedia('(prefers-reduced-motion: reduce)').matches;
  for (const elemento of ubicacion.querySelectorAll<HTMLElement>('[data-punch-elemento]')) {
    elemento.removeAttribute('data-punch-animando');
    elemento.removeAttribute('data-punch-listo');
    if (elemento.hasAttribute('data-punch-mapa') && !reducido) elemento.inert = true;
  }
}

export function prepararPunchUbicacion(ubicacion: HTMLElement) {
  const elementos = Array.from(ubicacion.querySelectorAll<HTMLElement>('[data-punch-elemento]'));
  elementos.forEach(preparar);
  const preferencia = matchMedia('(prefers-reduced-motion: reduce)');

  const cobertura = () => {
    if (!innerHeight) return 0;
    const { top, bottom } = ubicacion.getBoundingClientRect();
    return (Math.min(bottom, innerHeight) - Math.max(top, 0)) / innerHeight;
  };

  const visibles = () => {
    // Si se vuelve hacia arriba y Ubicación queda por debajo de la vista, la aparición se rearma.
    const { top } = ubicacion.getBoundingClientRect();
    if (!preferencia.matches && top >= innerHeight && elementos.some(elemento => elemento.hasAttribute('data-punch-listo'))) {
      reiniciarPunchUbicacion(ubicacion);
    }
    if (ubicacion.inert) return;
    const llegada = document.documentElement.dataset.llegadaNavbar;
    if (llegada && llegada !== '#ubicacion') return;
    // Al entrar con scroll, espera a que el fondo naranja cubra el 90 % de la vista.
    if (!llegada && cobertura() < UMBRAL_UBICACION) return;
    for (const elemento of elementos) {
      if (elemento.hasAttribute('data-punch-listo') || !elementoEnPantalla(elemento)) continue;
      mostrar(elemento);
    }
  };
  let cuadro = 0;
  const solicitar = () => { if (!cuadro) cuadro = requestAnimationFrame(() => { cuadro = 0; visibles(); }); };
  const observarInercia = new MutationObserver(solicitar);
  observarInercia.observe(ubicacion, { attributes: true, attributeFilter: ['inert'] });
  window.addEventListener('scroll', solicitar, { passive: true });
  window.addEventListener('resize', solicitar);
  const cambiarPreferencia = () => {
    if (!preferencia.matches) return;
    elementos.forEach(completarPunch);
  };
  preferencia.addEventListener('change', cambiarPreferencia);
  cambiarPreferencia();
  document.fonts.ready.then(solicitar);
  solicitar();
  addEventListener('pagehide', evento => {
    if (evento.persisted) return;
    removeEventListener('scroll', solicitar);
    removeEventListener('resize', solicitar);
    preferencia.removeEventListener('change', cambiarPreferencia);
    observarInercia.disconnect();
    cancelAnimationFrame(cuadro);
  });
}

export function prepararPunchContacto(contacto: HTMLElement) {
  const elementos = Array.from(contacto.querySelectorAll<HTMLElement>('[data-punch-elemento]'));
  elementos.forEach(preparar);
  return {
    mostrar: () => elementos.forEach(mostrar),
    mostrarVisibles: () => elementos.filter(elementoEnPantalla).forEach(mostrar),
    reiniciar: () => elementos.forEach(elemento => {
      elemento.removeAttribute('data-punch-animando');
      elemento.removeAttribute('data-punch-listo');
    }),
  };
}
