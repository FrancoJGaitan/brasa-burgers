const MENSAJES = {
  'auth/invalid-credential': 'El email o la contraseña son incorrectos.',
  'auth/invalid-login-credentials': 'El email o la contraseña son incorrectos.',
  'auth/wrong-password': 'La contraseña es incorrecta.',
  'auth/user-not-found': 'No existe una cuenta con ese email.',
  'auth/user-disabled': 'Esta cuenta fue deshabilitada.',
  'auth/email-already-in-use': 'Ya existe una cuenta registrada con ese email.',
  'auth/invalid-email': 'El email no tiene un formato válido.',
  'auth/weak-password': 'La contraseña debe tener al menos 6 caracteres.',
  'auth/missing-password': 'Ingresá una contraseña.',
  'auth/too-many-requests': 'Demasiados intentos. Esperá unos minutos y volvé a probar.',
  'auth/network-request-failed': 'No hay conexión. Revisá tu internet e intentá de nuevo.',
  'auth/operation-not-allowed': 'El inicio de sesión con email y contraseña no está habilitado en Firebase.',
  'auth/invalid-api-key': 'La API key de Firebase no es válida. Revisá el archivo .env.',
  'permission-denied': 'No tenés permisos para realizar esta acción.',
  unavailable: 'El servicio no está disponible en este momento. Intentá de nuevo.',
  'not-found': 'No se encontró el recurso solicitado.',
  'deadline-exceeded': 'La operación tardó demasiado. Intentá de nuevo.',
  unauthenticated: 'Tenés que iniciar sesión para continuar.',
  'resource-exhausted': 'Se alcanzó el límite de uso de Firebase. Probá más tarde.',
}

const MENSAJE_GENERICO = 'Ocurrió un error inesperado. Intentá de nuevo.'

export const traducirErrorFirebase = (error) => {
  const codigo = error?.code?.replace(/^firestore\//, '')
  if (codigo) {
    return MENSAJES[codigo] ?? MENSAJE_GENERICO
  }
  return error?.message || MENSAJE_GENERICO
}
