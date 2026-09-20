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

	projectBtns.forEach((btn) => {
		btn.addEventListener('click', () => {
			const id = btn.getAttribute('data-id');
			setActiveProject(id);
			history.pushState(null, '', `#${id}`);
		});
	});

	function setActiveProject(id) {
		const btn = document.querySelector(`.projects__item-btn[data-id="${id}"]`);
		if (!btn) return;

		const btnIndex = Array.from(projectBtns).indexOf(btn);
		const targetProject = projectElements[btnIndex];

		if (!targetProject) return;

		if (activeBtn) activeBtn.classList.remove('projects__item-btn--active');
		if (activeProject)
			activeProject.classList.remove('projects__right-col-main--active');

		btn.classList.add('projects__item-btn--active');
		activeBtn = btn;

		targetProject.classList.add('projects__right-col-main--active');
		activeProject = targetProject;

		currentCounter.textContent = getZero(btnIndex + 1);
		breadcrumbsTitle.textContent = btn.textContent;
		breadcrumbsTitle.setAttribute(
			'data-i18n',
			btn.getAttribute('data-i18n') || '',
		);

		if (projectStack[id]) {
			stackLine.textContent = `[${projectStack[id].join(' // ')}]`;
		}
	}

	function scrollToProjects() {
		const target = document.getElementById('projects');
		if (!target) return;

		const remInPx = parseFloat(
			getComputedStyle(document.documentElement).fontSize,
		);
		const offsetPx = 9.4 * remInPx;

		const elementPosition = target.getBoundingClientRect().top + window.scrollY;
		const offsetPosition = elementPosition - offsetPx;

		window.scrollTo({
			top: offsetPosition,
			behavior: 'smooth',
		});
	}

	function initFromHash() {
		const idFromHash = window.location.hash.substring(1);

		if (idFromHash && idFromHash in projectStack) {
			setActiveProject(idFromHash);

			requestAnimationFrame(() => {
				scrollToProjects();
			});
		}
	}

	initFromHash();
	window.addEventListener('popstate', initFromHash);
});
