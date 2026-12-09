import { useState, useEffect } from 'react'
import { supabase } from '../lib/supabaseClient'

export function useSesion() {
    const [sesion, setSesion] = useState()

    useEffect(() => {
        // 1. ¿Ya había una sesión guardada en el navegador?
        supabase.auth.getSession().then(({ data }) => {
            setSesion(data.session)
        })

        // 2. Escuchar cuando alguien entra, sale o se renueva el token
        const { data: { subscription } } = supabase.auth.onAuthStateChange((_evento, nuevaSesion) => {
            setSesion(nuevaSesion)
        })

        // 3. Dejar de escuchar cuando el componente desaparece
        return () => subscription.unsubscribe()
    }, [])

    return { sesion, usuario: sesion?.user ?? null }
}