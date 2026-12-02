// Borra los mapas de código (.map) de la carpeta que se publica.
//
// Next deja en `out/` el mapa de su polyfill (a6dad97d….js.map) aunque
// `productionBrowserSourceMaps` esté apagado. Ese mapa sólo trae código de
// Next, pero el barrido de seguridad de renderdevo lo marca (R1 del estándar):
// nada publicado lleva mapas. Corre después de `next build`, que es lo que
// ejecuta Cloudflare Pages (`npm run build`).
import { readdirSync, rmSync } from 'node:fs';
import { join } from 'node:path';

const raiz = 'out';
let borrados = 0;

function recorrer(dir) {
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    const ruta = join(dir, e.name);
    if (e.isDirectory()) recorrer(ruta);
    else if (e.name.endsWith('.map')) {
      rmSync(ruta);
      borrados += 1;
      console.log(`sin-mapas: borrado ${ruta}`);
    }
  }
}

recorrer(raiz);
console.log(`sin-mapas: ${borrados} mapa(s) borrado(s) de ${raiz}/`);
