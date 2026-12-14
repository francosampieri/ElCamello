import { finalizarLlegadaNavbar, iniciarLlegadaNavbar } from './llegada-navbar.ts';

const clave = 'el-camello-cortina-destino';
const fueraIzquierda = 'ellipse(125% 110% at -130% 50%)';
const cubierta = 'ellipse(125% 110% at 50% 50%)';
const fueraDerecha = 'ellipse(125% 110% at 230% 50%)';
const ritmo = { duration: 520, easing: 'cubic-bezier(.65, 0, .35, 1)', fill: 'forwards' } as const;

export function crearCortinaNavegacion() {
  let ocupada = false;

  function crear() {
    const cortina = document.createElement('div');
    cortina.className = 'cortina-secciones';
    cortina.setAttribute('aria-hidden', 'true');
    document.body.append(cortina);
    return cortina;
  }

  async function animar(cortina: HTMLElement, desde: string, hasta: string) {
    try {
      await cortina.animate([{ clipPath: desde }, { clipPath: hasta }], ritmo).finished;
    } catch {
      cortina.style.clipPath = hasta;
    }
  }

  async function ejecutar(destino: URL, cambiar: () => void) {
    if (ocupada) return;
    ocupada = true;
    const cortina = crear();
    let navegando = false;
    try {
      await animar(cortina, fueraIzquierda, cubierta);
      if (destino.pathname !== location.pathname || destino.search !== location.search) {
        try { sessionStorage.setItem(clave, destino.pathname + destino.search + destino.hash); } catch { /* La navegación sigue disponible sin almacenamiento. */ }
        navegando = true;
        location.assign(destino.href);
        window.setTimeout(() => { cortina.remove(); ocupada = false; }, 4000);
        return;
      }
      iniciarLlegadaNavbar(destino.hash);
      cambiar();
      await new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
      finalizarLlegadaNavbar();
      await animar(cortina, cubierta, fueraDerecha);
    } finally {
      if (!navegando) {
        finalizarLlegadaNavbar();
        cortina.remove();
        ocupada = false;
      }
    }
  }

  async function revelarPendiente() {
    if (!document.documentElement.hasAttribute('data-cortina-pendiente')) return;
    try { sessionStorage.removeItem(clave); } catch { /* No impide mostrar la página. */ }
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) {
      delete document.documentElement.dataset.cortinaPendiente;
      finalizarLlegadaNavbar();
      return;
    }
    ocupada = true;
    const cortina = crear();
    cortina.style.clipPath = cubierta;
    delete document.documentElement.dataset.cortinaPendiente;
    try {
      await new Promise<void>(resolve => requestAnimationFrame(() => requestAnimationFrame(() => resolve())));
      finalizarLlegadaNavbar();
      await animar(cortina, cubierta, fueraDerecha);
    } finally {
      finalizarLlegadaNavbar();
      cortina.remove();
      ocupada = false;
    }
  }

  void revelarPendiente();
  return { ejecutar, get ocupada() { return ocupada; } };
}
