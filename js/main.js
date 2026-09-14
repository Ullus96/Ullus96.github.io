import { initI18n, setLanguage } from './i18n.js';

document.addEventListener('DOMContentLoaded', async () => {
	await initI18n();

	const btn = document.getElementById('lang-toggle');
	const btnText = document.getElementById('lang-switch-to');
	if (btn) {
		btn.addEventListener('click', async () => {
			const current = localStorage.getItem('app_lang') || 'ru';
			const next = current === 'ru' ? 'en' : 'ru';
			await setLanguage(next);
			console.log(btn);
			btnText.textContent = current.toUpperCase();
		});
	}
});
