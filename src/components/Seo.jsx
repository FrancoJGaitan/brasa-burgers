import { Helmet } from 'react-helmet-async'
import { TIENDA } from '../data/tienda'

const Seo = ({ titulo, descripcion = TIENDA.eslogan }) => {
  const tituloCompleto = titulo ? `${titulo} | ${TIENDA.nombre}` : `${TIENDA.nombre} | Hamburguesas a la parrilla`

  return (
    <Helmet>
      <title>{tituloCompleto}</title>
      <meta name="description" content={descripcion} />
      <meta property="og:title" content={tituloCompleto} />
      <meta property="og:description" content={descripcion} />
      <meta property="og:type" content="website" />
    </Helmet>
  )
}

export default Seo
