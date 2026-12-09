import { Button, Modal, Spinner } from 'react-bootstrap'

const ModalConfirmacion = ({ mostrar, titulo, mensaje, textoConfirmar = 'Confirmar', procesando, onConfirmar, onCancelar }) => (
  <Modal show={mostrar} onHide={procesando ? undefined : onCancelar} centered aria-labelledby="titulo-modal-confirmacion">
    <Modal.Header closeButton={!procesando}>
      <Modal.Title id="titulo-modal-confirmacion" className="h5">
        {titulo}
      </Modal.Title>
    </Modal.Header>
    <Modal.Body>{mensaje}</Modal.Body>
    <Modal.Footer>
      <Button variant="outline-secondary" onClick={onCancelar} disabled={procesando}>
        Cancelar
      </Button>
      <Button variant="danger" onClick={onConfirmar} disabled={procesando}>
        {procesando && <Spinner animation="border" size="sm" className="me-2" aria-hidden="true" />}
        {textoConfirmar}
      </Button>
    </Modal.Footer>
  </Modal>
)

export default ModalConfirmacion
