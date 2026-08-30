import { r as __exportAll } from "./rolldown-runtime_BMI-E3GI.mjs";
import { L as generateCspDigest, S as createAstro, d as maybeRenderHead, f as renderHead, i as renderComponent, m as createRenderInstruction, p as addAttribute, s as renderSlot, t as spreadAttributes, u as renderTemplate, y as unescapeHTML } from "./server_ChjAMnJR.mjs";
import { t as createComponent } from "./compiler_Z4h335GE.mjs";
//#region node_modules/.pnpm/astro@7.2.9_@emnapi+core@1._2ee39d48367f6a8b5f532bbe7cae159e/node_modules/astro/dist/runtime/server/render/script.js
async function renderScript(result, id) {
	const inlined = result.inlinedScripts.get(id);
	let content = "";
	if (inlined != null) {
		if (inlined) content = `<script type="module">${inlined}<\/script>`;
	} else {
		const resolved = await result.resolve(id);
		content = `<script type="module" src="${result.userAssetsBase ? (result.base === "/" ? "" : result.base) + result.userAssetsBase : ""}${resolved}"><\/script>`;
	}
	return createRenderInstruction({
		type: "script",
		id,
		content
	});
}
//#endregion
//#region src/components/discord-form.astro
var $$DiscordForm = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<div id="sendTab"><div class="mb-6"><h2 class="text-lg font-semibold text-gray-900 mb-1">Enviar mensaje a Discord</h2><p class="text-sm text-gray-500">Completa los campos y envia un embed estilizado a tu canal de Discord.</p></div><form id="discordForm" class="space-y-4" enctype="multipart/form-data"><div class="bg-white rounded-lg border border-gray-200 p-5"><div class="flex items-center justify-between mb-3"><h3 class="text-sm font-medium text-gray-700">Mensaje</h3><div class="flex items-center gap-2"><label for="profileSelect" class="text-xs text-gray-500">Perfil:</label><select id="profileSelect" class="rounded-md border border-gray-300 bg-white px-2.5 py-1 text-sm text-gray-700 focus:outline-2 focus:outline-indigo-600 cursor-pointer"></select></div></div><div class="space-y-3"><div><label for="webhook" class="block text-sm font-medium text-gray-700 mb-1">URL del Webhook *</label><input type="url" id="webhook" name="webhook" required class="w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-2 focus:outline-indigo-600" placeholder="https://discord.com/api/webhooks/..."></div><div><label for="title" class="block text-sm font-medium text-gray-700 mb-1">Titulo del embed</label><input type="text" id="title" name="title" class="w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-2 focus:outline-indigo-600" placeholder="Titulo para tu mensaje"></div><div><label for="description" class="block text-sm font-medium text-gray-700 mb-1">Contenido *</label><textarea id="description" name="description" rows="6" class="w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-2 focus:outline-indigo-600 resize-y" placeholder="Escribe tu mensaje aqui. Soporta markdown (negrita, cursiva, listas, etc.)"></textarea></div><div><label for="file" class="block text-sm font-medium text-gray-700 mb-1">Archivos adjuntos</label><input type="file" id="file" name="file" multiple class="block w-full text-sm text-gray-700 file:mr-4 file:py-2 file:px-4 file:rounded-md file:border-0 file:text-sm file:font-medium file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100 cursor-pointer"><p class="mt-1 text-xs text-gray-400">ZIP, JPG, PNG, GIF, PDF, etc. Puedes seleccionar multiples archivos.</p></div></div></div><div class="bg-white rounded-lg border border-gray-200 p-5"><h3 class="text-sm font-medium text-gray-700 mb-3">Configuracion del embed</h3><div class="grid grid-cols-1 sm:grid-cols-2 gap-3"><div><label for="username" class="block text-sm font-medium text-gray-700 mb-1">Username</label><input type="text" id="username" name="username" class="w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-2 focus:outline-indigo-600" placeholder="Nombre de usuario"></div><div><label for="avatar_url" class="block text-sm font-medium text-gray-700 mb-1">Avatar URL</label><input type="url" id="avatar_url" name="avatar_url" class="w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-2 focus:outline-indigo-600" placeholder="https://example.com/avatar.png"></div><div><label for="footer_text" class="block text-sm font-medium text-gray-700 mb-1">Footer texto</label><input type="text" id="footer_text" name="footer_text" class="w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-2 focus:outline-indigo-600" placeholder="Texto del pie de pagina"></div><div><label for="footer_icon_url" class="block text-sm font-medium text-gray-700 mb-1">Footer icono URL</label><input type="url" id="footer_icon_url" name="footer_icon_url" class="w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-2 focus:outline-indigo-600" placeholder="https://example.com/icon.png"></div><div><label for="color" class="block text-sm font-medium text-gray-700 mb-1">Color del embed</label><div class="flex items-center gap-2"><input type="color" id="color" name="color" value="#5865F2" class="h-9 w-14 rounded-md border border-gray-300 cursor-pointer"><span id="colorHex" class="text-sm text-gray-500 font-mono">#5865F2</span></div></div></div></div><div class="flex items-center gap-3"><button type="submit" id="btnSend" class="bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-medium px-5 py-2 rounded-md shadow-sm transition">Enviar a Discord</button><span id="sendStatus" class="text-sm hidden"></span></div></form></div>${renderScript($$result, "C:/Projects/DevBroken/astro-discord-webhook/src/components/discord-form.astro?astro&type=script&index=0&lang.ts")}<script src="https://cdn.jsdelivr.net/npm/easymde/dist/easymde.min.js"><\/script><script>
	document.addEventListener('DOMContentLoaded', function() {
		if (typeof EasyMDE !== 'undefined') {
			window.__easyMde = new EasyMDE({
				element: document.getElementById('description'),
				autosave: { enabled: false },
				toolbar: [
					'bold', 'italic', 'strikethrough', '|',
					'heading', 'code', 'quote', '|',
					'unordered-list', 'ordered-list', '|',
					'link', 'image', '|',
					'preview', 'side-by-side', '|',
					'reset'
				],
				status: false,
			});
		}
	});
<\/script>`;
}, "C:/Projects/DevBroken/astro-discord-webhook/src/components/discord-form.astro", void 0);
//#endregion
//#region src/components/profiles-tab.astro
var $$ProfilesTab = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${maybeRenderHead($$result)}<div id="profilesTab" class="hidden"><div class="mb-6"><h2 class="text-lg font-semibold text-gray-900 mb-1">Perfiles guardados</h2><p class="text-sm text-gray-500">Gestiona tus perfiles de envio. Los datos se almacenan en tu navegador.</p></div><div class="grid grid-cols-1 lg:grid-cols-3 gap-6"><div class="lg:col-span-1"><div class="bg-white rounded-lg border border-gray-200 p-4"><div class="flex items-center justify-between mb-3"><h3 class="text-sm font-medium text-gray-700">Tu perfiles</h3><button id="btnNewProfile" type="button" class="text-xs bg-indigo-600 text-white px-2.5 py-1 rounded-md hover:bg-indigo-700 transition">+ Nuevo</button></div><ul id="profilesList" class="space-y-1"></ul></div></div><div class="lg:col-span-2"><div id="profileFormContainer" class="bg-white rounded-lg border border-gray-200 p-5"><h3 id="profileFormTitle" class="text-sm font-medium text-gray-700 mb-4">Crear perfil</h3><form id="profileForm" class="space-y-3"><input type="hidden" id="profileId" value=""><div><label for="pf_name" class="block text-sm font-medium text-gray-700 mb-1">Nombre del perfil</label><input type="text" id="pf_name" required class="w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-2 focus:outline-indigo-600" placeholder="Mi perfil"></div><div><label for="pf_username" class="block text-sm font-medium text-gray-700 mb-1">Username</label><input type="text" id="pf_username" class="w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-2 focus:outline-indigo-600" placeholder="Nombre de usuario para Discord"></div><div><label for="pf_webhook_url" class="block text-sm font-medium text-gray-700 mb-1">URL del Webhook</label><input type="url" id="pf_webhook_url" class="w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-2 focus:outline-indigo-600" placeholder="https://discord.com/api/webhooks/..."></div><div><label for="pf_avatar_url" class="block text-sm font-medium text-gray-700 mb-1">URL del Avatar</label><input type="url" id="pf_avatar_url" class="w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-2 focus:outline-indigo-600" placeholder="https://example.com/avatar.png"></div><div class="grid grid-cols-2 gap-3"><div><label for="pf_footer_text" class="block text-sm font-medium text-gray-700 mb-1">Footer texto</label><input type="text" id="pf_footer_text" class="w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-2 focus:outline-indigo-600" placeholder="Texto del pie"></div><div><label for="pf_footer_icon_url" class="block text-sm font-medium text-gray-700 mb-1">Footer icono URL</label><input type="url" id="pf_footer_icon_url" class="w-full rounded-md border border-gray-300 bg-white px-3 py-1.5 text-sm text-gray-900 placeholder:text-gray-400 focus:outline-2 focus:outline-indigo-600" placeholder="https://example.com/icon.png"></div></div><div><label for="pf_color" class="block text-sm font-medium text-gray-700 mb-1">Color del embed</label><div class="flex items-center gap-2"><input type="color" id="pf_color" value="#5865F2" class="h-9 w-14 rounded-md border border-gray-300 cursor-pointer"><span id="pf_color_hex" class="text-sm text-gray-500 font-mono">#5865F2</span></div></div><div class="flex items-center gap-2 pt-2"><button type="submit" class="bg-indigo-600 text-white text-sm font-medium px-4 py-1.5 rounded-md hover:bg-indigo-700 transition">Guardar</button><button type="button" id="btnCancelProfile" class="bg-gray-100 text-gray-700 text-sm font-medium px-4 py-1.5 rounded-md hover:bg-gray-200 transition">Cancelar</button><button type="button" id="btnDeleteProfile" class="ml-auto bg-red-50 text-red-600 text-sm font-medium px-4 py-1.5 rounded-md hover:bg-red-100 transition hidden">Eliminar</button></div></form></div></div></div></div>${renderScript($$result, "C:/Projects/DevBroken/astro-discord-webhook/src/components/profiles-tab.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Projects/DevBroken/astro-discord-webhook/src/components/profiles-tab.astro", void 0);
//#endregion
//#region node_modules/.pnpm/astro@7.2.9_@emnapi+core@1._2ee39d48367f6a8b5f532bbe7cae159e/node_modules/astro/dist/assets/runtime.js
function createSvgComponent({ meta, attributes, children, styles }) {
	const hasStyles = styles.length > 0;
	const Component = createComponent({
		async factory(result, props) {
			const normalizedProps = normalizeProps(attributes, props);
			if (hasStyles && result.cspDestination) for (const style of styles) {
				const hash = await generateCspDigest(style, result.cspAlgorithm);
				result._metadata.extraStyleHashes.push(hash);
			}
			return renderTemplate`<svg${spreadAttributes(normalizedProps)}>${unescapeHTML(children)}</svg>`;
		},
		propagation: hasStyles ? "self" : "none"
	});
	Object.defineProperty(Component, "toJSON", {
		value: () => meta,
		enumerable: false
	});
	return Object.assign(Component, meta);
}
var ATTRS_TO_DROP = [
	"xmlns",
	"xmlns:xlink",
	"version"
];
var DEFAULT_ATTRS = {};
function dropAttributes(attributes) {
	for (const attr of ATTRS_TO_DROP) delete attributes[attr];
	return attributes;
}
function normalizeProps(attributes, props) {
	return dropAttributes({
		...DEFAULT_ATTRS,
		...attributes,
		...props
	});
}
//#endregion
//#region src/assets/github.svg
var github_default = createSvgComponent({
	"meta": {
		"src": "/_astro/github.B_2zkxrH.svg",
		"width": 24,
		"height": 24,
		"format": "svg"
	},
	"attributes": {
		"width": "2rem",
		"height": "2rem",
		"viewBox": "0 0 24 24"
	},
	"children": "<rect width=\"24\" height=\"24\" fill=\"none\" /><mask id=\"lineMdGithubLoop0\" width=\"24\" height=\"24\" x=\"0\" y=\"0\"><g fill=\"#fff\"><ellipse cx=\"9.5\" cy=\"9\" rx=\"1.5\" ry=\"1\" /><ellipse cx=\"14.5\" cy=\"9\" rx=\"1.5\" ry=\"1\" /></g></mask><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><path stroke-dasharray=\"32\" stroke-dashoffset=\"32\" d=\"M12 4c1.67 0 2.61 0.4 3 0.5c0.53 -0.43 1.94 -1.5 3.5 -1.5c0.34 1 0.29 2.22 0 3c0.75 1 1 2 1 3.5c0 2.19 -0.48 3.58 -1.5 4.5c-1.02 0.92 -2.11 1.37 -3.5 1.5c0.65 0.54 0.5 1.87 0.5 2.5c0 0.73 0 3 0 3M12 4c-1.67 0 -2.61 0.4 -3 0.5c-0.53 -0.43 -1.94 -1.5 -3.5 -1.5c-0.34 1 -0.29 2.22 0 3c-0.75 1 -1 2 -1 3.5c0 2.19 0.48 3.58 1.5 4.5c1.02 0.92 2.11 1.37 3.5 1.5c-0.65 0.54 -0.5 1.87 -0.5 2.5c0 0.73 0 3 0 3\"><animate fill=\"freeze\" attributeName=\"stroke-dashoffset\" dur=\"0.7s\" values=\"32;0\" /></path><path stroke-dasharray=\"10\" stroke-dashoffset=\"10\" d=\"M9 19c-1.406 0-2.844-.563-3.688-1.188C4.47 17.188 4.22 16.157 3 15.5\"><animate attributeName=\"d\" dur=\"3s\" repeatCount=\"indefinite\" values=\"M9 19c-1.406 0-2.844-.563-3.688-1.188C4.47 17.188 4.22 16.157 3 15.5;M9 19c-1.406 0-3-.5-4-.5-.532 0-1 0-2-.5;M9 19c-1.406 0-2.844-.563-3.688-1.188C4.47 17.188 4.22 16.157 3 15.5\" /><animate fill=\"freeze\" attributeName=\"stroke-dashoffset\" begin=\"0.8s\" dur=\"0.2s\" values=\"10;0\" /></path></g><rect width=\"8\" height=\"4\" x=\"8\" y=\"11\" fill=\"currentColor\" mask=\"url(#lineMdGithubLoop0)\"><animate attributeName=\"y\" dur=\"10s\" keyTimes=\"0;0.45;0.46;0.54;0.55;1\" repeatCount=\"indefinite\" values=\"11;11;7;7;11;11\" /></rect>",
	"styles": []
});
//#endregion
//#region src/assets/linkedin.svg
var linkedin_default = createSvgComponent({
	"meta": {
		"src": "/_astro/linkedin.BBwJJ_bw.svg",
		"width": 24,
		"height": 24,
		"format": "svg"
	},
	"attributes": {
		"width": "2rem",
		"height": "2rem",
		"viewBox": "0 0 24 24"
	},
	"children": "<rect width=\"24\" height=\"24\" fill=\"none\" /><circle cx=\"4\" cy=\"4\" r=\"2\" fill=\"currentColor\" fill-opacity=\"0\"><animate fill=\"freeze\" attributeName=\"fill-opacity\" dur=\"0.15s\" values=\"0;1\" /></circle><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"4\"><path stroke-dasharray=\"12\" stroke-dashoffset=\"12\" d=\"M4 10v10\"><animate fill=\"freeze\" attributeName=\"stroke-dashoffset\" begin=\"0.15s\" dur=\"0.2s\" values=\"12;0\" /></path><path stroke-dasharray=\"12\" stroke-dashoffset=\"12\" d=\"M10 10v10\"><animate fill=\"freeze\" attributeName=\"stroke-dashoffset\" begin=\"0.45s\" dur=\"0.2s\" values=\"12;0\" /></path><path stroke-dasharray=\"24\" stroke-dashoffset=\"24\" d=\"M10 15c0 -2.76 2.24 -5 5 -5c2.76 0 5 2.24 5 5v5\"><animate fill=\"freeze\" attributeName=\"stroke-dashoffset\" begin=\"0.65s\" dur=\"0.2s\" values=\"24;0\" /></path></g>",
	"styles": []
});
//#endregion
//#region src/assets/x.svg
var x_default = createSvgComponent({
	"meta": {
		"src": "/_astro/x.CSBul948.svg",
		"width": 24,
		"height": 24,
		"format": "svg"
	},
	"attributes": {
		"width": "2rem",
		"height": "2rem",
		"viewBox": "0 0 24 24"
	},
	"children": "<rect width=\"24\" height=\"24\" fill=\"none\" /><g fill=\"currentColor\"><path d=\"M1 2h2.5L3.5 2h-2.5zM5.5 2h2.5L7.2 2h-2.5z\"><animate fill=\"freeze\" attributeName=\"d\" dur=\"0.4s\" values=\"M1 2h2.5L3.5 2h-2.5zM5.5 2h2.5L7.2 2h-2.5z;M1 2h2.5L18.5 22h-2.5zM5.5 2h2.5L23 22h-2.5z\" /></path><path d=\"M3 2h5v0h-5zM16 22h5v0h-5z\"><animate fill=\"freeze\" attributeName=\"d\" begin=\"0.4s\" dur=\"0.4s\" values=\"M3 2h5v0h-5zM16 22h5v0h-5z;M3 2h5v2h-5zM16 22h5v-2h-5z\" /></path><path d=\"M18.5 2h3.5L22 2h-3.5z\"><animate fill=\"freeze\" attributeName=\"d\" begin=\"0.5s\" dur=\"0.4s\" values=\"M18.5 2h3.5L22 2h-3.5z;M18.5 2h3.5L5 22h-3.5z\" /></path></g>",
	"styles": []
});
//#endregion
//#region src/assets/discord.svg
var discord_default = createSvgComponent({
	"meta": {
		"src": "/_astro/discord.CkuV6Svz.svg",
		"width": 24,
		"height": 24,
		"format": "svg"
	},
	"attributes": {
		"width": "2rem",
		"height": "2rem",
		"viewBox": "0 0 24 24"
	},
	"children": "<rect width=\"24\" height=\"24\" fill=\"none\" /><g fill=\"currentColor\" fill-opacity=\"0\"><circle cx=\"9\" cy=\"12\" r=\"1.5\"><animate fill=\"freeze\" attributeName=\"fill-opacity\" begin=\"1.3s\" dur=\"0.15s\" values=\"0;1\" /></circle><circle cx=\"15\" cy=\"12\" r=\"1.5\"><animate fill=\"freeze\" attributeName=\"fill-opacity\" begin=\"1.45s\" dur=\"0.15s\" values=\"0;1\" /></circle></g><g fill=\"none\" stroke=\"currentColor\" stroke-linecap=\"round\" stroke-linejoin=\"round\" stroke-width=\"2\"><path stroke-dasharray=\"32\" stroke-dashoffset=\"32\" d=\"M12 6h2l1 -2c0 0 2.5 0.5 4 1.5c3.53 2.35 3 9.5 3 10.5c-1.33 2.17 -5.5 3.5 -5.5 3.5l-1 -2M12 6h-2l-0.97 -2c0 0 -2.5 0.5 -4 1.5c-3.53 2.35 -3 9.5 -3 10.5c1.33 2.17 5.5 3.5 5.5 3.5l1 -2\"><animate fill=\"freeze\" attributeName=\"stroke-dashoffset\" dur=\"0.7s\" values=\"32;0\" /></path><path stroke-dasharray=\"16\" stroke-dashoffset=\"16\" d=\"M5.5 16c5 2.5 8 2.5 13 0\"><animate fill=\"freeze\" attributeName=\"stroke-dashoffset\" begin=\"0.8s\" dur=\"0.4s\" values=\"16;0\" /></path></g>",
	"styles": []
});
//#endregion
//#region src/layouts/Layout.astro
createAstro("https://astro.build");
var $$Layout = createComponent(($$result, $$props, $$slots) => {
	const Astro = $$result.createAstro($$props, $$slots);
	Astro.self = $$Layout;
	return renderTemplate`<html lang="es"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><link rel="icon" type="image/svg+xml" href="/favicon.svg"><meta name="generator"${addAttribute(Astro.generator, "content")}><title>Discord Webhook - Enviar mensajes</title><meta name="description" content="Envia mensajes estilizados a Discord usando webhooks. Perfiles guardados, multiples archivos y personalizacion completa."><link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/easymde/dist/easymde.min.css">${renderHead($$result)}</head><body class="bg-gray-50 min-h-screen"><main class="max-w-3xl mx-auto px-4 sm:px-6">${renderSlot($$result, $$slots["default"])}</main><footer class="border-t border-gray-200 mt-12"><div class="max-w-3xl mx-auto px-4 sm:px-6 py-6"><div class="flex justify-center items-center gap-5 mb-3"><a href="https://github.com/joelmiguelvalente" class="text-gray-400 hover:text-gray-600 transition" target="_blank" rel="noopener noreferrer" aria-label="Github">${renderComponent($$result, "GithubIcon", github_default, { "class": "w-5 h-5" })}</a><a href="https://linkedin.com/in/joelmiguelvalente/" class="text-gray-400 hover:text-gray-600 transition" target="_blank" rel="noopener noreferrer" aria-label="Linkedin">${renderComponent($$result, "LinkedinIcon", linkedin_default, { "class": "w-5 h-5" })}</a><a href="https://x.com/JvalenteM92" class="text-gray-400 hover:text-gray-600 transition" target="_blank" rel="noopener noreferrer" aria-label="X">${renderComponent($$result, "XIcon", x_default, { "class": "w-5 h-5" })}</a><a href="https://discord.com/users/465203938900049920" class="text-gray-400 hover:text-gray-600 transition" target="_blank" rel="noopener noreferrer" aria-label="Discord">${renderComponent($$result, "DiscordIcon", discord_default, { "class": "w-5 h-5" })}</a></div><p class="text-center text-sm text-gray-400">Miguel92 &copy; 2025</p></div></footer></body></html>`;
}, "C:/Projects/DevBroken/astro-discord-webhook/src/layouts/Layout.astro", void 0);
//#endregion
//#region src/pages/index.astro
var pages_exports = /* @__PURE__ */ __exportAll({
	default: () => $$Index,
	file: () => $$file,
	url: () => ""
});
var $$Index = createComponent(($$result, $$props, $$slots) => {
	return renderTemplate`${renderComponent($$result, "Layout", $$Layout, {}, { "default": ($$result) => renderTemplate`${maybeRenderHead($$result)}<div class="py-6"><div class="flex items-center gap-3 mb-6"><div class="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center"><svg class="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg></div><div><h1 class="text-xl font-bold text-gray-900">Discord Webhook</h1><p class="text-sm text-gray-500">Envia mensajes estilizados a tus canales de Discord</p></div></div><div class="border-b border-gray-200 mb-6"><nav class="flex gap-0" aria-label="Tabs"><button id="tabSend" type="button" class="tab-btn px-4 py-2.5 text-sm font-medium border-b-2 transition whitespace-nowrap" data-tab="send"><svg class="w-4 h-4 inline-block mr-1.5 -mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"></path></svg>Enviar mensaje</button><button id="tabProfiles" type="button" class="tab-btn px-4 py-2.5 text-sm font-medium border-b-2 transition whitespace-nowrap" data-tab="profiles"><svg class="w-4 h-4 inline-block mr-1.5 -mt-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>Perfiles</button></nav></div>${renderComponent($$result, "SendForm", $$DiscordForm, {})}${renderComponent($$result, "ProfilesTab", $$ProfilesTab, {})}</div>` })}${renderScript($$result, "C:/Projects/DevBroken/astro-discord-webhook/src/pages/index.astro?astro&type=script&index=0&lang.ts")}`;
}, "C:/Projects/DevBroken/astro-discord-webhook/src/pages/index.astro", void 0);
var $$file = "C:/Projects/DevBroken/astro-discord-webhook/src/pages/index.astro";
//#endregion
//#region \0virtual:astro:page:src/pages/index@_@astro
var page = () => pages_exports;
//#endregion
export { page };
