import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'

export default function Registro() {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()

    async function onSubmit(datos) {
        console.log('Registro:', datos.nombre, datos.email)
    }

    return (
        <>
            <div className="encabezado">
                <h1>Crear cuenta</h1>
                <p>¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
            </div>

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
