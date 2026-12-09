import { Badge, Button, Card } from 'react-bootstrap'
import { FaCartPlus } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import styled from 'styled-components'
import { obtenerNombreCategoria } from '../data/categorias'
import { useCart } from '../hooks/useCart'
import { EtiquetaCategoria, MarcoImagen, Precio, TarjetaElevada } from '../styles/componentes'
import { formatearPrecio } from '../utils/formatoPrecio'
import ImagenConRespaldo from './ImagenConRespaldo'

const Descripcion = styled.p`
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  color: var(--brasa-texto-suave);
  font-size: 0.9rem;
`

const Item = ({ producto }) => {
  const { addToCart, obtenerCantidadProducto } = useCart()
  const disponible = producto.stock - obtenerCantidadProducto(producto.id)
  const idTitulo = `titulo-producto-${producto.id}`
  const rutaDetalle = `/producto/${producto.id}`

  const agregar = () => {
    addToCart(producto, 1)
    toast.success(`Agregaste ${producto.nombre} al carrito.`)
  }

  return (
    <TarjetaElevada className="h-100" aria-labelledby={idTitulo}>
      <Link to={rutaDetalle} tabIndex={-1} aria-hidden="true">
        <MarcoImagen>
          <ImagenConRespaldo src={producto.imagen} alt="" />
        </MarcoImagen>
      </Link>
      <Card.Body className="d-flex flex-column">
        <div className="d-flex justify-content-between align-items-center mb-2">
          <EtiquetaCategoria>{obtenerNombreCategoria(producto.categoria)}</EtiquetaCategoria>
          {producto.stock <= 0 && <Badge bg="secondary">Sin stock</Badge>}
        </div>
        <Card.Title as="h3" className="h5" id={idTitulo}>
          <Link to={rutaDetalle} className="text-reset text-decoration-none">
            {producto.nombre}
          </Link>
        </Card.Title>
        <Descripcion>{producto.descripcion}</Descripcion>
        <div className="mt-auto d-flex align-items-center justify-content-between gap-2 flex-wrap">
          <Precio>{formatearPrecio(producto.precio)}</Precio>
          <div className="d-flex gap-2">
            <Button as={Link} to={rutaDetalle} variant="outline-primary" size="sm">
              Ver detalle
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={agregar}
              disabled={disponible <= 0}
              aria-label={`Agregar ${producto.nombre} al carrito`}
              title={disponible <= 0 ? 'No hay más stock disponible' : 'Agregar al carrito'}
            >
              <FaCartPlus aria-hidden="true" />
            </Button>
          </div>
        </div>
      </Card.Body>
    </TarjetaElevada>
  )
}

export default Item
