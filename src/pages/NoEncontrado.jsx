import { Link } from 'react-router-dom'

export default function NoEncontrado() {
    return (
        <section className="portada">
            <div className="birrete">🧭</div>
            <h1>Esta página no está en el anuario</h1>
            <p>Revisa la dirección o vuelve al inicio.</p>
            <div className="acciones" style={{ justifyContent: 'center' }}>
                <Link className="boton" to="/">Volver al inicio</Link>
            </div>
        </section>
    )
}
