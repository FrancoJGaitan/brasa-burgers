import { collection, getDocs, orderBy, query } from 'firebase/firestore'
import { db } from '../firebase/config'

export const obtenerEquipo = async () => {
  const instantanea = await getDocs(query(collection(db, 'equipo'), orderBy('orden')))
  return instantanea.docs.map((documento) => ({ id: documento.id, ...documento.data() }))
}
