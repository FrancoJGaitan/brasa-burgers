import { Alert, Button } from 'react-bootstrap'
import { FaRedo } from 'react-icons/fa'

const MensajeError = ({ mensaje, onReintentar }) => (
  <Alert variant="danger" className="d-flex flex-column flex-sm-row align-items-sm-center justify-content-between gap-3" role="alert">
    <span>{mensaje}</span>
    {onReintentar && (
      <Button variant="outline-danger" size="sm" onClick={onReintentar}>
        <FaRedo className="me-2" aria-hidden="true" />
        Reintentar
      </Button>
    )}
  </Alert>
)

export default MensajeError
