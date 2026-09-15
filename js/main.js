import { initI18n, setLanguage } from './i18n.js';
import { state } from './state.js';

document.addEventListener('DOMContentLoaded', async () => {
	await initI18n();

	const btn = document.getElementById('lang-toggle');
	const btnNextLang = document.getElementById('lang-switch-to');

	if (btnNextLang) {
		const nextLang = state.nextLang || 'ru';
		btnNextLang.textContent = nextLang.toUpperCase();
	}

	if (btn) {
		btn.addEventListener('click', async () => {
			await setLanguage(state.nextLang);
			btnNextLang.textContent = state.nextLang.toUpperCase();
		});
	}
});
