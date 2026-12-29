import type { APIRoute } from "astro";

const MAX_SIZE = 10 * 1024 * 1024;
const IMAGE_EXT = /\.(png|jpe?g|gif|webp|avif|bmp)$/i;

// Se lee en cada request: en dev, Vite/Astro carga el .env en import.meta.env
// y en produccion (Vercel) la variable vive en process.env.
function imgurClientId(): string {
	return (import.meta.env?.IMGUR_CLIENT_ID as string | undefined) || process.env.IMGUR_CLIENT_ID || "";
}
function imgurApiUrl(): string {
	return (import.meta.env?.IMGUR_API_URL as string | undefined) || process.env.IMGUR_API_URL || "https://api.imgur.com/3/upload";
}
function catboxApiUrl(): string {
	return (import.meta.env?.CATBOX_API_URL as string | undefined) || process.env.CATBOX_API_URL || "https://catbox.moe/user/api.php";
}

function json(body: unknown, status = 200) {
	return new Response(JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
}

export const POST: APIRoute = async ({ request }) => {
	try {
		const clientId = imgurClientId();

		const formData = await request.formData().catch(() => null);
		const file = formData?.get("file");
		if (!(file instanceof File) || file.size === 0) {
			return json({ success: false, error: "No se recibio ninguna imagen." }, 400);
		}
		if (!file.type.startsWith("image/") && !IMAGE_EXT.test(file.name)) {
			return json({ success: false, error: "El archivo debe ser una imagen (PNG, JPG, GIF, WebP, AVIF o BMP)." }, 400);
		}
		if (file.size > MAX_SIZE) {
			return json({ success: false, error: "La imagen supera los 10 MB." }, 400);
		}

		if (clientId) {
			const upstream = new FormData();
			upstream.append("image", file, file.name);
			upstream.append("type", "file");
			const response = await fetch(imgurApiUrl(), {
				method: "POST",
				body: upstream,
				headers: { Authorization: `Client-ID ${clientId}` },
				signal: AbortSignal.timeout(30000)
			});
			const data = await response.json().catch(() => null) as { data?: { link?: string } } | null;
			const link = data?.data?.link;
			if (!response.ok || !link) {
				console.error(`Error al subir imagen a Imgur: ${response.status} - ${JSON.stringify(data)}`);
				return json({ success: false, error: "Imgur rechazo la subida." }, 502);
			}
			return json({ success: true, url: link });
		}

		// Sin Client-ID: Catbox (sin cuenta). Ojo: Discord no puede descargar
		// el avatar desde Catbox, asi que el avatar probablemente no se vea
		// en Discord; el icono del footer si puede verse.
		const upstream = new FormData();
		upstream.append("reqtype", "fileupload");
		upstream.append("fileToUpload", file, file.name);
		const response = await fetch(catboxApiUrl(), { method: "POST", body: upstream, signal: AbortSignal.timeout(30000) });
		const text = (await response.text()).trim();
		if (!response.ok || !/^https?:\/\//.test(text)) {
			console.error(`Error al subir imagen a Catbox: ${response.status} - ${text}`);
			return json({ success: false, error: "Catbox rechazo la subida." }, 502);
		}
		return json({ success: true, url: text });
	} catch (error) {
		console.error(error);
		const message = error instanceof Error ? error.message : "Error desconocido";
		return json({ success: false, error: `No se pudo subir la imagen: ${message}` }, 500);
	}
};
