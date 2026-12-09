const URL_IMGBB = 'https://api.imgbb.com/1/upload'

export const imgbbConfigurado = () => Boolean(import.meta.env.VITE_IMGBB_API_KEY)

export const subirImagenImgbb = async (archivo) => {
  const clave = import.meta.env.VITE_IMGBB_API_KEY
  if (!clave) {
    throw new Error('Falta configurar VITE_IMGBB_API_KEY para subir imágenes.')
  }

  const datos = new FormData()
  datos.append('image', archivo)

  const respuesta = await fetch(`${URL_IMGBB}?key=${encodeURIComponent(clave)}`, {
    method: 'POST',
    body: datos,
  })
  const resultado = await respuesta.json().catch(() => null)

  if (!respuesta.ok || !resultado?.success) {
    throw new Error(resultado?.error?.message ?? 'No se pudo subir la imagen a ImgBB.')
  }

  return resultado.data.display_url
}
