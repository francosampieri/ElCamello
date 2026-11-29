import { origenComercial, paraLectura, provisional } from './editorial.ts';
import type { Unidad, Vínculos } from './editorial.ts';

const categorias = [
  { id: 'reservas', nombre: 'Reservas' },
  { id: 'el-parador', nombre: 'El Parador' },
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
  pregunta(
    'como-reservar',
    '¿Cómo hago una reserva?',
    'Escribinos por WhatsApp y contanos qué encuentro querés organizar, cuántas personas serían y qué fechas tenés en mente. Con esos datos te asesoramos y coordinamos la reserva.',
  ),
  pregunta(
    'tamano-grupo',
    '¿Hay un mínimo o un máximo de personas para reservar?',
    'Sí. El mínimo es de 10 personas por grupo. La capacidad máxima depende del tipo de encuentro. Contanos tu idea y te asesoramos.',
  ),
  pregunta(
    'a-medida',
    '¿Puedo organizar un evento distinto a los que aparecen en la web?',
    'Sí. En El Camello armamos encuentros a medida. ¡Contanos qué tenés en mente y nosotros lo hacemos posible!',
  ),
  pregunta(
    'exclusividad',
    '¿Tenemos que compartir las instalaciones?',
    'Durante la reserva, todo el parador queda en exclusiva para tu grupo.',
    { categoria: 'el-parador' },
  ),
  pregunta(
    'pernocte',
    '¿Podemos quedarnos a dormir en el parador?',
    'Sí. El parador cuenta con camas para 16 personas. Si querés organizar un campamento, consultanos y vemos la posibilidad.',
    { categoria: 'el-parador' },
  ),
  pregunta(
    'equipamiento-cocina',
    '¿Con qué equipamiento cuenta la cocina?',
    'La cocina está equipada con heladera, horno, horno pizzero, utensilios de cocina y vajilla. Además, el predio cuenta con dos parrillas.',
    { categoria: 'el-parador' },
  ),
  pregunta(
    'caminata',
    '¿Cómo es la caminata?',
    'Es una caminata optativa hasta una cueva detrás del parador. El recorrido es llano, está pensado para todo público y dura aproximadamente una hora y media.',
    { categoria: 'el-parador' },
  ),
  pregunta(
    'origen-del-nombre',
    '¿De dónde viene el nombre El Camello?',
    'El nombre surge del Cerro El Camello, ubicado detrás del predio, un cerro característico de la zona y uno de los recorridos que se pueden realizar mediante trekking.',
    { categoria: 'nosotros' },
  ),
  pregunta(
    'formacion-del-equipo',
    '¿Qué formación tiene el equipo del parador?',
    'En cada reserva contamos con personal capacitado para coordinar las actividades de forma segura. Entre nuestros coordinadores hay guardavidas y profesores de Educación Física.',
    { categoria: 'nosotros' },
  ),
  pregunta(
    'dinamica-empresas',
    '¿Podemos organizar nuestras propias actividades?',
    'Sí. Pueden armar su propia jornada, combinar sus actividades con los torneos que organizamos o simplemente disfrutar del predio en exclusiva. Ustedes eligen cómo quieren pasar el día.',
    { referencias: { propuestas: ['empresas'] } },
  ),
  pregunta(
    'visita-previa-empresas',
    '¿Podemos conocer el parador antes de reservar?',
    'Sí. Podemos coordinar una visita para que recorran el predio y para planear en conjunto la jornada y las actividades que mejor se adapten a su equipo.',
    { referencias: { propuestas: ['empresas'] } },
  ),
  pregunta(
    'comida-propia-cumpleanos',
    '¿Podemos llevar nuestra propia comida?',
    'Sí. Pueden traer su comida y usar la cocina equipada y las parrillas del parador. Si prefieren que nos encarguemos nosotros, ofrecemos gastronomía a medida para tu cumpleaños.',
    { referencias: { propuestas: ['cumpleanos-adultos'] } },
  ),
  pregunta('faq-faltante-primaria', 'Faltante', 'Faltante', { referencias: { propuestas: ['primaria-padres'] } }),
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
