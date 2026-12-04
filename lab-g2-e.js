/* الثاني المتوسط: تجارب الفصل السادس (الضوء) - يُحمَّل بعد lab-g2-a.js */
(function () {
  const LAB = window.G2LAB; if (!LAB || !LAB.h) return;
  const { $, clamp, BOX, HINT, BTN, ok, bad, stp, row, panel, sel, hit, SV, arrow, drag, loop } = LAB.h;
  const D = Math.PI / 180;

  /* ===== 1) انتشار الضوء: الظل وشبه الظل ===== */
  function shadowExp() {
    const el = $('<div>' + HINT('اسحب الجسم المعتم بين المصدر والستارة') + '<label>المصدر: ' + sel('s', [['نقطي (صغير)', 0], ['ممتد (كبير)', 1]]) + '</label>' +
      '<div style="' + BOX + '">' + SV(260) + '<rect width="320" height="260" fill="#cbd5e1"/><rect x="284" y="20" width="12" height="220" fill="#f8fafc"/><rect data-pn x="284" width="12" fill="#94a3b8"/><rect data-um x="284" width="12" fill="#0f172a"/><g data-ry></g><g data-sr></g>' +
      '<g data-ob><rect x="-4" y="-20" width="8" height="40" fill="#1e293b" stroke="#000"/><rect x="-18" y="-26" width="36" height="52" fill="transparent" pointer-events="all"/></g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg'); let ox = 140;
    const render = () => {
      const ext = +q('[data-s=s]').value === 1, k = 250 / (ox - 40), L = (y0, qy) => y0 + (qy - y0) * k, tT = 130, tB = 170, ys = ext ? [135, 165] : [150];
      q('[data-ob]').setAttribute('transform', 'translate(' + ox + ',150)');
      q('[data-sr]').innerHTML = ext ? '<rect x="34" y="135" width="12" height="30" rx="6" fill="#fde047" stroke="#a16207"/>' : '<circle cx="40" cy="150" r="6" fill="#fde047" stroke="#a16207" stroke-width="2"/>';
      q('[data-ry]').innerHTML = ys.map(y => [tT, tB].map(t => '<line x1="40" y1="' + y + '" x2="290" y2="' + L(y, t).toFixed(1) + '" stroke="#f59e0b" stroke-width="1.5" opacity=".7"/>').join('')).join('');
      let u0, u1, o0, o1;
      if (!ext) { u0 = L(150, tT); u1 = L(150, tB); o0 = u0; o1 = u1; } else { const A1 = L(135, tT), A2 = L(135, tB), B1 = L(165, tT), B2 = L(165, tB); u0 = Math.max(A1, B1); u1 = Math.min(A2, B2); o0 = Math.min(A1, B1); o1 = Math.max(A2, B2); }
      const hasU = u1 > u0, set = (s, a, b) => { const e = q(s), y0 = clamp(a, 20, 240), y1 = clamp(b, 20, 240); e.setAttribute('y', y0); e.setAttribute('height', Math.max(0, y1 - y0)); };
      set('[data-pn]', ext ? o0 : 0, ext ? o1 : 0); set('[data-um]', hasU ? u0 : 0, hasU ? u1 : 0);
      q('[data-p]').innerHTML = panel('الضوء ينتشر في خطوط مستقيمة، فتتكون الظلال خلف الأجسام المعتمة',
        stp('①', 'اختر مصدراً نقطياً أو ممتداً', 2) + stp('②', 'اسحب الجسم وراقب حجم الظل على الستارة', 2) + stp('③', 'لاحظ الظل (الأسود) وشبه الظل (الرمادي)', ext && hasU ? 2 : 0),
        row('المسافة بين المصدر والجسم', ((ox - 40) / 20).toFixed(1) + ' m') + row('ارتفاع الجسم', '2.0 m') + row('ارتفاع الظل الكامل', hasU ? ok(((u1 - u0) / 20).toFixed(1) + ' m') : bad('لا ظل كامل')) +
        row('شبه الظل', ext ? ok('يظهر حول الظل (منطقة رمادية)') : 'لا يظهر مع المصدر النقطي') + row('الاستنتاج', 'كلما اقترب الجسم من المصدر كبر ظله'));
    };
    drag(svg, q('[data-ob]'), { pos: () => [ox, 150], move: x => { ox = clamp(x, 90, 240); render(); } });
    el.addEventListener('change', render); render();
    return el;
  }

  /* ===== 2) الكسوف والخسوف ===== */
  function eclipse() {
    const el = $('<div>' + HINT('اسحب القمر حول الأرض وراقب الكسوف والخسوف') +
      '<div style="' + BOX + '">' + SV(260) + '<rect width="320" height="260" fill="#0f172a"/><circle cx="200" cy="130" r="70" fill="none" stroke="#475569" stroke-dasharray="5 5"/><polygon points="212,122 300,114 300,146 212,138" fill="#000" opacity=".55"/>' +
      '<circle cx="40" cy="130" r="30" fill="#fbbf24" stroke="#f59e0b" stroke-width="3"/><text x="40" y="176" text-anchor="middle" font-size="11" fill="#fde68a">الشمس</text><circle cx="200" cy="130" r="14" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2"/><text x="200" y="165" text-anchor="middle" font-size="11" fill="#93c5fd">الأرض</text>' +
      '<g data-mn><circle r="8" data-mc stroke="#94a3b8" stroke-width="1.5"/>' + hit(26) + '</g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg'); let th = 90;
    const render = () => {
      const mx = 200 + 70 * Math.cos(th * D), my = 130 - 70 * Math.sin(th * D), sol = Math.abs(th - 180) < 9, lun = th < 9 || th > 351;
      q('[data-mn]').setAttribute('transform', 'translate(' + mx.toFixed(1) + ',' + my.toFixed(1) + ')'); q('[data-mc]').setAttribute('fill', lun ? '#7f1d1d' : '#e5e7eb');
      q('[data-p]').innerHTML = panel('الكسوف: القمر بين الشمس والأرض &nbsp;|&nbsp; الخسوف: الأرض بين الشمس والقمر',
        stp('①', 'اسحب القمر نحو الشمس حتى يصير بينها وبين الأرض', sol ? 2 : 1) + stp('②', 'اسحبه إلى الجهة المقابلة خلف الأرض', lun ? 2 : 0) + stp('③', 'لاحظ أن الحالتين تحتاجان اصطفافاً تاماً', 0),
        row('موضع القمر', Math.round(th) + '°') + row('الحالة', sol ? ok('كسوف الشمس ☀️🌑') : lun ? ok('خسوف القمر 🌕🔴 (القمر في ظل الأرض)') : 'لا كسوف ولا خسوف') + row('ملاحظة', 'مدار القمر مائل قليلاً، فلا يحدث كسوف وخسوف في كل شهر'));
    };
    drag(svg, q('[data-mn]'), { pos: () => [200 + 70 * Math.cos(th * D), 130 - 70 * Math.sin(th * D)], move: (x, y) => { th = (Math.round(Math.atan2(130 - y, x - 200) / D / 3) * 3 + 360) % 360; render(); } });
    render();
    return el;
  }

  /* ===== 3) قانون الانعكاس ===== */
  function reflection() {
    const el = $('<div>' + HINT('اسحب المصباح على القوس لتغيير زاوية السقوط') + '<label>السطح: ' + sel('s', [['مرآة (انعكاس منتظم)', 0], ['ورقة خشنة (انعكاس منتشر)', 1]]) + '</label>' +
      '<div style="' + BOX + '">' + SV(260) + '<rect width="320" height="260" fill="#e2e8f0"/><path data-sf fill="none" stroke="#334155" stroke-width="6"/><line x1="160" y1="200" x2="160" y2="60" stroke="#64748b" stroke-dasharray="5 4"/><text x="170" y="70" font-size="10" fill="#475569">العمود</text><g data-ry></g>' +
      '<text data-ti font-size="12" font-weight="800" fill="#b45309" text-anchor="middle"></text><text data-tr font-size="12" font-weight="800" fill="#15803d" text-anchor="middle"></text>' +
      '<g data-sc><circle r="11" fill="#fde047" stroke="#a16207" stroke-width="2"/>' + hit(28) + '</g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg'); let th = 40; const rough = () => +q('[data-s=s]').value === 1;
    const render = () => {
      const sx = 160 - 130 * Math.sin(th * D), sy = 200 - 130 * Math.cos(th * D), rx = 160 + 130 * Math.sin(th * D), ry = 200 - 130 * Math.cos(th * D);
      q('[data-sf]').setAttribute('d', rough() ? 'M40 200l8 -5 8 6 8 -6 8 5 8 -5 8 6 8 -6 8 5 8 -5 8 6 8 -6 8 5 8 -5 8 6 8 -6 8 5 8 -5 8 6 8 -6 8 5 8 -5 8 6 8 -6 8 5 8 -5 8 6 8 -6 8 5' : 'M40 200H280');
      let rays = arrow(sx, sy, 160, 200, '#f59e0b', 4);
      if (rough()) rays += [12, 28, 44, 58, 72].map(a => '<line x1="160" y1="200" x2="' + (160 + 100 * Math.sin(a * D)) + '" y2="' + (200 - 100 * Math.cos(a * D)) + '" stroke="#16a34a" stroke-width="2.5" opacity=".75"/>').join(''); else rays += arrow(160, 200, rx, ry, '#16a34a', 4);
      q('[data-ry]').innerHTML = rays; q('[data-sc]').setAttribute('transform', 'translate(' + sx.toFixed(1) + ',' + sy.toFixed(1) + ')');
      const ti = q('[data-ti]'), tr = q('[data-tr]'); ti.setAttribute('x', 160 - 50 * Math.sin(th / 2 * D)); ti.setAttribute('y', 200 - 50 * Math.cos(th / 2 * D)); ti.textContent = Math.round(th) + '°';
      tr.setAttribute('x', 160 + 50 * Math.sin(th / 2 * D)); tr.setAttribute('y', 200 - 50 * Math.cos(th / 2 * D)); tr.textContent = rough() ? '' : Math.round(th) + '°';
      q('[data-p]').innerHTML = panel('قانون الانعكاس: زاوية السقوط = زاوية الانعكاس',
        stp('①', 'اسحب المصباح لتغيير زاوية السقوط', 2) + stp('②', 'قارن زاوية السقوط بزاوية الانعكاس', rough() ? 0 : 2) + stp('③', 'بدّل السطح إلى خشن وشاهد تفرق الأشعة', rough() ? 2 : 0),
        row('زاوية السقوط θi', Math.round(th) + '°') + row('زاوية الانعكاس θr', rough() ? 'تتفرق في اتجاهات كثيرة' : ok(Math.round(th) + '° (تساوي θi)')) + row('نوع الانعكاس', rough() ? 'منتشر (سطح خشن)' : 'منتظم (سطح أملس)') + row('ملاحظة', 'الزاويتان تُقاسان من العمود المقام على السطح'));
    };
    drag(svg, q('[data-sc]'), { pos: () => [160 - 130 * Math.sin(th * D), 200 - 130 * Math.cos(th * D)], move: (x, y) => { th = clamp(Math.round(Math.atan2(160 - x, 200 - y) / D), 10, 80); render(); } });
    el.addEventListener('change', render); render();
    return el;
  }

  /* ===== 4) الصورة في المرآة المستوية ===== */
  function planeMirror() {
    const el = $('<div>' + HINT('اسحب الشمعة نحو المرآة أو بعيداً عنها') +
      '<div style="' + BOX + '">' + SV(260) + '<rect width="320" height="260" fill="#e2e8f0"/><rect y="222" width="320" height="38" fill="#a16207"/><rect x="186" y="40" width="8" height="182" fill="#bfdbfe" stroke="#1d4ed8" stroke-width="2"/><line x1="194" y1="40" x2="194" y2="222" stroke="#64748b" stroke-width="3" stroke-dasharray="3 3"/>' +
      '<text x="190" y="32" text-anchor="middle" font-size="11" font-weight="800" fill="#1d4ed8">مرآة مستوية</text><g data-im opacity=".45"><rect x="-6" y="-22" width="12" height="44" fill="#fde68a" stroke="#a16207" stroke-dasharray="3 2"/><path d="M0 -22c-6-8 -2-14 0-20 2 6 6 12 0 20z" fill="#f59e0b"/></g>' +
      '<g data-ry></g><circle cx="40" cy="150" r="9" fill="#fff" stroke="#334155" stroke-width="2"/><circle cx="42" cy="150" r="4" fill="#334155"/><text x="40" y="176" text-anchor="middle" font-size="10" fill="#334155">العين</text>' +
      '<g data-ob><rect x="-6" y="-22" width="12" height="44" fill="#fde68a" stroke="#a16207" stroke-width="2"/><path d="M0 -22c-6-8 -2-14 0-20 2 6 6 12 0 20z" fill="#f59e0b"/><rect x="-22" y="-50" width="44" height="76" fill="transparent" pointer-events="all"/></g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg'); let xo = 120;
    const render = () => {
      const xi = 380 - xo, ty = 128, my = 150 + (ty - 150) * 150 / (xi - 40), u = (190 - xo) / 20;
      q('[data-ob]').setAttribute('transform', 'translate(' + xo + ',178)'); q('[data-im]').setAttribute('transform', 'translate(' + xi + ',178)');
      q('[data-ry]').innerHTML = '<line x1="' + xo + '" y1="' + ty + '" x2="190" y2="' + my.toFixed(1) + '" stroke="#f59e0b" stroke-width="2"/><line x1="190" y1="' + my.toFixed(1) + '" x2="49" y2="150" stroke="#f59e0b" stroke-width="2"/><line x1="190" y1="' + my.toFixed(1) + '" x2="' + xi + '" y2="' + ty + '" stroke="#f59e0b" stroke-width="2" stroke-dasharray="5 4"/>';
      q('[data-p]').innerHTML = panel('الصورة في المرآة المستوية: بعد الصورة = بعد الجسم',
        stp('①', 'اسحب الشمعة بعيداً عن المرآة وقرّبها', 2) + stp('②', 'تتبع الشعاع المنعكس إلى العين والخط المتقطع إلى الصورة', 2) + stp('③', 'قارن بعد الجسم ببعد الصورة', 2),
        row('بعد الجسم عن المرآة', u.toFixed(1) + ' m') + row('بعد الصورة خلف المرآة', ok(u.toFixed(1) + ' m')) + row('المسافة بين الجسم وصورته', (2 * u).toFixed(1) + ' m') +
        row('خصائص الصورة', 'خيالية، معتدلة، مساوية للجسم، معكوسة جانبياً'));
    };
    drag(svg, q('[data-ob]'), { pos: () => [xo, 178], move: x => { xo = clamp(Math.round(x / 10) * 10, 70, 170); render(); } });
    render();
    return el;
  }

  /* ===== 5) انكسار الضوء ===== */
  function refraction() {
    const el = $('<div>' + HINT('اسحب مصدر الضوء على القوس لتغيير زاوية السقوط') + '<label>الوسط: ' + sel('n', [['الماء n = 1.33', 1.33], ['الزجاج n = 1.5', 1.5], ['الألماس n = 2.42', 2.42]]) + '</label> <label>الاتجاه: ' + sel('d', [['من الهواء إلى الوسط', 0], ['من الوسط إلى الهواء', 1]]) + '</label>' +
      '<div style="' + BOX + '">' + SV(280) + '<rect width="320" height="140" fill="#f1f5f9"/><rect data-md y="140" width="320" height="140" fill="#7dd3fc" opacity=".75"/><line x1="160" y1="20" x2="160" y2="260" stroke="#64748b" stroke-dasharray="5 4"/><text x="170" y="32" font-size="10" fill="#475569">العمود</text>' +
      '<text x="12" y="20" font-size="11" fill="#475569">هواء</text><text x="12" y="272" font-size="11" fill="#0369a1">الوسط</text><g data-ry></g><text data-ti font-size="12" font-weight="800" fill="#b45309"></text><text data-tr font-size="12" font-weight="800" fill="#b91c1c"></text>' +
      '<g data-sc><circle r="11" fill="#fde047" stroke="#a16207" stroke-width="2"/>' + hit(28) + '</g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg'); let th = 40;
    const n = () => +q('[data-s=n]').value, dir = () => +q('[data-s=d]').value, crit = () => Math.asin(1 / n()) / D - 1;
    const S = () => { const t = dir() ? Math.min(th, crit()) : th; return t; };
    const render = () => {
      const t = S(), sn = Math.sin(t * D), sr = dir() ? n() * sn : sn / n(), r = Math.asin(clamp(sr, 0, 1)) / D, up = dir() ? -1 : 1;
      const sx = 160 - 100 * sn, sy = 140 - up * 100 * Math.cos(t * D), rx = 160 + 100 * Math.sin(r * D), ryy = 140 + up * 100 * Math.cos(r * D);
      q('[data-ry]').innerHTML = arrow(sx, sy, 160, 140, '#f59e0b', 4) + arrow(160, 140, rx, ryy, '#dc2626', 4) + '<line x1="160" y1="140" x2="' + (160 + 100 * sn) + '" y2="' + (140 + up * 100 * Math.cos(t * D)) + '" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 4"/>';
      q('[data-sc]').setAttribute('transform', 'translate(' + sx.toFixed(1) + ',' + sy.toFixed(1) + ')');
      const ti = q('[data-ti]'), tr = q('[data-tr]'); ti.setAttribute('x', 160 - 62 * Math.sin(t / 2 * D) - 14); ti.setAttribute('y', 140 - up * 62 * Math.cos(t / 2 * D)); ti.textContent = Math.round(t) + '°';
      tr.setAttribute('x', 160 + 40 * Math.sin(r / 2 * D) + 4); tr.setAttribute('y', 140 + up * 46 * Math.cos(r / 2 * D)); tr.textContent = Math.round(r) + '°';
      q('[data-md]').setAttribute('fill', 'hsl(' + (200 - (n() - 1.3) * 25) + ',80%,70%)');
      q('[data-p]').innerHTML = panel('معامل الانكسار: n = c ÷ v',
        stp('①', 'اختر الوسط واتجاه الضوء', 2) + stp('②', 'غيّر زاوية السقوط بسحب المصدر', 2) + stp('③', 'لاحظ اتجاه الانكسار بالنسبة للعمود', 2),
        row('معامل الانكسار n', n()) + row('سرعة الضوء في الوسط v = c ÷ n', (3 / n()).toFixed(2) + ' × 10⁸ m/s') + row('زاوية السقوط', Math.round(t) + '°') + row('زاوية الانكسار', ok(Math.round(r) + '°')) +
        row('الاتجاه', dir() ? ok('من الأكبر إلى الأقل كثافة ضوئية ⟵ يبتعد عن العمود') : ok('من الأقل إلى الأكبر كثافة ضوئية ⟵ ينكسر نحو العمود')) + row('الخط المتقطع', 'مسار الضوء لو لم ينكسر'));
    };
    drag(svg, q('[data-sc]'), { pos: () => { const t = S(), up = dir() ? -1 : 1; return [160 - 100 * Math.sin(t * D), 140 - up * 100 * Math.cos(t * D)]; }, move: (x, y) => { const up = dir() ? -1 : 1; th = clamp(Math.round(Math.atan2(160 - x, up * (y - 140) * -1) / D), 5, 75); render(); } });
    el.addEventListener('change', render); render();
    return el;
  }

  LAB.EXPS[5] = [
    { t: '🌑 الظل وشبه الظل', d: 'حرّك جسماً معتماً بين مصدر ضوء وستارة، وقارن المصدر النقطي بالممتد.', fn: shadowExp },
    { t: '🌘 الكسوف والخسوف', d: 'اسحب القمر حول الأرض وشاهد متى يحدث كسوف الشمس وخسوف القمر.', fn: eclipse },
    { t: '🔦 قانون الانعكاس', d: 'غيّر زاوية سقوط الضوء على مرآة، وقارن بالسطح الخشن.', fn: reflection },
    { t: '🪞 الصورة في المرآة المستوية', d: 'حرّك شمعة أمام المرآة وراقب بعد الصورة وخصائصها.', fn: planeMirror },
    { t: '🌈 انكسار الضوء', d: 'مرّر الضوء بين الهواء والماء والزجاج والألماس وراقب الانكسار ومعامله.', fn: refraction }];
})();
