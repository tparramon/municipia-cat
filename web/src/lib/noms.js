// Els noms dels municipis, tal com s'escriuen dins d'una frase.
//
// El directori de la Generalitat dona el nom sense article («Escala»,
// «Masnou»). L'article surt de la llista de municipis de l'Idescat (API EMEX,
// «Ametlla del Vallès, l'») i no canvia mai: per això és aquí i no és una dada
// que calgui baixar. És JavaScript pla i sense imports perquè també el facin
// servir la Pages Function de SEO i els scripts que generen el text pla.

const PER_ARTICLE = {
  el:
    '08025 08026 08118 08158 08164 08169 08182 17005 17140 25030 25076 25158 25168 25173 ' +
    '25206 25253 43043 43072 43082 43083 43085 43090 43095 43104 43106 43108 43113 43134 ' +
    '43163',
  la:
    '08088 08094 08104 08105 08142 08165 08166 08177 08181 08286 08905 17014 17022 17086 ' +
    '17130 17188 17189 17195 17207 17208 25035 25042 25043 25092 25096 25101 25102 25136 ' +
    '25163 25169 25171 25174 25203 25227 25903 25909 43027 43028 43044 43056 43057 43058 ' +
    '43063 43080 43096 43097 43099 43109 43110 43111 43124 43126 43136 43144 43145 43151 ' +
    '43152 43173 43174 43907',
  els:
    '08162 08170 25004 25153 25154 25224 25911 43066 43070 43100',
  les:
    '08027 08086 08116 08117 17096 17133 17139 25037 25058 25152 25239 25906 43031 43105',
  'l’':
    '08005 08078 08079 08101 08254 17011 17062 25006 25009 25081 43003 43007 43013 43016 ' +
    '43017 43054 43904 43906',
  es:
    '25057',
}

const ARTICLES = new Map(
  Object.entries(PER_ARTICLE).flatMap(([article, codis]) =>
    codis.split(' ').map((ine) => [ine, article])
  )
)

// L'apòstrof recte de les dades passa a tipogràfic: «Castell d'Aro» i «d’Aro»
// barrejats a la mateixa línia es veuen de seguida.
export function tipografia(text) {
  return String(text ?? '').replace(/(\p{L})'(?=\p{L}|\d)/gu, '$1’')
}

function uneix(article, nom) {
  // «el» i «la» s'elideixen davant de vocal o hac: l’Escala, l’Hospitalet.
  // La llista de l'Idescat hi posa l'article sense elidir («la Escala»).
  if ((article === 'el' || article === 'la') && /^h?[aeiouàèéíòóúïü]/i.test(nom)) return `l’${nom}`
  return article === 'l’' ? `l’${nom}` : `${article} ${nom}`
}

// «Vic», «l’Escala», «el Masnou». Amb `inici: true`, per començar una frase o
// un títol: «L’Escala».
export function nomMunicipi(nom, ine, { inici = false } = {}) {
  const net = tipografia(nom).trim()
  const article = ARTICLES.get(String(ine ?? ''))
  if (!net || !article) return net
  const sencer = uneix(article, net)
  return inici ? sencer[0].toUpperCase() + sencer.slice(1) : sencer
}

// «de Vic», «d’Olot», «d’Hostalric», «del Masnou», «de l’Escala».
export function deNom(nom, ine) {
  const net = tipografia(nom).trim()
  const article = ARTICLES.get(String(ine ?? ''))
  if (article === 'el') return `del ${net}`
  if (article === 'els') return `dels ${net}`
  if (article === 'es') return `d’es ${net}`
  if (article) return `de ${uneix(article, net)}`
  return /^h?[aeiouàèéíòóúïü]/i.test(net) ? `d’${net}` : `de ${net}`
}

// «a Vic», «al Masnou», «als Hostalets», «a l’Escala».
export function aNom(nom, ine) {
  const net = tipografia(nom).trim()
  const article = ARTICLES.get(String(ine ?? ''))
  if (article === 'el') return `al ${net}`
  if (article === 'els') return `als ${net}`
  if (article) return `a ${uneix(article, net)}`
  return `a ${net}`
}
