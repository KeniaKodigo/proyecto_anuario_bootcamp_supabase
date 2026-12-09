import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { Link, useNavigate } from 'react-router-dom'
import { registrarse, traducirError } from '../services/auth.js'
import Mensaje from '../components/Mensaje.jsx'

export default function Registro() {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()
    const [aviso, setAviso] = useState(null)
    const navigate = useNavigate()

    async function onSubmit(datos) {
        setAviso(null)
        try {
            const { session } = await registrarse({ ...datos, nombre: datos.nombre.trim() })
            if (session) {
                navigate('/mi-perfil') // "Confirm email" apagado: ya tiene sesión
            } else {
                setAviso({ tipo: 'info', texto: 'Revisa tu correo para confirmar la cuenta.' })
            }
        } catch (err) {
            setAviso({ tipo: 'error', texto: traducirError(err) })
        }
    }

    return (
        <>
            <div className="encabezado">
                <h1>Crear cuenta</h1>
                <p>¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
            </div>

            {aviso && <Mensaje tipo={aviso.tipo} texto={aviso.texto} />}

            <form className="formulario angosto tarjeta" onSubmit={handleSubmit(onSubmit)}>
                <div className="campo">
                    <label htmlFor="nombre">Nombre</label>
                    <input
                        id="nombre"
                        {...register('nombre', { validate: (v) => v.trim() !== '' || 'Escribe tu nombre' })}
                    />
                    {errors.nombre && <span className="error-campo">{errors.nombre.message}</span>}
                </div>
                <div className="campo">
                    <label htmlFor="email">Correo</label>
                    <input id="email" type="email" {...register('email', { required: 'Escribe tu correo' })} />
                    {errors.email && <span className="error-campo">{errors.email.message}</span>}
                </div>
                <div className="campo">
                    <label htmlFor="password">Contraseña</label>
                    <input
                        id="password"
                        type="password"
                        {...register('password', { minLength: { value: 6, message: 'Mínimo 6 caracteres' } })}
                    />
                    {errors.password && <span className="error-campo">{errors.password.message}</span>}
                </div>
                <button className="boton" type="submit" disabled={isSubmitting}>Crear cuenta</button>
            </form>
        </>
    )
}