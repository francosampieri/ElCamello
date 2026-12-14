const limitar = (valor: number) => Math.max(0, Math.min(1, valor));
const suavizar = (valor: number) => { const t = limitar(valor); return t * t * (3 - 2 * t); };

export function calcularTransicionPropuestas(avance: number, altura: number) {
  const progreso = Number.isFinite(avance) && Number.isFinite(altura) && altura > 0
    ? limitar(avance / (altura * 1.8)) : 0;
  return {
    entradas: [0, 2, 1].map(orden => suavizar((progreso - orden * .07) / .34)),
    salidas: [0, 1, 2].map(indice => suavizar((progreso - (.48 + indice * .05)) / (.52 - indice * .05))),
    mostrarDestino: progreso >= .45,
  };
}

export function conectarTransicionPropuestas(recorrido: HTMLElement) {
  const propuestas = document.querySelector<HTMLElement>('#propuestas[data-propuestas-pila]');
  const pila = propuestas?.querySelector<HTMLElement>('[data-pila]');
  const espacios = Array.from(propuestas?.querySelectorAll<HTMLElement>('[data-espacio-tarjeta]') ?? []);
  const destino = recorrido.querySelector<HTMLElement>('[data-destino-nosotros]');
  const nosotros = destino?.querySelector<HTMLElement>('section');
  const ancla = recorrido.querySelector<HTMLElement>('[data-ancla-nosotros]');
  const filas = Array.from(recorrido.querySelectorAll<HTMLElement>('[data-fila-pasaje]'));
  const bandas = filas.map(fila => fila.querySelector<HTMLElement>('[data-banda-pasaje]'));
  if (!propuestas || !pila || !espacios.length || !destino || !nosotros || !ancla || bandas.some(banda => !banda)) return;

  const reducido = matchMedia('(prefers-reduced-motion: reduce)');
  let cuadro = 0;
  let inicio = true;

  function actualizar() {
    cuadro = 0;
    if (!recorrido.hasAttribute('data-animado') || !destino) return;
    const { entradas, salidas, mostrarDestino } = calcularTransicionPropuestas(-recorrido.getBoundingClientRect().top, innerHeight);
    bandas.forEach((banda, indice) => { if (banda) banda.style.transform = `translateX(${(entradas[indice] * 1.6 - 1) * innerWidth}px)`; });
    filas.forEach((fila, indice) => { fila.style.transform = `translateX(${salidas[indice] * innerWidth * 3.05}px)`; });
    recorrido.style.setProperty('--ver-destino', mostrarDestino ? '1' : '0');
    destino.inert = !mostrarDestino;
  }

  function solicitar() { if (!cuadro) cuadro = requestAnimationFrame(actualizar); }

  function desactivar() {
    if (!propuestas || !destino || !nosotros || !ancla) return;
    recorrido.removeAttribute('data-animado');
    propuestas.removeAttribute('data-pasaje-activo');
    destino.inert = false;
    ancla.removeAttribute('id');
    nosotros.id = 'nosotros';
  }

  function medir() {
    if (!propuestas || !pila || !destino || !nosotros || !ancla) return;
    if (reducido.matches || !propuestas.hasAttribute('data-pila-activa')) {
      if (recorrido.hasAttribute('data-animado')) desactivar();
      return;
    }
    propuestas.setAttribute('data-pasaje-activo', '');
    let posicion = pila.getBoundingClientRect().top + scrollY;
    for (const espacio of espacios.slice(0, -1)) {
      const intervalo = espacio.nextElementSibling;
      posicion += espacio.offsetHeight + (parseFloat(getComputedStyle(espacio).marginBottom) || 0)
        + (intervalo instanceof HTMLElement && intervalo.hasAttribute('data-intervalo-pila') ? intervalo.offsetHeight : 0);
    }
    const ultima = espacios[espacios.length - 1];
    const inicioUltima = posicion - (parseFloat(getComputedStyle(ultima).top) || 0);
    const finPropuestas = propuestas.getBoundingClientRect().bottom + scrollY;
    const solapamiento = `${-Math.max(0, finPropuestas - inicioUltima)}px`;
    const altoDestino = `${Math.max(innerHeight, destino.offsetHeight)}px`;
    if (recorrido.style.getPropertyValue('--solapamiento') !== solapamiento) recorrido.style.setProperty('--solapamiento', solapamiento);
    if (recorrido.style.getPropertyValue('--alto-destino') !== altoDestino) recorrido.style.setProperty('--alto-destino', altoDestino);
    if (!recorrido.hasAttribute('data-animado')) {
      nosotros.removeAttribute('id');
      ancla.id = 'nosotros';
      recorrido.setAttribute('data-animado', '');
    }
    actualizar();
    if (inicio && location.hash === '#nosotros') requestAnimationFrame(() => ancla.scrollIntoView());
    inicio = false;
  }

  window.addEventListener('scroll', solicitar, { passive: true });
  window.addEventListener('llegada-navbar:posicionada', actualizar);
  window.addEventListener('resize', medir);
  reducido.addEventListener('change', medir);
  new ResizeObserver(medir).observe(pila);
  new MutationObserver(medir).observe(propuestas, { attributes: true, attributeFilter: ['data-pila-activa'] });
  document.fonts.ready.then(medir);
  medir();
}
