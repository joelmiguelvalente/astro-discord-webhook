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
 * @param {File} [options.file] - Archivo adjunto opcional
 */
export async function sendToDiscordWebhook(options) {
	const { webhook, title, description, color, username, avatar_url, footer, file } = options;

	const form = new FormData();

	const embed = {
		title: title || "",
		description: description || "",
		color: parseInt((color || "#5865F2").replace("#", ""), 16),
		footer: {
			text: footer?.text || "",
			icon_url: footer?.icon_url || ""
		},
		timestamp: new Date().toISOString()
	};

	form.append("payload_json", JSON.stringify({
		username: username || undefined,
		avatar_url: avatar_url || undefined,
		embeds: [embed]
	}));

	if (file) {
		form.append("file", file, file.name);
	}

	const response = await fetch(webhook, {
		method: "POST",
		body: form
	});

	if (!response.ok) {
		const error = await response.text();
		throw new Error(`Error al enviar el webhook: ${response.status} - ${error}`);
	}

	return true;
}
