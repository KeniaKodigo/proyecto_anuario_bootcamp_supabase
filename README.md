# 🎓 Proyecto React + Supabase: El Anuario del Bootcamp

> **Proyecto de clase.** Lo construimos juntos en 2 clases.

Vas a crear el anuario de tu generación: un muro donde todos dejan mensajes, y (en la Clase 2) una página de perfil por estudiante con inicio de sesión.

A diferencia de JSONPlaceholder, **aquí todo se guarda de verdad** en una base de datos (Supabase). Si recargas la página, los mensajes siguen ahí.

Este repositorio es una **base de apoyo**: ya tiene las rutas, el menú, el diseño y los formularios. **Tú te encargas de conectar Supabase.**

---

## 🚀 Cómo arrancar

```bash
# 1. Haz fork de este repo en GitHub y clónalo
git clone https://github.com/TU-USUARIO/anuario-bootcamp.git
cd anuario-bootcamp

# 2. Instala las dependencias (React, React Router, React Hook Form, Supabase)
npm install

# 3. Crea tu archivo de variables de entorno
#    (copia .env.example y renómbralo a .env.local, luego pega tus valores)
cp .env.example .env.local

# 4. Levanta el servidor
npm run dev
```

Abre `http://localhost:5173`.

> ⚠️ Cada vez que cambies el `.env.local` tienes que **reiniciar** el servidor (`Ctrl + C` y `npm run dev`).

---

## 🔑 Variables de entorno

Las sacas del botón **Connect** de tu proyecto en Supabase:

```
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=sb_publishable_xxxxxxxx
```

- En Vite, las variables **deben empezar con `VITE_`** o React no las ve.
- La **publishable key** es pública: puede ir en el frontend porque las reglas (RLS) protegen los datos.
- La **secret key** (`sb_secret_...`) **NUNCA** va en este proyecto.
- El `.env.local` está en el `.gitignore`: no se sube a GitHub.

---

## 📁 Estructura del proyecto

```
anuario-bootcamp/
├── .env.example              ✅ Plantilla de variables (cópiala a .env.local)
├── supabase/
│   └── clase1.sql            ✅ Script para crear la tabla "mensajes" en Supabase
└── src/
    ├── main.jsx              ✅ Monta la app con BrowserRouter
    ├── App.jsx               ✅ Define las rutas
    ├── index.css             ✅ Todos los estilos
    ├── lib/
    │   └── supabaseClient.js 🛠️ Clase 1: crear el cliente de Supabase
    ├── services/
    │   ├── mensajes.js       🛠️ Clase 1: leer y publicar mensajes
    │   ├── auth.js           🔒 Clase 2: registro, login y logout
    │   └── perfiles.js       🔒 Clase 2: leer y editar perfiles
    ├── hooks/
    │   └── useSesion.js      🔒 Clase 2: saber si hay sesión iniciada
    ├── components/
    │   ├── Layout.jsx        ✅ Menú + contenido + pie de página
    │   ├── Navbar.jsx        ✅ Menú (en la Clase 2 cambia según la sesión)
    │   ├── Mensaje.jsx       ✅ Avisos de éxito / error / info
    │   ├── Cargando.jsx      ✅ Spinner de carga
    │   ├── TarjetaMensaje.jsx ✅ Dibuja un mensaje del muro
    │   └── RutaProtegida.jsx 🔒 Clase 2: bloquear páginas sin sesión
    └── pages/
        ├── Inicio.jsx        ✅ Portada
        ├── Muro.jsx          🛠️ Clase 1: listar y publicar mensajes
        ├── Estudiantes.jsx   🔒 Clase 2: tarjetas de todos los estudiantes
        ├── DetalleEstudiante.jsx 🔒 Clase 2: perfil de uno (useParams)
        ├── Login.jsx         🔒 Clase 2: iniciar sesión
        ├── Registro.jsx      🔒 Clase 2: crear cuenta
        ├── MiPerfil.jsx      🔒 Clase 2: editar mi perfil
        └── NoEncontrado.jsx  ✅ Página 404
```

✅ Listo · 🛠️ Lo haces en la Clase 1 · 🔒 Lo haces en la Clase 2

Busca los comentarios **`TODO`** dentro de cada archivo: te dicen qué falta y qué métodos usar.

Las páginas traen **tarjetas de ejemplo** con un borde punteado. Úsalas como molde en tu `.map()` y bórralas cuando tengas los datos reales.

---

## 🗺️ Rutas

| Ruta | Página | Clase | Qué muestra |
|---|---|---|---|
| `/` | Inicio | 1 | Portada y accesos |
| `/muro` | Muro | 1 | Formulario + todos los mensajes |
| `/estudiantes` | Estudiantes | 2 | Tarjetas con cada estudiante |
| `/estudiantes/:id` | DetalleEstudiante | 2 | Perfil de un estudiante |
| `/login` | Login | 2 | Iniciar sesión |
| `/registro` | Registro | 2 | Crear cuenta |
| `/mi-perfil` | MiPerfil | 2 | Editar mi perfil (protegida) |
| `*` | NoEncontrado | – | 404 |

---

## 🗄️ Base de datos

### Clase 1 · tabla `mensajes`

| Columna | Tipo | Nota |
|---|---|---|
| `id` | bigint | Se genera solo |
| `autor` | text | Obligatorio, máximo 50 caracteres |
| `contenido` | text | Obligatorio, máximo 280 caracteres |
| `created_at` | timestamptz | Se llena sola con la fecha |

Para crearla: **SQL Editor → New query →** pega `supabase/clase1.sql` **→ Run**.

Reglas (RLS): cualquiera puede **leer** y **publicar**. Nadie puede editar ni borrar (todavía).

### Clase 2 · tabla `perfiles` (la creamos en la próxima clase)

Un perfil por usuario: `id` (el mismo del usuario de Auth), `nombre`, `frase`, `lo_que_mas_costo`, `avatar_url`.

---

## 🧩 Supabase en 4 líneas

```js
const { data, error } = await supabase.from('mensajes').select('*')          // GET
const { data, error } = await supabase.from('mensajes').insert(nuevo)        // POST
const { data, error } = await supabase.from('mensajes').update(cambios).eq('id', 1) // PUT
const { data, error } = await supabase.from('mensajes').delete().eq('id', 1) // DELETE
```

Siempre revisa `error` antes de usar `data`.

---

## ✅ Checklist Clase 1

- [ ] Creé mi proyecto en Supabase y ejecuté `supabase/clase1.sql`.
- [ ] Mi `.env.local` tiene la URL y la publishable key, y reinicié el servidor.
- [ ] `supabaseClient.js` exporta el cliente.
- [ ] El muro muestra los mensajes de la base de datos (ya no la tarjeta de ejemplo).
- [ ] Puedo publicar un mensaje y **sigue ahí al recargar**.
- [ ] El formulario no deja enviar campos vacíos.
- [ ] Aparecen los avisos de éxito, error y "no hay mensajes".
- [ ] No hay errores en la consola (F12).

---

## 🆘 Errores comunes

| Ves esto | Qué pasa | Solución |
|---|---|---|
| `supabaseUrl is required` o `Faltan VITE_SUPABASE_URL...` | React no encuentra las variables | Revisa que el archivo se llame `.env.local`, que empiecen con `VITE_` y reinicia el servidor |
| `Invalid API key` | La llave está mal copiada | Vuelve a copiarla desde **Connect** |
| `permission denied for table mensajes` | Falta el `grant` | Ejecuta de nuevo `supabase/clase1.sql` |
| `new row violates row-level security policy` | Falta la política de insert | Revisa las políticas de la tabla |
| Llega `[]` aunque hay datos | Falta la política de select | Revisa las políticas de la tabla |
| `relation "public.mensajes" does not exist` | La tabla no existe o tiene otro nombre | Revisa el nombre en el Table Editor |

---

## 📦 Entrega

1. Sube tu proyecto a tu fork en GitHub (**sin** `node_modules` ni `.env.local`; el `.gitignore` ya los excluye).
2. (Opcional) Publícalo en Vercel o Netlify. Recuerda agregar las dos variables `VITE_...` en la configuración del sitio.

¡A dejar huella en el anuario! 🎓
