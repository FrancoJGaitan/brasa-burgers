import { Col, Container, Row } from 'react-bootstrap'
import { FaClock, FaEnvelope, FaFire, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa'
import styled from 'styled-components'
import { TIENDA } from '../data/tienda'
import { useEquipo } from '../hooks/useEquipo'
import Cargando from './Cargando'
import TarjetaEquipo from './TarjetaEquipo'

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

const Footer = () => {
  const { datos: equipo, cargando } = useEquipo()

  return (
    <PiePagina>
      <Container>
        <Row className="g-4">
          <Col lg={4}>
            <h2 className="h4 text-white d-flex align-items-center">
              <FaFire className="text-warning me-2" aria-hidden="true" />
              {TIENDA.nombre}
            </h2>
            <p className="text-white-50">{TIENDA.eslogan}</p>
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
          <Col lg={8}>
            <h3 className="h5 text-white mb-3">Nuestro equipo</h3>
            {cargando && !equipo ? (
              <Cargando mensaje="Cargando equipo..." compacto />
            ) : (
              <Row xs={1} md={2} xl={3} className="g-3">
                {equipo?.map((integrante) => (
                  <Col key={integrante.id}>
                    <TarjetaEquipo integrante={integrante} />
                  </Col>
                ))}
              </Row>
            )}
          </Col>
        </Row>
        <hr className="border-secondary my-4" />
        <p className="small text-white-50 text-center mb-0">
          © {ANIO_ACTUAL} {TIENDA.nombre}. Proyecto final de React — Talento Tech.
        </p>
      </Container>
    </PiePagina>
  )
}

export default Footer
