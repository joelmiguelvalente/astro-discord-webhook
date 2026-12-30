const tabs = document.querySelectorAll('.tab-btn');
const sendTab = document.getElementById('sendTab');
const profilesTab = document.getElementById('profilesTab');

function activateTab(name: string) {
	tabs.forEach(t => {
		const btn = t as HTMLButtonElement;
		const isActive = btn.dataset.tab === name;
		btn.classList.toggle('bg-white', isActive);
		btn.classList.toggle('dark:bg-zinc-900', isActive);
		btn.classList.toggle('text-[#5865F2]', isActive);
		btn.classList.toggle('shadow-sm', isActive);
		btn.classList.toggle('text-slate-600', !isActive);
		btn.classList.toggle('dark:text-zinc-400', !isActive);
		btn.classList.toggle('hover:text-slate-900', !isActive);
		btn.classList.toggle('dark:hover:text-zinc-100', !isActive);
	});
	sendTab?.classList.toggle('hidden', name !== 'send');
	profilesTab?.classList.toggle('hidden', name !== 'profiles');
	localStorage.setItem('discord_active_tab', name);
}

tabs.forEach(t => {
	t.addEventListener('click', () => activateTab((t as HTMLButtonElement).dataset.tab || 'send'));
});

const savedTab = localStorage.getItem('discord_active_tab');
activateTab(savedTab === 'profiles' ? 'profiles' : 'send');

// Tema claro / oscuro
const btnTheme = document.getElementById('btnTheme');
const moon = document.getElementById('themeMoon');
const sun = document.getElementById('themeSun');

function applyTheme(dark: boolean) {
	document.documentElement.classList.toggle('dark', dark);
	moon?.classList.toggle('hidden', dark);
	sun?.classList.toggle('hidden', !dark);
	localStorage.setItem('discord_theme', dark ? 'dark' : 'light');
	window.dispatchEvent(new Event('theme-changed'));
}

applyTheme(document.documentElement.classList.contains('dark'));
btnTheme?.addEventListener('click', () => applyTheme(!document.documentElement.classList.contains('dark')));
