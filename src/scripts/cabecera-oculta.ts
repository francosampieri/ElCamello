// Navegación flotante de la página principal.
export function conectarCabeceraOculta(cabecera: HTMLElement) {
  const escritorio = matchMedia('(min-width: 45.001rem)');
  let referencia = window.scrollY;
  let cuadro = 0;
  let siguiendoEnlace = false;

  function actualizar() {
    cuadro = 0;
    const maximo = Math.max(0, document.documentElement.scrollHeight - innerHeight);
    const posicion = Math.max(0, Math.min(window.scrollY, maximo));
    const distancia = posicion - referencia;
    if (siguiendoEnlace || !escritorio.matches || posicion < 96 || cabecera.querySelector(':focus-visible')) {
      cabecera.removeAttribute('data-escondida');
      referencia = posicion;
      return;
    }
    // Acumula movimientos pequeños para evitar parpadeos con rueda o trackpad.
    if (Math.abs(distancia) < 8) return;
    cabecera.toggleAttribute('data-escondida', distancia > 0);
    referencia = posicion;
  }

  window.addEventListener('scroll', () => {
    if (!cuadro) cuadro = requestAnimationFrame(actualizar);
  }, { passive: true });
  cabecera.addEventListener('click', evento => {
    if (!(evento.target instanceof Element) || !evento.target.closest('a[data-destino]')) return;
    siguiendoEnlace = true;
    cabecera.removeAttribute('data-escondida');
    referencia = window.scrollY;
  }, { capture: true });

  // El scroll suave de un enlace no debe ocultar la barra. La próxima intención
  // manual devuelve el control, sin depender de cuánto tarde en llegar al destino.
  function reanudarScrollManual() {
    if (!siguiendoEnlace) return;
    siguiendoEnlace = false;
  }
  window.addEventListener('wheel', reanudarScrollManual, { passive: true });
  window.addEventListener('touchmove', reanudarScrollManual, { passive: true });
  window.addEventListener('keydown', evento => {
    if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(evento.key)) reanudarScrollManual();
  });
  window.addEventListener('pointerdown', evento => {
    if (evento.clientX >= document.documentElement.clientWidth) reanudarScrollManual();
  });
  escritorio.addEventListener('change', actualizar);
  cabecera.addEventListener('focusin', () => {
    if (cabecera.querySelector(':focus-visible')) cabecera.removeAttribute('data-escondida');
  });
}
