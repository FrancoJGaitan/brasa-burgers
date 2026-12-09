import { useState } from 'react'
import { Alert } from 'react-bootstrap'
import { useBusquedaProductos } from '../hooks/useBusquedaProductos'
import { useProductosPaginados } from '../hooks/useProductosPaginados'
import { TituloSeccion } from '../styles/componentes'
import Buscador from './Buscador'
import Cargando from './Cargando'
import ItemList from './ItemList'
import MensajeError from './MensajeError'
import Paginacion from './Paginacion'

const ResultadosBusqueda = ({ termino, busqueda }) => {
  if (busqueda.cargando) {
    return <Cargando mensaje="Buscando en todo el menú..." />
  }
  if (busqueda.error) {
    return <MensajeError mensaje={busqueda.error} onReintentar={busqueda.reintentar} />
  }
  if (busqueda.resultados.length === 0) {
    return (
      <Alert variant="light" className="border" role="status">
        No encontramos productos que coincidan con “{termino.trim()}”.
      </Alert>
    )
  }
  return (
    <>
      <p className="text-secondary" role="status">
        {busqueda.resultados.length === 1
          ? 'Encontramos 1 producto.'
          : `Encontramos ${busqueda.resultados.length} productos.`}
      </p>
      <ItemList productos={busqueda.resultados} />
    </>
  )
}

const CatalogoPaginado = ({ catalogo }) => {
  if (catalogo.error) {
    return <MensajeError mensaje={catalogo.error} onReintentar={catalogo.reintentar} />
  }
  if (catalogo.cargando && catalogo.productos.length === 0) {
    return <Cargando mensaje="Cargando el menú..." />
  }
  if (catalogo.productos.length === 0) {
    return (
      <Alert variant="light" className="border" role="status">
        Todavía no hay productos cargados en el menú.
      </Alert>
    )
  }
  return (
    <>
      {catalogo.cargando ? <Cargando mensaje="Cargando página..." /> : <ItemList productos={catalogo.productos} />}
      <Paginacion
        pagina={catalogo.pagina}
        totalPaginas={catalogo.totalPaginas}
        hayAnterior={catalogo.hayAnterior}
        haySiguiente={catalogo.haySiguiente}
        onAnterior={catalogo.irAPaginaAnterior}
        onSiguiente={catalogo.irAPaginaSiguiente}
        deshabilitada={catalogo.cargando}
      />
    </>
  )
}

const ItemListContainer = ({ titulo }) => {
  const [termino, setTermino] = useState('')
  const catalogo = useProductosPaginados()
  const busqueda = useBusquedaProductos(termino)

  return (
    <>
      <TituloSeccion as="h1">{titulo}</TituloSeccion>
      <Buscador valor={termino} onCambiar={setTermino} />
      {busqueda.activa ? (
        <ResultadosBusqueda termino={termino} busqueda={busqueda} />
      ) : (
        <CatalogoPaginado catalogo={catalogo} />
      )}
    </>
  )
}

export default ItemListContainer
