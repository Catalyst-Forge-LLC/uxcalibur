// Drag the sword out of the stone and the screen beside it improves: shape, refine, hone.
// The page is complete without this file. It opens with the sword drawn and the screen finished.
const stage = document.querySelector('.stage');
const pull = stage?.querySelector('.pull input');
if (pull) {
	const texts = [...stage.querySelectorAll('[data-cut-text]')];
	const draw = () => {
		const value = Number(pull.value);
		const cut = String(value < 0.5 ? 0 : value < 1.5 ? 1 : value < 2.5 ? 2 : 3);
		stage.style.setProperty('--drawn', (value / 3).toFixed(3));
		if (stage.dataset.cut === cut) return;
		stage.dataset.cut = cut;
		for (const text of texts) text.hidden = text.dataset.cutText !== cut;
		pull.setAttribute('aria-valuetext', texts[cut].querySelector('b').textContent);
	};
	pull.addEventListener('input', () => { touched = true; draw(); });
	let touched = false;
	// Put the sword back once, then draw it when the demo comes into view.
	if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
		pull.value = 0;
		draw();
		new IntersectionObserver((entries, observer) => {
			if (!entries.some((entry) => entry.isIntersecting)) return;
			observer.disconnect();
			const start = performance.now() + 700;
			const step = (now) => {
				if (touched) return;
				const t = Math.min(1, Math.max(0, (now - start) / 3200));
				pull.value = 3 * (t * t * (3 - 2 * t));
				draw();
				if (t < 1) requestAnimationFrame(step);
			};
			requestAnimationFrame(step);
		}, { threshold: 0.45 }).observe(stage.querySelector('.draw'));
	}
}
