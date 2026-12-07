// ✅ Dibuja un mensaje del muro

export default function TarjetaMensaje({ mensaje }) {
    const fecha = new Date(mensaje.created_at).toLocaleString('es', {
        day: 'numeric',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit',
    })

    return (
        <article className="tarjeta tarjeta-mensaje">
            <p className="texto">“{mensaje.contenido}”</p>
            <div className="meta">
                <span className="autor">— {mensaje.autor}</span>
                <span>{fecha}</span>
            </div>
        </article>
    )
}
