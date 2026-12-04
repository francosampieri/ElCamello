export function calcularParallaxFoto(centro: number, ancho: number, anchoVista: number, movil = false) {
  if (ancho <= 0 || anchoVista <= 0) return { desplazamiento: 0, escala: 1, recorte: 1 };
  const distancia = centro - anchoVista / 2;
  const posicion = Math.max(-1, Math.min(1, distancia / (anchoVista / 2)));
  const foco = 1 - Math.min(1, Math.abs(distancia) / (anchoVista * .55));
  const enfoque = foco * foco * (3 - 2 * foco);
  return {
    desplazamiento: -posicion * ancho * (movil ? .14 : .17) || 0,
    escala: 1 + enfoque * (movil ? .07 : .1),
    recorte: movil ? 1.32 : 1.38,
  };
}
