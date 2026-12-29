// Les porcions de la cerca global viuen dins de `paquet-<n>.bin`: cada porció és
// el seu JSON comprimit amb gzip, una darrere l'altra, i el manifest
// (`tothom/index.json`) diu on és cada una amb `paquets: { clau: [n, inici,
// llargada] }`. El perquè és al capçal de `indexa-cerca-global.mjs`.
//
// Les fitxes dels documents (`docs-<n>.bin`) fan servir el mateix empaquetador
// amb un altre nom. `llegeixPorcio` llegeixen les proves; el client (la web) té
// el seu propi lector amb `Range` a `web/src/lib/cerca.js`.

import { closeSync, openSync, readSync, writeSync } from 'node:fs'
import { join } from 'node:path'
import { gunzipSync, gzipSync } from 'node:zlib'

// Un paquet es tanca quan la porció següent el faria passar d'aquí. Una porció
// sense comprimir no passa dels 4 MiB (`TOPALL_PORCIO`), o sigui que cap paquet
// no s'acosta als 25 MiB per fitxer de Cloudflare Pages.
export const TOPALL_PAQUET = 8 * 1024 * 1024

export function empaquetador(dir, nom = 'paquet') {
  const paquets = {}
  let actual = -1
  let mida = Infinity
  let fd = null
  let bytes = 0
  return {
    paquets,
    afegeix(clau, json) {
      const comprimit = gzipSync(json)
      if (mida + comprimit.length > TOPALL_PAQUET) {
        if (fd !== null) closeSync(fd)
        actual += 1
        fd = openSync(join(dir, `${nom}-${actual}.bin`), 'w')
        mida = 0
      }
      writeSync(fd, comprimit)
      paquets[clau] = [actual, mida, comprimit.length]
      mida += comprimit.length
      bytes += comprimit.length
    },
    tanca() {
      if (fd !== null) closeSync(fd)
      fd = null
      return { nombre: actual + 1, bytes }
    },
  }
}

export function llegeixPorcio(dir, manifest, clau) {
  const lloc = manifest.paquets?.[clau]
  if (!lloc) throw new Error(`La porció ${clau} no és a cap paquet del manifest`)
  const [n, inici, llargada] = lloc
  const fd = openSync(join(dir, `paquet-${n}.bin`), 'r')
  try {
    const buf = Buffer.alloc(llargada)
    readSync(fd, buf, 0, llargada, inici)
    return JSON.parse(gunzipSync(buf).toString('utf8'))
  } finally {
    closeSync(fd)
  }
}
