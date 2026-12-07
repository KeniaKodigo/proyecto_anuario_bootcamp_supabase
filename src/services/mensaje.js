import { supabase } from '../lib/supabaseClient'

export async function obtenerMensajes() {
    const { data, error } = await supabase
        .from('mensajes')
        .select('*')
        .order('created_at', { ascending: false })

    if (error) throw error
    return data
}

export async function crearMensaje(nuevoMensaje) {
    const { data, error } = await supabase
        .from('mensajes')
        .insert(nuevoMensaje)
        .select()
        .single()

    if (error) throw error
    return data
}

// 3. Borrar un mensaje propio
export async function eliminarMensaje(id) {
    // TODO
}
