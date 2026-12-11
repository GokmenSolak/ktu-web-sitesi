/**
 * Karadeniz Teknik Üniversitesi (KTÜ) - Web Tasarımı Dersi Projesi
 * Etkileşim Modülleri: Mobil Menü, Açılır (Dropdown) Menü, Sticky Header,
 * Hero Video Kontrolü, Sayaç Animasyonu, Program Filtreleme, Form ve SSS
 */

document.addEventListener('DOMContentLoaded', () => {
  const initializers = [
    initMobileMenu,
    initDropdownMenus,
    initStickyHeader,
    initHeroVideoToggle,
    initVideoScrollTransition,
    initCounters,
    initProgramFilter,
    initContactForm,
    initFaqAccordion,
    initBannerInteractiveCanvas,
    initAccessibilityPanel
  ];

  initializers.forEach((fn) => {
    try {
      fn();
    } catch (err) {
      if (window.console && typeof console.error === 'function') {
        console.error('KTU UI init error:', fn.name, err);
      }
    }
  });
});

/* Yardımcı: Açık tüm alt menüleri kapat */
function closeAllDropdowns() {
  document.querySelectorAll('.nav-item.dropdown-open').forEach((item) => {
    item.classList.remove('dropdown-open');
    const trigger = item.querySelector('.dropdown-trigger');
    if (trigger) trigger.setAttribute('aria-expanded', 'false');
  });
}

/* 1. Mobil Hamburger Menü */
function initMobileMenu() {
  const toggleBtn = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  const header = document.querySelector('.site-header');
  if (!toggleBtn || !nav) return;

  const closeMobileDrawer = () => {
    nav.classList.remove('open');
    if (header) header.classList.remove('menu-open');
    toggleBtn.setAttribute('aria-expanded', 'false');
    closeAllDropdowns();
    const icon = toggleBtn.querySelector('i');
    if (icon) icon.className = 'fa-solid fa-bars';
  };

  toggleBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = nav.classList.toggle('open');
    if (header) header.classList.toggle('menu-open', isOpen);
    toggleBtn.setAttribute('aria-expanded', String(isOpen));
    if (!isOpen) {
      closeAllDropdowns();
    }
    const icon = toggleBtn.querySelector('i');
    if (icon) {
      icon.className = isOpen ? 'fa-solid fa-xmark' : 'fa-solid fa-bars';
    }
  });

  nav.querySelectorAll('.dropdown-menu a, .nav-direct-link, .nav-cta').forEach((link) => {
    link.addEventListener('click', closeMobileDrawer);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeMobileDrawer();
    }
  });

  window.addEventListener('resize', () => {
    if (window.innerWidth > 980 && nav.classList.contains('open')) {
      closeMobileDrawer();
    }
  }, { passive: true });
}

/* 2. Açılır (Dropdown) Menü Kontrolü (Mobil & Klavye Erişilebilirliği) */
function initDropdownMenus() {
  const dropdownTriggers = document.querySelectorAll('.dropdown-trigger');
  if (!dropdownTriggers.length) return;

  dropdownTriggers.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      e.stopPropagation();
      const parentItem = btn.closest('.nav-item');
      if (!parentItem) return;

      const wasOpen = parentItem.classList.contains('dropdown-open');
      closeAllDropdowns();

      if (!wasOpen) {
        parentItem.classList.add('dropdown-open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });

  document.addEventListener('click', (e) => {
    if (!e.target.closest('.has-dropdown')) {
      closeAllDropdowns();
    }
  });
}

/* 3. Kaydırma (Scroll) ile Header Arka Plan Geçişi */
function initStickyHeader() {
  const header = document.querySelector('.site-header');
  if (!header) return;

  const onScroll = () => {
    if (window.scrollY > 40) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
}

/* 4. Hero Video Oynat / Duraklat (Erişilebilirlik Kontrolü) */
function initHeroVideoToggle() {
  const video = document.getElementById('heroVideo');
  const btn = document.getElementById('videoToggleBtn');
  if (!video || !btn) return;

  btn.addEventListener('click', () => {
    if (video.paused) {
      video.play();
      btn.innerHTML = '<i class="fa-solid fa-pause"></i>';
      btn.setAttribute('aria-label', 'Arka plan videosunu duraklat');
      btn.setAttribute('title', 'Videoyu Duraklat');
    } else {
      video.pause();
      btn.innerHTML = '<i class="fa-solid fa-play"></i>';
      btn.setAttribute('aria-label', 'Arka plan videosunu oynat');
      btn.setAttribute('title', 'Videoyu Oynat');
    }
  });
}

/* 5. Sayılarla KTÜ Sayaç Animasyonu */
function initCounters() {
  const counters = document.querySelectorAll('[data-target]');
  if (!counters.length) return;

  const animateCounter = (el) => {
    const target = Number(el.getAttribute('data-target'));
    const suffix = el.getAttribute('data-suffix') || '';
    const duration = 1400;
    const startTime = performance.now();

    const step = (now) => {
      const progress = Math.min((now - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = Math.floor(eased * target);
      el.textContent = current.toLocaleString('tr-TR') + suffix;
      if (progress < 1) {
        requestAnimationFrame(step);
      } else {
        el.textContent = target.toLocaleString('tr-TR') + suffix;
      }
    };
    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateCounter(entry.target);
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.35 }
  );

  counters.forEach((el) => observer.observe(el));
}

/* 6. Programını Bul - Puan Türü Sekmeli & İç Kaydırmalı Canlı Filtreleme (programlar.html) */
function initProgramFilter() {
  const searchInput = document.getElementById('programSearch');
  const facultySelect = document.getElementById('facultyFilter');
  const scoreSelect = document.getElementById('scoreFilter');
  const resetBtn = document.getElementById('resetFilters');
  const scoreTabs = document.querySelectorAll('.score-tab');
  const scoreGroups = document.querySelectorAll('.score-group');
  const viewport = document.getElementById('programsGrid');
  const cards = document.querySelectorAll('.program-card');
  const countEl = document.getElementById('resultsCount');
  const emptyEl = document.getElementById('emptyState');

  if (!searchInput || !cards.length) return;

  const normalizeTr = (str) => str.toLocaleLowerCase('tr-TR').trim();

  const syncTabUI = (activeScore) => {
    scoreTabs.forEach((tab) => {
      const isCurrent = tab.getAttribute('data-score-tab') === activeScore;
      tab.classList.toggle('active', isCurrent);
      tab.setAttribute('aria-selected', String(isCurrent));
    });
  };

  const applyFilters = () => {
    const query = normalizeTr(searchInput.value);
    const faculty = facultySelect.value;
    const score = scoreSelect.value;
    let visibleCount = 0;

    const tabTotals = { all: 0, SAY: 0, EA: 0, SÖZ: 0, DİL: 0 };
    const groupVisible = { SAY: 0, EA: 0, SÖZ: 0, DİL: 0 };

    cards.forEach((card) => {
      const name = normalizeTr(card.getAttribute('data-name') || '');
      const cardFaculty = card.getAttribute('data-faculty') || '';
      const cardScore = card.getAttribute('data-score') || '';

      const matchesQuery = !query || name.includes(query) || normalizeTr(cardFaculty).includes(query);
      const matchesFaculty = faculty === 'all' || cardFaculty === faculty;

      if (matchesQuery && matchesFaculty) {
        tabTotals.all++;
        if (Object.prototype.hasOwnProperty.call(tabTotals, cardScore)) {
          tabTotals[cardScore]++;
        }
      }

      const matchesScore = score === 'all' || cardScore === score;
      if (matchesQuery && matchesFaculty && matchesScore) {
        card.classList.remove('hidden');
        visibleCount++;
        if (Object.prototype.hasOwnProperty.call(groupVisible, cardScore)) {
          groupVisible[cardScore]++;
        }
      } else {
        card.classList.add('hidden');
      }
    });

    // Puan türü sekme rozetlerini güncelle
    Object.keys(tabTotals).forEach((key) => {
      const badge = document.querySelector(`[data-tab-count="${key}"]`);
      if (badge) badge.textContent = String(tabTotals[key]);
    });

    // Grupları ve grup sayaçlarını güncelle
    scoreGroups.forEach((group) => {
      const code = group.getAttribute('data-score-group');
      const gCount = groupVisible[code] || 0;
      group.classList.toggle('hidden', gCount === 0);
      const gLabel = group.querySelector(`[data-group-count="${code}"]`);
      if (gLabel) gLabel.textContent = `${gCount} Program`;
    });

    syncTabUI(score);

    if (countEl) {
      countEl.textContent = `${visibleCount} program listeleniyor`;
    }
    if (emptyEl) {
      emptyEl.classList.toggle('hidden', visibleCount > 0);
    }
  };

  const resetViewportScroll = () => {
    if (!viewport) return;
    viewport.scrollTop = 0;
  };

  scoreTabs.forEach((tab) => {
    tab.addEventListener('click', (e) => {
      e.preventDefault();
      const targetScore = tab.getAttribute('data-score-tab') || 'all';
      if (scoreSelect) scoreSelect.value = targetScore;
      applyFilters();
      resetViewportScroll();
    });
  });

  searchInput.addEventListener('input', applyFilters);
  if (facultySelect) facultySelect.addEventListener('change', applyFilters);
  if (scoreSelect) {
    scoreSelect.addEventListener('change', () => {
      applyFilters();
      resetViewportScroll();
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener('click', (e) => {
      e.preventDefault();
      searchInput.value = '';
      if (facultySelect) facultySelect.value = 'all';
      if (scoreSelect) scoreSelect.value = 'all';
      applyFilters();
      resetViewportScroll();
    });
  }

  applyFilters();
}

/* 7. İletişim Formu Doğrulama (iletisim.html) */
function initContactForm() {
  const form = document.getElementById('ktuContactForm');
  const feedback = document.getElementById('formFeedback');
  if (!form || !feedback) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('fullName').value.trim();
    const email = document.getElementById('email').value.trim();
    const unit = document.getElementById('unit').value;
    const message = document.getElementById('message').value.trim();

    feedback.classList.remove('hidden', 'success', 'error');

    if (name.length < 3 || !email.includes('@') || message.length < 10) {
      feedback.classList.add('error');
      feedback.textContent = 'Lütfen ad soyad, geçerli bir e-posta adresi ve en az 10 karakterlik mesaj giriniz.';
      return;
    }

    feedback.classList.add('success');
    feedback.textContent = `Teşekkürler ${name}. Mesajınız "${unit}" birimine iletilmek üzere kaydedilmiştir. En kısa sürede ${email} adresine dönüş yapılacaktır.`;
    form.reset();
  });
}

/* 8. SSS Akordeon (iletisim.html) */
function initFaqAccordion() {
  const faqButtons = document.querySelectorAll('.faq-question');
  if (!faqButtons.length) return;

  faqButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      const isOpen = item.classList.contains('open');

      document.querySelectorAll('.faq-item').forEach((other) => {
        other.classList.remove('open');
        const otherBtn = other.querySelector('.faq-question');
        if (otherBtn) otherBtn.setAttribute('aria-expanded', 'false');
      });

      if (!isOpen) {
        item.classList.add('open');
        btn.setAttribute('aria-expanded', 'true');
      }
    });
  });
}


/* 4b. Hero Videosu -> Sayılarla KTÜ Arka Plan Geçişi ve Aşağıda Kaybolma */
function initVideoScrollTransition() {
  const backdrop = document.getElementById('heroVideoBackdrop');
  const statsSection = document.getElementById('sayilarla-ktu');
  if (!backdrop || !statsSection) return;

  let ticking = false;

  const updateVideoOpacity = () => {
    const rect = statsSection.getBoundingClientRect();
    const vh = window.innerHeight || 800;

    let opacity = 1;

    // Kullanıcı Sayılarla KTÜ bölümünün alt sınırından aşağı doğru kaydırdıkça video kademeli olarak kaybolur
    const fadeStart = vh * 0.85;
    const fadeEnd = vh * 0.08;

    if (rect.bottom < fadeStart) {
      opacity = (rect.bottom - fadeEnd) / (fadeStart - fadeEnd);
      opacity = Math.max(0, Math.min(1, opacity));
    }

    backdrop.style.setProperty('--video-scroll-opacity', opacity.toFixed(3));
    backdrop.classList.toggle('is-hidden', opacity <= 0.01);
    ticking = false;
  };

  const onScrollOrResize = () => {
    if (!ticking) {
      window.requestAnimationFrame(updateVideoOpacity);
      ticking = true;
    }
  };

  window.addEventListener('scroll', onScrollOrResize, { passive: true });
  window.addEventListener('resize', onScrollOrResize, { passive: true });
  updateVideoOpacity();
}


/* 9. Alt Sayfa Banner - İmleci Aktif Takip Eden Geometrik Şekiller ve Ağ Efekti */
function initBannerInteractiveCanvas() {
  const banner = document.querySelector('.page-banner');
  const canvas = banner ? banner.querySelector('.banner-canvas') : null;
  if (!banner || !canvas) return;

  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const shapes = ['hexagon', 'triangle', 'diamond', 'circle', 'plus'];
  const palette = [
    { r: 223, g: 192, b: 112 }, // KTÜ Altın
    { r: 56, g: 189, b: 248 },  // Açık Turkuaz
    { r: 255, g: 255, b: 255 }  // Beyaz
  ];

  let width = 0;
  let height = 0;
  let particles = [];
  let ripples = [];
  let time = 0;

  // İmleç ve imleci takip eden uydu şekiller
  const pointer = {
    x: 0,
    y: 0,
    targetX: 0,
    targetY: 0,
    active: false,
    alpha: 0
  };

  const followers = [
    { x: 0, y: 0, ease: 0.18, radius: 18, shape: 'hexagon', speed: 0.025, color: palette[0] },
    { x: 0, y: 0, ease: 0.11, radius: 30, shape: 'diamond', speed: -0.018, color: palette[1] },
    { x: 0, y: 0, ease: 0.07, radius: 42, shape: 'triangle', speed: 0.014, color: palette[2] }
  ];

  const createParticles = () => {
    const count = Math.max(22, Math.min(48, Math.floor((width * height) / 12000)));
    particles = Array.from({ length: count }, (_, idx) => {
      const x = Math.random() * width;
      const y = Math.random() * height;
      return {
        x,
        y,
        homeX: x,
        homeY: y,
        vx: (Math.random() - 0.5) * 0.55,
        vy: (Math.random() - 0.5) * 0.55,
        size: 7 + Math.random() * 10,
        angle: Math.random() * Math.PI * 2,
        spin: (Math.random() - 0.5) * 0.015,
        shape: shapes[idx % shapes.length],
        color: palette[idx % palette.length],
        baseAlpha: 0.22 + Math.random() * 0.22
      };
    });
  };

  const resize = () => {
    const rect = banner.getBoundingClientRect();
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    width = rect.width;
    height = rect.height;
    canvas.width = Math.max(1, Math.floor(width * dpr));
    canvas.height = Math.max(1, Math.floor(height * dpr));
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    createParticles();
  };

  const drawPolygon = (sides, radius) => {
    ctx.beginPath();
    for (let i = 0; i < sides; i++) {
      const a = (i * 2 * Math.PI) / sides - Math.PI / 2;
      const px = Math.cos(a) * radius;
      const py = Math.sin(a) * radius;
      if (i === 0) ctx.moveTo(px, py);
      else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();
  };

  const drawGeometricSymbol = (x, y, size, angle, shape, color, alpha, lineWidth = 1.5, fillRatio = 0.16) => {
    const { r, g, b } = color;
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(angle);
    ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${alpha.toFixed(3)})`;
    ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${(alpha * fillRatio).toFixed(3)})`;
    ctx.lineWidth = lineWidth;

    if (shape === 'hexagon') {
      drawPolygon(6, size);
      if (fillRatio > 0) ctx.fill();
    } else if (shape === 'triangle') {
      drawPolygon(3, size);
      if (fillRatio > 0) ctx.fill();
    } else if (shape === 'diamond') {
      drawPolygon(4, size);
      if (fillRatio > 0) ctx.fill();
    } else if (shape === 'circle') {
      ctx.beginPath();
      ctx.arc(0, 0, size * 0.72, 0, Math.PI * 2);
      ctx.stroke();
      if (fillRatio > 0) ctx.fill();
    } else {
      const arm = size * 0.78;
      ctx.beginPath();
      ctx.moveTo(-arm, 0);
      ctx.lineTo(arm, 0);
      ctx.moveTo(0, -arm);
      ctx.lineTo(0, arm);
      ctx.stroke();
    }

    ctx.restore();
  };

  const updatePointerFromClient = (clientX, clientY) => {
    const rect = banner.getBoundingClientRect();
    const inside =
      clientX >= rect.left &&
      clientX <= rect.right &&
      clientY >= rect.top &&
      clientY <= rect.bottom;

    if (inside) {
      const localX = clientX - rect.left;
      const localY = clientY - rect.top;
      pointer.targetX = localX;
      pointer.targetY = localY;

      if (!pointer.active) {
        pointer.x = localX;
        pointer.y = localY;
        followers.forEach((f) => {
          f.x = localX;
          f.y = localY;
        });
        pointer.active = true;
      }
    } else {
      pointer.active = false;
    }
  };

  const render = () => {
    time += 1;
    ctx.clearRect(0, 0, width, height);

    // İmleç görünürlüğünü yumuşakça aç/kapat
    pointer.alpha += ((pointer.active ? 1 : 0) - pointer.alpha) * 0.12;

    if (pointer.alpha > 0.01) {
      pointer.x += (pointer.targetX - pointer.x) * 0.22;
      pointer.y += (pointer.targetY - pointer.y) * 0.22;

      // İmleç çevresinde yumuşak ışık halesi
      const glow = ctx.createRadialGradient(pointer.x, pointer.y, 6, pointer.x, pointer.y, 190);
      glow.addColorStop(0, `rgba(223, 192, 112, ${(0.28 * pointer.alpha).toFixed(3)})`);
      glow.addColorStop(0.5, `rgba(56, 189, 248, ${(0.12 * pointer.alpha).toFixed(3)})`);
      glow.addColorStop(1, 'rgba(56, 189, 248, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(pointer.x, pointer.y, 190, 0, Math.PI * 2);
      ctx.fill();

      // İmleci gecikmeli takip eden 3 katmanlı geometrik sembol halkası
      followers.forEach((f, idx) => {
        f.x += (pointer.x - f.x) * f.ease;
        f.y += (pointer.y - f.y) * f.ease;
        const a = time * f.speed + idx * 1.1;
        drawGeometricSymbol(
          f.x,
          f.y,
          f.radius,
          a,
          f.shape,
          f.color,
          (0.62 - idx * 0.14) * pointer.alpha,
          1.4,
          0.08
        );
      });

      // İmleç etrafında dönen 3 küçük uydu noktası
      for (let k = 0; k < 3; k++) {
        const orbitAngle = time * 0.045 + (k * Math.PI * 2) / 3;
        const ox = pointer.x + Math.cos(orbitAngle) * 26;
        const oy = pointer.y + Math.sin(orbitAngle) * 26;
        ctx.fillStyle = `rgba(223, 192, 112, ${(0.85 * pointer.alpha).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(ox, oy, 2.4, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Tıklama dalgaları (ripples)
    for (let rIdx = ripples.length - 1; rIdx >= 0; rIdx--) {
      const rp = ripples[rIdx];
      rp.radius += 4.2;
      rp.alpha *= 0.94;
      drawGeometricSymbol(rp.x, rp.y, rp.radius, rp.angle, 'hexagon', palette[0], rp.alpha, 1.6, 0);
      if (rp.alpha < 0.02) ripples.splice(rIdx, 1);
    }

    const linkRadius = 135;
    const pointerRadius = 240;

    for (let i = 0; i < particles.length; i++) {
      const p = particles[i];

      p.x += p.vx;
      p.y += p.vy;
      p.angle += p.spin;

      // Sürtünme ile hızı dengede tut
      p.vx *= 0.985;
      p.vy *= 0.985;

      // Minimum doğal süzülme hareketi
      if (Math.hypot(p.vx, p.vy) < 0.25) {
        p.vx += (Math.random() - 0.5) * 0.08;
        p.vy += (Math.random() - 0.5) * 0.08;
      }

      if (p.x < -30) p.x = width + 30;
      if (p.x > width + 30) p.x = -30;
      if (p.y < -30) p.y = height + 30;
      if (p.y > height + 30) p.y = -30;

      let boost = 0;

      if (pointer.alpha > 0.05) {
        const dx = pointer.x - p.x;
        const dy = pointer.y - p.y;
        const dist = Math.hypot(dx, dy);

        if (dist < pointerRadius && dist > 1) {
          boost = (1 - dist / pointerRadius) * pointer.alpha;

          // Yakındaki şekiller imlece doğru aktif çekilir, çok yaklaşınca yörüngeye oturur
          if (dist > 46) {
            p.vx += (dx / dist) * boost * 0.24;
            p.vy += (dy / dist) * boost * 0.24;
          } else {
            p.vx -= (dx / dist) * 0.18;
            p.vy -= (dy / dist) * 0.18;
          }
          p.angle += boost * 0.055;

          // İmleç ile şekil arasında altın bağlantı çizgisi
          ctx.strokeStyle = `rgba(223, 192, 112, ${(boost * 0.58).toFixed(3)})`;
          ctx.lineWidth = 1.15;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(pointer.x, pointer.y);
          ctx.stroke();
        }
      }

      // Yakın şekiller arası ağ çizgisi
      for (let j = i + 1; j < particles.length; j++) {
        const q = particles[j];
        const d = Math.hypot(p.x - q.x, p.y - q.y);
        if (d < linkRadius) {
          const lineAlpha = (1 - d / linkRadius) * 0.18;
          ctx.strokeStyle = `rgba(255, 255, 255, ${lineAlpha.toFixed(3)})`;
          ctx.lineWidth = 0.9;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(q.x, q.y);
          ctx.stroke();
        }
      }

      const drawAlpha = Math.min(0.92, p.baseAlpha + boost * 0.62);
      const drawSize = p.size * (1 + boost * 0.38);
      drawGeometricSymbol(p.x, p.y, drawSize, p.angle, p.shape, p.color, drawAlpha, 1.5, 0.18);
    }

    window.requestAnimationFrame(render);
  };

  // window üzerinden dinle: header kenarı veya metin üstünde bile kesintisiz çalışır
  window.addEventListener('pointermove', (e) => {
    updatePointerFromClient(e.clientX, e.clientY);
  }, { passive: true });

  window.addEventListener('mousemove', (e) => {
    updatePointerFromClient(e.clientX, e.clientY);
  }, { passive: true });

  document.addEventListener('mouseleave', () => {
    pointer.active = false;
  });

  banner.addEventListener('click', (e) => {
    const rect = banner.getBoundingClientRect();
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    ripples.push({ x: cx, y: cy, radius: 14, angle: Math.random() * Math.PI, alpha: 0.75 });
    particles.forEach((p) => {
      const dx = p.x - cx;
      const dy = p.y - cy;
      const dist = Math.hypot(dx, dy);
      if (dist < 220 && dist > 1) {
        const force = (1 - dist / 220) * 4.5;
        p.vx += (dx / dist) * force;
        p.vy += (dy / dist) * force;
      }
    });
  });

  banner.addEventListener('touchmove', (e) => {
    if (!e.touches.length) return;
    updatePointerFromClient(e.touches[0].clientX, e.touches[0].clientY);
  }, { passive: true });

  banner.addEventListener('touchend', () => {
    pointer.active = false;
  });

  window.addEventListener('resize', resize, { passive: true });
  resize();
  render();
}


/* 10. Erişilebilirlik Paneli (Hızlı Profiller, Özel Ayarlar & localStorage) */
function initAccessibilityPanel() {
  const STORAGE_KEY = 'ktu_a11y_prefs_v1';

  const defaultState = {
    profile: null,
    fontScale: 'normal', // sm | normal | lg | xl
    colorFilter: 'none', // none | protanopia | deuteranopia | tritanopia | high-contrast | grayscale
    darkMode: false,
    blueLight: false,
    hideImages: false,
    dyslexia: false,
    letterSpacing: false,
    lineHeight: false,
    alignLeft: false,
    tts: false,
    readingGuide: false,
    highlightHeadings: false,
    highlightLinks: false,
    bigCursor: false,
    strongFocus: false,
    pauseMotion: false
  };

  let state = { ...defaultState };
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      state = { ...defaultState, ...JSON.parse(saved) };
    }
  } catch (e) {
    state = { ...defaultState };
  }

  // Okuma şeridi ve mavi ışık katmanı
  const guideEl = document.createElement('div');
  guideEl.className = 'a11y-reading-guide';
  guideEl.setAttribute('aria-hidden', 'true');
  document.body.appendChild(guideEl);

  const blueEl = document.createElement('div');
  blueEl.className = 'a11y-blue-light-layer';
  blueEl.setAttribute('aria-hidden', 'true');
  document.body.appendChild(blueEl);

  // Sabit sağ kenar Erişilebilirlik düğmesi
  const fab = document.createElement('button');
  fab.type = 'button';
  fab.className = 'a11y-fab';
  fab.id = 'a11yToggleBtn';
  fab.setAttribute('aria-label', 'Erişilebilirlik Panelini Aç');
  fab.setAttribute('aria-expanded', 'false');
  fab.setAttribute('title', 'Erişilebilirlik Ayarları');
  fab.innerHTML = '<i class="fa-solid fa-universal-access" aria-hidden="true"></i><span class="a11y-fab-badge" id="a11yBadge">0</span>';
  document.body.appendChild(fab);

  // Arka plan karartma ve yan çekmece paneli
  const backdrop = document.createElement('div');
  backdrop.className = 'a11y-backdrop';
  document.body.appendChild(backdrop);

  const drawer = document.createElement('aside');
  drawer.className = 'a11y-drawer';
  drawer.setAttribute('role', 'dialog');
  drawer.setAttribute('aria-modal', 'true');
  drawer.setAttribute('aria-label', 'Erişilebilirlik Ayarları Paneli');

  drawer.innerHTML = `
    <div class="a11y-header">
      <div class="a11y-title">
        <i class="fa-solid fa-universal-access" aria-hidden="true"></i>
        <span>Erişilebilirlik</span>
      </div>
      <button type="button" class="a11y-close-x" id="a11yCloseX" aria-label="Paneli Kapat">
        <i class="fa-solid fa-xmark" aria-hidden="true"></i>
      </button>
    </div>

    <div class="a11y-tabs" role="tablist">
      <button type="button" class="a11y-tab active" role="tab" aria-selected="true" data-tab="profiles">Hızlı Profiller</button>
      <button type="button" class="a11y-tab" role="tab" aria-selected="false" data-tab="custom">Özel Ayarlar</button>
    </div>

    <div class="a11y-body">
      <div class="a11y-tab-panel active" data-panel="profiles">
        <div class="a11y-grid">
          <button type="button" class="a11y-card-btn" data-profile="low-vision">
            <span class="a11y-card-icon"><i class="fa-solid fa-eye-low-vision"></i></span>
            <span>Az Gören</span>
          </button>
          <button type="button" class="a11y-card-btn" data-profile="dyslexia">
            <span class="a11y-card-icon"><i class="fa-solid fa-font"></i></span>
            <span>Disleksi</span>
          </button>
          <button type="button" class="a11y-card-btn" data-profile="adhd">
            <span class="a11y-card-icon"><i class="fa-solid fa-bullseye"></i></span>
            <span>DEHB</span>
          </button>
          <button type="button" class="a11y-card-btn" data-profile="epilepsy">
            <span class="a11y-card-icon"><i class="fa-solid fa-bolt"></i></span>
            <span>Epilepsi</span>
          </button>
          <button type="button" class="a11y-card-btn" data-profile="colorblind">
            <span class="a11y-card-icon"><i class="fa-solid fa-palette"></i></span>
            <span>Renk Körlüğü</span>
          </button>
          <button type="button" class="a11y-card-btn" data-profile="cataract">
            <span class="a11y-card-icon"><i class="fa-solid fa-circle-half-stroke"></i></span>
            <span>Katarakt</span>
          </button>
          <button type="button" class="a11y-card-btn" data-profile="elderly">
            <span class="a11y-card-icon"><i class="fa-solid fa-person-cane"></i></span>
            <span>Yaşlı Dostu</span>
          </button>
          <button type="button" class="a11y-card-btn" data-profile="motor">
            <span class="a11y-card-icon"><i class="fa-solid fa-hand"></i></span>
            <span>Motor Bozukluk</span>
          </button>
        </div>
      </div>

      <div class="a11y-tab-panel" data-panel="custom">
        <div class="a11y-section-label"><i class="fa-solid fa-eye"></i> Renk Körlüğü &amp; Kontrast</div>
        <div class="a11y-grid">
          <button type="button" class="a11y-card-btn" data-filter="protanopia">
            <span class="a11y-card-icon"><i class="fa-solid fa-circle"></i></span>
            <span>Kırmızı-Yeşil</span>
          </button>
          <button type="button" class="a11y-card-btn" data-filter="deuteranopia">
            <span class="a11y-card-icon"><i class="fa-solid fa-adjust"></i></span>
            <span>Yeşil-Kırmızı</span>
          </button>
          <button type="button" class="a11y-card-btn" data-filter="tritanopia">
            <span class="a11y-card-icon"><i class="fa-solid fa-droplet"></i></span>
            <span>Mavi-Sarı</span>
          </button>
          <button type="button" class="a11y-card-btn" data-filter="high-contrast">
            <span class="a11y-card-icon"><i class="fa-solid fa-circle-half-stroke"></i></span>
            <span>Yüksek Kontrast</span>
          </button>
        </div>

        <div class="a11y-section-label"><i class="fa-solid fa-sliders"></i> Arka Plan ve Görünüm</div>
        <div class="a11y-grid">
          <button type="button" class="a11y-card-btn" data-toggle="darkMode">
            <span class="a11y-card-icon"><i class="fa-solid fa-moon"></i></span>
            <span>Koyu Mod</span>
          </button>
          <button type="button" class="a11y-card-btn" data-toggle="blueLight">
            <span class="a11y-card-icon"><i class="fa-solid fa-sun"></i></span>
            <span>Mavi Işık</span>
          </button>
          <button type="button" class="a11y-card-btn" data-filter="grayscale">
            <span class="a11y-card-icon"><i class="fa-solid fa-droplet-slash"></i></span>
            <span>Gri Tonlama</span>
          </button>
          <button type="button" class="a11y-card-btn" data-toggle="hideImages">
            <span class="a11y-card-icon"><i class="fa-solid fa-image"></i></span>
            <span>Resim Gizle</span>
          </button>
        </div>

        <div class="a11y-section-label"><i class="fa-solid fa-text-height"></i> Yazı ve Metin</div>
        <div class="a11y-grid-3">
          <button type="button" class="a11y-compact-btn" data-font="sm">Küçült (-)</button>
          <button type="button" class="a11y-compact-btn" data-font="normal">Normal (A)</button>
          <button type="button" class="a11y-compact-btn" data-font="lg">Büyüt (+)</button>
        </div>
        <div class="a11y-grid a11y-grid-spaced">
          <button type="button" class="a11y-compact-btn" data-toggle="dyslexia">Disleksi Font</button>
          <button type="button" class="a11y-compact-btn" data-toggle="letterSpacing">Metin Boşluğu</button>
          <button type="button" class="a11y-compact-btn" data-toggle="lineHeight">Satır Aralığı</button>
          <button type="button" class="a11y-compact-btn" data-toggle="alignLeft">Sola Yasla</button>
        </div>

        <div class="a11y-section-label"><i class="fa-solid fa-book-open-reader"></i> Okuma Araçları</div>
        <div class="a11y-grid">
          <button type="button" class="a11y-card-btn" data-toggle="tts">
            <span class="a11y-card-icon"><i class="fa-solid fa-volume-high"></i></span>
            <span>Sesli Oku (Tıkla)</span>
          </button>
          <button type="button" class="a11y-card-btn" data-toggle="readingGuide">
            <span class="a11y-card-icon"><i class="fa-solid fa-ruler-horizontal"></i></span>
            <span>Okuma Şeridi</span>
          </button>
          <button type="button" class="a11y-card-btn" data-toggle="highlightHeadings">
            <span class="a11y-card-icon"><i class="fa-solid fa-heading"></i></span>
            <span>Başlık Vurgusu</span>
          </button>
          <button type="button" class="a11y-card-btn" data-toggle="bigCursor">
            <span class="a11y-card-icon"><i class="fa-solid fa-arrow-pointer"></i></span>
            <span>Büyük İmleç</span>
          </button>
          <button type="button" class="a11y-card-btn" data-toggle="highlightLinks">
            <span class="a11y-card-icon"><i class="fa-solid fa-link"></i></span>
            <span>Bağlantı Vurgusu</span>
          </button>
          <button type="button" class="a11y-card-btn" data-toggle="pauseMotion">
            <span class="a11y-card-icon"><i class="fa-solid fa-pause"></i></span>
            <span>Animasyon Durdur</span>
          </button>
        </div>
        <div class="a11y-tts-note" id="a11yTtsNote">
          Sesli Oku aktif: Sayfadaki herhangi bir başlığa veya paragrafa tıklayarak Türkçe dinleyebilirsiniz.
        </div>
      </div>
    </div>

    <div class="a11y-footer">
      <button type="button" class="a11y-reset-btn" id="a11yResetBtn">
        <i class="fa-solid fa-trash-can" aria-hidden="true"></i> Tümünü Sıfırla
      </button>
      <button type="button" class="a11y-close-btn" id="a11yCloseBtn">Kapat</button>
    </div>
  `;
  document.body.appendChild(drawer);

  const profilePresets = {
    'low-vision': { fontScale: 'lg', colorFilter: 'high-contrast', highlightLinks: true, bigCursor: true },
    'dyslexia': { dyslexia: true, letterSpacing: true, lineHeight: true, readingGuide: true, alignLeft: true },
    'adhd': { readingGuide: true, pauseMotion: true, highlightHeadings: true },
    'epilepsy': { pauseMotion: true, blueLight: true },
    'colorblind': { colorFilter: 'protanopia', highlightLinks: true, highlightHeadings: true },
    'cataract': { fontScale: 'xl', colorFilter: 'high-contrast', darkMode: true },
    'elderly': { fontScale: 'lg', bigCursor: true, highlightLinks: true, lineHeight: true },
    'motor': { bigCursor: true, strongFocus: true, pauseMotion: true, highlightLinks: true }
  };

  const badge = document.getElementById('a11yBadge');
  const ttsNote = document.getElementById('a11yTtsNote');

  const saveState = () => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  };

  const applyState = () => {
    const root = document.documentElement;
    root.classList.remove(
      'a11y-font-sm', 'a11y-font-lg', 'a11y-font-xl',
      'a11y-grayscale', 'a11y-high-contrast', 'a11y-cb-protanopia', 'a11y-cb-deuteranopia', 'a11y-cb-tritanopia',
      'a11y-dark-mode', 'a11y-blue-light', 'a11y-hide-images', 'a11y-dyslexia',
      'a11y-letter-spacing', 'a11y-line-height', 'a11y-align-left',
      'a11y-reading-guide-on', 'a11y-highlight-headings', 'a11y-highlight-links',
      'a11y-big-cursor', 'a11y-strong-focus', 'a11y-pause-motion', 'a11y-tts-active'
    );

    if (state.fontScale === 'sm') root.classList.add('a11y-font-sm');
    if (state.fontScale === 'lg') root.classList.add('a11y-font-lg');
    if (state.fontScale === 'xl') root.classList.add('a11y-font-xl');

    if (state.colorFilter === 'grayscale') root.classList.add('a11y-grayscale');
    if (state.colorFilter === 'high-contrast') root.classList.add('a11y-high-contrast');
    if (state.colorFilter === 'protanopia') root.classList.add('a11y-cb-protanopia');
    if (state.colorFilter === 'deuteranopia') root.classList.add('a11y-cb-deuteranopia');
    if (state.colorFilter === 'tritanopia') root.classList.add('a11y-cb-tritanopia');

    if (state.darkMode) root.classList.add('a11y-dark-mode');
    if (state.blueLight) root.classList.add('a11y-blue-light');
    if (state.hideImages) root.classList.add('a11y-hide-images');
    if (state.dyslexia) root.classList.add('a11y-dyslexia');
    if (state.letterSpacing) root.classList.add('a11y-letter-spacing');
    if (state.lineHeight) root.classList.add('a11y-line-height');
    if (state.alignLeft) root.classList.add('a11y-align-left');
    if (state.readingGuide) root.classList.add('a11y-reading-guide-on');
    if (state.highlightHeadings) root.classList.add('a11y-highlight-headings');
    if (state.highlightLinks) root.classList.add('a11y-highlight-links');
    if (state.bigCursor) root.classList.add('a11y-big-cursor');
    if (state.strongFocus) root.classList.add('a11y-strong-focus');
    if (state.pauseMotion) root.classList.add('a11y-pause-motion');
    if (state.tts) root.classList.add('a11y-tts-active');

    // Epilepsi / Animasyon Durdur aktifse arka plan videosunu da duraklat
    const heroVideo = document.getElementById('heroVideo');
    if (heroVideo && state.pauseMotion && !heroVideo.paused) {
      heroVideo.pause();
    }

    // Düğme aktif durumlarını güncelle
    drawer.querySelectorAll('[data-profile]').forEach((btn) => {
      btn.classList.toggle('active', state.profile === btn.dataset.profile);
    });
    drawer.querySelectorAll('[data-filter]').forEach((btn) => {
      btn.classList.toggle('active', state.colorFilter === btn.dataset.filter);
    });
    drawer.querySelectorAll('[data-font]').forEach((btn) => {
      const f = btn.dataset.font;
      const isMatch = state.fontScale === f || (f === 'lg' && state.fontScale === 'xl');
      btn.classList.toggle('active', isMatch);
    });
    drawer.querySelectorAll('[data-toggle]').forEach((btn) => {
      btn.classList.toggle('active', Boolean(state[btn.dataset.toggle]));
    });

    if (ttsNote) {
      ttsNote.classList.toggle('visible', Boolean(state.tts));
    }

    // Aktif ayar sayacı rozeti
    let activeCount = 0;
    if (state.fontScale !== 'normal') activeCount++;
    if (state.colorFilter !== 'none') activeCount++;
    ['darkMode', 'blueLight', 'hideImages', 'dyslexia', 'letterSpacing', 'lineHeight',
     'alignLeft', 'tts', 'readingGuide', 'highlightHeadings', 'highlightLinks',
     'bigCursor', 'strongFocus', 'pauseMotion'].forEach((k) => {
      if (state[k]) activeCount++;
    });

    if (badge) {
      badge.textContent = String(activeCount);
      badge.classList.toggle('visible', activeCount > 0);
    }

    saveState();
  };

  // Panel aç / kapat
  const setDrawerOpen = (open) => {
    drawer.classList.toggle('open', open);
    backdrop.classList.toggle('open', open);
    document.body.classList.toggle('a11y-scroll-lock', open);
    fab.setAttribute('aria-expanded', String(open));
    if (open) {
      const mainNav = document.getElementById('mainNav');
      const menuBtn = document.getElementById('menuToggle');
      const siteHeader = document.querySelector('.site-header');
      if (mainNav && mainNav.classList.contains('open')) {
        mainNav.classList.remove('open');
        if (siteHeader) siteHeader.classList.remove('menu-open');
        if (menuBtn) {
          menuBtn.setAttribute('aria-expanded', 'false');
          const icon = menuBtn.querySelector('i');
          if (icon) icon.className = 'fa-solid fa-bars';
        }
        closeAllDropdowns();
      }
    }
  };

  fab.addEventListener('click', (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDrawerOpen(!drawer.classList.contains('open'));
  });
  backdrop.addEventListener('click', () => setDrawerOpen(false));
  drawer.querySelector('#a11yCloseX').addEventListener('click', () => setDrawerOpen(false));
  drawer.querySelector('#a11yCloseBtn').addEventListener('click', () => setDrawerOpen(false));

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && drawer.classList.contains('open')) {
      setDrawerOpen(false);
    }
  });

  // Sekme geçişleri
  drawer.querySelectorAll('.a11y-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      const target = tab.dataset.tab;
      drawer.querySelectorAll('.a11y-tab').forEach((t) => {
        const isTarget = t.dataset.tab === target;
        t.classList.toggle('active', isTarget);
        t.setAttribute('aria-selected', String(isTarget));
      });
      drawer.querySelectorAll('.a11y-tab-panel').forEach((p) => {
        p.classList.toggle('active', p.dataset.panel === target);
      });
    });
  });

  // Hızlı Profiller
  drawer.querySelectorAll('[data-profile]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.profile;
      if (state.profile === key) {
        state = { ...defaultState };
      } else {
        state = { ...defaultState, ...profilePresets[key], profile: key };
      }
      applyState();
    });
  });

  // Renk Filtreleri
  drawer.querySelectorAll('[data-filter]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.filter;
      state.profile = null;
      state.colorFilter = state.colorFilter === f ? 'none' : f;
      applyState();
    });
  });

  // Yazı Boyutu
  drawer.querySelectorAll('[data-font]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const f = btn.dataset.font;
      state.profile = null;
      if (f === 'lg' && state.fontScale === 'lg') {
        state.fontScale = 'xl';
      } else {
        state.fontScale = f;
      }
      applyState();
    });
  });

  // İkili Aç/Kapa Özellikleri
  drawer.querySelectorAll('[data-toggle]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const key = btn.dataset.toggle;
      state.profile = null;
      state[key] = !state[key];
      if (key === 'tts' && !state.tts && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      applyState();
    });
  });

  // Tümünü Sıfırla
  drawer.querySelector('#a11yResetBtn').addEventListener('click', () => {
    state = { ...defaultState };
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    applyState();
  });

  // Okuma şeridi imleç/dokunma takibi
  const moveGuide = (y) => {
    if (!state.readingGuide) return;
    document.documentElement.style.setProperty('--a11y-guide-y', `${y}px`);
  };
  window.addEventListener('mousemove', (e) => moveGuide(e.clientY), { passive: true });
  window.addEventListener('touchmove', (e) => {
    if (e.touches.length) moveGuide(e.touches[0].clientY);
  }, { passive: true });

  // Sesli Oku (Web Speech API - Türkçe)
  document.addEventListener('click', (e) => {
    if (!state.tts) return;
    if (e.target.closest('.a11y-drawer, .a11y-fab, a, button, input, select, textarea, label')) return;
    const readable = e.target.closest('main h1, main h2, main h3, main h4, main p, main li, main td');
    if (!readable) return;
    const text = readable.textContent.trim();
    if (!text || !('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = 'tr-TR';
    utter.rate = 0.96;
    window.speechSynthesis.speak(utter);
  });

  applyState();
}
