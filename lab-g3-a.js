/* الثالث المتوسط: تجارب الفصل الأول (الكهربائية الساكنة) - ويُهيّئ مكتبة تجارب الثالث المتوسط. يُحمَّل بعد lab-g2-a.js */
(function () {
  const G2L = window.G2LAB; if (!G2L || !G2L.h) return;
  const prevLab = window.renderLabView;
  const { $, clamp, BOX, HINT, BTN, ok, bad, stp, row, panel, sel, hit, SV, arrow, drag, loop, sortGame } = G2L.h;
  const EXPS = {};
  window.G3LAB = { EXPS, openExp: G2L.openExp, h: G2L.h };

  /* ===== 1) الشحن بالدلك ===== */
  function rubbing() {
    const el = $('<div>' + HINT('اسحب القماش ذهاباً وإياباً فوق القضيب لدلكه') + '<label>الزوج: ' + sel('p', [['زجاج + حرير (الزجاج يصير موجباً)', 1], ['بلاستيك + صوف (البلاستيك يصير سالباً)', -1]]) + '</label><br><button ' + BTN + ' data-rs>🔄 أعد التجربة</button>' +
      '<div style="' + BOX + '">' + SV(250) + '<rect width="320" height="250" fill="#e2e8f0"/><rect y="215" width="320" height="35" fill="#a16207"/><rect data-rd x="50" y="116" width="220" height="14" rx="7" stroke="#334155" stroke-width="2"/><g data-ch></g><g data-pp></g>' +
      '<g data-cl><rect x="-32" y="-15" width="64" height="30" rx="6" stroke="#334155" stroke-width="2" data-cc/><g data-cs></g><rect x="-38" y="-20" width="76" height="40" fill="transparent" pointer-events="all"/></g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg'); let cx = 160, acc = 0, strokes = 0;
    const sg = () => +q('[data-s=p]').value;
    const render = () => {
      const s = sg(), n = strokes * 2, qq = n * 1.6 * s; q('[data-cl]').setAttribute('transform', 'translate(' + cx + ',96)');
      q('[data-rd]').setAttribute('fill', s > 0 ? '#bfdbfe' : '#fde68a'); q('[data-cc]').setAttribute('fill', s > 0 ? '#fca5a5' : '#d6d3d1');
      const marks = (sign, cnt, y, x0) => Array.from({ length: Math.min(cnt, 10) }, (_, i) => '<text x="' + (x0 + i * 20) + '" y="' + y + '" font-size="13" font-weight="800" fill="' + (sign > 0 ? '#dc2626' : '#2563eb') + '" text-anchor="middle">' + (sign > 0 ? '+' : '−') + '</text>').join('');
      q('[data-ch]').innerHTML = marks(s, strokes * 2, 150, 70); q('[data-cs]').innerHTML = Array.from({ length: Math.min(strokes * 2, 6) }, (_, i) => '<text x="' + (-25 + i * 10) + '" y="5" font-size="12" font-weight="800" fill="' + (-s > 0 ? '#dc2626' : '#2563eb') + '" text-anchor="middle">' + (-s > 0 ? '+' : '−') + '</text>').join('');
      const lift = clamp((strokes - 2) * 14, 0, 62); q('[data-pp]').innerHTML = [0, 1, 2, 3, 4, 5].map(i => '<rect x="' + (85 + i * 26) + '" y="' + (205 - lift) + '" width="12" height="5" fill="#f8fafc" stroke="#94a3b8"/>').join('');
      q('[data-p]').innerHTML = panel('الشحنة الكلية: q = n × e &nbsp;|&nbsp; e = 1.6 × 10⁻¹⁹ C',
        stp('①', 'ادلك القضيب بالقماش عدة مرات', strokes > 0 ? 2 : 1) + stp('②', 'راقب انتقال الإلكترونات وظهور الشحنات', strokes >= 3 ? 2 : 0) + stp('③', 'شاهد قصاصات الورق تنجذب إلى القضيب المشحون', lift > 0 ? 2 : 0),
        row('الضربات (الدلكات)', strokes) + row('الإلكترونات المنتقلة n', (n).toFixed(0) + ' × 10⁹') + row('شحنة القضيب', (qq >= 0 ? '+' : '−') + Math.abs(qq).toFixed(1) + ' × 10⁻¹⁰ C') + row('شحنة القماش', (qq >= 0 ? '−' : '+') + Math.abs(qq).toFixed(1) + ' × 10⁻¹⁰ C') +
        row('ما الذي انتقل؟', s > 0 ? ok('إلكترونات من الزجاج إلى الحرير ⟵ الزجاج موجب') : ok('إلكترونات من الصوف إلى البلاستيك ⟵ البلاستيك سالب')));
    };
    drag(svg, q('[data-cl]'), { pos: () => [cx, 96], move: x => { const nx = clamp(x, 90, 230); acc += Math.abs(nx - cx); cx = nx; if (acc >= 70) { acc = 0; strokes = Math.min(strokes + 1, 10); } render(); } });
    const reset = () => { strokes = 0; acc = 0; cx = 160; render(); }; q('[data-rs]').onclick = reset; el.addEventListener('change', reset); render();
    return el;
  }

  /* ===== 2) قانون كولوم: التجاذب والتنافر ===== */
  function coulomb() {
    const qs = [['+1 μC', 1], ['+2 μC', 2], ['+4 μC', 4], ['−1 μC', -1], ['−2 μC', -2], ['−4 μC', -4]];
    const el = $('<div>' + HINT('اسحب الشحنة B يميناً ويساراً لتغيير المسافة') + '<label>الشحنة A: ' + sel('a', qs) + '</label> <label>الشحنة B: ' + sel('b', qs) + '</label>' +
      '<div style="' + BOX + '">' + SV(230) + '<rect width="320" height="230" fill="#e2e8f0"/><line x1="40" y1="130" x2="300" y2="130" stroke="#94a3b8" stroke-dasharray="4 4"/><g data-ar></g>' +
      '<circle data-ca cx="70" cy="130" r="14" stroke="#334155" stroke-width="2"/><text data-ta x="70" y="135" text-anchor="middle" font-size="14" font-weight="900" fill="#fff"></text>' +
      '<g data-cb><circle r="14" data-cc stroke="#334155" stroke-width="2"/><text data-tb y="5" text-anchor="middle" font-size="14" font-weight="900" fill="#fff"></text>' + hit(28) + '</g>' +
      '<line data-ru y1="180" y2="180" stroke="#1d4ed8" stroke-width="3"/><text data-rt y="200" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8"></text></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg'); let xb = 190;
    q('[data-s=b]').value = '2';
    const render = () => {
      const a = +q('[data-s=a]').value, b = +q('[data-s=b]').value, r = (xb - 70) / 200, F = 9e9 * Math.abs(a * b) * 1e-12 / (r * r), rep = a * b > 0, L = clamp(10 + 90 * F / .6, 12, 85);
      q('[data-cb]').setAttribute('transform', 'translate(' + xb + ',130)');
      [['[data-ca]', a], ['[data-cc]', b]].forEach(c => q(c[0]).setAttribute('fill', c[1] > 0 ? '#dc2626' : '#2563eb')); q('[data-ta]').textContent = a > 0 ? '+' : '−'; q('[data-tb]').textContent = b > 0 ? '+' : '−';
      q('[data-ar]').innerHTML = rep ? arrow(52, 100, 52 - L * .6, 100, '#16a34a', 5) + arrow(xb + 18, 100, xb + 18 + L * .6, 100, '#16a34a', 5) : arrow(88, 100, 88 + L * .6, 100, '#16a34a', 5) + arrow(xb - 18, 100, xb - 18 - L * .6, 100, '#16a34a', 5);
      const ru = q('[data-ru]'); ru.setAttribute('x1', 70); ru.setAttribute('x2', xb); const rt = q('[data-rt]'); rt.setAttribute('x', (70 + xb) / 2); rt.textContent = 'r = ' + r.toFixed(2) + ' m';
      q('[data-p]').innerHTML = panel('قانون كولوم: F = k q₁ q₂ ÷ r² &nbsp;|&nbsp; k = 9 × 10⁹',
        stp('①', 'اختر شحنتين (موجبة أو سالبة)', 2) + stp('②', 'اسحب B وراقب تغير القوة مع المسافة', 2) + stp('③', 'قارن القوة عند r وعند 2r', 2),
        row('نوع التأثير', rep ? ok('تنافر (شحنتان متشابهتان)') : ok('تجاذب (شحنتان مختلفتان)')) + row('المسافة r', r.toFixed(2) + ' m') + row('القوة F', ok(F.toFixed(3) + ' N')) + row('القوة عند ضعف المسافة', (F / 4).toFixed(3) + ' N (ربع القوة)'));
    };
    drag(svg, q('[data-cb]'), { pos: () => [xb, 130], move: x => { xb = clamp(Math.round(x / 5) * 5, 110, 290); render(); } });
    el.addEventListener('change', render); render();
    return el;
  }

  /* ===== 3) الكشاف الكهربائي: الشحن بالتماس والتأثير ===== */
  function electroscope() {
    const el = $('<div>' + HINT('أمسك القضيب المشحون وقرّبه من قرص الكشاف') + '<label>شحنة القضيب: ' + sel('s', [['موجبة +', 1], ['سالبة −', -1]]) + '</label><br><button ' + BTN + ' data-gd>🖐️ المس القرص (تأريض)</button><button ' + BTN + ' data-rs>🔄 أعد التجربة</button>' +
      '<div style="' + BOX + '">' + SV(260) + '<rect width="320" height="260" fill="#e2e8f0"/><rect x="110" y="140" width="100" height="100" rx="6" fill="#bfdbfe" fill-opacity=".35" stroke="#475569" stroke-width="3"/><line x1="160" y1="88" x2="160" y2="150" stroke="#475569" stroke-width="5"/>' +
      '<circle cx="160" cy="70" r="18" fill="#cbd5e1" stroke="#334155" stroke-width="3"/><text data-dc x="160" y="75" text-anchor="middle" font-size="16" font-weight="900" fill="#0f172a"></text><line data-l1 x1="160" y1="150" stroke="#f59e0b" stroke-width="5"/><line data-l2 x1="160" y1="150" stroke="#f59e0b" stroke-width="5"/>' +
      '<g data-rd><rect x="0" y="-8" width="80" height="16" rx="8" data-rc stroke="#334155" stroke-width="2"/><text data-rt x="62" y="5" font-size="14" font-weight="900" fill="#fff" text-anchor="middle"></text><rect x="-14" y="-22" width="100" height="44" fill="transparent" pointer-events="all"/></g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg'); let rx = 262, ry = 70, Qe = 0, gnd = false, touched = false;
    const sg = () => +q('[data-s=s]').value, dist = () => Math.hypot(rx - 160, ry - 70), near = () => dist() < 30 ? 1 : clamp((130 - dist()) / 95, 0, 1);
    const render = () => {
      const s = sg(), n = near(), leaf = gnd ? 0 : Qe + s * n * .6, th = 4 + 38 * Math.min(1, Math.abs(leaf)), L = 58;
      q('[data-rd]').setAttribute('transform', 'translate(' + rx + ',' + ry + ')'); q('[data-rc]').setAttribute('fill', s > 0 ? '#dc2626' : '#2563eb'); q('[data-rt]').textContent = s > 0 ? '+ + +' : '− − −';
      [['[data-l1]', -1], ['[data-l2]', 1]].forEach(a => { const e = q(a[0]); e.setAttribute('x2', 160 + a[1] * L * Math.sin(th * Math.PI / 180)); e.setAttribute('y2', 150 + L * Math.cos(th * Math.PI / 180)); });
      q('[data-dc]').textContent = gnd ? '⏚' : Qe > 0 ? '+' : Qe < 0 ? '−' : '';
      const ind = Qe === -s && !gnd && n < .1;
      q('[data-p]').innerHTML = panel('الشحن بالتماس: شحنة الكشاف من نوع شحنة القضيب &nbsp;|&nbsp; بالتأثير: شحنة معاكسة',
        stp('①', 'قرّب القضيب من القرص دون لمسه (تنفرج الورقتان)', n > .3 ? 2 : 1) + stp('②', 'المس القرص بإصبعك (زر التأريض) ثم أزل الإصبع', gnd || ind ? 2 : 0) + stp('③', 'أبعد القضيب: يبقى الكشاف مشحوناً بشحنة معاكسة', ind ? 2 : 0),
        row('شحنة الكشاف', Qe > 0 ? 'موجبة' : Qe < 0 ? 'سالبة' : 'متعادلة') + row('انفراج الورقتين', th.toFixed(0) + '°') + row('طريقة الشحن', touched && Qe === s ? ok('بالتماس: شحنة من نوع شحنة القضيب') : ind ? ok('بالتأثير: شحنة معاكسة لشحنة القضيب') : 'لم يُشحن بعد') +
        row('تعيين نوع الشحنة', Qe !== 0 ? 'زيادة الانفراج عند التقريب = شحنة القضيب مثل شحنة الكشاف' : 'اشحن الكشاف أولاً'));
    };
    drag(svg, q('[data-rd]'), { pos: () => [rx, ry], move: (x, y) => { rx = clamp(x, 100, 262); ry = clamp(y, 40, 200); if (dist() < 30 && !touched) { Qe = sg(); touched = true; } if (dist() >= 60) touched = false; render(); } });
    q('[data-gd]').onclick = function () { gnd = !gnd; if (gnd) Qe = near() > .3 ? -sg() : 0; this.textContent = gnd ? '✋ ارفع الإصبع' : '🖐️ المس القرص (تأريض)'; render(); };
    const reset = () => { rx = 262; ry = 70; Qe = 0; gnd = false; touched = false; q('[data-gd]').textContent = '🖐️ المس القرص (تأريض)'; render(); }; q('[data-rs]').onclick = reset; el.addEventListener('change', render); render();
    return el;
  }

  /* ===== 4) المجال الكهربائي وخطوطه ===== */
  function fieldExp() {
    const CF = [[[160, 140, 1]], [[160, 140, -1]], [[110, 140, 1], [210, 140, -1]], [[110, 140, 1], [210, 140, 1]]];
    const el = $('<div>' + HINT('اسحب الشحنة الاختبارية (البرتقالية) داخل المجال') + '<label>الشحنات: ' + sel('c', [['شحنة موجبة', 0], ['شحنة سالبة', 1], ['موجبة وسالبة', 2], ['موجبتان', 3]]) + '</label>' +
      '<div style="' + BOX + '">' + SV(280) + '<rect width="320" height="280" fill="#f1f5f9"/><g data-ln></g><g data-qs></g><g data-ea></g><g data-tc><circle r="9" fill="#f59e0b" stroke="#92400e" stroke-width="2"/><text y="4" text-anchor="middle" font-size="12" font-weight="900" fill="#451a03">+</text>' + hit(28) + '</g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg'); let tx = 250, ty = 70, cfg = 2;
    q('[data-s=c]').value = '2';
    const E = (cs, x, y) => { let ex = 0, ey = 0; cs.forEach(c => { const dx = x - c[0], dy = y - c[1], r2 = dx * dx + dy * dy + 1, r = Math.sqrt(r2); ex += c[2] * dx / (r * r2); ey += c[2] * dy / (r * r2); }); return [ex, ey]; };
    const build = () => {
      const cs = CF[cfg]; let html = '';
      cs.forEach((c, ci) => { for (let k = 0; k < 12; k++) { const a = k * Math.PI / 6; let x = c[0] + 12 * Math.cos(a), y = c[1] + 12 * Math.sin(a), pts = [[x, y]], dirS = c[2] > 0 ? 1 : -1;
        for (let i = 0; i < 160; i++) { const e = E(cs, x, y), m = Math.hypot(e[0], e[1]); if (m < 1e-9) break; x += dirS * 4 * e[0] / m; y += dirS * 4 * e[1] / m; pts.push([x, y]); if (x < 5 || x > 315 || y < 5 || y > 275 || cs.some((d, di) => di !== ci && Math.hypot(x - d[0], y - d[1]) < 10)) break; }
        html += '<polyline points="' + pts.map(p => p[0].toFixed(0) + ',' + p[1].toFixed(0)).join(' ') + '" fill="none" stroke="#64748b" stroke-width="1.5"/>';
        const m = pts[Math.floor(pts.length * .4)], n2 = pts[Math.floor(pts.length * .4) + 1]; if (n2) { const ang = Math.atan2(dirS * (n2[1] - m[1]), dirS * (n2[0] - m[0])); html += '<polygon points="0,0 -7,-3.5 -7,3.5" transform="translate(' + m[0].toFixed(0) + ',' + m[1].toFixed(0) + ') rotate(' + (ang * 180 / Math.PI).toFixed(0) + ')" fill="#475569"/>'; } } });
      q('[data-ln]').innerHTML = html;
      q('[data-qs]').innerHTML = cs.map(c => '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="12" fill="' + (c[2] > 0 ? '#dc2626' : '#2563eb') + '" stroke="#334155" stroke-width="2"/><text x="' + c[0] + '" y="' + (c[1] + 5) + '" text-anchor="middle" font-size="15" font-weight="900" fill="#fff">' + (c[2] > 0 ? '+' : '−') + '</text>').join('');
    };
    const render = () => {
      const cs = CF[cfg], e = E(cs, tx, ty), m = Math.hypot(e[0], e[1]), Em = m * 9e9 * 1e-6 / 1e-4 / 1000;
      q('[data-tc]').setAttribute('transform', 'translate(' + tx + ',' + ty + ')');
      q('[data-ea]').innerHTML = arrow(tx, ty, tx + e[0] / m * clamp(14 + 5 * Math.log10(Em + 1) * 6, 14, 60), ty + e[1] / m * clamp(14 + 5 * Math.log10(Em + 1) * 6, 14, 60), '#16a34a', 4);
      let nearest = cs[0]; cs.forEach(c => { if (Math.hypot(tx - c[0], ty - c[1]) < Math.hypot(tx - nearest[0], ty - nearest[1])) nearest = c; });
      q('[data-p]').innerHTML = panel('شدة المجال: E = F ÷ q &nbsp;|&nbsp; E = k q ÷ r²',
        stp('①', 'اختر الشحنات وشاهد خطوط المجال', 2) + stp('②', 'اسحب الشحنة الاختبارية الموجبة', 2) + stp('③', 'لاحظ اتجاه السهم الأخضر (اتجاه المجال) وقوته', 2),
        row('شدة المجال E', ok(Em.toFixed(1) + ' kN/C')) + row('القوة على 1 μC', (m * 9e9 * 1e-6 / 1e-4 * 1e-6).toFixed(4) + ' N') + row('اتجاه المجال', nearest[2] > 0 ? 'بعيداً عن الشحنة الموجبة الأقرب' : 'نحو الشحنة السالبة الأقرب') + row('الخطوط', 'تخرج من الموجبة وتدخل في السالبة، ولا تتقاطع'));
    };
    drag(svg, q('[data-tc]'), { pos: () => [tx, ty], move: (x, y) => { tx = clamp(x, 15, 305); ty = clamp(y, 15, 265); render(); } });
    el.addEventListener('change', () => { cfg = +q('[data-s=c]').value; build(); render(); }); build(); render();
    return el;
  }

  /* ===== 5) تصنيف المواد: موصلات وعوازل وأشباه موصلات ===== */
  const conductors = () => sortGame({ hint: 'اسحب كل مادة إلى نوعها', law: 'موصلات: تنقل الشحنات بسهولة &nbsp;|&nbsp; عوازل: لا تنقلها &nbsp;|&nbsp; أشباه موصلات: بين الاثنين',
    bins: [['موصل', '#dbeafe', '#1d4ed8'], ['عازل', '#fee2e2', '#b91c1c'], ['شبه موصل', '#fef3c7', '#b45309']],
    items: [['النحاس', 0], ['الألمنيوم', 0], ['البلاستيك', 1], ['الزجاج', 1], ['السيليكون', 2], ['المطاط', 1]] });

  EXPS[0] = [
    { t: '🧤 الشحن بالدلك', d: 'ادلك قضيباً بقماش وراقب انتقال الإلكترونات والشحنة وانجذاب قصاصات الورق.', fn: rubbing },
    { t: '⚡ قانون كولوم', d: 'غيّر الشحنتين والمسافة بينهما وراقب التجاذب والتنافر وقيمة القوة.', fn: coulomb },
    { t: '🪙 الكشاف الكهربائي: التماس والتأثير', d: 'اشحن الكشاف بالتماس وبالتأثير وراقب انفراج الورقتين.', fn: electroscope },
    { t: '🧲 المجال الكهربائي وخطوطه', d: 'شاهد خطوط المجال لشحنات مختلفة وحرّك شحنة اختبارية لقياس شدته.', fn: fieldExp },
    { t: '🔌 الموصلات والعوازل', d: 'صنّف مواد من الحياة إلى موصلة وعازلة وشبه موصلة.', fn: conductors }];

  window.renderLabView = function () {
    prevLab();
    if (currentGradeKey !== 'g3m') return;
    const list = EXPS[currentChapterIndex]; if (!list) return;
    const c = document.getElementById('labCardsContainer');
    c.querySelectorAll('.lesson-card, .lab-stage').forEach(x => x.remove());
    list.forEach((e, i) => {
      const card = $('<article class="lesson-card is-free" style="cursor:pointer"><div class="lesson-top"><span class="code-tag">' + (currentChapterIndex + 1) + '-' + (i + 1) + '</span><span class="free-tag">تجربة عملية</span></div><h4>' + e.t + '</h4><p>' + e.d + '</p><p style="color:#38bdf8;font-weight:800;margin-top:.5rem">اضغط لفتح التجربة العملية ⬇️</p></article>');
      card.onclick = () => G2L.openExp(e.t, e.fn()); c.appendChild(card);
    });
  };
})();
