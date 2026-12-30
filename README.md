# Discord Webhook

Envía mensajes estilizados a tus canales de Discord usando **webhooks**, sin crear un bot ni pedir permisos especiales. Incluye perfiles guardados en `localStorage`, editor markdown, vista previa en tiempo real, archivos adjuntos múltiples y personalización completa del embed.

## Características

- **Sin bot**: usa directamente la URL del webhook que te da Discord.
- **Privacidad**: los perfiles y sus webhooks se guardan en `localStorage` del navegador, nunca en una base de datos externa.
- **Perfiles**: crear, editar, eliminar, duplicar, buscar, filtrar por categoría, activar, y exportar/importar en JSON (uno suelto o todos). El perfil `default` no se elimina.
- **Menú `⋮` por perfil**: exportar, importar, editar y duplicar; un solo menú abierto a la vez, se cierra al elegir, click fuera o `Esc`. Hacer clic en el nombre del perfil carga el formulario de edición directamente.
- **Validación de webhook** al guardar un perfil y **aviso de privacidad** antes de exportar JSON (la URL del webhook es una credencial).
- **Editor markdown** (EasyMDE) con **vista previa en tiempo real** del embed y contadores de caracteres (256 título / 4096 contenido).
- **Archivos adjuntos múltiples** con drag & drop, de cualquier formato. Se envían en dos mensajes consecutivos (primero el embed, luego los archivos) porque Discord no permite invertir ese orden dentro de un mismo mensaje.
- **Subida de imágenes** para avatar e ícono del footer directamente desde el formulario (Imgur si hay `IMGUR_CLIENT_ID`, o Catbox de respaldo).
- **Interfaz responsive** con tema claro/oscuro y pestañas *Enviar mensaje* / *Perfiles*.

## Requisitos

- Node.js >= 22.12.0
- pnpm

## Instalación

```sh
pnpm install
cp .env.example .env   # opcional, para habilitar subida a Imgur
```

Configura `IMGUR_CLIENT_ID` en `.env` si querés que el **avatar se muestre en Discord**: Discord no logra descargar imágenes desde Catbox (y cae al avatar por defecto), pero sí desde Imgur. Podés crear el Client-ID en [imgur.com/app](https://imgur.com/app) (App Type: *Anonymous*). Sin la variable, el selector sigue subiendo a Catbox y el ícono del footer se ve igual. En Vercel, agregá `IMGUR_CLIENT_ID` en *Settings → Environment Variables*.

> **No hay base de datos ni cuenta obligatoria.** Los datos viven en el navegador de quien usa la app.

## Comandos

| Comando        | Acción                                   |
|----------------|------------------------------------------|
| `pnpm install` | Instala las dependencias                 |
| `pnpm dev`     | Inicia el servidor en `localhost:4321`   |
| `pnpm build`   | Compila el proyecto para producción      |
| `pnpm preview` | Previsualiza el build antes de desplegar |

## Cómo obtener el Webhook de Discord

1. Entrá a tu servidor de Discord.
2. Andá al canal donde quieras que lleguen los mensajes.
3. **Configuración del canal** > Integraciones > Webhooks > **Crear webhook**.
4. Copiá la URL completa:

```
https://discord.com/api/webhooks/000000000000000000/abcdefghijklmnopqrstuvwxyz1234567890abcdef
```

Esa URL es una credencial: quien la tenga puede publicar en ese canal haciéndose pasar por el webhook. No la compartas.

## Uso

### Pestaña: Enviar mensaje

1. Elegí un perfil en el dropdown **Perfil**: se rellenan webhook, username, avatar, footer y color.
2. Completá el título y el contenido con markdown; la vista previa de Discord se actualiza en vivo.
3. Opcionalmente arrastrá o seleccioná archivos adjuntos y subí imágenes para avatar/footer.
4. Podés usar **Probar** para verificar el webhook (GET, sin publicar) y el ojo para mostrar/ocultar el token.
5. Hacé clic en **Enviar a Discord**.

### Pestaña: Perfiles

- **+ Nuevo** crea un perfil; hacé clic en un perfil existente para cargarlo en el formulario y editarlo; **Guardar cambios** persiste.
- **Categoría (opcional)** con autocompletado, **Buscar perfil** y filtro por categoría arriba de la lista.
- **Menú `⋮`**: Exportar (JSON), Importar (JSON, solo ese perfil), Editar y Duplicar.
- **Exportar todos / Importar todos**: la importación fusiona sin borrar; si el `id` ya existe, entra como perfil nuevo con id generado, y `default` se restaura automáticamente.
- El perfil **Por defecto** no se puede eliminar.
- **Selector de imagen** bajo Avatar URL e Ícono del footer: sube y rellena la URL, que queda guardada en el perfil.

## Estructura del proyecto

```text
/
├── public/
│   └── favicon.svg
├── src/
│   ├── assets/                # SVGs (github, linkedin, x, discord, astro, background)
│   ├── components/
│   │   ├── discord-form.astro    # Formulario de envío + vista previa
│   │   └── profiles-tab.astro    # Gestión de perfiles
│   ├── hooks/
│   │   ├── image-upload.ts       # Subida de imagen y relleno de URL
│   │   ├── profile-storage.ts    # localStorage, validación e import/export
│   │   ├── profiles.ts           # Lógica de perfiles y menú contextual
│   │   ├── send-form.ts          # Formulario de envío y vista previa
│   │   └── tabs.ts               # Pestañas y tema claro/oscuro
│   ├── layouts/
│   │   └── Layout.astro          # Header, main y footer
│   ├── lib/
│   │   ├── default.json
│   │   └── sendToDiscordWebhook.js
│   ├── pages/
│   │   ├── index.astro
│   │   └── api/
│   │       ├── send-discord.ts   # Envía embed y archivos a Discord
│   │       └── upload-image.ts   # Sube imágenes a Imgur / Catbox
│   └── styles/
│       └── global.css
├── .env.example
├── astro.config.mjs
├── package.json
├── pnpm-workspace.yaml
└── tsconfig.json
```

## Aliases de ruta

| Alias | Ruta |
|-------|------|
| `@components/*` | `src/components/*` |
| `@hooks/*` | `src/hooks/*` |
| `@lib/*` | `src/lib/*` |
| `@layouts/*` | `src/layouts/*` |
| `@assets/*` | `src/assets/*` |
| `@styles/*` | `src/styles/*` |

## Stack técnico

- [Astro 7](https://astro.build/) — Framework web
- [Tailwind CSS 4](https://tailwindcss.com/) — Estilos
- [EasyMDE](https://github.com/sparksuite/simplemde-markdown-editor) — Editor markdown
- [Vercel](https://vercel.com/) — Despliegue (adaptador SSR)

## Licencia

MIT
