import type { APIRoute } from "astro";
import { sendToDiscordWebhook } from "@lib/sendToDiscordWebhook.js";

function extractData(body: Record<string, unknown>) {
	return {
		webhook: typeof body.webhook === 'string' ? body.webhook : '',
		title: typeof body.title === 'string' ? body.title : '',
		description: typeof body.description === 'string' ? body.description : '',
		color: typeof body.color === 'string' ? body.color : '#5865F2',
		username: typeof body.username === 'string' ? body.username : '',
		avatar_url: typeof body.avatar_url === 'string' ? body.avatar_url : '',
		footer_text: typeof body.footer_text === 'string' ? body.footer_text : '',
		footer_icon_url: typeof body.footer_icon_url === 'string' ? body.footer_icon_url : '',
	};
}

export const POST: APIRoute = async ({ request }) => {
	try {
		const contentType = request.headers.get("content-type") || "";
		let body: Record<string, unknown>;
		let files: File[] = [];

		if (contentType.includes("application/json")) {
			body = await request.json();
		} else if (contentType.includes("multipart/form-data") || contentType.includes("application/x-www-form-urlencoded")) {
			const formData = await request.formData();
			files = formData.getAll("file").filter((v): v is File => typeof v !== "string" && v.size > 0);
			body = Object.fromEntries(formData.entries());
		} else {
			return new Response("Content-Type no válido", { status: 400 });
		}

		const { webhook, title, description, color, username, avatar_url, footer_text, footer_icon_url } = extractData(body);

		if (!webhook) {
			return new Response("El webhook es obligatorio", { status: 400 });
		}

		const footer = { text: footer_text, icon_url: footer_icon_url };
		await sendToDiscordWebhook({ webhook, title, description, color, username, avatar_url, footer, files });

		return new Response(JSON.stringify({ success: true }), {
			status: 200,
			headers: { "Content-Type": "application/json" },
		});
	} catch (error) {
		console.error(error);
		const message = error instanceof Error ? error.message : "Error desconocido";
		return new Response(JSON.stringify({ success: false, error: message }), {
			status: 500,
			headers: { "Content-Type": "application/json" },
		});
	}
};
