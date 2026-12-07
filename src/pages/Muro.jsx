import { useForm } from 'react-hook-form'
import TarjetaMensaje from '../components/TarjetaMensaje.jsx'


// 🗑️ Borra esto cuando tengas los datos reales
const mensajeDeEjemplo = {
    id: 0,
    autor: 'Estudiante de ejemplo',
    contenido: 'Este mensaje es falso: cuando conectes Supabase, aquí van los de la base de datos.',
    created_at: new Date().toISOString(),
}

export default function Muro() {
    const {
        register,
        handleSubmit,
        reset,
        watch,
        formState: { errors, isSubmitting },
    } = useForm({ defaultValues: { autor: '', contenido: '' } })

    const largo = watch('contenido')?.length ?? 0

    async function onSubmit(datos) {
        console.log('Datos del formulario:', datos)
        reset()
    }

    return (
        <>
            <div className="encabezado">
                <h1>Muro del Anuario</h1>
                <p>Deja un mensaje para tus compañeros. Se guarda en Supabase.</p>
            </div>

            <form className="formulario tarjeta" onSubmit={handleSubmit(onSubmit)}>
                <div className="campo">
                    <label htmlFor="autor">Tu nombre</label>
                    <input
                        id="autor"
                        placeholder="Ej. Ana"
                        {...register('autor', {
                            validate: (v) => v.trim() !== '' || 'Escribe tu nombre',
                            maxLength: { value: 50, message: 'Máximo 50 caracteres' },
                        })}
                    />
                    {errors.autor && <span className="error-campo">{errors.autor.message}</span>}
                </div>

                <div className="campo">
                    <label htmlFor="contenido">Tu mensaje</label>
                    <textarea
                        id="contenido"
                        placeholder="Lo que más me llevo del bootcamp es..."
                        {...register('contenido', {
                            validate: (v) => v.trim() !== '' || 'El mensaje no puede ir vacío',
                            maxLength: { value: 280, message: 'Máximo 280 caracteres' },
                        })}
                    />
                    <div className="contador">{largo} / 280</div>
                    {errors.contenido && <span className="error-campo">{errors.contenido.message}</span>}
                </div>

                <button className="boton" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? 'Publicando...' : 'Publicar mensaje'}
                </button>
            </form>

            <section className="lista">
                <div className="ejemplo">
                    <div className="ejemplo-aviso">Tarjeta de ejemplo · bórrala</div>
                    <TarjetaMensaje mensaje={mensajeDeEjemplo} />
                </div>
            </section>
        </>
    )
}
