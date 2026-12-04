import equipo from '../assets/medios/c15-parador-voley.webp';
import cumpleanos from '../assets/medios/c16-cumpleanos-adultos-tarjeta.webp';
import primaria from '../assets/medios/c16-primaria-portada-escolar.webp';
import predio from '../assets/medios/predio-atardecer.webp';

export const fotoPersonalizada = {
  id: 'arma-tu-propuesta',
  foto: predio,
  alt: 'Mesas y luces del parador al atardecer, con la palestra y las montañas al fondo',
  foco: '65% center',
};

// Fotos y textos provisionales de las tarjetas durante la revisión editorial.
export const propuestasDeMuestra = [
  {
    id: 'empresas',
    foto: equipo,
    alt: 'Un grupo juega al vóley entre los árboles del parador',
    foco: '51% 51%',
  },
  {
    id: 'cumpleanos-adultos',
    foto: cumpleanos,
    alt: 'Guirnaldas, globos y luces de un cumpleaños en el parador',
    foco: 'center 47%',
  },
  {
    id: 'primaria-padres',
    foto: primaria,
    alt: 'Un grupo posa frente a la palestra del parador',
    foco: 'center 58%',
  },
];

export type PanelDePropuesta = (typeof propuestasDeMuestra)[number] & {
  titulo: string;
  resumen: string;
  href: string;
  etiquetaAccion?: string;
  whatsapp?: boolean;
};
