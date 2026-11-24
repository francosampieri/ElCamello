import { origenComercial, paraLectura, provisional } from './editorial.ts';
import type { Unidad, Vínculos } from './editorial.ts';

const categorias = [
  { id: 'reservas', nombre: 'Reservas' },
  { id: 'el-parador', nombre: 'El parador' },
  { id: 'nosotros', nombre: 'Nosotros' },
] as const;

type Pregunta = Vínculos & {
  id: string;
  categoria?: typeof categorias[number]['id'];
  unidades: {
    contenido: Unidad<{ pregunta: string; respuesta: string }>;
    medios?: Unidad<readonly string[]>;
  };
};

function pregunta(id: string, texto: string, respuesta: string, opciones: Pick<Pregunta, 'categoria' | 'referencias'> = {}): Pregunta {
  return {
    id,
    ...opciones,
    unidades: {
      contenido: provisional({ pregunta: texto, respuesta }, 'Validar pregunta y respuesta antes de publicar.', origenComercial),
    },
  };
}

export const faqs = [
  pregunta('como-reservar', '¿Cómo consulto por una fecha?', 'Escribinos por WhatsApp con la fecha que tenés en mente, el tipo de encuentro y cuántas personas serían.'),
  pregunta('exclusividad', '¿El parador queda para nuestro grupo?', 'Sí. Durante la reserva, el predio queda en exclusiva para tu grupo.'),
  pregunta('a-medida', '¿Podemos armar una propuesta a medida?', 'Sí. Contanos qué quieren festejar o compartir y vemos cómo adaptar la jornada a lo que tienen en mente.'),
  pregunta('tamano-grupo', '¿Cuántas personas pueden asistir?', 'Las condiciones se coordinan según la cantidad de personas y el tipo de encuentro.'),
  pregunta('actividades', '¿Qué actividades podemos hacer?', 'Hay palestra, vóley, ping-pong y metegol, entre otras opciones. Las actividades de la jornada se coordinan al armar la propuesta.', { categoria: 'el-parador' }),
  pregunta('pernocte', '¿Podemos quedarnos a dormir?', 'El parador tiene habitaciones. Consultá por disponibilidad y condiciones para tu grupo.', { categoria: 'el-parador' }),
  pregunta('verano', '¿Cuándo se puede usar la pileta?', 'La pileta funciona en temporada de verano. Si quieren incluirla en la jornada, consultanos por la fecha que tienen en mente.', { categoria: 'el-parador' }),
  pregunta('origen-del-nombre', '¿De dónde viene el nombre El Camello?', 'El nombre del parador viene del cerro El Camello, cerca de nuestro predio en Cacheuta.', { categoria: 'nosotros' }),
  pregunta('anfitriones', '¿Quién recibe a los grupos?', 'Somos una familia que lleva adelante el parador. Coordinamos con vos los detalles del encuentro y te recibimos cuando llega tu grupo.', { categoria: 'nosotros' }),
  pregunta('tipos-de-encuentro', '¿Qué tipo de encuentros reciben?', 'Recibimos grupos para cumpleaños, jornadas escolares y encuentros de empresa. También podemos conversar otras ideas para compartir un día en la montaña.', { categoria: 'nosotros' }),
  pregunta('dinamica-empresas', '¿Podemos conversar la dinámica del encuentro?', 'Contanos cómo es tu equipo y qué tipo de jornada está buscando.', { referencias: { propuestas: ['empresas'] } }),
  pregunta('horario-cumpleanos-adultos', '¿Puedo festejar de día o al atardecer?', 'Contanos qué horario tenés en mente y consultamos la disponibilidad para tu festejo.', { referencias: { propuestas: ['cumpleanos-adultos'] } }),
  pregunta('entretenimiento-cumpleanos-infantiles', '¿Qué opciones de entretenimiento podemos sumar?', 'Podés consultar por pelotero, mago o payaso y animación. Contanos las edades para conversar qué opciones se adaptan al grupo.', { referencias: { propuestas: ['cumpleanos-infantiles'] } }),
  pregunta('organizacion-primaria', '¿Las familias pueden organizar el encuentro?', 'Sí. Las familias pueden coordinar la fecha y la cantidad de chicos para armar el encuentro de compañeros.', { referencias: { propuestas: ['primaria-padres'] } }),
];

export function esPreguntaGeneral(pregunta: Pregunta) {
  return !pregunta.referencias?.propuestas?.length;
}

export function leerPreguntasGenerales(revision = false, fuente: readonly Pregunta[] = faqs) {
  return fuente.filter(esPreguntaGeneral).flatMap(({ unidades }) => {
    const contenido = paraLectura(unidades.contenido, revision);
    if (!contenido?.valor.pregunta.trim() || !contenido.valor.respuesta.trim()) return [];
    return [contenido];
  });
}

export function agruparPreguntasGenerales(revision = false, fuente: readonly Pregunta[] = faqs) {
  return categorias.flatMap(categoria => {
    const preguntas = leerPreguntasGenerales(revision, fuente.filter(pregunta => (pregunta.categoria ?? 'reservas') === categoria.id));
    return preguntas.length > 0 ? [{ ...categoria, preguntas }] : [];
  });
}
