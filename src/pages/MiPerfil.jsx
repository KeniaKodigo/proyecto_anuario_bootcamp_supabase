import { useForm } from 'react-hook-form'

export default function MiPerfil() {
    const { register, handleSubmit, formState: { isSubmitting } } = useForm({
        defaultValues: { nombre: '', frase: '', lo_que_mas_costo: '' },
    })

    async function onSubmit(datos) {
        console.log('Perfil:', datos)
    }

    return (
        <>
            <div className="encabezado">
                <h1>Mi perfil</h1>
                <p>Así te verán tus compañeros en el anuario.</p>
            </div>

            <form className="formulario angosto tarjeta" onSubmit={handleSubmit(onSubmit)}>
                <div className="campo">
                    <label htmlFor="nombre">Nombre</label>
                    <input id="nombre" {...register('nombre')} />
                </div>
                <div className="campo">
                    <label htmlFor="frase">Mi frase del bootcamp</label>
                    <input id="frase" placeholder="Ej. Ya no le tengo miedo a useEffect" {...register('frase')} />
                </div>
                <div className="campo">
                    <label htmlFor="lo_que_mas_costo">Lo que más me costó</label>
                    <textarea id="lo_que_mas_costo" {...register('lo_que_mas_costo')} />
                </div>
                <div className="acciones">
                    <button className="boton" type="submit" disabled={isSubmitting}>Guardar</button>
                    <button className="boton secundario" type="button">Cerrar sesión</button>
                </div>
            </form>
        </>
    )
}
