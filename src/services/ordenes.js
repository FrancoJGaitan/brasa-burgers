import { collection, doc, runTransaction, serverTimestamp } from 'firebase/firestore'
import { db } from '../firebase/config'

const MENSAJE_STOCK = 'El stock de algunos productos cambió mientras confirmabas. Revisá tu carrito e intentá de nuevo.'

export const crearOrden = ({ comprador, items, total }) =>
  runTransaction(db, async (transaccion) => {
    const referencias = items.map((item) => doc(db, 'productos', item.id))
    const documentos = await Promise.all(referencias.map((referencia) => transaccion.get(referencia)))

    const faltaStock = documentos.some(
      (documento, indice) => !documento.exists() || documento.data().stock < items[indice].cantidad,
    )
    if (faltaStock) {
      throw new Error(MENSAJE_STOCK)
    }

    const referenciaOrden = doc(collection(db, 'ordenes'))
    transaccion.set(referenciaOrden, {
      comprador,
      items,
      total,
      estado: 'generada',
      fecha: serverTimestamp(),
    })
    documentos.forEach((documento, indice) => {
      transaccion.update(referencias[indice], { stock: documento.data().stock - items[indice].cantidad })
    })

    return referenciaOrden.id
  })
