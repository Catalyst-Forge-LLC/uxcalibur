// Drag the sword out of the stone and the screen beside it improves: shape, refine, hone.
// The page is complete without this file. It opens with the sword drawn and the screen finished.
const stage = document.querySelector('.stage');
const pull = stage?.querySelector('.pull input');
if (pull) {
	const names = ['As it is', 'Shape', 'Refine', 'Hone'];
	const buttons = [...stage.querySelectorAll('[data-stage]')];
	const texts = [...stage.querySelectorAll('[data-cut-text]')];
	const draw = () => {
		const value = Number(pull.value);
		const cut = String(value < 0.5 ? 0 : value < 1.5 ? 1 : value < 2.5 ? 2 : 3);
		stage.style.setProperty('--drawn', (value / 3).toFixed(3));
		// Fully out of the stone: the gleam plays each time it comes free.
		stage.toggleAttribute('data-free', value > 2.97);
		if (stage.dataset.cut === cut) return;
		stage.dataset.cut = cut;
		for (const text of texts) text.hidden = text.dataset.cutText !== cut;
		for (const button of buttons) {
			button.setAttribute('aria-pressed', String(button.dataset.stage === cut));
			button.classList.toggle('done', button.dataset.stage < cut);
		}
		pull.setAttribute('aria-valuetext', names[cut]);
	};
	const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
	let run = 0; // Each new move cancels the one before it.
	const glide = (to, ms, wait = 0) => {
		const id = ++run, from = Number(pull.value), start = performance.now() + wait;
		const step = (now) => {
			if (id !== run) return;
			const t = still ? 1 : Math.min(1, Math.max(0, (now - start) / ms));
			pull.value = from + (to - from) * (t * t * (3 - 2 * t));
			draw();
			if (t < 1) requestAnimationFrame(step);
		};
		requestAnimationFrame(step);
	};
	pull.addEventListener('input', () => { run++; draw(); });
	for (const button of buttons) button.addEventListener('click', () => glide(Number(button.dataset.stage), 700));
	// Put the sword back once, then draw it when the demo comes into view.
	if (!still && 'IntersectionObserver' in window) {
		pull.value = 0;
		draw();
		new IntersectionObserver((entries, observer) => {
			if (!entries.some((entry) => entry.isIntersecting)) return;
			observer.disconnect();
			if (run === 0) glide(3, 3200, 700);
		}, { threshold: 0.45 }).observe(stage.querySelector('.draw'));
	}
}
