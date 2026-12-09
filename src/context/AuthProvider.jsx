import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { auth } from '../firebase/config'
import { crearPerfilUsuario, obtenerPerfilUsuario } from '../services/usuarios'
import { ROLES } from '../utils/roles'
import { AuthContext } from './AuthContext'

export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null)
  const [rol, setRol] = useState(null)
  const [cargando, setCargando] = useState(true)

  useEffect(() => {
    const desuscribir = onAuthStateChanged(auth, async (usuarioFirebase) => {
      if (!usuarioFirebase) {
        setUsuario(null)
        setRol(null)
        setCargando(false)
        return
      }
      setCargando(true)
      const perfil = await obtenerPerfilUsuario(usuarioFirebase.uid).catch(() => null)
      setUsuario({
        uid: usuarioFirebase.uid,
        email: usuarioFirebase.email,
        nombre: usuarioFirebase.displayName ?? perfil?.nombre ?? '',
      })
      setRol(perfil?.rol ?? ROLES.CLIENTE)
      setCargando(false)
    })
    return desuscribir
  }, [])

  const login = useCallback(
    (email, password) => signInWithEmailAndPassword(auth, email.trim(), password),
    [],
  )

  const registro = useCallback(async ({ nombre, email, password }) => {
    const credencial = await createUserWithEmailAndPassword(auth, email.trim(), password)
    const nombreLimpio = nombre.trim()
    await updateProfile(credencial.user, { displayName: nombreLimpio })
    await crearPerfilUsuario(credencial.user.uid, { nombre: nombreLimpio, email: credencial.user.email })
    setUsuario({ uid: credencial.user.uid, email: credencial.user.email, nombre: nombreLimpio })
    setRol(ROLES.CLIENTE)
  }, [])

  const logout = useCallback(() => signOut(auth), [])

  const valor = useMemo(
    () => ({
      usuario,
      rol,
      cargando,
      esAdmin: rol === ROLES.ADMIN,
      login,
      registro,
      logout,
    }),
    [usuario, rol, cargando, login, registro, logout],
  )

  return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>
}
