import { Button } from 'react-bootstrap'
import { FaMinus, FaPlus } from 'react-icons/fa'
import styled from 'styled-components'

const Grupo = styled.div`
  display: inline-flex;
  align-items: center;
  border: 1px solid #dee2e6;
  border-radius: 999px;
  background: #fff;
  overflow: hidden;

  output {
    min-width: ${({ $compacto }) => ($compacto ? '2rem' : '3rem')};
    text-align: center;
    font-weight: 700;
  }
`

const SelectorCantidad = ({ cantidad, maximo, onCambiar, nombreProducto, compacto = false }) => (
  <Grupo role="group" aria-label={`Cantidad de ${nombreProducto}`} $compacto={compacto}>
    <Button
      variant="link"
      className="text-dark"
      size={compacto ? 'sm' : undefined}
      onClick={() => onCambiar(cantidad - 1)}
      disabled={cantidad <= 1}
      aria-label="Restar una unidad"
    >
      <FaMinus aria-hidden="true" />
    </Button>
    <output aria-live="polite">{cantidad}</output>
    <Button
      variant="link"
      className="text-dark"
      size={compacto ? 'sm' : undefined}
      onClick={() => onCambiar(cantidad + 1)}
      disabled={cantidad >= maximo}
      aria-label="Sumar una unidad"
    >
      <FaPlus aria-hidden="true" />
    </Button>
  </Grupo>
)

export default SelectorCantidad
