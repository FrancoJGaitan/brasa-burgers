import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getCountFromServer,
  getDoc,
  getDocs,
  limit,
  orderBy,
  query,
  startAfter,
  updateDoc,
  where,
} from 'firebase/firestore'
import { db } from '../firebase/config'

const COLECCION = 'productos'
const coleccionProductos = collection(db, COLECCION)

const mapearProducto = (documento) => ({ id: documento.id, ...documento.data() })

export const obtenerPaginaProductos = async ({ tamano, cursor }) => {
  const restricciones = cursor
    ? [orderBy('nombre'), startAfter(cursor), limit(tamano)]
    : [orderBy('nombre'), limit(tamano)]
  const instantanea = await getDocs(query(coleccionProductos, ...restricciones))
  return {
    productos: instantanea.docs.map(mapearProducto),
    ultimoDocumento: instantanea.docs.at(-1) ?? null,
  }
}

export const contarProductos = async () => {
  const resultado = await getCountFromServer(coleccionProductos)
  return resultado.data().count
}

export const obtenerTodosLosProductos = async () => {
  const instantanea = await getDocs(query(coleccionProductos, orderBy('nombre')))
  return instantanea.docs.map(mapearProducto)
}

export const obtenerProductosDestacados = async () => {
  const instantanea = await getDocs(query(coleccionProductos, where('destacado', '==', true)))
  return instantanea.docs.map(mapearProducto)
}

export const obtenerProductoPorId = async (id) => {
  const documento = await getDoc(doc(db, COLECCION, id))
  return documento.exists() ? mapearProducto(documento) : null
}

export const obtenerProductosPorIds = (ids) => Promise.all(ids.map(obtenerProductoPorId))

export const crearProducto = async (datos) => {
  const referencia = await addDoc(coleccionProductos, datos)
  return referencia.id
}

export const actualizarProducto = (id, datos) => updateDoc(doc(db, COLECCION, id), datos)

export const eliminarProducto = (id) => deleteDoc(doc(db, COLECCION, id))
