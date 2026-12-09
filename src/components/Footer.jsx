import { Col, Container, Row } from 'react-bootstrap'
import { FaClock, FaEnvelope, FaFire, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import styled from 'styled-components'
import { TIENDA } from '../data/tienda'

const ANIO_ACTUAL = new Date().getFullYear()

const PiePagina = styled.footer`
  background: var(--brasa-carbon);
  color: rgba(255, 255, 255, 0.85);
  padding-block: 3rem 1.5rem;

  a {
    color: inherit;
  }

  li {
    margin-bottom: 0.5rem;
  }
`

const Footer = () => (
  <PiePagina>
    <Container>
      <Row className="g-4">
        <Col md={6} lg={5}>
          <h2 className="h4 text-white d-flex align-items-center">
            <FaFire className="text-warning me-2" aria-hidden="true" />
            {TIENDA.nombre}
          </h2>
          <p className="text-white-50 mb-0">{TIENDA.eslogan}</p>
        </Col>
        <Col sm={6} md={3} lg={3}>
          <h3 className="h6 text-white text-uppercase mb-3">Navegación</h3>
          <ul className="list-unstyled small">
            <li>
              <Link to="/">Inicio</Link>
            </li>
            <li>
              <Link to="/productos">Menú</Link>
            </li>
            <li>
              <Link to="/carrito">Carrito</Link>
            </li>
          </ul>
        </Col>
        <Col sm={6} md={3} lg={4}>
          <h3 className="h6 text-white text-uppercase mb-3">Contacto</h3>
          <ul className="list-unstyled small">
            <li>
              <FaMapMarkerAlt className="me-2 text-warning" aria-hidden="true" />
              {TIENDA.direccion}
            </li>
            <li>
              <FaPhoneAlt className="me-2 text-warning" aria-hidden="true" />
              <a href={`tel:${TIENDA.telefono.replace(/[^\d+]/g, '')}`}>{TIENDA.telefono}</a>
            </li>
            <li>
              <FaEnvelope className="me-2 text-warning" aria-hidden="true" />
              <a href={`mailto:${TIENDA.email}`}>{TIENDA.email}</a>
            </li>
            <li>
              <FaClock className="me-2 text-warning" aria-hidden="true" />
              {TIENDA.horario}
            </li>
          </ul>
        </Col>
      </Row>
      <hr className="border-secondary my-4" />
      <p className="small text-white-50 text-center mb-0">
        © {ANIO_ACTUAL} {TIENDA.nombre}. Proyecto final de React — Talento Tech.
      </p>
    </Container>
  </PiePagina>
)

export default Footer
