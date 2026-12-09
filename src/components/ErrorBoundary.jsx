import { Component } from 'react'
import { Alert, Button, Container } from 'react-bootstrap'

class ErrorBoundary extends Component {
  state = { huboError: false }

  static getDerivedStateFromError() {
    return { huboError: true }
  }

  render() {
    if (!this.state.huboError) {
      return this.props.children
    }

    return (
      <Container className="py-5">
        <Alert variant="danger" role="alert">
          <Alert.Heading as="h1" className="h4">
            Algo salió mal
          </Alert.Heading>
          <p>Ocurrió un error inesperado al mostrar esta página.</p>
          <div className="d-flex flex-wrap gap-2">
            <Button variant="danger" onClick={() => window.location.reload()}>
              Recargar la página
            </Button>
            <Button variant="outline-danger" href="/">
              Volver al inicio
            </Button>
          </div>
        </Alert>
      </Container>
    )
  }
}

export default ErrorBoundary
