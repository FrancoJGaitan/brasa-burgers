import { useCallback, useEffect, useMemo, useState } from 'react'
import { CartContext } from './CartContext'

const CLAVE_CARRITO = 'brasa-burgers-carrito'

const leerCarritoGuardado = () => {
  try {
    const guardado = JSON.parse(localStorage.getItem(CLAVE_CARRITO) ?? '[]')
    return Array.isArray(guardado) ? guardado : []
  } catch {
    return []
  }
}

export const CartProvider = ({ children }) => {
  const [items, setItems] = useState(leerCarritoGuardado)

  useEffect(() => {
    localStorage.setItem(CLAVE_CARRITO, JSON.stringify(items))
  }, [items])

  const addToCart = useCallback((producto, cantidad = 1) => {
    setItems((actuales) => {
      const existente = actuales.find((item) => item.id === producto.id)
      const nuevaCantidad = Math.min((existente?.cantidad ?? 0) + cantidad, producto.stock)
      if (nuevaCantidad <= 0) {
        return actuales
      }
      const item = {
        id: producto.id,
        nombre: producto.nombre,
        precio: producto.precio,
        imagen: producto.imagen,
        stock: producto.stock,
        cantidad: nuevaCantidad,
      }
      return existente
        ? actuales.map((actual) => (actual.id === producto.id ? item : actual))
        : [...actuales, item]
    })
  }, [])

  const actualizarCantidad = useCallback((id, cantidad) => {
    setItems((actuales) =>
      actuales.map((item) =>
        item.id === id ? { ...item, cantidad: Math.min(Math.max(1, cantidad), item.stock) } : item,
      ),
    )
  }, [])

  const removeItem = useCallback((id) => {
    setItems((actuales) => actuales.filter((item) => item.id !== id))
  }, [])

  const clearCart = useCallback(() => setItems([]), [])

  const isInCart = useCallback((id) => items.some((item) => item.id === id), [items])

  const obtenerCantidadProducto = useCallback(
    (id) => items.find((item) => item.id === id)?.cantidad ?? 0,
    [items],
  )

  const cantidadTotal = useMemo(() => items.reduce((total, item) => total + item.cantidad, 0), [items])

  const montoTotal = useMemo(
    () => items.reduce((total, item) => total + item.precio * item.cantidad, 0),
    [items],
  )

  const valor = useMemo(
    () => ({
      items,
      addToCart,
      actualizarCantidad,
      removeItem,
      clearCart,
      isInCart,
      obtenerCantidadProducto,
      cantidadTotal,
      montoTotal,
    }),
    [items, addToCart, actualizarCantidad, removeItem, clearCart, isInCart, obtenerCantidadProducto, cantidadTotal, montoTotal],
  )

  return <CartContext.Provider value={valor}>{children}</CartContext.Provider>
}
