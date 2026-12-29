# Discord Webhook

Envia mensajes estilizados a tus canales de Discord usando webhooks. Incluye perfiles guardados en el navegador, editor markdown, multiples archivos adjuntos y personalizacion completa del embed.

## Caracteristicas

- Enviar embeds estilizados a Discord via webhook
- Editor markdown (EasyMDE) para el contenido del mensaje
- Selector de perfil directo en el formulario de envio
- Sistema de perfiles guardados en localStorage (nombre, avatar, webhook, color, footer)
- Perfil por defecto incluido
- Archivos adjuntos multiples (ZIP, JPG, PNG, GIF, PDF, etc.)
- Interfaz con tabs: Enviar mensaje / Gestionar perfiles
- Color personalizado para el embed
- SVGs importados desde assets (no inline)
- **Exportar/Importar perfiles como JSON** — cada perfil tiene botones `exportar`/`importar`/`editar` en su fila; arriba global hay botones `Exportar todos` y `Importar todos` (fusiona sin borrar).
- **Dropdown de opciones (`⋮`) por perfil** — un menú contextual por fila con las mismas opciones de exportar, importar y editar; solo puede estar abierto un menú a la vez; click en el nombre del perfil también carga el formulario de edición.
- **Orden de envío de archivos** — los archivos adjuntos se envían como dos mensajes consecutivos: primero el embed, después los archivos, para que el mensaje aparezca antes que los archivos en el canal de Discord.
- **Subida de imágenes a Imgur o Catbox** — bajo Avatar y Footer icono hay un selector de imagen que sube a Imgur (requiere `IMGUR_CLIENT_ID` en `.env`) o a Catbox de respaldo; las URLs se guardan en el perfil para reutilizarse.

## Requisitos

- Node.js >= 22.12.0
- pnpm

## Comandos

| Comando         | Accion                                     |
|-----------------|--------------------------------------------|
| `pnpm install`  | Instala las dependencias                   |
| `pnpm dev`      | Inicia el servidor en `localhost:4321`     |
| `pnpm build`    | Compila el proyecto para produccion        |
| `pnpm preview`  | Previsualiza el build antes de desplegar   |

## Como obtener el Webhook de Discord

1. Entra a tu servidor de Discord.
2. Ve al canal donde quieras que lleguen los mensajes.
3. Haz clic en el icono de engranaje (Settings) > Integraciones > Webhooks.
4. Crea uno nuevo y copia la URL.

La URL tiene este formato:

```
https://discord.com/api/webhooks/000000000000000000/abcdefghijklmnopqrstuvwxyz1234567890abcdef
```

## Uso

### Tab: Enviar mensaje

1. Selecciona un perfil del dropdown "Perfil" en la parte superior.
2. Los campos se rellenan automaticamente (webhook, username, avatar, footer, color).
3. Completa el titulo, escribe el contenido con markdown y opcionalmente adjunta archivos.
4. Haz clic en "Enviar a Discord".

### Tab: Perfiles

- **Crear perfiles** con nombre, username, webhook URL, avatar, footer y color.
- **Exportar un perfil** — descarga un archivo JSON con los datos de ese perfil concreto.
- **Importar un perfil** — sube un archivo JSON y fusiona sus datos con los existentes (el perfil `default` se restaura automáticamente; si ya existe un `id`, entra como nuevo con id generado).
- **Editar un perfil** — los cambios se guardan al hacer clic fuera del formulario o presionar `Esc`.
- **Dropdown `⋮` por perfil** — abre un menú contextual con `exportar`, `importar` (solo ese perfil) y `editar`.
- **Perfil por defecto** no se puede eliminar.
- Los cambios se reflejan automaticamente en el dropdown del formulario de envio.
- **Selector de imagen** — bajo `Avatar URL` e `Icono del footer` hay un botón de subir imagen; la primera vez sube a Imgur (si tienes `IMGUR_CLIENT_ID` configurado) o a Catbox; las URLs se guardan en el perfil y se reutilizan en envíos futuros.

## Stack tecnico

- [Astro 7](https://astro.build/) - Framework web
- [Tailwind CSS 4](https://tailwindcss.com/) - Estilos
- [EasyMDE](https://github.com/sparksuite/simplemde-markdown-editor) - Editor markdown
- [Vercel](https://vercel.com/) - Despliegue (adaptador SSR)

## Licencia

MIT

## Requisitos

- Node.js >= 22.12.0
- pnpm

## Estructura del proyecto

```text
/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/              # SVGs (github, linkedin, x, discord)
│   ├── components/
│   │   ├── discord-form.astro   # Formulario de envio
│   │   └── profiles-tab.astro   # Gestion de perfiles (CRUD)
│   ├── hooks/
│   │   ├── profile-storage.ts   # Almacenamiento compartido (localStorage)
│   │   ├── profiles.ts          # Logica CRUD de perfiles
│   │   ├── send-form.ts         # Logica del formulario de envio
│   │   └── tabs.ts              # Cambio de pestanas
│   ├── layouts/
│   │   └── Layout.astro         # Layout principal
│   ├── lib/
│   │   ├── default.json         # Perfil por defecto
│   │   └── sendToDiscordWebhook.js
│   ├── pages/
│   │   ├── index.astro          # Pagina principal con tabs
│   │   └── api/
│   │       └── send-discord.ts  # API route
│   └── styles/
│       └── global.css
├── astro.config.mjs
├── package.json
└── tsconfig.json
```

## Aliases de ruta

Se usan aliases para simplificar imports:

| Alias | Ruta |
|-------|------|
| `@components/*` | `src/components/*` |
| `@hooks/*` | `src/hooks/*` |
| `@lib/*` | `src/lib/*` |
| `@layouts/*` | `src/layouts/*` |
| `@assets/*` | `src/assets/*` |
| `@styles/*` | `src/styles/*` |

## Instalacion

```sh
pnpm install
```

## Comandos

| Comando         | Accion                                     |
|-----------------|--------------------------------------------|
| `pnpm install`  | Instala las dependencias                   |
| `pnpm dev`      | Inicia el servidor en `localhost:4321`     |
| `pnpm build`    | Compila el proyecto para produccion        |
| `pnpm preview`  | Previsualiza el build antes de desplegar   |

## Como obtener el Webhook de Discord

1. Entra a tu servidor de Discord.
2. Ve al canal donde quieras que lleguen los mensajes.
3. Haz clic en el icono de engranaje (Settings) > Integraciones > Webhooks.
4. Crea uno nuevo y copia la URL.

La URL tiene este formato:

```
https://discord.com/api/webhooks/000000000000000000/abcdefghijklmnopqrstuvwxyz1234567890abcdef
```

## Uso

### Tab: Enviar mensaje

1. Selecciona un perfil del dropdown "Perfil" en la parte superior.
2. Los campos se rellenan automaticamente (webhook, username, avatar, footer, color).
3. Completa el titulo, escribe el contenido con markdown y opcionalmente adjunta archivos.
4. Haz clic en "Enviar a Discord".

### Tab: Perfiles

- Crea perfiles con nombre, username, webhook URL, avatar, footer y color.
- Los perfiles se guardan en el navegador (localStorage).
- Selecciona un perfil como activo haciendo clic en el.
- Editar un perfil: haz clic en "editar" junto al nombre.
- El perfil por defecto no se puede eliminar.
- Los cambios se reflejan automaticamente en el dropdown del formulario de envio.

## Stack tecnico

- [Astro 7](https://astro.build/) - Framework web
- [Tailwind CSS 4](https://tailwindcss.com/) - Estilos
- [EasyMDE](https://github.com/sparksuite/simplemde-markdown-editor) - Editor markdown
- [Vercel](https://vercel.com/) - Despliegue (adaptador SSR)

## Licencia

MIT
