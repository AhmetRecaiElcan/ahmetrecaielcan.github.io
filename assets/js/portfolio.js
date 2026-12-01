/* ==========================================================================
   Ahmet Recai Elcan — Personal Portfolio interactions
   Theme switch · TR/EN language switch · mobile nav · reveal · contact form
   ========================================================================== */
(function () {
	'use strict';

	var root = document.documentElement;

	/* ---------------- Theme ---------------- */
	function applyTheme(theme) {
		root.setAttribute('data-theme', theme);
		var btn = document.querySelector('[data-theme-toggle]');
		if (btn) {
			var icon = btn.querySelector('i');
			if (icon) icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
			btn.setAttribute('aria-label', theme === 'dark' ? 'Light mode' : 'Dark mode');
		}
	}
	function initTheme() {
		var saved = null;
		try { saved = localStorage.getItem('theme'); } catch (e) {}
		var prefersLight = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches;
		applyTheme(saved || (prefersLight ? 'light' : 'dark'));
		var btn = document.querySelector('[data-theme-toggle]');
		if (btn) {
			btn.addEventListener('click', function () {
				var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
				applyTheme(next);
				try { localStorage.setItem('theme', next); } catch (e) {}
			});
		}
	}

	/* ---------------- Language ---------------- */
	var langToggle, currentLang = 'tr', langHooks = [];

	function applyLang(lang) {
		currentLang = lang;
		root.setAttribute('lang', lang);
		document.querySelectorAll('[data-tr]').forEach(function (el) {
			var val = el.getAttribute('data-' + lang);
			if (val !== null) el.textContent = val;
		});
		document.querySelectorAll('[data-tr-ph]').forEach(function (el) {
			var val = el.getAttribute('data-' + lang + '-ph');
			if (val !== null) el.setAttribute('placeholder', val);
		});
		document.querySelectorAll('[data-tr-aria]').forEach(function (el) {
			var val = el.getAttribute('data-' + lang + '-aria');
			if (val !== null) el.setAttribute('aria-label', val);
		});
		if (langToggle) langToggle.textContent = lang === 'tr' ? 'EN' : 'TR';
		langHooks.forEach(function (fn) { fn(lang); });
		try { localStorage.setItem('lang', lang); } catch (e) {}
	}
	function initLang() {
		langToggle = document.querySelector('[data-lang-toggle]');
		var saved = null;
		try { saved = localStorage.getItem('lang'); } catch (e) {}
		var browser = (navigator.language || 'tr').toLowerCase().indexOf('tr') === 0 ? 'tr' : 'en';
		applyLang(saved || browser);
		if (langToggle) {
			langToggle.addEventListener('click', function () {
				applyLang(currentLang === 'tr' ? 'en' : 'tr');
			});
		}
	}

	/* ---------------- Mobile nav ---------------- */
	function initNav() {
		var toggle = document.querySelector('[data-nav-toggle]');
		var links = document.querySelector('.nav-links');
		var header = document.querySelector('.site-header');
		if (toggle && links) {
			toggle.addEventListener('click', function () {
				var open = links.classList.toggle('open');
				toggle.setAttribute('aria-expanded', String(open));
			});
			links.querySelectorAll('a').forEach(function (a) {
				a.addEventListener('click', function () {
					links.classList.remove('open');
					toggle.setAttribute('aria-expanded', 'false');
				});
			});
		}
		if (header) {
			var onScroll = function () {
				header.classList.toggle('scrolled', window.scrollY > 12);
			};
			onScroll();
			window.addEventListener('scroll', onScroll, { passive: true });
		}
	}

	/* ---------------- Reveal on scroll ---------------- */
	function initReveal() {
		var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
		if (!items.length) return;

		// cascade: stagger items that share a parent so they flow in one after another
		var groups = [];
		items.forEach(function (item) {
			var parent = item.parentElement;
			var group = null;
			for (var i = 0; i < groups.length; i++) {
				if (groups[i].parent === parent) { group = groups[i]; break; }
			}
			if (!group) { group = { parent: parent, items: [] }; groups.push(group); }
			group.items.push(item);
		});
		groups.forEach(function (group) {
			group.items.forEach(function (item, idx) {
				var own = item.getAttribute('data-reveal-delay');
				var delay = own !== null ? parseFloat(own) : Math.min(idx * 80, 480);
				if (!isNaN(delay)) item.style.transitionDelay = delay + 'ms';
			});
		});

		if (!('IntersectionObserver' in window)) {
			items.forEach(function (i) { i.classList.add('visible'); });
			return;
		}
		var io = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				if (entry.isIntersecting) {
					entry.target.classList.add('visible');
					io.unobserve(entry.target);
				}
			});
		}, { threshold: 0.12, rootMargin: '0px 0px -8% 0px' });
		items.forEach(function (i) { io.observe(i); });
	}

	/* ---------------- Scroll progress ---------------- */
	function initScrollProgress() {
		var bar = document.querySelector('[data-scroll-progress]');
		if (!bar) return;
		var update = function () {
			var max = document.documentElement.scrollHeight - window.innerHeight;
			var p = max > 0 ? window.scrollY / max : 0;
			bar.style.width = (Math.max(0, Math.min(1, p)) * 100) + '%';
		};
		update();
		window.addEventListener('scroll', update, { passive: true });
		window.addEventListener('resize', update);
	}

	/* ---------------- Background parallax ---------------- */
	function initParallax() {
		var fx = document.querySelector('.bg-fx');
		if (!fx) return;
		if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		var ticking = false;
		window.addEventListener('scroll', function () {
			if (ticking) return;
			ticking = true;
			requestAnimationFrame(function () {
				var y = Math.min(window.scrollY, 3000) * 0.04;
				fx.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';
				ticking = false;
			});
		}, { passive: true });
	}

	/* ---------------- Card spotlight + 3D tilt ---------------- */
	function initCardFX() {
		var cards = Array.prototype.slice.call(document.querySelectorAll('.project'));
		if (!cards.length) return;
		if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		if (!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches)) return;

		cards.forEach(function (card) {
			card.addEventListener('pointermove', function (e) {
				var r = card.getBoundingClientRect();
				var px = (e.clientX - r.left) / r.width;
				var py = (e.clientY - r.top) / r.height;
				card.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
				card.style.setProperty('--my', (py * 100).toFixed(1) + '%');
				card.style.setProperty('--tilt-x', ((.5 - py) * 9).toFixed(2) + 'deg');
				card.style.setProperty('--tilt-y', ((px - .5) * 9).toFixed(2) + 'deg');
			});
			card.addEventListener('pointerleave', function () {
				card.style.setProperty('--mx', '50%');
				card.style.setProperty('--my', '0%');
				card.style.setProperty('--tilt-x', '0deg');
				card.style.setProperty('--tilt-y', '0deg');
			});
		});
	}

	/* ---------------- Project card flip (scroll in → reveal back) ---------------- */
	function initCardFlip() {
		var cards = Array.prototype.slice.call(document.querySelectorAll('.project'));
		if (!cards.length) return;

		// manual flip (click / keyboard) — always available
		cards.forEach(function (card) {
			var inner = card.querySelector('.p-inner');
			var toggle = function () {
				if (inner) inner.style.transitionDelay = '0ms';
				card.classList.toggle('flipped');
			};
			card.addEventListener('click', function (e) {
				if (e.target.closest && e.target.closest('a')) return;
				toggle();
			});
			card.addEventListener('keydown', function (e) {
				if (e.key === 'Enter' || e.key === ' ' || e.key === 'Spacebar') {
					e.preventDefault();
					toggle();
				}
			});
		});

		var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduce || !('IntersectionObserver' in window)) {
			cards.forEach(function (c) { c.classList.add('flipped'); });
			return;
		}

		var io = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				var card = entry.target;
				var inner = card.querySelector('.p-inner');
				if (entry.isIntersecting) {
					// cascade left → right across the 3-column grid
					var idx = cards.indexOf(card);
					if (inner) inner.style.transitionDelay = (idx % 3) * 120 + 'ms';
					card.classList.add('flipped');
				} else {
					if (inner) inner.style.transitionDelay = '0ms';
					card.classList.remove('flipped');
				}
			});
		}, { threshold: 0.55 });

		cards.forEach(function (c) { io.observe(c); });
	}

	/* ---------------- Scroll spy ---------------- */
	function initScrollSpy() {
		var links = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
		var sections = links
			.map(function (l) { return document.querySelector(l.getAttribute('href')); })
			.filter(Boolean);
		if (!sections.length || !('IntersectionObserver' in window)) return;
		var spy = new IntersectionObserver(function (entries) {
			entries.forEach(function (entry) {
				if (!entry.isIntersecting) return;
				links.forEach(function (l) {
					l.classList.toggle('active', l.getAttribute('href') === '#' + entry.target.id);
				});
			});
		}, { rootMargin: '-45% 0px -50% 0px' });
		sections.forEach(function (s) { spy.observe(s); });
	}

	/* ---------------- Contact form (mailto) ---------------- */
	function initForm() {
		var form = document.querySelector('.contact-form');
		if (!form) return;
		form.addEventListener('submit', function (e) {
			e.preventDefault();
			var name = form.querySelector('[name="name"]');
			var email = form.querySelector('[name="email"]');
			var message = form.querySelector('[name="message"]');
			var note = form.querySelector('.form-note');
			var to = form.getAttribute('data-mailto') || 'ahmetrecaiellcan@gmail.com';
			var subject = encodeURIComponent('Portfolio iletişim — ' + (name.value || ''));
			var body = encodeURIComponent(
				(name.value || '') + '\n' + (email.value || '') + '\n\n' + (message.value || '')
			);
			window.location.href = 'mailto:' + to + '?subject=' + subject + '&body=' + body;
			if (note) note.textContent = currentLang === 'tr'
				? 'E-posta uygulamanız açılıyor…'
				: 'Opening your email app…';
		});
	}

	/* ---------------- Journey map (Leaflet) ---------------- */
	function initJourney() {
		var el = document.getElementById('journeyMap');
		var items = Array.prototype.slice.call(document.querySelectorAll('.j-item[data-lat]'));
		if (!el || !items.length) return;
		if (typeof L === 'undefined') { el.style.display = 'none'; return; }

		var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		var touch = window.matchMedia && window.matchMedia('(max-width: 960px)').matches;
		var coords = items.map(function (it) {
			return [parseFloat(it.getAttribute('data-lat')), parseFloat(it.getAttribute('data-lng'))];
		});

		var map = L.map(el, {
			scrollWheelZoom: false,
			dragging: !touch,
			touchZoom: !touch,
			keyboard: false
		});

		function tileUrl() {
			return root.getAttribute('data-theme') === 'light'
				? 'https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png'
				: 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
		}
		var tiles = L.tileLayer(tileUrl(), {
			attribution: '&copy; OpenStreetMap &copy; CARTO',
			subdomains: 'abcd',
			maxZoom: 19
		}).addTo(map);

		var themeBtn = document.querySelector('[data-theme-toggle]');
		if (themeBtn) {
			themeBtn.addEventListener('click', function () { tiles.setUrl(tileUrl()); });
		}

		L.polyline(coords, {
			className: 'j-route',
			color: '#7c6cff',
			weight: 2,
			opacity: .7,
			dashArray: '7 9',
			lineJoin: 'round'
		}).addTo(map);

		var markers = items.map(function (item, idx) {
			var marker = L.marker(coords[idx], {
				icon: L.divIcon({ className: 'j-marker', html: '<span class="j-pin"></span>', iconSize: [13, 13], iconAnchor: [6.5, 6.5] })
			}).addTo(map);
			var city = item.querySelector('.j-city');
			if (city) marker.bindTooltip(city.textContent.trim(), { className: 'j-tip', direction: 'top', offset: [0, -8] });
			marker.on('click', function () { goTo(idx, true); });
			return marker;
		});

		function mark(idx) {
			markers.forEach(function (marker, i) {
				var on = i === idx;
				var node = marker.getElement();
				var pin = node && node.querySelector('.j-pin');
				if (pin) pin.classList.toggle('active', on);
				marker.setZIndexOffset(on ? 500 : 0);
			});
			items.forEach(function (item, i) { item.classList.toggle('active', i === idx); });
		}

		function goTo(idx, userClick) {
			var target = Math.max(map.getZoom(), 8);
			if (reduce) map.setView(coords[idx], target);
			else map.flyTo(coords[idx], target, { duration: userClick ? .6 : .9 });
			mark(idx);
		}

		map.fitBounds(coords, { padding: [50, 50] });

		if ('IntersectionObserver' in window) {
			var io = new IntersectionObserver(function (entries) {
				entries.forEach(function (entry) {
					if (!entry.isIntersecting) return;
					var idx = items.indexOf(entry.target);
					if (idx > -1) goTo(idx);
				});
			}, { rootMargin: '-45% 0px -45% 0px', threshold: 0 });
			items.forEach(function (item) { io.observe(item); });
		} else {
			mark(0);
		}

		langHooks.push(function () {
			markers.forEach(function (marker, i) {
				var city = items[i].querySelector('.j-city');
				if (city && marker.getTooltip()) marker.setTooltipContent(city.textContent.trim());
			});
		});

		window.addEventListener('resize', function () { map.invalidateSize(); });
		setTimeout(function () { map.invalidateSize(); }, 400);
	}

	/* ---------------- Footer year ---------------- */
	function initYear() {
		var y = document.querySelector('[data-year]');
		if (y) y.textContent = new Date().getFullYear();
	}

	/* ---------------- Lenis smooth scroll ---------------- */
	function initLenis() {
		if (typeof Lenis === 'undefined') return;
		if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		var lenis = new Lenis({
			duration: 1.25,
			easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
			smoothWheel: true,
			wheelMultiplier: 1,
			touchMultiplier: 2
		});
		function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
		requestAnimationFrame(raf);
		// keep scroll-progress & parallax in sync
		lenis.on('scroll', function () {
			var bar = document.querySelector('[data-scroll-progress]');
			if (bar) {
				var max = document.documentElement.scrollHeight - window.innerHeight;
				var p = max > 0 ? window.scrollY / max : 0;
				bar.style.width = (Math.max(0, Math.min(1, p)) * 100) + '%';
			}
			var fx = document.querySelector('.bg-fx');
			if (fx) {
				var y = Math.min(window.scrollY, 3000) * 0.04;
				fx.style.transform = 'translate3d(0,' + y.toFixed(1) + 'px,0)';
			}
		});
	}

	/* ---------------- Phonk loop (Web Audio synth) ---------------- */
	function initPhonk() {
		var btn = document.querySelector('[data-music-toggle]');
		if (!btn) return;
		var AC = window.AudioContext || window.webkitAudioContext;
		if (!AC) { btn.style.display = 'none'; return; }

		var ctx = null, master = null, timer = null;
		var playing = false;
		var step = 0, nextTime = 0;
		var BPM = 76;
		var stepDur = (60 / BPM) / 2; // 8th notes

		function distCurve(amount) {
			var n = 44100, curve = new Float32Array(n), k = amount;
			for (var i = 0; i < n; i++) {
				var x = (i * 2) / n - 1;
				curve[i] = ((3 + k) * x * 20 * Math.PI / 180) / (Math.PI + k * Math.abs(x));
			}
			return curve;
		}

		function kick(t) {
			var o = ctx.createOscillator(), g = ctx.createGain();
			o.frequency.setValueAtTime(130, t);
			o.frequency.exponentialRampToValueAtTime(36, t + 0.15);
			g.gain.setValueAtTime(1, t);
			g.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
			o.connect(g).connect(master);
			o.start(t); o.stop(t + 0.45);
		}

		function bass(t) {
			var o = ctx.createOscillator(); o.type = 'sawtooth';
			o.frequency.value = 36.7; // D1
			var f = ctx.createBiquadFilter(); f.type = 'lowpass';
			f.frequency.value = 220; f.Q.value = 7;
			var d = ctx.createWaveShaper(); d.curve = distCurve(80);
			var g = ctx.createGain();
			g.gain.setValueAtTime(0, t);
			g.gain.linearRampToValueAtTime(0.5, t + 0.02);
			g.gain.setValueAtTime(0.5, t + 0.18);
			g.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
			o.connect(f).connect(d).connect(g).connect(master);
			o.start(t); o.stop(t + 0.6);
		}

		function cowbell(t) {
			var a = ctx.createOscillator(), b = ctx.createOscillator();
			a.type = 'square'; b.type = 'square';
			a.frequency.value = 560; b.frequency.value = 845;
			var g = ctx.createGain();
			g.gain.setValueAtTime(0.22, t);
			g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
			a.connect(g); b.connect(g); g.connect(master);
			a.start(t); b.start(t); a.stop(t + 0.18); b.stop(t + 0.18);
		}

		function noise(t, dur, hp, gain) {
			var buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
			var d = buf.getChannelData(0);
			for (var i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
			var s = ctx.createBufferSource(); s.buffer = buf;
			var f = ctx.createBiquadFilter(); f.type = 'highpass'; f.frequency.value = hp;
			var g = ctx.createGain();
			g.gain.setValueAtTime(gain, t);
			g.gain.exponentialRampToValueAtTime(0.001, t + dur);
			s.connect(f).connect(g).connect(master);
			s.start(t);
		}

		function scheduleStep(idx, t) {
			// hi-hat every step
			noise(t, 0.05, 7500, 0.12);
			// kick + bass on beat 1 of each bar
			if (idx === 0) { kick(t); bass(t); }
			// bass on beat 3 too
			if (idx === 8) bass(t);
			// snare on beats 2 & 4
			if (idx === 4 || idx === 12) noise(t, 0.18, 1600, 0.32);
			// cowbell on off-beats (2, 6, 10, 14)
			if (idx % 4 === 2) cowbell(t);
		}

		function scheduler() {
			var look = 0.2;
			while (nextTime < ctx.currentTime + look) {
				scheduleStep(step % 16, nextTime);
				nextTime += stepDur;
				step++;
			}
		}

		function start() {
			ctx = new AC();
			master = ctx.createGain();
			master.gain.value = 0.55;
			master.connect(ctx.destination);
			step = 0;
			nextTime = ctx.currentTime + 0.05;
			scheduler();
			timer = setInterval(scheduler, 25);
			playing = true;
		}

		function stop() {
			if (timer) { clearInterval(timer); timer = null; }
			if (ctx) { try { ctx.close(); } catch (e) {} ctx = null; master = null; }
			playing = false;
		}

		btn.addEventListener('click', function () {
			if (playing) stop(); else start();
			btn.classList.toggle('playing', playing);
			btn.setAttribute('aria-label', playing ? 'Müziği kapat' : 'Müziği aç');
		});
	}

	/* ---------------- Pinned scroll scenes (showreel) ---------------- */
	function splitTitle(el) {
		var text = (el.textContent || '').trim();
		if (!text) return;
		var words = text.split(/\s+/);
		el.textContent = '';
		words.forEach(function (word, i) {
			var outer = document.createElement('span');
			outer.className = 'w';
			var inner = document.createElement('span');
			inner.className = 'w-i';
			inner.textContent = word;
			outer.appendChild(inner);
			el.appendChild(outer);
			if (i < words.length - 1) el.appendChild(document.createTextNode(' '));
		});
	}

	function initReel() {
		var track = document.querySelector('.reel-track');
		var inner = document.querySelector('.reel-inner');
		var scenes = Array.prototype.slice.call(document.querySelectorAll('.scene'));
		if (!track || !scenes.length) return;

		var titles = Array.prototype.slice.call(track.querySelectorAll('.scene-title[data-split]'));
		var splitAll = function () { titles.forEach(splitTitle); };
		splitAll();
		langHooks.push(splitAll);

		var dots = Array.prototype.slice.call(document.querySelectorAll('.reel-progress i'));

		var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (reduce) {
			scenes.forEach(function (s) { s.classList.add('is-active'); });
			return;
		}

		var current = -1, ticking = false;

		function update() {
			ticking = false;
			var rect = track.getBoundingClientRect();
			var total = track.offsetHeight - window.innerHeight;
			var p = total > 0 ? (-rect.top) / total : 0;
			p = Math.max(0, Math.min(1, p));
			if (inner) inner.style.setProperty('--reel-p', p.toFixed(4));

			var n = scenes.length;
			var idx = Math.min(n - 1, Math.floor(p * n));
			if (idx === current) return;
			current = idx;
			scenes.forEach(function (s, i) { s.classList.toggle('is-active', i === idx); });
			dots.forEach(function (d, i) { d.classList.toggle('is-on', i === idx); });
		}

		function onScroll() {
			if (ticking) return;
			ticking = true;
			requestAnimationFrame(update);
		}

		update();
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll);
	}

	/* ---------------- Animated 3D background (canvas) ---------------- */
	function initBg3D() {
		var canvas = document.querySelector('[data-bg3d]');
		if (!canvas || !canvas.getContext) return;
		var ctx = canvas.getContext('2d');
		if (!ctx) return;

		var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		var dpr = Math.min(window.devicePixelRatio || 1, 2);
		var W = 0, H = 0, cx = 0, cy = 0, scaleF = 0;
		var fov = 3;

		function resize() {
			W = canvas.clientWidth || window.innerWidth;
			H = canvas.clientHeight || window.innerHeight;
			cx = W / 2; cy = H / 2;
			scaleF = Math.min(W, H) * 0.42;
			canvas.width = Math.round(W * dpr);
			canvas.height = Math.round(H * dpr);
			ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
		}
		resize();
		window.addEventListener('resize', function () { resize(); if (reduce) drawFrame(0); });

		// points scattered on a slightly jittered sphere → reads as a rotating 3D model
		var COUNT = window.innerWidth < 700 ? 52 : 88;
		var pts = [];
		for (var i = 0; i < COUNT; i++) {
			var u = Math.random(), v = Math.random();
			var theta = 2 * Math.PI * u;
			var phi = Math.acos(2 * v - 1);
			var r = 0.86 + Math.random() * 0.14;
			pts.push({
				x: r * Math.sin(phi) * Math.cos(theta),
				y: r * Math.cos(phi),
				z: r * Math.sin(phi) * Math.sin(theta)
			});
		}

		var thr = 0.72, thr2 = thr * thr;

		function drawFrame(t) {
			var ry = t * 0.14;
			var rx = Math.sin(t * 0.17) * 0.32;
			var sY = Math.sin(ry), cY = Math.cos(ry);
			var sX = Math.sin(rx), cX = Math.cos(rx);

			ctx.clearRect(0, 0, W, H);

			var light = root.getAttribute('data-theme') === 'light';
			var lineC = light ? '86,72,224' : '140,126,255';
			var dotC = light ? '14,150,180' : '34,211,238';

			var proj = new Array(pts.length);
			for (var i = 0; i < pts.length; i++) {
				var p = pts[i];
				var x1 = p.x * cY - p.z * sY;
				var z1 = p.x * sY + p.z * cY;
				var y1 = p.y * cX - z1 * sX;
				var z2 = p.y * sX + z1 * cX;
				var persp = fov / (fov + z2);
				proj[i] = { x: cx + x1 * persp * scaleF, y: cy + y1 * persp * scaleF, s: persp, z: z2 };
			}

			ctx.lineWidth = 1;
			for (var a = 0; a < pts.length; a++) {
				var pa = pts[a], A = proj[a];
				for (var b = a + 1; b < pts.length; b++) {
					var pb = pts[b];
					var dx = pa.x - pb.x, dy = pa.y - pb.y, dz = pa.z - pb.z;
					var d2 = dx * dx + dy * dy + dz * dz;
					if (d2 > thr2) continue;
					var alpha = (1 - Math.sqrt(d2) / thr) * 0.5 * A.s * proj[b].s;
					if (alpha <= 0.01) continue;
					ctx.strokeStyle = 'rgba(' + lineC + ',' + alpha.toFixed(3) + ')';
					ctx.beginPath();
					ctx.moveTo(A.x, A.y);
					ctx.lineTo(proj[b].x, proj[b].y);
					ctx.stroke();
				}
			}

			for (var k = 0; k < proj.length; k++) {
				var P = proj[k];
				var rad = Math.max(0.7, 2.3 * P.s - 0.9);
				var al = Math.max(0.12, Math.min(0.85, 0.2 + (P.s - 0.7) * 0.9));
				ctx.fillStyle = 'rgba(' + dotC + ',' + al.toFixed(3) + ')';
				ctx.beginPath();
				ctx.arc(P.x, P.y, rad, 0, Math.PI * 2);
				ctx.fill();
			}
		}

		var raf = 0, last = 0, acc = 0;

		function frame(now) {
			if (!last) last = now;
			var dt = Math.min(0.05, (now - last) / 1000);
			last = now;
			acc += dt;
			drawFrame(acc);
			raf = requestAnimationFrame(frame);
		}

		canvas.classList.add('ready');

		if (reduce) {
			drawFrame(0);
			return;
		}

		raf = requestAnimationFrame(frame);

		document.addEventListener('visibilitychange', function () {
			if (document.hidden) {
				if (raf) { cancelAnimationFrame(raf); raf = 0; }
			} else if (!raf) {
				last = 0;
				raf = requestAnimationFrame(frame);
			}
		});
	}

	/* ---------------- Boot ---------------- */
	function boot() {
		initTheme();
		initLang();
		initNav();
		initLenis();
		initReveal();
		initScrollProgress();
		initParallax();
		initCardFX();
		initCardFlip();
		initReel();
		initBg3D();
		initScrollSpy();
		initJourney();
		initPhonk();
		initForm();
		initYear();
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', boot);
	} else {
		boot();
	}
})();
