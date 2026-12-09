import { Button, Container } from 'react-bootstrap'
import { FaHamburger } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import styled from 'styled-components'
import { TIENDA } from '../data/tienda'

const IMAGEN_HERO = 'https://images.unsplash.com/photo-1550547660-d9450f859349?w=1600&q=80&auto=format&fit=crop'

const Portada = styled.section`
  display: flex;
  align-items: center;
  min-height: clamp(360px, 60vh, 560px);
  color: #fff;
  background:
    linear-gradient(100deg, rgba(27, 27, 27, 0.92) 0%, rgba(27, 27, 27, 0.65) 55%, rgba(232, 93, 4, 0.35) 100%),
    url(${IMAGEN_HERO}) center / cover no-repeat,
    var(--brasa-carbon);

  h1 {
    font-size: clamp(2.2rem, 5vw, 3.8rem);
    max-width: 14ch;
  }

  p {
    max-width: 46ch;
    font-size: 1.15rem;
    color: rgba(255, 255, 255, 0.85);
  }
`

const Hero = () => (
  <Portada aria-labelledby="titulo-hero">
    <Container className="py-5">
      <span className="badge bg-warning text-dark mb-3">Recién salidas de la parrilla</span>
      <h1 id="titulo-hero">El sabor de las brasas en cada mordida</h1>
      <p className="my-4">{TIENDA.eslogan} Pan de papa, carne seleccionada y salsas caseras.</p>
      <div className="d-flex flex-wrap gap-3">
        <Button as={Link} to="/productos" variant="primary" size="lg">
          <FaHamburger className="me-2" aria-hidden="true" />
          Ver el menú
        </Button>
        <Button href="#destacados" variant="outline-light" size="lg">
          Destacados
        </Button>
      </div>
    </Container>
  </Portada>
)

export default Hero
