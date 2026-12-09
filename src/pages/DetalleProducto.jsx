import { useState } from 'react'
import { Alert, Button, Col, Container, Row } from 'react-bootstrap'
import { FaArrowLeft, FaCartPlus, FaShoppingCart } from 'react-icons/fa'
import { Link, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import Cargando from '../components/Cargando'
import ImagenConRespaldo from '../components/ImagenConRespaldo'
import MensajeError from '../components/MensajeError'
import SelectorCantidad from '../components/SelectorCantidad'
import Seo from '../components/Seo'
import { obtenerNombreCategoria } from '../data/categorias'
import { useCart } from '../hooks/useCart'
import { useProducto } from '../hooks/useProducto'
import { EtiquetaCategoria, MarcoImagen, Precio, SeccionPagina, TextoSuave } from '../styles/componentes'
import { formatearPrecio } from '../utils/formatoPrecio'

const ContenidoDetalle = ({ id }) => {
  const { datos: producto, cargando, error, reintentar } = useProducto(id)
  const { addToCart, obtenerCantidadProducto } = useCart()
  const [cantidad, setCantidad] = useState(1)

  if (cargando) {
    return <Cargando mensaje="Cargando producto..." />
  }

  if (error) {
    return (
      <Container className="py-5">
        <Seo titulo="Error al cargar el producto" />
        <MensajeError mensaje={error} onReintentar={reintentar} />
      </Container>
    )
  }

  if (!producto) {
    return (
      <Container className="py-5">
        <Seo titulo="Producto no encontrado" />
        <Alert variant="warning" role="alert">
          <Alert.Heading as="h1" className="h4">
            Producto no encontrado
          </Alert.Heading>
          <p>El producto que buscás no existe o ya no forma parte del menú.</p>
          <Button as={Link} to="/productos" variant="primary">
            Ver el menú
          </Button>
        </Alert>
      </Container>
    )
  }

  const enCarrito = obtenerCantidadProducto(producto.id)
  const disponible = Math.max(0, producto.stock - enCarrito)
  const cantidadElegida = Math.min(cantidad, Math.max(1, disponible))

  const agregar = () => {
    addToCart(producto, cantidadElegida)
    toast.success(`Agregaste ${cantidadElegida} × ${producto.nombre} al carrito.`)
    setCantidad(1)
  }

  return (
    <Container>
      <Seo titulo={producto.nombre} descripcion={producto.descripcion} />
      <SeccionPagina>
        <Button as={Link} to="/productos" variant="link" className="px-0 mb-3">
          <FaArrowLeft className="me-2" aria-hidden="true" />
          Volver al menú
        </Button>
        <Row className="g-5 align-items-center">
          <Col md={6}>
            <MarcoImagen $redondeado className="shadow-sm">
              <ImagenConRespaldo src={producto.imagen} alt={producto.nombre} />
            </MarcoImagen>
          </Col>
          <Col md={6}>
            <EtiquetaCategoria>{obtenerNombreCategoria(producto.categoria)}</EtiquetaCategoria>
            <h1 className="mt-2">{producto.nombre}</h1>
            <TextoSuave className="fs-5">{producto.descripcion}</TextoSuave>
            <Precio $grande>{formatearPrecio(producto.precio)}</Precio>
            <p className="mt-2 mb-4 small text-secondary">
              {producto.stock > 0 ? `Stock disponible: ${producto.stock} unidades` : 'Sin stock por el momento'}
              {enCarrito > 0 && ` · Ya tenés ${enCarrito} en tu carrito`}
            </p>
            {disponible > 0 ? (
              <div className="d-flex flex-wrap align-items-center gap-3">
                <SelectorCantidad
                  cantidad={cantidadElegida}
                  maximo={disponible}
                  onCambiar={setCantidad}
                  nombreProducto={producto.nombre}
                />
                <Button variant="primary" size="lg" onClick={agregar}>
                  <FaCartPlus className="me-2" aria-hidden="true" />
                  Agregar al carrito
                </Button>
              </div>
            ) : (
              <Alert variant="light" className="border" role="status">
                {producto.stock > 0
                  ? 'Ya agregaste todo el stock disponible de este producto.'
                  : 'Este producto no tiene stock en este momento.'}
              </Alert>
            )}
            {enCarrito > 0 && (
              <Button as={Link} to="/carrito" variant="outline-primary" className="mt-4">
                <FaShoppingCart className="me-2" aria-hidden="true" />
                Ir al carrito
              </Button>
            )}
          </Col>
        </Row>
      </SeccionPagina>
    </Container>
  )
}

const DetalleProducto = () => {
  const { id } = useParams()
  return <ContenidoDetalle key={id} id={id} />
}

export default DetalleProducto
