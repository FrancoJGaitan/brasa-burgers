import { Badge } from 'react-bootstrap'
import { FaShoppingCart } from 'react-icons/fa'
import { Link } from 'react-router-dom'
import styled from 'styled-components'
import { useCart } from '../hooks/useCart'

const EnlaceCarrito = styled(Link)`
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 2.75rem;
  height: 2.75rem;
  border-radius: 50%;
  color: #fff;
  transition: background-color 0.2s ease;

  &:hover {
    color: #fff;
    background-color: rgba(255, 255, 255, 0.12);
  }

  .contador {
    position: absolute;
    top: 0;
    right: 0;
    font-size: 0.7rem;
  }
`

const CartWidget = () => {
  const { cantidadTotal } = useCart()
  const descripcion = `Ver carrito: ${cantidadTotal} ${cantidadTotal === 1 ? 'producto' : 'productos'}`

  return (
    <EnlaceCarrito to="/carrito" aria-label={descripcion} title={descripcion}>
      <FaShoppingCart size={22} aria-hidden="true" />
      {cantidadTotal > 0 && (
        <Badge pill bg="warning" text="dark" className="contador" aria-hidden="true">
          {cantidadTotal}
        </Badge>
      )}
    </EnlaceCarrito>
  )
}

export default CartWidget
