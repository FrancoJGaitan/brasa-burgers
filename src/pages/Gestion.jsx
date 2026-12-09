import { useState } from 'react'
import { Alert, Card, Col, Container, Row } from 'react-bootstrap'
import { toast } from 'react-toastify'
import Cargando from '../components/Cargando'
import FormularioProducto from '../components/FormularioProducto'
import MensajeError from '../components/MensajeError'
import ModalConfirmacion from '../components/ModalConfirmacion'
import Seo from '../components/Seo'
import TablaProductos from '../components/TablaProductos'
import { useTodosLosProductos } from '../hooks/useTodosLosProductos'
import { actualizarProducto, crearProducto, eliminarProducto } from '../services/productos'
import { SeccionPagina, TituloSeccion } from '../styles/componentes'
import { traducirErrorFirebase } from '../utils/erroresFirebase'

const Gestion = () => {
  const { datos: productos, cargando, error, reintentar } = useTodosLosProductos()
  const [productoAEditar, setProductoAEditar] = useState(null)
  const [productoAEliminar, setProductoAEliminar] = useState(null)
  const [eliminando, setEliminando] = useState(false)
  const [versionFormulario, setVersionFormulario] = useState(0)

  const reiniciarFormulario = () => {
    setProductoAEditar(null)
    setVersionFormulario((actual) => actual + 1)
  }

  const guardarProducto = async (datos) => {
    if (productoAEditar) {
      await actualizarProducto(productoAEditar.id, datos)
      toast.success(`Se actualizó “${datos.nombre}”.`)
    } else {
      await crearProducto(datos)
      toast.success(`Se creó “${datos.nombre}”.`)
    }
    reiniciarFormulario()
    reintentar()
  }

  const editarProducto = (producto) => {
    setProductoAEditar(producto)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const confirmarEliminacion = async () => {
    setEliminando(true)
    try {
      await eliminarProducto(productoAEliminar.id)
      toast.success(`Se eliminó “${productoAEliminar.nombre}”.`)
      if (productoAEditar?.id === productoAEliminar.id) {
        reiniciarFormulario()
      }
      setProductoAEliminar(null)
      reintentar()
    } catch (errorEliminacion) {
      toast.error(traducirErrorFirebase(errorEliminacion))
    } finally {
      setEliminando(false)
    }
  }

  const renderizarListado = () => {
    if (error) {
      return <MensajeError mensaje={error} onReintentar={reintentar} />
    }
    if (cargando && !productos) {
      return <Cargando mensaje="Cargando productos..." />
    }
    if (!productos?.length) {
      return (
        <Alert variant="light" className="border mb-0" role="status">
          Todavía no hay productos. Creá el primero con el formulario.
        </Alert>
      )
    }
    return (
      <TablaProductos
        productos={productos}
        idEditando={productoAEditar?.id}
        onEditar={editarProducto}
        onEliminar={setProductoAEliminar}
      />
    )
  }

  return (
    <Container>
      <Seo titulo="Gestión de productos" />
      <SeccionPagina>
        <TituloSeccion as="h1">Gestión de productos</TituloSeccion>
        <Row className="g-4">
          <Col lg={5}>
            <FormularioProducto
              key={`${productoAEditar?.id ?? 'nuevo'}-${versionFormulario}`}
              productoAEditar={productoAEditar}
              onGuardar={guardarProducto}
              onCancelarEdicion={reiniciarFormulario}
            />
          </Col>
          <Col lg={7}>
            <Card className="border-0 shadow-sm">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-center mb-3">
                  <h2 className="h5 mb-0">Productos ({productos?.length ?? 0})</h2>
                  {cargando && productos && <Cargando mensaje="Actualizando..." compacto />}
                </div>
                {renderizarListado()}
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </SeccionPagina>
      <ModalConfirmacion
        mostrar={Boolean(productoAEliminar)}
        titulo="Eliminar producto"
        mensaje={`¿Seguro que querés eliminar “${productoAEliminar?.nombre ?? ''}”? Esta acción no se puede deshacer.`}
        textoConfirmar="Eliminar"
        procesando={eliminando}
        onConfirmar={confirmarEliminacion}
        onCancelar={() => setProductoAEliminar(null)}
      />
    </Container>
  )
}

export default Gestion
