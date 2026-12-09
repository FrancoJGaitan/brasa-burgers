import assert from 'node:assert/strict'
import { describe, it } from 'node:test'
import {
  ACCIONES_CARRITO,
  calcularCantidadTotal,
  calcularMontoTotal,
  carritoReducer,
  conciliarConCatalogo,
  sanearCarrito,
} from '../src/utils/carrito.js'

const hamburguesa = { id: 'clasica', nombre: 'Clásica', precio: 1000, imagen: 'a.jpg', stock: 3 }
const papas = { id: 'papas', nombre: 'Papas', precio: 500, imagen: 'b.jpg', stock: 10 }

const agregar = (items, producto, cantidad = 1) =>
  carritoReducer(items, { type: ACCIONES_CARRITO.AGREGAR, producto, cantidad })

describe('carritoReducer', () => {
  it('agrega un producto nuevo', () => {
    const items = agregar([], hamburguesa, 2)
    assert.equal(items.length, 1)
    assert.equal(items[0].cantidad, 2)
  })

  it('acumula la cantidad sin superar el stock', () => {
    const items = agregar(agregar([], hamburguesa, 2), hamburguesa, 5)
    assert.equal(items.length, 1)
    assert.equal(items[0].cantidad, 3)
  })

  it('no agrega productos sin stock', () => {
    assert.deepEqual(agregar([], { ...hamburguesa, stock: 0 }), [])
  })

  it('limita la cantidad actualizada entre 1 y el stock', () => {
    const base = agregar([], hamburguesa)
    const actualizar = (cantidad) =>
      carritoReducer(base, { type: ACCIONES_CARRITO.ACTUALIZAR_CANTIDAD, id: 'clasica', cantidad })[0].cantidad
    assert.equal(actualizar(0), 1)
    assert.equal(actualizar(99), 3)
  })

  it('quita un producto y vacía el carrito', () => {
    const base = agregar(agregar([], hamburguesa), papas)
    const sinClasica = carritoReducer(base, { type: ACCIONES_CARRITO.QUITAR, id: 'clasica' })
    assert.deepEqual(sinClasica.map((item) => item.id), ['papas'])
    assert.deepEqual(carritoReducer(base, { type: ACCIONES_CARRITO.VACIAR }), [])
  })
})

describe('totales', () => {
  it('calcula la cantidad y el monto total', () => {
    const items = agregar(agregar([], hamburguesa, 2), papas, 3)
    assert.equal(calcularCantidadTotal(items), 5)
    assert.equal(calcularMontoTotal(items), 3500)
  })
})

describe('sanearCarrito', () => {
  it('descarta valores que no son un carrito válido', () => {
    assert.deepEqual(sanearCarrito('roto'), [])
    assert.deepEqual(sanearCarrito([{ id: 1 }, null]), [])
  })

  it('conserva los items válidos', () => {
    const items = agregar([], hamburguesa)
    assert.deepEqual(sanearCarrito(items), items)
  })
})

describe('conciliarConCatalogo', () => {
  const items = agregar(agregar([], hamburguesa, 3), papas, 2)

  it('no informa cambios si el catálogo coincide', () => {
    const resultado = conciliarConCatalogo(items, [hamburguesa, papas])
    assert.equal(resultado.cambios.length, 0)
    assert.deepEqual(resultado.items, items)
  })

  it('quita los productos eliminados o sin stock', () => {
    const resultado = conciliarConCatalogo(items, [null, { ...papas, stock: 0 }])
    assert.deepEqual(resultado.items, [])
    assert.equal(resultado.cambios.length, 2)
  })

  it('ajusta la cantidad y el precio según el catálogo', () => {
    const resultado = conciliarConCatalogo(items, [{ ...hamburguesa, stock: 1, precio: 1200 }, papas])
    assert.equal(resultado.items[0].cantidad, 1)
    assert.equal(resultado.items[0].precio, 1200)
    assert.deepEqual(
      resultado.cambios.map((cambio) => cambio.id),
      ['clasica-cantidad', 'clasica-precio'],
    )
  })
})
