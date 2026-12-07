// 🛠️ Hook para saber si hay alguien con sesión iniciada

export function useSesion() {
    return { sesion: null, usuario: null, cargando: false }
}
