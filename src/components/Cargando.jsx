import { Spinner } from 'react-bootstrap'

const Cargando = ({ mensaje = 'Cargando...', compacto = false }) => (
  <div
    className={`d-flex flex-column align-items-center justify-content-center gap-2 ${compacto ? 'py-3' : 'py-5'}`}
    role="status"
    aria-live="polite"
  >
    <Spinner animation="border" variant="primary" size={compacto ? 'sm' : undefined} aria-hidden="true" />
    <span className="text-secondary small">{mensaje}</span>
  </div>
)

export default Cargando
