export const STORAGE_KEY = 'discord_profiles';
export const ACTIVE_KEY = 'discord_active_profile';

/** Validacion basica de la URL de un webhook de Discord. */
export function isValidWebhookUrl(value: string): boolean {
	try {
		const url = new URL(value);
		return (url.hostname === 'discord.com' || url.hostname === 'canary.discord.com' || url.hostname === 'ptb.discord.com')
			&& /^\/api(\/v\d+)?\/webhooks\/\d+\/[A-Za-z0-9_-]+$/.test(url.pathname.replace(/\/$/, ''))
			&& (url.protocol === 'https:' || url.protocol === 'http:');
	} catch {
		return false;
	}
}

export interface Profile {
	id: string;
	name: string;
	username: string;
	webhook_url: string;
	avatar_url: string;
	footer_text: string;
	footer_icon_url: string;
	color: string;
	category?: string;
}

export const DEFAULT_PROFILE: Profile = {
	id: 'default',
	name: 'Por defecto',
	username: 'Bot',
	webhook_url: '',
	avatar_url: 'https://i.imgur.com/AfFp7pu.png',
	footer_text: 'ZCode',
	footer_icon_url: 'https://i.imgur.com/ft7aM0n.png',
	color: '#5865F2',
};

export function loadProfiles(): Profile[] {
	try {
		const raw = localStorage.getItem(STORAGE_KEY);
		if (!raw) return [DEFAULT_PROFILE];
		const parsed = JSON.parse(raw);
		if (!Array.isArray(parsed) || parsed.length === 0) return [DEFAULT_PROFILE];
		const hasDefault = parsed.some((p: Profile) => p.id === 'default');
		if (!hasDefault) parsed.unshift(DEFAULT_PROFILE);
		return parsed;
	} catch {
		return [DEFAULT_PROFILE];
	}
}

export function saveProfiles(profiles: Profile[]): void {
	localStorage.setItem(STORAGE_KEY, JSON.stringify(profiles));
}

export function getActiveId(): string {
	return localStorage.getItem(ACTIVE_KEY) || 'default';
}

export function setActiveId(id: string): void {
	localStorage.setItem(ACTIVE_KEY, id);
}

export function getActiveProfile(): Profile {
	const profiles = loadProfiles();
	const activeId = getActiveId();
	return profiles.find(p => p.id === activeId) || DEFAULT_PROFILE;
}

export function generateId(): string {
	return 'p_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
}

const STRING_FIELDS = ['name', 'username', 'webhook_url', 'avatar_url', 'footer_text', 'footer_icon_url', 'category'] as const;

function normalizeProfile(raw: unknown): Profile {
	if (!raw || typeof raw !== 'object' || Array.isArray(raw)) {
		throw new Error('Cada perfil debe ser un objeto JSON.');
	}
	const obj = raw as Record<string, unknown>;
	const profile = { id: '', name: '', username: '', webhook_url: '', avatar_url: '', footer_text: '', footer_icon_url: '', color: '#5865F2', category: '' } as Profile;
	for (const field of STRING_FIELDS) {
		profile[field] = typeof obj[field] === 'string' ? obj[field].trim() : '';
	}
	if (!profile.name) profile.name = 'Perfil importado';
	if (typeof obj.id === 'string' && /^[A-Za-z0-9_-]+$/.test(obj.id.trim())) {
		profile.id = obj.id.trim();
	}
	if (typeof obj.color === 'string' && /^#[0-9a-fA-F]{6}$/.test(obj.color.trim())) {
		profile.color = obj.color.trim();
	}
	return profile;
}

/** Acepta un perfil suelto, un array de perfiles o { profiles: [...] }. */
export function parseImportedProfiles(data: unknown): Profile[] {
	const list = Array.isArray(data) ? data : (data && typeof data === 'object' && Array.isArray((data as Record<string, unknown>).profiles) ? (data as Record<string, unknown>).profiles as unknown[] : [data]);
	if (list.length === 0) throw new Error('El archivo no contiene perfiles.');
	return list.map(normalizeProfile);
}

/** Import global: no borra nada. El default se restaura; un id repetido entra como perfil nuevo. */
export function mergeImportedProfiles(existing: Profile[], imported: Profile[]): Profile[] {
	const result = [...existing];
	if (!result.some(p => p.id === 'default')) result.unshift({ ...DEFAULT_PROFILE });
	for (const profile of imported) {
		if (profile.id === 'default') {
			const idx = result.findIndex(p => p.id === 'default');
			result[idx] = { ...result[idx], ...profile, id: 'default' };
		} else {
			const id = !profile.id || result.some(p => p.id === profile.id) ? generateId() : profile.id;
			result.push({ ...profile, id });
		}
	}
	return result;
}

/** Import de un perfil: reemplaza sus campos, conservando el id destino (p. ej. 'default'). */
export function applyProfileImport(existing: Profile[], targetId: string, imported: Profile): Profile[] {
	return existing.map(p => p.id === targetId ? { ...p, ...imported, id: targetId } : p);
}
