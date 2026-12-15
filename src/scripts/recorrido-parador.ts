import { calcularParallaxFoto } from './parallax-instalaciones.ts';

const limitar = (valor: number, maximo = 1) => Math.min(maximo, Math.max(0, valor));

export function calcularEstadoActividades(filas: readonly { centro: number; alto: number }[], guia: number, suavizar: boolean) {
  let activa = 0;
  let mejor = Infinity;
  const focos: number[] = [];
  const pasadas: boolean[] = [];
  filas.forEach(({ centro, alto }, indice) => {
    const distancia = alto > 0 ? (centro - guia) / alto : Infinity;
    const foco = limitar(1 - Math.abs(distancia));
    focos.push(suavizar ? foco * foco * (3 - 2 * foco) : foco);
    pasadas.push(distancia < 0);
    if (Math.abs(distancia) < mejor) { mejor = Math.abs(distancia); activa = indice; }
  });
  return { activa, focos, pasadas };
}

export function calcularProgresoCentrado(posicionSuperior: number, tramo: number) {
  const avance = limitar(1 - posicionSuperior / tramo);
  return avance * avance * (3 - 2 * avance);
}

export function calcularReservaSalida(altoVista: number, guia: number, altoUltimaFila: number) {
  return Math.max(0, altoVista - guia - altoUltimaFila / 2);
}

export function calcularAjusteFinal(reserva: number, altoUltimaFila: number) {
  return Math.min(Math.max(0, reserva), Math.max(0, altoUltimaFila));
}

export function calcularGuiaSalida(guia: number, reserva: number, distanciaHastaVista: number, centroUltima = Infinity) {
  const posicion = reserva > 0 ? guia + limitar(1 - distanciaHastaVista / reserva) * reserva : guia;
  return distanciaHastaVista <= 0 ? Math.min(posicion, centroUltima) : posicion;
}

function progreso(seccion: HTMLElement, escena: HTMLElement, distancia: number) {
  const tope = Number.parseFloat(getComputedStyle(escena).top) || 0;
  return limitar(tope - seccion.getBoundingClientRect().top, distancia);
}

export function activarRecorridoParador(raiz: HTMLElement) {
  const actividades = raiz.querySelector<HTMLElement>('[data-recorrido-actividades]');
  const escena = raiz.querySelector<HTMLElement>('[data-escena-actividades]');
  const marco = escena?.querySelector<HTMLElement>('.marco');
  const encabezado = raiz.querySelector<HTMLElement>('[data-encabezado-actividades]');
  const instalaciones = raiz.querySelector<HTMLElement>('[data-recorrido-instalaciones]');
  const ventana = raiz.querySelector<HTMLElement>('[data-ventana-instalaciones]');
  const pista = raiz.querySelector<HTMLElement>('[data-pista-instalaciones]');
  const fotos = Array.from(raiz.querySelectorAll<HTMLElement>('[data-foto-actividad]'));
  const titulos = Array.from(raiz.querySelectorAll<HTMLElement>('[data-titulo-actividad]'));
  const lista = raiz.querySelector<HTMLElement>('[data-lista-actividades]');
  const fotosInstalaciones = Array.from(raiz.querySelectorAll<HTMLElement>('[data-foto-instalacion]'));
  const marcosInstalaciones = fotosInstalaciones.flatMap(figura => {
    const base = figura.querySelector<HTMLElement>('[data-base-instalacion]');
    const marco = figura.querySelector<HTMLElement>('[data-marco-parallax]');
    const imagen = figura.querySelector<HTMLImageElement>('[data-imagen-parallax]');
    return base && marco && imagen ? [{ figura, base, marco, imagen, sizesOriginal: imagen.sizes }] : [];
  });

  if (!actividades || !escena || !marco || !encabezado || !instalaciones || !ventana || !pista || !lista || fotos.length < 2 || fotos.length !== titulos.length) return;

  const alturaSuficiente = matchMedia('(min-height: 28rem)');
  const movimientoReducido = matchMedia('(prefers-reduced-motion: reduce)');
  const pantallaMovil = matchMedia('(max-width: 36.875rem)');
  let fotoActiva = 0;
  let distanciaInstalaciones = 0;
  let trasladoAnterior = -1;
  let centrarInstalaciones = false;
  let tramoCentrado = 1;
  let centradoAnterior = -1;
  let parallaxActivo = false;
  let cuadro = 0;

  function dibujar() {
    cuadro = 0;
    if (!actividades || !escena || !marco || !encabezado || !instalaciones || !ventana || !pista || !lista) return;

    if (actividades.hasAttribute('data-animado')) {
      const movil = pantallaMovil.matches;
      const posicionSiguiente = instalaciones.getBoundingClientRect().top;
      let guia = innerHeight / 2;
      if (movil) {
        const limite = Math.min(innerHeight - 24, Math.max(0, marco.getBoundingClientRect().bottom + 18));
        const recorte = Math.min(lista.offsetHeight, Math.max(0, limite - lista.getBoundingClientRect().top));
        lista.style.clipPath = `inset(${recorte}px 0 0 0)`;
        guia = marco.getBoundingClientRect().bottom + (Number.parseFloat(getComputedStyle(lista).paddingTop) || 0) + titulos[0].offsetHeight / 2;
      } else {
        lista.style.removeProperty('clip-path');
      }
      const reserva = Number.parseFloat(actividades.style.getPropertyValue('--reserva-salida')) || 0;
      const ajusteFinal = Number.parseFloat(actividades.style.getPropertyValue('--ajuste-final')) || 0;
      const ultima = titulos[titulos.length - 1].getBoundingClientRect();
      guia = calcularGuiaSalida(guia, Math.max(0, reserva - ajusteFinal), posicionSiguiente - innerHeight, ultima.top + ultima.height / 2);
      const posicion = escena.getBoundingClientRect().top;
      const tope = Number.parseFloat(getComputedStyle(escena).top) || 0;
      encabezado.style.opacity = String(limitar((posicion - tope) / 60));
      const filas = titulos.map(titulo => {
        const rect = titulo.getBoundingClientRect();
        return { centro: rect.top + rect.height / 2, alto: rect.height };
      });
      const estado = calcularEstadoActividades(filas, guia, movil);
      titulos.forEach((titulo, indice) => {
        titulo.style.setProperty('--foco-titulo', String(estado.focos[indice]));
        titulo.toggleAttribute('data-pasada', estado.pasadas[indice]);
      });
      if (estado.activa !== fotoActiva) {
        fotos[fotoActiva]?.removeAttribute('data-activa');
        fotos[estado.activa]?.setAttribute('data-activa', '');
        fotoActiva = estado.activa;
      }
    }

    if (distanciaInstalaciones > 0) {
      const traslado = progreso(instalaciones, ventana, distanciaInstalaciones);
      if (traslado !== trasladoAnterior) {
        pista.style.transform = `translate3d(${-traslado}px, 0, 0)`;
        trasladoAnterior = traslado;
      }
    }

    if (centrarInstalaciones) {
      const avance = calcularProgresoCentrado(instalaciones.getBoundingClientRect().top, tramoCentrado);
      if (avance !== centradoAnterior) {
        instalaciones.style.setProperty('--avance-centrado', String(avance));
        centradoAnterior = avance;
      }
    }

    const limites = instalaciones.getBoundingClientRect();
    if (parallaxActivo && limites.top < innerHeight && limites.bottom > 0) {
      const movil = ventana.clientWidth <= 590;
      const anchoVista = document.documentElement.clientWidth;
      const estados = marcosInstalaciones.map(foto => {
        const rect = foto.base.getBoundingClientRect();
        return { foto, ancho: rect.width, alto: rect.height, estado: calcularParallaxFoto(rect.left + rect.width / 2, rect.width, anchoVista, movil) };
      });
      for (const { foto, ancho, alto, estado } of estados) {
        const sizes = `${Math.ceil(ancho * estado.recorte * (movil ? 1.07 : 1.1))}px`;
        if (foto.imagen.sizes !== sizes) foto.imagen.sizes = sizes;
        foto.marco.style.transform = `scale(${estado.escala})`;
        const desplazamiento = foto.figura.dataset.encuadre === 'izquierda'
          ? ancho * (estado.recorte - 1) / 2
          : estado.desplazamiento;
        foto.imagen.style.transform = `translate3d(${desplazamiento}px, 0, 0) scale(${estado.recorte})`;
        foto.figura.style.setProperty('--bajada-rotulo-parallax', `${alto * (estado.escala - 1) / 2}px`);
        foto.figura.style.setProperty('--expansion-marco-x', `${ancho * (estado.escala - 1) / 2}px`);
      }
    }
  }

  function solicitarCuadro() {
    if (!cuadro) cuadro = requestAnimationFrame(dibujar);
  }

  function medir() {
    if (!actividades || !escena || !marco || !encabezado || !instalaciones || !ventana || !pista || !lista) return;
    const animar = alturaSuficiente.matches && !movimientoReducido.matches;
    actividades.toggleAttribute('data-animado', animar);
    instalaciones.toggleAttribute('data-animado', animar);
    parallaxActivo = animar;
    instalaciones.toggleAttribute('data-parallax-activo', parallaxActivo);
    if (!parallaxActivo) {
      for (const foto of marcosInstalaciones) {
        foto.marco.style.removeProperty('transform');
        foto.imagen.style.removeProperty('transform');
        foto.figura.style.removeProperty('--bajada-rotulo-parallax');
        foto.figura.style.removeProperty('--expansion-marco-x');
        if (foto.imagen.sizes !== foto.sizesOriginal) foto.imagen.sizes = foto.sizesOriginal;
      }
    }

    centrarInstalaciones = animar && getComputedStyle(instalaciones).getPropertyValue('--centrado-reactivo').trim() === '1';
    tramoCentrado = window.innerHeight * .3;
    centradoAnterior = -1;
    for (const foto of fotosInstalaciones) {
      const base = foto.querySelector<HTMLElement>('[data-base-instalacion]');
      if (centrarInstalaciones && base) {
        const altoImagen = base.getBoundingClientRect().height;
        foto.style.setProperty('--alto-imagen', `${altoImagen}px`);
      } else {
        foto.style.removeProperty('--alto-imagen');
      }
    }
    if (!centrarInstalaciones) instalaciones.style.removeProperty('--avance-centrado');

    if (animar) {
      const altoFoto = `${marco.getBoundingClientRect().height}px`;
      if (escena.style.getPropertyValue('--alto-foto') !== altoFoto) escena.style.setProperty('--alto-foto', altoFoto);
      const altoUltimaFila = titulos[titulos.length - 1].getBoundingClientRect().height;
      const guiaSalida = pantallaMovil.matches
        ? (Number.parseFloat(getComputedStyle(escena).top) || 0) + marco.getBoundingClientRect().height
          + (Number.parseFloat(getComputedStyle(lista).paddingTop) || 0) + titulos[0].offsetHeight / 2
        : innerHeight / 2;
      const reservaSalida = calcularReservaSalida(innerHeight, guiaSalida, altoUltimaFila);
      const reserva = `${reservaSalida}px`;
      if (actividades.style.getPropertyValue('--reserva-salida') !== reserva) actividades.style.setProperty('--reserva-salida', reserva);
      const ajuste = `${calcularAjusteFinal(reservaSalida, altoUltimaFila)}px`;
      if (actividades.style.getPropertyValue('--ajuste-final') !== ajuste) actividades.style.setProperty('--ajuste-final', ajuste);
      const altoLista = `${lista.getBoundingClientRect().height}px`;
      if (actividades.style.getPropertyValue('--alto-lista') !== altoLista) actividades.style.setProperty('--alto-lista', altoLista);
    } else {
      escena.style.removeProperty('--alto-foto');
      actividades.style.removeProperty('--reserva-salida');
      actividades.style.removeProperty('--ajuste-final');
      actividades.style.removeProperty('--alto-lista');
      encabezado.style.removeProperty('opacity');
      lista.style.removeProperty('clip-path');
    }
    distanciaInstalaciones = instalaciones.hasAttribute('data-animado') ? Math.max(0, pista.scrollWidth - ventana.clientWidth) : 0;
    instalaciones.style.setProperty('--distancia-instalaciones', `${distanciaInstalaciones}px`);
    if (!distanciaInstalaciones) pista.style.removeProperty('transform');
    trasladoAnterior = -1;
    solicitarCuadro();
  }

  window.addEventListener('scroll', solicitarCuadro, { passive: true });
  window.addEventListener('resize', medir);
  movimientoReducido.addEventListener('change', medir);
  const observador = new ResizeObserver(medir);
  observador.observe(ventana);
  observador.observe(pista);
  observador.observe(marco);
  observador.observe(lista);
  for (const foto of fotosInstalaciones) observador.observe(foto);
  medir();
}
