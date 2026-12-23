// BECA_HTTP_TEST=local node --experimental-strip-types --no-warnings --test tests/becas-discovery.test.mjs
import assert from 'node:assert/strict'
import { get } from 'node:http'
import test from 'node:test'
import html from 'next/dist/compiled/node-html-parser/index.js'
import { LANGUAGES } from '../src/lib/becas/types.ts'

const onlyLocal = { skip: process.env.BECA_HTTP_TEST !== 'local' && 'Requiere BECA_HTTP_TEST=local' }
const base = 'https://www.idiomaswl.com'
const landing = '/becas/escolares'
const canonical = base + landing
const termsPath = '/becas/condiciones'
const privatePages = [termsPath, '/becas/privacidad', '/becas/postulacion', '/becas/revision']
const clean = text => text.replace(/\s+/g, ' ').trim()

// Never follow links or redirects. No external host, proxy, browser storage or cookies.
function read(path, agent = 'WeLearn-Local-Discovery-Test') {
  return new Promise((resolve, reject) => {
    get({
      hostname: '127.0.0.1', port: 3217, path, agent: false, signal: AbortSignal.timeout(60_000),
      headers: { 'User-Agent': agent },
    }, res => {
      if (res.statusCode !== 200) {
        res.resume()
        reject(new Error(path + ' devolvió HTTP ' + res.statusCode + '. No se siguen redirecciones.'))
        return
      }
      let body = ''
      res.setEncoding('utf8')
      res.on('error', reject)
      res.on('data', chunk => { body += chunk })
      res.on('end', () => resolve({ body, headers: res.headers }))
    }).on('error', reject)
  })
}

async function page(path, agent) {
  const { body, headers } = await read(path, agent)
  const root = html.parse(body)
  assert.ok(root.querySelector('main'), path + ' debe representar una página')
  return { root, headers }
}

function scholarshipLinks(root) {
  return root.querySelectorAll('a[href]').filter(a => {
    const url = new URL(a.getAttribute('href'), base)
    return /^\/becas(?:\/|$)/.test(url.pathname)
  })
}

test('Becas · único enlace en Comunidad, separado del diagnóstico de pago', onlyLocal, async () => {
  const paths = [
    '/', '/precios', '/kids', '/clases-de-idiomas', '/clases-de-ingles-bucaramanga',
    '/clases-de-ingles', '/clases-de-frances', '/clases-de-aleman', '/clases-de-italiano',
    '/clases-de-portugues', '/clases-de-coreano', '/clases-de-japones', '/clases-de-ruso',
    '/spanish-classes-bucaramanga',
  ]
  for (const path of paths) {
    const { root } = await page(path)
    assert.equal(scholarshipLinks(root).length, 0, path + ' no debe llevar a becas')
  }
  const { root } = await page('/quienes-somos')
  const links = scholarshipLinks(root)
  assert.equal(links.length, 1)
  const community = root.querySelector('#comunidad [data-nosnippet] a[href="/becas/escolares"]')
  assert.ok(community && links[0] === community, 'El único enlace debe estar bajo #comunidad y data-nosnippet')
  assert.ok(!community.getAttribute('rel')?.includes('nofollow'), 'El enlace interno permite descubrimiento')
  assert.ok(!root.querySelector('nav a[href="/becas/escolares"]'))
  const anchors = root.querySelectorAll('a[href]')
  const cta = anchors.find(a => a.getAttribute('href').startsWith('https://wa.me/') &&
    clean(a.text).includes('Agendar diagnóstico de pago'))
  assert.ok(cta && anchors.indexOf(cta) < anchors.indexOf(community), 'Se conserva el CTA de pago antes del enlace')
})

test('Becas · solo la convocatoria figura en el sitemap y los buscadores pueden rastrearla', onlyLocal, async () => {
  const { body: sitemap } = await read('/sitemap.xml')
  const urls = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map(match => match[1])
  const scholarshipUrls = urls.filter(url => url.includes('/becas/'))
  assert.ok(scholarshipUrls.length === 1 && scholarshipUrls[0] === canonical, 'El sitemap debe incluir solo la URL pública canónica de becas')
  const { body: robots } = await read('/robots.txt')
  assert.ok(robots.includes('Sitemap: ' + base + '/sitemap.xml'))
  const groups = robots.toLowerCase().split(/\r?\n\s*\r?\n/).map(group => group.split(/\r?\n/).map(s => s.trim()))
  for (const agent of ['*', 'googlebot', 'oai-searchbot', 'chatgpt-user', 'perplexitybot']) {
    const group = groups.find(rows => rows.includes('user-agent: ' + agent)) ??
      (agent === 'googlebot' ? groups.find(rows => rows.includes('user-agent: *')) : null)
    assert.ok(group?.includes('allow: /'), agent + ' debe poder rastrear las páginas públicas')
    assert.ok(group.includes('disallow: /api/'), agent + ' no debe rastrear la API')
    const blocks = group.filter(row => row.startsWith('disallow:')).map(row => row.slice(9).trim()).filter(Boolean)
    assert.ok(!blocks.some(rule => landing.startsWith(rule.split('*')[0])), agent + ' no debe bloquear la convocatoria')
  }
})

test('Becas · las condiciones, el formulario, la política y la revisión quedan fuera del índice', onlyLocal, async () => {
  for (const path of privatePages) {
    const { root, headers } = await page(path)
    const meta = root.querySelector('meta[name="robots"]')?.getAttribute('content') ?? ''
    assert.ok(/\bnoindex\b/i.test(meta) && /\bnofollow\b/i.test(meta), path + ' requiere meta noindex, nofollow')
    assert.ok(/\bnoindex\b/i.test(headers['x-robots-tag']), path + ' requiere X-Robots-Tag')
    assert.ok(/\bno-store\b/i.test(headers['cache-control']), path + ' requiere no-store')
  }
})

test('Becas · se identifica al responsable y se explica el uso de datos antes de pedir permisos', onlyLocal, async () => {
  for (const path of ['/becas/privacidad', '/becas/postulacion']) {
    const { root } = await page(path)
    const main = root.querySelector('main')
    main.querySelectorAll('script,style,template').forEach(node => node.remove())
    const content = clean(main.structuredText)
    for (const part of [
      'José David Duarte Silva', 'Calle 47 # 29-33', 'info@idiomaswl.com', '+57 300 500 4253',
      'Solo José David Duarte Silva', 'Si no quieres participar', 'No usaremos la postulación para ventas',
    ]) assert.ok(content.includes(part), path + ' debe mostrar ' + part)
    if (path.endsWith('/postulacion')) {
      const checks = main.querySelectorAll('input[type="checkbox"]')
      assert.equal(checks.length, 3)
      assert.ok(checks.every(check => !check.hasAttribute('checked')))
      const beforeFirstConsent = main.toString().split('type="checkbox"')[0]
      assert.ok(beforeFirstConsent.includes('José David Duarte Silva') && beforeFirstConsent.includes('info@idiomaswl.com'))
    }
  }
})

test('Becas · se puede leer el resumen y consultar las condiciones completas sin entregar datos', onlyLocal, async () => {
  const { root } = await page(landing)
  const summary = root.querySelector('#condiciones')
  assert.ok(summary.querySelector('a[href="/becas/condiciones"]'))
  assert.ok(root.querySelector('main section:first-of-type a[href="/becas/condiciones"]'))
  assert.ok(summary.querySelector('#evaluacion'))
  const content = clean(summary.structuredText)
  for (const text of ['100 % del ciclo', 'No incluye dinero', 'no garantiza un cupo', '90 % de asistencia',
    '80/100 por separado', 'recuperación', 'No hay renovación automática']) assert.ok(content.includes(text), text)
  assert.ok(!summary.querySelector('#permanencia section'), 'El resumen debe caber sin el reglamento completo')
  assert.doesNotMatch(content, /notas enteras|40 puntos|David|reclamos/i)
  const terms = await page(termsPath)
  assert.ok(terms.root.querySelector('#evaluacion'))
  assert.ok(!terms.root.querySelector('form, input'))
  assert.ok(terms.root.querySelector('a[href="/becas/privacidad"]'))
  assert.ok(terms.root.querySelector('a[href="/becas/postulacion"]'))
})

test('Becas · las condiciones completas coinciden con el texto previo a autorizar el formulario', onlyLocal, async () => {
  async function rules(path, container) {
    const { root } = await page(path)
    const list = root.querySelector(container + ' #permanencia')
    assert.ok(list, path + ' requiere reglas de selección, pausa y retiro')
    return clean(list.parentNode.structuredText)
  }
  const content = await rules(termsPath, 'main')
  assert.equal(await rules('/becas/postulacion', 'form details'), content)
  for (const phrase of [
    'no garantiza un cupo', 'No hay renovación automática', 'respeta las becas ya otorgadas',
    'La pausa no cancela la beca', 'ausencias reiteradas sin justificación',
    'Escuchará al estudiante', 'riesgo inmediato', 'no implica renunciar a derechos',
    '90 % de asistencia', '80/100 por separado', 'promedio de dos actividades prácticas',
    'No se cambiarán las reglas retroactivamente', 'Se conservará la mejor nota',
    'dos períodos consecutivos', 'No hay retiro automático',
  ]) assert.ok(content.includes(phrase), 'Falta en las condiciones «' + phrase + '»')
})

async function inspectLanding(agent) {
  const { root, headers } = await page(landing, agent)
  assert.equal(root.querySelectorAll('link[rel="canonical"]').length, 1)
  assert.ok(root.querySelector('link[rel="canonical"]').getAttribute('href') === canonical)
  assert.ok(!/noindex/i.test(headers['x-robots-tag'] ?? ''))
  const meta = name => root.querySelector('meta[name="' + name + '"]')?.getAttribute('content') ?? ''
  for (const name of ['robots', 'googlebot']) {
    assert.ok(/\bindex\b/i.test(meta(name)) && /\bfollow\b/i.test(meta(name)), name + ' debe permitir indexación')
  }
  const main = root.querySelector('main')
  const graph = root.querySelectorAll('script[type="application/ld+json"]').flatMap(script => {
    let data
    try { data = JSON.parse(script.rawText) } catch { assert.fail('JSON-LD inválido en la convocatoria') }
    return data['@graph'] ?? [data]
  })
  const node = type => graph.find(item => item['@type'] === type)
  const web = node('WebPage'), grant = node('Grant'), crumbs = node('BreadcrumbList'), faq = node('FAQPage')
  assert.ok(web?.url === canonical && grant?.url === canonical && web.mainEntity?.['@id'] === grant['@id'])
  assert.ok(web.inLanguage === 'es-CO' && web.spatialCoverage?.name === 'Colombia')
  assert.ok(crumbs?.itemListElement?.at(-1)?.item === canonical && web.breadcrumb?.['@id'] === crumbs['@id'])
  const questions = main.querySelectorAll('#preguntas details')
  assert.ok(questions.length >= 5 && questions.length === faq?.mainEntity?.length, 'Todas las FAQ deben estar en HTML y JSON-LD')
  questions.forEach((item, i) => {
    const schema = faq.mainEntity[i]
    assert.ok(schema['@type'] === 'Question' && schema.acceptedAnswer?.['@type'] === 'Answer')
    assert.ok(clean(item.querySelector('summary').text) === clean(schema.name), 'Pregunta distinta en FAQ ' + (i + 1))
    assert.ok(clean(item.querySelector('p').text) === clean(schema.acceptedAnswer.text), 'Respuesta distinta en FAQ ' + (i + 1))
  })
  const languages = main.querySelectorAll('#idiomas li').map(item => clean(item.text))
  assert.ok(languages.length === 9 && LANGUAGES.every(lang => languages.includes(lang)), 'Faltan idiomas en la página')
  assert.ok(LANGUAGES.every(lang => grant.description.toLowerCase().includes(lang.toLowerCase())), 'Faltan idiomas en Grant')
  main.querySelectorAll('script,style,template').forEach(element => element.remove())
  const content = clean(main.structuredText)
  assert.ok(/virtuales/i.test(content) && /presencial(es)? en Bucaramanga/i.test(content), 'Se requieren ambas modalidades')
  for (const text of [content, grant.description, JSON.stringify(graph)]) {
    assert.doesNotMatch(text, /(?:6|seis|3|tres) meses|P[36]M|cada mes|mensualmente|permanentemente abiertas/i,
      'No hay duración ni periodicidad confirmadas')
    assert.doesNotMatch(text, /hay varios cupos|publicaremos las fechas|se comunicará directamente|contactaremos a todos/i)
    assert.ok(text.includes('no garantiza un cupo') && text.includes('No hay renovación automática'))
    assert.ok(text.includes('90 % de asistencia') && text.includes('80/100 por separado'))
    assert.ok(text.includes('100 % del ciclo') && text.includes('inscripción, matrícula') &&
      text.includes('acceso a plataformas obligatorias'), 'La cobertura completa debe ser explícita')
  }
  const title = clean(root.querySelector('title').text)
  const description = meta('description')
  assert.ok(title === web.name && description && web.description.includes(description))
  const promise = /\b(?:5|50|cinco|cincuenta)\s+(?:becas|cupos|plazas|beneficiarios|estudiantes)\b/i
  assert.ok(!promise.test([title, description, content, JSON.stringify(graph)].join(' ')), 'No prometer cupos fijos')
  return { title, description, content }
}

test('Becas · la página canónica y sus FAQ son iguales para familias, Google y ChatGPT', onlyLocal, async () => {
  const actual = await inspectLanding('Mozilla/5.0')
  for (const agent of ['Googlebot/2.1', 'OAI-SearchBot/1.4']) {
    const crawler = await inspectLanding(agent)
    for (const key of ['title', 'description', 'content']) {
      assert.ok(crawler[key] === actual[key], agent + ' recibe contenido diferente en ' + key)
    }
  }
})

test('Becas · nueve idiomas en el catálogo y la portada, ocho en la biografía del fundador', onlyLocal, async () => {
  const { root } = await page('/quienes-somos')
  const text = clean(root.querySelector('main').structuredText)
  assert.match(text, /enseña nueve idiomas, incluido español para extranjeros/i)
  assert.match(text, /habla ocho idiomas/)
  assert.match(text, /9 idiomas/)
  assert.doesNotMatch(text, /enseñamos ocho idiomas|tutores para ocho idiomas/i)
  const descriptions = root.querySelectorAll('script[type="application/ld+json"]').flatMap(el => {
    const graph = JSON.parse(el.rawText)
    return (graph['@graph'] ?? [graph]).map(entry => entry.description ?? '')
  })
  assert.ok(descriptions.some(desc => desc.includes('nueve idiomas, incluido español para extranjeros')))
  const home = (await page('/')).root
  const directory = home.querySelector('#explora-welearn')
  assert.equal(directory.querySelectorAll('a[href^="/clases-de-"]').length, 8)
  assert.equal(directory.querySelectorAll('a[href="/spanish-classes-bucaramanga"]').length, 1)
  assert.ok(clean(directory.structuredText).includes('9 idiomas'))
  assert.ok((await page('/clases-de-idiomas')).root.querySelector('title').text.includes('9 idiomas'))
})

test('Becas · se informa sobre el ciclo antes de aceptar y sobre el tratamiento antes del envío', onlyLocal, async () => {
  const { root } = await page('/becas/postulacion')
  const intro = clean(root.querySelector('main').structuredText)
  for (const phrase of ['La duración del ciclo depende de la disponibilidad', 'aceptar o declinar',
    'El estudiante quiere participar', 'último expediente', '90 días calendario', 'revocarla',
    'aún no está vigente', 'no tiene que comprar cursos']) assert.ok(intro.includes(phrase), phrase)
  const info = await page('/becas/privacidad')
  assert.ok(clean(info.root.querySelector('main').structuredText).includes('último expediente'))
  for (const path of ['/becas/escolares',...privatePages]) {
    const { root } = await page(path)
    assert.equal(root.querySelectorAll('link[rel="preconnect"],link[rel="dns-prefetch"],iframe').filter(
      node => /google|facebook|wa\.me/.test(node.getAttribute('src') || node.getAttribute('href') || '')
    ).length,0)
  }
})
