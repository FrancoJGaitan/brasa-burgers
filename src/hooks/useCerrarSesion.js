import { useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import { traducirErrorFirebase } from '../utils/erroresFirebase'
import { useAuth } from './useAuth'
import { useCart } from './useCart'

export const useCerrarSesion = () => {
  const { logout } = useAuth()
  const { clearCart } = useCart()
  const navigate = useNavigate()

  return useCallback(async () => {
    try {
      await logout()
      clearCart()
      toast.info('Cerraste sesión. ¡Te esperamos pronto!')
      navigate('/', { replace: true })
    } catch (error) {
      toast.error(traducirErrorFirebase(error))
    }
  }, [logout, clearCart, navigate])
}
