import { loadProfiles, saveProfiles, getActiveId, setActiveId, generateId, isValidWebhookUrl, parseImportedProfiles, mergeImportedProfiles, applyProfileImport, type Profile } from './profile-storage';
import { bindImageUpload } from './image-upload';

let editingId: string | null = null;

const profilesList = document.getElementById('profilesList');
const profileForm = document.getElementById('profileForm') as HTMLFormElement | null;
const profileFormTitle = document.getElementById('profileFormTitle');
const btnNewProfile = document.getElementById('btnNewProfile');
const btnCancelProfile = document.getElementById('btnCancelProfile');
const btnDeleteProfile = document.getElementById('btnDeleteProfile');
const pfColor = document.getElementById('pf_color') as HTMLInputElement | null;
const pfColorHex = document.getElementById('pf_color_hex');
const pfWebhookUrl = document.getElementById('pf_webhook_url') as HTMLInputElement | null;
const pfWebhookError = document.getElementById('pf_webhook_error');
const profileSearch = document.getElementById('profileSearch') as HTMLInputElement | null;
const categoryFilter = document.getElementById('categoryFilter') as HTMLSelectElement | null;
const profileCategories = document.getElementById('profileCategories') as HTMLDataListElement | null;
const profilesEmpty = document.getElementById('profilesEmpty');
const profileActiveBadge = document.getElementById('profileActiveBadge');
const btnExportAll = document.getElementById('btnExportAll');
const btnImportAll = document.getElementById('btnImportAll');
const importAllInput = document.getElementById('importAllInput') as HTMLInputElement | null;
const importProfileInput = document.getElementById('importProfileInput') as HTMLInputElement | null;
let importTargetId: string | null = null;

function downloadJson(data: unknown, filename: string) {
	const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, '\t')], { type: 'application/json' }));
	const a = document.createElement('a');
	a.href = url;
	a.download = filename;
	a.click();
	URL.revokeObjectURL(url);
}

async function readJsonFile(file: File): Promise<Profile[]> {
	try {
		return parseImportedProfiles(JSON.parse(await file.text()));
	} catch (e) {
		throw new Error(e instanceof SyntaxError ? 'El archivo no es un JSON valido.' : (e as Error).message);
	}
}

function refresh() {
	renderList();
	window.dispatchEvent(new Event('profiles-updated'));
}

function closeAllMenus() {
	document.querySelectorAll('.profile-menu-wrap').forEach(wrap => {
		wrap.querySelector('.profile-menu')?.classList.add('hidden');
		wrap.querySelector('.menu-btn')?.setAttribute('aria-expanded', 'false');
	});
}

document.addEventListener('click', (e) => {
	if (!(e.target as HTMLElement).closest('.profile-menu-wrap')) closeAllMenus();
});
document.addEventListener('keydown', (e) => {
	if (e.key === 'Escape') closeAllMenus();
});

function renderCategoryOptions() {
	const categories = [...new Set(loadProfiles().map(p => (p.category || '').trim()).filter(Boolean))].sort((a, b) => a.localeCompare(b));
	const selected = categoryFilter?.value || '';
	if (categoryFilter) {
		categoryFilter.innerHTML = `<option value="">Todas las categorías</option>` + categories.map(c => `<option value="${escapeHtml(c)}">${escapeHtml(c)}</option>`).join('');
		categoryFilter.value = categories.includes(selected) ? selected : '';
	}
	if (profileCategories) {
		profileCategories.innerHTML = categories.map(c => `<option value="${escapeHtml(c)}"></option>`).join('');
	}
}

function renderList() {
	const profiles = loadProfiles();
	const activeId = getActiveId();
	if (btnExportAll) btnExportAll.textContent = `Exportar todos (${profiles.length})`;
	renderCategoryOptions();
	if (!profilesList) return;
	profilesList.innerHTML = '';

	const query = (profileSearch?.value || '').trim().toLowerCase();
	const category = categoryFilter?.value || '';
	const visible = profiles.filter(p =>
		(!category || (p.category || '').trim() === category)
		&& (!query || `${p.name} ${p.username || ''} ${p.category || ''}`.toLowerCase().includes(query))
	);
	if (profilesEmpty) profilesEmpty.classList.toggle('hidden', visible.length > 0);

	visible.forEach(p => {
		const li = document.createElement('li');
		const isActive = p.id === activeId;
		li.className = `flex items-center gap-1 min-w-0 px-3 py-2.5 rounded-xl text-sm transition ${isActive ? 'bg-[#5865F2]/10 border border-[#5865F2]/20 text-[#5865F2] dark:text-[#a5b4fc] font-medium' : 'border border-transparent text-slate-700 dark:text-zinc-300 hover:bg-slate-50 dark:hover:bg-zinc-800'}`;
		li.innerHTML = `
			<span class="profile-name flex flex-1 items-center gap-2.5 min-w-0 cursor-pointer">
				<span class="inline-block shrink-0 w-2 h-2 rounded-full ${isActive ? 'bg-[#5865F2]' : 'bg-slate-300 dark:bg-zinc-600'}"></span>
				<span class="flex-1 truncate min-w-0">${escapeHtml(p.name)}</span>
				${p.category ? `<span class="shrink-0 rounded bg-slate-100 dark:bg-zinc-800 px-1.5 py-0.5 text-[10px] font-normal text-slate-500 dark:text-zinc-400 max-w-24 truncate">${escapeHtml(p.category)}</span>` : ''}
			</span>
			<div class="profile-menu-wrap relative shrink-0">
				<button type="button" class="menu-btn flex items-center justify-center w-7 h-7 rounded-md text-slate-400 hover:text-[#5865F2] transition" data-id="${p.id}" title="Opciones del perfil" aria-haspopup="menu" aria-expanded="false" aria-label="Opciones del perfil">
					<svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="5" r="1.8"/><circle cx="12" cy="12" r="1.8"/><circle cx="12" cy="19" r="1.8"/></svg>
				</button>
				<div class="profile-menu hidden absolute right-0 top-full z-30 mt-1 min-w-36 rounded-xl border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 py-1 shadow-lg" role="menu">
					<button type="button" class="export-btn block w-full text-left px-3 py-1.5 text-sm whitespace-nowrap text-slate-700 dark:text-zinc-200 hover:bg-[#5865F2]/10 hover:text-[#5865F2] dark:hover:text-[#a5b4fc]" data-id="${p.id}" role="menuitem">Exportar (JSON)</button>
					<button type="button" class="import-btn block w-full text-left px-3 py-1.5 text-sm whitespace-nowrap text-slate-700 dark:text-zinc-200 hover:bg-[#5865F2]/10 hover:text-[#5865F2] dark:hover:text-[#a5b4fc]" data-id="${p.id}" role="menuitem">Importar (JSON)</button>
					<button type="button" class="edit-btn block w-full text-left px-3 py-1.5 text-sm whitespace-nowrap text-slate-700 dark:text-zinc-200 hover:bg-[#5865F2]/10 hover:text-[#5865F2] dark:hover:text-[#a5b4fc]" data-id="${p.id}" role="menuitem">Editar</button>
					<button type="button" class="duplicate-btn block w-full text-left px-3 py-1.5 text-sm whitespace-nowrap text-slate-700 dark:text-zinc-200 hover:bg-[#5865F2]/10 hover:text-[#5865F2] dark:hover:text-[#a5b4fc]" data-id="${p.id}" role="menuitem">Duplicar</button>
				</div>
			</div>
		`;
		const nameEl = li.querySelector('.profile-name') as HTMLElement | null;
		if (nameEl) {
			nameEl.title = p.name;
			nameEl.addEventListener('click', () => {
				setActiveId(p.id);
				renderList();
				fillForm(p);
			});
		}
		li.querySelector('.menu-btn')?.addEventListener('click', (e) => {
			e.stopPropagation();
			const menu = li.querySelector('.profile-menu');
			const willOpen = menu?.classList.contains('hidden');
			closeAllMenus();
			if (willOpen) {
				menu?.classList.remove('hidden');
				li.querySelector('.menu-btn')?.setAttribute('aria-expanded', 'true');
			}
		});
		li.querySelector('.export-btn')?.addEventListener('click', (e) => {
			e.stopPropagation();
			closeAllMenus();
			if (!confirm('El JSON incluye la URL de este webhook en texto plano. Cualquiera con esa URL puede publicar en el canal. ¿Seguir y descargar?')) return;
			const slug = p.name.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || p.id;
			downloadJson(p, `${slug}.json`);
		});
		li.querySelector('.import-btn')?.addEventListener('click', (e) => {
			e.stopPropagation();
			closeAllMenus();
			importTargetId = p.id;
			importProfileInput?.click();
		});
		li.querySelector('.edit-btn')?.addEventListener('click', (e) => {
			e.stopPropagation();
			closeAllMenus();
			fillForm(p);
		});
		li.querySelector('.duplicate-btn')?.addEventListener('click', (e) => {
			e.stopPropagation();
			closeAllMenus();
			const profiles = loadProfiles();
			const copy: Profile = { ...p, id: generateId(), name: `${p.name} (copia)` };
			profiles.push(copy);
			saveProfiles(profiles);
			refresh();
			fillForm(copy);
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
		{ id: 'pf_category', key: 'category' },
	];
	fields.forEach(({ id, key }) => {
		const el = document.getElementById(id) as HTMLInputElement | null;
		if (el) el.value = (profile[key] as string) || '';
	});
	if (pfColor) pfColor.value = profile.color || '#5865F2';
	if (pfColorHex) pfColorHex.textContent = (profile.color || '#5865F2').toUpperCase();
	showWebhookError('');
	btnDeleteProfile?.classList.toggle('hidden', profile.id === 'default');
	profileActiveBadge?.classList.toggle('hidden', profile.id !== getActiveId());
}

function showWebhookError(msg: string) {
	if (!pfWebhookError) return;
	pfWebhookError.textContent = msg;
	pfWebhookError.classList.toggle('hidden', !msg);
	pfWebhookUrl?.classList.toggle('border-red-400', !!msg);
}

function resetForm() {
	editingId = null;
	profileForm?.reset();
	showWebhookError('');
	if (profileFormTitle) profileFormTitle.textContent = 'Crear perfil';
	const profileIdEl = document.getElementById('profileId') as HTMLInputElement | null;
	if (profileIdEl) profileIdEl.value = '';
	if (pfColor) pfColor.value = '#5865F2';
	if (pfColorHex) pfColorHex.textContent = '#5865F2';
	btnDeleteProfile?.classList.add('hidden');
	profileActiveBadge?.classList.add('hidden');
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
	if (pfColorHex && pfColor) pfColorHex.textContent = pfColor.value.toUpperCase();
});

window.addEventListener('theme-changed', renderList);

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

pfWebhookUrl?.addEventListener('input', () => showWebhookError(''));

profileForm?.addEventListener('submit', (e) => {
	e.preventDefault();
	const webhookUrl = getField('pf_webhook_url');
	if (webhookUrl && !isValidWebhookUrl(webhookUrl)) {
		showWebhookError('La URL no parece un webhook valido de Discord (https://discord.com/api/webhooks/...).');
		return;
	}
	showWebhookError('');
	const profiles = loadProfiles();
	const data = {
		name: getField('pf_name'),
		username: getField('pf_username'),
		webhook_url: webhookUrl,
		avatar_url: getField('pf_avatar_url'),
		footer_text: getField('pf_footer_text'),
		footer_icon_url: getField('pf_footer_icon_url'),
		category: getField('pf_category'),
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

btnExportAll?.addEventListener('click', () => {
	if (!confirm('El JSON incluye las URLs de tus webhooks en texto plano. Cualquiera con una de esas URLs puede publicar en ese canal. ¿Seguir y descargar el respaldo?')) return;
	const stamp = new Date().toISOString().slice(0, 10);
	downloadJson(loadProfiles(), `discord-perfiles-${stamp}.json`);
});

btnImportAll?.addEventListener('click', () => importAllInput?.click());

importAllInput?.addEventListener('change', async () => {
	const file = importAllInput.files?.[0];
	importAllInput.value = '';
	if (!file) return;
	try {
		const imported = await readJsonFile(file);
		saveProfiles(mergeImportedProfiles(loadProfiles(), imported));
		resetForm();
		refresh();
	} catch (e) {
		alert(`No se pudo importar: ${(e as Error).message}`);
	}
});

importProfileInput?.addEventListener('change', async () => {
	const file = importProfileInput.files?.[0];
	importProfileInput.value = '';
	if (!file || !importTargetId) return;
	try {
		const [imported] = await readJsonFile(file);
		const profiles = applyProfileImport(loadProfiles(), importTargetId, imported);
		saveProfiles(profiles);
		const updated = profiles.find(p => p.id === importTargetId);
		if (updated && editingId === importTargetId) fillForm(updated);
		refresh();
	} catch (e) {
		alert(`No se pudo importar: ${(e as Error).message}`);
	} finally {
		importTargetId = null;
	}
});

profileSearch?.addEventListener('input', renderList);
categoryFilter?.addEventListener('change', renderList);

bindImageUpload('pf_avatar_url', 'pf_avatar_file', 'pf_avatar_status');
bindImageUpload('pf_footer_icon_url', 'pf_footer_icon_file', 'pf_footer_icon_status');

renderList();
