import { useState } from 'react'

const IMAGEN_RESPALDO = '/sin-imagen.svg'

const ImagenConRespaldo = ({ src, alt, ...resto }) => {
  const [srcFallida, setSrcFallida] = useState(null)
  const usarRespaldo = !src || srcFallida === src

  return (
    <img
      src={usarRespaldo ? IMAGEN_RESPALDO : src}
      alt={alt}
      loading="lazy"
      onError={() => setSrcFallida(src)}
      {...resto}
    />
  )
}

export default ImagenConRespaldo
