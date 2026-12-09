import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import ErrorBoundary from './ErrorBoundary'
import Footer from './Footer'
import Header from './Header'
import Nav from './Nav'

const Layout = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])

  return (
    <>
      <a href="#contenido-principal" className="visually-hidden-focusable position-absolute top-0 start-0 m-2 btn btn-light">
        Saltar al contenido
      </a>
      <Header />
      <Nav />
      <main id="contenido-principal" className="flex-grow-1" tabIndex={-1}>
        <ErrorBoundary key={pathname}>
          <Outlet />
        </ErrorBoundary>
      </main>
      <Footer />
    </>
  )
}

export default Layout
