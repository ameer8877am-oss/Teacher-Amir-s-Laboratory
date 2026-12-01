/* الثاني المتوسط: تجارب الفصل الثاني (قوانين الحركة) - يُحمَّل بعد lab-g2-a.js */
(function () {
  const LAB = window.G2LAB; if (!LAB || !LAB.h) return;
  const { $, clamp, BOX, HINT, BTN, ok, bad, stp, row, panel, sel, hit, SV, arrow, drag, loop } = LAB.h;

  /* ===== 1) القصور الذاتي (قانون نيوتن الأول) ===== */
  function inertia() {
    const el = $('<div>' + HINT('اسحب البطاقة أفقياً بحركة سريعة خاطفة، ثم جرّب بحركة بطيئة') + '<button ' + BTN + ' data-rs>🔄 أعد التجربة</button>' +
      '<div style="' + BOX + '">' + SV(280) + '<rect width="320" height="280" fill="#e2e8f0"/><rect y="238" width="320" height="42" fill="#a16207"/>' +
      '<path d="M130 160V238H190V160" fill="#bae6fd" fill-opacity=".4" stroke="#475569" stroke-width="3"/>' +
      '<g data-cd><rect x="-50" y="-3" width="100" height="6" rx="2" fill="#fbbf24" stroke="#92400e"/><rect x="-60" y="-16" width="120" height="34" fill="transparent" pointer-events="all"/></g>' +
      '<circle data-co r="9" fill="#f59e0b" stroke="#92400e" stroke-width="2"/></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let cx, coinX, coinY, st, vmax, cvx, cvy, lastX, lastT;
    const reset = () => { cx = 160; coinX = 160; coinY = 146; st = 'ready'; vmax = 0; cvx = 0; cvy = 0; };
    const render = () => {
      const cd = q('[data-cd]'); cd.setAttribute('transform', 'translate(' + cx + ',158)'); cd.style.opacity = st === 'flick' ? clamp(1 - Math.abs(cx - 160) / 220, .15, 1) : 1;
      q('[data-co]').setAttribute('cx', coinX); q('[data-co]').setAttribute('cy', coinY);
      const landed = coinY >= 228, inGlass = coinX > 135 && coinX < 185;
      q('[data-p]').innerHTML = panel('قانون نيوتن الأول: الجسم الساكن يبقى ساكناً ما لم تؤثر فيه قوة محصلة (القصور الذاتي)',
        stp('①', 'اسحب البطاقة بحركة سريعة خاطفة', st === 'flick' ? 2 : 1) + stp('②', 'لاحظ بقاء القطعة في مكانها ثم سقوطها', landed && st === 'flick' ? 2 : 0) + stp('③', 'جرّب بحركة بطيئة وقارن النتيجة', st === 'carried' ? 2 : 0),
        row('أعلى سرعة لسحبك', vmax.toFixed(0) + ' px/s') +
        row('النتيجة', st === 'flick' ? (landed ? (inGlass ? ok('سقطت القطعة في الكأس ✅ (القصور الذاتي)') : 'سقطت القطعة على الطاولة') : 'البطاقة تنطلق والقطعة تبقى ساكنة...') : st === 'carried' ? bad('سحبت ببطء فجرّت البطاقة القطعة معها بالاحتكاك ❌') : 'اسحب البطاقة') +
        row('التفسير', 'القطعة تقاوم تغير حالتها الحركية فتبقى ساكنة عند الانطلاق السريع'));
    };
    const step = () => {
      if (st === 'flick') { cx += cvx / 60; if (coinY < 229) { cvy += 20; coinY = Math.min(229, coinY + cvy / 60); } }
      if (st === 'carried' && coinY < 229) { cvy += 20; coinY = Math.min(229, coinY + cvy / 60); }
      render();
    };
    drag(svg, q('[data-cd]'), {
      pos: () => [cx, 158], start: () => { lastX = cx; lastT = performance.now(); },
      move: x => {
        if (st !== 'ready') return;
        const nx = clamp(x, 50, 270), now = performance.now(), v = (nx - lastX) / Math.max(1, now - lastT) * 1000; lastX = nx; lastT = now; vmax = Math.max(vmax, Math.abs(v));
        if (Math.abs(v) > 700) { st = 'flick'; cvx = clamp(v, -900, 900); cvy = 0; cx = nx; return; }
        cx = nx; coinX = nx; if (Math.abs(cx - 160) > 45) { st = 'carried'; cvy = 0; }
      }
    });
    q('[data-rs]').onclick = reset; reset(); render(); loop(el, step);
    return el;
  }

  /* ===== 2) القانون الثاني F = m a ===== */
  function fma() {
    const el = $('<div>' + HINT('اسحب مقبض القوة ثم اضغط ابدأ') + '<label>كتلة العربة: ' + sel('m', [['1 kg', 1], ['2 kg', 2], ['4 kg', 4], ['5 kg', 5]]) + '</label><br><button ' + BTN + ' data-go>▶ ابدأ</button><button ' + BTN + ' data-rs>🔄 أعد التجربة</button>' +
      '<div style="' + BOX + '">' + SV(250) + '<rect width="320" height="250" fill="#bae6fd"/><rect y="170" width="320" height="30" fill="#64748b"/><g data-tr></g>' +
      '<g transform="translate(95,0)"><rect x="-40" y="136" width="80" height="26" rx="5" fill="#2563eb" stroke="#1e3a8a" stroke-width="2"/><circle cx="-22" cy="166" r="8" fill="#111827"/><circle cx="22" cy="166" r="8" fill="#111827"/><g data-ld></g></g>' +
      '<g data-fa></g><g data-hd><circle r="12" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>' + hit(28) + '</g><text data-rd x="10" y="24" font-size="13" font-weight="800" fill="#0f172a"></text></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let F = 20, v = 0, x = 0, t = 0, run = false;
    const M = () => +q('[data-s=m]').value, hx = () => 135 + F * 1.8;
    const render = () => {
      const m = M(), a = F / m;
      let tr = ''; const off = (x * 3) % 60; for (let i = 0; i < 7; i++) tr += '<rect x="' + (i * 60 - off) + '" y="184" width="28" height="5" fill="#e2e8f0"/>'; q('[data-tr]').innerHTML = tr;
      q('[data-ld]').innerHTML = Array.from({ length: m }, (_, i) => '<rect x="' + (-28 + (i % 2) * 28) + '" y="' + (122 - Math.floor(i / 2) * 15) + '" width="26" height="14" rx="2" fill="#f59e0b" stroke="#92400e"/>').join('');
      q('[data-fa]').innerHTML = arrow(135, 149, hx(), 149, '#ef4444', 5); q('[data-hd]').setAttribute('transform', 'translate(' + hx() + ',149)');
      q('[data-rd]').textContent = 'F = ' + F + ' N   |   v = ' + v.toFixed(1) + ' m/s';
      q('[data-p]').innerHTML = panel('القانون الثاني لنيوتن: F = m × a (بإهمال الاحتكاك)',
        stp('①', 'اختر الكتلة وحدد القوة بسحب المقبض', 2) + stp('②', 'اضغط ابدأ وراقب تسارع العربة', run || t > 0 ? 2 : 1) + stp('③', 'غيّر الكتلة أو القوة وقارن التعجيل', t > 0 ? 1 : 0),
        row('القوة F', F + ' N') + row('الكتلة m', m + ' kg') + row('التعجيل a = F ÷ m', F + ' ÷ ' + m + ' = ' + ok(a.toFixed(1) + ' m/s²')) + row('الزمن t', t.toFixed(1) + ' s') + row('السرعة v = a t', v.toFixed(1) + ' m/s') + row('المسافة d = ½ a t²', x.toFixed(1) + ' m'));
    };
    const step = () => { if (run && t < 8) { const a = F / M(); v += a / 60; x += v / 60; t += 1 / 60; } else if (t >= 8) run = false; render(); };
    const reset = () => { v = 0; x = 0; t = 0; run = false; };
    drag(svg, q('[data-hd]'), { pos: () => [hx(), 149], move: px => { if (!run) F = clamp(Math.round((px - 135) / 1.8 / 5) * 5, 0, 50); } });
    q('[data-go]').onclick = () => { if (t >= 8) reset(); if (F > 0) run = true; }; q('[data-rs]').onclick = reset; el.addEventListener('change', reset); render(); loop(el, step);
    return el;
  }

  /* ===== 3) القانون الثالث: الفعل ورد الفعل ===== */
  function third() {
    const el = $('<div>' + HINT('اسحب مقبض قوة النابض ثم اضغط أطلق') + '<label>كتلة العربة B: ' + sel('m', [['2 kg', 2], ['4 kg', 4]]) + '</label><br><button ' + BTN + ' data-go>🚀 أطلق النابض</button><button ' + BTN + ' data-rs>🔄 أعد التجربة</button>' +
      '<div style="' + BOX + '">' + SV(250) + '<rect width="320" height="250" fill="#e2e8f0"/><rect y="170" width="320" height="30" fill="#64748b"/>' +
      '<g data-A><rect x="-30" y="128" width="60" height="30" rx="5" fill="#2563eb" stroke="#1e3a8a" stroke-width="2"/><circle cx="-16" cy="164" r="7" fill="#111827"/><circle cx="16" cy="164" r="7" fill="#111827"/><text y="148" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">A  2 kg</text></g>' +
      '<g data-B><rect x="-30" y="128" width="60" height="30" rx="5" fill="#16a34a" stroke="#14532d" stroke-width="2"/><circle cx="-16" cy="164" r="7" fill="#111827"/><circle cx="16" cy="164" r="7" fill="#111827"/><text data-bt y="148" text-anchor="middle" font-size="12" font-weight="800" fill="#fff"></text></g>' +
      '<polyline data-spr points="154,143 157,136 160,150 163,136 166,143" fill="none" stroke="#475569" stroke-width="3"/><g data-ar></g><line x1="60" y1="222" x2="260" y2="222" stroke="#334155" stroke-width="4"/><g data-hd><circle r="12" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>' + hit(28) + '</g>' +
      '<text x="160" y="212" text-anchor="middle" font-size="11" fill="#334155">قوة النابض F (N)</text><text x="60" y="244" font-size="10" fill="#334155">10</text><text x="160" y="244" text-anchor="middle" font-size="10" fill="#334155">20</text><text x="260" y="244" text-anchor="end" font-size="10" fill="#334155">30</text></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let F = 20, t = 0, run = false; const TAU = .8;
    const mB = () => +q('[data-s=m]').value, hx = () => 60 + (F - 10) / 20 * 200, dd = (a, tt) => tt <= TAU ? .5 * a * tt * tt : .5 * a * TAU * TAU + a * TAU * (tt - TAU);
    const render = () => {
      const aA = F / 2, aB = F / mB(), dA = dd(aA, t) * 3, dB = dd(aB, t) * 3;
      q('[data-A]').setAttribute('transform', 'translate(' + (124 - dA) + ',0)'); q('[data-B]').setAttribute('transform', 'translate(' + (196 + dB) + ',0)'); q('[data-bt]').textContent = 'B  ' + mB() + ' kg';
      q('[data-hd]').setAttribute('transform', 'translate(' + hx() + ',222)'); q('[data-spr]').style.display = t > 0 ? 'none' : '';
      const push = run && t < TAU, L = F * 2.2;
      q('[data-ar]').innerHTML = push ? arrow(94 - dA, 120, 94 - dA - L, 120, '#ef4444', 5) + arrow(226 + dB, 120, 226 + dB + L, 120, '#ef4444', 5) : '';
      q('[data-p]').innerHTML = panel('القانون الثالث لنيوتن: لكل فعل رد فعل مساوٍ له في المقدار ومعاكس له في الاتجاه',
        stp('①', 'اختر قوة النابض وكتلة العربة B', 2) + stp('②', 'أطلق النابض وشاهد العربتين تتباعدان', t > 0 ? 2 : 1) + stp('③', 'قارن التعجيلين رغم تساوي القوتين', t > TAU ? 2 : 0),
        row('قوة النابض على A (نحو اليسار)', F + ' N') + row('قوة النابض على B (نحو اليمين)', F + ' N') + row('تعجيل A = F ÷ 2', ok(aA.toFixed(1) + ' m/s²')) + row('تعجيل B = F ÷ ' + mB(), ok(aB.toFixed(1) + ' m/s²')) +
        row('الاستنتاج', 'القوتان متساويتان ومتعاكستان، والأخف يكتسب تعجيلاً أكبر'));
    };
    const step = () => { if (run && t < 3) t += 1 / 60; render(); };
    const reset = () => { t = 0; run = false; };
    drag(svg, q('[data-hd]'), { pos: () => [hx(), 222], move: px => { if (!run) F = clamp(Math.round((px - 60) / 200 * 2) * 10 + 10, 10, 30); } });
    q('[data-go]').onclick = () => { if (t >= 3) reset(); run = true; }; q('[data-rs]').onclick = reset; el.addEventListener('change', reset); render(); loop(el, step);
    return el;
  }

  /* ===== 4) السقوط الحر ===== */
  function freeFall() {
    const el = $('<div>' + HINT('اسحب المقبض لاختيار الارتفاع ثم اضغط أفلت') + '<label>الوسط: ' + sel('m', [['هواء', 0], ['فراغ (بلا هواء)', 1]]) + '</label><br><button ' + BTN + ' data-go>🖐️ أفلت</button><button ' + BTN + ' data-rs>🔄 أعد التجربة</button>' +
      '<div style="' + BOX + '">' + SV(340) + '<rect data-bg width="320" height="340" fill="#e2e8f0"/><rect y="320" width="320" height="20" fill="#65a30d"/>' +
      '<line x1="60" x2="260" data-bar stroke="#475569" stroke-width="5"/><circle data-bl r="12" fill="#6b7280" stroke="#111827" stroke-width="2"/><ellipse data-fe rx="6" ry="14" fill="#fef3c7" stroke="#a16207" stroke-width="1.5"/>' +
      '<g data-hd><rect x="-14" y="-8" width="28" height="16" rx="5" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>' + hit(28) + '</g>' +
      '<text x="110" y="334" text-anchor="middle" font-size="10" fill="#14532d">كرة حديد</text><text x="210" y="334" text-anchor="middle" font-size="10" fill="#14532d">ريشة</text></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let hy = 120, t = 0, run = false, vf = 0, yf = 0, tFeather = null, tBall = null;
    const g = 10, vac = () => +q('[data-s=m]').value === 1, H = () => (320 - (hy + 26)) / 20;
    const render = () => {
      const h = H(), by = hy + 14 + (run || t > 0 ? Math.min(h * 20 - 0, 20 * .5 * g * t * t) : 0);
      q('[data-bar]').setAttribute('y1', hy); q('[data-bar]').setAttribute('y2', hy); q('[data-hd]').setAttribute('transform', 'translate(160,' + hy + ')');
      const ball = q('[data-bl]'); ball.setAttribute('cx', 110); ball.setAttribute('cy', by);
      const fe = q('[data-fe]'), fy = hy + 14 + yf; fe.setAttribute('cx', 210); fe.setAttribute('cy', Math.min(fy, 306));
      q('[data-bg]').setAttribute('fill', vac() ? '#0f172a' : '#e2e8f0');
      const tCalc = Math.sqrt(2 * h / g), v = Math.min(g * t, g * tCalc);
      q('[data-p]').innerHTML = panel('السقوط الحر: v = g × t ، h = ½ × g × t² (g = 10 m/s²)',
        stp('①', 'اسحب المقبض لاختيار الارتفاع h', 2) + stp('②', 'اضغط أفلت وراقب الكرة والريشة', t > 0 ? 2 : 1) + stp('③', 'بدّل الوسط إلى فراغ وقارن', vac() && tFeather !== null ? 2 : 0),
        row('الارتفاع h', h.toFixed(1) + ' m') + row('الزمن t', Math.min(t, tCalc).toFixed(2) + ' s') + row('السرعة v = g t', v.toFixed(1) + ' m/s') + row('زمن الوصول المحسوب √(2h ÷ g)', ok(tCalc.toFixed(2) + ' s')) +
        row('الريشة', t === 0 ? '—' : vac() ? (t >= tCalc ? ok('وصلت مع الكرة في الفراغ ✅') : 'تسقط مع الكرة') : (t >= tCalc ? bad('ما زالت تهبط ببطء: مقاومة الهواء ❌') : 'تتأثر بمقاومة الهواء')));
    };
    const step = () => {
      if (run) {
        t += 1 / 60; const h = H(), tc = Math.sqrt(2 * h / g);
        if (vac()) yf = Math.min(h * 20, 20 * .5 * g * t * t); else { vf = Math.min(vf + g / 60, 1.2); yf = Math.min(h * 20, yf + 20 * vf / 60); }
        if (t >= tc && vac()) { run = false; tFeather = t; } else if (t > tc + 6) run = false;
      }
      render();
    };
    const reset = () => { t = 0; run = false; vf = 0; yf = 0; tFeather = null; };
    drag(svg, q('[data-hd]'), { pos: () => [160, hy], move: (x, y) => { if (!run && t === 0) hy = clamp(y, 60, 270); } });
    q('[data-go]').onclick = () => { if (t > 0) reset(); run = true; }; q('[data-rs]').onclick = reset; el.addEventListener('change', reset); render(); loop(el, step);
    return el;
  }

  LAB.EXPS[1] = [
    { t: '🃏 القصور الذاتي', d: 'اسحب البطاقة بسرعة وبطء، وراقب سقوط القطعة في الكأس أو انجرارها معها.', fn: inertia },
    { t: '🛒 القانون الثاني: F = m a', d: 'حدد قوة الدفع وكتلة العربة وشاهد التعجيل والسرعة والمسافة.', fn: fma },
    { t: '↔️ القانون الثالث: الفعل ورد الفعل', d: 'أطلق نابضاً بين عربتين وقارن القوتين المتساويتين والتعجيلين المختلفين.', fn: third },
    { t: '🍎 السقوط الحر', d: 'أفلت كرة وريشة من ارتفاع تختاره، وقارن بين الهواء والفراغ.', fn: freeFall }];
})();
