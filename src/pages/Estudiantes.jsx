import { Link } from 'react-router-dom'

export default function Estudiantes() {
    return (
        <>
            <div className="encabezado">
                <h1>Estudiantes</h1>
                <p>La generación completa del bootcamp.</p>
            </div>

            <section className="grid">
                {/* 🗑️ Tarjeta de ejemplo: úsala como molde dentro de tu .map() */}
                <article className="tarjeta tarjeta-estudiante ejemplo">
                    <div className="ejemplo-aviso">Ejemplo</div>
                    <div className="avatar">A</div>
                    <h3>Ana Martínez</h3>
                    <p className="frase">“Ya no le tengo miedo a useEffect.”</p>
                    <Link className="boton secundario" to="/estudiantes/ejemplo">Ver perfil</Link>
                </article>
            </section>
        </>
    )
}
