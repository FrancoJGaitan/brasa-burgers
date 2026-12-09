import { EQUIPO_RESPALDO } from '../data/equipo'
import { obtenerEquipo } from '../services/equipo'
import { useConsulta } from './useConsulta'

const cargarEquipo = async () => {
  try {
    const equipo = await obtenerEquipo()
    return equipo.length > 0 ? equipo : EQUIPO_RESPALDO
  } catch {
    return EQUIPO_RESPALDO
  }
}

export const useEquipo = () => useConsulta(cargarEquipo)
