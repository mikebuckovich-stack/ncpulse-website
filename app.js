function handleHeroSignup(e) {
      e.preventDefault();
      document.querySelector('.signup-form').style.display = 'none';
      document.getElementById('hero-success').style.display = 'flex';
    }

    function handleCtaSignup(e) {
      e.preventDefault();
      document.querySelector('.cta-form').style.display = 'none';
      document.getElementById('cta-success').style.display = 'flex';
    }

    // Smooth nav background on scroll
    const nav = document.querySelector('nav');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 40) {
        nav.style.background = 'rgba(6,40,61,0.98)';
      } else {
        nav.style.background = 'rgba(6,40,61,0.92)';
      }
    });

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ── Scroll reveals ─────────────────────────────── */
    (function () {
      const targets = document.querySelectorAll(
        '.pillar, .audience-card, .timeline-item, .section .section-eyebrow, .section .section-heading, .pillars .section-eyebrow, .pillars .section-heading, .community .section-eyebrow, .community .section-heading, .community-figure'
      );
      if (reduceMotion) return;
      targets.forEach((el, i) => {
        el.classList.add('reveal');
        el.style.transitionDelay = (Math.min(i % 4, 3) * 70) + 'ms';
      });
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
        });
      }, { threshold: 0.15 });
      targets.forEach((el) => io.observe(el));
    })();

    /* ── Count-up stats ─────────────────────────────── */
    (function () {
      const nums = document.querySelectorAll('.stat-num');
      const parse = (el) => {
        const unit = el.querySelector('.unit');
        const unitText = unit ? unit.textContent : '';
        const target = parseInt(el.textContent.replace(/[^0-9]/g, ''), 10) || 0;
        return { unitText, target };
      };
      const animate = (el) => {
        const { unitText, target } = parse(el);
        if (reduceMotion || target === 0) {
          el.innerHTML = target.toLocaleString() + (unitText ? '<span class="unit">' + unitText + '</span>' : '');
          return;
        }
        const dur = 1400, start = performance.now();
        const tick = (now) => {
          const t = Math.min((now - start) / dur, 1);
          const eased = 1 - Math.pow(1 - t, 3);
          const val = Math.round(target * eased);
          el.innerHTML = val.toLocaleString() + (unitText ? '<span class="unit">' + unitText + '</span>' : '');
          if (t < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      };
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) { animate(e.target); io.unobserve(e.target); }
        });
      }, { threshold: 0.5 });
      nums.forEach((el) => io.observe(el));
    })();

    /* ── Hero ecosystem network ─────────────────────── */
    (function () {
      const canvas = document.querySelector('.hero-net');
      if (!canvas || reduceMotion) { if (canvas) canvas.style.display = 'none'; return; }
      const ctx = canvas.getContext('2d');
      let w, h, dpr, nodes = [], links = [], pulses = [], raf;

      function build() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        const rect = canvas.parentElement.getBoundingClientRect();
        if (!rect.width || !rect.height) { requestAnimationFrame(build); return; }
        w = rect.width; h = rect.height;
        canvas.width = w * dpr; canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        const count = Math.max(18, Math.min(40, Math.round(w / 46)));
        nodes = Array.from({ length: count }, () => ({
          x: Math.random() * w, y: Math.random() * h,
          vx: (Math.random() - 0.5) * 0.22, vy: (Math.random() - 0.5) * 0.22,
          r: 1.4 + Math.random() * 1.8,
          hot: Math.random() < 0.18
        }));
      }

      function spawnPulse() {
        if (nodes.length < 2) return;
        const a = (Math.random() * nodes.length) | 0;
        let b = (Math.random() * nodes.length) | 0;
        if (b === a) b = (b + 1) % nodes.length;
        pulses.push({ a, b, t: 0, speed: 0.012 + Math.random() * 0.014 });
      }

      let last = 0;
      function frame(now) {
        ctx.clearRect(0, 0, w, h);
        // move
        for (const n of nodes) {
          n.x += n.vx; n.y += n.vy;
          if (n.x < 0 || n.x > w) n.vx *= -1;
          if (n.y < 0 || n.y > h) n.vy *= -1;
        }
        // links
        const maxD = 150;
        for (let i = 0; i < nodes.length; i++) {
          for (let j = i + 1; j < nodes.length; j++) {
            const a = nodes[i], b = nodes[j];
            const dx = a.x - b.x, dy = a.y - b.y;
            const d = Math.hypot(dx, dy);
            if (d < maxD) {
              const o = (1 - d / maxD) * 0.18;
              ctx.strokeStyle = 'rgba(151,188,215,' + o + ')';
              ctx.lineWidth = 1;
              ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
            }
          }
        }
        // nodes
        for (const n of nodes) {
          ctx.beginPath();
          ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
          ctx.fillStyle = n.hot ? 'rgba(247,130,26,0.9)' : 'rgba(201,221,236,0.55)';
          ctx.fill();
        }
        // pulses travelling node->node
        for (let k = pulses.length - 1; k >= 0; k--) {
          const p = pulses[k];
          p.t += p.speed;
          if (p.t >= 1) { pulses.splice(k, 1); continue; }
          const a = nodes[p.a], b = nodes[p.b];
          if (!a || !b) { pulses.splice(k, 1); continue; }
          const x = a.x + (b.x - a.x) * p.t, y = a.y + (b.y - a.y) * p.t;
          const fade = Math.sin(p.t * Math.PI);
          ctx.beginPath();
          ctx.arc(x, y, 2.6, 0, Math.PI * 2);
          ctx.fillStyle = 'rgba(247,130,26,' + (0.9 * fade) + ')';
          ctx.shadowColor = 'rgba(247,130,26,0.7)'; ctx.shadowBlur = 10;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
        if (now - last > 900) { last = now; if (pulses.length < 6) spawnPulse(); }
        raf = requestAnimationFrame(frame);
      }

      let rt;
      window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(build, 200); });
      window.addEventListener('load', build);
      build();
      raf = requestAnimationFrame(frame);
    })();
