// Fondo de papel aprobado y alternativa de topografía para revisión.
const tipo = document.documentElement.dataset.fondoPrueba;
const superficie = document.createElement('div');
superficie.id = 'prueba-fondo-original';
superficie.setAttribute('aria-hidden', 'true');
document.body.prepend(superficie);

if (tipo === 'papel') {
  const paper = await import('./paper-shaders-0.0.82.js');
  const ruido = paper.getShaderNoiseTexture();
  const imagenVacia = new Image();
  imagenVacia.src = paper.emptyPixel;
  await Promise.all([ruido.decode(), imagenVacia.decode()]);
  // Preset Default oficial. Colores adaptados a El Camello. La textura es estática.
  const uniformes = {
    u_image: imagenVacia,
    u_isImage: false,
    u_colorBack: paper.getShaderColorFromString('#faeacb'),
    u_colorPaper: paper.getShaderColorFromString('#faeacb'),
    u_colorShadow: paper.getShaderColorFromString('#d4b38a'),
    u_blending: 1, u_distortion: .75, u_clip: false, u_angle: 300, u_seed: 4,
    u_roughness: .4, u_roughnessSize: .5, u_roughnessRows: 0,
    u_fiber: .4, u_fiberSize: .5,
    u_folds: .5, u_foldSizeX: 1, u_foldSizeY: 1,
    u_foldOffsetX: 0, u_foldOffsetY: 0,
    u_wrinkles: 1, u_wrinkleSize: .65,
    u_crumples: 0, u_crumpleCount: 6, u_drops: .4,
    u_noiseTexture: ruido,
    u_fit: paper.ShaderFitOptions.contain, u_scale: .9, u_rotation: 0,
    u_offsetX: 0, u_offsetY: 0, u_originX: .5, u_originY: .5,
    u_worldWidth: 0, u_worldHeight: 0,
  };
  const montaje = new paper.ShaderMount(
    superficie, paper.paperTextureFragmentShader, uniformes, { preserveDrawingBuffer: true }, 0, 0, 1, 2073600,
  );
  superficie.dataset.motor = 'paper-texture-original';
  // Comparte el render del papel con la cabecera opaca.
  let texturaCompartida;
  let retirado = false;
  const compartirTextura = () => requestAnimationFrame(() => requestAnimationFrame(() => {
    if (retirado) return;
    superficie.querySelector('canvas').toBlob(blob => {
      if (!blob || retirado) return;
      const anterior = texturaCompartida;
      texturaCompartida = URL.createObjectURL(blob);
      document.documentElement.style.setProperty('--papel-textura', 'url("' + texturaCompartida + '")');
      if (anterior) URL.revokeObjectURL(anterior);
    }, 'image/webp', .95);
  }));
  const medidas = new ResizeObserver(compartirTextura);
  medidas.observe(superficie);
  addEventListener('pagehide', () => {
    retirado = true;
    medidas.disconnect();
    if (texturaCompartida) URL.revokeObjectURL(texturaCompartida);
    montaje.dispose();
  }, { once: true });
} else if (tipo === 'curvas') {
  const { createGlRenderer } = await import('./topografia-original.js');
  const canvas = document.createElement('canvas');
  superficie.append(canvas);
  const gl = canvas.getContext('webgl', {
    premultipliedAlpha: true, preserveDrawingBuffer: true, antialias: false,
  });
  const render = gl && createGlRenderer(gl);
  if (render) iniciarTopografia(canvas, render);
}

function iniciarTopografia(canvas, render) {
  const reducido = matchMedia('(prefers-reduced-motion: reduce)');
  const puntero = { x: innerWidth / 2, y: innerHeight / 2, activo: 0 };
  const resortes = {
    x: { valor: puntero.x, velocidad: 0 },
    y: { valor: puntero.y, velocidad: 0 },
    altura: { valor: 0, velocidad: 0 },
  };
  let ondas = [];
  let ancho, alto, dpr, cuadro = 0, anterior = 0, tiempo = 0;
  const datosOndas = new Float32Array(16);

  function resorte(estado, destino, rigidez, amortiguacion, dt) {
    const pasos = Math.ceil(dt / .008);
    for (let i = 0; i < pasos; i++) {
      const paso = dt / pasos;
      estado.velocidad += ((destino - estado.valor) * rigidez - estado.velocidad * amortiguacion) * paso;
      estado.valor += estado.velocidad * paso;
    }
  }

  function bezier(t, x1, y1, x2, y2) {
    const valor = (s, a, b) => 3 * (1 - s) ** 2 * s * a + 3 * (1 - s) * s * s * b + s ** 3;
    let minimo = 0, maximo = 1;
    for (let i = 0; i < 12; i++) {
      const medio = (minimo + maximo) / 2;
      if (valor(medio, x1, x2) < t) minimo = medio;
      else maximo = medio;
    }
    return valor((minimo + maximo) / 2, y1, y2);
  }

  function dibujar() {
    datosOndas.fill(0);
    ondas = ondas.filter(onda => tiempo - onda.inicio < 2600);
    ondas.forEach((onda, i) => {
      datosOndas.set([onda.x, onda.y, bezier((tiempo - onda.inicio) / 2600, .25, .4, .45, 1), 1], i * 4);
    });
    render({
      width: ancho, height: alto, dpr,
      feature: 280, z: tiempo * .00005, step: 1.9 / 16,
      amount: reducido.matches ? 1 : bezier(Math.min(1, tiempo / 1800), .16, 1, .3, 1),
      lift: reducido.matches ? 0 : resortes.altura.valor * 1.5,
      hill: [resortes.x.valor, resortes.y.valor],
      ripples: datosOndas, reach: Math.hypot(ancho, alto) * .8,
      color: [169 / 255, 59 / 255, 18 / 255],
    });
  }

  function animar(instante) {
    const dt = anterior ? Math.min(instante - anterior, 64) : 16;
    anterior = instante;
    tiempo += dt;
    resorte(resortes.x, puntero.x, 120, 20, dt / 1000);
    resorte(resortes.y, puntero.y, 120, 20, dt / 1000);
    resorte(resortes.altura, puntero.activo, 80, 18, dt / 1000);
    dibujar();
    cuadro = requestAnimationFrame(animar);
  }

  function sincronizar() {
    cancelAnimationFrame(cuadro);
    anterior = 0;
    if (!reducido.matches && !document.hidden) cuadro = requestAnimationFrame(animar);
    else dibujar();
  }

  function dimensionar() {
    ancho = innerWidth; alto = innerHeight;
    dpr = Math.max(1, Math.min(devicePixelRatio || 1, 2));
    canvas.width = Math.round(ancho * dpr);
    canvas.height = Math.round(alto * dpr);
    dibujar();
  }

  addEventListener('pointermove', evento => {
    if (reducido.matches) return;
    puntero.x = evento.clientX; puntero.y = evento.clientY; puntero.activo = 1;
  }, { passive: true });
  document.addEventListener('pointerleave', () => { puntero.activo = 0; });
  addEventListener('pointerdown', evento => {
    if (!reducido.matches) ondas = [...ondas.slice(-3), { x: evento.clientX, y: evento.clientY, inicio: tiempo }];
  }, { passive: true });
  addEventListener('resize', dimensionar);
  document.addEventListener('visibilitychange', sincronizar);
  reducido.addEventListener('change', sincronizar);
  addEventListener('pagehide', () => cancelAnimationFrame(cuadro), { once: true });
  dimensionar();
  sincronizar();
  superficie.dataset.motor = 'topography-original';
}
