// Counts visits to slipwatch.app with Cloudflare Web Analytics: no cookies, totals only (since 22 Dec 2026).
// UK law lets a website count visits without a consent box if it tells its visitors and lets them say no. The privacy
// page does both, under "Counting visits": change its words and this file together.
(() => {
	// Names slipwatch.app in the company's Cloudflare account. It's in every page's code, so it's no secret.
	const TOKEN = 'd8333b05e50d4ae8ac1e552698343bbc';
	// What the visitor's browser remembers after "Don't count my visits".
	const KEY = 'slipwatch-count';

	let no = false;
	// A browser can ask every website not to track its owner: that's a no, too. And a browser that keeps nothing for this
	// website couldn't remember a no, so there nothing is counted.
	let never = navigator.globalPrivacyControl === true || navigator.doNotTrack === '1';
	try {
		no = localStorage.getItem(KEY) === 'no';
	} catch {
		never = true;
	}

	// The privacy page's button. The page itself is never counted, so whoever says no there sends nothing from it.
	const box = document.querySelector('[data-count]');
	if (box) {
		const [line, button] = box.children;
		const show = () => {
			line.textContent = never
				? 'Your browser’s settings already say no, so your visits aren’t counted.'
				: no
					? 'Your visits aren’t counted in this browser.'
					: 'Your visits are counted, unless an ad blocker stops that.';
			button.textContent = no ? 'Count my visits again' : 'Don’t count my visits';
			button.hidden = never;
		};
		button.addEventListener('click', () => {
			// If the browser refuses to keep the answer, the line stays as it was.
			try {
				if (no) localStorage.removeItem(KEY);
				else localStorage.setItem(KEY, 'no');
				no = !no;
			} catch {}
			show();
		});
		// The answer can change in another tab.
		addEventListener('storage', () => {
			no = localStorage.getItem(KEY) === 'no';
			show();
		});
		show();
		return;
	}

	// Only people on the real website are counted: no preview, and no browser that a program drives, such as our own checks.
	if (never || no || navigator.webdriver || location.hostname !== 'slipwatch.app') return;
	// Cloudflare's script sends one message when a page has loaded, and would send one more when the visitor leaves: how fast
	// the page answered clicks, and which part was clicked. The privacy page tells of the first only. So when that one is out,
	// or the visitor leaves sooner, the script loses its settings, and the browser is asked to refuse whatever a later version
	// of the script might still send. From then on this page can talk to slipwatch.app only.
	const close = () => {
		if (document.querySelector('meta[http-equiv="Content-Security-Policy"]')) return;
		window.__cfBeacon = null;
		const rule = document.createElement('meta');
		rule.httpEquiv = 'Content-Security-Policy';
		rule.content = "connect-src 'self'";
		document.head.append(rule);
	};
	new PerformanceObserver((list) => {
		if (list.getEntries().some((entry) => entry.name.startsWith('https://cloudflareinsights.com/'))) close();
	}).observe({ entryTypes: ['resource'] });
	addEventListener(
		'visibilitychange',
		() => {
			if (document.visibilityState === 'hidden' && document.readyState === 'complete') close();
		},
		true,
	);
	const counter = document.createElement('script');
	counter.type = 'module';
	counter.src = 'https://static.cloudflareinsights.com/beacon.min.js';
	// spa: false = one page opened is one page counted. The front page rewrites its own history entry as the visitor tries
	// things (index.astro, "Coming back"), and that is no new page.
	counter.dataset.cfBeacon = JSON.stringify({ token: TOKEN, spa: false });
	document.head.append(counter);
})();
