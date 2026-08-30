import { loadProfiles, saveProfiles, getActiveId, setActiveId, generateId, DEFAULT_PROFILE, type Profile } from './profile-storage';

let editingId: string | null = null;

const profilesList = document.getElementById('profilesList');
const profileForm = document.getElementById('profileForm') as HTMLFormElement | null;
const profileFormTitle = document.getElementById('profileFormTitle');
const btnNewProfile = document.getElementById('btnNewProfile');
const btnCancelProfile = document.getElementById('btnCancelProfile');
const btnDeleteProfile = document.getElementById('btnDeleteProfile');
const pfColor = document.getElementById('pf_color') as HTMLInputElement | null;
const pfColorHex = document.getElementById('pf_color_hex');

function renderList() {
	const profiles = loadProfiles();
	const activeId = getActiveId();
	if (!profilesList) return;
	profilesList.innerHTML = '';

	profiles.forEach(p => {
		const li = document.createElement('li');
		const isActive = p.id === activeId;
		li.className = `flex items-center justify-between px-3 py-2 rounded-md text-sm cursor-pointer transition ${isActive ? 'bg-indigo-50 text-indigo-700 font-medium' : 'text-gray-700 hover:bg-gray-50'}`;
		li.innerHTML = `
			<span class="flex items-center gap-2">
				<span class="inline-block w-2 h-2 rounded-full ${isActive ? 'bg-indigo-500' : 'bg-gray-300'}"></span>
				${escapeHtml(p.name)}
			</span>
			<button type="button" class="edit-btn text-gray-400 hover:text-indigo-600 text-xs" data-id="${p.id}" title="Editar">editar</button>
		`;
		li.querySelector('span')?.addEventListener('click', () => {
			setActiveId(p.id);
			renderList();
		});
		li.querySelector('.edit-btn')?.addEventListener('click', (e) => {
			e.stopPropagation();
			fillForm(p);
		});
		profilesList.appendChild(li);
	});
}

function fillForm(profile: Profile) {
	editingId = profile.id;
	if (profileFormTitle) profileFormTitle.textContent = profile.id === 'default' ? 'Editar perfil por defecto' : 'Editar perfil';
	const profileIdEl = document.getElementById('profileId') as HTMLInputElement | null;
	if (profileIdEl) profileIdEl.value = profile.id;
	const fields: { id: string; key: keyof Profile }[] = [
		{ id: 'pf_name', key: 'name' },
		{ id: 'pf_username', key: 'username' },
		{ id: 'pf_webhook_url', key: 'webhook_url' },
		{ id: 'pf_avatar_url', key: 'avatar_url' },
		{ id: 'pf_footer_text', key: 'footer_text' },
		{ id: 'pf_footer_icon_url', key: 'footer_icon_url' },
	];
	fields.forEach(({ id, key }) => {
		const el = document.getElementById(id) as HTMLInputElement | null;
		if (el) el.value = (profile[key] as string) || '';
	});
	if (pfColor) pfColor.value = profile.color || '#5865F2';
	if (pfColorHex) pfColorHex.textContent = profile.color || '#5865F2';
	btnDeleteProfile?.classList.toggle('hidden', profile.id === 'default');
}

function resetForm() {
	editingId = null;
	profileForm?.reset();
	if (profileFormTitle) profileFormTitle.textContent = 'Crear perfil';
	const profileIdEl = document.getElementById('profileId') as HTMLInputElement | null;
	if (profileIdEl) profileIdEl.value = '';
	if (pfColor) pfColor.value = '#5865F2';
	if (pfColorHex) pfColorHex.textContent = '#5865F2';
	btnDeleteProfile?.classList.add('hidden');
}

function escapeHtml(str: string) {
	const div = document.createElement('div');
	div.textContent = str;
	return div.innerHTML;
}

function getField(id: string): string {
	const el = document.getElementById(id) as HTMLInputElement | null;
	return el?.value?.trim() || '';
}

pfColor?.addEventListener('input', () => {
	if (pfColorHex && pfColor) pfColorHex.textContent = pfColor.value;
});

btnNewProfile?.addEventListener('click', resetForm);

btnCancelProfile?.addEventListener('click', resetForm);

btnDeleteProfile?.addEventListener('click', () => {
	if (!editingId || editingId === 'default') return;
	if (!confirm('Eliminar este perfil?')) return;
	let profiles = loadProfiles();
	profiles = profiles.filter(p => p.id !== editingId);
	saveProfiles(profiles);
	if (getActiveId() === editingId) setActiveId('default');
	resetForm();
	renderList();
	window.dispatchEvent(new Event('profiles-updated'));
});

profileForm?.addEventListener('submit', (e) => {
	e.preventDefault();
	const profiles = loadProfiles();
	const data = {
		name: getField('pf_name'),
		username: getField('pf_username'),
		webhook_url: getField('pf_webhook_url'),
		avatar_url: getField('pf_avatar_url'),
		footer_text: getField('pf_footer_text'),
		footer_icon_url: getField('pf_footer_icon_url'),
		color: pfColor?.value || '#5865F2',
	};

	if (editingId) {
		const idx = profiles.findIndex(p => p.id === editingId);
		if (idx !== -1) {
			profiles[idx] = { ...profiles[idx], ...data };
		}
	} else {
		const newProfile: Profile = { id: generateId(), ...data };
		profiles.push(newProfile);
		setActiveId(newProfile.id);
	}

	saveProfiles(profiles);
	resetForm();
	renderList();
	window.dispatchEvent(new Event('profiles-updated'));
});

renderList();
