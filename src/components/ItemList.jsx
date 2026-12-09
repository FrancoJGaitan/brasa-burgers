import { Col, Row } from 'react-bootstrap'
import Item from './Item'

const ItemList = ({ productos }) => (
  <Row xs={1} sm={2} lg={3} className="g-4">
    {productos.map((producto) => (
      <Col key={producto.id}>
        <Item producto={producto} />
      </Col>
    ))}
  </Row>
)

export default ItemList
