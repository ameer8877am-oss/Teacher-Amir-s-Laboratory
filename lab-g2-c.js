/* الثاني المتوسط: تجارب الفصل الثالث (الشغل والقدرة والطاقة) والرابع (الآلات البسيطة) - يُحمَّل بعد lab-g2-a.js */
(function () {
  const LAB = window.G2LAB; if (!LAB || !LAB.h) return;
  const { $, clamp, BOX, HINT, BTN, ok, bad, stp, row, panel, sel, hit, SV, arrow, drag, loop, sortGame } = LAB.h;

  /* ===== ف3-1) الشغل ===== */
  function workExp() {
    let rl = ''; for (let i = 0; i <= 7; i++) rl += '<line x1="' + (90 + 30 * i) + '" y1="170" x2="' + (90 + 30 * i) + '" y2="178" stroke="#fff"/><text x="' + (90 + 30 * i) + '" y="194" text-anchor="middle" font-size="10" fill="#fff">' + i + '</text>';
    const el = $('<div>' + HINT('اسحب الصندوق بإصبعك نحو اليمين') + '<label>القوة F: ' + sel('f', [['10 N', 10], ['20 N', 20], ['30 N', 30], ['50 N', 50]]) + '</label> <label>اتجاه القوة: ' + sel('d', [['دفع بنفس اتجاه الحركة', 0], ['حمل الصندوق (قوة عمودية على الحركة)', 1]]) + '</label><br><button ' + BTN + ' data-rs>🔄 أعد التجربة</button>' +
      '<div style="' + BOX + '">' + SV(220) + '<rect width="320" height="220" fill="#e2e8f0"/><rect y="170" width="320" height="50" fill="#a16207"/>' + rl + '<text x="305" y="210" text-anchor="end" font-size="10" fill="#fff">m</text>' +
      '<g data-ar></g><g data-bx><rect x="-20" y="-40" width="40" height="40" rx="4" fill="#f59e0b" stroke="#92400e" stroke-width="2"/><rect x="-26" y="-46" width="52" height="52" fill="transparent" pointer-events="all"/></g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let d = 0; const F = () => +q('[data-s=f]').value, dir = () => +q('[data-s=d]').value;
    const render = () => {
      const cx = 90 + d * 30, f = F(); q('[data-bx]').setAttribute('transform', 'translate(' + cx + ',170)');
      q('[data-ar]').innerHTML = dir() === 0 ? arrow(cx - 20 - f, 150, cx - 20, 150, '#ef4444', 6) : arrow(cx, 128, cx, 128 - f * 1.3, '#ef4444', 6);
      q('[data-p]').innerHTML = panel('الشغل: W = F × d (القوة بنفس اتجاه الإزاحة)',
        stp('①', 'اختر مقدار القوة واتجاهها', 2) + stp('②', 'اسحب الصندوق مسافة بيدك', d > 0 ? 2 : 1) + stp('③', 'اقرأ الشغل المنجز', d > 0 ? 2 : 0),
        row('القوة F', f + ' N') + row('الإزاحة d', d.toFixed(1) + ' m') + row('الشغل W', dir() === 0 ? f + ' × ' + d.toFixed(1) + ' = ' + ok((f * d).toFixed(1) + ' J') : bad('القوة عمودية على الحركة ⟵ W = 0 J')) +
        row('ملاحظة', dir() === 0 ? 'كلما زادت القوة أو المسافة زاد الشغل' : 'حمل الصندوق أفقياً لا ينجز شغلاً على الصندوق'));
    };
    drag(svg, q('[data-bx]'), { pos: () => [90 + d * 30, 150], move: x => { d = clamp(Math.round((x - 90) / 15) / 2, 0, 7); render(); } });
    el.addEventListener('change', () => { d = 0; render(); }); q('[data-rs]').onclick = () => { d = 0; render(); }; render();
    return el;
  }

  /* ===== ف3-1) القدرة ===== */
  function powerExp() {
    let mk = ''; for (let i = 0; i <= 4; i++) mk += '<line x1="130" y1="' + (280 - 55 * i) + '" x2="190" y2="' + (280 - 55 * i) + '" stroke="#94a3b8"/><text x="124" y="' + (284 - 55 * i) + '" text-anchor="end" font-size="10" fill="#334155">' + i + ' m</text>';
    const el = $('<div>' + HINT('ارفع الحمل بإصبعك إلى القمة (4 m)، ثم أعد برفعه أسرع') + '<label>الحمل: ' + sel('m', [['5 kg (50 N)', 5], ['10 kg (100 N)', 10]]) + '</label><button ' + BTN + ' data-rs>🔄 محاولة جديدة</button>' +
      '<div style="' + BOX + '">' + SV(320) + '<rect width="320" height="320" fill="#e2e8f0"/><rect y="280" width="320" height="40" fill="#a16207"/>' + mk + '<line x1="160" y1="40" x2="160" y2="280" stroke="#475569" stroke-width="3" stroke-dasharray="6 4"/><rect x="140" y="38" width="40" height="5" fill="#16a34a"/>' +
      '<g data-ld><rect x="-20" y="-34" width="40" height="34" rx="4" fill="#6366f1" stroke="#312e81" stroke-width="2"/><text data-lt y="-12" text-anchor="middle" font-size="11" font-weight="800" fill="#fff"></text><rect x="-30" y="-44" width="60" height="50" fill="transparent" pointer-events="all"/></g>' +
      '<text data-tm x="250" y="60" text-anchor="middle" font-size="22" font-weight="800" fill="#0f172a"></text></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let h = 0, t = 0, run = false, done = false, t0 = 0, tries = [];
    const m = () => +q('[data-s=m]').value;
    const render = () => {
      if (run) t = (performance.now() - t0) / 1000;
      q('[data-ld]').setAttribute('transform', 'translate(160,' + (280 - h * 55) + ')'); q('[data-lt]').textContent = m() + ' kg'; q('[data-tm]').textContent = t.toFixed(1) + ' s';
      const W = m() * 10 * 4;
      q('[data-p]').innerHTML = panel('القدرة: P = W ÷ t (الشغل المنجز في الثانية)',
        stp('①', 'اختر الحمل', 2) + stp('②', 'ارفعه بإصبعك إلى 4 m', h > 0 ? 2 : 1) + stp('③', 'أعد المحاولة بسرعة أكبر وقارن القدرة', tries.length > 1 ? 2 : 0),
        row('الحمل', m() * 10 + ' N') + row('الارتفاع الحالي', h.toFixed(1) + ' m') + row('الشغل عند القمة W = m g h', W + ' J') + row('الزمن t', t.toFixed(1) + ' s') +
        row('القدرة P = W ÷ t', done ? W + ' ÷ ' + t.toFixed(1) + ' = ' + ok((W / t).toFixed(0) + ' W') : '—') + row('محاولاتك', tries.length ? tries.map(x => x.t.toFixed(1) + 's ⟵ ' + x.p.toFixed(0) + 'W').join(' | ') : '—') +
        row('الاستنتاج', tries.length > 1 ? ok('الشغل نفسه، والأسرع قدرته أكبر') : 'جرّب مرتين بسرعتين مختلفتين'));
    };
    drag(svg, q('[data-ld]'), { pos: () => [160, 280 - h * 55 - 17], move: (x, y) => {
      if (done) return; h = clamp(Math.round((280 - (y + 17)) / 55 * 20) / 20, 0, 4);
      if (h > .05 && !run) { run = true; t0 = performance.now(); } if (h <= .02 && run) { run = false; t = 0; }
      if (h >= 4) { run = false; done = true; t = (performance.now() - t0) / 1000; tries.push({ t, p: m() * 40 / t }); if (tries.length > 3) tries.shift(); } render(); } });
    q('[data-rs]').onclick = () => { h = 0; t = 0; run = false; done = false; render(); }; el.addEventListener('change', () => { h = 0; t = 0; run = false; done = false; tries = []; });
    render(); loop(el, () => { if (run) render(); });
    return el;
  }

  /* ===== ف3-2) تحول الطاقة وحفظها ===== */
  function energyExp() {
    const hOf = x => 0.0107 * (x - 160) * (x - 160), sOf = x => 0.0214 * (x - 160), M = 2;
    let tr = ''; for (let x = 25; x <= 295; x += 10) tr += (x === 25 ? 'M' : 'L') + x + ' ' + (280 - hOf(x));
    const el = $('<div>' + HINT('اسحب الكرة إلى الارتفاع الذي تريده ثم اتركها') + '<label>الاحتكاك: ' + sel('f', [['بلا احتكاك', 0], ['مع احتكاك', 1]]) + '</label><button ' + BTN + ' data-rs>🔄 أعد التجربة</button>' +
      '<div style="' + BOX + '">' + SV(400) + '<rect width="320" height="400" fill="#e2e8f0"/><path d="' + tr + '" fill="none" stroke="#475569" stroke-width="6"/><g data-bl><circle r="10" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>' + hit(28) + '</g>' +
      '<text x="8" y="318" font-size="10" fill="#334155">كامنة</text><rect data-b1 x="60" y="306" height="16" fill="#2563eb"/><text data-t1 x="312" y="318" text-anchor="end" font-size="10" fill="#334155"></text>' +
      '<text x="8" y="348" font-size="10" fill="#334155">حركية</text><rect data-b2 x="60" y="336" height="16" fill="#dc2626"/><text data-t2 x="312" y="348" text-anchor="end" font-size="10" fill="#334155"></text>' +
      '<text x="8" y="378" font-size="10" fill="#334155">المجموع</text><rect data-b3 x="60" y="366" height="16" fill="#16a34a"/><text data-t3 x="312" y="378" text-anchor="end" font-size="10" fill="#334155"></text></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let x = 60, vx = 0, rel = false, dg = false, E0 = 0;
    const fr = () => +q('[data-s=f]').value;
    const calc = () => { const s = sOf(x), hm = hOf(x) / 20, v = Math.abs(vx) * Math.sqrt(1 + s * s) / 20; return { hm, v, pe: M * 10 * hm, ke: .5 * M * v * v }; };
    const render = () => {
      const c = calc(), sum = c.pe + c.ke; q('[data-bl]').setAttribute('transform', 'translate(' + x + ',' + (280 - hOf(x) - 11) + ')');
      [[c.pe, 1], [c.ke, 2], [sum, 3]].forEach(a => { q('[data-b' + a[1] + ']').setAttribute('width', Math.max(0, a[0] * 1.1)); q('[data-t' + a[1] + ']').textContent = a[0].toFixed(0) + ' J'; });
      q('[data-p]').innerHTML = panel('حفظ الطاقة: الطاقة لا تفنى ولا تُستحدث بل تتحول (KE + PE ثابت بإهمال الاحتكاك)',
        stp('①', 'اسحب الكرة إلى ارتفاع تختاره', 2) + stp('②', 'اتركها وراقب تحول الكامنة إلى حركية', rel ? 2 : 1) + stp('③', 'قارن المجموع مع وجود الاحتكاك وبدونه', rel && fr() ? 2 : 0),
        row('الارتفاع h', c.hm.toFixed(1) + ' m') + row('السرعة v', c.v.toFixed(1) + ' m/s') + row('الكامنة PE = m g h', c.pe.toFixed(0) + ' J') + row('الحركية KE = ½ m v²', c.ke.toFixed(0) + ' J') + row('المجموع', ok(sum.toFixed(0) + ' J')) +
        row('الطاقة الضائعة (حرارة)', rel ? Math.max(0, E0 - sum).toFixed(0) + ' J' : '—'));
    };
    const step = () => {
      if (rel && !dg) { const n = 16, dt = 1 / 60 / n; for (let i = 0; i < n; i++) { const s = sOf(x), a = (-200 * s - s * 0.0214 * vx * vx) / (1 + s * s) - (fr() ? 0.6 * vx : 0); vx += a * dt; x += vx * dt; if (x < 25) { x = 25; vx = Math.abs(vx) * .5; } if (x > 295) { x = 295; vx = -Math.abs(vx) * .5; } } }
      render();
    };
    drag(svg, q('[data-bl]'), { pos: () => [x, 280 - hOf(x) - 11], start: () => { dg = true; rel = false; vx = 0; }, move: px => { x = clamp(px, 30, 290); vx = 0; }, end: () => { dg = false; rel = true; const c = calc(); E0 = c.pe; } });
    const reset = () => { x = 60; vx = 0; rel = false; }; q('[data-rs]').onclick = reset; el.addEventListener('change', reset); render(); loop(el, step);
    return el;
  }

  /* ===== ف4-1) العتلة ===== */
  function lever() {
    const R = 60;
    const el = $('<div>' + HINT('اسحب الحمل والجهد على الذراعين حتى تتزن العتلة') + '<label>الجهد F: ' + sel('f', [['10 N', 10], ['20 N', 20], ['30 N', 30], ['40 N', 40], ['60 N', 60]]) + '</label>' +
      '<div style="' + BOX + '">' + SV(250) + '<rect width="320" height="250" fill="#e2e8f0"/><rect y="215" width="320" height="35" fill="#a16207"/><polygon points="160,150 140,215 180,215" fill="#64748b" stroke="#334155" stroke-width="2"/>' +
      '<g data-bm transform="translate(160,150)"><rect x="-130" y="-5" width="260" height="10" rx="3" fill="#92400e" stroke="#451a03" stroke-width="2"/>' +
      '<g data-L><rect x="-18" y="-40" width="36" height="35" rx="4" fill="#6366f1" stroke="#312e81" stroke-width="2"/><text y="-17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">60 N</text><rect x="-26" y="-48" width="52" height="50" fill="transparent" pointer-events="all"/></g>' +
      '<g data-E><rect x="-18" y="-40" width="36" height="35" rx="4" fill="#16a34a" stroke="#14532d" stroke-width="2"/><text data-et y="-17" text-anchor="middle" font-size="11" font-weight="800" fill="#fff"></text><rect x="-26" y="-48" width="52" height="50" fill="transparent" pointer-events="all"/></g></g>' +
      '<g data-mk></g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let dR = 2, dF = 2; const F = () => +q('[data-s=f]').value;
    let mk = ''; for (let i = 1; i <= 4; i++) mk += '<text x="' + (160 - 30 * i) + '" y="236" text-anchor="middle" font-size="10" fill="#fff">' + i + '</text><text x="' + (160 + 30 * i) + '" y="236" text-anchor="middle" font-size="10" fill="#fff">' + i + '</text>';
    q('[data-mk]').innerHTML = mk + '<text x="160" y="246" text-anchor="middle" font-size="9" fill="#fff">المسافة عن الارتكاز (m)</text>';
    const render = () => {
      const f = F(), tr = f * dF - R * dR, ang = clamp(tr / 8, -14, 14);
      q('[data-bm]').setAttribute('transform', 'translate(160,150) rotate(' + ang + ')'); q('[data-L]').setAttribute('transform', 'translate(' + (-30 * dR) + ',0)'); q('[data-E]').setAttribute('transform', 'translate(' + (30 * dF) + ',0)'); q('[data-et]').textContent = f + ' N';
      const bal = tr === 0;
      q('[data-p]').innerHTML = panel('اتزان العتلة: F × d_F = R × d_R',
        stp('①', 'اختر مقدار الجهد F', 2) + stp('②', 'اسحب الحمل (البنفسجي) والجهد (الأخضر) على الذراعين', 1) + stp('③', 'اجعل العتلة أفقية (متزنة)', bal ? 2 : 0),
        row('المقاومة R × ذراعها d_R', R + ' × ' + dR + ' = ' + (R * dR)) + row('الجهد F × ذراعه d_F', f + ' × ' + dF + ' = ' + (f * dF)) +
        row('الحالة', bal ? ok('متزنة ✅') : tr > 0 ? 'ينزل جانب الجهد' : 'ينزل جانب الحمل') + row('الفائدة الميكانيكية R ÷ F', bal ? ok((R / f).toFixed(1) + ' = ' + (dF / dR).toFixed(1)) : (R / f).toFixed(1)));
    };
    drag(svg, q('[data-L]'), { pos: () => [160 - 30 * dR, 130], move: x => { dR = clamp(Math.round((160 - x) / 30), 1, 4); render(); } });
    drag(svg, q('[data-E]'), { pos: () => [160 + 30 * dF, 130], move: x => { dF = clamp(Math.round((x - 160) / 30), 1, 4); render(); } });
    el.addEventListener('change', render); render();
    return el;
  }

  /* ===== ف4-2) السطح المائل ===== */
  function incline() {
    const W = 60, L = 180;
    const el = $('<div>' + HINT('اسحب رأس السطح لتغيير ارتفاعه، ثم اسحب الصندوق على السطح') +
      '<div style="' + BOX + '">' + SV(260) + '<rect width="320" height="260" fill="#e2e8f0"/><rect y="230" width="320" height="30" fill="#a16207"/><polygon data-rp fill="#cbd5e1" stroke="#475569" stroke-width="3"/>' +
      '<g data-bx><rect x="-17" y="-34" width="34" height="34" rx="3" fill="#f59e0b" stroke="#92400e" stroke-width="2"/><text y="-12" text-anchor="middle" font-size="11" font-weight="800" fill="#451a03">60 N</text><rect x="-24" y="-42" width="48" height="46" fill="transparent" pointer-events="all"/></g>' +
      '<g data-hd><circle r="11" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>' + hit(26) + '</g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let h = 2, s = 0;
    const geo = () => { const bx = Math.sqrt(L * L - (30 * h) ** 2); return { bx, px: 30 + bx, py: 230 - 30 * h, ang: Math.atan2(30 * h, bx) * 180 / Math.PI }; };
    const render = () => {
      const g = geo(); q('[data-rp]').setAttribute('points', '30,230 ' + g.px + ',230 ' + g.px + ',' + g.py);
      q('[data-hd]').setAttribute('transform', 'translate(' + g.px + ',' + g.py + ')');
      q('[data-bx]').setAttribute('transform', 'translate(' + (30 + (g.px - 30) * s) + ',' + (230 - (230 - g.py) * s) + ') rotate(' + (-g.ang) + ')');
      const F = W * h / 6, Win = F * 6, Wd = W * h;
      q('[data-p]').innerHTML = panel('السطح المائل: MA = L ÷ h &nbsp;|&nbsp; F = W × h ÷ L',
        stp('①', 'اسحب رأس السطح لتحديد الارتفاع h', 2) + stp('②', 'اسحب الصندوق إلى أعلى السطح', s > .05 ? 2 : 1) + stp('③', 'قارن الشغلين: على المائل ورأسياً', s > .95 ? 2 : 0),
        row('الارتفاع h', h.toFixed(1) + ' m') + row('طول السطح L', '6 m') + row('الفائدة الميكانيكية L ÷ h', ok((6 / h).toFixed(1))) + row('القوة على المائل F', W + ' × ' + h.toFixed(1) + ' ÷ 6 = ' + ok(F.toFixed(0) + ' N')) + row('القوة رأسياً', W + ' N') +
        row('الشغل على المائل F × L', Win.toFixed(0) + ' J') + row('الشغل رأسياً W × h', Wd.toFixed(0) + ' J') + row('الاستنتاج', ok('القوة أقل لكن المسافة أطول، والشغل واحد')));
    };
    drag(svg, q('[data-hd]'), { pos: () => { const g = geo(); return [g.px, g.py]; }, move: (x, y) => { h = clamp(Math.round((230 - y) / 30 * 2) / 2, 1, 3); render(); } });
    drag(svg, q('[data-bx]'), { pos: () => { const g = geo(); return [30 + (g.px - 30) * s, 230 - (230 - g.py) * s]; }, move: (x, y) => { const g = geo(); s = clamp(((x - 30) * (g.px - 30) + (230 - y) * (230 - g.py)) / (L * L), 0, 1); render(); } });
    render();
    return el;
  }

  /* ===== ف4-2) البكرة وكفاءة الآلة ===== */
  function pulley() {
    const Wt = 60;
    const el = $('<div>' + HINT('اسحب مقبض الحبل إلى الأسفل لرفع الحمل') + '<label>نوع البكرة: ' + sel('t', [['ثابتة', 1], ['متحركة', 2]]) + '</label> <label>الاحتكاك: ' + sel('e', [['قليل (η = 90%)', .9], ['كبير (η = 60%)', .6]]) + '</label>' +
      '<div style="' + BOX + '">' + SV(330) + '<rect width="320" height="330" fill="#e2e8f0"/><rect y="296" width="320" height="34" fill="#a16207"/><rect x="60" y="26" width="140" height="8" fill="#64748b"/>' +
      '<circle cx="136" cy="56" r="14" fill="#cbd5e1" stroke="#334155" stroke-width="3"/><g data-rp></g><g data-mv></g><g data-ld><rect x="-17" y="0" width="34" height="30" rx="3" fill="#6366f1" stroke="#312e81" stroke-width="2"/><text y="20" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">60 N</text></g>' +
      '<g data-hd><circle r="11" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>' + hit(28) + '</g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let d = 0; const MA = () => +q('[data-s=t]').value, ETA = () => +q('[data-s=e]').value;
    const render = () => {
      const ma = MA(), h = d / ma, hy = 150 + d * 30, ly = 262 - h * 30; q('[data-hd]').setAttribute('transform', 'translate(150,' + hy + ')');
      const lx = ma === 1 ? 122 : 110; q('[data-ld]').setAttribute('transform', 'translate(' + lx + ',' + ly + ')');
      let r = '<path d="M122 56A14 14 0 0 1 150 56" fill="none" stroke="#111827" stroke-width="3"/><line x1="150" y1="56" x2="150" y2="' + hy + '" stroke="#111827" stroke-width="3"/>', mv = '';
      if (ma === 1) r += '<line x1="122" y1="56" x2="122" y2="' + ly + '" stroke="#111827" stroke-width="3"/>';
      else { const py = ly - 12; r += '<line x1="122" y1="56" x2="122" y2="' + py + '" stroke="#111827" stroke-width="3"/>'; mv = '<line x1="98" y1="34" x2="98" y2="' + py + '" stroke="#111827" stroke-width="3"/><path d="M98 ' + py + 'A12 12 0 0 0 122 ' + py + '" fill="none" stroke="#111827" stroke-width="3"/><circle cx="110" cy="' + py + '" r="12" fill="#cbd5e1" stroke="#334155" stroke-width="3"/><line x1="110" y1="' + (py + 12) + '" x2="110" y2="' + ly + '" stroke="#111827" stroke-width="3"/>'; }
      q('[data-rp]').innerHTML = r; q('[data-mv]').innerHTML = mv;
      const F = Wt / (ma * ETA()), Win = F * d, Wout = Wt * h;
      q('[data-p]').innerHTML = panel('الكفاءة: η = (W_out ÷ W_in) × 100%',
        stp('①', 'اختر نوع البكرة والاحتكاك', 2) + stp('②', 'اسحب الحبل إلى الأسفل بيدك', d > 0 ? 2 : 1) + stp('③', 'قارن الشغل المبذول بالشغل الناتج', d > 1 ? 2 : 0),
        row('الفائدة الميكانيكية', ma) + row('جهد السحب F', ok(F.toFixed(0) + ' N')) + row('مسافة السحب d', d.toFixed(1) + ' m') + row('ارتفاع الحمل h', h.toFixed(2) + ' m') +
        row('الشغل المبذول W_in = F × d', d > 0 ? Win.toFixed(0) + ' J' : '—') + row('الشغل الناتج W_out = W × h', d > 0 ? Wout.toFixed(0) + ' J' : '—') + row('الكفاءة η', d > 0 ? ok((Wout / Win * 100).toFixed(0) + ' %') : '—'));
    };
    drag(svg, q('[data-hd]'), { pos: () => [150, 150 + d * 30], move: (x, y) => { d = clamp(Math.round((y - 150) / 30 * 4) / 4, 0, 4); render(); } });
    el.addEventListener('change', () => { d = 0; render(); }); render();
    return el;
  }

  /* ===== ف4) تصنيف الآلات البسيطة ===== */
  const machines = () => sortGame({ hint: 'اسحب كل أداة إلى نوع الآلة البسيطة الصحيح', law: 'عتلة &nbsp;|&nbsp; سطح مائل (وإسفين وبريمة) &nbsp;|&nbsp; عجلة ومحور وبكرة',
    bins: [['عتلة', '#dbeafe', '#1d4ed8'], ['سطح مائل ومشتقاته', '#dcfce7', '#15803d'], ['عجلة ومحور / بكرة', '#fef3c7', '#b45309']],
    items: [['المقص', 0], ['الملقط', 0], ['السكين', 1], ['المسمار اللولبي', 1], ['مقود السيارة', 2], ['بكرة العلم', 2]] });

  LAB.EXPS[2] = [
    { t: '📦 الشغل: W = F × d', d: 'اسحب صندوقاً مسافة بقوة تختارها، وقارن الدفع بحمل الصندوق أفقياً.', fn: workExp },
    { t: '⚡ القدرة', d: 'ارفع حملاً إلى 4 m بسرعتين مختلفتين وقارن القدرة بين المحاولتين.', fn: powerExp },
    { t: '🎢 تحول الطاقة وحفظها', d: 'اترك كرة على مسار وراقب الطاقة الكامنة والحركية والمجموع، مع الاحتكاك وبدونه.', fn: energyExp }];
  LAB.EXPS[3] = [
    { t: '⚖️ العتلة', d: 'وازن الحمل والجهد على ذراعي العتلة حتى تتزن، واحسب الفائدة الميكانيكية.', fn: lever },
    { t: '📐 السطح المائل', d: 'غيّر ارتفاع السطح واسحب الصندوق، وقارن القوة والمسافة والشغل.', fn: incline },
    { t: '🪢 البكرة وكفاءة الآلة', d: 'ارفع حملاً بالبكرة الثابتة والمتحركة، واحسب الشغلين والكفاءة.', fn: pulley },
    { t: '🧰 تصنيف الآلات البسيطة', d: 'صنّف أدوات من الحياة إلى عتلة أو سطح مائل أو عجلة ومحور.', fn: machines }];
})();
