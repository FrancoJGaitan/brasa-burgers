import { Card, Col, Container, Row } from 'react-bootstrap'
import { SeccionPagina } from '../styles/componentes'

const TarjetaFormulario = ({ titulo, children }) => (
  <Container>
    <SeccionPagina>
      <Row className="justify-content-center">
        <Col sm={10} md={7} lg={5}>
          <Card className="border-0 shadow-sm">
            <Card.Body className="p-4 p-md-5">
              <h1 className="h3 mb-4 text-center">{titulo}</h1>
              {children}
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </SeccionPagina>
  </Container>
)

export default TarjetaFormulario
