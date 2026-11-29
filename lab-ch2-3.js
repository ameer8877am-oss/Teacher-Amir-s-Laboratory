/* تجارب عملية للأول المتوسط: الفصل الثاني (القوة) والفصل الثالث (الضغط) */
(function () {
  const prevLab = window.renderLabView;
  const $ = h => { const d = document.createElement('div'); d.innerHTML = h; return d.firstElementChild; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const BOX = 'background:#e2e8f0;border-radius:14px;overflow:hidden;margin-top:.5rem';
  const HINT = t => '<p style="text-align:center;color:#38bdf8;font-weight:800;margin:.3rem 0">☝️ ' + t + '</p>';
  const BTN = 'class="mode-btn is-active" type="button" style="margin:.4rem 0"';
  const ok = t => '<span style="color:#34d399">' + t + '</span>';
  const stp = (n, t, s) => '<div style="color:' + (s === 2 ? '#34d399' : s === 1 ? '#60a5fa' : 'var(--muted)') + ';font-weight:' + (s === 1 ? 800 : 600) + '">' + (s === 2 ? '✅' : n) + ' ' + t + '</div>';
  const row = (l, v) => '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:.55rem .8rem;border-top:1px solid var(--border)"><span style="color:var(--muted);font-size:.88rem">' + l + '</span><b dir="ltr" style="font-size:1.05rem">' + v + '</b></div>';
  const panel = (law, steps, rows) => '<div style="background:var(--bg-card-2);border:1px solid var(--border);border-radius:14px;margin-top:.6rem;overflow:hidden">' +
    '<div style="background:rgba(59,130,246,.18);padding:.55rem .8rem;font-weight:800;text-align:center;line-height:1.9">📐 ' + law + '</div>' +
    '<div style="padding:.5rem .8rem;font-size:.88rem;line-height:1.9">' + steps + '</div>' + rows + '</div>';
  const sel = (k, o) => '<select data-s="' + k + '" style="padding:.4rem;border-radius:8px;margin:.3rem 0">' + o.map(x => '<option value="' + x[1] + '">' + x[0] + '</option>').join('') + '</select>';
  const sl = (k, l, a, b, s, v, u) => '<label style="display:block;margin:.3rem 0">' + l + ': <b data-v="' + k + '">' + v + '</b> ' + u + '<input data-a="' + k + '" type="range" min="' + a + '" max="' + b + '" step="' + s + '" value="' + v + '" style="width:100%"></label>';
  const zig = (x, y0, y1, n, amp) => { let p = ''; for (let i = 0; i <= n; i++) p += (x + (i === 0 || i === n ? 0 : (i % 2 ? amp : -amp))) + ',' + (y0 + (y1 - y0) * i / n) + ' '; return p; };
  const arrow = (x1, y, x2, c) => {
    if (Math.abs(x2 - x1) < 2) return '';
    const d = x2 > x1 ? 1 : -1;
    return '<line x1="' + x1 + '" y1="' + y + '" x2="' + (x2 - d * 8) + '" y2="' + y + '" stroke="' + c + '" stroke-width="5"/><polygon points="' + x2 + ',' + y + ' ' + (x2 - d * 14) + ',' + (y - 8) + ' ' + (x2 - d * 14) + ',' + (y + 8) + '" fill="' + c + '"/>';
  };

  /* سحب عنصر SVG بالإصبع */
  function drag(svg, g, o) {
    svg.style.touchAction = 'none'; svg.style.pointerEvents = 'none'; g.style.cursor = 'grab';
    const pt = e => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
    let on = false, dx = 0, dy = 0;
    g.addEventListener('pointerdown', e => {
      e.preventDefault(); on = true; const p = pt(e), c = o.pos(); dx = c[0] - p.x; dy = c[1] - p.y;
      g.setPointerCapture(e.pointerId); if (o.start) o.start();
    });
    g.addEventListener('pointermove', e => { if (!on) return; const p = pt(e); o.move(p.x + dx, p.y + dy); });
    const up = () => { if (!on) return; on = false; if (o.end) o.end(); };
    g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up);
  }
  const hit = r => '<circle r="' + r + '" fill="transparent" pointer-events="all"/>';

  /* ===== 2-أ) الميزان النابضي: النيوتن والوزن ===== */
  function weightExp() {
    const el = $('<div>' + HINT('أمسك الثقل بإصبعك وعلّقه في خطاف الميزان') +
      '<label>الثقل: ' + sel('m', [['100 g', .1], ['200 g', .2], ['500 g', .5], ['1 kg', 1]]) + '</label> &nbsp; <label>المكان: ' + sel('g', [['الأرض', 9.8], ['القمر', 1.6], ['المريخ', 3.7]]) + '</label>' +
      '<br><button ' + BTN + ' data-rs>🔄 أعد الثقل إلى الطاولة</button>' +
      '<div style="' + BOX + '"><svg viewBox="0 0 300 340" width="100%"><rect width="300" height="340" fill="#e2e8f0"/><rect y="312" width="300" height="28" fill="#a16207"/>' +
      '<rect x="125" y="10" width="50" height="124" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="3"/><g data-t></g>' +
      '<polygon data-p fill="#dc2626"/><polyline data-sp fill="none" stroke="#475569" stroke-width="3"/><circle data-hk r="6" fill="none" stroke="#334155" stroke-width="3"/>' +
      '<g data-b><rect x="-23" y="-17" width="46" height="34" rx="5" fill="#2563eb" stroke="#1e3a8a" stroke-width="2"/><text data-bt y="5" text-anchor="middle" fill="#fff" font-size="12" font-weight="800"></text>' +
      '<rect x="-40" y="-30" width="80" height="60" fill="transparent" pointer-events="all"/></g></svg></div><div data-p2></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let t = ''; for (let n = 0; n <= 10; n += 2) t += '<line x1="125" x2="135" y1="' + (30 + 9 * n) + '" y2="' + (30 + 9 * n) + '" stroke="#334155"/><text x="139" y="' + (34 + 9 * n) + '" font-size="10" fill="#334155">' + n + ' N</text>';
    q('[data-t]').innerHTML = t;
    let hooked = false, cur = 0, vel = 0, raf = 0, bx = 235, by = 295, vy = 0, dg = false;
    const M = () => +q('[data-s=m]').value, Gv = () => +q('[data-s=g]').value, hy = c => 174 + 9 * c;
    const render = (calm) => {
      q('[data-sp]').setAttribute('points', zig(150, 134, hy(cur), 12, 10));
      const py = 30 + 9 * cur; q('[data-p]').setAttribute('points', '175,' + py + ' 163,' + (py - 5) + ' 163,' + (py + 5));
      const h = q('[data-hk]'); h.setAttribute('cx', 150); h.setAttribute('cy', hy(cur) + 4);
      const b = q('[data-b]'); b.setAttribute('transform', hooked ? 'translate(150,' + (hy(cur) + 27) + ')' : 'translate(' + bx + ',' + by + ')');
      q('[data-bt]').textContent = Math.round(M() * 1000) + ' g';
      const W = M() * Gv(), s = hooked ? (calm ? 2 : 1) : 0;
      q('[data-p2]').innerHTML = panel('قانون الوزن: W = m × g',
        stp('①', 'اختر الثقل والمكان', 2) + stp('②', 'أمسك الثقل وعلّقه في الخطاف', s ? 2 : 1) + stp('③', 'اقرأ المؤشر بالنيوتن وقارنه بـ m × g', s === 2 ? 2 : 0),
        row('الكتلة m', M() + ' kg') + row('الجاذبية g', Gv() + ' m/s²') + row('قراءة الميزان', (hooked ? cur : 0).toFixed(1) + ' N') +
        row('W = m × g', s === 2 ? M() + ' × ' + Gv() + ' = ' + ok(W.toFixed(1) + ' N') : '—'));
    };
    const tick = () => {
      cancelAnimationFrame(raf); if (dg) return;
      const tg = hooked ? M() * Gv() : 0;
      vel += (tg - cur) * .2; vel *= .8; cur += vel;
      if (!hooked) { vy = Math.min(vy + 1, 14); by = Math.min(295, by + vy); if (by >= 295) vy = 0; }
      const calm = Math.abs(vel) < .01 && Math.abs(tg - cur) < .01 && (hooked || by >= 295);
      if (calm) cur = tg;
      render(calm); if (!calm) raf = requestAnimationFrame(tick);
    };
    drag(svg, q('[data-b]'), {
      pos: () => hooked ? [150, hy(cur) + 27] : [bx, by],
      start: () => { dg = true; cancelAnimationFrame(raf); if (hooked) { hooked = false; cur = 0; vel = 0; } },
      move: (x, y) => { bx = clamp(x, 25, 275); by = clamp(y, 20, 295); render(false); },
      end: () => { dg = false; vy = 0; if (Math.hypot(bx - 150, by - 201) < 50) { hooked = true; cur = 0; vel = 0; } tick(); }
    });
    const reset = () => { cancelAnimationFrame(raf); hooked = false; cur = 0; vel = 0; bx = 235; by = 295; vy = 0; dg = false; render(true); };
    el.addEventListener('change', reset); q('[data-rs]').onclick = reset; reset();
    return el;
  }

  /* ===== 2-ب) محصلة القوى والاتزان ===== */
  function forcesExp() {
    const el = $('<div>' + HINT('اسحب رأسي السهمين لتغيير القوتين') +
      '<label>حالة القوتين: ' + sel('mode', [['متعاكستان (شد الحبل)', 0], ['في الاتجاه نفسه', 1]]) + '</label>' +
      '<div style="' + BOX + '"><svg viewBox="0 0 320 230" width="100%"><rect width="320" height="230" fill="#e2e8f0"/><rect y="185" width="320" height="45" fill="#a16207"/>' +
      '<rect x="125" y="125" width="70" height="60" rx="6" fill="#f59e0b" stroke="#92400e" stroke-width="2"/><text x="160" y="161" text-anchor="middle" font-size="14" font-weight="800" fill="#451a03">الجسم</text>' +
      '<g data-ar></g><g data-hl><circle r="12" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>' + hit(26) + '</g><g data-hr><circle r="12" fill="#2563eb" stroke="#1e3a8a" stroke-width="2"/>' + hit(26) + '</g>' +
      '<text data-tl text-anchor="middle" font-size="12" font-weight="800" fill="#7f1d1d"></text><text data-tr text-anchor="middle" font-size="12" font-weight="800" fill="#1e3a8a"></text>' +
      '<g data-rs></g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let F1 = 40, F2 = 60;
    const render = () => {
      const same = +q('[data-s=mode]').value === 1, xl = 125 - F1 * .9, xr = 195 + F2 * .9;
      q('[data-ar]').innerHTML = arrow(same ? xl : 125, 155, same ? 125 : xl, '#ef4444') + arrow(195, 155, xr, '#2563eb');
      q('[data-hl]').setAttribute('transform', 'translate(' + xl + ',155)'); q('[data-hr]').setAttribute('transform', 'translate(' + xr + ',155)');
      const tl = q('[data-tl]'); tl.setAttribute('x', xl); tl.setAttribute('y', 130); tl.textContent = F1 + ' N';
      const tr = q('[data-tr]'); tr.setAttribute('x', xr); tr.setAttribute('y', 130); tr.textContent = F2 + ' N';
      const net = same ? F1 + F2 : F2 - F1, len = clamp(net * .7, -140, 140);
      q('[data-rs]').innerHTML = net === 0 ? '<text x="160" y="95" text-anchor="middle" font-size="15" font-weight="800" fill="#15803d">R = 0 ✅ متزن</text>' :
        arrow(160, 85, 160 + len, '#16a34a') + '<text x="160" y="65" text-anchor="middle" font-size="13" font-weight="800" fill="#15803d">R = ' + Math.abs(net) + ' N</text>';
      q('[data-p]').innerHTML = panel(same ? 'محصلة قوتين بنفس الاتجاه: R = F₁ + F₂' : 'محصلة قوتين متعاكستين: R = F₂ − F₁',
        stp('①', 'اسحب رأس السهم الأحمر لتغيير F₁', 1) + stp('②', 'اسحب رأس السهم الأزرق لتغيير F₂', 1) + stp('③', 'اقرأ المحصلة وهل الجسم متزن', net === 0 ? 2 : 0),
        row('F₁ (القوة اليسرى)', F1 + ' N') + row('F₂ (القوة اليمنى)', F2 + ' N') +
        row('المحصلة R', same ? F1 + ' + ' + F2 + ' = ' + ok(net + ' N') : F2 + ' − ' + F1 + ' = ' + ok(net + ' N')) +
        row('الحالة', net === 0 ? ok('متزن: يبقى ساكناً ✅') : net > 0 ? 'يتحرك نحو اليمين ➡️' : 'يتحرك نحو اليسار ⬅️'));
    };
    const snap = v => clamp(Math.round(v / .9 / 5) * 5, 0, 100);
    drag(svg, q('[data-hl]'), { pos: () => [125 - F1 * .9, 155], move: x => { F1 = snap(125 - x); render(); } });
    drag(svg, q('[data-hr]'), { pos: () => [195 + F2 * .9, 155], move: x => { F2 = snap(x - 195); render(); } });
    el.addEventListener('change', render); render();
    return el;
  }

  /* ===== 3-أ) المكبس الهيدروليكي (مبدأ باسكال) ===== */
  function hydraulic() {
    const el = $('<div>' + HINT('اضغط المكبس الصغير بإصبعك إلى الأسفل') +
      '<label>نسبة المساحتين: ' + sel('r', [['A₂ = 4 × A₁', 4], ['A₂ = 9 × A₁', 9], ['A₂ = 16 × A₁', 16]]) + '</label>' +
      sl('f', 'القوة على المكبس الصغير F₁', 10, 100, 10, 50, 'N') +
      '<div style="' + BOX + '"><svg viewBox="0 0 320 300" width="100%"><rect width="320" height="300" fill="#e2e8f0"/><rect y="278" width="320" height="22" fill="#a16207"/>' +
      '<rect x="60" y="232" width="75" height="30" fill="#38bdf8" opacity=".8"/><rect data-fs x="31" width="28" fill="#38bdf8" opacity=".8"/><rect data-fl y="0" fill="#38bdf8" opacity=".8"/>' +
      '<rect x="28" y="100" width="34" height="162" fill="none" stroke="#475569" stroke-width="4"/><rect data-cl y="100" height="162" fill="none" stroke="#475569" stroke-width="4"/>' +
      '<rect data-ps x="31" width="28" height="12" fill="#475569"/><line data-rod x1="45" x2="45" stroke="#475569" stroke-width="5"/>' +
      '<g data-hs><circle r="14" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>' + hit(28) + '</g>' +
      '<rect data-pl height="12" fill="#475569"/><g data-ld><rect data-lr height="34" rx="4" fill="#7c3aed" stroke="#4c1d95" stroke-width="2"/><text data-lt text-anchor="middle" font-size="13" font-weight="800" fill="#fff"></text></g>' +
      '</svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let d1 = 0;
    const R = () => +q('[data-s=r]').value, F = () => +q('[data-a=f]').value, LOAD = 500;
    const can = () => F() * R() >= LOAD;
    const render = () => {
      const r = R(), w2 = Math.round(30 * Math.sqrt(r)), x2 = 130, d2 = can() ? d1 / r : 0, yS = 125 + d1, yL = 135 - d2;
      q('[data-v=f]').textContent = F();
      const set = (s, o) => { const e = q(s); for (const k in o) e.setAttribute(k, o[k]); };
      set('[data-fs]', { y: yS + 12, height: 262 - yS - 12 }); set('[data-cl]', { x: x2 - 2, width: w2 + 4 });
      set('[data-fl]', { x: x2, y: yL + 12, width: w2, height: 262 - yL - 12 });
      set('[data-ps]', { y: yS }); set('[data-rod]', { y1: yS, y2: yS - 30 }); q('[data-hs]').setAttribute('transform', 'translate(45,' + (yS - 38) + ')');
      set('[data-pl]', { x: x2, y: yL, width: w2 }); set('[data-lr]', { x: x2 + w2 * .1, y: yL - 34, width: w2 * .8 });
      set('[data-lt]', { x: x2 + w2 / 2, y: yL - 12 }); q('[data-lt]').textContent = LOAD + ' N';
      const F2 = F() * r, pressed = d1 > 3;
      q('[data-p]').innerHTML = panel('مبدأ باسكال: F₁ ÷ A₁ = F₂ ÷ A₂',
        stp('①', 'اختر نسبة المساحتين والقوة F₁', 2) + stp('②', 'اضغط المكبس الصغير بيدك', pressed ? 2 : 1) + stp('③', 'قارن F₂ بوزن الحمل (' + LOAD + ' N)', pressed ? 2 : 0),
        row('F₁ على المكبس الصغير', F() + ' N') + row('A₂ ÷ A₁', r) +
        row('F₂ = F₁ × (A₂ ÷ A₁)', F() + ' × ' + r + ' = ' + ok(F2 + ' N')) + row('وزن الحمل', LOAD + ' N') +
        row('النتيجة', can() ? ok('F₂ ≥ الحمل ⟵ يرتفع الحمل ✅') : '<span style="color:#f87171">F₂ أقل من الحمل ⟵ لا يرتفع ❌</span>') +
        row('المسافة d₂ = d₁ ÷ ' + r, (d1 / 10).toFixed(1) + ' cm ⟵ ' + (d2 / 10).toFixed(2) + ' cm'));
    };
    drag(svg, q('[data-hs]'), { pos: () => [45, 125 + d1 - 38], move: (x, y) => { d1 = clamp(y + 38 - 125, 0, can() ? 80 : 4); render(); } });
    el.addEventListener('input', () => { d1 = 0; render(); }); render();
    return el;
  }

  /* ===== 3-ب) ضغط السائل ===== */
  function liquidExp() {
    const el = $('<div>' + HINT('اسحب مجس الضغط إلى الأعلى والأسفل داخل الخزان') +
      '<label>السائل: ' + sel('l', [['ماء', 1000], ['ماء مالح', 1030], ['زيت', 900]]) + '</label>' +
      '<div style="' + BOX + '"><svg viewBox="0 0 320 340" width="100%"><rect width="320" height="340" fill="#e2e8f0"/>' +
      '<rect x="40" y="90" width="160" height="220" fill="#38bdf8" opacity=".6"/><g data-mk></g>' +
      '<path d="M40 60V310H200V60" fill="none" stroke="#475569" stroke-width="5"/><path data-tube fill="none" stroke="#64748b" stroke-width="4"/>' +
      '<circle cx="265" cy="95" r="44" fill="#f8fafc" stroke="#334155" stroke-width="4"/><text x="265" y="145" text-anchor="middle" font-size="11" fill="#334155">kPa</text>' +
      '<text x="231" y="110" font-size="10" fill="#334155">0</text><text x="289" y="110" font-size="10" fill="#334155">120</text><line data-nd x1="265" y1="95" stroke="#dc2626" stroke-width="3"/><circle cx="265" cy="95" r="4" fill="#334155"/>' +
      '<g data-pr><circle r="11" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>' + hit(26) + '</g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let py = 70, mk = ''; for (let m = 0; m <= 10; m += 2) mk += '<line x1="40" x2="52" y1="' + (90 + 22 * m) + '" y2="' + (90 + 22 * m) + '" stroke="#334155"/><text x="56" y="' + (94 + 22 * m) + '" font-size="10" fill="#334155">' + m + ' m</text>';
    q('[data-mk]').innerHTML = mk;
    const render = () => {
      const rho = +q('[data-s=l]').value, h = Math.max(0, (py - 90) / 22), P = rho * 10 * h / 1000;
      q('[data-pr]').setAttribute('transform', 'translate(120,' + py + ')');
      q('[data-tube]').setAttribute('d', 'M120 ' + py + ' V30 H265 V51');
      const a = (-90 + 180 * clamp(P, 0, 120) / 120) * Math.PI / 180, n = q('[data-nd]');
      n.setAttribute('x2', 265 + 34 * Math.sin(a)); n.setAttribute('y2', 95 - 34 * Math.cos(a));
      q('[data-p]').innerHTML = panel('قانون ضغط السائل: P = ρ × g × h',
        stp('①', 'اختر السائل (كثافته ρ)', 2) + stp('②', 'اسحب المجس إلى عمق أكبر', h > 0 ? 2 : 1) + stp('③', 'لاحظ: الضغط يزداد بزيادة العمق', h > 0 ? 1 : 0),
        row('كثافة السائل ρ', rho + ' kg/m³') + row('الجاذبية g', '10 m/s²') + row('العمق h', h.toFixed(1) + ' m') +
        row('P = ρ × g × h', rho + ' × 10 × ' + h.toFixed(1) + ' = ' + ok(P.toFixed(1) + ' kPa')));
    };
    drag(svg, q('[data-pr]'), { pos: () => [120, py], move: (x, y) => { py = clamp(y, 60, 300); render(); } });
    el.addEventListener('change', render); render();
    return el;
  }

  /* ===== 3-ج) مبدأ أرخميدس ===== */
  function archExp() {
    const el = $('<div>' + HINT('أمسك الميزان من حلقته وأنزل الجسم في الماء') +
      '<label>الجسم (حجمه 100 cm³): ' + sel('d', [['حجر', 2.5], ['ألمنيوم', 2.7], ['حديد', 7.8]]) + '</label>' +
      '<div style="' + BOX + '"><svg viewBox="0 0 320 350" width="100%"><rect width="320" height="350" fill="#e2e8f0"/><rect y="328" width="320" height="22" fill="#a16207"/>' +
      '<rect x="170" y="190" width="120" height="130" fill="#38bdf8" opacity=".6"/>' +
      '<g data-sc><rect x="-25" y="0" width="50" height="70" rx="8" fill="#f8fafc" stroke="#334155" stroke-width="3"/><g data-t></g><polygon data-nd fill="#dc2626"/>' +
      '<line x1="0" y1="70" x2="0" y2="100" stroke="#475569" stroke-width="3"/><g data-ring><circle cy="-10" r="10" fill="none" stroke="#334155" stroke-width="4"/><circle cy="-10" r="24" fill="transparent" pointer-events="all"/></g></g>' +
      '<rect data-bl x="210" width="40" height="40" rx="4" stroke="#111827" stroke-width="2"/>' +
      '<path d="M170 150V320H290V150" fill="none" stroke="#475569" stroke-width="4"/></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let t = ''; for (let n = 0; n <= 10; n += 2) t += '<line x1="-25" x2="-15" y1="' + (10 + 5.4 * n) + '" y2="' + (10 + 5.4 * n) + '" stroke="#334155"/><text x="-12" y="' + (13 + 5.4 * n) + '" font-size="8" fill="#334155">' + n + '</text>';
    q('[data-t]').innerHTML = t;
    let ys = 14; const WATER = 190;
    const render = () => {
      const d = +q('[data-s=d]').value, W = d, top = ys + 100, bot = top + 40, frac = clamp((bot - WATER) / 40, 0, 1), Fb = frac, Wa = W - Fb;
      q('[data-sc]').setAttribute('transform', 'translate(230,' + ys + ')');
      const ny = 10 + 5.4 * Wa; q('[data-nd]').setAttribute('points', '25,' + ny + ' 14,' + (ny - 5) + ' 14,' + (ny + 5));
      const b = q('[data-bl]'); b.setAttribute('y', top); b.setAttribute('fill', d > 5 ? '#6b7280' : d > 2.6 ? '#cbd5e1' : '#a8a29e');
      q('[data-p]').innerHTML = panel('مبدأ أرخميدس: F_b = ρ × g × V (وزن الماء المزاح)',
        stp('①', 'اقرأ وزن الجسم في الهواء', 2) + stp('②', 'أنزل الجسم في الماء بإصبعك', frac > 0 ? 2 : 1) + stp('③', 'لاحظ نقصان الوزن الظاهر', frac >= 1 ? 2 : 0),
        row('الوزن في الهواء W', W.toFixed(1) + ' N') + row('الجزء المغمور', Math.round(frac * 100) + ' %') +
        row('قوة الطفو F_b = 1000 × 10 × V', frac > 0 ? ok(Fb.toFixed(2) + ' N') : '0 N') +
        row('الوزن الظاهر = W − F_b', W.toFixed(1) + ' − ' + Fb.toFixed(2) + ' = ' + ok(Wa.toFixed(2) + ' N')));
    };
    drag(svg, q('[data-ring]'), { pos: () => [230, ys - 10], move: (x, y) => { ys = clamp(y + 10, 14, 110); render(); } });
    el.addEventListener('change', render); render();
    return el;
  }

  /* ===== النافذة المنبثقة وعرض البطاقات ===== */
  function openExp(title, node) {
    const old = document.getElementById('expOv'); if (old) old.remove();
    const ov = $('<div id="expOv" style="position:fixed;inset:0;z-index:200;background:rgba(2,6,23,.82);display:flex;align-items:center;justify-content:center;padding:12px"><div style="width:100%;max-width:480px;max-height:94vh;overflow:auto;background:var(--bg-card);color:var(--text);border:1px solid var(--border);border-radius:20px">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;padding:12px 16px;background:linear-gradient(135deg,#2563eb,#1e40af);color:#fff;position:sticky;top:0;z-index:2"><b data-t></b><button type="button" data-x style="width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.4);background:rgba(15,23,42,.35);color:#fff;font-size:1rem;cursor:pointer">✕</button></div><div data-b style="padding:12px 14px"></div></div></div>');
    ov.querySelector('[data-t]').textContent = title; ov.querySelector('[data-b]').appendChild(node);
    const close = () => { ov.remove(); document.body.style.overflow = ''; };
    ov.querySelector('[data-x]').onclick = close; ov.onclick = e => { if (e.target === ov) close(); };
    document.body.appendChild(ov); document.body.style.overflow = 'hidden';
  }
  const EXPS = {
    1: [{ t: '⚖️ الميزان النابضي: النيوتن والوزن', d: 'علّق الثقل بيدك واقرأ الوزن بالنيوتن على الأرض والقمر والمريخ.', fn: weightExp },
        { t: '➡️ محصلة القوى والاتزان', d: 'غيّر قوتين بسحب رأسي السهمين، وشاهد المحصلة ومتى يتزن الجسم.', fn: forcesExp }],
    2: [{ t: '🔧 مبدأ باسكال: المكبس الهيدروليكي', d: 'اضغط المكبس الصغير بيدك وشاهد كيف ترفع قوة صغيرة حملاً كبيراً.', fn: hydraulic },
        { t: '🌊 ضغط السائل والعمق', d: 'اسحب مجس الضغط إلى العمق وراقب المؤشر وقانون P = ρgh.', fn: liquidExp },
        { t: '🛟 مبدأ أرخميدس وقوة الطفو', d: 'أنزل الجسم المعلق في الماء وشاهد الوزن الظاهر يقل بقوة الطفو.', fn: archExp }]
  };

  window.renderLabView = function () {
    prevLab();
    if (currentGradeKey !== 'g1m') return;
    const list = EXPS[currentChapterIndex]; if (!list) return;
    const c = document.getElementById('labCardsContainer'), br = document.getElementById('mindmapBranches');
    c.querySelectorAll('.lab-stage').forEach(x => x.remove());
    br.innerHTML = '';
    list.forEach((e, i) => {
      const open = () => openExp(e.t, e.fn());
      const card = $('<article class="lesson-card is-free" style="cursor:pointer"><div class="lesson-top"><span class="code-tag">' + (currentChapterIndex + 1) + '-' + (i + 1) + '</span><span class="free-tag">تجربة عملية</span></div><h4>' + e.t + '</h4><p>' + e.d + '</p><p style="color:#38bdf8;font-weight:800;margin-top:.5rem">اضغط لفتح التجربة العملية ⬇️</p></article>');
      card.onclick = open; c.appendChild(card);
      const b = document.createElement('div'); b.className = 'branch-node'; b.innerHTML = '<strong>' + e.t + '</strong><small>تجربة عملية</small>'; b.onclick = open; br.appendChild(b);
    });
  };
})();
