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
	var langToggle, currentLang = 'tr';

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
		var items = document.querySelectorAll('.reveal');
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

	/* ---------------- Footer year ---------------- */
	function initYear() {
		var y = document.querySelector('[data-year]');
		if (y) y.textContent = new Date().getFullYear();
	}

	/* ---------------- Boot ---------------- */
	function boot() {
		initTheme();
		initLang();
		initNav();
		initReveal();
		initScrollSpy();
		initForm();
		initYear();
	}

	if (document.readyState === 'loading') {
		document.addEventListener('DOMContentLoaded', boot);
	} else {
		boot();
	}
})();
