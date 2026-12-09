import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'
import { db } from '../firebase/config'
import { ROLES } from '../utils/roles'

export const crearPerfilUsuario = (uid, { nombre, email }) =>
  setDoc(doc(db, 'usuarios', uid), {
    nombre,
    email,
    rol: ROLES.CLIENTE,
    creadoEn: serverTimestamp(),
  })

export const obtenerPerfilUsuario = async (uid) => {
  const documento = await getDoc(doc(db, 'usuarios', uid))
  return documento.exists() ? documento.data() : null
}
