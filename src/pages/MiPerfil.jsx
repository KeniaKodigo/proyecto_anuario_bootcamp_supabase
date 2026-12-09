import { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { useSesion } from '../hooks/useSesion.js'
import { actualizarMisDatos, cerrarSesion, traducirError } from '../services/auth.js'
import Mensaje from '../components/Mensaje.jsx'

export default function MiPerfil() {
    const { usuario } = useSesion()
    const navigate = useNavigate()
    const [aviso, setAviso] = useState(null)

    const { register, handleSubmit, reset, formState: { isSubmitting } } = useForm({
        defaultValues: { nombre: '', frase: '', lo_que_mas_costo: '' },
    })

    // Cuando llega el usuario, llenamos el formulario con sus datos guardados
    useEffect(() => {
        if (!usuario) return
        const datos = usuario.user_metadata ?? {}
        reset({
            nombre: datos.nombre ?? '',
            frase: datos.frase ?? '',
            lo_que_mas_costo: datos.lo_que_mas_costo ?? '',
        })
    }, [usuario?.id])

    async function onSubmit(datos) {
        try {
            await actualizarMisDatos(datos)
            setAviso({ tipo: 'exito', texto: '¡Perfil guardado!' })
        } catch (err) {
            setAviso({ tipo: 'error', texto: traducirError(err) })
        }
    }

    async function salir() {
        await cerrarSesion()
        navigate('/')
    }

    if (!usuario) return null

    const inicial = (usuario.user_metadata?.nombre ?? usuario.email).charAt(0).toUpperCase()
    const desde = new Date(usuario.created_at).toLocaleDateString('es', { day: 'numeric', month: 'long', year: 'numeric' })

    return (
        <>
            <div className="encabezado">
                <h1>Mi perfil</h1>
                <p>Así te verán tus compañeros en el anuario.</p>
            </div>

            <section className="tarjeta tarjeta-estudiante" style={{ marginBottom: '1.5rem' }}>
                <div className="avatar grande">{inicial}</div>
                <h2>{usuario.user_metadata?.nombre ?? 'Sin nombre'}</h2>
                <p className="frase">{usuario.email} · en el anuario desde el {desde}</p>
            </section>

            {aviso && <Mensaje tipo={aviso.tipo} texto={aviso.texto} />}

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
                    <button className="boton" type="submit" disabled={isSubmitting}>
                        {isSubmitting ? 'Guardando...' : 'Guardar'}
                    </button>
                    <button className="boton secundario" type="button" onClick={salir}>
                        Cerrar sesión
                    </button>
                </div>
            </form>
        </>
    )
}
