export const STORAGE_KEY = 'discord_profiles';
export const ACTIVE_KEY = 'discord_active_profile';

export interface Profile {
	id: string;
	name: string;
	username: string;
	webhook_url: string;
	avatar_url: string;
	footer_text: string;
	footer_icon_url: string;
	color: string;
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
