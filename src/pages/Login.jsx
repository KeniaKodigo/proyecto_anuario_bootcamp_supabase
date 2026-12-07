import { useForm } from 'react-hook-form'
import { Link } from 'react-router-dom'

export default function Login() {
    const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm()

    async function onSubmit(datos) {
        console.log('Login:', datos.email)
    }

    return (
        <>
            <div className="encabezado">
                <h1>Iniciar sesión</h1>
                <p>¿No tienes cuenta? <Link to="/registro">Regístrate</Link></p>
            </div>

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
