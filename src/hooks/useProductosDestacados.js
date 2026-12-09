import { obtenerProductosDestacados } from '../services/productos'
import { useConsulta } from './useConsulta'

export const useProductosDestacados = () => useConsulta(obtenerProductosDestacados)
