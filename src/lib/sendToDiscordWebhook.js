/**
 * Envia un mensaje estilizado a un webhook de Discord
 * @param {Object} options
 * @param {string} options.webhook - URL del webhook de Discord
 * @param {string} [options.title] - Titulo del embed
 * @param {string} [options.description] - Descripcion o mensaje
 * @param {string} [options.color] - Color en formato hex (#RRGGBB)
 * @param {string} [options.username] - Nombre de usuario a mostrar
 * @param {string} [options.avatar_url] - URL del avatar
 * @param {Object} [options.footer] - Pie de pagina del embed
 * @param {File} [options.file] - Archivo adjunto opcional (compatibilidad)
 * @param {File[]} [options.files] - Archivos adjuntos opcionales
 */
/**
 * Discord no puede descargar imagenes desde Catbox (avatar e icono del
 * footer salen con la imagen por defecto / rota). Si la URL es de Catbox
 * y hay IMGUR_CLIENT_ID configurado, se re-sube a Imgur y se usa el link
 * nuevo; en cualquier otro caso (u otro host) la URL va tal cual.
 */
async function rehostCatboxImage(url) {
	if (!url) return url;
	let parsed;
	try { parsed = new URL(url); } catch { return url; }
	if (parsed.hostname !== 'files.catbox.moe') return url;
	const clientId = import.meta.env?.IMGUR_CLIENT_ID || process.env.IMGUR_CLIENT_ID;
	if (!clientId) return url;
	try {
		const imgRes = await fetch(url, {
			signal: AbortSignal.timeout(10000),
			headers: { "user-agent": "Mozilla/5.0" }
		});
		if (!imgRes.ok) return url;
		const mime = (imgRes.headers.get("content-type") || "").split(";")[0].trim();
		if (!mime.startsWith("image/")) return url;
		const buf = Buffer.from(await imgRes.arrayBuffer());
		if (buf.length === 0 || buf.length > 10 * 1024 * 1024) return url;
		const filename = parsed.pathname.split('/').pop() || 'image';
		const fd = new FormData();
		fd.append("image", new File([buf], filename, { type: mime }), filename);
		fd.append("type", "file");
		const upRes = await fetch(import.meta.env?.IMGUR_API_URL || process.env.IMGUR_API_URL || "https://api.imgur.com/3/upload", {
			method: "POST",
			body: fd,
			headers: { Authorization: `Client-ID ${clientId}` },
			signal: AbortSignal.timeout(30000)
		});
		const data = await upRes.json().catch(() => null);
		return data?.data?.link || url;
	} catch {
		return url;
	}
}

export async function sendToDiscordWebhook(options) {
	const { webhook, title, description, color, username, avatar_url, footer, file, files } = options;
	const attachments = (Array.isArray(files) && files.length > 0 ? files : file ? [file] : [])
		.filter(f => f && typeof f.name === 'string' && f.name !== '');

	const [resolvedAvatarUrl, resolvedFooterIcon] = await Promise.all([
		rehostCatboxImage(avatar_url),
		rehostCatboxImage(footer?.icon_url)
	]);

	const embed = {
		title: title || "",
		description: description || "",
		color: parseInt((color || "#5865F2").replace("#", ""), 16),
		footer: {
			text: footer?.text || "",
			icon_url: resolvedFooterIcon || ""
		},
		timestamp: new Date().toISOString()
	};

	const base = {
		username: username || undefined,
		avatar_url: resolvedAvatarUrl || undefined
	};

	async function post(payload, list = []) {
		const form = new FormData();
		form.append("payload_json", JSON.stringify(payload));
		list.forEach((f, i) => form.append(`files[${i}]`, f, f.name));
		const response = await fetch(webhook, { method: "POST", body: form });
		if (!response.ok) {
			const error = await response.text();
			throw new Error(`Error al enviar el webhook: ${response.status} - ${error}`);
		}
	}

	// Discord pinta embeds y adjuntos en orden fijo dentro de un mensaje,
	// sin parametro para invertirlo: se envian como dos mensajes consecutivos.
	if (attachments.length === 0) {
		await post({ ...base, embeds: [embed], attachments: [] });
	} else {
		await post({ ...base, embeds: [embed], attachments: [] });
		try {
			await post(
				{ ...base, attachments: attachments.map((f, i) => ({ id: i, filename: f.name })) },
				attachments
			);
		} catch (e) {
			throw new Error(`El mensaje se envio, pero fallo el envio de archivos: ${e.message}`);
		}
	}

	return true;
}
