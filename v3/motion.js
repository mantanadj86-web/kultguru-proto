/* ==========================================================================
   КУЛЬТГУРУ v3 — THEATRICAL MOTION PACK (ZERO DEPENDENCIES, 60 FPS)
   1. Режим «Гаснет свет в зале» + золотой луч рампы за курсором
   2. 3D-переворот живого билета на 180° (клик по билету)
   3. Оптическая лупа-бинокль 2.1× на фото спектаклей (Glass Lens)
   4. Одометр цифр + Магнитные CTA-кнопки
   5. Театральная пасхалка «На бис!» (5 кликов по логотипу К -> промокод BIS10)
   ========================================================================== */

(function () {
  'use strict';

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(pointer: coarse)').matches;

  // ---------- 1. NIGHT HALL THEME («Гаснет свет в зале») + CURSOR LAMP ----------
  function initNightHall() {
    const lamp = document.createElement('div');
    lamp.className = 'hall-cursor-lamp';
    document.body.appendChild(lamp);

    let tx = window.innerWidth * 0.5, ty = window.innerHeight * 0.4;
    let cx = tx, cy = ty;

    if (!isTouch && !reducedMotion) {
      window.addEventListener('pointermove', (e) => { tx = e.clientX; ty = e.clientY; }, { passive: true });
      (function loopLamp() {
        cx += (tx - cx) * 0.12;
        cy += (ty - cy) * 0.12;
        lamp.style.setProperty('--lx', cx.toFixed(1) + 'px');
        lamp.style.setProperty('--ly', cy.toFixed(1) + 'px');
        requestAnimationFrame(loopLamp);
      })();
    }

    function applyTheme(theme) {
      if (theme === 'hall') {
        document.documentElement.setAttribute('data-theme', 'hall');
      } else {
        document.documentElement.removeAttribute('data-theme');
      }
      const btn = document.getElementById('hallThemeBtn');
      if (btn) btn.textContent = theme === 'hall' ? '☀ Дневная касса' : '🌙 Свет в зале';
    }

    const saved = localStorage.getItem('kg3_theme') || 'light';
    applyTheme(saved);

    document.addEventListener('click', (e) => {
      const btn = e.target.closest('#hallThemeBtn');
      if (!btn) return;
      const next = document.documentElement.getAttribute('data-theme') === 'hall' ? 'light' : 'hall';
      localStorage.setItem('kg3_theme', next);
      applyTheme(next);
      window.KG3?.showToast(next === 'hall' ? 'Режим «Гаснет свет в зале» — ведите курсором луч рампы!' : 'Включён дневной режим кассы');
    });
  }

  // ---------- 2. 3D FLIP TICKET ON CLICK ----------
  function initTicketFlip() {
    const card = document.getElementById('homeHoloCard');
    if (!card) return;
    card.addEventListener('click', () => {
      card.classList.toggle('is-flipped');
    });
  }

  // ---------- 3. OPTICAL GLASS LENS (2.1x spring magnifier on hover) ----------
  function initGlassLens() {
    if (isTouch || reducedMotion) return;
    const lens = document.createElement('div');
    lens.className = 'glass-lens';
    document.body.appendChild(lens);

    let activeEl = null;
    let tx = 0, ty = 0, cx = 0, cy = 0;
    const ZOOM = 2.1;

    function getActiveImg(el) {
      if (el.tagName === 'IMG') return el;
      return el.querySelector('img.is-active') || el.querySelector('img');
    }

    document.addEventListener('pointermove', (e) => {
      tx = e.clientX; ty = e.clientY;
      const target = e.target.closest('[data-lens]');
      if (!target || e.target.closest('button, a')) {
        if (activeEl) { activeEl = null; lens.classList.remove('is-active'); }
        return;
      }
      const img = getActiveImg(target);
      if (!img) return;
      if (activeEl !== target) {
        activeEl = target;
        cx = tx; cy = ty;
        lens.classList.add('is-active');
      }
      const r = img.getBoundingClientRect();
      lens.style.backgroundImage = `url("${img.currentSrc || img.src}")`;
      lens.style.backgroundSize = `${(r.width * ZOOM).toFixed(0)}px ${(r.height * ZOOM).toFixed(0)}px`;
      const rx = Math.max(0, Math.min(r.width, e.clientX - r.left));
      const ry = Math.max(0, Math.min(r.height, e.clientY - r.top));
      const bx = -(rx * ZOOM - 69);
      const by = -(ry * ZOOM - 69);
      lens.style.backgroundPosition = `${bx.toFixed(1)}px ${by.toFixed(1)}px`;
    }, { passive: true });

    (function loopLens() {
      if (activeEl) {
        cx += (tx - cx) * 0.22;
        cy += (ty - cy) * 0.22;
        lens.style.left = cx.toFixed(1) + 'px';
        lens.style.top = cy.toFixed(1) + 'px';
      }
      requestAnimationFrame(loopLens);
    })();
  }

  // ---------- 4. ODOMETER NUMBERS + MAGNETIC CTA BUTTONS ----------
  function animateOdometer(el, targetNum, suffix = '', duration = 700) {
    if (!el || reducedMotion) {
      if (el) el.textContent = new Intl.NumberFormat('ru-RU').format(targetNum) + suffix;
      return;
    }
    const startVal = Number(el.dataset.odoCurrent || 0);
    const startTime = performance.now();
    function step(now) {
      const p = Math.min(1, (now - startTime) / duration);
      const ease = 1 - Math.pow(1 - p, 3);
      const val = Math.round(startVal + (targetNum - startVal) * ease);
      el.textContent = new Intl.NumberFormat('ru-RU').format(val) + suffix;
      if (p < 1) requestAnimationFrame(step);
      else el.dataset.odoCurrent = String(targetNum);
    }
    requestAnimationFrame(step);
  }
  window.KG3Odo = animateOdometer;

  function initOdometersAndMagnetics() {
    document.querySelectorAll('[data-odo]').forEach((el) => {
      const target = Number(el.dataset.odo);
      const suffix = el.dataset.odoSuffix || '';
      setTimeout(() => animateOdometer(el, target, suffix, 950), 320);
    });

    if (isTouch || reducedMotion) return;
    document.querySelectorAll('.hero .btn, .vip-grid .btn').forEach((btn) => {
      btn.classList.add('btn-magnetic');
      btn.addEventListener('pointermove', (e) => {
        const r = btn.getBoundingClientRect();
        const dx = ((e.clientX - (r.left + r.width / 2)) / (r.width / 2)) * 7;
        const dy = ((e.clientY - (r.top + r.height / 2)) / (r.height / 2)) * 5;
        btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
      });
      btn.addEventListener('pointerleave', () => {
        btn.style.transform = '';
      });
    });
  }

  // ---------- 5. EASTER EGG «ВЫЗВАТЬ НА БИС!» (5 clicks on logo "К") ----------
  function launchBisConfetti() {
    const c = document.createElement('canvas');
    c.className = 'bis-canvas';
    c.width = window.innerWidth;
    c.height = window.innerHeight;
    document.body.appendChild(c);
    const ctx = c.getContext('2d');
    const colors = ['#E5C27A', '#C59B4E', '#9E1B32', '#FFF3D1', '#D8B165'];
    const parts = Array.from({ length: 110 }, () => ({
      x: Math.random() * c.width,
      y: -20 - Math.random() * 240,
      w: 6 + Math.random() * 7,
      h: 4 + Math.random() * 6,
      vy: 2.5 + Math.random() * 4,
      vx: (Math.random() - 0.5) * 2.5,
      rot: Math.random() * Math.PI * 2,
      vr: (Math.random() - 0.5) * 0.16,
      col: colors[Math.floor(Math.random() * colors.length)]
    }));
    const start = performance.now();
    (function draw(now) {
      ctx.clearRect(0, 0, c.width, c.height);
      const alpha = Math.max(0, 1 - (now - start) / 3400);
      parts.forEach((p) => {
        p.x += p.vx; p.y += p.vy; p.rot += p.vr;
        ctx.save();
        ctx.globalAlpha = alpha;
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot);
        ctx.fillStyle = p.col;
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      if (now - start < 3400) requestAnimationFrame(draw);
      else c.remove();
    })(start);
  }

  function initEasterEgg() {
    let clicks = 0, timer = null;
    document.addEventListener('click', (e) => {
      const mark = e.target.closest('.brand-mark');
      if (!mark) return;
      e.preventDefault();
      clicks++;
      clearTimeout(timer);
      timer = setTimeout(() => { clicks = 0; }, 2200);
      if (clicks === 3) window.KG3?.showToast('Ещё 2 клика по логотипу — и случится театральное чудо…');
      if (clicks >= 5) {
        clicks = 0;
        launchBisConfetti();
        const modal = document.getElementById('bisModal');
        if (modal) window.KG3?.openModal('bisModal');
        else window.KG3?.showToast('Браво! Секретный промокод на бис: BIS10');
      }
    });
  }

  window.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
      initNightHall();
      initTicketFlip();
      initGlassLens();
      initOdometersAndMagnetics();
      initEasterEgg();
    }, 60);
  });
})();
