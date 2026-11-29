const limitar = (valor: number, maximo = 1) => Math.min(maximo, Math.max(0, valor));

function progreso(seccion: HTMLElement, escena: HTMLElement, distancia: number) {
  const tope = Number.parseFloat(getComputedStyle(escena).top) || 0;
  return limitar(tope - seccion.getBoundingClientRect().top, distancia);
}

export function activarRecorridoParador(raiz: HTMLElement) {
  const actividades = raiz.querySelector<HTMLElement>('[data-recorrido-actividades]');
  const escena = raiz.querySelector<HTMLElement>('[data-escena-actividades]');
  const instalaciones = raiz.querySelector<HTMLElement>('[data-recorrido-instalaciones]');
  const ventana = raiz.querySelector<HTMLElement>('[data-ventana-instalaciones]');
  const pista = raiz.querySelector<HTMLElement>('[data-pista-instalaciones]');
  const fotos = Array.from(raiz.querySelectorAll<HTMLElement>('[data-foto-actividad]'));
  const titulos = Array.from(raiz.querySelectorAll<HTMLElement>('[data-titulo-actividad]'));
  const ventanaTitulos = raiz.querySelector<HTMLElement>('[data-ventana-titulos]');
  const lista = raiz.querySelector<HTMLElement>('[data-lista-actividades]');

  if (!actividades || !escena || !instalaciones || !ventana || !pista || !ventanaTitulos || !lista || fotos.length < 2 || fotos.length !== titulos.length) return;

  const alturaSuficiente = matchMedia('(min-height: 28rem)');
  const movimientoReducido = matchMedia('(prefers-reduced-motion: reduce)');
  let fotoActiva = 0;
  let distanciaActividades = 0;
  let distanciaInstalaciones = 0;
  let altoTitulo = 0;
  let distanciaTitulos = 0;
  let avanceAnterior = -1;
  let trasladoAnterior = -1;
  let cuadro = 0;

  function dibujar() {
    cuadro = 0;
    if (!actividades || !escena || !instalaciones || !ventana || !pista || !lista) return;

    if (distanciaActividades > 0) {
      const avance = progreso(actividades, escena, distanciaActividades) / distanciaActividades * (fotos.length - 1);
      if (avance !== avanceAnterior) {
        const siguiente = Math.round(avance);
        if (siguiente !== fotoActiva) {
          fotos[fotoActiva]?.removeAttribute('data-activa');
          fotos[siguiente]?.setAttribute('data-activa', '');
          fotoActiva = siguiente;
        }
        const paso = Math.floor(avance);
        const mezcla = limitar((avance - paso - .17) / .66);
        const foco = paso + mezcla * mezcla * (3 - 2 * mezcla);
        titulos.forEach((titulo, indice) => titulo.style.setProperty('--foco-titulo', String(limitar(1 - Math.abs(foco - indice)))));
        lista.style.transform = `translate3d(0, ${-limitar((foco - 1) * altoTitulo, distanciaTitulos)}px, 0)`;
        avanceAnterior = avance;
      }
    }

    if (distanciaInstalaciones > 0) {
      const traslado = progreso(instalaciones, ventana, distanciaInstalaciones);
      if (traslado !== trasladoAnterior) {
        pista.style.transform = `translate3d(${-traslado}px, 0, 0)`;
        trasladoAnterior = traslado;
      }
    }
  }

  function solicitarCuadro() {
    if (!cuadro) cuadro = requestAnimationFrame(dibujar);
  }

  function medir() {
    if (!actividades || !escena || !instalaciones || !ventana || !pista || !ventanaTitulos || !lista) return;
    const animar = alturaSuficiente.matches && !movimientoReducido.matches;
    actividades.toggleAttribute('data-animado', animar);
    instalaciones.toggleAttribute('data-animado', animar);

    distanciaActividades = Math.max(0, actividades.offsetHeight - escena.offsetHeight);
    altoTitulo = titulos[0].getBoundingClientRect().height;
    distanciaTitulos = Math.max(0, lista.scrollHeight - ventanaTitulos.clientHeight);
    distanciaInstalaciones = instalaciones.hasAttribute('data-animado') ? Math.max(0, pista.scrollWidth - ventana.clientWidth) : 0;
    instalaciones.style.setProperty('--distancia-instalaciones', `${distanciaInstalaciones}px`);
    if (!distanciaInstalaciones) pista.style.removeProperty('transform');
    if (!distanciaActividades) lista.style.removeProperty('transform');
    avanceAnterior = -1;
    trasladoAnterior = -1;
    solicitarCuadro();
  }

  window.addEventListener('scroll', solicitarCuadro, { passive: true });
  window.addEventListener('resize', medir);
  movimientoReducido.addEventListener('change', medir);
  new ResizeObserver(medir).observe(ventana);
  medir();
}
