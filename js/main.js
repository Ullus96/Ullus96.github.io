import { initAnimations } from './animations.js';
import { initI18n, setLanguage } from './i18n.js';
import { state } from './state.js';
import { getZero } from './utils.js';
import { ProjectGallery } from './gallery.js';

document.addEventListener('DOMContentLoaded', async () => {
	// I18n
	await initI18n();
	initAnimations();
	new ProjectGallery();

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

	// Projects
	const projectBtns = document.querySelectorAll('.projects__item-btn');
	let activeBtn = document.querySelector('.projects__item-btn--active');
	document.querySelector('.projects__counter--total').textContent = getZero(
		projectBtns.length,
	);
	let currentCounter = document.querySelector('.projects__counter--current');

	const projectElements = document.querySelectorAll(
		'article.projects__right-col-main',
	);
	let activeProject = document.querySelector(
		'.projects__right-col-main--active',
	);

	const breadcrumbsTitle = document.querySelector(
		'.projects__breadcrumbs-project',
	);
	const stackLine = document.querySelector('.projects__tech-stack');

	const projectStack = {
		fleet: ['', ''],
		enlisted: ['Vue 3', 'VueX', 'TypeScript', 'SCSS', 'Firestore'],
		odesskino: ['Vue 3', 'VueX', 'Vuetify', 'TypeScript', 'html2canvas'],
		pf: ['Vue 3', 'SCSS'],
		habitica: ['JavaScript', 'Manifest V3', 'REST API', 'CSS'],
	};

	projectBtns.forEach((btn, btnIndex) => {
		const id = btn.getAttribute('data-id');
		console.log();

		btn.addEventListener('click', () => {
			if (activeBtn !== btn) {
				activeBtn.classList.remove('projects__item-btn--active');
				activeProject.classList.remove('projects__right-col-main--active');
			}

			btn.classList.add('projects__item-btn--active');
			activeBtn = btn;

			projectElements[btnIndex].classList.add(
				'projects__right-col-main--active',
			);
			activeProject = projectElements[btnIndex];

			currentCounter.textContent = getZero(btnIndex + 1);
			breadcrumbsTitle.textContent = btn.textContent;
			breadcrumbsTitle.setAttribute('data-i18n', btn.getAttribute('data-i18n'));
			stackLine.textContent = `[${projectStack[id].join(' // ')}]`;

			// Добавляем window.location.hash?
			// hashchange событие?
			// Мб в state закинуть текущий активный элемент? И через него добавлять window.location.hash и hashchange
			// С галереей как работаем? Новые файлы каждый раз монтируем? Думаю, да.
		});
	});
});
