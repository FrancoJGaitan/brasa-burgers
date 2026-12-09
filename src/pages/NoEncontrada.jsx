import { Button, Container } from 'react-bootstrap'
import { FaHamburger } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import Seo from '../components/Seo'
import { SeccionPagina, TextoSuave } from '../styles/componentes'

const NoEncontrada = () => (
  <Container className="text-center">
    <Seo titulo="Página no encontrada" descripcion="La página que buscás no existe." />
    <SeccionPagina>
      <FaHamburger size={72} className="text-primary mb-3" aria-hidden="true" />
      <h1 className="display-5">Error 404</h1>
      <TextoSuave className="fs-5">Esta página se quemó en la parrilla: no existe o fue movida.</TextoSuave>
      <div className="d-flex justify-content-center gap-3 flex-wrap">
        <Button as={Link} to="/" variant="primary">
          Volver al inicio
        </Button>
        <Button as={Link} to="/productos" variant="outline-primary">
          Ver el menú
        </Button>
      </div>
    </SeccionPagina>
  </Container>
)

export default NoEncontrada
