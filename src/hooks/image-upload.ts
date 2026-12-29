/** Al elegir un archivo, lo sube a /api/upload-image y rellena el campo URL con la direccion publica. */
export function bindImageUpload(urlId: string, fileId: string, statusId: string) {
	const urlEl = document.getElementById(urlId) as HTMLInputElement | null;
	const fileEl = document.getElementById(fileId) as HTMLInputElement | null;
	const statusEl = document.getElementById(statusId) as HTMLElement | null;
	if (!urlEl || !fileEl) return;

	const setStatus = (text: string, kind: 'info' | 'ok' | 'error') => {
		if (!statusEl) return;
		statusEl.textContent = text;
		statusEl.className = `mt-1 text-xs ${kind === 'ok' ? 'text-green-600' : kind === 'error' ? 'text-red-600' : 'text-gray-400'}`;
	};

	fileEl.addEventListener('change', async () => {
		const file = fileEl.files?.[0];
		if (!file) return;
		setStatus('Subiendo imagen...', 'info');
		try {
			const fd = new FormData();
			fd.append('file', file);
			const res = await fetch('/api/upload-image', { method: 'POST', body: fd });
			const data = await res.json().catch(() => ({} as { url?: string; error?: string }));
			if (!res.ok || !data.url) throw new Error(data.error || 'Error desconocido.');
			urlEl.value = data.url;
			urlEl.dispatchEvent(new Event('input', { bubbles: true }));
			setStatus('Imagen subida.', 'ok');
		} catch (e) {
			setStatus(`No se pudo subir: ${(e as Error).message}`, 'error');
		} finally {
			fileEl.value = '';
		}
	});
}
