
import { useParams, Link } from 'react-router-dom'

export default function DetalleEstudiante() {
    const { id } = useParams()

    return (
        <>
            <Link to="/estudiantes">← Volver a estudiantes</Link>

            <section className="tarjeta tarjeta-estudiante ejemplo" style={{ marginTop: '1rem' }}>
                <div className="ejemplo-aviso">Ejemplo · id de la URL: {id}</div>
                <div className="avatar grande">A</div>
                <h1>Ana Martínez</h1>
                <p className="frase">“Ya no le tengo miedo a useEffect.”</p>
                <p><strong>Lo que más me costó:</strong> entender las promesas.</p>
            </section>
        </>
    )
}
