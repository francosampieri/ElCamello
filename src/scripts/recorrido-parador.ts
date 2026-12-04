import { calcularParallaxFoto } from './parallax-instalaciones.ts';

const limitar = (valor: number, maximo = 1) => Math.min(maximo, Math.max(0, valor));

export function calcularTrasladoTitulos(foco: number, altoRenglon: number, distanciaMaxima: number, renglonFoco: number) {
  return -limitar((foco - renglonFoco) * altoRenglon, distanciaMaxima) || 0;
}

export function calcularProgresoCentrado(posicionSuperior: number, tramo: number) {
  const avance = limitar(1 - posicionSuperior / tramo);
  return avance * avance * (3 - 2 * avance);
}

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
  const fotosInstalaciones = Array.from(raiz.querySelectorAll<HTMLElement>('[data-foto-instalacion]'));
  const marcosInstalaciones = fotosInstalaciones.flatMap(figura => {
    const base = figura.querySelector<HTMLElement>('[data-base-instalacion]');
    const marco = figura.querySelector<HTMLElement>('[data-marco-parallax]');
    const imagen = figura.querySelector<HTMLImageElement>('[data-imagen-parallax]');
    return base && marco && imagen ? [{ figura, base, marco, imagen, sizesOriginal: imagen.sizes }] : [];
  });

  if (!actividades || !escena || !instalaciones || !ventana || !pista || !ventanaTitulos || !lista || fotos.length < 2 || fotos.length !== titulos.length) return;

  const alturaSuficiente = matchMedia('(min-height: 28rem)');
  const movimientoReducido = matchMedia('(prefers-reduced-motion: reduce)');
  let fotoActiva = 0;
  let distanciaActividades = 0;
  let distanciaInstalaciones = 0;
  let altoTitulo = 0;
  let renglonFoco = 1;
  let distanciaTitulos = 0;
  let avanceAnterior = -1;
  let trasladoAnterior = -1;
  let centrarInstalaciones = false;
  let tramoCentrado = 1;
  let centradoAnterior = -1;
  let parallaxActivo = false;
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
        lista.style.transform = `translate3d(0, ${calcularTrasladoTitulos(foco, altoTitulo, distanciaTitulos, renglonFoco)}px, 0)`;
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
        foto.imagen.style.transform = `translate3d(${estado.desplazamiento}px, 0, 0) scale(${estado.recorte})`;
        foto.figura.style.setProperty('--bajada-rotulo-parallax', `${alto * (estado.escala - 1) / 2}px`);
        foto.figura.style.setProperty('--expansion-marco-x', `${ancho * (estado.escala - 1) / 2}px`);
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

    // El encuadre y el contenido determinan el alto real de la escena.
    // Medirlo evita recortes y conserva toda la distancia del recorrido.
    actividades.style.setProperty('--alto-escena', `${escena.offsetHeight}px`);
    distanciaActividades = Math.max(0, actividades.offsetHeight - escena.offsetHeight);
    altoTitulo = titulos[0].getBoundingClientRect().height;
    renglonFoco = Number.parseFloat(getComputedStyle(ventanaTitulos).getPropertyValue('--renglon-foco')) || 1;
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
  const observador = new ResizeObserver(medir);
  observador.observe(ventana);
  observador.observe(pista);
  for (const foto of fotosInstalaciones) observador.observe(foto);
  medir();
}
