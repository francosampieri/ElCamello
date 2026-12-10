// Adaptación del apilado de React Bits: ScrollStack (David Haz).
// Fuente y licencia: pruebas/NOTICE-react-bits.txt.
export function calcularApilado(posiciones: readonly number[], alturas: readonly number[], tope: number, separacion = 18) {
  const profundidades = posiciones.map(() => 0);
  for (let siguiente = 1; siguiente < posiciones.length; siguiente++) {
    const alto = alturas[siguiente - 1] ?? 0;
    const inicio = tope + (siguiente - 1) * separacion + alto;
    const cobertura = Math.min(1, Math.max(0, (inicio - posiciones[siguiente]) / Math.max(1, alto - separacion)));
    for (let anterior = 0; anterior < siguiente; anterior++) profundidades[anterior] += cobertura;
  }
  return profundidades.map(profundidad => ({
    escala: Math.max(.8, 1 - profundidad * .05),
    oscuridad: 1 - .8 ** profundidad,
  }));
}

// El botón sale antes del contacto con la próxima foto y entra al fijar su tarjeta.
export function calcularVisibilidadBoton(posicion: number, tope: number, siguiente: number | undefined, limiteInferior: number, primera: boolean) {
  const suavizar = (valor: number) => {
    const progreso = Math.max(0, Math.min(1, valor));
    return progreso * progreso * (3 - 2 * progreso);
  };
  const entrada = primera ? 1 : suavizar((tope + 56 - posicion) / 56);
  const salida = siguiente === undefined ? 1 : suavizar((siguiente - limiteInferior - 8) / 56);
  return Math.min(entrada, salida);
}

// Espera a que asome el título y prolonga la subida sin añadir espacio al flujo.
export function calcularEntradaPrimera(topSeccion: number, altoVista: number, altoEscena: number, recorrido: number) {
  if (altoVista <= 0 || altoEscena <= 0 || recorrido <= 0) return 0;
  const inicio = altoVista * .88;
  const distancia = Math.min(altoEscena * 1.2, inicio);
  const progreso = Math.max(0, Math.min(1, (inicio - topSeccion) / distancia));
  return recorrido * (1 - progreso * progreso * (3 - 2 * progreso));
}

export function calcularIntervaloMovil(altoVista: number, tope: number, altoTarjeta: number, margen: number) {
  return Math.max(0, altoVista - tope - altoTarjeta - margen);
}

export function activarPilaPropuestas(seccion: HTMLElement) {
  const pila = seccion.querySelector<HTMLElement>('[data-pila]');
  const espacios = Array.from(seccion.querySelectorAll<HTMLElement>('[data-espacio-tarjeta]'));
  const intervalos = Array.from(seccion.querySelectorAll<HTMLElement>('[data-intervalo-pila]'));
  const tarjetas = espacios.map(espacio => espacio.querySelector<HTMLElement>('[data-tarjeta-pila]'));
  const acciones = espacios.map(espacio => espacio.querySelector<HTMLElement>('[data-accion-exterior]'));
  const encabezado = seccion.querySelector<HTMLElement>('.encabezado-pila');
  if (!pila || !espacios.length || tarjetas.some(tarjeta => !tarjeta)) return;
  const entradaInicial = seccion.hasAttribute('data-entrada-inicial');
  const reducirMovimiento = matchMedia('(prefers-reduced-motion: reduce)');
  const movil = matchMedia('(max-width: 42rem)');
  const cabecera = document.querySelector<HTMLElement>('[data-cabecera]');
  let cuadro = 0;
  let activo = false;
  let tope = 0;
  let separacion = 0;
  let alturas: number[] = [];
  let puntos: number[] = [];
  let altoEscena = 0;
  let recorridoInicial = 0;

  function dibujar() {
    cuadro = 0;
    if (!activo) return;
    const limites = seccion.getBoundingClientRect();
    if (limites.bottom < 0 || limites.top > innerHeight) return;
    if (entradaInicial) espacios[0].style.setProperty('--entrada-y', `${calcularEntradaPrimera(limites.top, innerHeight, altoEscena, recorridoInicial).toFixed(2)}px`);
    const posiciones = espacios.map(espacio => espacio.getBoundingClientRect().top);
    const ultimo = posiciones.length - 1;
    const salida = Math.min(0, posiciones[ultimo] - tope - ultimo * separacion);
    encabezado?.style.setProperty('--salida-titulo', `${salida.toFixed(2)}px`);
    const estados = calcularApilado(posiciones, alturas, tope, separacion);
    estados.forEach(({ escala, oscuridad }, indice) => {
      const tarjeta = tarjetas[indice]!;
      tarjeta.style.transform = `scale(${escala.toFixed(4)})`;
      tarjeta.style.setProperty('--oscuridad-pila', oscuridad.toFixed(3));
      const accion = acciones[indice];
      if (accion && movil.matches) {
        const limiteInferior = posiciones[indice] + accion.offsetTop + accion.offsetHeight;
        const visibilidad = calcularVisibilidadBoton(posiciones[indice], tope + indice * separacion, posiciones[indice + 1], limiteInferior, indice === 0);
        accion.style.setProperty('--visibilidad-boton', visibilidad.toFixed(3));
        const repliegue = (1 - escala) * tarjeta.offsetHeight;
        accion.style.setProperty('--repliegue-tarjeta', `${repliegue.toFixed(2)}px`);
        accion.toggleAttribute('data-sin-interaccion', visibilidad < .95);
      }
    });
  }
  function solicitarCuadro() {
    if (!cuadro) cuadro = requestAnimationFrame(dibujar);
  }
  function medir() {
    const altoCabecera = `${cabecera?.getBoundingClientRect().height ?? 0}px`;
    if (seccion.style.getPropertyValue('--alto-cabecera') !== altoCabecera) seccion.style.setProperty('--alto-cabecera', altoCabecera);
    activo = !reducirMovimiento.matches;
    seccion.toggleAttribute('data-pila-activa', activo);
    if (!activo) encabezado?.style.removeProperty('--salida-titulo');
    if (!activo || !movil.matches) acciones.forEach(accion => {
      accion?.style.removeProperty('--visibilidad-boton');
      accion?.style.removeProperty('--repliegue-tarjeta');
      accion?.removeAttribute('data-sin-interaccion');
    });
    intervalos.forEach((intervalo, indice) => {
      if (!activo || !movil.matches) {
        intervalo.style.removeProperty('min-height');
        return;
      }
      const anterior = espacios[indice];
      const estilo = getComputedStyle(anterior);
      const alto = calcularIntervaloMovil(innerHeight, parseFloat(estilo.top) || 0, anterior.offsetHeight, parseFloat(estilo.marginBottom) || 0);
      intervalo.style.minHeight = `${alto}px`;
    });
    if (!activo) {
      espacios[0].style.removeProperty('--entrada-y');
      tarjetas.forEach(tarjeta => {
        tarjeta!.style.removeProperty('transform');
        tarjeta!.style.removeProperty('--oscuridad-pila');
      });
      return;
    }
    tope = Number.parseFloat(getComputedStyle(espacios[0]).top);
    separacion = espacios[1] ? Number.parseFloat(getComputedStyle(espacios[1]).top) - tope : 0;
    alturas = espacios.map(espacio => espacio.offsetHeight);
    altoEscena = pila!.getBoundingClientRect().top - seccion.getBoundingClientRect().top + alturas[0];
    recorridoInicial = Math.min(120, tarjetas[0]!.offsetHeight * .2);
    let posicion = pila!.getBoundingClientRect().top + scrollY;
    puntos = espacios.map((espacio, indice) => {
      const punto = posicion - tope - indice * separacion;
      const intervalo = espacio.nextElementSibling;
      posicion += alturas[indice] + Number.parseFloat(getComputedStyle(espacio).marginBottom)
        + (intervalo instanceof HTMLElement && intervalo.hasAttribute('data-intervalo-pila') ? intervalo.offsetHeight : 0);
      return punto;
    });
    solicitarCuadro();
  }
  espacios.forEach((espacio, indice) => espacio.addEventListener('focusin', evento => {
    if (activo && evento.target instanceof HTMLElement && evento.target.matches(':focus-visible')) {
      window.scrollTo({ top: puntos[indice], behavior: 'instant' });
    }
  }));
  window.addEventListener('scroll', solicitarCuadro, { passive: true });
  window.addEventListener('resize', medir);
  reducirMovimiento.addEventListener('change', medir);
  const observador = new ResizeObserver(medir);
  observador.observe(seccion);
  observador.observe(pila);
  if (cabecera) observador.observe(cabecera);
  document.fonts.ready.then(medir);
  medir();
}
