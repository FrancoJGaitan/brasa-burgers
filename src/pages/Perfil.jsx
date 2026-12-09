import { Badge, Button, Card, Col, Container, Row } from 'react-bootstrap'
import { FaCopy, FaSignOutAlt, FaUserCircle } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import { toast } from 'react-toastify'
import Seo from '../components/Seo'
import { useAuth } from '../hooks/useAuth'
import { useCerrarSesion } from '../hooks/useCerrarSesion'
import { SeccionPagina, TextoSuave } from '../styles/componentes'
import { ROLES } from '../utils/roles'

const Perfil = () => {
  const { usuario, rol, esAdmin } = useAuth()
  const cerrarSesion = useCerrarSesion()

  const copiarUid = async () => {
    try {
      await navigator.clipboard.writeText(usuario.uid)
      toast.success('UID copiado al portapapeles.')
    } catch {
      toast.error('No se pudo copiar el UID. Seleccionalo y copialo manualmente.')
    }
  }

  return (
    <Container>
      <Seo titulo="Mi perfil" />
      <SeccionPagina>
        <Row className="justify-content-center">
          <Col md={9} lg={7}>
            <Card className="border-0 shadow-sm">
              <Card.Body className="p-4 p-md-5">
                <div className="text-center mb-4">
                  <FaUserCircle size={72} className="text-primary mb-3" aria-hidden="true" />
                  <h1 className="h3">¡Hola, {usuario.nombre || usuario.email}!</h1>
                  <TextoSuave $sinMargen>Estos son los datos de tu cuenta.</TextoSuave>
                </div>
                <dl className="row mb-4">
                  <dt className="col-sm-3">Email</dt>
                  <dd className="col-sm-9 text-break">{usuario.email}</dd>
                  <dt className="col-sm-3">Rol</dt>
                  <dd className="col-sm-9">
                    <Badge bg={rol === ROLES.ADMIN ? 'danger' : 'secondary'} className="text-uppercase">
                      {rol}
                    </Badge>
                  </dd>
                  <dt className="col-sm-3">UID</dt>
                  <dd className="col-sm-9">
                    <div className="d-flex align-items-center gap-2">
                      <code className="text-break user-select-all">{usuario.uid}</code>
                      <Button variant="outline-secondary" size="sm" onClick={copiarUid} aria-label="Copiar UID">
                        <FaCopy aria-hidden="true" />
                      </Button>
                    </div>
                    <small className="text-secondary">
                      Usá este UID para asignarte el rol admin con npm run seed -- --admin=TU_UID.
                    </small>
                  </dd>
                </dl>
                <div className="d-flex flex-wrap gap-2 justify-content-center">
                  <Button as={Link} to="/productos" variant="primary">
                    Ver el menú
                  </Button>
                  {esAdmin && (
                    <Button as={Link} to="/alta" variant="outline-primary">
                      Gestionar productos
                    </Button>
                  )}
                  <Button variant="outline-danger" onClick={cerrarSesion}>
                    <FaSignOutAlt className="me-2" aria-hidden="true" />
                    Cerrar sesión
                  </Button>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </SeccionPagina>
    </Container>
  )
}

export default Perfil
