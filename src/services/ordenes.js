import { addDoc, collection, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase/config'

export const crearOrden = async ({ comprador, items, total }) => {
  const referencia = await addDoc(collection(db, 'ordenes'), {
    comprador,
    items,
    total,
    estado: 'generada',
    fecha: serverTimestamp(),
  })
  return referencia.id
}
