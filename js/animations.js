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
}
