import { useCallback, useEffect, useRef, useState } from 'react'
import { contarProductos, obtenerPaginaProductos } from '../services/productos'
import { traducirErrorFirebase } from '../utils/erroresFirebase'

export const TAMANO_PAGINA = 6

export const useProductosPaginados = (tamano = TAMANO_PAGINA) => {
  const [pagina, setPagina] = useState(1)
  const [productos, setProductos] = useState([])
  const [totalPaginas, setTotalPaginas] = useState(1)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)
  const [intento, setIntento] = useState(0)
  const cursoresRef = useRef([])

  useEffect(() => {
    let activo = true
    const cargarTotal = async () => {
      try {
        const total = await contarProductos()
        if (activo) {
          setTotalPaginas(Math.max(1, Math.ceil(total / tamano)))
        }
      } catch (errorTotal) {
        if (activo) {
          setError(traducirErrorFirebase(errorTotal))
        }
      }
    }
    cargarTotal()
    return () => {
      activo = false
    }
  }, [tamano, intento])

  useEffect(() => {
    let activo = true
    const cargarPagina = async () => {
      setCargando(true)
      setError(null)
      try {
        const cursor = pagina > 1 ? cursoresRef.current[pagina - 2] : null
        const resultado = await obtenerPaginaProductos({ tamano, cursor })
        if (activo) {
          cursoresRef.current[pagina - 1] = resultado.ultimoDocumento
          setProductos(resultado.productos)
        }
      } catch (errorPagina) {
        if (activo) {
          setError(traducirErrorFirebase(errorPagina))
        }
      } finally {
        if (activo) {
          setCargando(false)
        }
      }
    }
    cargarPagina()
    return () => {
      activo = false
    }
  }, [pagina, tamano, intento])

  const irAPaginaAnterior = useCallback(() => setPagina((actual) => Math.max(1, actual - 1)), [])

  const irAPaginaSiguiente = useCallback(
    () => setPagina((actual) => Math.min(totalPaginas, actual + 1)),
    [totalPaginas],
  )

  const reintentar = useCallback(() => setIntento((actual) => actual + 1), [])

  return {
    productos,
    pagina,
    totalPaginas,
    cargando,
    error,
    hayAnterior: pagina > 1,
    haySiguiente: pagina < totalPaginas,
    irAPaginaAnterior,
    irAPaginaSiguiente,
    reintentar,
  }
}
