import { defineConfig } from 'astro/config';
import { incluirFotosDePropuestas } from './src/integraciones/fotos-propuestas.mjs';

export default defineConfig({
  output: 'static',
  integrations: [{
    name: 'fotos-de-propuestas',
    hooks: { 'astro:config:setup': incluirFotosDePropuestas },
  }, {
    name: 'prototipo-visual-local',
    hooks: {
      'astro:config:setup': ({ command, injectRoute }) => {
        if (command === 'dev') {
          injectRoute({ pattern: '/prototipo-visual', entrypoint: './src/prototipo/Comparador.astro' });
          injectRoute({ pattern: '/revision-medios', entrypoint: './src/prototipo/RevisionMedios.astro' });
          injectRoute({ pattern: '/revision-navegacion', entrypoint: './src/prototipo/RevisionNavegacion.astro' });
          injectRoute({ pattern: '/revision-navegacion/detalle', entrypoint: './src/prototipo/RevisionDetalle.astro' });
          injectRoute({ pattern: '/revision-parador', entrypoint: './src/prototipo/RevisionParador.astro' });
          injectRoute({ pattern: '/revision-propuestas', entrypoint: './src/prototipo/RevisionPropuestas.astro' });
          injectRoute({ pattern: '/revision-propuestas/[id]', entrypoint: './src/prototipo/RevisionFichaPropuesta.astro' });
          injectRoute({ pattern: '/revision-informacion', entrypoint: './src/prototipo/RevisionInformacion.astro' });
        }
      },
    },
  }],
});
