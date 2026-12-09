import { NavLink, useNavigate } from 'react-router-dom'
import { useSesion } from '../hooks/useSesion.js'
import { cerrarSesion } from '../services/auth.js'

export default function Navbar() {
    const { usuario } = useSesion()
    const navigate = useNavigate()

    async function salir() {
        await cerrarSesion()
        navigate('/')
    }

    return (
        <header className="navbar">
            <nav className="navbar-interno">
                <NavLink to="/" className="logo">Anuario <span>2026</span></NavLink>
                <div className="navbar-links">
                    <NavLink to="/" end>Inicio</NavLink>
                    <NavLink to="/muro">Muro</NavLink>

                    {usuario ? (
                        <>
                            <NavLink to="/mi-perfil">Hola, {usuario.user_metadata?.nombre ?? usuario.email}</NavLink>
                            <button type="button" onClick={salir}
                                style={{ background: 'none', border: 'none', color: '#cfd5e3', font: 'inherit', cursor: 'pointer' }}>
                                Salir
                            </button>
                        </>
                    ) : (
                        <>
                            <NavLink to="/login">Iniciar sesión</NavLink>
                            <NavLink to="/registro">Crear cuenta</NavLink>
                        </>
                    )}
                </div>
            </nav>
        </header>
    )
}