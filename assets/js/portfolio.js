/* ==========================================================================
   AHMET RECAİ ELCAN — 3D SINGLE-PAGE WORLD STAGE INTERACTIONS
   Interactive Three.js 3D Earth Globe · Scroll-Driven 7-Beat Choreography
   Project Photo Gallery Modal · T3 Lightbox · Finale 3D Scroll · Phonk Synth
   ========================================================================== */
(function () {
	'use strict';

	var root = document.documentElement;
	var currentLang = 'tr';
	var langHooks = [];
	var lenisInstance = null;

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
				en: 'As captain of the Kapsül Bahtiyar team at TEKNOFEST 2025 Blue Homeland Unmanned Surface Vehicle Competition, I led hull assembly, waterproof mechanical build, electrical power distribution and OpenCV autonomous vision tasks — placing 14th in Turkey in front of TCG Anadolu (L-400).'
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
				en: 'A Flutter mobile app calculating the carbon footprint of everyday purchases and recommending sustainable alternatives. Reached the national finals at the Antalya Akdeniz TEKNOFEST Idea Marathon & T3 Entrepreneurship Center.'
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
				tr: 'Lise ve üniversite öğrencilerinin ellerindeki kitapları ücretsiz takas edebilmesini sağlayan sosyal fayda odaklı mobil uygulama. 53. TÜBİTAK Lise Öğrencileri Araştırma Projeleri Marmara Bölge Yarışması\'nda Bölge İkinciliği ödülünü kazandı.',
				en: 'A social-impact mobile app enabling students to swap books freely and sustainably. Awarded 2nd place in the Marmara Region at the 53rd TÜBİTAK 2204-A High School Research Competition.'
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
				tr: 'Arduino Uno ve mikro OLED ekran kullanarak geliştirdiğimiz, erişilebilirlik odaklı giyilebilir akıllı gözlük donanım prototipi. Gebze Anadolu Lisesi TÜBİTAK 4006 Bilim Fuarı\'nda okul birinciliği elde etti.',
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

	/* ---------------- Interactive Lusion 3D Engineering Sculpture + Scroll-Driven 7-Beat Stage ---------------- */
	function initWorldStage() {
		var stage = document.querySelector('[data-world-stage]');
		var shell = document.querySelector('[data-globe-shell]');
		var canvas = document.querySelector('[data-globe-canvas]');
		var beats = Array.prototype.slice.call(document.querySelectorAll('.beat[data-beat]'));
		var railBtns = Array.prototype.slice.call(document.querySelectorAll('.beat-rail button'));
		if (!stage || !beats.length) return;

		// 7 scroll-driven 3D sculpture poses (position, scale, tilt & gyroscope spread)
		var BEAT_CONFIG = [
			{ gx: '0vw',   gy: '18vh', gs: 1.06, rotY: 0.35,  rotX: 0.25, spread: 1.00, hint: 1 }, // 0 Hero
			{ gx: '-24vw', gy: '5vh',  gs: 0.90, rotY: 1.55,  rotX: 0.55, spread: 1.12, hint: 0 }, // 1 Bahtiyar
			{ gx: '24vw',  gy: '5vh',  gs: 0.90, rotY: 2.85,  rotX: -0.35, spread: 1.05, hint: 0 }, // 2 Zerover
			{ gx: '-24vw', gy: '4vh',  gs: 0.88, rotY: 4.10,  rotX: 0.42, spread: 1.15, hint: 0 }, // 3 Patily
			{ gx: '25vw',  gy: '4vh',  gs: 0.88, rotY: 5.35,  rotX: -0.25, spread: 1.08, hint: 0 }, // 4 Boykot Et
			{ gx: '0vw',   gy: '24vh', gs: 0.78, rotY: 6.40,  rotX: 0.65, spread: 0.95, hint: 0 }, // 5 Kitap & Gozluk
			{ gx: '-33vw', gy: '14vh', gs: 0.82, rotY: 7.50,  rotX: 0.30, spread: 1.18, hint: 0 }  // 6 Passport & T3
		];

		var targetRotY = BEAT_CONFIG[0].rotY;
		var targetRotX = BEAT_CONFIG[0].rotX;
		var targetSpread = BEAT_CONFIG[0].spread;
		var userOffsetY = 0;
		var userOffsetX = 0;
		var activeBeat = 0;

		// Build Three.js Lusion Sculptural 3D Engineering Model
		if (canvas && typeof THREE !== 'undefined') {
			var renderer;
			try {
				renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true, powerPreference: 'high-performance' });
			} catch (e) {
				renderer = null;
			}

			if (renderer) {
				renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
				var scene = new THREE.Scene();
				var camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
				camera.position.set(0, 0, 6.8);

				var modelGroup = new THREE.Group();
				scene.add(modelGroup);

				// 1. Sculptural pearlescent metallic TorusKnot core
				var knotGeo = new THREE.TorusKnotGeometry(1.32, 0.38, 180, 32);
				var coreMat = new THREE.MeshStandardMaterial({
					color: 0xDDE7FF,
					emissive: 0x162BB8,
					emissiveIntensity: 0.38,
					metalness: 0.78,
					roughness: 0.18
				});
				var knotCore = new THREE.Mesh(knotGeo, coreMat);
				modelGroup.add(knotCore);

				// 2. Crisp floating outer wireframe shell (Lusion signature)
				var wireMat = new THREE.MeshBasicMaterial({
					color: 0xFFFFFF,
					wireframe: true,
					transparent: true,
					opacity: 0.24
				});
				var knotWire = new THREE.Mesh(knotGeo, wireMat);
				knotWire.scale.setScalar(1.06);
				modelGroup.add(knotWire);

				// 3. Concentric engineering gyroscope rings + orbiting beacons
				var ringGeo1 = new THREE.TorusGeometry(2.15, 0.018, 16, 120);
				var ringMat1 = new THREE.MeshBasicMaterial({ color: 0xFFFFFF, transparent: true, opacity: 0.55 });
				var ring1 = new THREE.Mesh(ringGeo1, ringMat1);
				ring1.rotation.x = Math.PI * 0.36;
				modelGroup.add(ring1);

				var ringGeo2 = new THREE.TorusGeometry(2.42, 0.015, 16, 120);
				var ringMat2 = new THREE.MeshBasicMaterial({ color: 0xFFF2B2, transparent: true, opacity: 0.72 });
				var ring2 = new THREE.Mesh(ringGeo2, ringMat2);
				ring2.rotation.y = Math.PI * 0.42;
				ring2.rotation.x = -Math.PI * 0.28;
				modelGroup.add(ring2);

				var ringGeo3 = new THREE.TorusGeometry(2.68, 0.012, 16, 120);
				var ringMat3 = new THREE.MeshBasicMaterial({ color: 0x99C4FF, transparent: true, opacity: 0.42 });
				var ring3 = new THREE.Mesh(ringGeo3, ringMat3);
				ring3.rotation.y = -Math.PI * 0.34;
				ring3.rotation.x = Math.PI * 0.52;
				modelGroup.add(ring3);

				// Orbiting energy nodes on rings
				var nodeGeo = new THREE.SphereGeometry(0.068, 16, 16);
				var node1 = new THREE.Mesh(nodeGeo, new THREE.MeshBasicMaterial({ color: 0xFFF2B2 }));
				node1.position.set(2.15, 0, 0);
				ring1.add(node1);

				var node2 = new THREE.Mesh(nodeGeo, new THREE.MeshBasicMaterial({ color: 0xFFFFFF }));
				node2.position.set(0, 2.42, 0);
				ring2.add(node2);

				var node3 = new THREE.Mesh(nodeGeo, new THREE.MeshBasicMaterial({ color: 0xFFF2B2 }));
				node3.position.set(-2.68, 0, 0);
				ring3.add(node3);

				// 4. Floating 3D data particle halo (white + butter-yellow sparks)
				var count = window.innerWidth < 768 ? 140 : 260;
				var pos = new Float32Array(count * 3);
				for (var i = 0; i < count; i++) {
					var r = 2.0 + Math.random() * 1.5;
					var th = Math.random() * Math.PI * 2;
					var ph = Math.acos(2 * Math.random() - 1);
					pos[i * 3] = r * Math.sin(ph) * Math.cos(th);
					pos[i * 3 + 1] = r * Math.cos(ph);
					pos[i * 3 + 2] = r * Math.sin(ph) * Math.sin(th);
				}
				var pGeo = new THREE.BufferGeometry();
				pGeo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
				var pMat = new THREE.PointsMaterial({ color: 0xFFF2B2, size: 0.042, transparent: true, opacity: 0.85 });
				var particles = new THREE.Points(pGeo, pMat);
				modelGroup.add(particles);

				// Studio 3-point lighting for crisp specular highlights on cobalt canvas
				scene.add(new THREE.AmbientLight(0xFFFFFF, 0.95));
				var keyLight = new THREE.PointLight(0xFFFFFF, 10, 24);
				keyLight.position.set(4.5, 4, 5.5);
				scene.add(keyLight);
				var warmLight = new THREE.PointLight(0xFFF2B2, 7, 22);
				warmLight.position.set(-4.5, -3.5, 4);
				scene.add(warmLight);
				var rimLight = new THREE.PointLight(0x66A3FF, 8, 22);
				rimLight.position.set(0, 5, -4);
				scene.add(rimLight);

				function resizeModel() {
					var w = shell.clientWidth || 500;
					var h = shell.clientHeight || 500;
					camera.aspect = w / h;
					camera.updateProjectionMatrix();
					renderer.setSize(w, h, false);
				}
				resizeModel();
				window.addEventListener('resize', resizeModel);

				// Interactive drag-to-spin + gentle mouse parallax
				var dragging = false, lx = 0, ly = 0;
				var mx = 0, my = 0;
				window.addEventListener('pointermove', function (e) {
					mx = (e.clientX / window.innerWidth - 0.5) * 0.45;
					my = (e.clientY / window.innerHeight - 0.5) * 0.35;
					if (!dragging) return;
					userOffsetY += (e.clientX - lx) * 0.01;
					userOffsetX += (e.clientY - ly) * 0.008;
					lx = e.clientX;
					ly = e.clientY;
				}, { passive: true });
				shell.addEventListener('pointerdown', function (e) {
					dragging = true;
					lx = e.clientX;
					ly = e.clientY;
					shell.setPointerCapture && shell.setPointerCapture(e.pointerId);
				});
				window.addEventListener('pointerup', function () { dragging = false; });

				var curY = targetRotY, curX = targetRotX, curSpread = targetSpread;
				var clock = new THREE.Clock();
				function renderLoop() {
					requestAnimationFrame(renderLoop);
					if (document.hidden) return;
					var t = clock.getElapsedTime();

					if (!dragging) {
						userOffsetY *= 0.988;
						userOffsetX *= 0.988;
					}
					curY += (targetRotY + userOffsetY + mx - curY) * 0.06;
					curX += (targetRotX + userOffsetX + my - curX) * 0.06;
					curSpread += (targetSpread - curSpread) * 0.06;

					knotCore.rotation.y = curY + t * 0.24;
					knotCore.rotation.x = curX + t * 0.16;
					knotWire.rotation.copy(knotCore.rotation);

					ring1.rotation.z = t * 0.45;
					ring1.scale.setScalar(curSpread);
					ring2.rotation.z = -t * 0.36;
					ring2.scale.setScalar(curSpread);
					ring3.rotation.z = t * 0.28;
					ring3.scale.setScalar(curSpread);

					particles.rotation.y = -t * 0.08 + curY * 0.3;
					particles.rotation.x = curX * 0.25;

					renderer.render(scene, camera);
				}
				renderLoop();
			}
		}

		// Sync active beat with scroll position (desktop sticky stage)
		function applyBeat(idx) {
			if (idx === activeBeat && beats[idx].classList.contains('is-active')) return;
			activeBeat = idx;
			beats.forEach(function (b, i) {
				b.classList.toggle('is-active', i === idx);
				b.classList.toggle('is-past', i < idx);
			});
			railBtns.forEach(function (btn, i) {
				btn.classList.toggle('is-active', i === idx);
			});
			var cfg = BEAT_CONFIG[idx] || BEAT_CONFIG[0];
			if (shell) {
				shell.style.setProperty('--gx', cfg.gx);
				shell.style.setProperty('--gy', cfg.gy);
				shell.style.setProperty('--gs', String(cfg.gs));
				shell.style.setProperty('--hint-op', String(cfg.hint));
			}
			targetRotY = cfg.rotY;
			targetRotX = cfg.rotX;
			targetSpread = cfg.spread;
		}

		function onScroll() {
			if (window.innerWidth <= 940) return;
			var rect = stage.getBoundingClientRect();
			var scrollable = stage.offsetHeight - window.innerHeight;
			var p = scrollable > 0 ? Math.max(0, Math.min(0.9999, -rect.top / scrollable)) : 0;
			var idx = Math.floor(p * beats.length);
			applyBeat(idx);
		}

		applyBeat(0);
		window.addEventListener('scroll', onScroll, { passive: true });
		window.addEventListener('resize', onScroll);

		// Jump to beat on click (nav links, side rail, hero buttons)
		document.querySelectorAll('[data-jump]').forEach(function (el) {
			el.addEventListener('click', function (e) {
				var idx = parseInt(el.getAttribute('data-jump'), 10);
				if (isNaN(idx)) return;
				e.preventDefault();
				if (window.innerWidth <= 940) {
					var targetBeat = beats[idx];
					if (targetBeat) targetBeat.scrollIntoView({ behavior: 'smooth' });
					return;
				}
				var stageTop = stage.offsetTop;
				var scrollable = stage.offsetHeight - window.innerHeight;
				var y = stageTop + (idx + 0.15) / beats.length * scrollable;
				if (idx === 0) y = 0;
				if (lenisInstance) lenisInstance.scrollTo(y);
				else window.scrollTo({ top: y, behavior: 'smooth' });
			});
		});
	}

	/* ---------------- Finale Dual-Row 3D Scroll Choreography ---------------- */
	function initFinaleRows() {
		var finale = document.querySelector('[data-finale]');
		var rowA = document.querySelector('[data-row="a"]');
		var rowB = document.querySelector('[data-row="b"]');
		if (!finale || !rowA || !rowB) return;

		function update() {
			var r = finale.getBoundingClientRect();
			var vh = window.innerHeight;
			var p = (vh - r.top) / (vh + r.height);
			p = Math.max(-0.2, Math.min(1.2, p));
			var shiftA = -80 - p * 260;
			var shiftB = -320 + p * 240;
			rowA.style.transform = 'translate3d(' + shiftA.toFixed(1) + 'px, 0, 0)';
			rowB.style.transform = 'translate3d(' + shiftB.toFixed(1) + 'px, 0, 0)';
		}
		update();
		window.addEventListener('scroll', update, { passive: true });
	}

	/* ---------------- Scroll Progress & Header ---------------- */
	function initChrome() {
		var bar = document.querySelector('[data-scroll-progress]');
		var header = document.querySelector('.site-header');
		var toggle = document.querySelector('[data-nav-toggle]');
		var links = document.querySelector('.nav-links');

		function update() {
			var max = document.documentElement.scrollHeight - window.innerHeight;
			var p = max > 0 ? window.scrollY / max : 0;
			if (bar) bar.style.width = (Math.max(0, Math.min(1, p)) * 100) + '%';
			if (header) header.classList.toggle('scrolled', window.scrollY > 18);
		}
		update();
		window.addEventListener('scroll', update, { passive: true });
		window.addEventListener('resize', update);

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
		var btn = document.querySelector('[data-lang-toggle]');
		if (btn) btn.textContent = lang === 'tr' ? 'EN' : 'TR';
		langHooks.forEach(function (fn) { fn(lang); });
		try { localStorage.setItem('lang', lang); } catch (e) {}
	}
	function initLang() {
		var saved = null;
		try { saved = localStorage.getItem('lang'); } catch (e) {}
		applyLang(saved === 'en' ? 'en' : 'tr');
		var btn = document.querySelector('[data-lang-toggle]');
		if (btn) {
			btn.addEventListener('click', function () {
				applyLang(currentLang === 'tr' ? 'en' : 'tr');
			});
		}
	}

	/* ---------------- Project Photo Gallery Modal ---------------- */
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

		var activeKey = null, photoIdx = 0;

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

			logoEl.className = 'modal-logo' + (p.logoClass ? ' ' + p.logoClass : '');
			logoEl.innerHTML = p.logo
				? '<img src="' + p.logo + '" alt="' + p.title[currentLang] + '" />'
				: '<i class="fas fa-glasses"></i>';

			tagsEl.innerHTML = '';
			p.tags[currentLang].forEach(function (tag) {
				var s = document.createElement('span');
				s.textContent = tag;
				tagsEl.appendChild(s);
			});

			linksEl.innerHTML = '';
			p.links.forEach(function (ln) {
				var a = document.createElement('a');
				a.href = ln.url;
				a.target = '_blank';
				a.rel = 'noopener';
				a.innerHTML = '<i class="' + ln.icon + '"></i><span>' + ln.label[currentLang] + '</span>';
				linksEl.appendChild(a);
			});

			thumbsEl.innerHTML = '';
			p.images.forEach(function (src, i) {
				var b = document.createElement('button');
				b.type = 'button';
				b.className = 'modal-thumb' + (i === photoIdx ? ' is-active' : '');
				b.innerHTML = '<img src="' + src + '" alt="" />';
				b.addEventListener('click', function () { photoIdx = i; renderPhoto(); });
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

		document.querySelectorAll('[data-project]').forEach(function (el) {
			el.addEventListener('click', function () { openModal(el.getAttribute('data-project')); });
		});
		modal.querySelectorAll('[data-modal-close]').forEach(function (el) {
			el.addEventListener('click', closeModal);
		});
		if (prevBtn) prevBtn.addEventListener('click', function () {
			if (!activeKey) return;
			var len = PROJECTS[activeKey].images.length;
			photoIdx = (photoIdx - 1 + len) % len;
			renderPhoto();
		});
		if (nextBtn) nextBtn.addEventListener('click', function () {
			if (!activeKey) return;
			var len = PROJECTS[activeKey].images.length;
			photoIdx = (photoIdx + 1) % len;
			renderPhoto();
		});
		document.addEventListener('keydown', function (e) {
			if (!activeKey) return;
			if (e.key === 'Escape') closeModal();
			if (e.key === 'ArrowLeft' && prevBtn) prevBtn.click();
			if (e.key === 'ArrowRight' && nextBtn) nextBtn.click();
		});
		langHooks.push(function () { if (activeKey) renderProject(activeKey); });
	}

	/* ---------------- Photo Lightbox (T3 Field Shots) ---------------- */
	function initLightbox() {
		var lb = document.getElementById('photoLightbox');
		if (!lb) return;
		var lbImg = lb.querySelector('[data-lightbox-img]');
		var lbCap = lb.querySelector('[data-lightbox-caption]');

		function closeLb() {
			lb.classList.remove('is-open');
			lb.setAttribute('aria-hidden', 'true');
			document.body.style.overflow = '';
		}
		document.querySelectorAll('[data-lightbox-src]').forEach(function (el) {
			el.addEventListener('click', function () {
				lbImg.src = el.getAttribute('data-lightbox-src');
				lbCap.textContent = el.getAttribute('data-lightbox-' + currentLang) || '';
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
			txt.textContent = playing
				? (currentLang === 'tr' ? 'SES AÇIK' : 'SOUND ON')
				: (currentLang === 'tr' ? 'SES KAPALI' : 'SOUND OFF');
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
		lenisInstance = new Lenis({
			duration: 1.15,
			easing: function (t) { return Math.min(1, 1.001 - Math.pow(2, -10 * t)); },
			smoothWheel: true
		});
		function raf(time) { lenisInstance.raf(time); requestAnimationFrame(raf); }
		requestAnimationFrame(raf);
	}

	/* ---------------- Contact Form & Footer Year ---------------- */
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
	function initYear() {
		var y = document.querySelector('[data-year]');
		if (y) y.textContent = new Date().getFullYear();
	}

	/* ---------------- Boot ---------------- */
	function boot() {
		initLang();
		initChrome();
		initLenis();
		initWorldStage();
		initFinaleRows();
		initProjectModal();
		initLightbox();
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
