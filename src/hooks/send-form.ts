import { marked } from 'marked';
import DOMPurify from 'dompurify';
import { loadProfiles, getActiveId, setActiveId, getActiveProfile, DEFAULT_PROFILE, isValidWebhookUrl, type Profile } from './profile-storage';
import { bindImageUpload } from './image-upload';

declare global {
	interface Window {
		__easyMde: any;
	}
}

function getEasyMde() {
	return window.__easyMde || null;
}

function populateProfileSelect() {
	const select = document.getElementById('profileSelect') as HTMLSelectElement | null;
	if (!select) return;
	const profiles = loadProfiles();
	const activeId = getActiveId();
	const list = profiles.length > 0 ? profiles : [DEFAULT_PROFILE];
	select.innerHTML = '';
	list.forEach(p => {
		const opt = document.createElement('option');
		opt.value = p.id;
		opt.textContent = p.name || p.username || p.id;
		opt.selected = p.id === activeId;
		select.appendChild(opt);
	});
}

const FIELD_MAP: { elementId: string; profileKey: keyof Profile }[] = [
	{ elementId: 'webhook', profileKey: 'webhook_url' },
	{ elementId: 'username', profileKey: 'username' },
	{ elementId: 'avatar_url', profileKey: 'avatar_url' },
	{ elementId: 'footer_text', profileKey: 'footer_text' },
	{ elementId: 'footer_icon_url', profileKey: 'footer_icon_url' },
];

function fillFormFromProfile() {
	const profile = getActiveProfile();
	FIELD_MAP.forEach(({ elementId, profileKey }) => {
		const el = document.getElementById(elementId) as HTMLInputElement | null;
		if (el) el.value = profile[profileKey] || '';
	});
	const colorEl = document.getElementById('color') as HTMLInputElement | null;
	const colorHex = document.getElementById('colorHex');
	if (colorEl) {
		colorEl.value = profile.color || '#5865F2';
		if (colorHex) colorHex.textContent = colorEl.value.toUpperCase();
	}
	updatePreview();
}

const profileSelect = document.getElementById('profileSelect') as HTMLSelectElement | null;
if (profileSelect) {
	profileSelect.addEventListener('change', () => {
		setActiveId(profileSelect.value);
		fillFormFromProfile();
	});
}

const colorInput = document.getElementById('color') as HTMLInputElement | null;
const colorHex = document.getElementById('colorHex');
if (colorInput) {
	colorInput.addEventListener('input', () => {
		if (colorHex) colorHex.textContent = colorInput.value.toUpperCase();
		updatePreview();
	});
}

document.querySelectorAll<HTMLButtonElement>('.color-swatch').forEach(btn => {
	btn.addEventListener('click', () => {
		const color = btn.dataset.color || '#5865F2';
		if (colorInput) colorInput.value = color;
		if (colorHex) colorHex.textContent = color.toUpperCase();
		updateSwatches();
		updatePreview();
	});
});

function updateSwatches() {
	const current = (colorInput?.value || '').toLowerCase();
	document.querySelectorAll<HTMLButtonElement>('.color-swatch').forEach(btn => {
		const active = (btn.dataset.color || '').toLowerCase() === current;
		btn.classList.toggle('ring-[#5865F2]', active);
		btn.classList.toggle('ring-transparent', !active);
	});
}

function setImageOrLetter(el: HTMLElement | null, url: string, letter: string, round: boolean) {
	if (!el) return;
	el.classList.toggle('rounded-full', round);
	el.classList.toggle('rounded-full', !round && el.id === 'previewFooterIcon');
	el.classList.toggle('rounded-lg', !round && el.id !== 'previewFooterIcon');
	el.style.backgroundSize = 'cover';
	el.style.backgroundPosition = 'center';
	el.dataset.url = url;
	if (!url) {
		el.style.backgroundImage = '';
		el.textContent = (round ? letter.slice(0, 1) : letter.slice(0, 2)).toUpperCase() || '?';
		return;
	}
	// Precarga sin insertar <img> en el DOM (evita el aviso de astro:assets)
	const probe = new Image();
	probe.onload = () => {
		if (el.dataset.url !== url) return;
		el.textContent = '';
		el.style.backgroundImage = `url(${JSON.stringify(url).replace(/\)/g, '%29')})`;
	};
	probe.onerror = () => {
		if (el.dataset.url === url) {
			el.style.backgroundImage = '';
			el.textContent = (round ? letter.slice(0, 1) : letter.slice(0, 2)).toUpperCase() || '?';
		}
	};
	probe.src = url;
}

function updatePreview() {
	const val = (id: string) => (document.getElementById(id) as HTMLInputElement | HTMLTextAreaElement | null)?.value || '';
	const title = val('title');
	const mde = getEasyMde();
	const description = mde?.value ? mde.value() : val('description');
	const username = val('username') || 'Bot';
	const avatar = val('avatar_url');
	const footerText = val('footer_text');
	const footerIcon = val('footer_icon_url');
	const color = val('color') || '#5865F2';

	const previewEmbed = document.getElementById('previewEmbed');
	if (previewEmbed) previewEmbed.style.borderColor = color;
	const pTitle = document.getElementById('previewTitle');
	if (pTitle) pTitle.textContent = title || 'Título del embed';
	const pDesc = document.getElementById('previewDescription');
	if (pDesc) {
		if (description.trim()) {
			pDesc.innerHTML = DOMPurify.sanitize(marked.parse(description, { breaks: true, async: false }) as string, {
				ALLOWED_TAGS: ['p', 'br', 'strong', 'em', 'del', 's', 'h1', 'h2', 'h3', 'ul', 'ol', 'li', 'blockquote', 'code', 'pre', 'a', 'hr', 'span'],
				ALLOWED_ATTR: ['href', 'title', 'target', 'rel', 'class'],
			});
		} else {
			pDesc.textContent = 'El contenido de tu mensaje aparecerá aquí.';
		}
	}
	const pUser = document.getElementById('previewUsername');
	if (pUser) pUser.textContent = username;
	const pFooter = document.getElementById('previewFooterText');
	if (pFooter) pFooter.textContent = footerText;
	setImageOrLetter(document.getElementById('previewAvatar'), avatar, username.slice(0, 1), true);
	setImageOrLetter(document.getElementById('previewFooterIcon'), footerIcon, footerText.slice(0, 1), false);
	setImageOrLetter(document.getElementById('avatarPreview'), avatar, username.slice(0, 1), true);
	setImageOrLetter(document.getElementById('footerPreview'), footerIcon, footerText.slice(0, 2), false);

	const titleCounter = document.getElementById('titleCounter');
	if (titleCounter) titleCounter.textContent = `${title.length} / 256`;
	const descCounter = document.getElementById('descCounter');
	if (descCounter) descCounter.textContent = `${description.length} / 4096`;
	updateSwatches();
	updateFileList();
}

function updateFileList() {
	const list = document.getElementById('fileList');
	const input = document.getElementById('file') as HTMLInputElement | null;
	const previewFiles = document.getElementById('previewFiles');
	if (!input || !list || !previewFiles) return;
	renderFileNames(list, input.files, 'text-xs text-gray-500 dark:text-gray-400');
	renderFileNames(previewFiles, input.files, 'text-xs text-[#dbdee1] bg-[#2b2d31] rounded px-2 py-1');
}

function renderFileNames(container: HTMLElement, files: FileList | null, cls: string) {
	container.innerHTML = '';
	if (!files) return;
	Array.from(files).forEach(f => {
		const li = document.createElement('li');
		li.className = cls;
		li.textContent = `📎 ${f.name}`;
		container.appendChild(li);
	});
}

['title', 'username', 'avatar_url', 'footer_text', 'footer_icon_url'].forEach(id => {
	document.getElementById(id)?.addEventListener('input', updatePreview);
});

// Editor markdown: sincronizar vista previa (CodeMirror no actualiza el textarea al teclear)
function attachEditor(): boolean {
	const mde = getEasyMde();
	if (!mde?.codemirror) return false;
	mde.codemirror.on('change', updatePreview);
	updatePreview();
	return true;
}

if (!attachEditor()) {
	window.addEventListener('easymde-ready', attachEditor);
	let tries = 0;
	const retry = window.setInterval(() => {
		if (attachEditor() || ++tries > 50) window.clearInterval(retry);
	}, 100);
}

// Drag & drop
const dropzone = document.getElementById('dropzone');
const fileInput = document.getElementById('file') as HTMLInputElement | null;
if (dropzone && fileInput) {
	['dragenter', 'dragover'].forEach(evt => dropzone.addEventListener(evt, e => {
		e.preventDefault();
		dropzone.classList.add('border-[#5865F2]', 'bg-[#5865F2]/10');
	}));
	['dragleave', 'drop'].forEach(evt => dropzone.addEventListener(evt, e => {
		e.preventDefault();
		dropzone.classList.remove('border-[#5865F2]', 'bg-[#5865F2]/10');
	}));
	dropzone.addEventListener('drop', e => {
		const dt = (e as DragEvent).dataTransfer;
		if (dt?.files?.length) {
			fileInput.files = dt.files;
			updateFileList();
		}
	});
	fileInput.addEventListener('change', updateFileList);
}

// Mostrar/ocultar webhook
const webhookInput = document.getElementById('webhook') as HTMLInputElement | null;
const eyeOpen = document.getElementById('eyeOpen');
const eyeClosed = document.getElementById('eyeClosed');
document.getElementById('btnToggleWebhook')?.addEventListener('click', () => {
	if (!webhookInput) return;
	const show = webhookInput.type === 'password';
	webhookInput.type = show ? 'text' : 'password';
	eyeOpen?.classList.toggle('hidden', show);
	eyeClosed?.classList.toggle('hidden', !show);
});
if (webhookInput) {
	webhookInput.type = 'password';
	webhookInput.addEventListener('input', updatePreview);
}

// Probar webhook (GET al webhook devuelve metadatos del canal sin postear)
const testStatus = document.getElementById('webhookTestStatus');
document.getElementById('btnTestWebhook')?.addEventListener('click', async () => {
	const url = webhookInput?.value.trim() || '';
	if (!testStatus) return;
	if (!isValidWebhookUrl(url)) {
		testStatus.textContent = 'Ingresá una URL de webhook válida de Discord.';
		testStatus.className = 'mt-1 text-xs text-red-600';
		testStatus.classList.remove('hidden');
		return;
	}
	testStatus.textContent = 'Probando...';
	testStatus.className = 'mt-1 text-xs text-gray-500';
	testStatus.classList.remove('hidden');
	try {
		const res = await fetch(url);
		if (!res.ok) throw new Error(`HTTP ${res.status}`);
		const data = await res.json();
		testStatus.textContent = `Conectado a #${data.channel_name || 'canal'} (${data.guild_name || 'servidor'}).`;
		testStatus.className = 'mt-1 text-xs text-green-600';
	} catch (e) {
		testStatus.textContent = `No se pudo verificar: ${(e as Error).message}`;
		testStatus.className = 'mt-1 text-xs text-red-600';
	}
});

populateProfileSelect();
fillFormFromProfile();
updatePreview();

bindImageUpload('avatar_url', 'avatar_file', 'avatar_status');
bindImageUpload('footer_icon_url', 'footer_icon_file', 'footer_icon_status');

const form = document.getElementById('discordForm') as HTMLFormElement | null;
const btnSend = document.getElementById('btnSend') as HTMLButtonElement | null;
const sendStatus = document.getElementById('sendStatus');

form?.addEventListener('submit', async (e) => {
	e.preventDefault();
	if (!btnSend || !sendStatus) return;

	btnSend.disabled = true;
	btnSend.textContent = 'Enviando...';
	sendStatus.classList.add('hidden');

	const mde = getEasyMde();
	if (mde) {
		const descEl = document.getElementById('description') as HTMLTextAreaElement | null;
		if (descEl) descEl.value = mde.value();
	}

	const description = (document.getElementById('description') as HTMLTextAreaElement)?.value || '';
	if (!description.trim()) {
		sendStatus.textContent = 'El contenido del mensaje es obligatorio.';
		sendStatus.className = 'text-sm text-red-600';
		sendStatus.classList.remove('hidden');
		btnSend.disabled = false;
		btnSend.textContent = 'Enviar a Discord';
		return;
	}

	const formData = new FormData(form);

	try {
		const response = await fetch('/api/send-discord', {
			method: 'POST',
			body: formData,
		});

		const result = await response.json();

		if (response.ok && result.success) {
			sendStatus.textContent = 'Mensaje enviado correctamente.';
			sendStatus.className = 'text-sm text-green-600';
			sendStatus.classList.remove('hidden');
			form.reset();
			const mdeReset = getEasyMde();
			if (mdeReset) mdeReset.value('');
			populateProfileSelect();
			fillFormFromProfile();
		} else {
			sendStatus.textContent = `Error: ${result.error || 'No se pudo enviar el mensaje.'}`;
			sendStatus.className = 'text-sm text-red-600';
			sendStatus.classList.remove('hidden');
		}
	} catch {
		sendStatus.textContent = 'Error de conexion. Intenta de nuevo.';
		sendStatus.className = 'text-sm text-red-600';
		sendStatus.classList.remove('hidden');
	} finally {
		btnSend.disabled = false;
		btnSend.innerHTML = '<svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" /></svg> Enviar a Discord';
	}
});

window.addEventListener('focus', () => {
	populateProfileSelect();
	fillFormFromProfile();
});

window.addEventListener('profiles-updated', () => {
	populateProfileSelect();
	fillFormFromProfile();
});
