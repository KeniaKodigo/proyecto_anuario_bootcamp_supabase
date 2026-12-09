import { Navigate } from 'react-router-dom'
import { useSesion } from '../hooks/useSesion.js'

export default function RutaProtegida({ children }) {
    const { sesion } = useSesion()

    if (sesion === undefined) return null
    if (sesion === null) return <Navigate to="/login" replace />
    return children
}