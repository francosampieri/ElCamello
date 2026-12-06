export function conectarPreguntasFrecuentes(raiz: HTMLElement) {
  const paneles = Array.from(raiz.querySelectorAll<HTMLElement>('[data-faq-panel]'));
  const movimientoReducido = matchMedia('(prefers-reduced-motion: reduce)');
  const dibujos = Array.from(raiz.querySelectorAll<HTMLElement>('.dibujo'));
  const cerrarRespuestas = paneles.map(panel => conectarRespuestas(panel, movimientoReducido));

  const lista = raiz.querySelector<HTMLElement>('[role="tablist"]');
  if (!lista) return;

  const categorias = Array.from(lista.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  let elegida = 0;
  let visible = 0;
  let cambiando = false;

  for (const [indice, panel] of paneles.entries()) {
    panel.setAttribute('role', 'tabpanel');
    panel.setAttribute('aria-labelledby', categorias[indice].id);
    panel.hidden = indice !== 0;
  }
  raiz.dataset.faqActivo = '';
  lista.hidden = false;

  function prepararFoco(indice: number) {
    categorias.forEach((boton, posicion) => { boton.tabIndex = posicion === indice ? 0 : -1; });
  }

  function animarPreguntas(panel: HTMLElement, entrada: boolean) {
    if (movimientoReducido.matches) return [];
    const inicio = entrada ? { opacity: 0, transform: 'translateY(11px)' } : { opacity: 1, transform: 'none' };
    const fin = entrada ? { opacity: 1, transform: 'none' } : { opacity: 0, transform: 'translateY(-7px)' };
    return Array.from(panel.querySelectorAll('details'), (pregunta, indice) => pregunta.animate([inicio, fin], {
      duration: entrada ? 260 : 150,
      delay: Math.min(indice, 4) * (entrada ? 40 : 18),
      easing: entrada ? 'cubic-bezier(.2,.75,.22,1)' : 'ease-in',
      fill: entrada ? 'backwards' : 'both',
    }));
  }

  async function mostrarCategoria() {
    cambiando = true;
    while (visible !== elegida) {
      const anterior = paneles[visible];
      anterior.inert = true;
      const salida = animarPreguntas(anterior, false);
      if (salida.length) await Promise.allSettled(salida.map(animacion => animacion.finished));
      const posiciones = dibujos.map(dibujo => dibujo.getBoundingClientRect().top);
      anterior.hidden = true;
      salida.forEach(animacion => animacion.cancel());

      visible = elegida;
      const siguiente = paneles[visible];
      cerrarRespuestas[visible]();
      siguiente.hidden = false;
      siguiente.inert = false;
      if (!movimientoReducido.matches) {
        dibujos.forEach((dibujo, indice) => {
          const diferencia = posiciones[indice] - dibujo.getBoundingClientRect().top;
          if (Math.abs(diferencia) > .5) dibujo.animate(
            [{ transform: `translateY(${diferencia}px)` }, { transform: 'translateY(0)' }],
            { duration: 300, easing: 'cubic-bezier(.2,.7,.25,1)' },
          );
        });
      }
      const entrada = animarPreguntas(siguiente, true);
      if (entrada.length) await Promise.allSettled(entrada.map(animacion => animacion.finished));
    }
    cambiando = false;
  }

  for (const [indice, boton] of categorias.entries()) {
    boton.addEventListener('click', () => {
      prepararFoco(indice);
      if (indice === elegida) return;
      categorias[elegida].setAttribute('aria-selected', 'false');
      boton.setAttribute('aria-selected', 'true');
      elegida = indice;
      if (!cambiando) void mostrarCategoria();
    });
    boton.addEventListener('keydown', evento => {
      const destinos: Partial<Record<string, number>> = {
        ArrowRight: (indice + 1) % categorias.length,
        ArrowLeft: (indice - 1 + categorias.length) % categorias.length,
        Home: 0,
        End: categorias.length - 1,
      };
      const destino = destinos[evento.key];
      if (destino === undefined) return;
      evento.preventDefault();
      prepararFoco(destino);
      categorias[destino].focus();
    });
  }
}

function conectarRespuestas(panel: HTMLElement, movimientoReducido: MediaQueryList) {
  const preguntas = Array.from(panel.querySelectorAll<HTMLDetailsElement>('details'));
  const animaciones = new WeakMap<HTMLDetailsElement, Animation>();
  const abierta = (pregunta: HTMLDetailsElement) => pregunta.open && !pregunta.hasAttribute('data-cerrando');

  function cambiar(pregunta: HTMLDetailsElement, abrir: boolean) {
    const respuesta = pregunta.querySelector<HTMLElement>('.respuesta');
    if (!respuesta) return;

    const altura = pregunta.open ? respuesta.getBoundingClientRect().height : 0;
    const opacidad = pregunta.open ? getComputedStyle(respuesta).opacity : '0';
    animaciones.get(pregunta)?.cancel();
    pregunta.toggleAttribute('data-cerrando', !abrir && !movimientoReducido.matches);

    if (movimientoReducido.matches) {
      pregunta.open = abrir;
      animaciones.delete(pregunta);
      return;
    }

    if (abrir) pregunta.open = true;
    const final = abrir ? respuesta.scrollHeight : 0;
    const animacion = respuesta.animate([
      { height: `${altura}px`, opacity: opacidad },
      { height: `${final}px`, opacity: abrir ? 1 : 0 },
    ], { duration: 300, easing: 'cubic-bezier(.2,.7,.25,1)', fill: 'both' });
    animaciones.set(pregunta, animacion);
    animacion.onfinish = () => {
      if (animaciones.get(pregunta) !== animacion) return;
      pregunta.open = abrir;
      pregunta.removeAttribute('data-cerrando');
      animaciones.delete(pregunta);
      animacion.cancel();
    };
  }

  for (const pregunta of preguntas) {
    const resumen = pregunta.querySelector('summary');
    if (!resumen) continue;
    // La apertura exclusiva queda a cargo del script para poder animar también la respuesta saliente.
    pregunta.removeAttribute('name');
    resumen.addEventListener('click', evento => {
      evento.preventDefault();
      const abrir = !abierta(pregunta);
      if (abrir) {
        for (const otra of preguntas) {
          if (otra !== pregunta && abierta(otra)) cambiar(otra, false);
        }
      }
      cambiar(pregunta, abrir);
    });
  }

  return () => {
    for (const pregunta of preguntas) {
      animaciones.get(pregunta)?.cancel();
      animaciones.delete(pregunta);
      pregunta.removeAttribute('data-cerrando');
      pregunta.open = false;
    }
  };
}
