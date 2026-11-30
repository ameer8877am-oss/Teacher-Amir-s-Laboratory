/* تجارب إضافية (2) للأول المتوسط: حالات المادة، نسيم البر والبحر، الحمل، الإشعاع، التبخر والتكاثف، التسامي */
(function () {
  const prevLab = window.renderLabView;
  const $ = h => { const d = document.createElement('div'); d.innerHTML = h; return d.firstElementChild; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const BOX = 'background:#e2e8f0;border-radius:14px;overflow:hidden;margin-top:.5rem';
  const HINT = t => '<p style="text-align:center;color:#38bdf8;font-weight:800;margin:.3rem 0">☝️ ' + t + '</p>';
  const BTN = 'class="mode-btn is-active" type="button" style="margin:.4rem .2rem"';
  const ok = t => '<span style="color:#34d399">' + t + '</span>';
  const stp = (n, t, s) => '<div style="color:' + (s === 2 ? '#34d399' : s === 1 ? '#60a5fa' : 'var(--muted)') + ';font-weight:' + (s === 1 ? 800 : 600) + '">' + (s === 2 ? '✅' : n) + ' ' + t + '</div>';
  const row = (l, v) => '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:.55rem .8rem;border-top:1px solid var(--border)"><span style="color:var(--muted);font-size:.88rem">' + l + '</span><b dir="ltr" style="font-size:1.05rem">' + v + '</b></div>';
  const panel = (law, steps, rows) => '<div style="background:var(--bg-card-2);border:1px solid var(--border);border-radius:14px;margin-top:.6rem;overflow:hidden"><div style="background:rgba(59,130,246,.18);padding:.55rem .8rem;font-weight:800;text-align:center;line-height:1.9">📐 ' + law + '</div><div style="padding:.5rem .8rem;font-size:.88rem;line-height:1.9">' + steps + '</div>' + rows + '</div>';
  const sel = (k, o) => '<select data-s="' + k + '" style="padding:.4rem;border-radius:8px;margin:.3rem 0">' + o.map(x => '<option value="' + x[1] + '">' + x[0] + '</option>').join('') + '</select>';
  const hit = r => '<circle r="' + r + '" fill="transparent" pointer-events="all"/>';
  const SV = h => '<svg style="direction:ltr" viewBox="0 0 320 ' + h + '" width="100%">';
  const flameSvg = '<path d="M0 -26C10 -14 12 -4 0 8-12 -4-10 -14 0 -26Z" fill="#f97316"/><path d="M0 -14C5 -8 6 -2 0 4-6 -2-5 -8 0 -14Z" fill="#fde047"/>';
  const arrow = (x1, y1, x2, y2, c) => {
    const L = Math.hypot(x2 - x1, y2 - y1); if (L < 8) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), bx = x2 - 12 * Math.cos(a), by = y2 - 12 * Math.sin(a), nx = -Math.sin(a) * 7, ny = Math.cos(a) * 7;
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + bx + '" y2="' + by + '" stroke="' + c + '" stroke-width="4"/><polygon points="' + x2 + ',' + y2 + ' ' + (bx + nx) + ',' + (by + ny) + ' ' + (bx - nx) + ',' + (by - ny) + '" fill="' + c + '"/>';
  };
  function drag(svg, g, o) {
    svg.style.touchAction = 'none'; svg.style.pointerEvents = 'none'; g.style.cursor = 'grab';
    const pt = e => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
    let on = false, dx = 0, dy = 0;
    g.addEventListener('pointerdown', e => { e.preventDefault(); on = true; const p = pt(e), c = o.pos(); dx = c[0] - p.x; dy = c[1] - p.y; g.setPointerCapture(e.pointerId); if (o.start) o.start(); });
    g.addEventListener('pointermove', e => { if (!on) return; const p = pt(e); o.move(p.x + dx, p.y + dy); });
    const up = () => { if (!on) return; on = false; if (o.end) o.end(); };
    g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up);
  }
  const loop = (el, fn) => { const f = () => { if (!el.isConnected) return; fn(); requestAnimationFrame(f); }; requestAnimationFrame(f); };

  /* ===== ف1) حالات المادة وخواصها ===== */
  function statesExp() {
    const el = $('<div>' + HINT('اسحب المقبض الأحمر على المحرار لتبريد الماء أو تسخينه') +
      '<div style="' + BOX + '">' + SV(300) + '<rect width="320" height="300" fill="#e2e8f0"/><rect data-lq x="62" y="135" width="166" height="123"/><path d="M60 60V262H230V60" fill="none" stroke="#475569" stroke-width="4"/><g data-pt></g>' +
      '<rect x="262" y="60" width="16" height="200" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="2"/>' +
      '<line x1="256" x2="262" y1="233" y2="233" stroke="#334155"/><text x="252" y="237" text-anchor="end" font-size="10" fill="#334155">0</text><line x1="256" x2="262" y1="100" y2="100" stroke="#334155"/><text x="252" y="104" text-anchor="end" font-size="10" fill="#334155">100</text>' +
      '<g data-hd><circle r="12" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>' + hit(28) + '</g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    const P = Array.from({ length: 30 }, (_, i) => { const a = Math.random() * 6.28; return { x: 70 + Math.random() * 150, y: 140 + Math.random() * 110, vx: Math.cos(a), vy: Math.sin(a), c: i % 6, r: Math.floor(i / 6) }; });
    let T = 20; const st = () => T < 0 ? 0 : T < 100 ? 1 : 2;
    const info = [['جليد (صلب)', 'ثابت', 'ثابت', 'منتظمة متقاربة تهتز في أماكنها'], ['ماء (سائل)', 'شكل الإناء', 'ثابت', 'متقاربة وتنزلق فوق بعضها'], ['بخار (غاز)', 'شكل الإناء', 'يملأ الإناء كله', 'متباعدة جداً وسريعة الحركة']];
    const step = () => {
      const s = st(), sp = s === 1 ? 1.2 : 3, y0 = s === 2 ? 66 : 135;
      P.forEach(p => {
        if (s === 0) { p.x += (80 + p.c * 28 - p.x) * .15 + (Math.random() - .5) * .8; p.y += (170 + p.r * 20 - p.y) * .15 + (Math.random() - .5) * .8; return; }
        const m = Math.hypot(p.vx, p.vy) || 1; p.vx = p.vx / m * sp; p.vy = p.vy / m * sp; p.x += p.vx; p.y += p.vy;
        if (p.x < 66) { p.x = 66; p.vx = Math.abs(p.vx); } if (p.x > 224) { p.x = 224; p.vx = -Math.abs(p.vx); }
        if (p.y < y0) { if (s === 1) p.y += 3; else { p.y = y0; p.vy = Math.abs(p.vy); } } if (p.y > 256) { p.y = 256; p.vy = -Math.abs(p.vy); }
      });
      const lq = q('[data-lq]'); lq.style.display = s === 2 ? 'none' : ''; lq.setAttribute('fill', s === 0 ? '#bae6fd' : '#38bdf8'); lq.setAttribute('opacity', s === 0 ? .7 : .45);
      q('[data-pt]').innerHTML = P.map(p => '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="6" fill="' + (s === 0 ? '#0ea5e9' : s === 1 ? '#2563eb' : '#6366f1') + '"/>').join('');
    };
    const render = () => {
      const s = st(), i = info[s]; q('[data-hd]').setAttribute('transform', 'translate(270,' + (260 - (T + 20) / 150 * 200) + ')');
      q('[data-p]').innerHTML = panel('الصلب: شكل وحجم ثابتان &nbsp;|&nbsp; السائل: شكل الإناء &nbsp;|&nbsp; الغاز: يملأ الإناء',
        stp('①', 'ابدأ والماء سائل (20 °C)', 2) + stp('②', 'برّد المحرار تحت 0 °C فيتجمد', T < 0 ? 2 : 0) + stp('③', 'سخّنه فوق 100 °C فيصير بخاراً', T >= 100 ? 2 : 0),
        row('درجة الحرارة', T + ' °C') + row('الحالة', ok(i[0])) + row('الشكل', i[1]) + row('الحجم', i[2]) + row('الجسيمات', i[3]));
    };
    drag(svg, q('[data-hd]'), { pos: () => [270, 260 - (T + 20) / 150 * 200], move: (x, y) => { T = clamp(Math.round(-20 + (260 - y) / 200 * 150), -20, 130); render(); } });
    render(); loop(el, step);
    return el;
  }

  /* ===== ف4) نسيم البر والبحر ===== */
  function seaExp() {
    const el = $('<div>' + HINT('اسحب مقبض الزمن لتنتقل من النهار إلى الليل') +
      '<div style="' + BOX + '">' + SV(300) + '<rect data-sk width="320" height="200"/><g data-sn></g>' +
      '<rect y="190" width="150" height="72" fill="#0ea5e9"/><path d="M0 200q12-8 25 0t25 0 25 0 25 0 25 0 25 0" stroke="#fff" fill="none" stroke-width="2" opacity=".7"/>' +
      '<polygon points="150,190 320,190 320,262 150,262" fill="#a3a047"/><polygon points="150,190 200,150 250,190" fill="#65a30d"/><polygon points="230,190 275,140 320,190" fill="#4d7c0f"/>' +
      '<g data-ar></g><rect y="262" width="320" height="38" fill="#1e293b"/><line x1="40" y1="281" x2="280" y2="281" stroke="#94a3b8" stroke-width="4"/>' +
      [6, 12, 18, 24, 30].map(h => '<text x="' + (40 + (h - 6) * 10) + '" y="296" text-anchor="middle" font-size="9" fill="#94a3b8">' + (h % 24) + '</text>').join('') +
      '<text x="75" y="224" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">البحر</text><text x="235" y="240" text-anchor="middle" font-size="12" font-weight="800" fill="#1a2e05">اليابسة</text>' +
      '<g data-kn><circle r="12" fill="#fbbf24" stroke="#92400e" stroke-width="2"/>' + hit(28) + '</g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let h = 12;
    const mix = (a, b, t) => a.map((v, i) => Math.round(v + (b[i] - v) * t));
    const render = () => {
      const sunH = Math.sin(2 * Math.PI * (h - 6) / 24), land = 22 + 9 * Math.sin(2 * Math.PI * (h - 8) / 24), sea = 22 + 1.5 * Math.sin(2 * Math.PI * (h - 10) / 24), d = land - sea;
      const c = mix([15, 23, 42], [125, 211, 252], clamp((sunH + .25) / 1.1, 0, 1)); q('[data-sk]').setAttribute('fill', 'rgb(' + c.join(',') + ')');
      const day = h < 18 || h >= 30, u = ((h - 6) % 12) / 12, sx = 40 + 240 * u, sy = 150 - 100 * Math.sin(Math.PI * u);
      q('[data-sn]').innerHTML = h >= 6 && h < 18 ? '<circle cx="' + sx + '" cy="' + sy + '" r="16" fill="#fbbf24"/>' : '<circle cx="' + sx + '" cy="' + sy + '" r="13" fill="#e5e7eb"/><circle cx="' + (sx + 6) + '" cy="' + (sy - 3) + '" r="11" fill="rgb(' + c.join(',') + ')"/>';
      const L = clamp(Math.abs(d) * 9, 0, 70), seaB = d > .4, landB = d < -.4;
      q('[data-ar]').innerHTML = seaB ? arrow(70, 182, 70 + L + 40, 182, '#fff') + arrow(250, 120, 250 - L - 40, 120, '#fff') + arrow(235, 180, 235, 130, '#ef4444')
        : landB ? arrow(250, 182, 250 - L - 40, 182, '#fff') + arrow(70, 120, 70 + L + 40, 120, '#fff') + arrow(75, 180, 75, 130, '#ef4444') : '';
      q('[data-kn]').setAttribute('transform', 'translate(' + (40 + (h - 6) * 10) + ',281)');
      const hh = Math.floor(h) % 24, mm = (h % 1) ? '30' : '00', name = seaB ? 'نسيم البحر ⟵ من البحر إلى اليابسة' : landB ? 'نسيم البر ⟵ من اليابسة إلى البحر' : 'لا رياح تقريباً (الحرارتان متقاربتان)';
      q('[data-p]').innerHTML = panel('اليابسة تسخن وتبرد أسرع من الماء ⟵ يرتفع الهواء الأسخن ⟵ تيارات حمل',
        stp('①', 'حرّك الزمن إلى ما بعد الظهر: اليابسة أسخن', d > .4 ? 2 : 1) + stp('②', 'الهواء الساخن فوق اليابسة يرتفع وهواء البحر يحل محله', seaB ? 2 : 0) + stp('③', 'حرّك الزمن إلى الليل: تنعكس الحالة', landB ? 2 : 0),
        row('الوقت', hh + ':' + mm) + row('حرارة اليابسة', land.toFixed(1) + ' °C') + row('حرارة البحر', sea.toFixed(1) + ' °C') + row('النتيجة', ok(name)));
    };
    drag(svg, q('[data-kn]'), { pos: () => [40 + (h - 6) * 10, 281], move: x => { h = clamp(Math.round((x - 40) / 10 * 2) / 2, 6, 30); render(); } });
    render();
    return el;
  }

  /* ===== ف4) الحمل ===== */
  function convExp() {
    const el = $('<div>' + HINT('أمسك اللهب وضعه تحت الكأس وراقب حركة الماء') +
      '<div style="' + BOX + '">' + SV(300) + '<rect width="320" height="300" fill="#e2e8f0"/><rect y="282" width="320" height="18" fill="#a16207"/>' +
      '<rect data-wt x="92" y="90" width="136" height="140"/><path d="M90 70V232H230V70" fill="none" stroke="#475569" stroke-width="4"/><g data-pt></g>' +
      '<g data-fl>' + flameSvg + hit(34) + '</g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let H = 0, fx = 270, fy = 262; const th = Array.from({ length: 16 }, (_, i) => (i % 8) / 8 * 6.28);
    const heating = () => Math.abs(fx - 160) < 70 && fy > 235 && fy < 280;
    const render = () => {
      q('[data-fl]').setAttribute('transform', 'translate(' + fx + ',' + fy + ')'); q('[data-fl]').style.opacity = heating() ? 1 : .8;
      q('[data-wt]').setAttribute('fill', 'hsl(' + (200 - H * 170) + ',80%,70%)'); q('[data-wt]').setAttribute('opacity', .6);
      const T = 20 + 80 * H;
      q('[data-p]').innerHTML = panel('الحمل: تنتقل الحرارة في السوائل والغازات بحركة المائع نفسه',
        stp('①', 'ضع اللهب تحت الكأس بيدك', H > 0 ? 2 : 1) + stp('②', 'الماء الساخن (الأخف) يرتفع في الوسط', H > .2 ? 2 : 0) + stp('③', 'الماء البارد يهبط على الجانبين فتدور التيارات', H > .5 ? 2 : 0),
        row('حرارة الماء', T.toFixed(0) + ' °C') + row('سرعة التيارات', (H * 100).toFixed(0) + ' %') + row('الشرح', H > .05 ? ok('يسخن فيرتفع، ويبرد فيهبط') : 'ضع اللهب لتبدأ'));
    };
    const step = () => {
      H = heating() ? Math.min(1, H + .004) : Math.max(0, H - .002);
      q('[data-pt]').innerHTML = th.map((a, i) => { th[i] += .02 + H * .09; const t = th[i], L = i < 8; const x = L ? 125 + 40 * Math.cos(t) : 195 - 40 * Math.cos(t), y = 165 - 50 * Math.sin(t); return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4" fill="' + (H > .05 ? '#ea580c' : '#475569') + '"/>'; }).join('');
      render();
    };
    drag(svg, q('[data-fl]'), { pos: () => [fx, fy], move: (x, y) => { fx = clamp(x, 25, 295); fy = clamp(y, 100, 275); } });
    render(); loop(el, step);
    return el;
  }

  /* ===== ف4) الإشعاع ===== */
  function radExp() {
    const el = $('<div>' + HINT('اسحب المصباح يميناً ويساراً وراقب ارتفاع حرارة الجسم الأسود') +
      '<label>الوسط بين المصباح والجسم: ' + sel('m', [['هواء', 0], ['فراغ', 1]]) + '</label>' +
      '<div style="' + BOX + '">' + SV(240) + '<rect data-bg width="320" height="240" fill="#e2e8f0"/><rect y="215" width="320" height="25" fill="#a16207"/><g data-rv></g>' +
      '<rect x="244" y="60" width="16" height="150" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="2"/><rect data-gg x="247" width="10" fill="#dc2626"/><circle cx="252" cy="198" r="14" fill="#111827"/>' +
      '<g data-lp><circle r="20" fill="#fde047" stroke="#a16207" stroke-width="3"/><rect x="-8" y="18" width="16" height="22" fill="#64748b"/>' + hit(36) + '</g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let lx = 110, cur = 20;
    const render = () => {
      const d = 252 - lx, dT = clamp(45 * Math.pow(60 / d, 2), 0, 60), tg = 20 + dT; cur += (tg - cur) * .08;
      q('[data-lp]').setAttribute('transform', 'translate(' + lx + ',130)');
      const y = 210 - (cur - 20) / 60 * 140; q('[data-gg]').setAttribute('y', y); q('[data-gg]').setAttribute('height', 205 - y);
      let r = ''; for (let k = -2; k <= 2; k++) r += '<line x1="' + (lx + 24) + '" y1="' + (130 + k * 10) + '" x2="236" y2="' + (190 + k * 5) + '" stroke="#f59e0b" stroke-width="2" stroke-dasharray="6 5" opacity="' + clamp(70 / d, .25, 1) + '"/>';
      q('[data-rv]').innerHTML = r; q('[data-bg]').setAttribute('fill', +q('[data-s=m]').value ? '#0f172a' : '#e2e8f0');
      q('[data-p]').innerHTML = panel('الإشعاع: انتقال الحرارة بالأشعة دون حاجة إلى وسط، وتقل شدته بالابتعاد',
        stp('①', 'قرّب المصباح من الجسم الأسود', 2) + stp('②', 'أبعده وقارن القراءة', d > 150 ? 2 : 0) + stp('③', 'بدّل الوسط إلى فراغ: القراءة لا تتغير', +q('[data-s=m]').value ? 2 : 0),
        row('المسافة', (d / 10).toFixed(1) + ' cm') + row('ارتفاع الحرارة', '+' + dT.toFixed(1) + ' °C') + row('قراءة المحرار', cur.toFixed(1) + ' °C') + row('الوسط', +q('[data-s=m]').value ? ok('فراغ: الإشعاع يصل رغم عدم وجود هواء ✅') : 'هواء'));
    };
    drag(svg, q('[data-lp]'), { pos: () => [lx, 130], move: x => { lx = clamp(x, 40, 200); } });
    el.addEventListener('change', render); render(); loop(el, render);
    return el;
  }

  /* ===== ف5) التبخر والتكاثف ===== */
  function evapExp() {
    const el = $('<div>' + HINT('ضع الغطاء البارد فوق الوعاء وراقب التكاثف') +
      '<label>سطح الماء: ' + sel('w', [['ضيق', 70], ['واسع', 140]]) + '</label> <label>الحرارة: <b data-tv>50</b> °C <input data-a type="range" min="20" max="80" value="50" style="width:100%"></label>' +
      '<button ' + BTN + ' data-fan>🌬️ شغّل المروحة</button><button ' + BTN + ' data-rs>🔄 أعد التجربة</button>' +
      '<div style="' + BOX + '">' + SV(300) + '<rect width="320" height="300" fill="#e2e8f0"/><rect y="282" width="320" height="18" fill="#a16207"/><rect data-ht x="60" y="262" width="150" height="10" rx="3"/>' +
      '<rect data-wr fill="#38bdf8" opacity=".75"/><path data-dh fill="none" stroke="#475569" stroke-width="4"/><g data-vp></g>' +
      '<g data-lid><rect x="-80" y="-5" width="160" height="10" rx="4" fill="#bfdbfe" stroke="#3b82f6" stroke-width="2"/><g data-dr></g><rect x="-85" y="-22" width="170" height="44" fill="transparent" pointer-events="all"/></g>' +
      '<text data-fa x="270" y="215" font-size="26"></text></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let Lw = 1, fan = false, lx = 260, ly = 80, drops = [], V = [];
    const W = () => +q('[data-s=w]').value, T = () => +q('[data-a]').value, covered = () => Math.abs(lx - 135) < 75 && ly > 130 && ly < 190;
    const rate = () => (T() - 10) / 70 * (W() / 100) * (fan ? 2 : 1);
    const step = () => {
      const w = W(), r = rate(), surf = 260 - 45 * Lw;
      Lw = Math.max(0, Lw - r * .0022); if (Math.random() < r * .6 && Lw > 0) V.push({ x: 135 - w / 2 + 8 + Math.random() * (w - 16), y: surf, vy: 1 + Math.random() });
      const lidY = ly + 5;
      V = V.filter(p => { p.y -= p.vy; p.x += (Math.random() - .5) * (fan ? 3 : 1); if (covered() && p.y <= Math.max(lidY, 150)) { if (drops.length < 14) drops.push(clamp(Math.round((p.x - lx) / 6) * 6, -70, 70)); return false; } return p.y > 30; });
      if (drops.length >= 12) { drops = drops.slice(6); Lw = Math.min(1, Lw + .02); }
      if (!covered() && drops.length && Math.random() < .05) drops.pop();
      const d = 'M' + (135 - w / 2) + ' 205 q' + (w / 2) + ' 80 ' + w + ' 0'; q('[data-dh]').setAttribute('d', d);
      const wr = q('[data-wr]'); wr.setAttribute('x', 135 - w / 2 + 4); wr.setAttribute('width', w - 8); wr.setAttribute('y', surf); wr.setAttribute('height', Math.max(0, 255 - surf));
      const ht = q('[data-ht]'); ht.setAttribute('x', 135 - w / 2); ht.setAttribute('width', w); ht.setAttribute('fill', 'hsl(' + (40 - (T() - 20) / 60 * 40) + ',90%,55%)');
      q('[data-vp]').innerHTML = V.map(p => '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="3" fill="#93c5fd"/>').join('');
      q('[data-lid]').setAttribute('transform', 'translate(' + lx + ',' + ly + ')');
      q('[data-dr]').innerHTML = drops.map(x => '<circle cx="' + x + '" cy="12" r="3.5" fill="#2563eb"/>').join(''); q('[data-fa]').textContent = fan ? '🌬️' : '';
      q('[data-p]').innerHTML = panel('التبخر يزداد بارتفاع الحرارة واتساع السطح وحركة الهواء',
        stp('①', 'اختر الحرارة وسطح الماء', 2) + stp('②', 'راقب نقص مستوى الماء (تبخر)', Lw < .95 ? 2 : 1) + stp('③', 'غطّه بالغطاء البارد لترى التكاثف', drops.length ? 2 : 0),
        row('مستوى الماء', (Lw * 100).toFixed(0) + ' %') + row('معدل التبخر (نسبي)', r.toFixed(2)) + row('المروحة', fan ? 'تعمل' : 'متوقفة') + row('قطرات التكاثف', drops.length) +
        row('الملاحظة', covered() ? ok('البخار يبرد على الغطاء فيتكاثف قطرات') : 'البخار يتصاعد ويتفرق في الهواء'));
    };
    drag(svg, q('[data-lid]'), { pos: () => [lx, ly], move: (x, y) => { lx = clamp(x, 85, 235); ly = clamp(y, 30, 190); } });
    q('[data-a]').oninput = () => { q('[data-tv]').textContent = T(); }; q('[data-fan]').onclick = function () { fan = !fan; this.textContent = fan ? '⏹️ أوقف المروحة' : '🌬️ شغّل المروحة'; };
    q('[data-rs]').onclick = () => { Lw = 1; drops = []; V = []; lx = 260; ly = 80; }; el.addEventListener('change', () => { Lw = 1; V = []; });
    step(); loop(el, step);
    return el;
  }

  /* ===== ف5) التسامي ===== */
  function sublExp() {
    const el = $('<div>' + HINT('أمسك اللهب وضعه تحت الدورق وراقب الصلب يتحول إلى غاز مباشرة') +
      '<label>المادة: ' + sel('m', [['نفثالين', 0], ['ثلج جاف', 1], ['يود', 2]]) + '</label><button ' + BTN + ' data-rs>🔄 أعد التجربة</button>' +
      '<div style="' + BOX + '">' + SV(290) + '<rect width="320" height="290" fill="#e2e8f0"/><rect y="272" width="320" height="18" fill="#a16207"/>' +
      '<path d="M145 40V80A70 70 0 1 0 175 80V40" fill="#f8fafc" fill-opacity=".5" stroke="#475569" stroke-width="4"/><rect x="140" y="30" width="40" height="10" fill="#92400e"/><g data-gp></g><polygon data-sd stroke="#111827" stroke-width="1.5"/>' +
      '<g data-fl>' + flameSvg + hit(34) + '</g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    const RT = [[.0002, .0015], [.0011, .003], [0, .0012]], COL = [['#f8fafc', '#e5e7eb'], ['#e0f2fe', '#cbd5e1'], ['#4c1d95', '#a78bfa']];
    let A = 1, fx = 265, fy = 255; const G = Array.from({ length: 36 }, () => ({ x: 120 + Math.random() * 80, y: 140 + Math.random() * 90, vx: Math.random() - .5, vy: Math.random() - .5 }));
    const m = () => +q('[data-s=m]').value, heating = () => Math.abs(fx - 160) < 60 && fy > 215 && fy < 268;
    const step = () => {
      const r = RT[m()]; A = Math.max(0, A - (heating() ? r[1] : r[0]));
      const s = 14 + 28 * A, sd = q('[data-sd]'); sd.setAttribute('points', (160 - s) + ',218 ' + (160 - s * .6) + ',' + (218 - s * .9) + ' ' + (160 + s * .6) + ',' + (218 - s * .9) + ' ' + (160 + s) + ',218'); sd.setAttribute('fill', COL[m()][0]); sd.style.display = A > .02 ? '' : 'none';
      const n = Math.round((1 - A) * 36);
      q('[data-gp]').innerHTML = G.slice(0, n).map(p => { p.x += p.vx * 2; p.y += p.vy * 2; if (Math.hypot(p.x - 160, p.y - 160) > 58) { p.vx = (160 - p.x) / 40 + (Math.random() - .5); p.vy = (160 - p.y) / 40 + (Math.random() - .5); } return '<circle cx="' + p.x.toFixed(1) + '" cy="' + p.y.toFixed(1) + '" r="4" fill="' + COL[m()][1] + '" stroke="#64748b" stroke-width=".6"/>'; }).join('');
      q('[data-fl]').setAttribute('transform', 'translate(' + fx + ',' + fy + ')');
      const name = ['نفثالين', 'ثلج جاف', 'يود'][m()];
      q('[data-p]').innerHTML = panel('التسامي: تحول المادة من الصلب إلى الغاز مباشرة دون المرور بالحالة السائلة',
        stp('①', 'اختر المادة الصلبة', 2) + stp('②', 'سخّن الدورق باللهب بيدك', heating() || A < 1 ? 2 : 1) + stp('③', 'لاحظ تناقص الصلب وظهور الغاز دون سائل', A < .6 ? 2 : 0),
        row('المادة', name) + row('الصلب المتبقي', (A * 100).toFixed(0) + ' %') + row('الغاز المتكوّن', ((1 - A) * 100).toFixed(0) + ' %') + row('السائل', ok('لا يظهر سائل ✅')));
    };
    drag(svg, q('[data-fl]'), { pos: () => [fx, fy], move: (x, y) => { fx = clamp(x, 25, 295); fy = clamp(y, 100, 268); } });
    q('[data-rs]').onclick = () => { A = 1; fx = 265; fy = 255; }; el.addEventListener('change', () => { A = 1; });
    step(); loop(el, step);
    return el;
  }

  /* ===== النافذة المنبثقة وإضافة البطاقات ===== */
  function openExp(title, node) {
    const old = document.getElementById('expOv'); if (old) old.remove();
    const ov = $('<div id="expOv" style="position:fixed;inset:0;z-index:200;background:rgba(2,6,23,.82);display:flex;align-items:center;justify-content:center;padding:12px"><div style="width:100%;max-width:480px;max-height:94vh;overflow:auto;background:var(--bg-card);color:var(--text);border:1px solid var(--border);border-radius:20px">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;padding:12px 16px;background:linear-gradient(135deg,#2563eb,#1e40af);color:#fff;position:sticky;top:0;z-index:2"><b data-t></b><button type="button" data-x style="width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.4);background:rgba(15,23,42,.35);color:#fff;font-size:1rem;cursor:pointer">✕</button></div><div data-b style="padding:12px 14px"></div></div></div>');
    ov.querySelector('[data-t]').textContent = title; ov.querySelector('[data-b]').appendChild(node);
    const close = () => { ov.remove(); document.body.style.overflow = ''; };
    ov.querySelector('[data-x]').onclick = close; ov.onclick = e => { if (e.target === ov) close(); };
    document.body.appendChild(ov); document.body.style.overflow = 'hidden';
  }
  const BASE = { 0: 3, 3: 3, 4: 3 };
  const EXTRA = {
    0: [{ t: '🧊 حالات المادة: الصلب والسائل والغاز', d: 'غيّر درجة الحرارة بيدك وشاهد ترتيب الجسيمات وحركتها في كل حالة.', fn: statesExp }],
    3: [{ t: '🌊 نسيم البر والبحر', d: 'حرّك الزمن من النهار إلى الليل وراقب اتجاه الرياح بين البحر واليابسة.', fn: seaExp },
        { t: '♨️ انتقال الحرارة بالحمل', d: 'سخّن الكأس من الأسفل وشاهد تيارات الماء الساخن والبارد.', fn: convExp },
        { t: '☀️ انتقال الحرارة بالإشعاع', d: 'قرّب المصباح وأبعده وراقب حرارة الجسم الأسود، وجرّب الفراغ.', fn: radExp }],
    4: [{ t: '💨 التبخر والتكاثف', d: 'غيّر الحرارة وسطح الماء والمروحة، ثم غطِّ الوعاء لترى التكاثف.', fn: evapExp },
        { t: '🧪 التسامي', d: 'سخّن النفثالين أو الثلج الجاف أو اليود وشاهد تحوله إلى غاز دون سائل.', fn: sublExp }]
  };
  window.renderLabView = function () {
    prevLab();
    if (currentGradeKey !== 'g1m') return;
    const list = EXTRA[currentChapterIndex]; if (!list) return;
    const c = document.getElementById('labCardsContainer');
    list.forEach((e, i) => {
      const card = $('<article class="lesson-card is-free" style="cursor:pointer"><div class="lesson-top"><span class="code-tag">' + (currentChapterIndex + 1) + '-' + (BASE[currentChapterIndex] + i + 1) + '</span><span class="free-tag">تجربة عملية</span></div><h4>' + e.t + '</h4><p>' + e.d + '</p><p style="color:#38bdf8;font-weight:800;margin-top:.5rem">اضغط لفتح التجربة العملية ⬇️</p></article>');
      card.onclick = () => openExp(e.t, e.fn()); c.appendChild(card);
    });
  };
})();
