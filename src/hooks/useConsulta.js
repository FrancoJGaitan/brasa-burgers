import { useCallback, useEffect, useState } from 'react'
import { traducirErrorFirebase } from '../utils/erroresFirebase'

export const useConsulta = (cargar) => {
  const [estado, setEstado] = useState({ datos: null, cargando: true, error: null })
  const [intento, setIntento] = useState(0)

  useEffect(() => {
    let activo = true
    const ejecutar = async () => {
      setEstado((anterior) => ({ ...anterior, cargando: true, error: null }))
      try {
        const datos = await cargar()
        if (activo) {
          setEstado({ datos, cargando: false, error: null })
        }
      } catch (error) {
        if (activo) {
          setEstado({ datos: null, cargando: false, error: traducirErrorFirebase(error) })
        }
      }
    }
    ejecutar()
    return () => {
      activo = false
    }
  }, [cargar, intento])

  const reintentar = useCallback(() => setIntento((actual) => actual + 1), [])

  return { ...estado, reintentar }
}
