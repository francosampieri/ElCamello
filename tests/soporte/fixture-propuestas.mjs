import { appendFileSync, cpSync, mkdirSync, mkdtempSync, realpathSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { raiz } from './astro.mjs';

export const mensajes = {
  empresas: 'Fixture empresas. ¿Sábado + domingo & feriado?',
  'cumpleanos-adultos': 'Fixture adultos. ¿Tarde + música?',
  'cumpleanos-infantiles': 'Fixture infantiles. ¿Juegos & torta?',
  'primaria-padres': 'Fixture primaria. ¿Día + recreación?',
  personalizado: 'Fixture personalizado. ¿Comida & encuentro?',
};
export const numeroFixture = '541100000000';

const datos = {
  empresas: { titulo: 'Jornada de equipo de prueba', slug: 'jornada-equipo-prueba' },
  'cumpleanos-adultos': { titulo: 'Cumpleaños de adultos de prueba', slug: 'adultos-prueba' },
  'cumpleanos-infantiles': { titulo: 'Cumpleaños infantil de prueba', slug: 'infantil-prueba' },
  'primaria-padres': { titulo: 'Encuentro de primaria de prueba', slug: '../primaria-invalida' },
};

export function crearFixturePropuestas() {
  const temporales = resolve(raiz, 'node_modules/.cache');
  mkdirSync(temporales, { recursive: true });
  const raizFixture = mkdtempSync(join(temporales, 'c07-'));
  for (const element of ['src', 'astro.config.mjs', 'tsconfig.json']) {
    cpSync(join(raiz, element), join(raizFixture, element), { recursive: true });
  }

  const editor = (archivo, codigo) => appendFileSync(join(raizFixture, 'src', 'data', archivo), '\n' + codigo + '\n');
  editor('propuestas.ts', `
const datosFixture = ${JSON.stringify(datos)};
const mensajesFixture = ${JSON.stringify(mensajes)};
for (const [id, caso] of Object.entries(datosFixture)) {
  const registro = propuestas.find(propuesta => propuesta.id === id);
  if (!registro) throw new Error('Falta el registro del fixture ' + id);
  Object.assign(registro.unidades, {
    titulo: confirmado(caso.titulo, 'Fixture'),
    slug: confirmado(caso.slug, 'Fixture'),
    resumen: confirmado('Resumen confirmado de prueba', 'Fixture'),
    mensajeWhatsApp: confirmado(mensajesFixture[id as keyof typeof mensajesFixture], 'Fixture'),
  });
}
const empresaFixture = propuestas.find(propuesta => propuesta.id === 'empresas');
if (!empresaFixture) throw new Error('Falta empresas en el fixture');
Object.assign(empresaFixture.unidades, {
  descripcion: confirmado('Descripción exclusiva de empresas de prueba', 'Fixture'),
  duracion: confirmado('Horario revisado de prueba', 'Fixture'),
  precio: confirmado({ importe: 15001, moneda: 'ARS', por: 'persona' }, 'Fixture'),
  medios: confirmado(['predio-atardecer', 'pileta-deck', 'sin-archivo'], 'Fixture'),
});
`);
  editor('medios.ts', `
const fotoFixture = medios.find(medio => medio.id === 'predio-atardecer');
if (!fotoFixture) throw new Error('Falta la foto del fixture');
fotoFixture.unidades.contexto = confirmado('Vista general del predio', 'Fixture');
Object.assign(medios, { [medios.length]: {
  id: 'sin-archivo',
  recurso: { tipo: 'imagen', referencia: 'sin-archivo-fixture.webp' },
  unidades: {
    textoAlternativo: confirmado('Imagen ausente de prueba', 'Fixture'),
    contexto: confirmado('Vista de prueba', 'Fixture'),
  },
} });
`);
  editor('preguntas.ts', `
import { confirmado } from './editorial.ts';
faqs.push({
  id: 'pregunta-confirmada-fixture',
  referencias: { propuestas: ['empresas'] },
  unidades: { contenido: confirmado({ pregunta: '¿Pregunta propia de prueba?', respuesta: 'Respuesta aprobada de prueba.' }, 'Fixture') },
});
`);
  editor('parador.ts', `
Object.assign(contacto.unidades, {
  whatsapp: confirmado(${JSON.stringify(numeroFixture)}, 'Fixture'),
  mensajeGeneral: confirmado('Consulta general de fixture', 'Fixture'),
  mensajePersonalizado: confirmado(${JSON.stringify(mensajes.personalizado)}, 'Fixture'),
});
`);

  writeFileSync(join(raizFixture, 'src/pages/prueba-conjunto.astro'), `---
import BaseLayout from '../layouts/BaseLayout.astro';
const Conjunto = Object.values(import.meta.glob('../components/ConjuntoPropuestas.astro', { eager: true, import: 'default' }))[0];
---
<BaseLayout title="Fixture del conjunto">
  <h1>Fixture del conjunto</h1>
  {Conjunto && <Conjunto />}
</BaseLayout>
`);
  mkdirSync(join(raizFixture, 'src/pages/prueba-detalle'));
  writeFileSync(join(raizFixture, 'src/pages/prueba-detalle/[id].astro'), `---
const Ficha = Object.values(import.meta.glob('../../components/FichaPropuesta.astro', { eager: true, import: 'default' }))[0];
export function getStaticPaths() {
  return ${JSON.stringify(Object.keys(datos))}.map(id => ({ params: { id } }));
}
---
{Ficha ? <Ficha id={Astro.params.id} /> : <h1>Fixture del detalle</h1>}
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
