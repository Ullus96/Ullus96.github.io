import { getBrowserLanguage } from './i18n.js';

export const state = new Proxy(
	{
		lang: localStorage.getItem('app_lang') || getBrowserLanguage(),
		nextLang: 'ru',
	},
	{
		set: (target, property, newVal) => {
			if (property === 'lang') {
				const nextLang = newVal === 'en' ? 'ru' : 'en';
				target.nextLang = nextLang;
				return true;
			}
		},
	},
);
