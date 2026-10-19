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
		fleet: ['Vue 3', 'TypeScript', 'Pinia', 'Vuetify', 'Socket.io'],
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

	// == at 102/encode
	function decodeArray(encodedArray) {
		const len = encodedArray.length;
		const result = new Array(len);

		let left = 0;
		let right = len - 1;

		for (let i = 0; i < len; i++) {
			if (i % 2 === 0) {
				result[left++] = encodedArray[i];
			} else {
				result[right--] = encodedArray[i];
			}
		}

		return result.join('');
	}

	const obsOptions = {
		root: null,
		rootMargin: '50px 0px 0px 0px',
		threshold: 0,
	};

	const obsCallback = (entries, observer) => {
		// TODO: добавить ссылки на HH и CV
		// prettier-ignore
		const contacts = {
			tg: {
				text: ['u', 'v', 'l', 'e', 'l', 'd', 'u', '_', 's'],
				link: ["h","v","t","e","t","d","p","_","s","s",":","u","/","l","/","l","t","u",".","/","m","e"],
			},
			git: {
				text: ["U","6","l","9","l","s","u"],
				link: ["h","6","t","9","t","s","p","u","s","l",":","l","/","U","/","/","g","m","i","o","t","c","h",".","u","b"]
			},
			hh: {
				link: ['#'],
			},
			mail: {
				text: ["u","u","l","r","l",".","u","a","s","y",".","@","d","v","e"],
				mail: ["u","u","l","r","l",".","u","a","s","y",".","@","d","v","e"]
			},
			cv: {
				link: ['#'],
			},
		}

		entries.forEach((entry) => {
			if (entry.isIntersecting) {
				const container = entry.target;
				const texts = container.querySelectorAll('[data-text]');
				const links = container.querySelectorAll('[data-link]');
				const mails = container.querySelectorAll('[data-mail]');

				texts.forEach((element) => {
					const id = element.dataset.text;
					element.textContent = decodeArray(contacts[id].text);
				});

				links.forEach((element) => {
					const id = element.dataset.link;
					element.href = decodeArray(contacts[id].link);
				});

				mails.forEach((element) => {
					const id = element.dataset.mail;
					element.addEventListener('click', () => {
						navigator.clipboard
							.writeText(decodeArray(contacts[id].mail))
							.then(() => {
								element.textContent = '✓ [СКОПИРОВАНО]';
								element.disabled = !element.disabled;
							})
							.then(
								setTimeout(() => {
									element.textContent = '[СКОПИРОВАТЬ]';
									element.disabled = !element.disabled;
								}, 3500),
							);
					});
				});

				observer.unobserve(container);
			}
		});
	};

	const observer = new IntersectionObserver(obsCallback, obsOptions);
	const target = document.querySelector('.contact__container');

	if (target) {
		observer.observe(target);
	}

	// Burger
	const burgerBtn = document.getElementById('burger-btn');
	const headerMenu = document.getElementById('header-menu');
	const navLinks = document.querySelectorAll('.nav__link');

	const toggleMenu = () => {
		if (!burgerBtn || !headerMenu) return;
		const isOpen = burgerBtn.classList.toggle('header__burger--active');
		headerMenu.classList.toggle('header__menu--active', isOpen);
		burgerBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');

		document.body.style.overflow = isOpen ? 'hidden' : '';
	};

	const closeMenu = () => {
		if (!burgerBtn || !headerMenu) return;
		burgerBtn.classList.remove('header__burger--active');
		headerMenu.classList.remove('header__menu--active');
		burgerBtn.setAttribute('aria-expanded', 'false');
		document.body.style.overflow = '';
	};

	if (burgerBtn && headerMenu) {
		burgerBtn.addEventListener('click', toggleMenu);

		navLinks.forEach((link) => {
			link.addEventListener('click', closeMenu);
		});

		document.addEventListener('click', (e) => {
			const isTargetInsideMenu = headerMenu.contains(e.target);
			const isTargetBurger = burgerBtn.contains(e.target);
			const isMenuOpen = headerMenu.classList.contains('header__menu--active');

			if (!isTargetInsideMenu && !isTargetBurger && isMenuOpen) {
				closeMenu();
			}
		});

		document.addEventListener('keydown', (e) => {
			if (
				e.key === 'Escape' &&
				headerMenu.classList.contains('header__menu--active')
			) {
				closeMenu();
			}
		});
	}
});
