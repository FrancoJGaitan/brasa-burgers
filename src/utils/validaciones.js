const PATRON_EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export const esEmailValido = (email) => PATRON_EMAIL.test(String(email).trim())

export const esUrlValida = (valor) => {
  try {
    const url = new URL(String(valor).trim())
    return url.protocol === 'http:' || url.protocol === 'https:'
  } catch {
    return false
  }
}

export const validarProducto = ({ nombre, precio, stock, categoria, imagen, modoImagen }) => {
  const errores = {}
  const precioNumerico = Number(precio)
  const stockNumerico = Number(stock)

  if (!String(nombre).trim()) {
    errores.nombre = 'El nombre es obligatorio.'
  }
  if (precio === '' || !Number.isFinite(precioNumerico) || precioNumerico <= 0) {
    errores.precio = 'El precio debe ser un número mayor a 0.'
  }
  if (stock === '' || !Number.isInteger(stockNumerico) || stockNumerico < 0) {
    errores.stock = 'El stock debe ser un número entero mayor o igual a 0.'
  }
  if (!categoria) {
    errores.categoria = 'Elegí una categoría.'
  }
  if (modoImagen === 'archivo' && !imagen) {
    errores.imagen = 'Seleccioná una imagen para subir.'
  }
  if (modoImagen === 'url' && !esUrlValida(imagen)) {
    errores.imagen = 'Ingresá una URL de imagen válida (http o https).'
  }

  return errores
}

export const validarCredenciales = ({ email, password }) => {
  const errores = {}
  if (!esEmailValido(email)) {
    errores.email = 'Ingresá un email válido.'
  }
  if (!password) {
    errores.password = 'Ingresá tu contraseña.'
  }
  return errores
}

export const validarRegistro = ({ nombre, email, password, confirmacion }) => {
  const errores = {}
  if (!String(nombre).trim()) {
    errores.nombre = 'Ingresá tu nombre.'
  }
  if (!esEmailValido(email)) {
    errores.email = 'Ingresá un email válido.'
  }
  if (String(password).length < 6) {
    errores.password = 'La contraseña debe tener al menos 6 caracteres.'
  }
  if (confirmacion !== password) {
    errores.confirmacion = 'Las contraseñas no coinciden.'
  }
  return errores
}
