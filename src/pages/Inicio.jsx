import { Link } from 'react-router-dom'

export default function Inicio() {
    return (
        <>
            <section className="portada">
                <div className="birrete">🎓</div>
                <h1>Anuario del Bootcamp</h1>
                <p>
                    Un lugar para dejar mensajes, recuerdos y buenos deseos a quienes compartieron
                    este camino. Todo se guarda de verdad en una base de datos.
                </p>
            </section>

            <section className="accesos">
                <div className="tarjeta">
                    <h3>📝 Muro</h3>
                    <p>Lee los mensajes del grupo y deja el tuyo.</p>
                    <Link className="boton" to="/muro">Ir al muro</Link>
                </div>
                <div className="tarjeta">
                    <h3>👩‍💻 Estudiantes</h3>
                    <p>Conoce a cada estudiante y su frase del bootcamp.</p>
                    <Link className="boton secundario" to="/estudiantes">Ver estudiantes</Link>
                </div>
                <div className="tarjeta">
                    <h3>🔐 Mi perfil</h3>
                    <p>Crea tu cuenta y arma tu página del anuario.</p>
                    <Link className="boton secundario" to="/registro">Crear cuenta</Link>
                </div>
            </section>
        </>
    )
}
