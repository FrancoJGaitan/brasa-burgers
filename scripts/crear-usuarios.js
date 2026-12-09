import { initializeApp } from 'firebase/app'
import {
  createUserWithEmailAndPassword,
  getAuth,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { doc, getFirestore, serverTimestamp, setDoc, terminate } from 'firebase/firestore'

const CUENTAS = [
  {
    rol: 'admin',
    nombre: 'Docente Admin',
    email: process.env.USUARIO_ADMIN_EMAIL,
    password: process.env.USUARIO_ADMIN_PASSWORD,
  },
  {
    rol: 'cliente',
    nombre: 'Cliente de Prueba',
    email: process.env.USUARIO_CLIENTE_EMAIL,
    password: process.env.USUARIO_CLIENTE_PASSWORD,
  },
]

const escribir = (mensaje) => process.stdout.write(`${mensaje}\n`)
const escribirError = (mensaje) => process.stderr.write(`${mensaje}\n`)

const validarCuentas = () => {
  const problemas = CUENTAS.flatMap((cuenta) => {
    const errores = []
    if (!cuenta.email) {
      errores.push(`falta el email de la cuenta ${cuenta.rol}`)
    }
    if (!cuenta.password || cuenta.password.length < 6) {
      errores.push(`la contraseña de la cuenta ${cuenta.rol} debe tener al menos 6 caracteres`)
    }
    return errores
  })
  if (problemas.length > 0) {
    throw new Error(`Revisá el archivo .env: ${problemas.join('; ')}.`)
  }
}

const obtenerUsuario = async (auth, { email, password }) => {
  try {
    const credencial = await createUserWithEmailAndPassword(auth, email, password)
    return { usuario: credencial.user, creado: true }
  } catch (error) {
    if (error.code !== 'auth/email-already-in-use') {
      throw error
    }
    const credencial = await signInWithEmailAndPassword(auth, email, password)
    return { usuario: credencial.user, creado: false }
  }
}

const prepararCuenta = async (auth, db, cuenta) => {
  const { usuario, creado } = await obtenerUsuario(auth, cuenta)
  await updateProfile(usuario, { displayName: cuenta.nombre })
  await setDoc(
    doc(db, 'usuarios', usuario.uid),
    { nombre: cuenta.nombre, email: usuario.email, rol: cuenta.rol, creadoEn: serverTimestamp() },
    { merge: true },
  )
  await signOut(auth)
  escribir(`✔ ${creado ? 'Creada' : 'Actualizada'} la cuenta ${cuenta.rol}: ${usuario.email} (UID ${usuario.uid}).`)
}

const ejecutar = async () => {
  validarCuentas()

  const app = initializeApp({
    apiKey: process.env.VITE_FIREBASE_API_KEY,
    authDomain: process.env.VITE_FIREBASE_AUTH_DOMAIN,
    projectId: process.env.VITE_FIREBASE_PROJECT_ID,
    storageBucket: process.env.VITE_FIREBASE_STORAGE_BUCKET,
    messagingSenderId: process.env.VITE_FIREBASE_MESSAGING_SENDER_ID,
    appId: process.env.VITE_FIREBASE_APP_ID,
  })
  const auth = getAuth(app)
  const db = getFirestore(app)

  try {
    for (const cuenta of CUENTAS) {
      await prepararCuenta(auth, db, cuenta)
    }
    escribir('Listo. Ya podés ingresar con estas cuentas en la app.')
  } finally {
    await terminate(db)
  }
}

ejecutar()
  .then(() => process.exit(0))
  .catch((error) => {
    escribirError(`✖ No se pudieron preparar las cuentas: ${error.message}`)
    process.exit(1)
  })
