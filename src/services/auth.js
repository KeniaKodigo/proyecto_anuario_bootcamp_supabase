import { supabase } from '../lib/supabaseClient'

export async function registrarse({ nombre, email, password }) {
    const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { data: { nombre } }, // se guarda en user_metadata
    })
    if (error) throw error
    return data // { user, session }
}

export async function iniciarSesion({ email, password }) {
    const { data, error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
    return data
}

export async function cerrarSesion() {
    const { error } = await supabase.auth.signOut()
    if (error) throw error
}

// Nueva: guardar nombre, frase, etc. en user_metadata
export async function actualizarMisDatos(datos) {
    const { data, error } = await supabase.auth.updateUser({ data: datos })
    if (error) throw error
    return data.user
}

// Nueva: los errores de Supabase vienen en inglés
export function traducirError(error) {
    const mensajes = {
        'Invalid login credentials': 'Correo o contraseña incorrectos',
        'User already registered': 'Ya existe una cuenta con ese correo',
        'Email not confirmed': 'Todavía no confirmas tu correo',
    }
    return mensajes[error.message] ?? error.message
}