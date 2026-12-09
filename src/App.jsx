import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router-dom'
import { ToastContainer } from 'react-toastify'
import Cargando from './components/Cargando'
import Layout from './components/Layout'
import ProtectedRoute from './components/ProtectedRoute'
import Carrito from './pages/Carrito'
import DetalleProducto from './pages/DetalleProducto'
import Inicio from './pages/Inicio'
import Login from './pages/Login'
import NoEncontrada from './pages/NoEncontrada'
import Perfil from './pages/Perfil'
import Productos from './pages/Productos'
import Registro from './pages/Registro'
import { ROLES } from './utils/roles'

const Gestion = lazy(() => import('./pages/Gestion'))

const App = () => (
  <>
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Inicio />} />
        <Route path="productos" element={<Productos />} />
        <Route path="producto/:id" element={<DetalleProducto />} />
        <Route path="carrito" element={<Carrito />} />
        <Route path="login" element={<Login />} />
        <Route path="registro" element={<Registro />} />
        <Route element={<ProtectedRoute />}>
          <Route path="perfil" element={<Perfil />} />
        </Route>
        <Route element={<ProtectedRoute rolRequerido={ROLES.ADMIN} />}>
          <Route
            path="alta"
            element={
              <Suspense fallback={<Cargando mensaje="Cargando panel de gestión..." />}>
                <Gestion />
              </Suspense>
            }
          />
        </Route>
        <Route path="*" element={<NoEncontrada />} />
      </Route>
    </Routes>
    <ToastContainer position="bottom-right" autoClose={3000} newestOnTop theme="colored" />
  </>
)

export default App
