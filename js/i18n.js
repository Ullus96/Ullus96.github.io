function getBrowserLanguage() {
	const lang = (navigator.language || navigator.userLanguage || 'en').slice(
		0,
		2,
	);
	return ['ru', 'en'].includes(lang) ? lang : 'en';
}

export async function initI18n() {
	const currentLang = localStorage.getItem('app_lang') || getBrowserLanguage();
	await setLanguage(currentLang);
}

export async function setLanguage(lang) {
	try {
		const response = await fetch(`./locales/${lang}.json`);
		const translations = await response.json();

		document.querySelectorAll('[data-i18n]').forEach((el) => {
			const key = el.getAttribute('data-i18n');
			if (translations[key]) {
				el.innerHTML = translations[key];
			}
		});

		localStorage.setItem('app_lang', lang);
		document.documentElement.lang = lang;
	} catch (err) {
		console.error(`Ошибка загрузки локализации (${lang}):`, err);
	}
}
