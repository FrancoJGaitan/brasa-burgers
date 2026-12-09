import { Container } from 'react-bootstrap'
import ItemListContainer from '../components/ItemListContainer'
import Seo from '../components/Seo'
import { SeccionPagina } from '../styles/componentes'

const Productos = () => (
  <Container>
    <Seo titulo="Menú" descripcion="Conocé el menú completo de Brasa Burgers: hamburguesas, acompañamientos, bebidas, postres y combos." />
    <SeccionPagina>
      <ItemListContainer titulo="Nuestro menú" />
    </SeccionPagina>
  </Container>
)

export default Productos
