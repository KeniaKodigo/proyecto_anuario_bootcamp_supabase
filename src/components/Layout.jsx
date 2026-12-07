
import { Outlet } from 'react-router-dom'
import Navbar from './Navbar.jsx'

export default function Layout() {
    return (
        <div className="app">
            <Navbar />
            <main className="contenido">
                <Outlet />
            </main>
            <footer className="pie">Anuario del Bootcamp · hecho con React + Supabase 🎓</footer>
        </div>
    )
}
