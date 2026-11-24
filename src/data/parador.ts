import { confirmado, estructura, origenComercial, pendiente, provisional, relevamiento } from './editorial.ts';
import type { Unidad } from './editorial.ts';

const validarContacto = { responsable: 'La dueña y el responsable comercial' };

export const identidad = {
  id: 'el-camello',
  unidades: {
    nombre: confirmado('Parador El Camello', relevamiento),
    localidad: confirmado('Cacheuta, Mendoza', relevamiento),
    tituloPresentacion: provisional('La montaña para tu grupo', 'Revisar el titular de presentación.', origenComercial),
    presentacion: provisional([
      'El predio queda en exclusiva para tu grupo.',
      'Hay juegos y actividades al aire libre.',
      'Armamos el encuentro a tu medida.',
    ].join('\n'), 'Revisar el texto de presentación.', origenComercial),
    fortalezas: confirmado(['Exclusividad', 'Paisaje de montaña', 'Variedad de actividades', 'Personalización'], relevamiento),
    historia: provisional('El nombre del parador está relacionado con el cerro El Camello. La familia que recibe a los grupos tiene más de 15 años de experiencia en complejos turísticos y recreativos.', 'Validar el texto de historia y el origen del nombre.', {
      ...origenComercial, fuente: `${estructura} y ${relevamiento}`,
    }),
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
    descripcion: provisional('Contanos qué querés festejar y cómo te imaginás el encuentro.', 'Revisar el texto del bloque de consulta.', origenComercial),
  },
};
