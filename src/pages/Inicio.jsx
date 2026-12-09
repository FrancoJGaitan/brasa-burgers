import { Alert, Button, Col, Container, Row } from 'react-bootstrap'
import { FaFire, FaLeaf, FaMotorcycle } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import Cargando from '../components/Cargando'
import Hero from '../components/Hero'
import ItemList from '../components/ItemList'
import MensajeError from '../components/MensajeError'
import Seo from '../components/Seo'
import { useProductosDestacados } from '../hooks/useProductosDestacados'
import { SeccionPagina, TextoSuave, TituloSeccion } from '../styles/componentes'

const BENEFICIOS = [
  { id: 'parrilla', Icono: FaFire, titulo: 'A la parrilla', texto: 'Cocinamos cada medallón sobre brasas al momento.' },
  { id: 'frescos', Icono: FaLeaf, titulo: 'Ingredientes frescos', texto: 'Verduras del día, pan de papa y salsas caseras.' },
  { id: 'delivery', Icono: FaMotorcycle, titulo: 'Delivery rápido', texto: 'Tu pedido llega caliente en menos de 40 minutos.' },
]

const Destacados = () => {
  const { datos: destacados, cargando, error, reintentar } = useProductosDestacados()

  if (cargando) {
    return <Cargando mensaje="Cargando destacados..." />
  }
  if (error) {
    return <MensajeError mensaje={error} onReintentar={reintentar} />
  }
  if (!destacados?.length) {
    return (
      <Alert variant="light" className="border" role="status">
        Todavía no hay productos destacados.
      </Alert>
    )
  }
  return <ItemList productos={destacados} />
}

const Inicio = () => (
  <>
    <Seo descripcion="Brasa Burgers: hamburguesas a la parrilla, papas, bebidas, postres y combos para pedir online." />
    <Hero />
    <Container>
      <SeccionPagina aria-label="Por qué elegirnos" $compacta>
        <Row xs={1} md={3} className="g-4 text-center">
          {BENEFICIOS.map(({ id, Icono, titulo, texto }) => (
            <Col key={id}>
              <Icono size={36} className="text-primary mb-2" aria-hidden="true" />
              <h2 className="h5">{titulo}</h2>
              <TextoSuave $sinMargen>{texto}</TextoSuave>
            </Col>
          ))}
        </Row>
      </SeccionPagina>
      <SeccionPagina id="destacados" aria-labelledby="titulo-destacados">
        <TituloSeccion id="titulo-destacados">Los favoritos de la casa</TituloSeccion>
        <Destacados />
        <div className="text-center mt-5">
          <Button as={Link} to="/productos" variant="outline-primary" size="lg">
            Ver todo el menú
          </Button>
        </div>
      </SeccionPagina>
    </Container>
  </>
)

export default Inicio
