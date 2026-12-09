import { useEffect, useMemo, useState } from 'react'
import { Button, Card, Col, Form, Row, Spinner } from 'react-bootstrap'
import { FaSave, FaTimes } from 'react-icons/fa'
import { toast } from 'react-toastify'
import { CATEGORIAS } from '../data/categorias'
import { imgbbConfigurado, subirImagenImgbb } from '../services/imgbb'
import { traducirErrorFirebase } from '../utils/erroresFirebase'
import { MODOS_IMAGEN } from '../utils/modosImagen'
import { validarProducto } from '../utils/validaciones'
import CampoImagen from './CampoImagen'

const obtenerValoresIniciales = (producto) => ({
  nombre: producto?.nombre ?? '',
  descripcion: producto?.descripcion ?? '',
  precio: producto?.precio?.toString() ?? '',
  stock: producto?.stock?.toString() ?? '',
  categoria: producto?.categoria ?? '',
  imagen: producto?.imagen ?? '',
  destacado: producto?.destacado ?? false,
})

const FormularioProducto = ({ productoAEditar, onGuardar, onCancelarEdicion }) => {
  const [valores, setValores] = useState(() => obtenerValoresIniciales(productoAEditar))
  const [modoImagen, setModoImagen] = useState(MODOS_IMAGEN.URL)
  const [archivo, setArchivo] = useState(null)
  const [errores, setErrores] = useState({})
  const [guardando, setGuardando] = useState(false)

  const vistaPreviaArchivo = useMemo(() => (archivo ? URL.createObjectURL(archivo) : null), [archivo])

  useEffect(
    () => () => {
      if (vistaPreviaArchivo) {
        URL.revokeObjectURL(vistaPreviaArchivo)
      }
    },
    [vistaPreviaArchivo],
  )

  const limpiarError = (campo) => setErrores((actuales) => ({ ...actuales, [campo]: undefined }))

  const manejarCambio = (evento) => {
    const { name, value, type, checked } = evento.target
    setValores((actuales) => ({ ...actuales, [name]: type === 'checkbox' ? checked : value }))
    limpiarError(name)
  }

  const manejarArchivo = (evento) => {
    setArchivo(evento.target.files?.[0] ?? null)
    limpiarError('imagen')
  }

  const cambiarModoImagen = (modo) => {
    setModoImagen(modo)
    limpiarError('imagen')
  }

  const manejarEnvio = async (evento) => {
    evento.preventDefault()
    const erroresValidacion = validarProducto({
      ...valores,
      modoImagen,
      imagen: modoImagen === MODOS_IMAGEN.ARCHIVO ? archivo : valores.imagen,
    })
    setErrores(erroresValidacion)
    if (Object.keys(erroresValidacion).length > 0) {
      toast.warn('Revisá los campos marcados en el formulario.')
      return
    }

    setGuardando(true)
    try {
      const imagen =
        modoImagen === MODOS_IMAGEN.ARCHIVO ? await subirImagenImgbb(archivo) : valores.imagen.trim()
      await onGuardar({
        nombre: valores.nombre.trim(),
        descripcion: valores.descripcion.trim(),
        precio: Number(valores.precio),
        stock: Number(valores.stock),
        categoria: valores.categoria,
        imagen,
        destacado: valores.destacado,
      })
    } catch (error) {
      toast.error(traducirErrorFirebase(error))
    } finally {
      setGuardando(false)
    }
  }

  return (
    <Card className="border-0 shadow-sm">
      <Card.Body>
        <h2 className="h5 mb-3">{productoAEditar ? `Editar: ${productoAEditar.nombre}` : 'Nuevo producto'}</h2>
        <Form noValidate onSubmit={manejarEnvio} aria-label={productoAEditar ? 'Editar producto' : 'Crear producto'}>
          <Form.Group className="mb-3" controlId="producto-nombre">
            <Form.Label>Nombre *</Form.Label>
            <Form.Control name="nombre" value={valores.nombre} onChange={manejarCambio} isInvalid={Boolean(errores.nombre)} />
            <Form.Control.Feedback type="invalid">{errores.nombre}</Form.Control.Feedback>
          </Form.Group>

          <Form.Group className="mb-3" controlId="producto-descripcion">
            <Form.Label>Descripción</Form.Label>
            <Form.Control as="textarea" rows={3} name="descripcion" value={valores.descripcion} onChange={manejarCambio} />
          </Form.Group>

          <Row className="g-3 mb-3">
            <Col sm={6}>
              <Form.Group controlId="producto-precio">
                <Form.Label>Precio (ARS) *</Form.Label>
                <Form.Control
                  type="number"
                  min="0"
                  step="1"
                  inputMode="decimal"
                  name="precio"
                  value={valores.precio}
                  onChange={manejarCambio}
                  isInvalid={Boolean(errores.precio)}
                />
                <Form.Control.Feedback type="invalid">{errores.precio}</Form.Control.Feedback>
              </Form.Group>
            </Col>
            <Col sm={6}>
              <Form.Group controlId="producto-stock">
                <Form.Label>Stock *</Form.Label>
                <Form.Control
                  type="number"
                  min="0"
                  step="1"
                  inputMode="numeric"
                  name="stock"
                  value={valores.stock}
                  onChange={manejarCambio}
                  isInvalid={Boolean(errores.stock)}
                />
                <Form.Control.Feedback type="invalid">{errores.stock}</Form.Control.Feedback>
              </Form.Group>
            </Col>
          </Row>

          <Form.Group className="mb-3" controlId="producto-categoria">
            <Form.Label>Categoría *</Form.Label>
            <Form.Select name="categoria" value={valores.categoria} onChange={manejarCambio} isInvalid={Boolean(errores.categoria)}>
              <option value="">Elegí una categoría</option>
              {CATEGORIAS.map((categoria) => (
                <option key={categoria.id} value={categoria.id}>
                  {categoria.nombre}
                </option>
              ))}
            </Form.Select>
            <Form.Control.Feedback type="invalid">{errores.categoria}</Form.Control.Feedback>
          </Form.Group>

          <CampoImagen
            modo={modoImagen}
            onCambiarModo={cambiarModoImagen}
            url={valores.imagen}
            onCambiarUrl={manejarCambio}
            onCambiarArchivo={manejarArchivo}
            vistaPrevia={modoImagen === MODOS_IMAGEN.ARCHIVO ? vistaPreviaArchivo : valores.imagen.trim()}
            error={errores.imagen}
            puedeSubirArchivos={imgbbConfigurado()}
          />

          <Form.Check
            className="mb-4"
            type="switch"
            id="producto-destacado"
            name="destacado"
            label="Mostrar como destacado en el inicio"
            checked={valores.destacado}
            onChange={manejarCambio}
          />

          <div className="d-flex flex-wrap gap-2">
            <Button type="submit" variant="primary" disabled={guardando}>
              {guardando ? (
                <Spinner animation="border" size="sm" className="me-2" aria-hidden="true" />
              ) : (
                <FaSave className="me-2" aria-hidden="true" />
              )}
              {productoAEditar ? 'Guardar cambios' : 'Crear producto'}
            </Button>
            {productoAEditar && (
              <Button variant="outline-secondary" onClick={onCancelarEdicion} disabled={guardando}>
                <FaTimes className="me-2" aria-hidden="true" />
                Cancelar edición
              </Button>
            )}
          </div>
        </Form>
      </Card.Body>
    </Card>
  )
}

export default FormularioProducto
