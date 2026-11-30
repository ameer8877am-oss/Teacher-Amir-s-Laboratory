/* تجارب إضافية للأول المتوسط: بويل، تمثيل القوة، قوى التماس والمجال، الضغط الجوي */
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
  function drag(svg, g, o) {
    svg.style.touchAction = 'none'; svg.style.pointerEvents = 'none'; g.style.cursor = 'grab';
    const pt = e => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
    let on = false, dx = 0, dy = 0;
    g.addEventListener('pointerdown', e => { e.preventDefault(); on = true; const p = pt(e), c = o.pos(); dx = c[0] - p.x; dy = c[1] - p.y; g.setPointerCapture(e.pointerId); if (o.start) o.start(); });
    g.addEventListener('pointermove', e => { if (!on) return; const p = pt(e); o.move(p.x + dx, p.y + dy); });
    const up = () => { if (!on) return; on = false; if (o.end) o.end(); };
    g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up);
  }
  const arrow = (x1, y1, x2, y2, c) => {
    const L = Math.hypot(x2 - x1, y2 - y1); if (L < 6) return '';
    const a = Math.atan2(y2 - y1, x2 - x1), bx = x2 - 14 * Math.cos(a), by = y2 - 14 * Math.sin(a), nx = -Math.sin(a) * 8, ny = Math.cos(a) * 8;
    return '<line x1="' + x1 + '" y1="' + y1 + '" x2="' + bx + '" y2="' + by + '" stroke="' + c + '" stroke-width="5"/><polygon points="' + x2 + ',' + y2 + ' ' + (bx + nx) + ',' + (by + ny) + ' ' + (bx - nx) + ',' + (by - ny) + '" fill="' + c + '"/>';
  };

  /* ===== ف1) قانون بويل: المحقنة ===== */
  function boyle() {
    const U = [[.1, .2], [.3, .7], [.5, .3], [.7, .8], [.9, .4], [.2, .5], [.4, .1], [.6, .6], [.8, .15], [.15, .85], [.35, .45], [.55, .9], [.75, .55], [.95, .75], [.25, .25], [.45, .65], [.65, .35], [.85, .9]];
    const el = $('<div>' + HINT('اسحب مقبض المحقنة لضغط الهواء داخلها') +
      '<button ' + BTN + ' data-rec>📝 سجّل القراءة</button><button ' + BTN + ' data-rs>🔄 أعد التجربة</button>' +
      '<div style="' + BOX + '">' + SV(230) + '<rect width="320" height="230" fill="#e2e8f0"/><rect data-ba x="60" y="95" height="50" fill="#e0f2fe" stroke="#334155" stroke-width="3"/>' +
      '<rect x="48" y="95" width="12" height="50" fill="#64748b"/><rect x="38" y="115" width="10" height="10" fill="#64748b"/><g data-pt></g>' +
      '<rect data-ph y="92" width="10" height="56" fill="#475569"/><line data-rd y1="120" y2="120" stroke="#475569" stroke-width="6"/><g data-hd><circle r="16" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>' + hit(30) + '</g>' +
      '<circle cx="250" cy="45" r="36" fill="#f8fafc" stroke="#334155" stroke-width="4"/><text x="250" y="78" text-anchor="middle" font-size="10" fill="#334155">kPa</text><text x="222" y="62" font-size="9" fill="#334155">0</text><text x="266" y="62" font-size="9" fill="#334155">300</text>' +
      '<line data-nd x1="250" y1="45" stroke="#dc2626" stroke-width="3"/><circle cx="250" cy="45" r="4" fill="#334155"/></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let V = 60; const rec = [];
    const render = () => {
      const P = 6000 / V, xp = 60 + 3 * V;
      q('[data-ba]').setAttribute('width', 3 * V); q('[data-ph]').setAttribute('x', xp); const rd = q('[data-rd]'); rd.setAttribute('x1', xp + 10); rd.setAttribute('x2', xp + 50);
      q('[data-hd]').setAttribute('transform', 'translate(' + (xp + 50) + ',120)');
      q('[data-pt]').innerHTML = U.map(u => '<circle cx="' + (66 + u[0] * (3 * V - 14)) + '" cy="' + (100 + u[1] * 40) + '" r="3.5" fill="#2563eb"/>').join('');
      const a = (-90 + 180 * clamp(P, 0, 300) / 300) * Math.PI / 180, n = q('[data-nd]'); n.setAttribute('x2', 250 + 30 * Math.sin(a)); n.setAttribute('y2', 45 - 30 * Math.cos(a));
      q('[data-p]').innerHTML = panel('قانون بويل: P₁ × V₁ = P₂ × V₂ (بثبوت درجة الحرارة)',
        stp('①', 'اقرأ الحالة الأولى: V₁ = 60 cm³ و P₁ = 100 kPa', 2) + stp('②', 'اضغط المحقنة بيدك وسجّل أكثر من قراءة', rec.length ? 2 : 1) + stp('③', 'لاحظ أن حاصل الضرب P × V ثابت', rec.length > 1 ? 2 : 0),
        row('الحجم V', V + ' cm³') + row('الضغط P = 6000 ÷ V', ok(P.toFixed(0) + ' kPa')) + row('P × V', V + ' × ' + P.toFixed(0) + ' = ' + ok((V * P).toFixed(0))) +
        row('المسجّل', rec.length ? rec.map(r => r[0] + 'cm³→' + r[1] + 'kPa').join(' | ') : '—') + row('العلاقة', 'كلما قلّ الحجم زاد الضغط (عكسية)'));
    };
    drag(svg, q('[data-hd]'), { pos: () => [110 + 3 * V, 120], move: x => { V = Math.round(clamp((x - 110) / 3, 20, 60)); render(); } });
    q('[data-rec]').onclick = () => { const r = [V, Math.round(6000 / V)]; if (!rec.some(x => x[0] === r[0])) rec.push(r); if (rec.length > 4) rec.shift(); render(); };
    q('[data-rs]').onclick = () => { V = 60; rec.length = 0; render(); };
    render();
    return el;
  }

  /* ===== ف2-أ) تمثيل القوة بسهم ===== */
  function arrows() {
    const T = [['30 N نحو اليمين', 0, 30, 0, 60, 160], ['50 N نحو الأعلى', 1, 50, -90, 160, 225], ['20 N نحو اليسار', 2, 20, 180, 260, 160]];
    const el = $('<div>' + HINT('اسحب رأس السهم الأحمر ليمثل القوة المطلوبة') +
      '<label>المطلوب: ' + sel('t', T.map(t => [t[0], t[1]])) + '</label>' +
      '<div style="' + BOX + '">' + SV(260) + '<rect width="320" height="260" fill="#f1f5f9"/>' +
      Array.from({ length: 15 }, (_, i) => '<line x1="' + (20 * i + 20) + '" y1="20" x2="' + (20 * i + 20) + '" y2="240" stroke="#cbd5e1"/>').join('') + Array.from({ length: 12 }, (_, i) => '<line x1="20" y1="' + (20 * i + 20) + '" x2="300" y2="' + (20 * i + 20) + '" stroke="#cbd5e1"/>').join('') +
      '<text x="160" y="14" text-anchor="middle" font-size="11" font-weight="800" fill="#334155">مقياس الرسم: 1 cm = 10 N (كل مربع = 1 cm)</text>' +
      '<g data-ar></g><circle data-o r="7" fill="#fbbf24" stroke="#92400e" stroke-width="2"/><g data-hd><circle r="11" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>' + hit(28) + '</g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let hx = 0, hy = 0;
    const task = () => T[+q('[data-s=t]').value];
    const render = () => {
      const t = task(), ox = t[4], oy = t[5], len = Math.hypot(hx - ox, hy - oy), ang = Math.atan2(hy - oy, hx - ox) * 180 / Math.PI;
      const err = Math.abs(((ang - t[3] + 540) % 360) - 180);
      const dirOK = len > 10 && err < 12, magOK = Math.abs(len - t[2] * 2) <= 5;
      q('[data-o]').setAttribute('cx', ox); q('[data-o]').setAttribute('cy', oy); q('[data-hd]').setAttribute('transform', 'translate(' + hx + ',' + hy + ')');
      q('[data-ar]').innerHTML = arrow(ox, oy, hx, hy, dirOK && magOK ? '#16a34a' : '#ef4444');
      q('[data-p]').innerHTML = panel('تمثيل القوة بسهم: نقطة التأثير + الاتجاه + المقدار',
        stp('①', 'ابدأ السهم من نقطة التأثير (النقطة الصفراء)', 2) + stp('②', 'وجّه السهم في اتجاه القوة', dirOK ? 2 : 1) + stp('③', 'اجعل طوله يمثل المقدار بمقياس الرسم', dirOK && magOK ? 2 : 0),
        row('القوة المطلوبة', t[0]) + row('طول السهم المطلوب', (t[2] / 10) + ' cm') + row('طول سهمك', (len / 20).toFixed(1) + ' cm = ' + (len / 2).toFixed(0) + ' N') +
        row('الاتجاه', dirOK ? ok('صحيح ✅') : bad('غير صحيح ❌')) + row('المقدار', magOK ? ok('صحيح ✅') : bad('غير صحيح ❌')) + row('النتيجة', dirOK && magOK ? ok('تمثيل صحيح للقوة 🎉') : 'عدّل السهم'));
    };
    const reset = () => { const t = task(); hx = t[4] + (t[3] === 0 ? 20 : t[3] === 180 ? -20 : 0); hy = t[5] + (t[3] === -90 ? -20 : 0); render(); };
    drag(svg, q('[data-hd]'), { pos: () => [hx, hy], move: (x, y) => { hx = clamp(x, 22, 298); hy = clamp(y, 22, 238); render(); } });
    el.addEventListener('change', reset); reset();
    return el;
  }

  /* ===== ف2-ب) تصنيف قوى التماس والمجال ===== */
  function sortExp() {
    const I = [['الاحتكاك', 0], ['الجاذبية', 1], ['الشد في الحبل', 0], ['القوة المغناطيسية', 1], ['الدفع باليد', 0], ['القوة الكهربائية', 1]];
    const home = i => [60 + (i % 3) * 100, 45 + Math.floor(i / 3) * 55];
    const el = $('<div>' + HINT('اسحب كل قوة إلى الصندوق الصحيح') +
      '<button ' + BTN + ' data-rs>🔄 أعد التجربة</button><div style="' + BOX + '">' + SV(300) + '<rect width="320" height="300" fill="#e2e8f0"/>' +
      '<rect x="15" y="150" width="140" height="135" rx="10" fill="#dbeafe" stroke="#2563eb" stroke-width="3"/><text x="85" y="170" text-anchor="middle" font-size="13" font-weight="800" fill="#1d4ed8">قوى التماس</text>' +
      '<rect x="165" y="150" width="140" height="135" rx="10" fill="#ede9fe" stroke="#7c3aed" stroke-width="3"/><text x="235" y="170" text-anchor="middle" font-size="13" font-weight="800" fill="#6d28d9">قوى المجال</text>' +
      I.map((it, i) => '<g data-c="' + i + '"><rect x="-46" y="-17" width="92" height="34" rx="8" fill="#fff" stroke="#475569" stroke-width="2"/><text y="5" text-anchor="middle" font-size="11" font-weight="800" fill="#0f172a">' + it[0] + '</text>' + '<rect x="-48" y="-19" width="96" height="38" fill="transparent" pointer-events="all"/></g>').join('') +
      '</svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    const pos = I.map((_, i) => home(i).slice()), done = I.map(() => -1), cnt = [0, 0];
    const render = (msg) => {
      I.forEach((it, i) => {
        const g = q('[data-c="' + i + '"]'); g.setAttribute('transform', 'translate(' + pos[i][0] + ',' + pos[i][1] + ')');
        const r = g.querySelector('rect'); r.setAttribute('fill', done[i] >= 0 ? '#bbf7d0' : '#fff'); r.setAttribute('stroke', done[i] >= 0 ? '#16a34a' : '#475569');
      });
      const n = done.filter(x => x >= 0).length;
      q('[data-p]').innerHTML = panel('قوى التماس: تنشأ عند التلامس &nbsp;|&nbsp; قوى المجال: تؤثر عن بُعد',
        stp('①', 'اقرأ اسم القوة', 2) + stp('②', 'اسحبها إلى الصندوق الذي تراه صحيحاً', n ? 2 : 1) + stp('③', 'صنّف القوى الست كلها', n === 6 ? 2 : 0),
        row('الصحيح', n + ' من 6') + row('ملاحظة', msg || (n === 6 ? ok('أحسنت: صنّفت كل القوى بدقة 🎉') : 'ضع كل قوة في مكانها')));
    };
    I.forEach((it, i) => drag(svg, q('[data-c="' + i + '"]'), {
      pos: () => pos[i].slice(),
      move: (x, y) => { if (done[i] < 0) { pos[i] = [clamp(x, 48, 272), clamp(y, 20, 282)]; render(); } },
      end: () => {
        if (done[i] >= 0) return;
        const x = pos[i][0], y = pos[i][1], b = y > 150 ? (x < 160 ? 0 : 1) : -1;
        if (b === it[1]) { done[i] = b; pos[i] = [b === 0 ? 85 : 235, 195 + cnt[b] * 38]; cnt[b]++; render('✅ ' + it[0] + ' صحيحة'); }
        else { if (b >= 0) render('❌ ' + it[0] + ' ليست هنا'); pos[i] = home(i).slice(); setTimeout(() => render(b >= 0 ? '❌ حاول مرة أخرى' : ''), 500); }
      }
    }));
    q('[data-rs]').onclick = () => { I.forEach((_, i) => { pos[i] = home(i).slice(); done[i] = -1; }); cnt[0] = cnt[1] = 0; render(); };
    render();
    return el;
  }

  /* ===== ف3) الضغط الجوي: بارومتر الزئبق ===== */
  function baro() {
    const el = $('<div>' + HINT('اسحب المتسلق إلى أعلى الجبل وراقب عمود الزئبق') +
      '<div style="' + BOX + '">' + SV(300) + '<rect width="320" height="300" fill="#bae6fd"/><rect y="270" width="320" height="30" fill="#65a30d"/>' +
      '<polygon points="30,270 150,70 250,270" fill="#92400e"/><polygon points="150,70 128,112 172,112" fill="#f8fafc"/>' +
      '<rect x="250" y="262" width="56" height="14" fill="#9ca3af" stroke="#4b5563" stroke-width="2"/><rect x="270" y="80" width="12" height="190" fill="#f8fafc" stroke="#334155" stroke-width="2"/>' +
      '<rect data-hg x="272" width="8" fill="#6b7280"/><g data-tk></g>' +
      '<g data-cl><circle cy="-12" r="7" fill="#fbbf24" stroke="#92400e" stroke-width="2"/><rect x="-7" y="-4" width="14" height="18" rx="4" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>' + hit(28) + '</g>' +
      '<text data-al x="150" y="40" text-anchor="middle" font-size="13" font-weight="800" fill="#0f172a"></text></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let tk = ''; for (let c = 0; c <= 90; c += 10) tk += '<line x1="282" x2="290" y1="' + (270 - 2 * c) + '" y2="' + (270 - 2 * c) + '" stroke="#334155"/><text x="293" y="' + (274 - 2 * c) + '" font-size="9" fill="#334155">' + c + '</text>';
    q('[data-tk]').innerHTML = tk;
    let h = 0;
    const render = () => {
      const u = h / 5000, P = 101.3 * Math.exp(-h / 8400), H = P / 101.325 * 76;
      q('[data-cl]').setAttribute('transform', 'translate(' + (30 + 120 * u) + ',' + (270 - 200 * u - 14) + ')');
      const g = q('[data-hg]'); g.setAttribute('y', 270 - 2 * H); g.setAttribute('height', 2 * H);
      q('[data-al]').textContent = 'الارتفاع: ' + h + ' m';
      q('[data-p]').innerHTML = panel('الضغط الجوي يقل بالارتفاع (عند سطح البحر ≈ 101 kPa = 76 cmHg)',
        stp('①', 'ابدأ عند سطح البحر وسجّل ارتفاع الزئبق (76 cm)', 2) + stp('②', 'اسحب المتسلق إلى أعلى الجبل', h > 0 ? 2 : 1) + stp('③', 'لاحظ نزول عمود الزئبق: الضغط قلّ', h >= 3000 ? 2 : 0),
        row('الارتفاع عن سطح البحر', h + ' m') + row('ارتفاع عمود الزئبق', H.toFixed(1) + ' cm') + row('الضغط الجوي ≈', ok(P.toFixed(1) + ' kPa')) + row('السبب', 'عمود الهواء فوقنا يقصر فيقل وزنه'));
    };
    drag(svg, q('[data-cl]'), { pos: () => [30 + 120 * h / 5000, 270 - 200 * h / 5000 - 14], move: (x, y) => { h = Math.round(clamp((270 - (y + 14)) / 200, 0, 1) * 50) * 100; render(); } });
    render();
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
  const BASE = { 0: 2, 1: 2, 2: 3 };
  const EXTRA = {
    0: [{ t: '🧴 قانون بويل: المحقنة', d: 'اضغط هواء المحقنة بيدك وشاهد الضغط يزداد كلما قلّ الحجم، وسجّل القراءات.', fn: boyle }],
    1: [{ t: '🏹 تمثيل القوة بسهم', d: 'ارسم سهماً يمثل القوة بالاتجاه والمقدار الصحيحين حسب مقياس الرسم.', fn: arrows },
        { t: '🧲 قوى التماس والمجال', d: 'صنّف ست قوى بسحبها إلى صندوق التماس أو صندوق المجال.', fn: sortExp }],
    2: [{ t: '⛰️ الضغط الجوي: بارومتر الزئبق', d: 'اصعد بالمتسلق إلى أعلى الجبل وراقب هبوط عمود الزئبق مع نقصان الضغط.', fn: baro }]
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
