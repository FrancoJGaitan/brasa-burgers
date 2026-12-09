import { Form } from 'react-bootstrap'
import { MarcoImagen } from '../styles/componentes'
import { MODOS_IMAGEN } from '../utils/modosImagen'
import ImagenConRespaldo from './ImagenConRespaldo'

const CampoImagen = ({ modo, onCambiarModo, url, onCambiarUrl, onCambiarArchivo, vistaPrevia, error, puedeSubirArchivos }) => (
  <fieldset className="mb-3">
    <legend className="form-label fs-6">Imagen *</legend>
    <div className="mb-2">
      <Form.Check
        inline
        type="radio"
        id="modo-imagen-url"
        name="modoImagen"
        label="URL directa"
        checked={modo === MODOS_IMAGEN.URL}
        onChange={() => onCambiarModo(MODOS_IMAGEN.URL)}
      />
      <Form.Check
        inline
        type="radio"
        id="modo-imagen-archivo"
        name="modoImagen"
        label="Subir a ImgBB"
        checked={modo === MODOS_IMAGEN.ARCHIVO}
        onChange={() => onCambiarModo(MODOS_IMAGEN.ARCHIVO)}
        disabled={!puedeSubirArchivos}
      />
    </div>
    {!puedeSubirArchivos && (
      <Form.Text className="d-block mb-2">
        Para subir archivos configurá VITE_IMGBB_API_KEY en el archivo .env.
      </Form.Text>
    )}
    {modo === MODOS_IMAGEN.URL ? (
      <Form.Group controlId="producto-imagen-url">
        <Form.Label className="visually-hidden">URL de la imagen</Form.Label>
        <Form.Control
          type="url"
          name="imagen"
          placeholder="https://..."
          value={url}
          onChange={onCambiarUrl}
          isInvalid={Boolean(error)}
        />
        <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>
      </Form.Group>
    ) : (
      <Form.Group controlId="producto-imagen-archivo">
        <Form.Label className="visually-hidden">Archivo de imagen</Form.Label>
        <Form.Control type="file" accept="image/*" onChange={onCambiarArchivo} isInvalid={Boolean(error)} />
        <Form.Control.Feedback type="invalid">{error}</Form.Control.Feedback>
      </Form.Group>
    )}
    {vistaPrevia && (
      <MarcoImagen $redondeado className="mt-3" style={{ maxWidth: '14rem' }}>
        <ImagenConRespaldo src={vistaPrevia} alt="Vista previa de la imagen del producto" />
      </MarcoImagen>
    )}
  </fieldset>
)

export default CampoImagen
