import { crearCortinaNavegacion } from './cortina-navegacion.ts';
import { finalizarLlegadaNavbar, iniciarLlegadaNavbar } from './llegada-navbar.ts';
import { reiniciarPunchUbicacion } from './punch-aparicion.ts';

const duracionGiro = 165;
const duracionCaminataScroll = 500;
const pausaEntreSaltos = 105;
const margenDeActivacion = 12;
type MovimientoCamello = 'quieto' | 'clic' | 'scroll';
const fotogramasPata = [
  { backgroundPositionX: '0%', offset: 0, easing: 'steps(1, end)' },
  { backgroundPositionX: '40%', offset: .5, easing: 'steps(1, end)' },
  { backgroundPositionX: '40%', offset: 1 },
];

function enlaceDe(destino: EventTarget | null) {
  return destino instanceof Element ? destino.closest<HTMLAnchorElement>('a[data-destino]') : null;
}

function conectarCamello(nav: HTMLElement, camello: HTMLElement, dibujo: HTMLElement, reducido: MediaQueryList) {
  let objetivo: number | undefined;
  let paseo: Animation | undefined;
  let pose: Animation | undefined;
  let mirando: HTMLAnchorElement | null = null;
  let apuntado: HTMLAnchorElement | null = null;
  nav.dataset.luzGestionada = '';

  function iluminar(destino?: HTMLElement) {
    nav.querySelectorAll<HTMLElement>('[data-luz]').forEach(enlace => enlace.removeAttribute('data-luz'));
    destino?.setAttribute('data-luz', '');
  }

  function soltarPose() {
    pose?.cancel();
    pose = undefined;
    mirando = null;
  }

  function reaccionar() {
    if (camello.hasAttribute('data-caminando')) return;
    const foco = document.activeElement;
    const enfocado = foco?.matches(':focus-visible') && nav.contains(foco) ? enlaceDe(foco) : null;
    const destino = apuntado ?? enfocado;
    if (!nav.clientWidth || !destino || destino.hasAttribute('aria-current') || reducido.matches || objetivo === undefined) {
      soltarPose();
      return;
    }
    if (mirando === destino) return;
    const centro = destino.offsetLeft + destino.offsetWidth / 2;
    if (centro === objetivo) return;

    soltarPose();
    mirando = destino;
    const lado = centro < objetivo ? 'izquierda' : 'derecha';
    const gira = lado !== (camello.dataset.hacia ?? 'derecha');
    camello.dataset.hacia = lado;
    pose = dibujo.animate(fotogramasPata, { duration: 330, delay: gira ? duracionGiro : 0, fill: 'both' });
  }

  function posicionar(movimiento: MovimientoCamello = 'quieto') {
    const destino = nav.querySelector<HTMLElement>('[aria-current]') ?? nav.querySelector<HTMLElement>('[data-destino]');
    if (!nav.clientWidth || !destino) return 0;
    const nuevo = destino.offsetLeft + destino.offsetWidth / 2;
    if (nuevo === objetivo) return 0;
    const rectNav = nav.getBoundingClientRect();
    const escala = rectNav.width / nav.offsetWidth || 1;
    const anterior = (camello.getBoundingClientRect().left - rectNav.left) / escala - nav.clientLeft;
    const primera = objetivo === undefined;
    objetivo = nuevo;
    paseo?.cancel();
    soltarPose();
    camello.style.transform = `translateX(${nuevo}px)`;
    camello.dataset.listo = '';
    if (movimiento === 'quieto' || primera || reducido.matches || Math.abs(nuevo - anterior) < 1) {
      camello.removeAttribute('data-caminando');
      iluminar(destino);
      return 0;
    }

    iluminar();
    camello.dataset.hacia = nuevo < anterior ? 'izquierda' : 'derecha';
    camello.dataset.caminando = '';
    const duration = movimiento === 'scroll' ? duracionCaminataScroll : Math.min(1100, 350 + Math.abs(nuevo - anterior) * 2) / 2;
    const marcha = camello.animate([
      { transform: `translateX(${anterior}px)` },
      { transform: `translateX(${nuevo}px)` },
    ], { duration, easing: movimiento === 'clic' ? 'linear' : 'cubic-bezier(.3,.12,.38,1)' });
    paseo = marcha;
    marcha.onfinish = () => {
      if (paseo !== marcha) return;
      camello.removeAttribute('data-caminando');
      iluminar(destino);
      reaccionar();
    };
    return duration;
  }

  nav.addEventListener('pointerover', evento => {
    if (evento.pointerType === 'touch') return;
    apuntado = enlaceDe(evento.target);
    reaccionar();
  });
  nav.addEventListener('pointerleave', () => { apuntado = null; reaccionar(); });
  nav.addEventListener('focusin', evento => {
    if (evento.target instanceof Element && evento.target.matches(':focus-visible')) apuntado = null;
    reaccionar();
  });
  nav.addEventListener('focusout', () => requestAnimationFrame(reaccionar));
  nav.addEventListener('animationend', evento => {
    if (evento.animationName === 'entrada-navegacion' && evento.target instanceof Element) evento.target.removeAttribute('data-entrada-pill');
  });
  new ResizeObserver(() => posicionar()).observe(nav);
  reducido.addEventListener('change', () => {
    if (!reducido.matches) return;
    paseo?.cancel();
    camello.removeAttribute('data-caminando');
    iluminar(nav.querySelector<HTMLElement>('[aria-current]') ?? undefined);
    soltarPose();
  });
  return posicionar;
}

function conectarMenuMovil(menu: HTMLDetailsElement, control: HTMLElement, panel: HTMLElement, reducido: MediaQueryList) {
  const fondo = Array.from(document.querySelectorAll<HTMLElement>('main, footer, .salto'));
  let bloqueados: HTMLElement[] = [];
  let cambio = 0;
  menu.dataset.mejorado = '';
  menu.open = false;
  panel.inert = true;
  control.setAttribute('aria-label', 'Abrir menú');
  control.setAttribute('aria-expanded', 'false');

  function cambiar(abierto: boolean, animar = true) {
    const turno = ++cambio;
    if (abierto) {
      menu.open = true;
      // Establece el estado inicial fuera de pantalla antes de iniciar la transición.
      panel.getBoundingClientRect();
      bloqueados = fondo.filter(elemento => !elemento.inert);
      bloqueados.forEach(elemento => { elemento.inert = true; });
    } else {
      bloqueados.forEach(elemento => { elemento.inert = false; });
      bloqueados = [];
    }
    panel.inert = !abierto;
    menu.toggleAttribute('data-abierto', abierto);
    control.setAttribute('aria-expanded', String(abierto));
    control.setAttribute('aria-label', abierto ? 'Cerrar menú' : 'Abrir menú');
    if (abierto) return;
    if (!animar || reducido.matches) {
      menu.open = false;
      return;
    }
    const salida = panel.getAnimations({ subtree: true });
    void Promise.allSettled(salida.map(animacion => animacion.finished)).then(() => {
      if (turno === cambio) menu.open = false;
    });
  }

  control.addEventListener('click', evento => {
    evento.preventDefault();
    cambiar(!menu.hasAttribute('data-abierto'));
  });
  document.addEventListener('keydown', evento => {
    if (evento.key !== 'Escape' || !menu.hasAttribute('data-abierto')) return;
    evento.preventDefault();
    cambiar(false);
    control.focus({ preventScroll: true });
  });
  const pantallaMovil = matchMedia('(max-width: 45rem)');
  pantallaMovil.addEventListener('change', () => {
    if (!pantallaMovil.matches && menu.open) cambiar(false, false);
  });
  return () => { if (menu.open) cambiar(false, false); };
}

export function conectarNavegacion(cabecera: HTMLElement) {
  const nav = cabecera.querySelector<HTMLElement>('[data-navegacion-escritorio]');
  const camello = nav?.querySelector<HTMLElement>('[data-camello]');
  const dibujo = camello?.querySelector<HTMLElement>('[data-camello-dibujo]');
  const menu = cabecera.querySelector<HTMLDetailsElement>('[data-menu-movil]');
  const control = menu?.querySelector('summary');
  const panel = menu?.querySelector<HTMLElement>('[data-panel-movil]');
  if (!nav || !camello || !dibujo || !menu || !control || !panel) return;

  const reducido = matchMedia('(prefers-reduced-motion: reduce)');
  const cortina = crearCortinaNavegacion();
  const posicionar = conectarCamello(nav, camello, dibujo, reducido);
  const cerrar = conectarMenuMovil(menu, control, panel, reducido);
  const enlaces = Array.from(cabecera.querySelectorAll<HTMLAnchorElement>('a[data-destino]'));
  const destinos = new Set(enlaces.map(enlace => enlace.dataset.destino));
  const esFicha = cabecera.hasAttribute('data-ficha-propuesta');
  const secciones = location.pathname === '/'
    ? Array.from(document.querySelectorAll<HTMLElement>('#contenido > section[id], #contenido > [data-transicion-nosotros] [data-ancla-nosotros], #contenido > [data-recorrido-contacto] #ubicacion, #contenido > [data-recorrido-contacto] [data-ancla-contacto]')).flatMap(elemento => {
      if (elemento.hasAttribute('data-ancla-nosotros') && !elemento.closest('[data-transicion-nosotros]')?.querySelector('[data-destino-nosotros] section')) return [];
      const destino = elemento.hasAttribute('data-ancla-contacto') ? '#consulta' : elemento.hasAttribute('data-ancla-nosotros') ? '#nosotros' : `#${elemento.id}`;
      return destinos.has(destino) ? [{ destino, elemento }] : [];
    })
    : [];
  let seleccionado: string | undefined;
  let indiceCamello = -1;
  let cuadroScroll = 0;
  let esperaCamello = 0;
  let ultimaPosicion = window.scrollY;
  let ultimaMedicion = performance.now();
  let gestoRapidoHasta = 0;
  let esperandoCortina = false;

  function seleccionar(destino: string, entrada = false) {
    if (destino === seleccionado) return;
    seleccionado = destino;
    const modo = esFicha ? 'true' : 'location';
    for (const enlace of enlaces) {
      enlace.removeAttribute('data-entrada-pill');
      if (enlace.dataset.destino === destino) enlace.setAttribute('aria-current', modo);
      else enlace.removeAttribute('aria-current');
    }
    if (entrada && !reducido.matches) nav?.querySelector('[aria-current]')?.setAttribute('data-entrada-pill', '');
  }

  function moverCamello(movimiento: MovimientoCamello) {
    indiceCamello = secciones.findIndex(seccion => seccion.destino === seleccionado);
    return posicionar(movimiento);
  }

  function seguirAncla(destino: string, movimiento: MovimientoCamello = 'quieto') {
    window.clearTimeout(esperaCamello);
    gestoRapidoHasta = 0;
    seleccionar(destino, movimiento === 'clic');
    return moverCamello(movimiento);
  }

  function indiceVisible(posicion: number) {
    const altoDesplazable = document.documentElement.scrollHeight - window.innerHeight;
    if (altoDesplazable > 3 && posicion >= altoDesplazable - 3) return secciones.length - 1;
    if (posicion <= 2) return 0;
    const borde = cabecera.getBoundingClientRect().bottom;
    const guia = borde + (window.innerHeight - borde) * .24;
    const activa = secciones.findIndex(seccion => seccion.destino === seleccionado);
    let visible = 0;
    for (const [indice, { destino, elemento }] of secciones.entries()) {
      // La sección activa se conserva dentro de la banda alrededor de la guía.
      const limite = guia + (indice <= activa ? margenDeActivacion : -margenDeActivacion);
      const referencia = (destino === '#consulta' || destino === '#nosotros') && !elemento.id ? document.getElementById(destino.slice(1)) ?? elemento : elemento;
      if (referencia.getBoundingClientRect().top > limite) break;
      visible = indice;
    }
    return visible;
  }

  function seguirScroll(instante: number, animar = true) {
    cuadroScroll = 0;
    if (menu?.hasAttribute('data-abierto') || esperandoCortina || cortina.ocupada) return;
    const posicion = window.scrollY;
    const distancia = Math.abs(posicion - ultimaPosicion);
    const intervalo = Math.max(instante - ultimaMedicion, 12);
    ultimaPosicion = posicion;
    ultimaMedicion = instante;
    if (distancia >= 44 && distancia / intervalo > 1.2) gestoRapidoHasta = instante + 150;

    const indice = indiceVisible(posicion);
    seleccionar(secciones[indice].destino);
    window.clearTimeout(esperaCamello);
    if (indice === indiceCamello) return;

    const salto = instante < gestoRapidoHasta || Math.abs(indice - indiceCamello) > 1;
    if (animar && !reducido.matches && salto && nav?.clientWidth) {
      esperaCamello = window.setTimeout(() => moverCamello('scroll'), pausaEntreSaltos);
    } else {
      moverCamello(animar ? 'scroll' : 'quieto');
    }
  }

  function pedirMedicion() {
    if (!cuadroScroll) cuadroScroll = requestAnimationFrame(instante => seguirScroll(instante));
  }

  function leerAncla() {
    const destino = location.hash;
    if (secciones.some(seccion => seccion.destino === destino)) seguirAncla(destino);
    else pedirMedicion();
  }

  cabecera.addEventListener('click', evento => {
    if (evento.defaultPrevented || evento.button !== 0 || evento.ctrlKey || evento.metaKey || evento.altKey || evento.shiftKey) return;
    const enlace = evento.target instanceof Element ? evento.target.closest<HTMLAnchorElement>('a') : null;
    if (!enlace) return;
    const veniaDelMenu = menu.contains(enlace) && menu.open;
    if (menu.open) cerrar();
    const destino = new URL(enlace.href);
    if (destino.origin !== location.origin) return;
    if (enlace.hasAttribute('data-destino') && (esperandoCortina || cortina.ocupada)) {
      evento.preventDefault();
      return;
    }
    const mismaPagina = destino.pathname === location.pathname && destino.search === location.search;
    const seccionActual = mismaPagina && enlace.hasAttribute('aria-current');
    if (seccionActual && enlace.hasAttribute('data-destino') && !reducido.matches) {
      iniciarLlegadaNavbar(destino.hash);
      requestAnimationFrame(() => requestAnimationFrame(finalizarLlegadaNavbar));
    }
    if (enlace.hasAttribute('data-destino') && !seccionActual && !reducido.matches) {
      evento.preventDefault();
      const enlacesEscritorio = Array.from(nav?.querySelectorAll<HTMLAnchorElement>('a[data-destino]') ?? []);
      const indiceActual = enlacesEscritorio.findIndex(item => item.hasAttribute('aria-current'));
      const indiceDestino = enlacesEscritorio.findIndex(item => item.dataset.destino === enlace.dataset.destino);
      const casillas = Math.abs(indiceDestino - indiceActual);
      const inicioBarrido = [0, .05, .15, .25, .32, .4][casillas] ?? .4;
      esperandoCortina = true;
      const duracion = seguirAncla(enlace.dataset.destino ?? destino.hash, veniaDelMenu ? 'quieto' : 'clic');
      window.setTimeout(() => {
        esperandoCortina = false;
        void cortina.ejecutar(destino, () => {
          // Al volver a una sección anterior a Ubicación, su aparición se prepara de nuevo.
          const destinoEl = document.getElementById(destino.hash.slice(1));
          const ubicacionEl = document.getElementById('ubicacion');
          if (destinoEl && ubicacionEl && destinoEl !== ubicacionEl && (destinoEl.compareDocumentPosition(ubicacionEl) & Node.DOCUMENT_POSITION_FOLLOWING)) {
            reiniciarPunchUbicacion(ubicacionEl);
          }
          const objetivo = document.getElementById(destino.hash.slice(1)) ?? document.getElementById('contenido');
          if (location.hash !== destino.hash) history.pushState(null, '', destino.href);
          objetivo?.scrollIntoView({ behavior: 'instant' });
          objetivo?.focus({ preventScroll: true });
        });
      }, duracion * inicioBarrido);
      return;
    }
    if (!mismaPagina) return;
    if (enlace.hasAttribute('data-destino')) seguirAncla(destino.hash, veniaDelMenu ? 'quieto' : 'clic');
    if (veniaDelMenu) {
      const objetivo = document.getElementById(destino.hash.slice(1)) ?? document.getElementById('contenido');
      requestAnimationFrame(() => objetivo?.focus({ preventScroll: true }));
    }
  });
  if (secciones.length > 0) {
    window.addEventListener('scroll', pedirMedicion, { passive: true });
    window.addEventListener('resize', pedirMedicion, { passive: true });
    window.addEventListener('hashchange', leerAncla);
    window.addEventListener('pageshow', evento => {
      if (evento.persisted) pedirMedicion();
      else leerAncla();
    });
    reducido.addEventListener('change', () => {
      if (!reducido.matches) return;
      window.clearTimeout(esperaCamello);
      moverCamello('quieto');
    });
    if (location.hash) leerAncla();
    else seguirScroll(performance.now(), false);
  } else {
    seguirAncla(esFicha ? '#propuestas' : location.hash || '#presentacion');
  }
}
