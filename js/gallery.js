// ========== CONFIG ==========
// сколько картинок у каждого проекта
const GALLERY_CONFIG = {
	enlisted: 5,
	// project2: 4,
	// project3: 6,
	// project4: 3,
	// project5: 3,
};

// ========== GALLERY ==========
export class ProjectGallery {
	constructor() {
		this.modal = document.getElementById('gallery-modal');
		this.picture = this.modal.querySelector('.gallery-modal__picture');
		this.currentEl = this.modal.querySelector('.gallery-modal__current');
		this.totalEl = this.modal.querySelector('.gallery-modal__total');
		this.prevBtn = this.modal.querySelector('.gallery-modal__nav--prev');
		this.nextBtn = this.modal.querySelector('.gallery-modal__nav--next');

		this.currentProject = null;
		this.currentIndex = 0;
		this.total = 0;

		this.init();
	}

	init() {
		this.modal.querySelectorAll('[data-close-gallery]').forEach((el) => {
			el.addEventListener('click', () => this.close());
		});

		this.prevBtn.addEventListener('click', () => this.prev());
		this.nextBtn.addEventListener('click', () => this.next());

		document.addEventListener('keydown', (e) => {
			if (!this.modal.open) return;
			if (e.key === 'Escape') this.close();
			if (e.key === 'ArrowLeft') this.prev();
			if (e.key === 'ArrowRight') this.next();
		});

		document.querySelectorAll('article[id]').forEach((article) => {
			const id = article.id;
			if (GALLERY_CONFIG[id]) {
				this.initProjectGallery(article, id);
			}
		});
	}

	initProjectGallery(article, projectId) {
		const total = GALLERY_CONFIG[projectId];
		const mainBtn = article.querySelector('.projects__gallery-screen');
		const circlesWrapper = article.querySelector(
			'.projects__buttons-circles-wrapper',
		);
		const prevControl = article
			.querySelector('.project__buttons--prev')
			?.closest('button');
		const nextControl = article
			.querySelector('.project__buttons--next')
			?.closest('button');

		circlesWrapper.innerHTML = '';

		for (let i = 1; i <= total; i++) {
			const btn = document.createElement('button');
			btn.className = 'project__buttons-control-wrapper';
			btn.type = 'button';
			btn.innerHTML = `
        <div class="project__buttons-control-text ${i === 1 ? 'project__buttons-control-text--active' : ''}">
          ${i}
        </div>
        <div class="project__buttons-control-button-wrapper">
          <div class="project__buttons-control-rect"></div>
        </div>
      `;

			btn.addEventListener('click', () => {
				this.setActiveButton(article, i);
				this.updatePreview(article, projectId, i);
			});

			circlesWrapper.appendChild(btn);
		}

		mainBtn.addEventListener('click', () => {
			const activeNum = article.querySelector(
				'.project__buttons-control-text--active',
			);
			const startIndex = activeNum ? parseInt(activeNum.textContent) : 1;
			this.open(projectId, startIndex);
		});

		if (prevControl) {
			prevControl.addEventListener('click', () => {
				const current = this.getCurrentIndex(article);
				const newIndex = current <= 1 ? total : current - 1;
				this.setActiveButton(article, newIndex);
				this.updatePreview(article, projectId, newIndex);
			});
		}

		if (nextControl) {
			nextControl.addEventListener('click', () => {
				const current = this.getCurrentIndex(article);
				const newIndex = current >= total ? 1 : current + 1;
				this.setActiveButton(article, newIndex);
				this.updatePreview(article, projectId, newIndex);
			});
		}

		this.updatePreview(article, projectId, 1);
	}

	getCurrentIndex(article) {
		const active = article.querySelector(
			'.project__buttons-control-text--active',
		);
		return active ? parseInt(active.textContent) : 1;
	}

	setActiveButton(article, index) {
		article.querySelectorAll('.project__buttons-control-text').forEach((el) => {
			el.classList.remove('project__buttons-control-text--active');
		});
		const target = [
			...article.querySelectorAll('.project__buttons-control-text'),
		].find((el) => el.textContent.trim() === String(index));
		if (target) target.classList.add('project__buttons-control-text--active');
	}

	updatePreview(article, projectId, index) {
		const picture = article.querySelector('.projects__gallery-picture');
		if (!picture) return;

		const sources = picture.querySelectorAll('source');
		const img = picture.querySelector('img');
		if (!sources.length || !img) return;

		const base = `./assets/projects/${projectId}/${projectId}-${index}`;

		const applyImage = () => {
			sources[0].srcset = `${base}.avif`;
			sources[1].srcset = `${base}.webp`;
			img.src = `${base}.jpg`;
			img.alt = `Скриншот ${projectId} ${index}`;
		};

		gsap
			.timeline()
			.add(() => applyImage())
			.to(picture, {
				opacity: 0.15,
				filter: 'brightness(0.3) saturate(2) hue-rotate(90deg)',
				duration: 0.07,
				ease: 'power1.in',
			})
			.to(picture, {
				opacity: 1,
				filter: 'none',
				duration: 0.12,
				ease: 'power2.out',
			});
	}

	// ========== MODAL ==========
	open(projectId, startIndex = 1) {
		this.currentProject = projectId;
		this.total = GALLERY_CONFIG[projectId];
		this.currentIndex = startIndex;

		this.totalEl.textContent = this.total;
		this.renderImage();
		this.modal.showModal();
		document.body.style.overflow = 'hidden';
	}

	close() {
		this.modal.close();
		document.body.style.overflow = '';
	}

	prev() {
		this.currentIndex =
			this.currentIndex <= 1 ? this.total : this.currentIndex - 1;
		this.renderImage();
	}

	next() {
		this.currentIndex =
			this.currentIndex >= this.total ? 1 : this.currentIndex + 1;
		this.renderImage();
	}

	renderImage() {
		const { currentProject, currentIndex } = this;
		const base = `./assets/projects/${currentProject}/${currentProject}-${currentIndex}`;

		this.picture.innerHTML = `
      <source srcset="${base}.avif" type="image/avif" />
      <source srcset="${base}.webp" type="image/webp" />
      <img 
        src="${base}.jpg" 
        alt="Скриншот ${currentProject} ${currentIndex}" 
        class="gallery-modal__img"
      />
    `;

		this.currentEl.textContent = currentIndex;
	}
}
