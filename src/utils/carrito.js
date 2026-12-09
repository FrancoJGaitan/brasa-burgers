import { formatearPrecio } from './formatoPrecio.js'

export const ACCIONES_CARRITO = {
  AGREGAR: 'agregar',
  ACTUALIZAR_CANTIDAD: 'actualizar-cantidad',
  QUITAR: 'quitar',
  VACIAR: 'vaciar',
  REEMPLAZAR: 'reemplazar',
}

const crearItem = (producto, cantidad) => ({
  id: producto.id,
  nombre: producto.nombre,
  precio: producto.precio,
  imagen: producto.imagen,
  stock: producto.stock,
  cantidad,
})

const esItemValido = (item) =>
  typeof item?.id === 'string' &&
  typeof item.nombre === 'string' &&
  Number.isFinite(item.precio) &&
  Number.isInteger(item.stock) &&
  Number.isInteger(item.cantidad) &&
  item.cantidad > 0

export const sanearCarrito = (valor) => (Array.isArray(valor) ? valor.filter(esItemValido) : [])

export const carritoReducer = (items, accion) => {
  switch (accion.type) {
    case ACCIONES_CARRITO.AGREGAR: {
      const { producto, cantidad } = accion
      const existente = items.find((item) => item.id === producto.id)
      const nuevaCantidad = Math.min((existente?.cantidad ?? 0) + cantidad, producto.stock)
      if (nuevaCantidad <= 0) {
        return items
      }
      const item = crearItem(producto, nuevaCantidad)
      return existente
        ? items.map((actual) => (actual.id === producto.id ? item : actual))
        : [...items, item]
    }
    case ACCIONES_CARRITO.ACTUALIZAR_CANTIDAD:
      return items.map((item) =>
        item.id === accion.id
          ? { ...item, cantidad: Math.min(Math.max(1, accion.cantidad), item.stock) }
          : item,
      )
    case ACCIONES_CARRITO.QUITAR:
      return items.filter((item) => item.id !== accion.id)
    case ACCIONES_CARRITO.VACIAR:
      return []
    case ACCIONES_CARRITO.REEMPLAZAR:
      return accion.items
    default:
      return items
  }
}

export const calcularCantidadTotal = (items) => items.reduce((total, item) => total + item.cantidad, 0)

export const calcularMontoTotal = (items) =>
  items.reduce((total, item) => total + item.precio * item.cantidad, 0)

export const conciliarConCatalogo = (items, productos) => {
  const productosPorId = new Map(productos.filter(Boolean).map((producto) => [producto.id, producto]))
  const cambios = []

  const itemsActualizados = items.flatMap((item) => {
    const producto = productosPorId.get(item.id)
    if (!producto || producto.stock <= 0) {
      cambios.push({
        id: `${item.id}-sin-stock`,
        mensaje: `${item.nombre} ya no está disponible y lo quitamos del carrito.`,
      })
      return []
    }
    const cantidad = Math.min(item.cantidad, producto.stock)
    if (cantidad < item.cantidad) {
      cambios.push({
        id: `${item.id}-cantidad`,
        mensaje: `${producto.nombre}: solo quedan ${producto.stock} unidades, ajustamos la cantidad.`,
      })
    }
    if (producto.precio !== item.precio) {
      cambios.push({
        id: `${item.id}-precio`,
        mensaje: `${producto.nombre}: el precio se actualizó a ${formatearPrecio(producto.precio)}.`,
      })
    }
    return [crearItem(producto, cantidad)]
  })

  return { items: itemsActualizados, cambios }
}
