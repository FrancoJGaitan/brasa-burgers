import { obtenerTodosLosProductos } from '../services/productos'
import { useConsulta } from './useConsulta'

export const useTodosLosProductos = () => useConsulta(obtenerTodosLosProductos)
