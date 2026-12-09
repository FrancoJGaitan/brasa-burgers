import { Alert, Button, Container } from 'react-bootstrap'
import { Link, Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import Cargando from './Cargando'
import Seo from './Seo'

const ProtectedRoute = ({ rolRequerido }) => {
  const { usuario, rol, cargando } = useAuth()
  const ubicacion = useLocation()

  if (cargando) {
    return <Cargando mensaje="Verificando tu sesión..." />
  }

  if (!usuario) {
    return <Navigate to="/login" replace state={{ desde: ubicacion.pathname }} />
  }

  if (rolRequerido && rol !== rolRequerido) {
    return (
      <Container className="py-5">
        <Seo titulo="Acceso denegado" />
        <Alert variant="warning" role="alert">
          <Alert.Heading as="h1" className="h4">
            Acceso denegado
          </Alert.Heading>
          <p>Esta sección es solo para administradores de Brasa Burgers.</p>
          <Button as={Link} to="/" variant="primary">
            Volver al inicio
          </Button>
        </Alert>
      </Container>
    )
  }

  return <Outlet />
}

export default ProtectedRoute
