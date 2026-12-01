/* الثاني المتوسط: تجارب الفصل الأول (الحركة) - ويُهيّئ مكتبة التجارب لبقية الفصول */
(function () {
  const prevLab = window.renderLabView;
  const $ = h => { const d = document.createElement('div'); d.innerHTML = h; return d.firstElementChild; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const BOX = 'background:#e2e8f0;border-radius:14px;overflow:hidden;margin-top:.5rem';
  const HINT = t => '<p style="text-align:center;color:#38bdf8;font-weight:800;margin:.3rem 0">☝️ ' + t + '</p>';
  const BTN = 'class="mode-btn is-active" type="button" style="margin:.4rem .2rem"';
  const ok = t => '<span style="color:#34d399">' + t + '</span>', bad = t => '<span style="color:#f87171">' + t + '</span>';
  const stp = (n, t, s) => '<div style="color:' + (s === 2 ? '#34d399' : s === 1 ? '#60a5fa' : 'var(--muted)') + ';font-weight:' + (s === 1 ? 800 : 600) + '">' + (s === 2 ? '✅' : n) + ' ' + t + '</div>';
  const row = (l, v) => '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:.55rem .8rem;border-top:1px solid var(--border)"><span style="color:var(--muted);font-size:.88rem">' + l + '</span><b dir="ltr" style="font-size:1.05rem">' + v + '</b></div>';
  const panel = (law, steps, rows) => '<div style="background:var(--bg-card-2);border:1px solid var(--border);border-radius:14px;margin-top:.6rem;overflow:hidden"><div style="background:rgba(59,130,246,.18);padding:.55rem .8rem;font-weight:800;text-align:center;line-height:1.9">📐 ' + law + '</div><div style="padding:.5rem .8rem;font-size:.88rem;line-height:1.9">' + steps + '</div>' + rows + '</div>';
  const sel = (k, o) => '<select data-s="' + k + '" style="padding:.4rem;border-radius:8px;margin:.3rem 0">' + o.map(x => '<option value="' + x[1] + '">' + x[0] + '</option>').join('') + '</select>';
  const hit = r => '<circle r="' + r + '" fill="transparent" pointer-events="all"/>';
  const SV = h => '<svg style="direction:ltr" viewBox="0 0 320 ' + h + '" width="100%">';
  const arrow = (x1, y1, x2, y2, c, w) => {
    const L = Math.hypot(x2 - x1, y2 - y1); if (L < 8) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), bx = x2 - 12 * Math.cos(a), by = y2 - 12 * Math.sin(a), nx = -Math.sin(a) * 7, ny = Math.cos(a) * 7;
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + bx + '" y2="' + by + '" stroke="' + c + '" stroke-width="' + (w || 4) + '"/><polygon points="' + x2 + ',' + y2 + ' ' + (bx + nx) + ',' + (by + ny) + ' ' + (bx - nx) + ',' + (by - ny) + '" fill="' + c + '"/>';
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
  function openExp(title, node) {
    const old = document.getElementById('expOv'); if (old) old.remove();
    const ov = $('<div id="expOv" style="position:fixed;inset:0;z-index:200;background:rgba(2,6,23,.82);display:flex;align-items:center;justify-content:center;padding:12px"><div style="width:100%;max-width:480px;max-height:94vh;overflow:auto;background:var(--bg-card);color:var(--text);border:1px solid var(--border);border-radius:20px">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;padding:12px 16px;background:linear-gradient(135deg,#2563eb,#1e40af);color:#fff;position:sticky;top:0;z-index:2"><b data-t></b><button type="button" data-x style="width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.4);background:rgba(15,23,42,.35);color:#fff;font-size:1rem;cursor:pointer">✕</button></div><div data-b style="padding:12px 14px"></div></div></div>');
    ov.querySelector('[data-t]').textContent = title; ov.querySelector('[data-b]').appendChild(node);
    const close = () => { ov.remove(); document.body.style.overflow = ''; };
    ov.querySelector('[data-x]').onclick = close; ov.onclick = e => { if (e.target === ov) close(); };
    document.body.appendChild(ov); document.body.style.overflow = 'hidden';
  }

  /* ===== لعبة تصنيف عامة: اسحب العناصر إلى الصناديق ===== */
  function sortGame(o) {
    const N = o.bins.length, bw = (300 - (N - 1) * 10) / N, bcx = i => 10 + i * (bw + 10) + bw / 2, BY = 190, cw = Math.min(104, bw - 8);
    const home = i => [55 + (i % 3) * 105, 45 + Math.floor(i / 3) * 50];
    const el = $('<div>' + HINT(o.hint) + '<button ' + BTN + ' data-rs>🔄 أعد التجربة</button><div style="' + BOX + '">' + SV(350) + '<rect width="320" height="350" fill="#e2e8f0"/>' +
      o.bins.map((b, i) => '<rect x="' + (bcx(i) - bw / 2) + '" y="' + BY + '" width="' + bw + '" height="150" rx="10" fill="' + b[1] + '" stroke="' + b[2] + '" stroke-width="3"/><text x="' + bcx(i) + '" y="' + (BY + 18) + '" text-anchor="middle" font-size="12" font-weight="800" fill="' + b[2] + '">' + b[0] + '</text>').join('') +
      o.items.map((it, i) => '<g data-c="' + i + '"><rect x="' + (-cw / 2) + '" y="-15" width="' + cw + '" height="30" rx="8" fill="#fff" stroke="#475569" stroke-width="2"/><text y="4" text-anchor="middle" font-size="10" font-weight="800" fill="#0f172a">' + it[0] + '</text><rect x="' + (-cw / 2 - 3) + '" y="-18" width="' + (cw + 6) + '" height="36" fill="transparent" pointer-events="all"/></g>').join('') +
      '</svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    const pos = o.items.map((_, i) => home(i).slice()), done = o.items.map(() => -1), cnt = o.bins.map(() => 0);
    const render = msg => {
      o.items.forEach((it, i) => {
        const g = q('[data-c="' + i + '"]'); g.setAttribute('transform', 'translate(' + pos[i][0] + ',' + pos[i][1] + ')');
        const r = g.querySelector('rect'); r.setAttribute('fill', done[i] >= 0 ? '#bbf7d0' : '#fff'); r.setAttribute('stroke', done[i] >= 0 ? '#16a34a' : '#475569');
      });
      const n = done.filter(x => x >= 0).length, T = o.items.length;
      q('[data-p]').innerHTML = panel(o.law, stp('①', 'اقرأ اسم العنصر', 2) + stp('②', 'اسحبه إلى الصندوق الذي تراه صحيحاً', n ? 2 : 1) + stp('③', 'صنّف كل العناصر', n === T ? 2 : 0),
        row('الصحيح', n + ' من ' + T) + row('ملاحظة', msg || (n === T ? ok('أحسنت: صنّفت كل العناصر بدقة 🎉') : 'ضع كل عنصر في مكانه')));
    };
    o.items.forEach((it, i) => drag(svg, q('[data-c="' + i + '"]'), {
      pos: () => pos[i].slice(),
      move: (x, y) => { if (done[i] < 0) { pos[i] = [clamp(x, 50, 270), clamp(y, 20, 335)]; render(); } },
      end: () => {
        if (done[i] >= 0) return;
        const x = pos[i][0], y = pos[i][1], b = y > BY ? clamp(Math.floor((x - 10) / (bw + 10)), 0, N - 1) : -1;
        if (b === it[1]) { done[i] = b; pos[i] = [bcx(b), BY + 36 + cnt[b] * 34]; cnt[b]++; render('✅ ' + it[0] + ' صحيحة'); }
        else { if (b >= 0) render('❌ ' + it[0] + ' ليست هنا'); pos[i] = home(i).slice(); setTimeout(() => render(b >= 0 ? '❌ حاول مرة أخرى' : ''), 500); }
      }
    }));
    q('[data-rs]').onclick = () => { o.items.forEach((_, i) => { pos[i] = home(i).slice(); done[i] = -1; }); cnt.fill(0); render(); };
    render();
    return el;
  }
  const quantities = () => sortGame({ hint: 'اسحب كل كمية إلى الصندوق الصحيح', law: 'المقدارية: مقدار ووحدة &nbsp;|&nbsp; الاتجاهية: مقدار واتجاه ووحدة',
    bins: [['كمية مقدارية', '#dbeafe', '#1d4ed8'], ['كمية اتجاهية', '#ede9fe', '#6d28d9']],
    items: [['الكتلة', 0], ['الزمن', 0], ['المسافة', 0], ['الانطلاق', 0], ['الإزاحة', 1], ['السرعة', 1], ['التعجيل', 1], ['القوة', 1]] });
  const motionTypes = () => sortGame({ hint: 'اسحب كل مثال إلى نوع حركته', law: 'أنواع الحركة: انتقالية، دورانية، اهتزازية',
    bins: [['انتقالية', '#dbeafe', '#1d4ed8'], ['دورانية', '#dcfce7', '#15803d'], ['اهتزازية', '#fef3c7', '#b45309']],
    items: [['سيارة مستقيمة', 0], ['عجلة الدراجة', 1], ['بندول الساعة', 2], ['مروحة السقف', 1], ['كرة مقذوفة', 0], ['وتر الكمان', 2]] });

  /* ===== المسافة والإزاحة ===== */
  function distExp() {
    const S = [60, 260], dirs = ['شرقاً', 'شمال شرق', 'شمالاً', 'شمال غرب', 'غرباً', 'جنوب غرب', 'جنوباً', 'جنوب شرق'];
    let grid = ''; for (let i = 20; i <= 300; i += 20) grid += '<line x1="' + i + '" y1="20" x2="' + i + '" y2="300" stroke="#cbd5e1"/><line x1="20" y1="' + i + '" x2="300" y2="' + i + '" stroke="#cbd5e1"/>';
    const el = $('<div>' + HINT('حرّك الشخص بإصبعك من النقطة A وارسم مساره') + '<button ' + BTN + ' data-rs>🔄 أعد التجربة</button>' +
      '<div style="' + BOX + '">' + SV(320) + '<rect width="320" height="320" fill="#f1f5f9"/>' + grid + '<text x="160" y="14" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">الشمال ⬆️ — كل مربع = 1 m</text><text x="306" y="164" font-size="11" fill="#334155">شرق</text>' +
      '<polyline data-pa fill="none" stroke="#2563eb" stroke-width="3"/><g data-ds></g><circle cx="60" cy="260" r="7" fill="#f59e0b" stroke="#92400e" stroke-width="2"/><text x="60" y="284" text-anchor="middle" font-size="12" font-weight="800" fill="#92400e">A</text>' +
      '<g data-pn><circle r="11" fill="#2563eb" stroke="#1e3a8a" stroke-width="2"/>' + hit(28) + '</g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let pts = [S.slice()], cur = S.slice(), dist = 0;
    const render = () => {
      q('[data-pa]').setAttribute('points', pts.map(p => p.join(',')).join(' ')); q('[data-pn]').setAttribute('transform', 'translate(' + cur[0] + ',' + cur[1] + ')');
      const dx = cur[0] - S[0], dy = S[1] - cur[1], disp = Math.hypot(dx, dy) / 20, ang = Math.atan2(dy, dx) * 180 / Math.PI, dn = dirs[((Math.round(ang / 45) % 8) + 8) % 8];
      q('[data-ds]').innerHTML = arrow(S[0], S[1], cur[0], cur[1], '#16a34a', 4);
      q('[data-p]').innerHTML = panel('المسافة = طول المسار (مقدارية) &nbsp;|&nbsp; الإزاحة = أقصر بعد مع الاتجاه (اتجاهية)',
        stp('①', 'ابدأ من A وتحرك مسافة أي اتجاه', dist > 0 ? 2 : 1) + stp('②', 'جرّب مساراً متعرجاً ثم العودة إلى A', dist > 60 ? 2 : 0) + stp('③', 'قارن المسافة بالإزاحة: المسافة أكبر أو تساويها', dist > 0 && disp < dist / 20 ? 2 : 0),
        row('المسافة (طول المسار)', ok((dist / 20).toFixed(1) + ' m')) + row('الإزاحة (السهم الأخضر)', ok(disp.toFixed(1) + ' m')) + row('اتجاه الإزاحة', disp < .1 ? 'لا إزاحة' : dn) +
        row('الاستنتاج', disp < .1 && dist > 5 ? ok('عدت إلى البداية: الإزاحة صفر والمسافة ليست صفراً!') : 'المسافة ≥ الإزاحة دائماً'));
    };
    drag(svg, q('[data-pn]'), { pos: () => cur.slice(), move: (x, y) => { const nx = clamp(x, 20, 300), ny = clamp(y, 20, 300), d = Math.hypot(nx - cur[0], ny - cur[1]); if (d >= 3) { dist += d; pts.push([nx, ny]); cur = [nx, ny]; render(); } } });
    q('[data-rs]').onclick = () => { pts = [S.slice()]; cur = S.slice(); dist = 0; render(); };
    render();
    return el;
  }

  /* ===== السرعة والتعجيل ===== */
  function speedExp() {
    const el = $('<div>' + HINT('اسحب مقبض التعجيل لتتحكم بالسيارة (موجب يسرّع وسالب يبطّئ)') + '<button ' + BTN + ' data-rs>🔄 أعد التجربة</button>' +
      '<div style="' + BOX + '">' + SV(330) + '<rect width="320" height="330" fill="#bae6fd"/><rect y="105" width="320" height="45" fill="#475569"/><g data-pl></g>' +
      '<g transform="translate(95,98)"><rect x="-32" y="-14" width="64" height="22" rx="7" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/><rect x="-14" y="-26" width="30" height="14" rx="5" fill="#fca5a5" stroke="#7f1d1d" stroke-width="2"/><circle cx="-18" cy="9" r="8" fill="#111827"/><circle cx="18" cy="9" r="8" fill="#111827"/></g>' +
      '<text data-rd x="10" y="30" font-size="14" font-weight="800" fill="#0f172a"></text>' +
      '<text x="160" y="170" text-anchor="middle" font-size="11" fill="#334155">تعجيل a (m/s²)</text><line x1="60" y1="190" x2="260" y2="190" stroke="#334155" stroke-width="4"/>' +
      [-3, 0, 4].map(a => '<text x="' + (60 + (a + 3) / 7 * 200) + '" y="212" text-anchor="middle" font-size="10" fill="#334155">' + (a > 0 ? '+' : '') + a + '</text>').join('') + '<g data-kn><circle r="12" fill="#2563eb" stroke="#1e3a8a" stroke-width="2"/>' + hit(28) + '</g>' +
      '<rect x="40" y="225" width="260" height="95" fill="#f8fafc" stroke="#334155" stroke-width="2"/><text x="170" y="239" text-anchor="middle" font-size="10" fill="#334155">السرعة v (m/s) مع الزمن t (s)</text><polyline data-gr fill="none" stroke="#dc2626" stroke-width="3"/></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let a = 0, v = 0, x = 0, t = 0, started = false, pts = [[0, 0]], fr = 0;
    const reset = () => { v = 0; x = 0; t = 0; started = false; pts = [[0, 0]]; a = 0; };
    const render = () => {
      q('[data-kn]').setAttribute('transform', 'translate(' + (60 + (a + 3) / 7 * 200) + ',190)');
      let pl = ''; const off = (x * 3) % 60; for (let i = 0; i < 7; i++) pl += '<rect x="' + (i * 60 - off) + '" y="124" width="30" height="5" fill="#fde047"/>';
      q('[data-pl]').innerHTML = pl; q('[data-rd]').textContent = 'v = ' + v.toFixed(1) + ' m/s';
      q('[data-gr]').setAttribute('points', pts.map(p => (40 + p[0] * 26) + ',' + (320 - clamp(p[1], 0, 38) * 2.2)).join(' '));
      q('[data-p]').innerHTML = panel('التعجيل: a = (v₂ − v₁) ÷ t',
        stp('①', 'حرّك المقبض إلى قيمة موجبة لتتسارع السيارة', started ? 2 : 1) + stp('②', 'راقب ازدياد السرعة وميل المنحنى', t > 2 ? 2 : 0) + stp('③', 'اجعل التعجيل سالباً لتتباطأ', started && a < 0 ? 2 : 0),
        row('التعجيل a', (a > 0 ? '+' : '') + a + ' m/s²') + row('الزمن t', t.toFixed(1) + ' s') + row('السرعة v', v.toFixed(1) + ' m/s = ' + (v * 3.6).toFixed(0) + ' km/h') + row('المسافة d', x.toFixed(1) + ' m') +
        row('التعجيل المتوسط', t > .3 ? '(' + v.toFixed(1) + ' − 0) ÷ ' + t.toFixed(1) + ' = ' + ok((v / t).toFixed(1) + ' m/s²') : '—') + row('الحالة', t >= 10 ? 'انتهت المدة (10 s): اضغط أعد التجربة' : started ? 'السيارة تتحرك' : 'ساكنة'));
    };
    const step = () => {
      if (!started && a > 0) started = true;
      if (started && t < 10) { v = Math.max(0, v + a / 60); x += v / 60; t += 1 / 60; if (++fr % 3 === 0) pts.push([t, v]); }
      render();
    };
    drag(svg, q('[data-kn]'), { pos: () => [60 + (a + 3) / 7 * 200, 190], move: px => { a = clamp(Math.round((px - 60) / 200 * 7 - 3), -3, 4); } });
    q('[data-rs]').onclick = reset; render(); loop(el, step);
    return el;
  }

  /* ===== تسجيل التجارب وعرضها ===== */
  const EXPS = { 0: [
    { t: '🧮 تصنيف الكميات: مقدارية أم اتجاهية', d: 'اسحب ثماني كميات فيزيائية إلى الصندوق الصحيح.', fn: quantities },
    { t: '🔄 أنواع الحركة', d: 'صنّف أمثلة من الحياة إلى حركة انتقالية أو دورانية أو اهتزازية.', fn: motionTypes },
    { t: '📏 المسافة والإزاحة', d: 'ارسم مساراً بإصبعك وقارن طوله بالإزاحة بين البداية والنهاية.', fn: distExp },
    { t: '🚗 السرعة والتعجيل', d: 'تحكم بتعجيل سيارة وراقب السرعة والمسافة ومنحنى السرعة مع الزمن.', fn: speedExp }] };
  window.G2LAB = { EXPS, openExp, h: { $, clamp, BOX, HINT, BTN, ok, bad, stp, row, panel, sel, hit, SV, arrow, drag, loop, sortGame } };

  window.renderLabView = function () {
    prevLab();
    if (currentGradeKey !== 'g2m') return;
    const list = window.G2LAB.EXPS[currentChapterIndex]; if (!list) return;
    const c = document.getElementById('labCardsContainer');
    c.querySelectorAll('.lesson-card, .lab-stage').forEach(x => x.remove());
    list.forEach((e, i) => {
      const card = $('<article class="lesson-card is-free" style="cursor:pointer"><div class="lesson-top"><span class="code-tag">' + (currentChapterIndex + 1) + '-' + (i + 1) + '</span><span class="free-tag">تجربة عملية</span></div><h4>' + e.t + '</h4><p>' + e.d + '</p><p style="color:#38bdf8;font-weight:800;margin-top:.5rem">اضغط لفتح التجربة العملية ⬇️</p></article>');
      card.onclick = () => openExp(e.t, e.fn()); c.appendChild(card);
    });
  };
})();
