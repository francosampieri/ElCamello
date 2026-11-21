import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { readFileSync } from 'node:fs';
import process from 'node:process';
import { fileURLToPath } from 'node:url';

export const raiz = fileURLToPath(new URL('../../', import.meta.url));
const manifest = new URL('../../node_modules/astro/package.json', import.meta.url);
const astro = fileURLToPath(new URL(JSON.parse(readFileSync(manifest, 'utf8')).bin.astro, manifest));
const env = { ...process.env, NO_COLOR: '1', ASTRO_TELEMETRY_DISABLED: '1' };

export function compilar(cwd = raiz) {
  const { status, error, stdout, stderr } = spawnSync(process.execPath, [astro, 'build'], {
    cwd, env, encoding: 'utf8', timeout: 90_000,
  });
  if (error) throw error;
  const salida = stdout + '\n' + stderr;
  if (status !== 0) throw new Error(`No se pudo compilar Astro (${status}).\n${salida}`);
  return salida;
}

export function levantar(command, cwd = raiz) {
  const flags = command === 'dev' ? ['--ignore-lock'] : [];
  const proceso = spawn(process.execPath, [astro, command, '--host', '127.0.0.1', '--port', '0', ...flags], {
    cwd, env, stdio: ['ignore', 'pipe', 'pipe'],
  });
  const url = new Promise((resolve, reject) => {
    let output = '';
    const timer = setTimeout(() => reject(new Error('Astro no inició en 30 segundos.\n' + output)), 30_000);
    const finish = (callback, value) => {
      clearTimeout(timer);
      callback(value);
    };
    proceso.once('error', error => finish(reject, error));
    proceso.once('exit', code => finish(reject, new Error(`Astro terminó (${code}).\n${output}`)));
    const read = chunk => {
      output = (output + chunk).slice(-8000);
      const address = output.match(/http:\/\/127\.0\.0\.1:\d+/)?.[0];
      if (address) finish(resolve, address);
    };
    proceso.stdout.on('data', read);
    proceso.stderr.on('data', read);
  });
  return { url, proceso };
}

export async function cerrar({ proceso }) {
  if (!proceso.pid || proceso.exitCode !== null || proceso.signalCode !== null) return;
  const closed = once(proceso, 'close');
  proceso.kill();
  await closed;
}

export const cargar = (base, ruta) => fetch(new URL(ruta, base), { signal: AbortSignal.timeout(20_000) });
