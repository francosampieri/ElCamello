import { appendFileSync, cpSync, mkdirSync, mkdtempSync, realpathSync, rmSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { raiz } from './astro.mjs';

export const numeroFixture = '541100000000';
export const mensajeFixture = '¿Podemos reservar para un equipo?';
export const slugFixture = 'jornada-equipo-prueba';
export const correoFixture = 'contacto@example.com';

export function crearFixturePropuestas() {
  const temporales = resolve(raiz, 'node_modules/.cache');
  mkdirSync(temporales, { recursive: true });
  const raizFixture = mkdtempSync(join(temporales, 'sitio-'));
  for (const entrada of ['src', 'public', 'astro.config.mjs', 'tsconfig.json']) {
    cpSync(join(raiz, entrada), join(raizFixture, entrada), { recursive: true });
  }

  const editor = (archivo, codigo) => appendFileSync(join(raizFixture, 'src', 'data', archivo), '\n' + codigo + '\n');
  editor('propuestas.ts', `
const propuestaFixture = propuestas.find(propuesta => propuesta.id === 'empresas');
if (!propuestaFixture) throw new Error('Falta la propuesta de empresas');
Object.assign(propuestaFixture.unidades, {
  titulo: confirmado('Jornada de equipo de prueba', 'Fixture'),
  slug: confirmado(${JSON.stringify(slugFixture)}, 'Fixture'),
  precio: confirmado({ importe: 15001, moneda: 'ARS', por: 'persona' }, 'Fixture'),
  mensajeWhatsApp: confirmado(${JSON.stringify(mensajeFixture)}, 'Fixture'),
});
const cumpleFixture = propuestas.find(propuesta => propuesta.id === 'cumpleanos-adultos');
if (!cumpleFixture) throw new Error('Falta la propuesta de cumpleaños');
cumpleFixture.unidades.titulo = confirmado('Cumpleaños de prueba', 'Fixture');
`);
  editor('parador.ts', `
Object.assign(contacto.unidades, {
  whatsapp: confirmado(${JSON.stringify(numeroFixture)}, 'Fixture'),
  mensajeGeneral: confirmado(${JSON.stringify(mensajeFixture)}, 'Fixture'),
  correo: confirmado(${JSON.stringify(correoFixture)}, 'Fixture'),
  traslado: confirmado({ introduccion: 'Texto aprobado de prueba', enfasis: 'traslado confirmado', cierre: 'para el grupo de prueba' }, 'Fixture'),
});
identidad.unidades.historia = confirmado('Historia familiar aprobada de prueba', 'Fixture');
`);
  editor('preguntas.ts', `
import { confirmado } from './editorial.ts';
faqs.push({
  id: 'pregunta-general-fixture',
  unidades: { contenido: confirmado({ pregunta: '¿Pregunta general de prueba?', respuesta: 'Respuesta aprobada.' }, 'Fixture') },
});
`);
  const fotos = join(raizFixture, 'src/assets/medios');
  cpSync(join(fotos, 'pileta-deck.webp'), join(fotos, 'foto-pendiente-fixture.webp'));

  return {
    raizFixture,
    borrar() {
      const destino = realpathSync(raizFixture);
      if (dirname(destino) !== realpathSync(temporales)) throw new Error('Ruta inesperada del fixture');
      rmSync(destino, { recursive: true, force: true });
    },
  };
}
