import { completarPunch, elementoEnPantalla } from './punch-aparicion.ts';

export function iniciarLlegadaNavbar(destino: string) {
  document.documentElement.dataset.llegadaNavbar = destino;
}

export function finalizarLlegadaNavbar() {
  const destino = document.documentElement.dataset.llegadaNavbar;
  if (!destino) return;
  // Sincroniza las escenas guiadas por scroll antes de decidir qué quedó visible.
  window.dispatchEvent(new Event('llegada-navbar:posicionada'));
  document.querySelectorAll<HTMLElement>('[data-punch-elemento]').forEach(elemento => {
    if (!elemento.closest('[inert], [hidden]') && elementoEnPantalla(elemento)) completarPunch(elemento);
  });
  document.querySelectorAll<HTMLElement>('[data-enfasis-presentacion], [data-primera-tarjeta]').forEach(elemento => {
    if (!elemento.closest('[inert], [hidden]') && elementoEnPantalla(elemento)) elemento.dataset.llegadaEstatica = '';
  });
  delete document.documentElement.dataset.llegadaNavbar;
}

function liberarVista() {
  document.querySelectorAll<HTMLElement>('[data-llegada-estatica]').forEach(elemento => elemento.removeAttribute('data-llegada-estatica'));
}
window.addEventListener('wheel', liberarVista, { passive: true });
window.addEventListener('touchstart', liberarVista, { passive: true });
window.addEventListener('keydown', evento => {
  if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(evento.key)) liberarVista();
});
window.addEventListener('pointerdown', evento => {
  if (evento.clientX >= document.documentElement.clientWidth) liberarVista();
});
