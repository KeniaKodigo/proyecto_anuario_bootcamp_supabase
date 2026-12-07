import { Routes, Route } from 'react-router-dom'
import Layout from './components/Layout.jsx'
import RutaProtegida from './components/RutaProtegida.jsx'
import Inicio from './pages/Inicio.jsx'
import Muro from './pages/Muro.jsx'
import Estudiantes from './pages/Estudiantes.jsx'
import DetalleEstudiante from './pages/DetalleEstudiante.jsx'
import Login from './pages/Login.jsx'
import Registro from './pages/Registro.jsx'
import MiPerfil from './pages/MiPerfil.jsx'
import NoEncontrado from './pages/NoEncontrado.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {/* Clase 1 */}
        <Route path="/" element={<Inicio />} />
        <Route path="/muro" element={<Muro />} />

        {/* Clase 2 */}
        <Route path="/estudiantes" element={<Estudiantes />} />
        <Route path="/estudiantes/:id" element={<DetalleEstudiante />} />
        <Route path="/login" element={<Login />} />
        <Route path="/registro" element={<Registro />} />
        <Route
          path="/mi-perfil"
          element={
            <RutaProtegida>
              <MiPerfil />
            </RutaProtegida>
          }
        />

        <Route path="*" element={<NoEncontrado />} />
      </Route>
    </Routes>
  )
}
