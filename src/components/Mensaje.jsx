// ✅ Muestra un aviso de color según el tipo

export default function Mensaje({ tipo = 'info', texto }) {
    if (!texto) return null
    return (
        <div className={`mensaje ${tipo}`}>
            {texto}
        </div>
    )
}