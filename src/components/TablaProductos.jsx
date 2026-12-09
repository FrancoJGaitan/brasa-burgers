import { Badge, Button, Table } from 'react-bootstrap'
import { FaEdit, FaStar, FaTrashAlt } from 'react-icons/fa'
import styled from 'styled-components'
import { obtenerNombreCategoria } from '../data/categorias'
import { formatearPrecio } from '../utils/formatoPrecio'
import ImagenConRespaldo from './ImagenConRespaldo'

const Miniatura = styled(ImagenConRespaldo)`
  width: 3rem;
  height: 3rem;
  object-fit: cover;
  border-radius: 0.5rem;
`

const TablaProductos = ({ productos, idEditando, onEditar, onEliminar }) => (
  <Table responsive hover className="align-middle bg-white mb-0">
    <caption className="visually-hidden">Productos cargados en el menú</caption>
    <thead>
      <tr>
        <th scope="col">Producto</th>
        <th scope="col">Categoría</th>
        <th scope="col" className="text-end">Precio</th>
        <th scope="col" className="text-end">Stock</th>
        <th scope="col" className="text-end">Acciones</th>
      </tr>
    </thead>
    <tbody>
      {productos.map((producto) => (
        <tr key={producto.id} className={producto.id === idEditando ? 'table-warning' : undefined}>
          <td>
            <div className="d-flex align-items-center gap-2">
              <Miniatura src={producto.imagen} alt="" />
              <span className="fw-semibold">{producto.nombre}</span>
              {producto.destacado && <FaStar className="text-warning" title="Destacado" aria-label="Destacado" />}
            </div>
          </td>
          <td>{obtenerNombreCategoria(producto.categoria)}</td>
          <td className="text-end text-nowrap">{formatearPrecio(producto.precio)}</td>
          <td className="text-end">
            {producto.stock > 0 ? producto.stock : <Badge bg="secondary">Sin stock</Badge>}
          </td>
          <td className="text-end text-nowrap">
            <Button
              variant="outline-primary"
              size="sm"
              className="me-2"
              onClick={() => onEditar(producto)}
              aria-label={`Editar ${producto.nombre}`}
            >
              <FaEdit aria-hidden="true" />
            </Button>
            <Button
              variant="outline-danger"
              size="sm"
              onClick={() => onEliminar(producto)}
              aria-label={`Eliminar ${producto.nombre}`}
            >
              <FaTrashAlt aria-hidden="true" />
            </Button>
          </td>
        </tr>
      ))}
    </tbody>
  </Table>
)

export default TablaProductos
