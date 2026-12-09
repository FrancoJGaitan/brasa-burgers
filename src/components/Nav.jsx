import { Container, NavDropdown, Navbar, Nav as NavBootstrap } from 'react-bootstrap'
import { FaFire, FaSignOutAlt, FaUserCircle } from 'react-icons/fa'
import { Link, NavLink } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import { useCerrarSesion } from '../hooks/useCerrarSesion'
import CartWidget from './CartWidget'

const Nav = () => {
  const { usuario, esAdmin } = useAuth()
  const cerrarSesion = useCerrarSesion()

  return (
    <Navbar bg="dark" data-bs-theme="dark" expand="lg" sticky="top" collapseOnSelect className="shadow-sm py-2">
      <Container>
        <Navbar.Brand as={Link} to="/" className="d-flex align-items-center">
          <FaFire className="text-warning me-2" aria-hidden="true" />
          Brasa Burgers
        </Navbar.Brand>
        <div className="d-flex align-items-center gap-2 order-lg-last ms-lg-3">
          <CartWidget />
          <Navbar.Toggle aria-controls="navegacion-principal" aria-label="Abrir menú de navegación" />
        </div>
        <Navbar.Collapse id="navegacion-principal">
          <NavBootstrap className="me-auto" aria-label="Navegación principal">
            <NavBootstrap.Link as={NavLink} to="/" end eventKey="inicio">
              Inicio
            </NavBootstrap.Link>
            <NavBootstrap.Link as={NavLink} to="/productos" eventKey="productos">
              Menú
            </NavBootstrap.Link>
            {esAdmin && (
              <NavBootstrap.Link as={NavLink} to="/alta" eventKey="alta">
                Gestión
              </NavBootstrap.Link>
            )}
          </NavBootstrap>
          <NavBootstrap>
            {usuario ? (
              <NavDropdown
                align="end"
                id="menu-usuario"
                title={
                  <span>
                    <FaUserCircle className="me-2" aria-hidden="true" />
                    {usuario.nombre || 'Mi cuenta'}
                  </span>
                }
              >
                <NavDropdown.Item as={Link} to="/perfil" eventKey="perfil">
                  Mi perfil
                </NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item as="button" onClick={cerrarSesion}>
                  <FaSignOutAlt className="me-2" aria-hidden="true" />
                  Cerrar sesión
                </NavDropdown.Item>
              </NavDropdown>
            ) : (
              <>
                <NavBootstrap.Link as={NavLink} to="/login" eventKey="login">
                  Ingresar
                </NavBootstrap.Link>
                <NavBootstrap.Link as={NavLink} to="/registro" eventKey="registro">
                  Crear cuenta
                </NavBootstrap.Link>
              </>
            )}
          </NavBootstrap>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  )
}

export default Nav
