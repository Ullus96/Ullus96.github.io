import { initI18n, setLanguage } from './i18n.js';

document.addEventListener('DOMContentLoaded', async () => {
	await initI18n();

	const btn = document.getElementById('lang-toggle');
	const btnText = document.getElementById('lang-switch-to');
	if (btnText) {
		const current = localStorage.getItem('app_lang') || 'ru';
		btnText.textContent = current.toUpperCase();
	}

	if (btn) {
		btn.addEventListener('click', async () => {
			const current = localStorage.getItem('app_lang') || 'ru';
			const next = current === 'ru' ? 'en' : 'ru';
			await setLanguage(next);
			btnText.textContent = current.toUpperCase();
		});
	}
});
