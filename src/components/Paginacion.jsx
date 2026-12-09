import { Button } from 'react-bootstrap'
import { FaChevronLeft, FaChevronRight } from 'react-icons/fa'

const Paginacion = ({ pagina, totalPaginas, hayAnterior, haySiguiente, onAnterior, onSiguiente, deshabilitada }) => (
  <nav aria-label="Paginación del menú" className="d-flex align-items-center justify-content-center gap-3 mt-5">
    <Button variant="outline-primary" onClick={onAnterior} disabled={!hayAnterior || deshabilitada}>
      <FaChevronLeft className="me-1" aria-hidden="true" />
      Anterior
    </Button>
    <span className="fw-semibold" aria-live="polite">
      Página {pagina} de {totalPaginas}
    </span>
    <Button variant="outline-primary" onClick={onSiguiente} disabled={!haySiguiente || deshabilitada}>
      Siguiente
      <FaChevronRight className="ms-1" aria-hidden="true" />
    </Button>
  </nav>
)

export default Paginacion
