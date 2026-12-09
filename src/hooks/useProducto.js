import { useCallback } from 'react'
import { obtenerProductoPorId } from '../services/productos'
import { useConsulta } from './useConsulta'

export const useProducto = (id) => {
  const cargar = useCallback(() => obtenerProductoPorId(id), [id])
  return useConsulta(cargar)
}
