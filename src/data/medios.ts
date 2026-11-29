import type { Unidad } from './editorial.ts';
import { confirmado, provisional } from './editorial.ts';

type Medio = {
  id: string;
  recurso: { tipo: 'imagen' | 'video'; referencia: string };
  unidades: { textoAlternativo?: Unidad<string>; contexto?: Unidad<string> };
};

function foto(id: string, alternativo: string, origen: string, uso: string): Medio {
  return {
    id,
    recurso: { tipo: 'imagen', referencia: `${id}.webp` },
    unidades: {
      textoAlternativo: confirmado(alternativo, origen),
      contexto: provisional(uso, 'Comprobar el recorte y su aplicación en la sección definitiva.', {
        fuente: origen, responsable: 'Franco',
      }),
    },
  };
}

const originales = '../fotos/Fotos/Instalaciones/';
const originalesCumpleanos = '../fotos/Fotos/Propuestas/Cumpleaños/';
const originalesEscolares = '../fotos/Fotos/Propuestas/Escolares/';
export const medios: readonly Medio[] = [
  foto('predio-atardecer', 'Árboles, guirnaldas y mesas del predio al atardecer', originales + 'Paisaje/DSC_0080.jpg', 'Vista general para El Parador.'),
  foto('pileta-deck', 'Pileta con deck de madera y árboles al pie de la montaña', originales + 'Pileta/7fdbcac0-30c2-4fb6-afee-b97da6ad6dcc.jpg', 'Vista general del sector acuático.'),
  foto('relieve-montana', 'Relieve montañoso y árboles bajo el cielo de Cacheuta', originales + 'Paisaje/_DSC0119.jpg', 'Entorno para El Parador, sin atribuir un nombre al cerro.'),
  foto('c16-empresas-voley-portada', 'Un grupo juega al vóley en la cancha entre los árboles', '../fotos/Fotos/Actividades/Voley/voley_horizontal.png', 'Portada de Empresas.'),
  foto('c16-empresas-palestra', 'Una persona escala la palestra del parador', '../fotos/Fotos/Actividades/Palestra/palestra_cuadrada.jpg', 'Franja de Empresas.'),
  foto('c16-empresas-voley', 'Jugadores saltan junto a la red de vóley', '../fotos/Fotos/Actividades/Voley/voley_cuadrada.jpg', 'Franja de Empresas.'),
  foto('c16-empresas-comida', 'Un grupo comparte una comida en una mesa larga al aire libre', originales + 'Quincho/comida_cuadrada.jpg', 'Franja de Empresas.'),
  foto('c15-ficha-cumple-torta', 'Torta de cumpleaños en el jardín', originalesCumpleanos + 'IMG_5638.MOV', 'Franja de Cumpleaños de adultos.'),
  foto('c16-cumpleanos-reunion', 'Un grupo comparte una comida en una mesa larga entre los árboles', originalesCumpleanos + 'reunion_cuadrado.jpg', 'Franja de Cumpleaños de adultos.'),
  foto('c16-cumpleanos-mesas', 'Mesas y bancos de madera en la terraza del parador', originalesCumpleanos + 'mesas_cuadrado.jpg', 'Franja de Cumpleaños de adultos.'),
  foto('c16-cumpleanos-palestra', 'Un chico con casco junto a la palestra del parador', originalesCumpleanos + 'infantiles_cuadrado.jpg', 'Franja de Cumpleaños.'),
  foto('c16-primaria-img-4719', 'Un grupo posa frente a la palestra del parador', originalesEscolares + 'IMG_4719.JPG', 'Portada de la ficha de Día de campo entre compañeros.'),
  foto('c15-parador-juegos', 'Un grupo juega al metegol al aire libre', '../fotos/Fotos/Actividades/Metegol/_DSC0017.jpg', 'Franja de Día de campo entre compañeros.'),
  foto('c15-propuesta-primaria', 'Un grupo escucha a una coordinadora en el césped del parador', 'Foto reutilizada de C-15 en src/assets/medios/c15-propuesta-primaria.webp', 'Franja de Día de campo entre compañeros.'),
  foto('c16-primaria-tobogan', 'Una persona baja por el tobogán de agua', originalesEscolares + 'tobogan_cuadrado.png', 'Franja de Día de campo entre compañeros.'),
  foto('c16-primaria-caminata', 'Un grupo camina por un sendero de montaña', originalesEscolares + 'caminata_cuadrada.jpg', 'Franja de Día de campo entre compañeros.'),
  foto('c16-primaria-cueva', 'Un grupo recorre el interior de la cueva', originalesEscolares + 'cueva_cuadrado.png', 'Franja de Día de campo entre compañeros.'),
];

export function resolverFoto(id: string, fuente: readonly Medio[] = medios) {
  const medio = fuente.find(item => item.id === id && item.recurso.tipo === 'imagen');
  const alt = medio?.unidades.textoAlternativo;
  if (medio && alt?.estado === 'confirmado' && alt.valor.trim()) {
    return { referencia: medio.recurso.referencia, textoAlternativo: alt.valor, contexto: medio.unidades.contexto };
  }
}
