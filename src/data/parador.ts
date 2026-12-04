import { confirmado, estructura, origenComercial, pendiente, provisional, relevamiento } from './editorial.ts';
import type { Unidad } from './editorial.ts';

const validarContacto = { responsable: 'La dueña y el responsable comercial' };
const textoElegidoC16 = { ...origenComercial, fuente: 'Texto elegido por Franco durante C-16' };

export const identidad = {
  id: 'el-camello',
  unidades: {
    nombre: confirmado('Parador El Camello', relevamiento),
    localidad: confirmado('Cacheuta, Mendoza', relevamiento),
    tituloPresentacion: provisional('Encuentros en la montaña. A tu manera', 'Confirmar el lema con la dueña.', textoElegidoC16),
    presentacion: provisional([
      'Predio exclusivo para tu grupo de 10 o más personas',
      'Planes llenos de actividades y naturaleza',
      'Armá tu encuentro a tu manera, nosotros lo hacemos posible',
    ].join('\n'), 'Confirmar las frases y el mínimo general de 10 personas con la dueña.', textoElegidoC16),
    fortalezas: confirmado(['Exclusividad', 'Paisaje de montaña', 'Variedad de actividades', 'Personalización'], relevamiento),
    historia: provisional([
      'Parador El Camello es un complejo recreativo y turístico en Cacheuta, Mendoza, rodeado de montañas y naturaleza.',
      'Somos una familia con 15 años en el rubro. Hoy seguimos trabajando con la misma pasión y dedicación para que cada visitante disfrute de un día especial y diferente.',
    ].join('\n\n'), 'Confirmar el texto de Nosotros con la dueña.', { ...origenComercial, fuente: 'Texto elegido por Franco durante C-17' }),
    retratos: pendiente('Identificar y aprobar los retratos de la dueña y la familia para Nosotros.', {
      fuente: 'documentacion/revision-medios/faltantes-c04.md', responsable: 'La dueña',
    }) as Unidad<readonly string[]>,
  },
};

export const contacto: {
  id: string;
  unidades: {
    whatsapp: Unidad<string>;
    mensajeGeneral: Unidad<string>;
    mensajePersonalizado: Unidad<string>;
    correo: Unidad<string>;
    instagram: Unidad<string>;
    direccion: Unidad<string>;
    indicaciones: Unidad<string>;
    enlaceMapa: Unidad<string>;
  };
} = {
  id: 'canales',
  unidades: {
    whatsapp: provisional('+54 261 659-3964', 'Comprobar el destinatario en WhatsApp y registrar su formato internacional validado.', {
      ...validarContacto,
      fuente: 'Número proporcionado por Franco durante C-05',
    }),
    mensajeGeneral: provisional('¡Hola! Quisiera conocer las actividades y opciones para visitar El Camello con mi grupo.', 'Revisar con la dueña antes de habilitar el enlace.', validarContacto),
    mensajePersonalizado: provisional('¡Hola! Quisiera armar una propuesta a medida para mi grupo. ¿Podemos conversar sobre la fecha y las actividades?', 'Revisar con la dueña antes de habilitar el enlace.', validarContacto),
    correo: pendiente('Confirmar la dirección de Gmail del parador para el bloque Contacto.', validarContacto),
    instagram: confirmado('https://www.instagram.com/parador_elcamello/', 'Perfil compartido por Franco en el chat del proyecto'),
    direccion: pendiente('Confirmar la dirección escrita del predio.', validarContacto),
    indicaciones: pendiente('Confirmar las indicaciones para acceder al predio.', validarContacto),
    enlaceMapa: confirmado('https://maps.app.goo.gl/UcHsSwvudnN9VFFT9', 'Enlace directo a Google Maps proporcionado por Franco durante C-08'),
  },
};

export const consultaGeneral = {
  id: 'arma-tu-propuesta',
  unidades: {
    titulo: confirmado('Armá tu propuesta', estructura),
    descripcion: provisional('Actividades, gastronomía y todo lo que necesites para un encuentro a tu manera.', 'Confirmar con la dueña el texto elegido por Franco durante C-17.', origenComercial),
  },
};
