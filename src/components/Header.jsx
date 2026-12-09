import { Container } from 'react-bootstrap'
import { FaClock, FaMapMarkerAlt, FaPhoneAlt } from 'react-icons/fa'
import styled from 'styled-components'
import { TIENDA } from '../data/tienda'

const FranjaSuperior = styled.header`
  background: var(--brasa-naranja);
  color: #fff;
  font-size: 0.85rem;
  padding-block: 0.4rem;
`

const Header = () => (
  <FranjaSuperior>
    <Container className="d-flex flex-wrap justify-content-center justify-content-md-between gap-2">
      <span>
        <FaClock className="me-2" aria-hidden="true" />
        {TIENDA.horario}
      </span>
      <span className="d-none d-md-inline">
        <FaMapMarkerAlt className="me-2" aria-hidden="true" />
        {TIENDA.direccion}
      </span>
      <a className="text-white text-decoration-none" href={`tel:${TIENDA.telefono.replace(/[^\d+]/g, '')}`}>
        <FaPhoneAlt className="me-2" aria-hidden="true" />
        {TIENDA.telefono}
      </a>
    </Container>
  </FranjaSuperior>
)

export default Header
