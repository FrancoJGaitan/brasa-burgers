import { useState } from 'react'
import { Alert, Button, Form, Spinner } from 'react-bootstrap'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { toast } from 'react-toastify'
import Seo from '../components/Seo'
import TarjetaFormulario from '../components/TarjetaFormulario'
import { useAuth } from '../hooks/useAuth'
import { traducirErrorFirebase } from '../utils/erroresFirebase'
import { validarRegistro } from '../utils/validaciones'

const CAMPOS = [
  { name: 'nombre', etiqueta: 'Nombre', type: 'text', autoComplete: 'name' },
  { name: 'email', etiqueta: 'Email', type: 'email', autoComplete: 'email' },
  { name: 'password', etiqueta: 'Contraseña', type: 'password', autoComplete: 'new-password' },
  { name: 'confirmacion', etiqueta: 'Repetí la contraseña', type: 'password', autoComplete: 'new-password' },
]

const Registro = () => {
  const { usuario, registro } = useAuth()
  const ubicacion = useLocation()
  const destino = ubicacion.state?.desde ?? '/perfil'
  const [valores, setValores] = useState({ nombre: '', email: '', password: '', confirmacion: '' })
  const [errores, setErrores] = useState({})
  const [errorFirebase, setErrorFirebase] = useState(null)
  const [enviando, setEnviando] = useState(false)

  if (usuario) {
    return <Navigate to={destino} replace />
  }

  const manejarCambio = (evento) => {
    const { name, value } = evento.target
    setValores((actuales) => ({ ...actuales, [name]: value }))
    setErrores((actuales) => ({ ...actuales, [name]: undefined }))
  }

  const manejarEnvio = async (evento) => {
    evento.preventDefault()
    const erroresValidacion = validarRegistro(valores)
    setErrores(erroresValidacion)
    if (Object.keys(erroresValidacion).length > 0) {
      return
    }
    setEnviando(true)
    setErrorFirebase(null)
    try {
      await registro(valores)
      toast.success('¡Tu cuenta fue creada! Bienvenido a Brasa Burgers.')
    } catch (error) {
      setErrorFirebase(traducirErrorFirebase(error))
      setEnviando(false)
    }
  }

  return (
    <TarjetaFormulario titulo="Crear cuenta">
      <Seo titulo="Crear cuenta" descripcion="Registrate en Brasa Burgers para hacer tus pedidos online." />
      {errorFirebase && (
        <Alert variant="danger" role="alert">
          {errorFirebase}
        </Alert>
      )}
      <Form noValidate onSubmit={manejarEnvio} aria-label="Formulario de registro">
        {CAMPOS.map((campo) => (
          <Form.Group key={campo.name} className="mb-3" controlId={`registro-${campo.name}`}>
            <Form.Label>{campo.etiqueta}</Form.Label>
            <Form.Control
              type={campo.type}
              name={campo.name}
              autoComplete={campo.autoComplete}
              value={valores[campo.name]}
              onChange={manejarCambio}
              isInvalid={Boolean(errores[campo.name])}
            />
            <Form.Control.Feedback type="invalid">{errores[campo.name]}</Form.Control.Feedback>
          </Form.Group>
        ))}
        <Button type="submit" variant="primary" className="w-100 mt-2" disabled={enviando}>
          {enviando && <Spinner animation="border" size="sm" className="me-2" aria-hidden="true" />}
          Crear cuenta
        </Button>
      </Form>
      <p className="text-center mt-4 mb-0">
        ¿Ya tenés cuenta?{' '}
        <Link to="/login" state={ubicacion.state}>
          Ingresá
        </Link>
      </p>
    </TarjetaFormulario>
  )
}

export default Registro
