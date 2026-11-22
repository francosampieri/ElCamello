import { appendFileSync, cpSync, mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { raiz } from './astro.mjs';

export const historiaFixture = 'El nombre está relacionado con el cerro El Camello. La familia tiene más de 15 años de experiencia en complejos turísticos y recreativos.';
export const retratoFixture = 'Retrato de prueba con identidad y uso aprobados';
export const mapaFixture = 'https://mapa.example/entrada';
export const numeroFixture = '541100000000';
export const mensajeFixture = 'Consulta general de prueba. ¿Sábado + domingo & feriado?';

export function crearFixtureInformacion({ incompleta = false } = {}) {
  const temporales = join(raiz, 'node_modules', '.cache');
  mkdirSync(temporales, { recursive: true });
  const raizFixture = mkdtempSync(join(temporales, 'c08-'));
  for (const elemento of ['src', 'astro.config.mjs', 'tsconfig.json']) {
    cpSync(join(raiz, elemento), join(raizFixture, elemento), { recursive: true });
  }
  const editar = (archivo, codigo) => appendFileSync(join(raizFixture, 'src', 'data', archivo), '\n' + codigo + '\n');
  editar('parador.ts', incompleta ? `
Object.assign(identidad.unidades, {
  retratos: provisional(['retrato-fixture'], 'La dueña debe identificar el retrato.'),
});
Object.assign(contacto.unidades, {
  direccion: confirmado('Dirección sintética', 'Fixture'),
  indicaciones: provisional('Indicaciones sin confirmar', 'Revisar las indicaciones.'),
  enlaceMapa: confirmado('http://mapa.example/entrada', 'Fixture'),
  whatsapp: confirmado(${JSON.stringify(numeroFixture)}, 'Fixture'),
});
` : `
Object.assign(identidad.unidades, {
  historia: confirmado(${JSON.stringify(historiaFixture)}, 'Fixture'),
  retratos: confirmado(['retrato-fixture'], 'Fixture'),
});
Object.assign(contacto.unidades, {
  direccion: confirmado('Dirección sintética', 'Fixture'),
  indicaciones: confirmado('Indicaciones sintéticas', 'Fixture'),
  enlaceMapa: confirmado(${JSON.stringify(mapaFixture)}, 'Fixture'),
  whatsapp: confirmado(${JSON.stringify(numeroFixture)}, 'Fixture'),
  mensajeGeneral: confirmado(${JSON.stringify(mensajeFixture)}, 'Fixture'),
  mensajePersonalizado: confirmado('Consulta personalizada separada', 'Fixture'),
});
`);
  cpSync(join(raizFixture, 'src/assets/medios/predio-atardecer.webp'), join(raizFixture, 'src/assets/medios/retrato-fixture.webp'));
  cpSync(join(raizFixture, 'src/assets/medios/predio-atardecer.webp'), join(raizFixture, 'src/assets/medios/retrato-pendiente-fixture.webp'));
  editar('medios.ts', `
Object.assign(medios, { [medios.length]: {
  id: 'retrato-fixture',
  recurso: { tipo: 'imagen', referencia: 'retrato-fixture.webp' },
  unidades: {
    textoAlternativo: confirmado(${JSON.stringify(retratoFixture)}, 'Fixture'),
    contexto: confirmado('Identidad y uso en Nosotros aprobados para la prueba.', 'Fixture'),
  },
} });
`);
  if (!incompleta) editar('preguntas.ts', `
import { confirmado } from './editorial.ts';
faqs.push({
  id: 'pregunta-general-fixture',
  unidades: { contenido: confirmado({ pregunta: '¿Pregunta general confirmada?', respuesta: 'Respuesta general confirmada.' }, 'Fixture') },
});
`);
  writeFileSync(join(raizFixture, 'src/pages/prueba-informacion.astro'), `---
import BaseLayout from '../layouts/BaseLayout.astro';
const componentes = import.meta.glob([
  '../components/Nosotros.astro',
  '../components/Ubicacion.astro',
  '../components/PreguntasFrecuentes.astro',
  '../components/CierreContacto.astro',
], { eager: true, import: 'default' });
const Nosotros = componentes['../components/Nosotros.astro'];
const Ubicacion = componentes['../components/Ubicacion.astro'];
const PreguntasFrecuentes = componentes['../components/PreguntasFrecuentes.astro'];
const CierreContacto = componentes['../components/CierreContacto.astro'];
---
<BaseLayout title="Prueba de información">
  <h1>Prueba de información</h1>
  {Nosotros && <Nosotros />}
  {Ubicacion && <Ubicacion />}
  {PreguntasFrecuentes && <PreguntasFrecuentes />}
  {CierreContacto && <CierreContacto />}
</BaseLayout>
`);
  return {
    raizFixture,
    borrar() {
      const destino = realpathSync(raizFixture);
      if (dirname(destino) !== realpathSync(temporales)) throw new Error('Ruta inesperada del fixture');
      rmSync(destino, { recursive: true, force: true });
    },
  };
}
