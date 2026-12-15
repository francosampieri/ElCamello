import { confirmado, estructura, origenComercial, provisional, relevamiento } from './editorial.ts';
import type { Unidad, Vínculos } from './editorial.ts';

export type Propuesta = Vínculos & {
  id: string;
  rutaRaiz?: true;
  unidades: {
    titulo: Unidad<string>;
    slug: Unidad<string>;
    publico: Unidad<string>;
    resumen: Unidad<string>;
    bajada?: Unidad<string>;
    descripcion: Unidad<string>;
    incluidos: Unidad<string[]>;
    opcionales: Unidad<string[]>;
    duracion?: Unidad<string>;
    capacidad?: Unidad<string>;
    duracionYCapacidad?: Unidad<string>;
    precio?: Unidad<{ importe: number; moneda: 'ARS'; por: 'persona' }>;
    mensajeWhatsApp: Unidad<string>;
    portada?: Unidad<string>;
    medios: Unidad<string[]>;
  };
};

function ejemplo<T>(valor: T, revisar: string) {
  return provisional(valor, revisar, origenComercial);
}

function borradorWhatsApp(valor: string) {
  return provisional(valor, 'Revisar el mensaje con la dueña antes de habilitar el enlace.', {
    fuente: 'Borrador redactado en C-05 a pedido de Franco',
    responsable: 'Franco y la dueña',
  });
}

export const propuestas: readonly Propuesta[] = [
  {
    id: 'empresas',
    unidades: {
      titulo: ejemplo('Team Building en la montaña', 'Nombre elegido por Franco en C-16. Confirmar con la dueña.'),
      slug: ejemplo('eventos-para-empresas', 'Confirmar el slug público.'),
      publico: confirmado('Recursos Humanos de empresas', relevamiento),
      resumen: ejemplo('Jornadas al aire libre con actividades para competir sanamente y trabajar en equipo', 'Texto de la tarjeta elegido por Franco en C-16. Confirmar con la dueña.'),
      bajada: ejemplo('Naturaleza · Deportes · Equipo', 'Bajada de diseño elegida por Franco. Confirmar con la dueña.'),
      descripcion: ejemplo([
        'Sacá a tu equipo de la rutina con un día lleno de actividades en la montaña.',
        'Actividades y torneos deportivos que invitan a dejar los cargos a un lado, colaborar y competir por la victoria.',
        'Cerramos la jornada con una entrega de premios.',
      ].join('\n\n'), 'Texto de la ficha elegido por Franco en C-16. Confirmar con la dueña.'),
      incluidos: ejemplo([
        'Uso exclusivo del predio',
        'Organización de torneos de fútbol y vóley',
        'Cierre con entrega de premios',
      ], 'Incluidos elegidos por Franco en C-16. Confirmar los torneos con la dueña.'),
      opcionales: confirmado(['Traslado', 'Gastronomía', 'DJ'], relevamiento),
      duracion: ejemplo('De 10:00 a 20:00 horas', 'Validar el horario de la jornada.'),
      capacidad: ejemplo('De 10 a 35 personas', 'Validar límites para eventos empresariales.'),
      precio: provisional({ importe: 25000, moneda: 'ARS', por: 'persona' }, 'Sustituir el precio de ejemplo y decidir si se muestran precios.', { responsable: 'La dueña y el responsable comercial' }),
      mensajeWhatsApp: borradorWhatsApp('¡Hola! Estoy organizando una jornada para mi equipo. ¿Me cuentan qué actividades ofrecen para empresas y cómo consultar fechas?'),
      portada: ejemplo('c16-empresas-voley-portada', 'Confirmar la foto panorámica de Empresas con la dueña.'),
      medios: ejemplo(['c16-empresas-palestra', 'c16-empresas-voley', 'c16-empresas-comida'], 'Confirmar la selección de la franja de Empresas con la dueña.'),
    },
  },
  {
    id: 'cumpleanos-adultos',
    rutaRaiz: true,
    unidades: {
      titulo: ejemplo('Tu cumpleaños, a tu manera', 'Nombre elegido por Franco en C-16. Confirmar con la dueña.'),
      slug: confirmado('cumpleanos', 'Ruta elegida por Franco en C-16'),
      publico: confirmado('Adultos que organizan su cumpleaños', estructura),
      resumen: ejemplo('Festejá con tu gente, desde un día recreativo hasta un sunset en la montaña', 'Texto de la tarjeta elegido por Franco en C-16. Confirmar con la dueña.'),
      descripcion: ejemplo([
        'Festejá tu cumpleaños de una forma distinta. Vos elegís el plan y nosotros lo hacemos realidad.',
        'Disfrutá con tu gente con el camping en exclusiva o con un sunset con vistas a la montaña',
      ].join('\n\n'), 'Texto de la ficha elegido por Franco en C-16. Confirmar con la dueña.'),
      incluidos: ejemplo(['Uso exclusivo del predio', 'Cocina equipada y vajilla'], 'Incluidos elegidos por Franco en C-16. Confirmar con la dueña.'),
      opcionales: confirmado([
        'Traslados', 'Torta de cumpleaños', 'Decoración', 'Gastronomía', 'DJ',
      ], 'Selección de opcionales indicada por Franco a partir del relevamiento y C-16'),
      duracion: ejemplo('Consultar', 'Confirmar la duración de la propuesta con la dueña.'),
      capacidad: ejemplo('Consultar', 'Confirmar la capacidad de la propuesta con la dueña.'),
      mensajeWhatsApp: borradorWhatsApp('¡Hola! Estoy buscando un lugar para festejar un cumpleaños de adultos. ¿Me cuentan qué opciones hay para un grupo de amigos?'),
      medios: ejemplo([
        'c15-ficha-cumple-torta', 'c16-cumpleanos-reunion', 'predio-atardecer', 'c16-cumpleanos-mesas',
        'c16-cumpleanos-palestra', 'c17-galeria-tirolina',
      ], 'Confirmar la selección de la franja de Cumpleaños de adultos con la dueña.'),
    },
  },
  {
    id: 'primaria-padres',
    unidades: {
      titulo: ejemplo('Día de campo entre compañeros', 'Nombre elegido por Franco en C-16. Confirmar con la dueña.'),
      slug: ejemplo('dia-de-campo-primaria', 'Confirmar el slug público.'),
      publico: confirmado('Familias que organizan encuentros de compañeros de primaria', estructura),
      resumen: ejemplo('Un día para que los chicos jueguen y compartan actividades al aire libre', 'Texto de la tarjeta elegido por Franco en C-16. Confirmar con la dueña.'),
      descripcion: ejemplo([
        'Día en la naturaleza para que los chicos compartan fuera del aula.',
        'Recreación a cargo de nuestros coordinadores, juegos y deportes para que pasen un día inolvidable.',
      ].join('\n\n'), 'Texto de la ficha elegido por Franco en C-16. Confirmar con la dueña.'),
      incluidos: ejemplo([
        'Recreación con coordinadores', 'Uso exclusivo del predio', 'Cocina equipada y vajilla',
      ], 'Incluidos elegidos por Franco en C-16. Confirmar con la dueña.'),
      opcionales: confirmado(['Traslados', 'Gastronomía'], relevamiento),
      duracion: ejemplo('10:00 a 19:00 hs', 'Validar el horario de la jornada.'),
      capacidad: ejemplo('Consultar', 'Validar límites y condiciones para encuentros de primaria.'),
      mensajeWhatsApp: borradorWhatsApp('¡Hola! Somos un grupo de familias de primaria y queremos organizar un encuentro para los chicos. ¿Cómo podemos consultar actividades y fechas?'),
      portada: ejemplo('c16-primaria-img-4719', 'Confirmar la foto de portada de Día de campo entre compañeros con la dueña.'),
      medios: ejemplo([
        'c15-parador-juegos', 'c15-propuesta-primaria', 'c16-primaria-tobogan', 'c16-primaria-caminata', 'c16-primaria-cueva',
        'c17-primaria-tirolina', 'c17-primaria-sendero', 'c17-primaria-cueva-grupo', 'c17-galeria-sandia',
        'c17-primaria-futbol', 'c17-primaria-metegol', 'c17-primaria-palestra', 'c17-primaria-pool',
        'c17-primaria-tobogan', 'c17-primaria-voley', 'c17-primaria-pileta-borde', 'c17-primaria-pileta-grupo',
        'c17-primaria-combi', 'c17-primaria-picnic', 'c17-primaria-grupo-montana', 'c17-galeria-estudiantes-sendero',
      ], 'Confirmar la selección de la franja de Día de campo entre compañeros con la dueña.'),
    },
  },
];
