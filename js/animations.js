export function initAnimations() {
	gsap.from('h2', {
		duration: 1,
		y: -50,
		opacity: 0,
		ease: 'power2.out',
	});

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
}
