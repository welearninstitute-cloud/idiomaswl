import assert from 'node:assert/strict'
import test from 'node:test'
import {
  DEPARTMENTS, GRADES, LANGUAGES, MODALITIES, PATHWAYS, STRATA, languageForPathway,
} from '../src/lib/becas/types.ts'
import { validateFields, InvalidApplication } from '../src/lib/becas/validate.ts'
import { shouldTrackPresencePath } from '../src/lib/presence.ts'
import { publicPath } from '../src/lib/whatsapp/attribution.ts'
import { example } from '../src/app/becas/postulacion/example.ts'

test('Becas · las opciones cubren todo el país y la escala del colegio', () => {
  assert.equal(new Set(DEPARTMENTS).size, 33)
  assert.deepEqual(STRATA, ['1','2','3'])
  assert.deepEqual(GRADES, Array.from({length:11},(_,i)=>String(i+1)))
  for(const department of DEPARTMENTS) assert.equal(validateFields({...example, department}).department,department)
  for(const change of [{grade:'12'},{department:''},{stratum:'4'},{performance:'Básico'},
    {project:' '},{motivation:''},{english:''},{email:'',phone:''},{phone:'12345'}]) {
    assert.throws(()=>validateFields({...example,...change}), InvalidApplication)
  }
  assert.equal(validateFields({...example,email:'',phone:'300 000 0000'}).email,'')
})
test('Becas · cada idioma admite las tres preferencias de modalidad, incluido español para extranjeros', () => {
  assert.deepEqual([...new Set(PATHWAYS.map(languageForPathway))], LANGUAGES)
  assert.deepEqual(LANGUAGES, [
    'Inglés', 'Francés', 'Alemán', 'Italiano', 'Portugués', 'Coreano', 'Japonés', 'Ruso', 'Español para extranjeros',
  ])
  assert.deepEqual(PATHWAYS.filter(item => languageForPathway(item) === 'Inglés'), [
    'Inglés general', 'Inglés y programación de videojuegos', 'Inglés y ajedrez',
  ])
  assert.deepEqual(MODALITIES, ['Virtual en Colombia', 'Presencial en Bucaramanga', 'Cualquiera de las dos'])
  for (const pathway of PATHWAYS) {
    for (const modality of MODALITIES) {
      const fields = { ...example, pathway, modality }
      assert.deepEqual(validateFields(fields), fields)
    }
  }
  for (const modality of ['', undefined, 'A distancia', 'Sin modalidad registrada']) {
    assert.throws(() => validateFields({ ...example, modality }), InvalidApplication)
  }
  assert.throws(() => validateFields({ ...example, pathway: 'Desconocido' }), InvalidApplication)
})
test('Becas · ni atribución de WhatsApp ni presencia',()=>{
  for (const path of ['/becas/escolares','/becas/condiciones','/becas/postulacion','/becas/revision','/becas/privacidad']){
    assert.equal(shouldTrackPresencePath(path),false)
    assert.equal(publicPath(path),null)
  }
  assert.equal(shouldTrackPresencePath('/quienes-somos'),true)
  assert.equal(publicPath('/quienes-somos'),'/quienes-somos')
})
