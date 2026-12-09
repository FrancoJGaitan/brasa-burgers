import styled from 'styled-components'
import ImagenConRespaldo from './ImagenConRespaldo'

const Tarjeta = styled.article`
  display: flex;
  gap: 0.85rem;
  align-items: flex-start;
  height: 100%;
  padding: 1rem;
  border-radius: 0.85rem;
  background: rgba(255, 255, 255, 0.06);
`

const Avatar = styled.div`
  flex-shrink: 0;
  display: grid;
  place-items: center;
  width: 3rem;
  height: 3rem;
  overflow: hidden;
  border-radius: 50%;
  background: var(--brasa-naranja);
  color: #fff;
  font-weight: 700;

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`

const obtenerIniciales = (nombre = '') =>
  nombre
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((parte) => parte[0].toUpperCase())
    .join('')

const TarjetaEquipo = ({ integrante }) => (
  <Tarjeta aria-label={`${integrante.nombre}, ${integrante.rol}`}>
    <Avatar aria-hidden="true">
      {integrante.avatar ? (
        <ImagenConRespaldo src={integrante.avatar} alt="" />
      ) : (
        obtenerIniciales(integrante.nombre)
      )}
    </Avatar>
    <div>
      <h4 className="h6 mb-0 text-white">{integrante.nombre}</h4>
      <p className="small text-warning mb-1">{integrante.rol}</p>
      {integrante.descripcion && <p className="small text-white-50 mb-0">{integrante.descripcion}</p>}
    </div>
  </Tarjeta>
)

export default TarjetaEquipo
