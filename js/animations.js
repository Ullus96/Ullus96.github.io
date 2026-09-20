import { TextScramble } from './textScramble.js';

export function initAnimations() {
	gsap.registerPlugin(ScrollTrigger);

	// Headers
	const sectionHeaders = document.querySelectorAll('h2');

	sectionHeaders.forEach((entry) => {
		gsap.from(entry, {
			x: -50,
			opacity: 0,
			duration: 0.5,
			ease: 'power2.out',
			scrollTrigger: {
				trigger: entry,
				start: 'top 90%',
				end: 'bottom 75%',
				// markers: true,
				// scrub: true,
			},
		});
	});

	// Logo - magneto
	const logo = document.querySelector('.hero__logo');

	function activateMagneto(event) {
		let boundBox = logo.getBoundingClientRect();
		const magnetoStrength = 40;

		let newX = (event.clientX - boundBox.left) / logo.offsetWidth - 0.5;
		let newY = (event.clientY - boundBox.top) / logo.offsetHeight - 0.5;

		gsap.to(logo, {
			duration: 1,
			x: newX * magnetoStrength,
			y: newY * magnetoStrength,
			ease: Power4.easeOut,
		});
	}

	function resetMagneto(event) {
		gsap.to(logo, {
			duration: 1,
			x: 0,
			y: 0,
			ease: Elastic.easeOut,
		});
	}

	logo.addEventListener('mousemove', activateMagneto);
	logo.addEventListener('mouseleave', resetMagneto);

	// Scramble Text
	const combinedChars =
		'█▓▒░░░■□▪▫▲△▼▽◆◇◈░▒▓░▒░▒▒▓❖⊕⊗§¶¤‡†!<>-_\\/[]{}—=+*^?#_';
	const words = [
		'TRANQUILO',
		'SILENCIO',
		'LÓGICA',
		'MENTE',
		'FUTURO',
		'txssxrct_',
		'NÚCLEO',
		'TIERRA',
		'TIEMPO',
		'EQUILIBRIO',
	];

	const el = document.querySelector('#scramble-text');
	const fx = new TextScramble(el, combinedChars);

	const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

	async function startScrambleLoop() {
		let index = 0;
		while (true) {
			// Случайная задержка от 2.5 до 8 секунд
			const delay = Math.floor(Math.random() * (8000 - 2500 + 1)) + 2500;

			await sleep(delay);
			index = (index + 1) % words.length;
			await fx.setText(words[index]);
		}
	}

	startScrambleLoop();
}
