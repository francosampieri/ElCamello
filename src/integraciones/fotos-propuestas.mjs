import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { catalogo, leerPropuesta } from '../data/contenido.ts';
import { leerNosotros } from '../data/informacion-practica.ts';

const modulo = 'virtual:fotos-de-propuestas';
const idResuelto = '\0' + modulo;

export function incluirFotosDePropuestas({ command, config, updateConfig }) {
  const carpeta = fileURLToPath(new URL('assets/medios/', config.srcDir));
  const archivos = new Set(existsSync(carpeta)
    ? readdirSync(carpeta, { withFileTypes: true })
      .filter(archivo => archivo.isFile() && archivo.name.endsWith('.webp'))
      .map(archivo => archivo.name)
    : []);

  // Vite también emite archivos de imágenes importadas que no llegan al HTML.
  const existeFoto = referencia => archivos.has(referencia);
  const fotosPropuestas = catalogo.propuestas.flatMap(({ id }) =>
    leerPropuesta(id, { existeFoto })?.fotos.map(foto => foto.referencia) ?? []
  );
  const retratos = leerNosotros({ existeFoto }).fotos.map(foto => foto.referencia);
  const referencias = command === 'dev' ? [...archivos] : [...new Set([...fotosPropuestas, ...retratos])];

  updateConfig({
    vite: {
      plugins: [{
        name: 'catalogo-de-fotos-de-propuestas',
        resolveId(id) {
          if (id === modulo) return idResuelto;
        },
        load(id) {
          if (id !== idResuelto) return;
          const imports = referencias.map((referencia, indice) => {
            const ruta = join(carpeta, referencia).replaceAll('\\', '/');
            return `import foto${indice} from ${JSON.stringify(ruta)};`;
          });
          const entradas = referencias.map((referencia, indice) => `${JSON.stringify(referencia)}: foto${indice}`);
          return [...imports, `export default { ${entradas.join(', ')} };`].join('\n');
        },
      }],
    },
  });
}
