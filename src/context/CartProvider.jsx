import { useCallback, useEffect, useMemo, useReducer } from 'react'
import {
  ACCIONES_CARRITO,
  calcularCantidadTotal,
  calcularMontoTotal,
  carritoReducer,
  sanearCarrito,
} from '../utils/carrito'
import { CartContext } from './CartContext'

const CLAVE_CARRITO = 'brasa-burgers-carrito'

const interpretarCarrito = (texto) => {
  try {
    return sanearCarrito(JSON.parse(texto ?? '[]'))
  } catch {
    return []
  }
}

const leerCarritoGuardado = () => {
  try {
    return interpretarCarrito(localStorage.getItem(CLAVE_CARRITO))
  } catch {
    return []
  }
}

const guardarCarrito = (items) => {
  try {
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(items))
    return true
  } catch {
    return false
  }
}

export const CartProvider = ({ children }) => {
  const [items, despachar] = useReducer(carritoReducer, undefined, leerCarritoGuardado)

  useEffect(() => {
    guardarCarrito(items)
  }, [items])

  useEffect(() => {
    const sincronizarEntrePestanas = (evento) => {
      if (evento.key === CLAVE_CARRITO) {
        despachar({ type: ACCIONES_CARRITO.REEMPLAZAR, items: interpretarCarrito(evento.newValue) })
      }
    }
    window.addEventListener('storage', sincronizarEntrePestanas)
    return () => window.removeEventListener('storage', sincronizarEntrePestanas)
  }, [])

  const addToCart = useCallback(
    (producto, cantidad = 1) => despachar({ type: ACCIONES_CARRITO.AGREGAR, producto, cantidad }),
    [],
  )

  const actualizarCantidad = useCallback(
    (id, cantidad) => despachar({ type: ACCIONES_CARRITO.ACTUALIZAR_CANTIDAD, id, cantidad }),
    [],
  )

  const removeItem = useCallback((id) => despachar({ type: ACCIONES_CARRITO.QUITAR, id }), [])

  const clearCart = useCallback(() => despachar({ type: ACCIONES_CARRITO.VACIAR }), [])

  const reemplazarItems = useCallback(
    (nuevosItems) => despachar({ type: ACCIONES_CARRITO.REEMPLAZAR, items: nuevosItems }),
    [],
  )

  const isInCart = useCallback((id) => items.some((item) => item.id === id), [items])

  const obtenerCantidadProducto = useCallback(
    (id) => items.find((item) => item.id === id)?.cantidad ?? 0,
    [items],
  )

  const valor = useMemo(
    () => ({
      items,
      addToCart,
      actualizarCantidad,
      removeItem,
      clearCart,
      reemplazarItems,
      isInCart,
      obtenerCantidadProducto,
      cantidadTotal: calcularCantidadTotal(items),
      montoTotal: calcularMontoTotal(items),
    }),
    [items, addToCart, actualizarCantidad, removeItem, clearCart, reemplazarItems, isInCart, obtenerCantidadProducto],
  )

  return <CartContext.Provider value={valor}>{children}</CartContext.Provider>
}
