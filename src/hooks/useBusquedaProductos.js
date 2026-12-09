import { useCallback, useDeferredValue, useEffect, useMemo, useState } from 'react'
import { obtenerNombreCategoria } from '../data/categorias'
import { obtenerTodosLosProductos } from '../services/productos'
import { traducirErrorFirebase } from '../utils/erroresFirebase'
import { normalizarTexto } from '../utils/texto'

export const useBusquedaProductos = (termino) => {
  const terminoDiferido = useDeferredValue(termino)
  const terminoNormalizado = normalizarTexto(terminoDiferido)
  const activa = normalizarTexto(termino).length > 0
  const [catalogo, setCatalogo] = useState(null)
  const [error, setError] = useState(null)
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    if (!activa || catalogo) {
      return undefined
    }
    let activo = true
    obtenerTodosLosProductos()
      .then((productos) => {
        if (activo) {
          setCatalogo(productos)
        }
      })
      .catch((errorCarga) => {
        if (activo) {
          setError(traducirErrorFirebase(errorCarga))
        }
      })
    return () => {
      activo = false
    }
  }, [activa, catalogo, intento])

  const resultados = useMemo(() => {
    if (!catalogo || !terminoNormalizado) {
      return []
    }
    return catalogo.filter((producto) =>
      normalizarTexto(
        `${producto.nombre} ${producto.descripcion ?? ''} ${obtenerNombreCategoria(producto.categoria)}`,
      ).includes(terminoNormalizado),
    )
  }, [catalogo, terminoNormalizado])

  const reintentar = useCallback(() => {
    setError(null)
    setIntento((actual) => actual + 1)
  }, [])

  return {
    activa,
    resultados,
    cargando: activa && catalogo === null && error === null,
    error: activa ? error : null,
    reintentar,
  }
}
