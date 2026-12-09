import { Button, Form, InputGroup } from 'react-bootstrap'
import { FaSearch, FaTimes } from 'react-icons/fa'

const Buscador = ({ valor, onCambiar }) => (
  <Form role="search" onSubmit={(evento) => evento.preventDefault()} className="mb-4">
    <InputGroup>
      <InputGroup.Text className="bg-white">
        <FaSearch aria-hidden="true" />
      </InputGroup.Text>
      <Form.Control
        type="search"
        placeholder="Buscá hamburguesas, papas, postres..."
        aria-label="Buscar productos en todo el menú"
        value={valor}
        onChange={(evento) => onCambiar(evento.target.value)}
      />
      {valor && (
        <Button variant="outline-secondary" onClick={() => onCambiar('')} aria-label="Limpiar búsqueda">
          <FaTimes aria-hidden="true" />
        </Button>
      )}
    </InputGroup>
  </Form>
)

export default Buscador
