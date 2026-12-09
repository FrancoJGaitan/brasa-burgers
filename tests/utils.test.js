import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import { traducirErrorFirebase } from '../src/utils/erroresFirebase.js'
import { normalizarTexto } from '../src/utils/texto.js'
import { esUrlValida, validarProducto, validarRegistro } from '../src/utils/validaciones.js'

const productoValido = {
  nombre: 'Clásica',
  precio: '9800',
  stock: '10',
  categoria: 'hamburguesas',
  imagen: 'https://ejemplo.com/foto.jpg',
  modoImagen: 'url',
}

describe('normalizarTexto', () => {
  it('ignora mayúsculas, tildes y espacios sobrantes', () => {
    assert.equal(normalizarTexto('  Acompañamientos CLÁSICOS '), 'acompanamientos clasicos')
  })
})

describe('validarProducto', () => {
  it('acepta un producto válido', () => {
    assert.deepEqual(validarProducto(productoValido), {})
  })

  it('exige nombre, precio positivo, stock entero, categoría e imagen', () => {
    const errores = validarProducto({
      nombre: '  ',
      precio: '0',
      stock: '1.5',
      categoria: '',
      imagen: 'no-es-url',
      modoImagen: 'url',
    })
    assert.deepEqual(Object.keys(errores).sort(), ['categoria', 'imagen', 'nombre', 'precio', 'stock'])
  })

  it('acepta stock 0 y exige un archivo en modo archivo', () => {
    assert.deepEqual(validarProducto({ ...productoValido, stock: '0' }), {})
    const errores = validarProducto({ ...productoValido, modoImagen: 'archivo', imagen: null })
    assert.ok(errores.imagen)
  })
})

describe('esUrlValida', () => {
  it('solo acepta http y https', () => {
    assert.equal(esUrlValida('https://ejemplo.com/a.png'), true)
    assert.equal(esUrlValida('ftp://ejemplo.com/a.png'), false)
    assert.equal(esUrlValida('texto'), false)
  })
})

describe('validarRegistro', () => {
  it('detecta contraseñas cortas o que no coinciden', () => {
    const errores = validarRegistro({ nombre: 'Ana', email: 'ana@mail.com', password: '123', confirmacion: '1234' })
    assert.deepEqual(Object.keys(errores).sort(), ['confirmacion', 'password'])
  })
})

describe('traducirErrorFirebase', () => {
  it('traduce los códigos conocidos', () => {
    assert.match(traducirErrorFirebase({ code: 'auth/email-already-in-use' }), /Ya existe una cuenta/)
  })

  it('usa un mensaje genérico para códigos desconocidos', () => {
    assert.match(traducirErrorFirebase({ code: 'auth/algo-raro' }), /error inesperado/)
  })

  it('conserva el mensaje de los errores propios', () => {
    assert.equal(traducirErrorFirebase(new Error('Falló la subida')), 'Falló la subida')
  })
})
