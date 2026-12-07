type Foto = HTMLImageElement;
type Columna = {
  tira: HTMLElement;
  origen: number;
  velocidad: number;
  avance: number;
  primeraFila: number;
};

const modulo = (valor: number, longitud: number) => ((valor % longitud) + longitud) % longitud;

function asignarFoto(celda: HTMLElement, origen: Foto) {
  const imagen = celda.firstElementChild as HTMLImageElement;
  imagen.sizes = origen.sizes;
  imagen.srcset = origen.srcset;
  imagen.src = origen.getAttribute('src') ?? '';
  imagen.style.objectPosition = origen.style.objectPosition;
  celda.removeAttribute('data-destacada');
}

function crearCelda(origen: Foto) {
  const celda = document.createElement('div');
  celda.className = 'foto-muro';
  const imagen = new Image();
  imagen.alt = '';
  imagen.decoding = 'async';
  imagen.loading = 'lazy';
  imagen.draggable = false;
  celda.append(imagen);
  asignarFoto(celda, origen);
  return celda;
}

export function prepararMuro(galeria: HTMLElement) {
  const escena = galeria.querySelector<HTMLElement>('[data-escena-muro]');
  const plano = galeria.querySelector<HTMLElement>('[data-plano-muro]');
  const fotos = Array.from(galeria.querySelectorAll<HTMLImageElement>('[data-fotos-muro] img'));
  if (!escena || !plano || !fotos.length) return;

  const preferencia = matchMedia('(prefers-reduced-motion: reduce)');
  const velocidades = [28, -36, 42, -30, 33];
  let columnas: Columna[] = [];
  let salto = 0;
  let pasoCatalogo = 1;
  let enVista = false;
  let cuadro = 0;
  let instanteAnterior = 0;
  let destacada: Element | null = null;
  let columnaDetenida: HTMLElement | null = null;
  let puntoMouse: { x: number; y: number } | null = null;

  const fotoEn = (columna: Columna, fila: number) => fotos[modulo(columna.origen + fila * pasoCatalogo, fotos.length)];

  function acomodar() {
    if (!escena || !plano || escena.hidden) return;
    const ancho = escena.clientWidth;
    const cantidad = ancho < 720 ? 3 : ancho < 1000 ? 4 : 5;
    pasoCatalogo = fotos.length <= cantidad ? 1 : cantidad;
    plano.style.setProperty('--columnas', String(cantidad));
    puntoMouse = null;
    columnaDetenida = null;
    liberarPlano();
    resaltar(null);
    plano.replaceChildren();
    columnas = velocidades.slice(0, cantidad).map((velocidad, origen) => {
      const tira = document.createElement('div');
      tira.className = 'columna-muro';
      tira.append(crearCelda(fotos[origen % fotos.length]));
      plano.append(tira);
      return { tira, origen, velocidad, avance: (origen * .37) % 1, primeraFila: 0 };
    });
    salto = (columnas[0].tira.firstElementChild as HTMLElement).offsetHeight;
    const filas = Math.ceil(plano.clientHeight / salto) + 2;
    for (const columna of columnas) {
      for (let fila = 1; fila < filas; fila++) columna.tira.append(crearCelda(fotoEn(columna, fila)));
      columna.tira.style.transform = `translate3d(0, ${-columna.avance * salto}px, 0)`;
    }
  }

  function avanzar(columna: Columna, intervalo: number) {
    const { tira } = columna;
    columna.avance += intervalo * columna.velocidad / salto;
    const fila = Math.floor(columna.avance);
    if (fila > columna.primeraFila) {
      const celda = tira.firstElementChild as HTMLElement;
      asignarFoto(celda, fotoEn(columna, fila + tira.childElementCount - 1));
      tira.append(celda);
    } else if (fila < columna.primeraFila) {
      const celda = tira.lastElementChild as HTMLElement;
      asignarFoto(celda, fotoEn(columna, fila));
      tira.prepend(celda);
    }
    columna.primeraFila = fila;
    tira.style.transform = `translate3d(0, ${(fila - columna.avance) * salto}px, 0)`;
  }

  function animar(instante: number) {
    const intervalo = instanteAnterior ? Math.min((instante - instanteAnterior) / 1000, .05) : 0;
    instanteAnterior = instante;
    if (puntoMouse) actualizarMouse(puntoMouse.x, puntoMouse.y);
    for (const columna of columnas) {
      if (columna.tira !== columnaDetenida) avanzar(columna, intervalo);
    }
    cuadro = requestAnimationFrame(animar);
  }

  function sincronizarMovimiento() {
    if (!preferencia.matches && enVista && !document.hidden) {
      if (!cuadro) cuadro = requestAnimationFrame(animar);
    } else {
      cancelAnimationFrame(cuadro);
      instanteAnterior = cuadro = 0;
    }
  }

  function cambiarVista() {
    if (!escena) return;
    escena.hidden = preferencia.matches;
    galeria.toggleAttribute('data-muro-activo', !escena.hidden);
    sincronizarMovimiento();
  }

  function resaltar(foto: Element | null) {
    if (foto === destacada) return;
    destacada?.removeAttribute('data-destacada');
    destacada = foto;
    destacada?.setAttribute('data-destacada', '');
  }

  function liberarPlano() {
    plano?.style.removeProperty('transform');
    plano?.style.removeProperty('transition');
  }

  function dentroDeDestacada(x: number, y: number, margen: number) {
    const rect = destacada?.querySelector('img')?.getBoundingClientRect();
    return Boolean(rect && x >= rect.left - margen && x <= rect.right + margen && y >= rect.top - margen && y <= rect.bottom + margen);
  }

  function fotoEnPunto(x: number, y: number) {
    return document.elementFromPoint(x, y)?.closest('.foto-muro') ?? null;
  }

  function actualizarMouse(x: number, y: number) {
    if (!plano) return;
    const foto = dentroDeDestacada(x, y, 12) ? destacada : fotoEnPunto(x, y);
    if (foto && !columnaDetenida) {
      // Detiene la transición del plano donde se encuentra para que no se desplace bajo el cursor.
      const matriz = getComputedStyle(plano).transform;
      plano.style.transition = 'none';
      plano.style.transform = matriz;
    } else if (!foto && columnaDetenida) {
      liberarPlano();
    }
    columnaDetenida = foto?.closest<HTMLElement>('.columna-muro') ?? null;
    resaltar(foto);
  }

  cambiarVista();
  new ResizeObserver(acomodar).observe(escena);
  new IntersectionObserver(([entrada]) => {
    enVista = entrada.isIntersecting;
    sincronizarMovimiento();
  }).observe(escena);
  document.addEventListener('visibilitychange', sincronizarMovimiento);
  preferencia.addEventListener('change', cambiarVista);
  escena.addEventListener('pointermove', evento => {
    if (evento.pointerType !== 'mouse') return;
    puntoMouse = { x: evento.clientX, y: evento.clientY };
    actualizarMouse(evento.clientX, evento.clientY);
    const limites = escena.getBoundingClientRect();
    plano.style.setProperty('--giro-x', `${(0.5 - (evento.clientY - limites.top) / limites.height) * 6}deg`);
    plano.style.setProperty('--giro-y', `${((evento.clientX - limites.left) / limites.width - 0.5) * 8}deg`);
  });
  escena.addEventListener('pointerleave', evento => {
    if (evento.pointerType !== 'mouse') return;
    puntoMouse = null;
    columnaDetenida = null;
    liberarPlano();
    resaltar(null);
    plano.style.removeProperty('--giro-x');
    plano.style.removeProperty('--giro-y');
  });
  escena.addEventListener('pointerup', evento => {
    if (evento.pointerType === 'mouse') return;
    const foto = dentroDeDestacada(evento.clientX, evento.clientY, 0) ? destacada : fotoEnPunto(evento.clientX, evento.clientY);
    const elegida = destacada === foto ? null : foto;
    puntoMouse = null;
    liberarPlano();
    columnaDetenida = elegida?.closest<HTMLElement>('.columna-muro') ?? null;
    resaltar(elegida);
  });
}
