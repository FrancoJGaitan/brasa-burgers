import { Card } from 'react-bootstrap'
import styled from 'styled-components'

export const SeccionPagina = styled.section`
  padding-block: ${({ $compacta }) => ($compacta ? '1.5rem' : '3rem')};
`

export const TituloSeccion = styled.h2`
  font-size: clamp(1.6rem, 2.5vw, 2.2rem);
  margin-bottom: 1.5rem;
  text-align: ${({ $centrado }) => ($centrado ? 'center' : 'left')};

  &::after {
    content: '';
    display: block;
    width: 3.5rem;
    height: 4px;
    margin-top: 0.5rem;
    margin-inline: ${({ $centrado }) => ($centrado ? 'auto' : '0')};
    border-radius: 2px;
    background: var(--brasa-naranja);
  }
`

export const TarjetaElevada = styled(Card)`
  border: none;
  border-radius: 1rem;
  overflow: hidden;
  box-shadow: 0 4px 18px rgba(27, 27, 27, 0.08);
  transition: transform 0.2s ease, box-shadow 0.2s ease;

  &:hover {
    transform: ${({ $sinHover }) => ($sinHover ? 'none' : 'translateY(-4px)')};
    box-shadow: 0 10px 28px rgba(27, 27, 27, 0.14);
  }
`

export const MarcoImagen = styled.div`
  aspect-ratio: ${({ $proporcion }) => $proporcion ?? '4 / 3'};
  overflow: hidden;
  background: var(--brasa-tostado);
  border-radius: ${({ $redondeado }) => ($redondeado ? '1rem' : '0')};

  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }
`

export const Precio = styled.span`
  color: var(--brasa-naranja-oscuro);
  font-weight: 800;
  font-size: ${({ $grande }) => ($grande ? '2rem' : '1.2rem')};
`

export const EtiquetaCategoria = styled.span`
  display: inline-block;
  padding: 0.2rem 0.65rem;
  border-radius: 999px;
  background: var(--brasa-tostado);
  color: var(--brasa-texto-suave);
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
`

export const TextoSuave = styled.p`
  color: var(--brasa-texto-suave);
  margin-bottom: ${({ $sinMargen }) => ($sinMargen ? '0' : '1rem')};
`
