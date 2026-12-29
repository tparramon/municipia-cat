// La posició d'un municipi al mapa de la portada.
//
// Una projecció equirectangular amb el paral·lel del mig de Catalunya: per a un
// país tan petit no es distingeix de cap altra. Surt un quadrat de 0 a 1000,
// en enters, perquè els 947 punts ocupin el mínim al JSON.

const OEST = 0.12
const NORD = 42.9
const GRAUS = 2.44
const COSINUS = Math.cos((41.7 * Math.PI) / 180)

export const COSTAT = 1000

export function posicioAlMapa({ lat, lon } = {}) {
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return {}
  return {
    x: Math.round((((lon - OEST) * COSINUS) / GRAUS) * COSTAT),
    y: Math.round(((NORD - lat) / GRAUS) * COSTAT),
  }
}

// L'àrea del punt, no el radi, és proporcional als documents: si ho fos el
// radi, un municipi amb el doble de documents semblaria quatre vegades més gran.
export function radi(documents, maxim) {
  if (!maxim) return 3
  return Math.round((3 + 17 * Math.sqrt((documents ?? 0) / maxim)) * 10) / 10
}
