import { loadProfiles, getActiveId, setActiveId, getActiveProfile, DEFAULT_PROFILE, type Profile } from './profile-storage';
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
		if (colorHex) colorHex.textContent = profile.color || '#5865F2';
	}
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
		if (colorHex) colorHex.textContent = colorInput.value;
	});
}

populateProfileSelect();
fillFormFromProfile();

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
		btnSend.textContent = 'Enviar a Discord';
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
