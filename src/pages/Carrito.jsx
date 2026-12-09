import { useState } from 'react'
import { Alert, Button, Card, Col, Container, ListGroup, Row, Spinner } from 'react-bootstrap'
import { FaCheckCircle, FaTrashAlt } from 'react-icons/fa'
import { Link, useNavigate } from 'react-router-dom'
import { toast } from 'react-toastify'
import styled from 'styled-components'
import ImagenConRespaldo from '../components/ImagenConRespaldo'
import ModalConfirmacion from '../components/ModalConfirmacion'
import SelectorCantidad from '../components/SelectorCantidad'
import Seo from '../components/Seo'
import { useAuth } from '../hooks/useAuth'
import { useCart } from '../hooks/useCart'
import { crearOrden } from '../services/ordenes'
import { obtenerProductosPorIds } from '../services/productos'
import { Precio, SeccionPagina, TextoSuave, TituloSeccion } from '../styles/componentes'
import { calcularMontoTotal, conciliarConCatalogo } from '../utils/carrito'
import { traducirErrorFirebase } from '../utils/erroresFirebase'
import { formatearPrecio } from '../utils/formatoPrecio'

const Miniatura = styled(ImagenConRespaldo)`
  width: 5rem;
  height: 5rem;
  object-fit: cover;
  border-radius: 0.75rem;
`

const Carrito = () => {
  const { items, actualizarCantidad, removeItem, clearCart, reemplazarItems, cantidadTotal, montoTotal } = useCart()
  const { usuario } = useAuth()
  const navigate = useNavigate()
  const [procesando, setProcesando] = useState(false)
  const [ordenId, setOrdenId] = useState(null)
  const [confirmarVaciado, setConfirmarVaciado] = useState(false)
  const [avisos, setAvisos] = useState([])

  const finalizarCompra = async () => {
    if (!usuario) {
      toast.info('Iniciá sesión para finalizar tu compra.')
      navigate('/login', { state: { desde: '/carrito' } })
      return
    }
    setProcesando(true)
    try {
      const productosActuales = await obtenerProductosPorIds(items.map((item) => item.id))
      const conciliacion = conciliarConCatalogo(items, productosActuales)
      if (conciliacion.cambios.length > 0) {
        reemplazarItems(conciliacion.items)
        setAvisos(conciliacion.cambios)
        toast.warn('Actualizamos tu carrito. Revisalo antes de confirmar la compra.')
        return
      }
      setAvisos([])
      const id = await crearOrden({
        comprador: { uid: usuario.uid, email: usuario.email, nombre: usuario.nombre },
        items: conciliacion.items.map(({ id: idProducto, nombre, precio, cantidad }) => ({
          id: idProducto,
          nombre,
          precio,
          cantidad,
          subtotal: precio * cantidad,
        })),
        total: calcularMontoTotal(conciliacion.items),
      })
      setOrdenId(id)
      clearCart()
      toast.success('¡Compra realizada con éxito!')
    } catch (error) {
      toast.error(traducirErrorFirebase(error))
    } finally {
      setProcesando(false)
    }
  }

  const vaciarCarrito = () => {
    clearCart()
    setConfirmarVaciado(false)
    toast.info('Vaciaste el carrito.')
  }

  const quitarProducto = (item) => {
    removeItem(item.id)
    toast.info(`Quitaste ${item.nombre} del carrito.`)
  }

  const alertaAvisos = avisos.length > 0 && (
    <Alert variant="warning" className="text-start" role="alert" dismissible onClose={() => setAvisos([])}>
      <Alert.Heading as="h2" className="h6">
        Actualizamos tu carrito con los datos más recientes
      </Alert.Heading>
      <ul className="mb-0">
        {avisos.map((aviso) => (
          <li key={aviso.id}>{aviso.mensaje}</li>
        ))}
      </ul>
    </Alert>
  )

  if (ordenId) {
    return (
      <Container>
        <Seo titulo="Compra confirmada" />
        <SeccionPagina className="text-center">
          <FaCheckCircle size={64} className="text-success mb-3" aria-hidden="true" />
          <h1>¡Gracias por tu compra!</h1>
          <TextoSuave className="fs-5">Ya estamos prendiendo las brasas para tu pedido.</TextoSuave>
          <Alert variant="success" className="d-inline-block" role="status">
            ID de tu orden: <strong className="user-select-all">{ordenId}</strong>
          </Alert>
          <div>
            <Button as={Link} to="/productos" variant="primary">
              Seguir comprando
            </Button>
          </div>
        </SeccionPagina>
      </Container>
    )
  }

  if (items.length === 0) {
    return (
      <Container>
        <Seo titulo="Carrito" />
        <SeccionPagina className="text-center">
          {alertaAvisos}
          <h1>Tu carrito está vacío</h1>
          <TextoSuave className="fs-5">Todavía no agregaste productos. ¡El menú te está esperando!</TextoSuave>
          <Button as={Link} to="/productos" variant="primary">
            Ver el menú
          </Button>
        </SeccionPagina>
      </Container>
    )
  }

  return (
    <Container>
      <Seo titulo="Carrito" />
      <SeccionPagina>
        <TituloSeccion as="h1">Tu carrito</TituloSeccion>
        {alertaAvisos}
        <Row className="g-4">
          <Col lg={8}>
            <ListGroup as="ul" className="shadow-sm" aria-label="Productos en el carrito">
              {items.map((item) => (
                <ListGroup.Item as="li" key={item.id} className="py-3">
                  <div className="d-flex flex-wrap align-items-center gap-3">
                    <Miniatura src={item.imagen} alt="" />
                    <div className="flex-grow-1">
                      <Link to={`/producto/${item.id}`} className="fw-semibold text-reset">
                        {item.nombre}
                      </Link>
                      <div className="small text-secondary">{formatearPrecio(item.precio)} c/u</div>
                    </div>
                    <SelectorCantidad
                      cantidad={item.cantidad}
                      maximo={item.stock}
                      onCambiar={(cantidad) => actualizarCantidad(item.id, cantidad)}
                      nombreProducto={item.nombre}
                      compacto
                    />
                    <span className="fw-bold text-end" style={{ minWidth: '6.5rem' }}>
                      {formatearPrecio(item.precio * item.cantidad)}
                    </span>
                    <Button
                      variant="outline-danger"
                      size="sm"
                      onClick={() => quitarProducto(item)}
                      aria-label={`Quitar ${item.nombre} del carrito`}
                    >
                      <FaTrashAlt aria-hidden="true" />
                    </Button>
                  </div>
                </ListGroup.Item>
              ))}
            </ListGroup>
            <Button variant="link" className="text-danger px-0 mt-2" onClick={() => setConfirmarVaciado(true)}>
              Vaciar carrito
            </Button>
          </Col>
          <Col lg={4}>
            <Card className="border-0 shadow-sm">
              <Card.Body>
                <h2 className="h5">Resumen</h2>
                <div className="d-flex justify-content-between my-3">
                  <span>Productos</span>
                  <span>{cantidadTotal}</span>
                </div>
                <div className="d-flex justify-content-between align-items-center mb-4">
                  <span className="fw-semibold">Total</span>
                  <Precio>{formatearPrecio(montoTotal)}</Precio>
                </div>
                <Button variant="primary" size="lg" className="w-100" onClick={finalizarCompra} disabled={procesando}>
                  {procesando && <Spinner animation="border" size="sm" className="me-2" aria-hidden="true" />}
                  {usuario ? 'Finalizar compra' : 'Iniciar sesión para comprar'}
                </Button>
                <p className="small text-secondary mt-3 mb-0">Compra simulada: no se realizan cobros reales.</p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </SeccionPagina>
      <ModalConfirmacion
        mostrar={confirmarVaciado}
        titulo="Vaciar carrito"
        mensaje="¿Querés quitar todos los productos del carrito?"
        textoConfirmar="Vaciar"
        onConfirmar={vaciarCarrito}
        onCancelar={() => setConfirmarVaciado(false)}
      />
    </Container>
  )
}

export default Carrito
