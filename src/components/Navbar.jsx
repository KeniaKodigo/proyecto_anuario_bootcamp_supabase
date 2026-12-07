
import { NavLink } from 'react-router-dom'

export default function Navbar() {
    return (
        <header className="navbar">
            <nav className="navbar-interno">
                <NavLink to="/" className="logo">
                    Anuario <span>2026</span>
                </NavLink>

                <div className="navbar-links">
                    <NavLink to="/" end>Inicio</NavLink>
                    <NavLink to="/muro">Muro</NavLink>
                    <NavLink to="/estudiantes">
                        Estudiantes
                    </NavLink>
                    <NavLink to="/mi-perfil">
                        Mi perfil
                    </NavLink>
                    <NavLink to="/login">
                        Iniciar sesión
                    </NavLink>
                </div>
            </nav>
        </header>
    )
}
