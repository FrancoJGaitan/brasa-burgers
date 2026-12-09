import { initializeApp } from 'firebase/app'
import { doc, getFirestore, setDoc, terminate, writeBatch } from 'firebase/firestore'
import { EQUIPO_RESPALDO } from '../src/data/equipo.js'
import { PRODUCTOS } from '../src/data/productos.js'

const VARIABLES_REQUERIDAS = [
  'VITE_FIREBASE_API_KEY',
  'VITE_FIREBASE_AUTH_DOMAIN',
  'VITE_FIREBASE_PROJECT_ID',
  'VITE_FIREBASE_STORAGE_BUCKET',
  'VITE_FIREBASE_MESSAGING_SENDER_ID',
  'VITE_FIREBASE_APP_ID',
]

const escribir = (mensaje) => process.stdout.write(`${mensaje}\n`)
const escribirError = (mensaje) => process.stderr.write(`${mensaje}\n`)

const obtenerUidAdmin = () => {
  const argumento = process.argv.slice(2).find((valor) => valor.startsWith('--admin='))
  return argumento?.split('=')[1]?.trim() || null
}

const separarId = ({ id, ...datos }) => ({ id, datos })

const cargarColeccion = async (db, nombre, elementos) => {
  const lote = writeBatch(db)
  elementos.map(separarId).forEach(({ id, datos }) => lote.set(doc(db, nombre, id), datos))
  await lote.commit()
  escribir(`✔ ${elementos.length} documentos cargados en "${nombre}".`)
}

const ejecutar = async () => {
  const faltantes = VARIABLES_REQUERIDAS.filter((variable) => !process.env[variable])
  if (faltantes.length > 0) {
    throw new Error(`Faltan variables en el archivo .env: ${faltantes.join(', ')}`)
  }

  const app = initializeApp({
    apiKey: process.env.VITE_FIREBASE_API_KEY,
    authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.VITE_FIREBASE_APP_ID,
  })
  const db = getFirestore(app)

  try {
    escribir(`Poblando Firestore del proyecto "${process.env.VITE_FIREBASE_PROJECT_ID}"...`)
    await cargarColeccion(db, 'productos', PRODUCTOS)
    await cargarColeccion(db, 'equipo', EQUIPO_RESPALDO)

    const uidAdmin = obtenerUidAdmin()
    if (uidAdmin) {
      await setDoc(doc(db, 'usuarios', uidAdmin), { rol: 'admin' }, { merge: true })
      escribir(`✔ Se asignó el rol "admin" al usuario ${uidAdmin}.`)
    }

    escribir('Listo. Ya podés levantar la app con npm run dev.')
  } finally {
    await terminate(db)
  }
}

ejecutar().catch((error) => {
  escribirError(`✖ No se pudo completar la carga: ${error.message}`)
  if (error.code === 'permission-denied') {
    escribirError('Revisá las reglas de Firestore: el script necesita permisos de escritura (ver README).')
  }
  process.exitCode = 1
})
