/* الثاني المتوسط: تجارب الفصل الخامس (الحركة الموجية والصوت) - يُحمَّل بعد lab-g2-a.js */
(function () {
  const LAB = window.G2LAB; if (!LAB || !LAB.h) return;
  const { $, clamp, BOX, HINT, BTN, ok, bad, stp, row, panel, sel, hit, SV, arrow, drag, loop } = LAB.h;

  /* ===== 1) أنواع الموجات: مستعرضة وطولية ===== */
  function waveTypes() {
    const N = 24, K = 3;
    const el = $('<div>' + HINT('حرّك المقبض بإصبعك لتولّد موجة، أو شغّل الاهتزاز التلقائي') + '<label>نوع الموجة: ' + sel('t', [['مستعرضة (موجات الحبل والماء)', 0], ['طولية (الصوت والنابض)', 1]]) + '</label><br><button ' + BTN + ' data-au>〰️ اهتزاز تلقائي</button><button ' + BTN + ' data-rs>🔄 أعد</button>' +
      '<div style="' + BOX + '">' + SV(260) + '<rect width="320" height="260" fill="#e2e8f0"/><line x1="20" y1="130" x2="300" y2="130" stroke="#94a3b8" stroke-dasharray="4 4"/><line data-rv x1="162" y1="100" x2="162" y2="160" stroke="#dc2626" stroke-dasharray="3 3"/><g data-pt></g>' +
      '<g data-hd><circle r="11" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>' + hit(28) + '</g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg'), ty = () => +q('[data-s=t]').value;
    let hist = [], auto = false, hd = 0, t = 0;
    const render = () => {
      let c = '';
      for (let i = 0; i < N; i++) { const idx = hist.length - 1 - i * K, d = idx >= 0 ? hist[idx] * (1 - i * .015) : 0, x = 30 + i * 11 + (ty() ? d : 0), y = 130 + (ty() ? 0 : d); c += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4.5" fill="' + (i === 12 ? '#dc2626' : '#2563eb') + '"/>'; }
      q('[data-pt]').innerHTML = c; const cur = hist.length ? hist[hist.length - 1] : 0;
      q('[data-hd]').setAttribute('transform', 'translate(' + (20 + (ty() ? cur : 0)) + ',' + (130 + (ty() ? 0 : cur)) + ')');
      q('[data-p]').innerHTML = panel('الموجة: اضطراب ينتقل في وسط ناقلاً الطاقة دون نقل المادة',
        stp('①', 'حرّك المقبض لتولّد موجة', hist.some(v => Math.abs(v) > 3) ? 2 : 1) + stp('②', 'راقب الجسيم الأحمر: يهتز في مكانه ولا ينتقل', 0) + stp('③', 'بدّل نوع الموجة وقارن اتجاه الاهتزاز', 0),
        row('نوع الموجة', ty() ? 'طولية' : 'مستعرضة') + row('اتجاه الاهتزاز', ty() ? 'موازٍ لاتجاه انتشار الموجة' : 'عمودي على اتجاه انتشار الموجة') + row('مثال', ty() ? 'الصوت، النابض' : 'موجات الماء، الحبل') + row('ماذا ينتقل؟', ok('الطاقة وليس المادة')));
    };
    const step = () => { t += 1 / 60; hist.push(auto ? (ty() ? 12 : 32) * Math.sin(2 * Math.PI * .7 * t) : hd); if (hist.length > N * K + 2) hist.shift(); render(); };
    drag(svg, q('[data-hd]'), { pos: () => [20 + (ty() ? hd : 0), 130 + (ty() ? 0 : hd)], move: (x, y) => { if (!auto) hd = ty() ? clamp(x - 20, -12, 12) : clamp(y - 130, -34, 34); }, end: () => { hd = 0; } });
    q('[data-au]').onclick = function () { auto = !auto; this.textContent = auto ? '⏹️ أوقف الاهتزاز' : '〰️ اهتزاز تلقائي'; };
    q('[data-rs]').onclick = () => { hist = []; auto = false; hd = 0; q('[data-au]').textContent = '〰️ اهتزاز تلقائي'; }; el.addEventListener('change', () => { hist = []; });
    render(); loop(el, step);
    return el;
  }

  /* ===== 2) خصائص الموجة: v = f λ ===== */
  function waveProps() {
    const el = $('<div>' + HINT('اسحب مقبض الطول الموجي (الأزرق) ومقبض السعة (الأحمر)') + '<label>التردد: ' + sel('f', [['1 Hz', 1], ['2 Hz', 2], ['4 Hz', 4]]) + '</label><span style="font-size:.8rem;color:var(--muted)"> (عرض بطيء)</span>' +
      '<div style="' + BOX + '">' + SV(250) + '<rect width="320" height="250" fill="#e2e8f0"/><line x1="20" y1="125" x2="300" y2="125" stroke="#94a3b8" stroke-dasharray="4 4"/><line data-al x1="20" x2="300" stroke="#dc2626" stroke-dasharray="3 3"/><polyline data-w fill="none" stroke="#2563eb" stroke-width="3"/>' +
      '<line data-bl y1="205" y2="205" x1="20" stroke="#1d4ed8" stroke-width="3"/><text data-lt y="228" text-anchor="middle" font-size="12" font-weight="800" fill="#1d4ed8"></text><g data-hl><circle r="11" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2"/>' + hit(28) + '</g><g data-ha><circle r="11" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>' + hit(28) + '</g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let lam = 2, A = .5, t = 0; const f = () => +q('[data-s=f]').value;
    const render = () => {
      let pts = ''; for (let x = 20; x <= 300; x += 4) pts += x + ',' + (125 - A * 40 * Math.sin(2 * Math.PI * ((x - 20) / (lam * 40)) - 2 * Math.PI * f() * .25 * t)).toFixed(1) + ' ';
      q('[data-w]').setAttribute('points', pts); const al = q('[data-al]'); al.setAttribute('y1', 125 - A * 40); al.setAttribute('y2', 125 - A * 40);
      q('[data-bl]').setAttribute('x2', 20 + lam * 40); q('[data-hl]').setAttribute('transform', 'translate(' + (20 + lam * 40) + ',205)'); q('[data-ha]').setAttribute('transform', 'translate(300,' + (125 - A * 40) + ')');
      const lt = q('[data-lt]'); lt.setAttribute('x', 20 + lam * 20); lt.textContent = 'λ = ' + lam + ' m';
      q('[data-p]').innerHTML = panel('v = f × λ &nbsp;|&nbsp; T = 1 ÷ f',
        stp('①', 'اسحب المقبض الأزرق لتغيير الطول الموجي λ', 2) + stp('②', 'اسحب المقبض الأحمر لتغيير السعة A', 2) + stp('③', 'غيّر التردد وقارن سرعة الموجة', 0),
        row('السعة A', A.toFixed(2) + ' m') + row('الطول الموجي λ', lam + ' m') + row('التردد f', f() + ' Hz') + row('الزمن الدوري T = 1 ÷ f', (1 / f()).toFixed(2) + ' s') + row('سرعة الموجة v = f × λ', f() + ' × ' + lam + ' = ' + ok((f() * lam).toFixed(1) + ' m/s')));
    };
    drag(svg, q('[data-hl]'), { pos: () => [20 + lam * 40, 205], move: x => { lam = clamp(Math.round((x - 20) / 40 * 2) / 2, 1, 4); } });
    drag(svg, q('[data-ha]'), { pos: () => [300, 125 - A * 40], move: (x, y) => { A = clamp(Math.round((125 - y) / 40 * 4) / 4, .25, 1); } });
    el.addEventListener('change', render); render(); loop(el, () => { t += 1 / 60; render(); });
    return el;
  }

  /* ===== 3) الصوت: الحدة والشدة (مع صوت حقيقي) ===== */
  function soundExp() {
    const el = $('<div>' + HINT('اسحب مقبض التردد (الأزرق) ومقبض السعة (الأحمر)، وشغّل الصوت لتسمعه') + '<button ' + BTN + ' data-sn>🔊 شغّل الصوت</button><span style="font-size:.8rem;color:var(--muted)"> (ابدأ بمستوى صوت جهازك منخفضاً)</span>' +
      '<div style="' + BOX + '">' + SV(260) + '<rect width="320" height="260" fill="#e2e8f0"/><rect x="20" y="30" width="280" height="120" fill="#f8fafc" stroke="#334155" stroke-width="2"/><line x1="20" y1="90" x2="300" y2="90" stroke="#94a3b8" stroke-dasharray="4 4"/><polyline data-w fill="none" stroke="#2563eb" stroke-width="3"/>' +
      '<rect x="30" y="198" width="' + (260 * 3 / 3.1) + '" height="14" rx="7" fill="#22c55e"/><rect x="' + (30 + 260 * 3 / 3.1) + '" y="198" width="' + (260 * .1 / 3.1) + '" height="14" rx="7" fill="#ef4444"/>' +
      [['20', 30], ['200', 114], ['2000', 198], ['20000', 282]].map(a => '<text x="' + a[1] + '" y="232" text-anchor="middle" font-size="9" fill="#334155">' + a[0] + '</text>').join('') + '<text x="160" y="248" text-anchor="middle" font-size="10" fill="#334155">التردد (Hz) — الأحمر فوق صوتي لا يسمعه الإنسان</text>' +
      '<g data-hf><circle r="11" fill="#3b82f6" stroke="#1e3a8a" stroke-width="2"/>' + hit(28) + '</g><g data-ha><circle r="11" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>' + hit(28) + '</g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let pos = .4, A = .6, ctx = null, osc = null, gn = null;
    const F = () => 20 * Math.pow(10, 3.1 * pos), upd = () => { if (osc) { osc.frequency.value = F(); gn.gain.value = F() > 20000 ? 0 : .02 + A * .12; } };
    const stop = () => { try { if (osc) osc.stop(); } catch (e) { } osc = null; q('[data-sn]').textContent = '🔊 شغّل الصوت'; };
    const start = () => { try { ctx = ctx || new (window.AudioContext || window.webkitAudioContext)(); osc = ctx.createOscillator(); gn = ctx.createGain(); osc.type = 'sine'; osc.connect(gn); gn.connect(ctx.destination); osc.start(); upd(); q('[data-sn]').textContent = '⏹️ أوقف الصوت'; } catch (e) { osc = null; } };
    const render = () => {
      const f = F(), cyc = 1.5 + 7 * pos; let pts = ''; for (let x = 20; x <= 300; x += 2) pts += x + ',' + (90 - A * 55 * Math.sin(2 * Math.PI * cyc * (x - 20) / 280)).toFixed(1) + ' ';
      q('[data-w]').setAttribute('points', pts); q('[data-hf]').setAttribute('transform', 'translate(' + (30 + 260 * pos) + ',205)'); q('[data-ha]').setAttribute('transform', 'translate(292,' + (90 - A * 55) + ')');
      const hi = f < 250 ? 'غليظ (منخفض الحدة)' : f < 1000 ? 'متوسط الحدة' : 'حاد (عالي الحدة)', lo = A < .4 ? 'خافت' : A < .75 ? 'متوسط الشدة' : 'عالي الشدة';
      q('[data-p]').innerHTML = panel('الحدة ترتبط بالتردد، والشدة ترتبط بالسعة',
        stp('①', 'اسحب مقبض التردد لتغيير الحدة', 2) + stp('②', 'اسحب مقبض السعة لتغيير الشدة', 2) + stp('③', 'شغّل الصوت واسمع الفرق', osc ? 2 : 1),
        row('التردد f', f.toFixed(0) + ' Hz') + row('الزمن الدوري T = 1 ÷ f', (1000 / f).toFixed(2) + ' ms') + row('الحدة', hi) + row('السعة / الشدة', A.toFixed(1) + ' ⟵ ' + lo) +
        row('المجال', f > 20000 ? bad('فوق صوتي: لا يسمعه الإنسان') : ok('يسمعه الإنسان (20 إلى 20000 Hz)')));
    };
    drag(svg, q('[data-hf]'), { pos: () => [30 + 260 * pos, 205], move: x => { pos = clamp((x - 30) / 260, 0, 1); upd(); render(); } });
    drag(svg, q('[data-ha]'), { pos: () => [292, 90 - A * 55], move: (x, y) => { A = clamp(Math.round((90 - y) / 55 * 5) / 5, .2, 1); upd(); render(); } });
    q('[data-sn]').onclick = () => { if (osc) stop(); else start(); };
    const iv = setInterval(() => { if (!el.isConnected) { stop(); clearInterval(iv); } }, 500);
    render();
    return el;
  }

  /* ===== 4) الصدى ===== */
  function echoExp() {
    const el = $('<div>' + HINT('اسحب الحاجز لتغيير بعده، ثم اضغط أطلق صوتاً') + '<label>الوسط: ' + sel('m', [['الهواء (340 m/s)', 340], ['الماء (1500 m/s)', 1500]]) + '</label><br><button ' + BTN + ' data-go>📢 أطلق صوتاً</button>' +
      '<div style="' + BOX + '">' + SV(250) + '<rect width="320" height="250" fill="#bae6fd"/><rect y="170" width="320" height="80" fill="#65a30d"/><circle cx="30" cy="140" r="8" fill="#fbbf24" stroke="#92400e" stroke-width="2"/><line x1="30" y1="148" x2="30" y2="170" stroke="#92400e" stroke-width="4"/>' +
      '<g data-wl><rect x="-12" y="70" width="24" height="100" fill="#78716c" stroke="#44403c" stroke-width="2"/><rect x="-26" y="60" width="52" height="120" fill="transparent" pointer-events="all"/></g><circle data-pl cx="30" cy="150" r="7" fill="#2563eb" stroke="#1e3a8a" stroke-width="2"/>' +
      '<text data-ec x="30" y="115" text-anchor="middle" font-size="16" font-weight="800" fill="#dc2626"></text><text x="160" y="240" text-anchor="middle" font-size="10" fill="#14532d">عرض بطيء للصوت (الصوت الحقيقي أسرع بكثير)</text></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let wx = 200, an = null, flash = 0; const V = () => +q('[data-s=m]').value;
    const render = () => {
      const d = wx - 30, t = 2 * d / V(), aud = t >= .1, dmin = V() * .1 / 2;
      q('[data-wl]').setAttribute('transform', 'translate(' + wx + ',0)'); const pl = q('[data-pl]'); pl.style.display = an ? '' : 'none'; if (an) { pl.setAttribute('cx', an.x); pl.setAttribute('fill', an.dir > 0 ? '#2563eb' : '#f97316'); }
      q('[data-ec]').textContent = flash > 0 ? '🔊 صدى!' : '';
      q('[data-p]').innerHTML = panel('بعد السطح العاكس: d = v × t ÷ 2',
        stp('①', 'اسحب الحاجز إلى بعد تختاره', 2) + stp('②', 'أطلق الصوت وراقب ذهابه وعودته', an || flash > 0 ? 2 : 1) + stp('③', 'قارن بعداً قريباً وبعيداً', 0),
        row('البعد d', d.toFixed(0) + ' m') + row('سرعة الصوت v', V() + ' m/s') + row('زمن الذهاب والإياب t = 2d ÷ v', t.toFixed(2) + ' s') + row('أقل بعد لصدى منفصل', dmin.toFixed(0) + ' m') +
        row('النتيجة', aud ? ok('t ≥ 0.1 s ⟵ يُسمع الصدى منفصلاً ✅') : bad('t < 0.1 s ⟵ يختلط بالصوت الأصلي ❌')));
    };
    const step = () => {
      if (an) { const sp = Math.min(V() * .25 / 60, 6); an.x += an.dir * sp; if (an.dir > 0 && an.x >= wx) { an.dir = -1; an.x = wx; } else if (an.dir < 0 && an.x <= 30) { an = null; flash = 45; } }
      if (flash > 0) flash--; render();
    };
    drag(svg, q('[data-wl]'), { pos: () => [wx, 120], move: x => { if (!an) wx = clamp(Math.round(x / 5) * 5, 60, 290); } });
    q('[data-go]').onclick = () => { if (!an) an = { x: 30, dir: 1 }; }; el.addEventListener('change', () => { an = null; });
    render(); loop(el, step);
    return el;
  }

  LAB.EXPS[4] = [
    { t: '〰️ أنواع الموجات: المستعرضة والطولية', d: 'ولّد موجة بيدك وقارن اتجاه الاهتزاز في الموجة المستعرضة والطولية.', fn: waveTypes },
    { t: '📏 خصائص الموجة: السعة والطول والتردد', d: 'غيّر الطول الموجي والسعة والتردد، واحسب سرعة الموجة v = f λ.', fn: waveProps },
    { t: '🔊 الصوت: الحدة والشدة', d: 'غيّر تردد الصوت وسعته بيدك واسمعه، وانظر إلى مجال سمع الإنسان.', fn: soundExp },
    { t: '⛰️ الصدى', d: 'حرّك الحاجز وأطلق صوتاً، وراقب زمن الصدى ومتى يُسمع منفصلاً.', fn: echoExp }];
})();
      
