const tabs = document.querySelectorAll('.tab-btn');
const sendTab = document.getElementById('sendTab');
const profilesTab = document.getElementById('profilesTab');

function activateTab(name: string) {
	tabs.forEach(t => {
		const btn = t as HTMLButtonElement;
		const isActive = btn.dataset.tab === name;
		btn.classList.toggle('text-indigo-600', isActive);
		btn.classList.toggle('border-indigo-600', isActive);
		btn.classList.toggle('text-gray-500', !isActive);
		btn.classList.toggle('border-transparent', !isActive);
		btn.classList.toggle('hover:text-gray-700', !isActive);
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
