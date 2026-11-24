import equipo from '../assets/medios/c15-parador-voley.webp';
import cumpleanos from '../assets/medios/c15-propuesta-cumpleanos.webp';
import primaria from '../assets/medios/c15-propuesta-primaria.webp';

// Ejemplos de C-15. La selección y los textos comerciales se revisan aparte.
export const propuestasDeMuestra = [
  {
    id: 'empresas',
    titulo: 'Jornadas de equipo',
    resumen: 'Un día al aire libre para jugar, compartir y salir de la rutina con tu equipo.',
    foto: equipo,
    alt: 'Un grupo juega al vóley entre los árboles del parador',
    foco: '51% 51%',
  },
  {
    id: 'cumpleanos-adultos',
    titulo: 'Cumpleaños en la montaña',
    resumen: 'Festejá con tu gente, con lugar para comer juntos y seguir la fiesta al aire libre.',
    foto: cumpleanos,
    alt: 'Guirnaldas, globos y luces de un cumpleaños en el parador',
    foco: 'center 47%',
  },
  {
    id: 'primaria-padres',
    titulo: 'Día de campo para primaria',
    resumen: 'Una salida para que los compañeros jueguen y compartan un día en la montaña.',
    foto: primaria,
    alt: 'Un grupo escolar escucha a una coordinadora en el césped del parador',
    foco: 'center 61%',
  },
];

export type PanelDePropuesta = (typeof propuestasDeMuestra)[number] & { href: string };
