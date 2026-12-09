import { useState } from 'react'
import { Alert, Button, Form, Spinner } from 'react-bootstrap'
import { Link, Navigate, useLocation } from 'react-router-dom'
import { toast } from 'react-toastify'
import Seo from '../components/Seo'
import TarjetaFormulario from '../components/TarjetaFormulario'
import { useAuth } from '../hooks/useAuth'
import { traducirErrorFirebase } from '../utils/erroresFirebase'
import { validarCredenciales } from '../utils/validaciones'

const Login = () => {
  const { usuario, login } = useAuth()
  const ubicacion = useLocation()
  const destino = ubicacion.state?.desde ?? '/'
  const [valores, setValores] = useState({ email: '', password: '' })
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
    const erroresValidacion = validarCredenciales(valores)
    setErrores(erroresValidacion)
    if (Object.keys(erroresValidacion).length > 0) {
      return
    }
    setEnviando(true)
    setErrorFirebase(null)
    try {
      await login(valores.email, valores.password)
      toast.success('¡Bienvenido de nuevo!')
    } catch (error) {
      setErrorFirebase(traducirErrorFirebase(error))
      setEnviando(false)
    }
  }

  return (
    <TarjetaFormulario titulo="Ingresar">
      <Seo titulo="Ingresar" descripcion="Iniciá sesión en Brasa Burgers para finalizar tus compras." />
      {errorFirebase && (
        <Alert variant="danger" role="alert">
          {errorFirebase}
        </Alert>
      )}
      <Form noValidate onSubmit={manejarEnvio} aria-label="Formulario de inicio de sesión">
        <Form.Group className="mb-3" controlId="login-email">
          <Form.Label>Email</Form.Label>
          <Form.Control
            type="email"
            name="email"
            autoComplete="email"
            value={valores.email}
            onChange={manejarCambio}
            isInvalid={Boolean(errores.email)}
          />
          <Form.Control.Feedback type="invalid">{errores.email}</Form.Control.Feedback>
        </Form.Group>
        <Form.Group className="mb-4" controlId="login-password">
          <Form.Label>Contraseña</Form.Label>
          <Form.Control
            type="password"
            name="password"
            autoComplete="current-password"
            value={valores.password}
            onChange={manejarCambio}
            isInvalid={Boolean(errores.password)}
          />
          <Form.Control.Feedback type="invalid">{errores.password}</Form.Control.Feedback>
        </Form.Group>
        <Button type="submit" variant="primary" className="w-100" disabled={enviando}>
          {enviando && <Spinner animation="border" size="sm" className="me-2" aria-hidden="true" />}
          Ingresar
        </Button>
      </Form>
      <p className="text-center mt-4 mb-0">
        ¿No tenés cuenta?{' '}
        <Link to="/registro" state={ubicacion.state}>
          Registrate
        </Link>
      </p>
    </TarjetaFormulario>
  )
}

export default Login
