/* ==========================================================================
   AHMET RECAİ ELCAN — LUSION × LANDO NORRIS INTERACTIONS
   Three.js WebGL · Kinetic Preloader · Magnetic Cursor · Project Gallery
   Draggable Filmstrip · Award Float · Esri Leaflet Map · Phonk Synth
   ========================================================================== */
(function () {
	'use strict';

	var root = document.documentElement;
	var currentLang = 'tr';
	var langHooks = [];
	var themeHooks = [];

	/* ---------------- Project Case-Study Data (21 real photos + logos + links) ---------------- */
	var PROJECTS = {
		bahtiyar: {
			num: '01 / 2025',
			title: { tr: 'Bahtiyar — İnsansız Deniz Aracı', en: 'Bahtiyar — Unmanned Surface Vehicle' },
			award: { tr: 'TEKNOFEST 2025 MAVİ VATAN · TÜRKİYE 14.\'SÜ', en: 'TEKNOFEST 2025 BLUE HOMELAND · 14TH IN TURKEY' },
			logo: 'images/projects/bahtiyar.jpg',
			logoClass: '',
			desc: {
				tr: 'Kapsül Bahtiyar takımının kaptanı olarak TEKNOFEST 2025 Mavi Vatan İnsansız Deniz Aracı yarışmasında gövde inşası, su geçirmez mekanik tasarım, elektrik-elektronik güç dağıtımı ve OpenCV tabanlı otonom görev yazılımlarında aktif görev aldım. TCG Anadolu (L-400) önünde düzenlenen finalde Türkiye 14.\'sü olduk.',
				en: 'As captain of the Kapsül Bahtiyar team at TEKNOFEST 2025 Blue Homeland Unmanned Surface Vehicle Competition, I led hull assembly, waterproof mechanical build, electrical power distribution and OpenCV-based autonomous vision tasks — placing 14th in Turkey at the Tuzla Shipyard finals in front of TCG Anadolu (L-400).'
			},
			tags: {
				tr: ['OpenCV', 'Gömülü Sistemler', 'İnsansız Deniz Aracı', 'Takım Kaptanı', 'TEKNOFEST 2025'],
				en: ['OpenCV', 'Embedded Systems', 'Unmanned Surface Vehicle', 'Team Captain', 'TEKNOFEST 2025']
			},
			images: [
				'images/gallery/bahtiyar-1.jpg',
				'images/gallery/bahtiyar-2.jpg',
				'images/gallery/bahtiyar-3.jpg',
				'images/gallery/bahtiyar-4.jpg',
				'images/gallery/bahtiyar-5.jpg'
			],
			links: [
				{ label: { tr: 'LinkedIn Paylaşımı', en: 'LinkedIn Post' }, icon: 'fab fa-linkedin-in', url: 'https://lnkd.in/p/d5PGdm43' }
			]
		},
		zerover: {
			num: '02 / 2024',
			title: { tr: 'Zerover — Karbon Ayak İzi Takibi', en: 'Zerover — Carbon Footprint App' },
			award: { tr: 'ANTALYA AKDENİZ TEKNOFEST · TÜRKİYE FİNALİSTİ', en: 'ANTALYA AKDENİZ TEKNOFEST · TURKEY FINALIST' },
			logo: 'images/projects/zerover.jpg',
			logoClass: 'logo-wide',
			desc: {
				tr: 'Günlük alışverişlerde satın alınan ürünlerin karbon ayak izini hesaplayıp kullanıcıya sürdürülebilir alternatifler öneren Flutter tabanlı mobil uygulama. T3 Girişim Merkezi ve Antalya Akdeniz TEKNOFEST Fikir Maratonu\'nda Türkiye finaline kaldı.',
				en: 'A Flutter mobile app that calculates the carbon footprint of everyday purchases and recommends sustainable alternatives. Reached the national finals at the Antalya Akdeniz TEKNOFEST Idea Marathon & T3 Entrepreneurship Center.'
			},
			tags: {
				tr: ['Flutter', 'Sürdürülebilirlik', 'Girişimcilik', 'TEKNOFEST Fikir Maratonu'],
				en: ['Flutter', 'Sustainability', 'Entrepreneurship', 'TEKNOFEST Idea Marathon']
			},
			images: [
				'images/gallery/zerover-1.jpg',
				'images/gallery/zerover-2.jpg',
				'images/gallery/zerover-3.jpg'
			],
			links: [
				{ label: { tr: 'LinkedIn Paylaşımı', en: 'LinkedIn Post' }, icon: 'fab fa-linkedin-in', url: 'https://lnkd.in/p/dVMBn4a8' }
			]
		},
		patily: {
			num: '03 / 2024',
			title: { tr: 'Patily — Evcil Hayvan Platformu', en: 'Patily — Pet Adoption Platform' },
			award: { tr: 'TÜBİTAK 2242 TÜRKİYE FİNALİSTİ · MÜSİAD YBA', en: 'TÜBİTAK 2242 TURKEY FINALIST · MÜSİAD YBA' },
			logo: 'images/projects/patily.webp',
			logoClass: 'logo-contain',
			desc: {
				tr: 'Hayvan severler ile evcil hayvan sahiplerini bir araya getiren sahiplendirme, bakım ve takip dijital platformu. TÜBİTAK 2242 Üniversite Öğrencileri Araştırma Proje Yarışmaları\'nda Türkiye finalisti oldu ve Konya MÜSİAD Young Business Academy sahnesinde sunularak plaket aldı.',
				en: 'A digital pet adoption, care and tracking platform bringing pet lovers and owners together. Named a Turkey Finalist in TÜBİTAK 2242 and pitched on stage at Konya MÜSİAD Young Business Academy.'
			},
			tags: {
				tr: ['Flutter', 'TÜBİTAK 2242', 'MÜSİAD YBA', 'Mobil Uygulama'],
				en: ['Flutter', 'TÜBİTAK 2242', 'MÜSİAD YBA', 'Mobile App']
			},
			images: [
				'images/gallery/patily-1.jpg',
				'images/gallery/patily-2.jpg',
				'images/gallery/patily-3.jpg',
				'images/gallery/patily-4.jpg'
			],
			links: [
				{ label: { tr: 'Instagram', en: 'Instagram' }, icon: 'fab fa-instagram', url: 'https://www.instagram.com/p/C1VEKVfMYU2/?utm_source=ig_web_copy_link' }
			]
		},
		boykot: {
			num: '04 / 2023',
			title: { tr: 'Ürün Listesi (Boykot Et)', en: 'Product List (Boycott App)' },
			award: { tr: '3 UYGULAMA MAĞAZASINDA YAYINDA · AI FOTOĞRAF TANIMA', en: 'LIVE ON 3 APP STORES · AI PHOTO RECOGNITION' },
			logo: 'images/projects/boykot.webp',
			logoClass: '',
			desc: {
				tr: 'Karaman Gençlik Merkezi talebiyle geliştirilen; akıllı fotoğraf tanıma, hızlı marka arama, kategori bazlı sorgulama ve kanıt bağlantıları sunan Flutter uygulaması. Google Play, App Store ve Huawei AppGallery üzerinde aktif olarak yayında.',
				en: 'Built at the request of Karaman Youth Center using Flutter — featuring AI photo brand recognition, instant search, categorized brand listings and source proof links. Live across Google Play, Apple App Store and Huawei AppGallery.'
			},
			tags: {
				tr: ['Flutter', 'AI Fotoğraf Tanıma', 'Google Play', 'App Store', 'AppGallery'],
				en: ['Flutter', 'AI Photo Recognition', 'Google Play', 'App Store', 'AppGallery']
			},
			images: [
				'images/gallery/boykot-1.webp',
				'images/gallery/boykot-2.webp',
				'images/gallery/boykot-3.webp'
			],
			links: [
				{ label: { tr: 'Google Play', en: 'Google Play' }, icon: 'fab fa-google-play', url: 'https://play.google.com/store/apps/details?id=com.honorable.boykot_et' },
				{ label: { tr: 'App Store', en: 'App Store' }, icon: 'fab fa-apple', url: 'https://apps.apple.com/us/app/boycott-app/id6807365965' },
				{ label: { tr: 'App Gallery', en: 'App Gallery' }, icon: 'fas fa-mobile-alt', url: 'https://appgallery.huawei.com/app/C110316009' },
				{ label: { tr: 'YouTube Tanıtım', en: 'YouTube Video' }, icon: 'fab fa-youtube', url: 'https://www.youtube.com/watch?v=lXRraOk5Ohc' }
			]
		},
		kitap: {
			num: '05 / 2022',
			title: { tr: 'Kitap Takasla', en: 'Kitap Takasla (Book Swap)' },
			award: { tr: '53. TÜBİTAK 2204-A · MARMARA BÖLGE İKİNCİSİ', en: '53RD TÜBİTAK 2204-A · MARMARA REGION 2ND PLACE' },
			logo: 'images/projects/kitap-takasla.jpg',
			logoClass: '',
			desc: {
				tr: 'Lise ve üniversite öğrencilerinin ellerindeki kitapları ücretsiz takas edebilmesini sağlayan sosyal fayda odaklı mobil uygulama. 53. TÜBİTAK Lise Öğrencileri Araştırma Projeleri İstanbul Asya / Marmara Bölge Yarışması\'nda Türk Dili ve Edebiyatı alanında Bölge İkinciliği ödülünü kazandı.',
				en: 'A social-impact mobile app enabling students to swap books freely and sustainably. Awarded 2nd place in the Marmara / Istanbul Asia Region at the 53rd TÜBİTAK 2204-A High School Research Competition.'
			},
			tags: {
				tr: ['Mobil Uygulama', 'TÜBİTAK 2204-A', 'Marmara 2.\'lik'],
				en: ['Mobile App', 'TÜBİTAK 2204-A', 'Marmara 2nd Place']
			},
			images: [
				'images/gallery/kitap-1.jpg',
				'images/gallery/kitap-2.jpg',
				'images/gallery/kitap-3.jpg'
			],
			links: [
				{ label: { tr: 'Instagram', en: 'Instagram' }, icon: 'fab fa-instagram', url: 'https://www.instagram.com/ahmetr_r/p/Cdls3dvMBMa/' }
			]
		},
		gozluk: {
			num: '06 / 2022',
			title: { tr: 'Akıllı Gözlük', en: 'Smart Glasses' },
			award: { tr: 'TÜBİTAK 4006 BİLİM FUARI · OKUL BİRİNCİLİĞİ', en: 'TÜBİTAK 4006 SCIENCE FAIR · SCHOOL 1ST PLACE' },
			logo: null,
			logoClass: '',
			desc: {
				tr: 'Arduino Uno ve mikro OLED ekran kullanarak geliştirdiğimiz, işitme engelliler ve günlük erişilebilirlik odaklı giyilebilir akıllı gözlük donanım prototipi. Gebze Anadolu Lisesi TÜBİTAK 4006 Bilim Fuarı\'nda okul birinciliği elde etti.',
				en: 'Wearable smart glasses hardware prototype powered by Arduino Uno and a micro OLED display, focused on accessibility. Won 1st place at Gebze Anatolian High School\'s TÜBİTAK 4006 Science Fair.'
			},
			tags: {
				tr: ['Arduino Uno', 'OLED Ekran', 'Gömülü Donanım', 'TÜBİTAK 4006'],
				en: ['Arduino Uno', 'OLED Display', 'Embedded Hardware', 'TÜBİTAK 4006']
			},
			images: [
				'images/gallery/gozluk-1.jpg',
				'images/gallery/gozluk-2.jpg',
				'images/gallery/gozluk-3.jpg'
			],
			links: []
		}
	};

	/* ---------------- Kinetic Preloader ---------------- */
	function initPreloader() {
		var el = document.querySelector('[data-preloader]');
		var countEl = document.querySelector('[data-preloader-count]');
		var barEl = document.querySelector('[data-preloader-bar]');
		var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		if (!el || reduce) {
			if (el) el.classList.add('is-done');
			document.body.classList.add('is-ready');
			return;
		}

		var start = performance.now();
		var dur = 620;
		function tick(now) {
			var p = Math.min(1, (now - start) / dur);
			var eased = 1 - Math.pow(1 - p, 3);
			var val = Math.round(eased * 100);
			if (countEl) countEl.textContent = val < 10 ? '0' + val : String(val);
			if (barEl) barEl.style.width = val + '%';
			if (p < 1) {
				requestAnimationFrame(tick);
			} else {
				setTimeout(function () {
					el.classList.add('is-done');
					document.body.classList.add('is-ready');
				}, 110);
			}
		}
		requestAnimationFrame(tick);
	}

	/* ---------------- Theme ---------------- */
	function applyTheme(theme) {
		root.setAttribute('data-theme', theme);
		var btn = document.querySelector('[data-theme-toggle]');
		if (btn) {
			var icon = btn.querySelector('i');
			if (icon) icon.className = theme === 'dark' ? 'fas fa-sun' : 'fas fa-moon';
		}
		themeHooks.forEach(function (fn) { fn(theme); });
	}
	function initTheme() {
		var saved = null;
		try { saved = localStorage.getItem('theme'); } catch (e) {}
		applyTheme(saved === 'light' ? 'light' : 'dark');
		var btn = document.querySelector('[data-theme-toggle]');
		if (btn) {
			btn.addEventListener('click', function () {
				var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
				applyTheme(next);
				try { localStorage.setItem('theme', next); } catch (e) {}
			});
		}
	}

	/* ---------------- Bilingual TR / EN ---------------- */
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
		var toggle = document.querySelector('[data-lang-toggle]');
		if (toggle) toggle.textContent = lang === 'tr' ? 'EN' : 'TR';
		langHooks.forEach(function (fn) { fn(lang); });
		try { localStorage.setItem('lang', lang); } catch (e) {}
	}
	function initLang() {
		var saved = null;
		try { saved = localStorage.getItem('lang'); } catch (e) {}
		applyLang(saved === 'en' ? 'en' : 'tr');
		var toggle = document.querySelector('[data-lang-toggle]');
		if (toggle) {
			toggle.addEventListener('click', function () {
				applyLang(currentLang === 'tr' ? 'en' : 'tr');
			});
		}
	}

	/* ---------------- Live Kocaeli Clock ---------------- */
	function initClock() {
		var el = document.querySelector('[data-live-clock]');
		if (!el) return;
		function update() {
			try {
				var now = new Date();
				var fmt = new Intl.DateTimeFormat('tr-TR', {
					timeZone: 'Europe/Istanbul',
					hour: '2-digit',
					minute: '2-digit',
					second: '2-digit',
					hour12: false
				}).format(now);
				el.textContent = fmt + ' TRT';
			} catch (e) {
				el.textContent = 'KOCAELİ · TR';
			}
		}
		update();
		setInterval(update, 1000);
	}

	/* ---------------- Navigation & Scroll Spy ---------------- */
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
			var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 18); };
			onScroll();
			window.addEventListener('scroll', onScroll, { passive: true });
		}

		// Scroll spy
		var navAs = Array.prototype.slice.call(document.querySelectorAll('.nav-links a[href^="#"]'));
		var secs = navAs.map(function (a) { return document.querySelector(a.getAttribute('href')); }).filter(Boolean);
		if (secs.length && 'IntersectionObserver' in window) {
			var spy = new IntersectionObserver(function (entries) {
				entries.forEach(function (entry) {
					if (!entry.isIntersecting) return;
					navAs.forEach(function (a) {
						a.classList.toggle('active', a.getAttribute('href') === '#' + entry.target.id);
					});
				});
			}, { rootMargin: '-40% 0px -52% 0px' });
			secs.forEach(function (s) { spy.observe(s); });
		}
	}

	/* ---------------- Real-Time Three.js WebGL Hero Sculpture (Lusion Vibe) ---------------- */
	function initHeroWebGL() {
		var canvas = document.querySelector('[data-hero-webgl]');
		if (!canvas || typeof THREE === 'undefined') return;
		var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

		var renderer;
		try {
			renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
		} catch (e) {
			return;
		}

		renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
		var scene = new THREE.Scene();
		var camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
		camera.position.set(0, 0, 7.2);

		var group = new THREE.Group();
		scene.add(group);

		// Sculptural wireframe TorusKnot + inner glowing core
		var knotGeo = new THREE.TorusKnotGeometry(1.55, 0.44, 150, 26);
		var wireMat = new THREE.MeshBasicMaterial({
			color: 0x2546FF,
			wireframe: true,
			transparent: true,
			opacity: 0.28
		});
		var knotWire = new THREE.Mesh(knotGeo, wireMat);
		group.add(knotWire);

		// Sculptural solid sheen core with lights
		var solidMat = new THREE.MeshStandardMaterial({
			color: 0x162458,
			metalness: 0.85,
			roughness: 0.22,
			transparent: true,
			opacity: 0.62
		});
		var knotSolid = new THREE.Mesh(knotGeo, solidMat);
		knotSolid.scale.setScalar(0.96);
		group.add(knotSolid);

		// Orbital engineering rings
		var ringGeo = new THREE.RingGeometry(2.65, 2.675, 96);
		var ringMat = new THREE.MeshBasicMaterial({ color: 0x4D6BFF, side: THREE.DoubleSide, transparent: true, opacity: 0.28 });
		var ring1 = new THREE.Mesh(ringGeo, ringMat);
		ring1.rotation.x = Math.PI * 0.38;
		group.add(ring1);

		var ring2 = new THREE.Mesh(ringGeo, ringMat);
		ring2.scale.setScalar(1.22);
		ring2.rotation.y = Math.PI * 0.42;
		ring2.rotation.x = -Math.PI * 0.24;
		group.add(ring2);

		// Data particle halo
		var count = window.innerWidth < 768 ? 160 : 320;
		var pos = new Float32Array(count * 3);
		for (var i = 0; i < count; i++) {
			var r = 2.4 + Math.random() * 2.8;
			var th = Math.random() * Math.PI * 2;
			var ph = Math.acos(2 * Math.random() - 1);
			pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
			pos[i * 3 + 1] = r * Math.cos(ph);
			pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
		}
		var pGeo = new THREE.BufferGeometry();
		pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
		var pMat = new THREE.PointsMaterial({ color: 0x4D6BFF, size: 0.032, transparent: true, opacity: 0.72 });
		var points = new THREE.Points(pGeo, pMat);
		group.add(points);

		// Lighting
		var ambient = new THREE.AmbientLight(0xffffff, 0.7);
		scene.add(ambient);
		var keyLight = new THREE.PointLight(0x2546FF, 8, 22);
		keyLight.position.set(4, 3, 5);
		scene.add(keyLight);
		var rimLight = new THREE.PointLight(0x88AAFF, 5, 22);
		rimLight.position.set(-5, -3, 3);
		scene.add(rimLight);

		// Offset sculptural mesh toward center-right on wide screens
		function resize() {
			var w = canvas.clientWidth || window.innerWidth;
			var h = canvas.clientHeight || window.innerHeight;
			camera.aspect = w / h;
			camera.updateProjectionMatrix();
			renderer.setSize(w, h, false);
			group.position.x = w > 1040 ? 0.55 : 0;
			group.scale.setScalar(w < 640 ? 0.76 : 1);
		}
		resize();
		window.addEventListener('resize', resize);

		// Adapt opacity subtly for light vs dark theme
		function syncTheme(theme) {
			var light = theme === 'light';
			wireMat.opacity = light ? 0.22 : 0.30;
			solidMat.opacity = light ? 0.22 : 0.62;
			ringMat.opacity = light ? 0.22 : 0.30;
			pMat.opacity = light ? 0.50 : 0.75;
		}
		syncTheme(root.getAttribute('data-theme'));
		themeHooks.push(syncTheme);

		var mx = 0, my = 0, tx = 0, ty = 0;
		window.addEventListener('pointermove', function (e) {
			mx = (e.clientX / window.innerWidth - 0.5) * 2;
			my = (e.clientY / window.innerHeight - 0.5) * 2;
		}, { passive: true });

		var visible = true;
		var heroEl = document.querySelector('.hero');
		if (heroEl && 'IntersectionObserver' in window) {
			new IntersectionObserver(function (entries) {
				visible = entries[0].isIntersecting;
			}, { threshold: 0.01 }).observe(heroEl);
		}

		var clock = new THREE.Clock();
		function animate() {
			requestAnimationFrame(animate);
			if (!visible || document.hidden) return;
			var t = clock.getElapsedTime();
			tx += (mx - tx) * 0.05;
			ty += (my - ty) * 0.05;

			knotWire.rotation.x = t * 0.14 + ty * 0.45;
			knotWire.rotation.y = t * 0.20 + tx * 0.55;
			knotSolid.rotation.copy(knotWire.rotation);
			ring1.rotation.z = t * 0.12;
			ring2.rotation.z = -t * 0.09;
			points.rotation.y = t * 0.05 + tx * 0.2;
			points.rotation.x = ty * 0.15;

			renderer.render(scene, camera);
		}

		if (reduce) {
			renderer.render(scene, camera);
		} else {
			animate();
		}
	}

	/* ---------------- Custom Magnetic Cursor ---------------- */
	function initCursor() {
		if (!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches)) return;
		var dot = document.querySelector('[data-cursor-dot]');
		var ring = document.querySelector('[data-cursor-ring]');
		var label = document.querySelector('[data-cursor-label]');
		if (!dot || !ring) return;

		var x = -100, y = -100, rx = -100, ry = -100;
		window.addEventListener('pointermove', function (e) {
			x = e.clientX;
			y = e.clientY;
			document.body.classList.add('cursor-on');
			dot.style.transform = 'translate3d(' + x + 'px,' + y + 'px,0)';
		}, { passive: true });

		function loop() {
			rx += (x - rx) * 0.16;
			ry += (y - ry) * 0.16;
			ring.style.transform = 'translate3d(' + rx.toFixed(1) + 'px,' + ry.toFixed(1) + 'px,0)';
			requestAnimationFrame(loop);
		}
		requestAnimationFrame(loop);

		document.addEventListener('pointerover', function (e) {
			var target = e.target.closest && e.target.closest('[data-cursor]');
			if (target) {
				var txt = target.getAttribute('data-cursor');
				if (label) label.textContent = txt;
				ring.classList.add('has-label');
			}
		});
		document.addEventListener('pointerout', function (e) {
			var target = e.target.closest && e.target.closest('[data-cursor]');
			if (target) {
				ring.classList.remove('has-label');
			}
		});

		// Subtle magnetic pull on .magnetic buttons
		document.querySelectorAll('.magnetic').forEach(function (btn) {
			btn.addEventListener('pointermove', function (e) {
				var r = btn.getBoundingClientRect();
				var dx = (e.clientX - (r.left + r.width / 2)) * 0.18;
				var dy = (e.clientY - (r.top + r.height / 2)) * 0.18;
				btn.style.transform = 'translate3d(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px,0)';
			});
			btn.addEventListener('pointerleave', function () {
				btn.style.transform = '';
			});
		});
	}

	/* ---------------- Scroll Progress & Reveals & Metric Counters ---------------- */
	function initScrollFX() {
		var bar = document.querySelector('[data-scroll-progress]');
		function updateBar() {
			if (!bar) return;
			var max = document.documentElement.scrollHeight - window.innerHeight;
			var p = max > 0 ? window.scrollY / max : 0;
			bar.style.width = (Math.max(0, Math.min(1, p)) * 100) + '%';
		}
		updateBar();
		window.addEventListener('scroll', updateBar, { passive: true });
		window.addEventListener('resize', updateBar);

		var items = Array.prototype.slice.call(document.querySelectorAll('.reveal'));
		if (!('IntersectionObserver' in window)) {
			items.forEach(function (i) { i.classList.add('visible'); });
		} else {
			var io = new IntersectionObserver(function (entries) {
				entries.forEach(function (entry) {
					if (entry.isIntersecting) {
						entry.target.classList.add('visible');
						io.unobserve(entry.target);
					}
				});
			}, { threshold: 0.10, rootMargin: '0px 0px -6% 0px' });
			items.forEach(function (i) { io.observe(i); });
		}

		// Animated metric counters
		var counters = Array.prototype.slice.call(document.querySelectorAll('[data-count]'));
		if (counters.length && 'IntersectionObserver' in window) {
			var cio = new IntersectionObserver(function (entries) {
				entries.forEach(function (entry) {
					if (!entry.isIntersecting) return;
					var el = entry.target;
					var target = parseInt(el.getAttribute('data-count'), 10) || 0;
					var suffix = el.getAttribute('data-suffix') || '';
					var t0 = performance.now();
					var dur = 750;
					function step(now) {
						var p = Math.min(1, (now - t0) / dur);
						var val = Math.round((1 - Math.pow(1 - p, 3)) * target);
						el.textContent = val + suffix;
						if (p < 1) requestAnimationFrame(step);
					}
					requestAnimationFrame(step);
					cio.unobserve(el);
				});
			}, { threshold: 0.5 });
			counters.forEach(function (c) { cio.observe(c); });
		}
	}

	/* ---------------- Project Case-Study Modal & Photo Gallery ---------------- */
	function initProjectModal() {
		var modal = document.getElementById('projectModal');
		if (!modal) return;
		var logoEl = modal.querySelector('[data-modal-logo]');
		var metaEl = modal.querySelector('[data-modal-meta]');
		var titleEl = modal.querySelector('[data-modal-title]');
		var imgEl = modal.querySelector('[data-modal-img]');
		var counterEl = modal.querySelector('[data-modal-counter]');
		var thumbsEl = modal.querySelector('[data-modal-thumbs]');
		var awardEl = modal.querySelector('[data-modal-award]');
		var descEl = modal.querySelector('[data-modal-desc]');
		var tagsEl = modal.querySelector('[data-modal-tags]');
		var linksEl = modal.querySelector('[data-modal-links]');
		var prevBtn = modal.querySelector('[data-modal-prev]');
		var nextBtn = modal.querySelector('[data-modal-next]');

		var activeKey = null;
		var photoIdx = 0;

		function renderPhoto() {
			if (!activeKey) return;
			var p = PROJECTS[activeKey];
			imgEl.src = p.images[photoIdx];
			imgEl.alt = p.title[currentLang];
			counterEl.textContent = (photoIdx + 1) + ' / ' + p.images.length;
			thumbsEl.querySelectorAll('.modal-thumb').forEach(function (t, i) {
				t.classList.toggle('is-active', i === photoIdx);
			});
		}

		function renderProject(key) {
			var p = PROJECTS[key];
			if (!p) return;
			activeKey = key;
			metaEl.textContent = p.num;
			titleEl.textContent = p.title[currentLang];
			awardEl.textContent = p.award[currentLang];
			descEl.textContent = p.desc[currentLang];

			// Logo
			logoEl.className = 'modal-logo' + (p.logoClass ? ' ' + p.logoClass : '');
			if (p.logo) {
				logoEl.innerHTML = '<img src="' + p.logo + '" alt="' + p.title[currentLang] + '" />';
			} else {
				logoEl.innerHTML = '<i class="fas fa-glasses"></i>';
			}

			// Tags
			tagsEl.innerHTML = '';
			p.tags[currentLang].forEach(function (tag) {
				var s = document.createElement('span');
				s.textContent = tag;
				tagsEl.appendChild(s);
			});

			// Links
			linksEl.innerHTML = '';
			p.links.forEach(function (ln) {
				var a = document.createElement('a');
				a.href = ln.url;
				a.target = '_blank';
				a.rel = 'noopener';
				a.innerHTML = '<i class="' + ln.icon + '"></i><span>' + ln.label[currentLang] + '</span>';
				linksEl.appendChild(a);
			});

			// Thumbs
			thumbsEl.innerHTML = '';
			p.images.forEach(function (src, i) {
				var b = document.createElement('button');
				b.type = 'button';
				b.className = 'modal-thumb' + (i === photoIdx ? ' is-active' : '');
				b.innerHTML = '<img src="' + src + '" alt="" />';
				b.addEventListener('click', function () {
					photoIdx = i;
					renderPhoto();
				});
				thumbsEl.appendChild(b);
			});

			renderPhoto();
		}

		function openModal(key) {
			photoIdx = 0;
			renderProject(key);
			modal.classList.add('is-open');
			modal.setAttribute('aria-hidden', 'false');
			document.body.style.overflow = 'hidden';
		}

		function closeModal() {
			modal.classList.remove('is-open');
			modal.setAttribute('aria-hidden', 'true');
			document.body.style.overflow = '';
			activeKey = null;
		}

		document.querySelectorAll('[data-project]').forEach(function (card) {
			var key = card.getAttribute('data-project');
			card.addEventListener('click', function () { openModal(key); });
			card.addEventListener('keydown', function (e) {
				if (e.key === 'Enter' || e.key === ' ') {
					e.preventDefault();
					openModal(key);
				}
			});
		});

		modal.querySelectorAll('[data-modal-close]').forEach(function (el) {
			el.addEventListener('click', closeModal);
		});
		if (prevBtn) {
			prevBtn.addEventListener('click', function () {
				if (!activeKey) return;
				var len = PROJECTS[activeKey].images.length;
				photoIdx = (photoIdx - 1 + len) % len;
				renderPhoto();
			});
		}
		if (nextBtn) {
			nextBtn.addEventListener('click', function () {
				if (!activeKey) return;
				var len = PROJECTS[activeKey].images.length;
				photoIdx = (photoIdx + 1) % len;
				renderPhoto();
			});
		}

		document.addEventListener('keydown', function (e) {
			if (!activeKey) return;
			if (e.key === 'Escape') closeModal();
			if (e.key === 'ArrowLeft' && prevBtn) prevBtn.click();
			if (e.key === 'ArrowRight' && nextBtn) nextBtn.click();
		});

		langHooks.push(function () {
			if (activeKey) renderProject(activeKey);
		});
	}

	/* ---------------- Draggable T3 Field Filmstrip + Lightbox ---------------- */
	function initFilmstripAndLightbox() {
		var wrap = document.querySelector('[data-filmstrip]');
		var dragged = false;
		if (wrap) {
			var down = false, startX = 0, startLeft = 0;
			wrap.addEventListener('pointerdown', function (e) {
				down = true;
				dragged = false;
				startX = e.clientX;
				startLeft = wrap.scrollLeft;
				wrap.classList.add('is-dragging');
			});
			window.addEventListener('pointermove', function (e) {
				if (!down) return;
				var dx = e.clientX - startX;
				if (Math.abs(dx) > 6) dragged = true;
				wrap.scrollLeft = startLeft - dx;
			}, { passive: true });
			window.addEventListener('pointerup', function () {
				down = false;
				wrap.classList.remove('is-dragging');
			});
		}

		var lb = document.getElementById('photoLightbox');
		if (!lb) return;
		var lbImg = lb.querySelector('[data-lightbox-img]');
		var lbCap = lb.querySelector('[data-lightbox-caption]');

		function closeLb() {
			lb.classList.remove('is-open');
			lb.setAttribute('aria-hidden', 'true');
			document.body.style.overflow = '';
		}

		document.querySelectorAll('[data-lightbox-src]').forEach(function (fig) {
			fig.addEventListener('click', function () {
				if (dragged) return;
				lbImg.src = fig.getAttribute('data-lightbox-src');
				lbCap.textContent = fig.getAttribute('data-lightbox-' + currentLang) || '';
				lb.classList.add('is-open');
				lb.setAttribute('aria-hidden', 'false');
				document.body.style.overflow = 'hidden';
			});
		});

		lb.querySelectorAll('[data-lightbox-close]').forEach(function (el) {
			el.addEventListener('click', closeLb);
		});
		document.addEventListener('keydown', function (e) {
			if (e.key === 'Escape' && lb.classList.contains('is-open')) closeLb();
		});
	}

	/* ---------------- Awards Timing Board Floating Preview ---------------- */
	function initAwardFloat() {
		if (!(window.matchMedia && window.matchMedia('(hover: hover) and (pointer: fine)').matches)) return;
		var board = document.querySelector('[data-award-board]');
		var floatEl = document.querySelector('[data-award-float]');
		if (!board || !floatEl) return;
		var floatImg = floatEl.querySelector('img');

		board.querySelectorAll('.timing-row[data-preview]').forEach(function (row) {
			row.addEventListener('pointerenter', function () {
				floatImg.src = row.getAttribute('data-preview');
				floatEl.classList.add('is-show');
			});
			row.addEventListener('pointermove', function (e) {
				var px = Math.min(window.innerWidth - 260, e.clientX + 26);
				var py = Math.max(24, Math.min(window.innerHeight - 190, e.clientY - 82));
				floatEl.style.transform = 'translate3d(' + px + 'px,' + py + 'px,0)';
			});
			row.addEventListener('pointerleave', function () {
				floatEl.classList.remove('is-show');
			});
		});
	}

	/* ---------------- Journey Map (Esri Dark/Light Gray — No API Key) ---------------- */
	function initJourney() {
		var el = document.getElementById('journeyMap');
		var items = Array.prototype.slice.call(document.querySelectorAll('.j-item[data-lat]'));
		if (!el || !items.length || typeof L === 'undefined') {
			if (el) el.style.display = 'none';
			return;
		}

		var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		var touch = window.matchMedia && window.matchMedia('(max-width: 1040px)').matches;
		var coords = items.map(function (it) {
			return [parseFloat(it.getAttribute('data-lat')), parseFloat(it.getAttribute('data-lng'))];
		});

		var map = L.map(el, {
			scrollWheelZoom: false,
			dragging: !touch,
			touchZoom: !touch,
			keyboard: false
		});

		function tileUrls() {
			var style = root.getAttribute('data-theme') === 'light' ? 'World_Light_Gray' : 'World_Dark_Gray';
			return {
				base: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/' + style + '_Base/MapServer/tile/{z}/{y}/{x}',
				labels: 'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/' + style + '_Reference/MapServer/tile/{z}/{y}/{x}'
			};
		}
		var urls = tileUrls();
		var baseTiles = L.tileLayer(urls.base, { attribution: 'Tiles &copy; Esri', maxZoom: 16 }).addTo(map);
		var labelTiles = L.tileLayer(urls.labels, { maxZoom: 16 }).addTo(map);

		themeHooks.push(function () {
			var next = tileUrls();
			baseTiles.setUrl(next.base);
			labelTiles.setUrl(next.labels);
		});

		L.polyline(coords, {
			className: 'j-route',
			color: '#2546FF',
			weight: 2.5,
			opacity: 0.85,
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
			else map.flyTo(coords[idx], target, { duration: userClick ? 0.6 : 0.9 });
			mark(idx);
		}

		map.fitBounds(coords, { padding: [46, 46] });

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

		window.addEventListener('resize', function () { map.invalidateSize(); });
		setTimeout(function () { map.invalidateSize(); }, 450);
	}

	/* ---------------- Studio Phonk Loop (Web Audio Synth) ---------------- */
	function initPhonk() {
		var btn = document.querySelector('[data-music-toggle]');
		var txt = document.querySelector('[data-sound-label]');
		if (!btn) return;
		var AC = window.AudioContext || window.webkitAudioContext;
		if (!AC) { btn.style.display = 'none'; return; }

		var ctx = null, master = null, timer = null;
		var playing = false, step = 0, nextTime = 0;
		var stepDur = (60 / 76) / 2;

		function updateLabel() {
			if (!txt) return;
			if (playing) {
				txt.textContent = currentLang === 'tr' ? 'SES AÇIK' : 'SOUND ON';
			} else {
				txt.textContent = currentLang === 'tr' ? 'SES KAPALI' : 'SOUND OFF';
			}
		}
		langHooks.push(updateLabel);

		function distCurve(amount) {
			var n = 44100, curve = new Float32Array(n);
			for (var i = 0; i < n; i++) {
				var x = (i * 2) / n - 1;
				curve[i] = ((3 + amount) * x * 20 * Math.PI / 180) / (Math.PI + amount * Math.abs(x));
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
			var o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 36.7;
			var f = ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 220; f.Q.value = 7;
			var d = ctx.createWaveShaper(); d.curve = distCurve(80);
			var g = ctx.createGain();
			g.gain.setValueAtTime(0, t);
			g.gain.linearRampToValueAtTime(0.48, t + 0.02);
			g.gain.setValueAtTime(0.48, t + 0.18);
			g.gain.exponentialRampToValueAtTime(0.001, t + 0.55);
			o.connect(f).connect(d).connect(g).connect(master);
			o.start(t); o.stop(t + 0.6);
		}
		function cowbell(t) {
			var a = ctx.createOscillator(), b = ctx.createOscillator();
			a.type = 'square'; b.type = 'square';
			a.frequency.value = 560; b.frequency.value = 845;
			var g = ctx.createGain();
			g.gain.setValueAtTime(0.20, t);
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
			noise(t, 0.05, 7500, 0.11);
			if (idx === 0) { kick(t); bass(t); }
			if (idx === 8) bass(t);
			if (idx === 4 || idx === 12) noise(t, 0.18, 1600, 0.30);
			if (idx % 4 === 2) cowbell(t);
		}
		function scheduler() {
			while (nextTime < ctx.currentTime + 0.2) {
				scheduleStep(step % 16, nextTime);
				nextTime += stepDur;
				step++;
			}
		}
		function start() {
			ctx = new AC();
			master = ctx.createGain();
			master.gain.value = 0.50;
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
			updateLabel();
		});
	}

	/* ---------------- Lenis Smooth Scroll ---------------- */
	function initLenis() {
		if (typeof Lenis === 'undefined') return;
		if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		var lenis = new Lenis({
			duration: 1.15,
			easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
			smoothWheel: true
		});
		function raf(time) { lenis.raf(time); requestAnimationFrame(raf); }
		requestAnimationFrame(raf);

		// Smooth anchor jumps via Lenis
		document.querySelectorAll('a[href^="#"]').forEach(function (a) {
			a.addEventListener('click', function (e) {
				var href = a.getAttribute('href');
				if (href && href.length > 1) {
					var target = document.querySelector(href);
					if (target) {
						e.preventDefault();
						lenis.scrollTo(target, { offset: -64 });
					}
				}
			});
		});
	}

	/* ---------------- Contact Form (mailto) ---------------- */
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
			var subject = encodeURIComponent('Portfolio İletişim — ' + (name.value || ''));
			var body = encodeURIComponent((name.value || '') + '\n' + (email.value || '') + '\n\n' + (message.value || ''));
			window.location.href = 'mailto:' + to + '?subject=' + subject + '&body=' + body;
			if (note) note.textContent = currentLang === 'tr' ? 'E-posta uygulamanız açılıyor…' : 'Opening your email app…';
		});
	}

	/* ---------------- Footer Year ---------------- */
	function initYear() {
		var y = document.querySelector('[data-year]');
		if (y) y.textContent = new Date().getFullYear();
	}

	/* ---------------- Boot ---------------- */
	function boot() {
		initPreloader();
		initTheme();
		initLang();
		initClock();
		initNav();
		initLenis();
		initHeroWebGL();
		initCursor();
		initScrollFX();
		initProjectModal();
		initFilmstripAndLightbox();
		initAwardFloat();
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
