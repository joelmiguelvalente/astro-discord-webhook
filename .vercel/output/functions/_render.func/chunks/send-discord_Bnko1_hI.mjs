import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
//#region src/lib/sendToDiscordWebhook.js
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
async function sendToDiscordWebhook(options) {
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
		timestamp: (/* @__PURE__ */ new Date()).toISOString()
	};
	form.append("payload_json", JSON.stringify({
		username: username || void 0,
		avatar_url: avatar_url || void 0,
		embeds: [embed]
	}));
	if (file) form.append("file", file, file.name);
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
//#endregion
//#region src/pages/api/send-discord.ts
var send_discord_exports = /* @__PURE__ */ __exportAll({ POST: () => POST });
function extractData(body) {
	return {
		webhook: typeof body.webhook === "string" ? body.webhook : "",
		title: typeof body.title === "string" ? body.title : "",
		description: typeof body.description === "string" ? body.description : "",
		color: typeof body.color === "string" ? body.color : "#5865F2",
		username: typeof body.username === "string" ? body.username : "",
		avatar_url: typeof body.avatar_url === "string" ? body.avatar_url : "",
		footer_text: typeof body.footer_text === "string" ? body.footer_text : "",
		footer_icon_url: typeof body.footer_icon_url === "string" ? body.footer_icon_url : ""
	};
}
var POST = async ({ request }) => {
	try {
		const contentType = request.headers.get("content-type") || "";
		let body;
		if (contentType.includes("application/json")) body = await request.json();
		else if (contentType.includes("multipart/form-data") || contentType.includes("application/x-www-form-urlencoded")) {
			const formData = await request.formData();
			body = Object.fromEntries(formData.entries());
		} else return new Response("Content-Type no válido", { status: 400 });
		const { webhook, title, description, color, username, avatar_url, footer_text, footer_icon_url } = extractData(body);
		if (!webhook) return new Response("El webhook es obligatorio", { status: 400 });
		await sendToDiscordWebhook({
			webhook,
			title,
			description,
			color,
			username,
			avatar_url,
			footer: {
				text: footer_text,
				icon_url: footer_icon_url
			}
		});
		return new Response(JSON.stringify({ success: true }), {
			status: 200,
			headers: { "Content-Type": "application/json" }
		});
	} catch (error) {
		console.error(error);
		const message = error instanceof Error ? error.message : "Error desconocido";
		return new Response(JSON.stringify({
			success: false,
			error: message
		}), {
			status: 500,
			headers: { "Content-Type": "application/json" }
		});
	}
};
//#endregion
//#region \0virtual:astro:page:src/pages/api/send-discord@_@ts
var page = () => send_discord_exports;
//#endregion
export { page };
