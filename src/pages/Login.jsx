import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { iniciarSesion, traducirError } from '../services/auth.js'
import Mensaje from '../components/Mensaje.jsx'

export default function Login() {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()
    const [error, setError] = useState(null)
    const navigate = useNavigate()

    // 👈 UN SOLO onSubmit (se borró el que solo hacía console.log)
    async function onSubmit(datos) {
        setError(null)
        try {
            await iniciarSesion(datos)
            navigate('/mi-perfil')
        } catch (err) {
            setError(traducirError(err))
        }
    }

    return (
        <>
            <div className="encabezado">
                <h1>Iniciar sesión</h1>
                <p>¿No tienes cuenta? <Link to="/registro">Regístrate</Link></p>
            </div>

            {error && <Mensaje tipo="error" texto={error} />}

            <form className="formulario angosto tarjeta" onSubmit={handleSubmit(onSubmit)}>
                <div className="campo">
                    <label htmlFor="email">Correo</label>
                    <input id="email" type="email" {...register('email', { required: 'Escribe tu correo' })} />
                    {errors.email && <span className="error-campo">{errors.email.message}</span>}
                </div>
                <div className="campo">
                    <label htmlFor="password">Contraseña</label>
                    <input id="password" type="password" {...register('password', { required: 'Escribe tu contraseña' })} />
                    {errors.password && <span className="error-campo">{errors.password.message}</span>}
                </div>
                <button className="boton" type="submit" disabled={isSubmitting}>Entrar</button>
            </form>
        </>
    )
}
