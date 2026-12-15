import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { cargar, cerrar, compilar, levantar, raiz } from './soporte/astro.mjs';
import { crearFixturePropuestas, numeroFixture, mensajeFixture, slugFixture, correoFixture } from './soporte/fixture-propuestas.mjs';
import { leerUbicacion } from '../src/data/informacion-practica.ts';

const lemaEnRevision = 'Encuentros en la montaña. A tu manera';
const frasesEnRevision = [
  'Predio exclusivo para tu grupo de 10 o más personas',
  'Planes llenos de actividades y naturaleza',
  'Armá tu encuentro a tu manera, nosotros lo hacemos posible',
];

function canalesRenderizados(html) {
  return Array.from(html.matchAll(/<(?<elemento>a|button)\b(?<atributos>[^>]*\bdata-canal="(?<canal>[^"]+)"[^>]*)>/g), coincidencia => coincidencia.groups);
}

function comprobarMapa(html) {
  const seccion = html.match(/<section\b[^>]*id="ubicacion"[\s\S]*?<\/section>/)?.[0] ?? '';
  assert.match(seccion, /aria-labelledby="titulo-ubicacion"/);
  const titulo = seccion.match(/<h2\b[^>]*id="titulo-ubicacion"[^>]*>Cómo llegar<\/h2>/)?.[0];
  const direccion = leerUbicacion().direccion.valor;
  const mapas = seccion.match(/<iframe\b[^>]*>/g) ?? [];
  assert.equal(mapas.length, 1);
  const [mapa] = mapas;
  assert.equal(mapa.match(/\bsrc="([^"]+)"/)?.[1], leerUbicacion().srcMapa);
  assert.match(mapa, /title="Ubicación de Parador El Camello en Google Maps"/);
  assert.match(mapa, /loading="lazy"/);
  assert.match(mapa, /referrerpolicy="strict-origin-when-cross-origin"/);
  assert.ok(titulo && seccion.indexOf(titulo) < seccion.indexOf(direccion) && seccion.indexOf(direccion) < seccion.indexOf(mapa));
  assert.doesNotMatch(seccion.replace(/<noscript>.*?<\/noscript>/s, ''), /href="https:\/\/maps\.app\.goo\.gl|c15-ubicacion-paisaje/);
  assert.match(seccion, /<noscript>.*?href="https:\/\/maps\.app\.goo\.gl\/UcHsSwvudnN9VFFT9"/s);
  return seccion;
}

const desarrollo = levantar('dev');
after(() => cerrar(desarrollo));

test('la principal de desarrollo reúne las secciones y enlaza sus tres fichas', async () => {
  const base = await desarrollo.url;
  const respuesta = await cargar(base, '/');
  assert.equal(respuesta.status, 200);
  const html = await respuesta.text();
  const secciones = ['presentacion', 'el-parador', 'propuestas', 'nosotros', 'ubicacion', 'consulta', 'preguntas-frecuentes'];
  let anterior = -1;
  for (const id of secciones) {
    const posicion = html.indexOf(`id="${id}"`);
    assert.ok(posicion > anterior, `Falta la sección ${id} en el orden esperado`);
    if (id !== 'ubicacion') assert.match(html, new RegExp(`href="/#${id}"`));
    anterior = posicion;
  }
  const rutas = [
    ['empresas', '/propuestas/empresas/'],
    ['cumpleanos-adultos', '/cumpleanos'],
    ['primaria-padres', '/propuestas/primaria-padres/'],
  ];
  for (const [id, ruta] of rutas) {
    assert.ok(html.includes(`href="${ruta}"`), `Falta el enlace a ${id}`);
    const ficha = await cargar(base, ruta);
    assert.equal(ficha.status, 200);
    const detalle = await ficha.text();
    assert.match(detalle, /href="\/#propuestas"[^>]*aria-label="Volver a las propuestas"[^>]*>[\s\S]*?Volver<\/a>/);
    const portada = detalle.indexOf('data-portada-propuesta');
    const fotos = detalle.indexOf('data-franja-galeria');
    const servicios = detalle.indexOf('aria-labelledby="incluidos"');
    assert.ok(portada >= 0 && portada < fotos && fotos < servicios, `Falta portada, franja o incluidos en ${id}`);
    assert.doesNotMatch(detalle, /id="preguntas-propuesta"|data-pausa-franja/);
    const opcionales = detalle.match(/<section\b[^>]*aria-labelledby="opcionales"[\s\S]*?<\/section>/)?.[0] ?? '';
    assert.match(opcionales, /Mucho más\.\.\./);
    const incluidos = detalle.match(/<section\b[^>]*aria-labelledby="incluidos"[\s\S]*?<\/section>/)?.[0];
    assert.match(incluidos ?? '', /Qué incluye[\s\S]*Duración[\s\S]*Capacidad/, id);
    if (id === 'empresas') {
      assert.match(detalle, /Sacá a tu equipo de la rutina con un día lleno de actividades en la montaña/);
      const fotoPortada = detalle.slice(portada, fotos).match(/<img\b[^>]*class="ficha-portada-foto\b[^>]*>/)?.[0];
      assert.match(fotoPortada ?? '', /c16-empresas-voley-portada/);
      const franja = detalle.slice(fotos, servicios);
      assert.match(franja, /data-proporciones-fijas/);
      assert.match(franja, /c16-empresas-palestra[\s\S]*c16-empresas-voley[\s\S]*c16-empresas-comida/);
      assert.doesNotMatch(franja, /c16-empresas-voley-portada/);
      assert.match(incluidos ?? '', /Uso exclusivo del predio[\s\S]*Organización de torneos de fútbol y vóley[\s\S]*Cierre con entrega de premios[\s\S]*>Duración<\/dt>[\s\S]*10:00 a 20:00 hs[\s\S]*10 a 35 personas/);
      assert.match(opcionales ?? '', /Traslado[\s\S]*Gastronomía[\s\S]*DJ/);
    }
    if (id === 'cumpleanos-adultos') {
      assert.match(detalle, /<h1\b[^>]*aria-label="Tu cumpleaños, a tu manera"/);
      const apertura = detalle.slice(portada, fotos);
      assert.match(apertura, /c15-ficha-cumple-portada/);
      assert.match(apertura, /<p\b[^>]*>[\s\S]*?Disfrutá con tu gente con el camping en exclusiva o con un sunset con vistas a la montaña[\s\S]*?<\/p>/);
      assert.deepEqual(Array.from(incluidos.matchAll(/<dt\b[^>]*>([^<]*)<\/dt>\s*<dd\b[^>]*>([^<]*)<\/dd>/g), ([, etiqueta, valor]) => [etiqueta, valor]), [
        ['Duración', 'Consultar'], ['Capacidad', 'Consultar'],
      ]);
      const franja = detalle.slice(fotos, servicios);
      assert.match(franja, /data-proporciones-fijas/);
      const serie = franja.match(/<ul\b[^>]*>[\s\S]*?<\/ul>/)?.[0] ?? '';
      const fuentes = Array.from(serie.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g), ([, fuente]) => fuente);
      assert.deepEqual(fuentes.map(fuente => fuente.match(/(?:c15-ficha-cumple-torta|c16-cumpleanos-(?:reunion|mesas|palestra)|predio-atardecer|c17-galeria-tirolina)/)?.[0]), [
        'c15-ficha-cumple-torta', 'c16-cumpleanos-reunion', 'predio-atardecer', 'c16-cumpleanos-mesas', 'c16-cumpleanos-palestra', 'c17-galeria-tirolina',
      ]);
      assert.match(opcionales, /Traslados[\s\S]*Torta de cumpleaños[\s\S]*Decoración[\s\S]*Gastronomía[\s\S]*DJ[\s\S]*Mucho más/);
      assert.match(detalle, /href="\/#propuestas"[^>]*aria-current="true"/);
    }
    if (id === 'primaria-padres') {
      assert.match(detalle, /<h1\b[^>]*aria-label="Día de campo entre compañeros"/);
      const apertura = detalle.slice(portada, fotos);
      const fotoPortada = apertura.match(/<img\b[^>]*class="ficha-portada-foto\b[^>]*>/)?.[0];
      assert.match(fotoPortada ?? '', /c16-primaria-img-4719/);
      assert.match(apertura, /<p\b[^>]*>[\s\S]*?Día en la naturaleza para que los chicos compartan fuera del aula\.[\s\S]*?<\/p>\s*<p\b[^>]*>[\s\S]*?Recreación a cargo de nuestros coordinadores, juegos y deportes para que pasen un día inolvidable\.[\s\S]*?<\/p>/);
      const franja = detalle.slice(fotos, servicios);
      assert.match(franja, /data-proporciones-fijas/);
      const serie = franja.match(/<ul\b[^>]*>[\s\S]*?<\/ul>/)?.[0] ?? '';
      const fuentes = Array.from(serie.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g), ([, fuente]) => fuente);
      assert.deepEqual(fuentes.map(fuente => fuente.match(/(?:c15-parador-juegos|c15-propuesta-primaria|c16-primaria-(?:tobogan|caminata|cueva)|c17-primaria-[\w-]+|c17-galeria-(?:sandia|estudiantes-sendero))/)?.[0]), [
        'c15-parador-juegos', 'c15-propuesta-primaria', 'c16-primaria-tobogan', 'c16-primaria-caminata', 'c16-primaria-cueva',
        'c17-primaria-tirolina', 'c17-primaria-sendero', 'c17-primaria-cueva-grupo', 'c17-galeria-sandia',
        'c17-primaria-futbol', 'c17-primaria-metegol', 'c17-primaria-palestra', 'c17-primaria-pool',
        'c17-primaria-tobogan', 'c17-primaria-voley', 'c17-primaria-pileta-borde', 'c17-primaria-pileta-grupo',
        'c17-primaria-combi', 'c17-primaria-picnic', 'c17-primaria-grupo-montana', 'c17-galeria-estudiantes-sendero',
      ]);
    }
    assert.doesNotMatch(detalle, /Datos para organizarte/);
    assert.doesNotMatch(detalle, /href="https:\/\/wa\.me\//);
  }
  assert.doesNotMatch(html, /<h3[^>]*>Recursos Humanos de empresas|href="https:\/\/wa\.me\//);
  assert.match(html, /<html lang="es"/);
  assert.match(html, /<a[^>]+href="#contenido"[^>]*>Saltar al contenido/);
  const cabecera = html.match(/<header\b[\s\S]*?<\/header>/)?.[0];
  assert.ok(cabecera);
  assert.match(cabecera, /data-navegacion-escritorio/);
  assert.match(cabecera, /data-camello/);
  assert.match(cabecera, /href="\/#preguntas-frecuentes"[^>]*>Preguntas<\/a>/);
  assert.match(cabecera, /href="\/#preguntas-frecuentes"[^>]*>Preguntas frecuentes<\/a>/);
  assert.equal((cabecera.match(/href="\/#galeria"[^>]*>Galería<\/a>/g) ?? []).length, 2);
  assert.match(cabecera, /<summary\b[^>]*aria-label="Menú principal"/);
  assert.match(cabecera, /<img\b[^>]*parador-el-camello/);
  assert.doesNotMatch(cabecera, /href="https:\/\/wa\.me\//);
  assert.match(html, /https:\/\/maps\.app\.goo\.gl\/UcHsSwvudnN9VFFT9/);
  const presentacion = html.slice(html.indexOf('id="presentacion"'), html.indexOf('id="el-parador"'));
  assert.equal(presentacion.match(/<h1\b[^>]*>([^<]*)<\/h1>/)?.[1], lemaEnRevision);
  assert.deepEqual([...presentacion.matchAll(/<p\b[^>]*\bdata-enfasis-presentacion(?=[\s=>])[^>]*>([^<]*)<\/p>/g)].map(([, frase]) => frase), frasesEnRevision);
  const parador = html.slice(html.indexOf('id="el-parador"'), html.indexOf('id="propuestas"'));
  assert.match(parador, /data-recorrido-actividades/);
  assert.match(parador, /data-recorrido-instalaciones/);
  assert.deepEqual([...parador.matchAll(/data-foto-actividad="([^"]+)"/g)].map(([, id]) => id), [
    'caminata', 'palestra', 'pileta', 'tobogan', 'cama-elastica', 'voley', 'futbol', 'pool', 'metegol', 'ping-pong',
  ]);
  assert.deepEqual([...parador.matchAll(/data-foto-instalacion="([^"]+)"/g)].map(([, id]) => id), [
    'quincho-terraza', 'quincho-mesas', 'habitaciones', 'living', 'exterior', 'parrillas',
  ]);
  for (const texto of ['Caminata', 'Palestra', 'Pileta', 'Tobogán acuático', 'Cama elástica', 'Vóley', 'Fútbol', 'Pool', 'Metegol', 'Ping-pong', 'Quincho', 'Habitaciones', 'Living', 'Exterior', 'Parrillas']) {
    assert.ok(parador.includes(texto), texto);
  }
  const fotosPendientes = [...parador.matchAll(/<figure\b[^>]*data-foto-actividad="([^"]+)"[^>]*><div\b[^>]*data-foto-pendiente/g)].map(([, id]) => id);
  assert.deepEqual(fotosPendientes, []);
  const fotos = Array.from(parador.matchAll(/<img\b[^>]*\bsrc="([^"]+)"/g), coincidencia => coincidencia[1].replaceAll('&amp;', '&'));
  assert.equal(fotos.length, 16);
  for (const foto of fotos) assert.equal((await cargar(base, foto)).status, 200, foto);

  const propuestas = html.slice(html.indexOf('id="propuestas"'), html.indexOf('id="nosotros"'));
  assert.match(propuestas, /data-propuestas-pila/);
  assert.match(propuestas, /data-composicion="centro"/);
  assert.match(propuestas, /data-resumen-una-linea/);
  assert.match(propuestas, /data-boton-esquina="crema"/);
  assert.match(propuestas, /data-boton-exterior-movil/);
  assert.equal((propuestas.match(/data-boton-propuesta="crema"/g) ?? []).length, 3);
  assert.equal((propuestas.match(/data-boton-propuesta="whatsapp"/g) ?? []).length, 1);
  assert.doesNotMatch(propuestas, /data-acordeon-propuestas|data-boton-arriba/);
  assert.equal((propuestas.match(/\sdata-tarjeta-pila(?:\s|>)/g) ?? []).length, 4);
  const personalizada = propuestas.match(/<article\b[^>]*aria-labelledby="titulo-pila-arma-tu-propuesta"[\s\S]*?<\/article>/)?.[0] ?? '';
  assert.match(personalizada, /predio-atardecer/);
  assert.match(personalizada, /Actividades, gastronomía y todo lo que necesites para un encuentro a tu manera\./);
  assert.match(personalizada, /<button\b[^>]*aria-label="Contanos tu idea: Armá tu propuesta"[^>]*disabled/);
  assert.match(personalizada, /data-icono-whatsapp/);
  assert.equal((propuestas.match(/id="titulo-pila-arma-tu-propuesta"/g) ?? []).length, 1);
  assert.ok(propuestas.indexOf('id="titulo-pila-arma-tu-propuesta"') > propuestas.indexOf('id="titulo-pila-primaria-padres"'));
  assert.match(propuestas, /aria-label="Ver Propuesta: Team Building en la montaña"/);
  assert.match(propuestas, /<p\b[^>]*>Jornadas al aire libre con actividades para competir sanamente y trabajar en equipo<\/p>/);
  assert.match(propuestas, /aria-label="Ver Propuesta: Tu cumpleaños, a tu manera"/);
  assert.match(propuestas, /aria-label="Ver Propuesta: Día de campo entre compañeros"/);
  const bajadaPrimaria = propuestas.match(/id="resumen-propuesta-primaria-padres"[^>]*>([^<]*)<\/p>/)?.[1];
  assert.equal(bajadaPrimaria, 'Un día para que los chicos jueguen y compartan actividades al aire libre');
  const fotoPrimaria = propuestas.match(/<img\b[^>]*\bsrc="([^"]*c16-primaria-portada-escolar[^"]*)"/)?.[1];
  assert.ok(fotoPrimaria);
  assert.equal((await cargar(base, fotoPrimaria.replaceAll('&amp;', '&'))).status, 200);
  const bajadaCumple = propuestas.match(/id="resumen-propuesta-cumpleanos-adultos"[^>]*>([^<]*)<\/p>/)?.[1];
  assert.equal(bajadaCumple, 'Festejá con tu gente, desde un día recreativo hasta un sunset en la montaña');
  const fotoCumple = propuestas.match(/<img\b[^>]*\bsrc="([^"]*c16-cumpleanos-adultos-tarjeta[^"]*)"/)?.[1];
  assert.ok(fotoCumple);
  assert.equal((await cargar(base, fotoCumple.replaceAll('&amp;', '&'))).status, 200);
  assert.ok(propuestas.indexOf('Armá tu propuesta') > propuestas.lastIndexOf('Ver más'));
  for (const [, ruta] of rutas) {
    assert.match(propuestas, new RegExp(`href="${ruta}"[^>]*aria-label="Ver Propuesta: `));
  }

  const nosotros = html.slice(html.indexOf('id="nosotros"'), html.indexOf('id="ubicacion"'));
  assert.match(nosotros, /data-nosotros-escena/);
  assert.match(nosotros, /c17-nosotros-portico-horizontal-ia-v3/);
  assert.match(nosotros, /data-diseno-movil="b"/);
  assert.match(nosotros, /c17-nosotros-portico-vertical/);
  assert.deepEqual([...nosotros.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/g)].map(([, parrafo]) => parrafo.replace(/<[^>]*>/g, '').replace(/\s+/g, ' ').trim()), [
    'Parador El Camello es un complejo recreativo y turístico en Cacheuta, Mendoza, rodeado de montañas y naturaleza.',
    'Somos una familia con 15 años en el rubro. Hoy seguimos trabajando con la misma pasión y dedicación para que cada visitante disfrute de un día especial y diferente.',
  ]);
  assert.match(nosotros, /class="[^"]*lugar[^"]*"[^>]*>Cacheuta, Mendoza<\/strong>/);
  assert.match(nosotros, /class="[^"]*dato[^"]*"[^>]*>15 años<\/strong>/);
  assert.match(nosotros, /class="[^"]*papel-trayectoria/);
  assert.match(nosotros, /class="[^"]*papel-mision/);
  const retrato = nosotros.match(/<img\b[^>]*\bsrc="([^"]+)"[^>]*\balt="Retrato provisional generado con IA"/)?.[1];
  assert.ok(retrato);
  assert.equal((await cargar(base, retrato.replaceAll('&amp;', '&'))).status, 200);

  const ubicacion = comprobarMapa(html);
  const traslado = ubicacion.match(/<p\b[^>]*>(?:(?!<\/p>)[\s\S])*?<strong\b[^>]*>traslado de ida y vuelta<\/strong>[\s\S]*?<\/p>/g) ?? [];
  assert.equal(traslado.length, 1);
  assert.ok(ubicacion.indexOf(traslado[0]) > ubicacion.indexOf('</iframe>'));

  const preguntas = html.slice(html.indexOf('id="preguntas-frecuentes"'), html.indexOf('id="galeria"'));
  assert.match(preguntas, /<h2\b[^>]*><span\b[^>]*>Preguntas<\/span>\s*<span\b[^>]*>Frecuentes<\/span><\/h2>/);
  assert.match(preguntas, /role="tablist"[^>]*\bhidden\b/);
  assert.equal((preguntas.match(/role="tab"/g) ?? []).length, 3);
  assert.match(preguntas, /<button\b[^>]*id="faq-pestana-el-parador"[^>]*>\s*El Parador</);
  assert.equal((preguntas.match(/\bdata-faq-panel(?=[\s=>])/g) ?? []).length, 3);
  const faqsGenerales = [...preguntas.matchAll(/<details\b[^>]*name="faq-([^"]+)"[^>]*>\s*<summary\b[^>]*>\s*<span\b[^>]*>([^<]*)<\/span>[\s\S]*?<p\b[^>]*>([^<]*)<\/p>/g)];
  const faqsDe = categoria => faqsGenerales.filter(([, id]) => id === categoria).map(([, , pregunta, respuesta]) => [pregunta, respuesta]);
  assert.deepEqual(faqsDe('reservas'), [
    ['¿Cómo hago una reserva?', 'Escribinos por WhatsApp y contanos qué encuentro querés organizar, cuántas personas serían y qué fechas tenés en mente. Con esos datos te asesoramos y coordinamos la reserva.'],
    ['¿Hay un mínimo o un máximo de personas para reservar?', 'Sí. El mínimo es de 10 personas por grupo. La capacidad máxima depende del tipo de encuentro. Contanos tu idea y te asesoramos.'],
    ['¿Puedo organizar un evento distinto a los que aparecen en la web?', 'Sí. En El Camello armamos encuentros a medida. ¡Contanos qué tenés en mente y nosotros lo hacemos posible!'],
  ]);
  assert.deepEqual(faqsDe('el-parador'), [
    ['¿Tenemos que compartir las instalaciones?', 'Durante la reserva, todo el parador queda en exclusiva para tu grupo.'],
    ['¿Podemos quedarnos a dormir en el parador?', 'Sí. El parador cuenta con camas para 16 personas. Si querés organizar un campamento, consultanos y vemos la posibilidad.'],
    ['¿Con qué equipamiento cuenta la cocina?', 'La cocina está equipada con heladera, horno, horno pizzero, utensilios de cocina y vajilla. Además, el predio cuenta con dos parrillas.'],
    ['¿Cómo es la caminata?', 'Es una caminata optativa hasta una cueva detrás del parador. El recorrido es llano, está pensado para todo público y dura aproximadamente una hora y media.'],
  ]);
  assert.deepEqual(faqsDe('nosotros'), [
    ['¿De dónde viene el nombre El Camello?', 'El nombre surge del Cerro El Camello, ubicado detrás del predio, un cerro característico de la zona y uno de los recorridos que se pueden realizar mediante trekking.'],
    ['¿Qué formación tiene el equipo del parador?', 'En cada reserva contamos con personal capacitado para coordinar las actividades de forma segura. Entre nuestros coordinadores hay guardavidas y profesores de Educación Física.'],
  ]);

  const canales = canalesRenderizados(html);
  assert.deepEqual(canales.map(({ canal, elemento }) => [canal, elemento]), [['whatsapp', 'button'], ['gmail', 'button'], ['instagram', 'a']]);
  for (const canal of canales.slice(0, 2)) assert.match(canal.atributos, /\bdisabled\b/);
  assert.match(canales[2].atributos, /href="https:\/\/www\.instagram\.com\/parador_elcamello\/"/);

  const pie = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0];
  assert.ok(pie);
  assert.ok(pie.includes(lemaEnRevision));
  assert.match(pie, /src="[^"]*valle-atardecer/);
  assert.match(pie, /alt="Parador El Camello"/);
  assert.match(pie, /<button\b[^>]*\baria-label="WhatsApp"[^>]*disabled/);
  assert.match(pie, /<button\b[^>]*\baria-label="Correo electrónico"[^>]*disabled/);
  assert.match(pie, /<a\b[^>]*href="https:\/\/www\.instagram\.com\/parador_elcamello\/"[^>]*aria-label="Instagram"/);
  assert.doesNotMatch(pie, /href="\/#/);
});

test('la franja de la principal abre la galería y permite volver a la sección', async () => {
  const base = await desarrollo.url;
  const principal = await (await cargar(base, '/')).text();
  const seccion = principal.match(/<section\b[^>]*id="galeria"[\s\S]*?<\/section>/)?.[0];
  assert.ok(seccion, 'La principal debe mostrar la franja de Galería');
  assert.match(seccion, /<p\b[^>]*>Un recorrido por los paisajes y actividades de El Camello<\/p>/);
  assert.match(seccion, /^<section\b[^>]*\btabindex="-1"/);
  assert.ok(principal.indexOf(seccion) > principal.indexOf('id="consulta"'));
  assert.ok(principal.indexOf(seccion) < principal.indexOf('<footer'));
  const destino = seccion.match(/href="([^"]*)"[^>]*aria-label="Ver todas las fotos"/)?.[1];
  assert.equal(destino, '/galeria/');
  const respuesta = await cargar(base, destino);
  assert.equal(respuesta.status, 200);
  const html = await respuesta.text();
  assert.match(html, /<h1\b[^>]*>Galería<\/h1>/);
  assert.match(html, /href="\/#galeria"/);
  assert.match(html, /<main\b[^>]*\bclass="contenido-inmersivo"/);
  assert.doesNotMatch(html, /<button\b|data-cabecera|<footer\b/);
  const fotos = Array.from(html.matchAll(/<img\b[^>]*?\bsrc="([^"]+)"[^>]*?\balt="([^"]+)"/g))
    .filter(([, src]) => !src.includes('parador-el-camello'));
  assert.equal(fotos.length, 42, 'La galería de revisión debe ofrecer la selección sin repetir las fotos');
  assert.equal(new Set(fotos.map(([, fuente]) => fuente)).size, fotos.length);
  for (const [, src] of fotos) assert.equal((await cargar(base, src.replaceAll('&amp;', '&'))).status, 200, src);
});

test('las vistas retiradas y las fichas inexistentes ya no tienen ruta', async () => {
  const base = await desarrollo.url;
  for (const ruta of ['/prototipo-visual/', '/revision-parador/', '/revision-propuestas/', '/revision-informacion/', '/propuestas/inexistente/', '/propuestas/cumpleanos-adultos/', '/pruebas/propuestas-stack2/', '/pruebas/nosotros/', '/pruebas/nosotros/imagenes/portico/']) {
    assert.equal((await cargar(base, ruta)).status, 404, ruta);
  }
});

test('el build público reúne los bloques disponibles y protege los borradores', () => {
  compilar();
  const dist = join(raiz, 'dist');
  const html = readFileSync(join(dist, 'index.html'), 'utf8');
  assert.match(html, /href="\/galeria\//);
  const galeria = readFileSync(join(dist, 'galeria', 'index.html'), 'utf8');
  assert.match(galeria, /href="\/#galeria"/);
  assert.doesNotMatch(galeria, /c(?:15|16)-galeria-/);
  for (const id of ['presentacion', 'el-parador', 'propuestas', 'ubicacion', 'consulta']) {
    assert.ok(html.includes(`id="${id}"`), id);
  }
  assert.doesNotMatch(html, /href="\/#(?:nosotros|preguntas-frecuentes)|Team Building en la montaña|Recursos Humanos de empresas|wa\.me|más de 15 años de trayectoria/);
  assert.doesNotMatch(html, /<div\b[^>]*\bdata-transicion-nosotros/);
  assert.doesNotMatch(html, /href="\/propuestas\//);
  assert.doesNotMatch(html, /data-recorrido-actividades|data-recorrido-instalaciones|data-panel-propuesta|c15-(?:parador|propuesta|nosotros|ubicacion)-/);
  const presentacion = html.slice(html.indexOf('id="presentacion"'), html.indexOf('id="el-parador"'));
  assert.match(presentacion, /<h1\b[^>]*>Un lugar para compartir la montaña<\/h1>/);
  assert.match(presentacion, /Exclusividad/);
  for (const texto of [lemaEnRevision, ...frasesEnRevision]) assert.ok(!presentacion.includes(texto), texto);
  assert.doesNotMatch(comprobarMapa(html), /traslado de ida y vuelta/);
  assert.deepEqual(canalesRenderizados(html).map(({ canal }) => canal), ['instagram']);
  const pie = html.match(/<footer\b[\s\S]*?<\/footer>/)?.[0];
  assert.ok(pie);
  assert.match(pie, /Un lugar para compartir la montaña/);
  assert.doesNotMatch(pie, /aria-label="(WhatsApp|Correo electrónico)"/);
  assert.ok(!pie.includes(lemaEnRevision));
  assert.equal(existsSync(join(dist, 'propuestas')), false);
  assert.equal(existsSync(join(dist, 'cumpleanos')), false);
  assert.equal(existsSync(join(dist, '404.html')), true);
  assert.ok(readdirSync(dist, { recursive: true }).every(archivo => !/c15-(parador|propuesta|nosotros|ubicacion)-|c16-(actividad|instalacion|empresas|cumpleanos|primaria|galeria)-/.test(archivo)));
  assert.ok(readdirSync(dist, { recursive: true }).every(archivo => !/c17-nosotros-portico-vertical/.test(archivo)));
  assert.ok(readdirSync(dist).every(archivo => !/^(revision-|prototipo-)/.test(archivo)));
});

test('un build con datos aprobados conecta la principal, la ficha pública y su WhatsApp', () => {
  const fixture = crearFixturePropuestas();
  try {
    compilar(fixture.raizFixture);
    const dist = join(fixture.raizFixture, 'dist');
    const inicio = readFileSync(join(dist, 'index.html'), 'utf8');
    const ubicacion = comprobarMapa(inicio);
    assert.match(ubicacion, /<\/iframe>[\s\S]*Texto aprobado de prueba\s*<strong\b[^>]*>traslado confirmado<\/strong>\s*<span\b[^>]*>para el grupo de prueba<\/span>/);
    const ficha = readFileSync(join(dist, 'propuestas', slugFixture, 'index.html'), 'utf8');
    const cumple = readFileSync(join(dist, 'cumpleanos', 'index.html'), 'utf8');
    assert.ok(inicio.includes(`href="/propuestas/${slugFixture}/"`));
    assert.match(inicio, /href="\/cumpleanos"/);
    assert.match(cumple, /<h1\b[^>]*aria-label="Cumpleaños de prueba"/);
    assert.match(inicio, /id="nosotros"/);
  assert.doesNotMatch(inicio, /c15-nosotros-|Retrato provisional generado con IA/);
    const inicioPreguntas = inicio.indexOf('id="preguntas-frecuentes"');
    assert.notEqual(inicioPreguntas, -1);
    const preguntas = inicio.slice(inicioPreguntas, inicio.indexOf('</section>', inicioPreguntas));
    assert.match(preguntas, /¿Pregunta general de prueba\?/);
    assert.doesNotMatch(preguntas, /role="tablist"|¿De dónde viene el nombre El Camello\?/);
    const canales = canalesRenderizados(inicio);
    assert.deepEqual(canales.map(({ canal, elemento }) => [canal, elemento]), [['whatsapp', 'a'], ['gmail', 'a'], ['instagram', 'a']]);
    assert.ok(canales[0].atributos.includes(`href="https://wa.me/${numeroFixture}?text=${encodeURIComponent(mensajeFixture)}"`));
    assert.ok(canales[1].atributos.includes(`href="mailto:${correoFixture}"`));
    const cabecera = ficha.match(/<header\b[\s\S]*?<\/header>/)?.[0];
    assert.ok(cabecera?.includes(`href="https://wa.me/${numeroFixture}?text=${encodeURIComponent(mensajeFixture)}"`));
    assert.match(cabecera, /href="\/#propuestas"[^>]*aria-current="true"/);
    assert.match(ficha, /<h1\b[^>]*aria-label="Jornada de equipo de prueba"/);
    assert.match(ficha, /data-portada-propuesta/);
    assert.doesNotMatch(ficha, /data-franja-galeria|id="preguntas-propuesta"|c15-(?:ficha|propuesta)-/);
    assert.ok(ficha.includes(`https://wa.me/${numeroFixture}?text=${encodeURIComponent(mensajeFixture)}`));
    assert.match(ficha, /href="\/#propuestas"/);
    const pie = ficha.match(/<footer\b[\s\S]*?<\/footer>/)?.[0];
    assert.ok(pie?.includes(`href="https://wa.me/${numeroFixture}?text=${encodeURIComponent(mensajeFixture)}"`));
    assert.ok(pie?.includes(`href="mailto:${correoFixture}"`));
    assert.doesNotMatch(ficha, /15[.,]?001|De 10:00 a 20:00 horas|>Duración<\/dt>|Recursos Humanos de empresas|Organización de torneos de fútbol y vóley|Sacá a tu equipo de la rutina/);
    assert.ok(readdirSync(dist, { recursive: true }).every(archivo => !archivo.includes('foto-pendiente-fixture')));
  } finally {
    fixture.borrar();
  }
});
