/* تجارب عملية للأول المتوسط: الفصل الرابع (الحرارة) والفصل الخامس (أثر الحرارة) */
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
  const panel = (law, steps, rows) => '<div style="background:var(--bg-card-2);border:1px solid var(--border);border-radius:14px;margin-top:.6rem;overflow:hidden"><div style="background:rgba(59,130,246,.18);padding:.55rem .8rem;font-weight:800;text-align:center;line-height:1.9">📐 ' + law + '</div><div style="padding:.5rem .8rem;font-size:.88rem;line-height:1.9">' + steps + '</div>' + rows + '</div>';
  const sel = (k, o) => '<select data-s="' + k + '" style="padding:.4rem;border-radius:8px;margin:.3rem 0">' + o.map(x => '<option value="' + x[1] + '">' + x[0] + '</option>').join('') + '</select>';
  const hit = r => '<circle r="' + r + '" fill="transparent" pointer-events="all"/>';
  function drag(svg, g, o) {
    svg.style.touchAction = 'none'; svg.style.pointerEvents = 'none'; g.style.cursor = 'grab';
    const pt = e => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
    let on = false, dx = 0, dy = 0;
    g.addEventListener('pointerdown', e => { e.preventDefault(); on = true; const p = pt(e), c = o.pos(); dx = c[0] - p.x; dy = c[1] - p.y; g.setPointerCapture(e.pointerId); if (o.start) o.start(); });
    g.addEventListener('pointermove', e => { if (!on) return; const p = pt(e); o.move(p.x + dx, p.y + dy); });
    const up = () => { if (!on) return; on = false; if (o.end) o.end(); };
    g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up);
  }

  /* ===== 4-أ) الاتزان الحراري ===== */
  function eqExp() {
    const el = $('<div>' + HINT('أمسك القطعة الساخنة وضعها في الماء') +
      '<label>كمية الماء: ' + sel('w', [['200 g', 200], ['400 g', 400], ['800 g', 800]]) + '</label><br><button ' + BTN + ' data-rs>🔄 أعد التجربة</button>' +
      '<div style="' + BOX + '"><svg viewBox="0 0 320 280" width="100%"><rect width="320" height="280" fill="#e2e8f0"/><rect y="252" width="320" height="28" fill="#a16207"/>' +
      '<rect data-w x="171" y="150" width="108" height="100"/><path d="M170 110V250H280V110" fill="none" stroke="#475569" stroke-width="4"/>' +
      '<g data-b><rect x="-24" y="-18" width="48" height="36" rx="4" data-br stroke="#111827" stroke-width="2"/><text y="5" text-anchor="middle" font-size="11" font-weight="800" fill="#fff">حديد</text>' + hit(34) + '</g>' +
      '<text data-tb text-anchor="middle" font-size="13" font-weight="800" fill="#7f1d1d"></text><text data-tw x="225" y="100" text-anchor="middle" font-size="13" font-weight="800" fill="#1e3a8a"></text></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let Tb = 80, Tw = 20, inW = false, bx = 50, by = 232, dg = false, raf = 0, Teq = 0;
    const W = () => +q('[data-s=w]').value;
    const render = () => {
      q('[data-b]').setAttribute('transform', 'translate(' + bx + ',' + by + ')');
      q('[data-br]').setAttribute('fill', 'hsl(' + (210 - (clamp(Tb, 20, 80) - 20) / 60 * 210) + ',80%,50%)');
      q('[data-w]').setAttribute('fill', 'hsl(' + (200 - (clamp(Tw, 20, 80) - 20) / 60 * 190) + ',80%,70%)');
      const tb = q('[data-tb]'); tb.setAttribute('x', bx); tb.setAttribute('y', by - 28); tb.textContent = Tb.toFixed(1) + ' °C';
      q('[data-tw]').textContent = Tw.toFixed(1) + ' °C';
      const eq = inW && Math.abs(Tb - Tw) < .3;
      q('[data-p]').innerHTML = panel('الاتزان الحراري: تنتقل الحرارة من الأسخن إلى الأبرد حتى تتساوى درجتا الحرارة',
        stp('①', 'القطعة ساخنة (80 °C) والماء بارد (20 °C)', 2) + stp('②', 'ضع القطعة في الماء بيدك', inW ? 2 : 1) + stp('③', 'راقب تقارب الدرجتين حتى تتساويا', eq ? 2 : 0),
        row('حرارة القطعة', Tb.toFixed(1) + ' °C') + row('حرارة الماء', Tw.toFixed(1) + ' °C') + row('الفرق', Math.abs(Tb - Tw).toFixed(1) + ' °C') +
        row('الحالة', eq ? ok('اتزان حراري عند ' + Tw.toFixed(1) + ' °C ✅') : inW ? 'الحرارة تنتقل من القطعة إلى الماء...' : 'لم تتلامس بعد'));
    };
    const tick = () => {
      cancelAnimationFrame(raf); if (!el.isConnected || dg || !inW) return;
      Tb += (Teq - Tb) * .025; Tw += (Teq - Tw) * .025; render();
      if (Math.abs(Tb - Tw) > .05) raf = requestAnimationFrame(tick); else { Tb = Tw = Teq; render(); }
    };
    drag(svg, q('[data-b]'), {
      pos: () => [bx, by],
      start: () => { dg = true; cancelAnimationFrame(raf); inW = false; },
      move: (x, y) => { bx = clamp(x, 26, 294); by = clamp(y, 30, 232); render(); },
      end: () => {
        dg = false; by = 232;
        if (bx > 185 && bx < 265) { inW = true; bx = 225; Teq = (225 * Tb + W() * 4.2 * Tw) / (225 + W() * 4.2); } else if (bx > 150) bx = 150;
        render(); tick();
      }
    });
    const reset = () => { cancelAnimationFrame(raf); Tb = 80; Tw = 20; inW = false; bx = 50; by = 232; dg = false; render(); };
    el.addEventListener('change', reset); q('[data-rs]').onclick = reset; reset();
    return el;
  }

  /* ===== 4-ب) المحرار والمقاييس ===== */
  function thermExp() {
    const el = $('<div>' + HINT('أمسك المحرار وأنزله في الكأس') +
      '<label>الماء في الكأس: ' + sel('t', [['ماء مثلج', 0], ['ماء بارد', 15], ['ماء فاتر', 40], ['ماء ساخن', 70], ['ماء يغلي', 100]]) + '</label>' +
      '<div style="' + BOX + '"><svg viewBox="0 0 320 300" width="100%"><rect width="320" height="300" fill="#e2e8f0"/><rect y="272" width="320" height="28" fill="#a16207"/>' +
      '<rect data-w x="171" y="190" width="118" height="80" opacity=".7"/><path d="M170 150V270H290V150" fill="none" stroke="#475569" stroke-width="4"/>' +
      '<g data-th><rect x="-5" y="-150" width="10" height="140" rx="5" fill="#f8fafc" stroke="#334155" stroke-width="2"/><rect data-lq x="-2.5" width="5" fill="#dc2626"/><circle r="11" fill="#dc2626" stroke="#334155" stroke-width="2"/><g data-tk></g><rect x="-26" y="-155" width="52" height="175" fill="transparent" pointer-events="all"/></g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    const ly = t => -12 - (t + 10) * 1.15;
    let tk = ''; for (let t = 0; t <= 100; t += 20) tk += '<line x1="-12" x2="-5" y1="' + ly(t) + '" y2="' + ly(t) + '" stroke="#334155"/><text x="-15" y="' + (ly(t) + 4) + '" text-anchor="end" font-size="10" fill="#334155">' + t + '</text>';
    q('[data-tk]').innerHTML = tk;
    let cur = 20, tx = 60, ty = 261, raf = 0, dg = false;
    const Tw = () => +q('[data-s=t]').value, inW = () => ty > 195 && tx >= 185 && tx <= 275;
    const render = () => {
      q('[data-th]').setAttribute('transform', 'translate(' + tx + ',' + ty + ')');
      const lq = q('[data-lq]'), y = ly(cur); lq.setAttribute('y', y); lq.setAttribute('height', -8 - y);
      q('[data-w]').setAttribute('fill', 'hsl(' + (200 - Tw() / 100 * 190) + ',80%,70%)');
      const tg = inW() ? Tw() : 20, settled = inW() && Math.abs(cur - tg) < .1;
      q('[data-p]').innerHTML = panel('T = t + 273 &nbsp;|&nbsp; F = 1.8 t + 32',
        stp('①', 'اختر درجة حرارة الماء', 2) + stp('②', 'أنزل المحرار في الماء بيدك', inW() ? 2 : 1) + stp('③', 'انتظر استقرار القراءة ثم اقرأها بالمقاييس الثلاثة', settled ? 2 : 0),
        row('سلسيوس t', cur.toFixed(1) + ' °C') + row('كلفن T = t + 273', settled ? cur.toFixed(1) + ' + 273 = ' + ok((cur + 273).toFixed(1) + ' K') : (cur + 273).toFixed(1) + ' K') +
        row('فهرنهايت F = 1.8 t + 32', settled ? '1.8 × ' + cur.toFixed(1) + ' + 32 = ' + ok((1.8 * cur + 32).toFixed(1) + ' °F') : (1.8 * cur + 32).toFixed(1) + ' °F'));
    };
    const tick = () => {
      cancelAnimationFrame(raf); if (!el.isConnected) return;
      const tg = inW() ? Tw() : 20; cur += (tg - cur) * .05; render();
      if (dg || Math.abs(cur - tg) > .05) raf = requestAnimationFrame(tick); else { cur = tg; render(); }
    };
    drag(svg, q('[data-th]'), {
      pos: () => [tx, ty], start: () => { dg = true; tick(); },
      move: (x, y) => { ty = clamp(y, 160, 261); tx = clamp(x, 25, 295); if (ty > 150 && tx > 150 && tx < 300) tx = clamp(tx, 185, 275); },
      end: () => { dg = false; tick(); }
    });
    const reset = () => { cur = 20; tx = 60; ty = 261; tick(); };
    el.addEventListener('change', reset); reset();
    return el;
  }

  /* ===== 4-ج) انتقال الحرارة بالتوصيل ===== */
  function condExp() {
    const off = [50, 90, 130, 170, 210];
    const el = $('<div>' + HINT('أمسك اللهب وضعه تحت طرف القضيب الأيسر') +
      '<label>مادة القضيب: ' + sel('m', [['نحاس', 1], ['ألمنيوم', .7], ['حديد', .35], ['خشب (عازل)', .05]]) + '</label><br><button ' + BTN + ' data-rs>🔄 أعد التجربة</button>' +
      '<div style="' + BOX + '"><svg viewBox="0 0 320 260" width="100%"><rect width="320" height="260" fill="#e2e8f0"/><rect y="232" width="320" height="28" fill="#a16207"/>' +
      '<rect x="46" y="120" width="228" height="16" rx="3" fill="#94a3b8" stroke="#475569" stroke-width="2"/><rect data-hot x="50" y="122" height="12" fill="#f97316" opacity=".85"/>' +
      '<line x1="50" y1="136" x2="50" y2="232" stroke="#64748b" stroke-width="4"/><line x1="270" y1="136" x2="270" y2="232" stroke="#64748b" stroke-width="4"/>' +
      off.map((o, i) => '<g data-pn="' + i + '"><line y1="-8" y2="0" stroke="#475569" stroke-width="2"/><circle r="6" fill="#fde047" stroke="#a16207" stroke-width="2"/></g>').join('') +
      '<g data-fl><path d="M0 -26C10 -14 12 -4 0 8-12 -4-10 -14 0 -26Z" fill="#f97316"/><path d="M0 -14C5 -8 6 -2 0 4-6 -2-5 -8 0 -14Z" fill="#fde047"/>' + hit(34) + '</g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let ht = 0, fx = 255, fy = 215, dg = false, raf = 0; const py = off.map(() => 146), pv = off.map(() => 0);
    const sp = () => +q('[data-s=m]').value, heating = () => fx < 105 && fy > 142 && fy < 205;
    const front = () => Math.min(220, ht * 40 * sp());
    const render = () => {
      q('[data-hot]').setAttribute('width', front());
      off.forEach((o, i) => q('[data-pn="' + i + '"]').setAttribute('transform', 'translate(' + (50 + o) + ',' + (py[i]) + ')'));
      q('[data-fl]').setAttribute('transform', 'translate(' + fx + ',' + fy + ')');
      const n = off.filter((o, i) => front() >= o).length, mat = q('[data-s=m]').selectedOptions[0].text;
      q('[data-p]').innerHTML = panel('التوصيل: تنتقل الحرارة خلال المادة الصلبة من جزء إلى الجزء المجاور',
        stp('①', 'اختر مادة القضيب', 2) + stp('②', 'ضع اللهب تحت الطرف الأيسر بيدك', heating() || ht > 0 ? 2 : 1) + stp('③', 'راقب سقوط المسامير الشمعية بالترتيب', n === 5 ? 2 : 0),
        row('المادة', mat) + row('المسافة التي وصلتها الحرارة', (front() / 10).toFixed(1) + ' cm') + row('المسامير الساقطة', n + ' من 5') +
        row('الاستنتاج', sp() > .5 ? ok('موصل جيد: تنتقل الحرارة بسرعة') : sp() > .2 ? 'موصل متوسط' : 'عازل: تنتقل الحرارة ببطء شديد'));
    };
    const tick = () => {
      cancelAnimationFrame(raf); if (!el.isConnected) return;
      let act = false;
      if (heating()) { ht += 1 / 60; act = true; }
      off.forEach((o, i) => { if (front() >= o && py[i] < 225) { pv[i] += .8; py[i] = Math.min(225, py[i] + pv[i]); act = true; } });
      render(); if (act || dg) raf = requestAnimationFrame(tick);
    };
    drag(svg, q('[data-fl]'), {
      pos: () => [fx, fy], start: () => { dg = true; tick(); },
      move: (x, y) => { fx = clamp(x, 20, 300); fy = clamp(y, 40, 225); },
      end: () => { dg = false; tick(); }
    });
    const reset = () => { cancelAnimationFrame(raf); ht = 0; fx = 255; fy = 215; dg = false; off.forEach((o, i) => { py[i] = 146; pv[i] = 0; }); render(); };
    el.addEventListener('change', reset); q('[data-rs]').onclick = reset; reset();
    return el;
  }

  /* ===== 5-أ) التمدد الحراري: الكرة والحلقة ===== */
  function ballExp() {
    const el = $('<div>' + HINT('مرّر الكرة بيدك عبر الحلقة، ثم سخّنها بالشعلة وحاول من جديد') +
      '<button ' + BTN + ' data-rs>🔄 أعد التجربة</button>' +
      '<div style="' + BOX + '"><svg viewBox="0 0 320 300" width="100%"><rect width="320" height="300" fill="#e2e8f0"/><rect y="282" width="320" height="18" fill="#a16207"/>' +
      '<rect x="96" y="205" width="42" height="14" fill="#64748b" stroke="#334155" stroke-width="2"/><rect x="182" y="205" width="42" height="14" fill="#64748b" stroke="#334155" stroke-width="2"/>' +
      '<line x1="117" y1="219" x2="117" y2="282" stroke="#64748b" stroke-width="4"/><line x1="203" y1="219" x2="203" y2="282" stroke="#64748b" stroke-width="4"/>' +
      '<line x1="160" y1="8" x2="160" data-ch stroke="#475569" stroke-width="2"/><g data-bl><circle data-bc stroke="#111827" stroke-width="2"/>' + hit(34) + '</g>' +
      '<g data-fl><path d="M0 -26C10 -14 12 -4 0 8-12 -4-10 -14 0 -26Z" fill="#f97316"/><path d="M0 -14C5 -8 6 -2 0 4-6 -2-5 -8 0 -14Z" fill="#fde047"/>' + hit(34) + '</g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let T = 20, by = 110, side = 0, fx = 265, fy = 262, dg = 0, raf = 0;
    const r = () => 20 + (T - 20) / 200 * 5.5, cold = () => 2 * r() <= 44;
    const lim = y => { const R = r(); let v = clamp(y, 40, 282 - R); if (!cold()) v = side === 0 ? Math.min(v, 205 - R) : Math.max(v, 219 + R); return v; };
    const heating = () => Math.hypot(fx - 160, fy - by) < 55 && fy > by;
    const render = () => {
      const R = r(); by = lim(by); if (cold()) side = by < 212 ? 0 : 1;
      const c = q('[data-bc]'); c.setAttribute('r', R); c.setAttribute('fill', 'hsl(' + (215 - (T - 20) / 200 * 215) + ',65%,50%)');
      q('[data-bl]').setAttribute('transform', 'translate(160,' + by + ')'); q('[data-ch]').setAttribute('y2', by - R);
      q('[data-fl]').setAttribute('transform', 'translate(' + fx + ',' + fy + ')');
      const d = 2 * R / 10;
      q('[data-p]').innerHTML = panel('التمدد الحراري: تتمدد المواد الصلبة بالتسخين',
        stp('①', 'مرّر الكرة الباردة عبر الحلقة', side === 1 ? 2 : 1) + stp('②', 'سخّن الكرة بوضع الشعلة تحتها', T > 60 ? 2 : 0) + stp('③', 'حاول إنزالها: هل تمر؟', !cold() ? 1 : 0),
        row('درجة حرارة الكرة', T.toFixed(0) + ' °C') + row('قطر الكرة', d.toFixed(2) + ' cm') + row('قطر فتحة الحلقة', '4.40 cm') +
        row('النتيجة', cold() ? ok('القطر أصغر ⟵ تمر ✅') : '<span style="color:#f87171">القطر أكبر ⟵ لا تمر ❌</span>'));
    };
    const tick = () => {
      cancelAnimationFrame(raf); if (!el.isConnected) return;
      if (heating()) T = Math.min(220, T + 1.2); else T = Math.max(20, T - .12);
      render(); if (dg || T > 20) raf = requestAnimationFrame(tick);
    };
    drag(svg, q('[data-bl]'), { pos: () => [160, by], start: () => { dg++; tick(); }, move: (x, y) => { by = lim(y); }, end: () => { dg--; tick(); } });
    drag(svg, q('[data-fl]'), { pos: () => [fx, fy], start: () => { dg++; tick(); }, move: (x, y) => { fx = clamp(x, 20, 300); fy = clamp(y, 40, 270); }, end: () => { dg--; tick(); } });
    const reset = () => { cancelAnimationFrame(raf); T = 20; by = 110; side = 0; fx = 265; fy = 262; dg = 0; render(); };
    q('[data-rs]').onclick = reset; reset();
    return el;
  }

  /* ===== 5-ب) شذوذ الماء ===== */
  function anomalyExp() {
    const D = [999.84, 999.90, 999.94, 999.97, 999.97, 999.96, 999.94, 999.90, 999.85, 999.78, 999.70];
    const X = t => 40 + t * 26, Y = d => 200 - (d - 999.65) / .35 * 160;
    const dens = t => { const i = Math.min(9, Math.floor(t)), f = t - i; return D[i] + (D[i + 1] - D[i]) * f; };
    const el = $('<div>' + HINT('اسحب النقطة الحمراء على المنحنى لتغيير درجة حرارة الماء') +
      '<div style="' + BOX + '"><svg viewBox="0 0 320 250" width="100%"><rect width="320" height="250" fill="#e2e8f0"/>' +
      '<line x1="40" y1="200" x2="300" y2="200" stroke="#334155" stroke-width="2"/><line x1="40" y1="30" x2="40" y2="200" stroke="#334155" stroke-width="2"/>' +
      '<line x1="' + X(4) + '" y1="30" x2="' + X(4) + '" y2="200" stroke="#16a34a" stroke-dasharray="5 4"/><text x="' + X(4) + '" y="24" text-anchor="middle" font-size="11" font-weight="800" fill="#15803d">4 °C</text>' +
      [0, 2, 4, 6, 8, 10].map(t => '<text x="' + X(t) + '" y="218" text-anchor="middle" font-size="11" fill="#334155">' + t + '</text>').join('') +
      '<text x="170" y="240" text-anchor="middle" font-size="11" fill="#334155">درجة الحرارة (°C)</text><text x="14" y="120" font-size="11" fill="#334155" transform="rotate(-90 14 120)" text-anchor="middle">الكثافة ρ (مكبَّر)</text>' +
      '<polyline fill="none" stroke="#2563eb" stroke-width="3" points="' + D.map((d, t) => X(t) + ',' + Y(d)).join(' ') + '"/>' +
      '<line data-vl y1="200" stroke="#ef4444" stroke-dasharray="3 3"/><g data-h><circle r="9" fill="#ef4444" stroke="#7f1d1d" stroke-width="2"/>' + hit(26) + '</g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let T = 8;
    const render = () => {
      const d = dens(T); q('[data-h]').setAttribute('transform', 'translate(' + X(T) + ',' + Y(d) + ')');
      const v = q('[data-vl]'); v.setAttribute('x1', X(T)); v.setAttribute('x2', X(T)); v.setAttribute('y2', Y(d));
      q('[data-p]').innerHTML = panel('شذوذ الماء: أكبر كثافة للماء عند 4 °C',
        stp('①', 'ابدأ من 0 °C وسخّن الماء (اسحب النقطة يميناً)', T > 0 ? 2 : 1) + stp('②', 'لاحظ ازدياد الكثافة حتى 4 °C (الماء ينكمش)', T >= 4 ? 2 : 0) + stp('③', 'بعد 4 °C تقل الكثافة (الماء يتمدد)', T > 4.5 ? 2 : 0),
        row('درجة الحرارة', T.toFixed(1) + ' °C') + row('الكثافة التقريبية', d.toFixed(2) + ' kg/m³') +
        row('ماذا يحدث؟', Math.abs(T - 4) < .3 ? ok('أعلى كثافة عند 4 °C') : T < 4 ? 'الماء ينكمش وكثافته تزداد ⬆️' : 'الماء يتمدد وكثافته تقل ⬇️') + row('نتيجة مهمة', 'الجليد يطفو (كثافته 0.92 g/cm³)'));
    };
    drag(svg, q('[data-h]'), { pos: () => [X(T), Y(dens(T))], move: x => { T = clamp(Math.round((x - 40) / 26 * 2) / 2, 0, 10); render(); } });
    render();
    return el;
  }

  /* ===== 5-ج) الانصهار والغليان: منحنى التسخين ===== */
  function curveExp() {
    const PH = [[10, -10, 0, 'جليد يسخن'], [40, 0, 0, 'انصهار: جليد + ماء (الحرارة ثابتة)'], [60, 0, 100, 'ماء يسخن'], [70, 100, 100, 'غليان: ماء + بخار (الحرارة ثابتة)']], TOT = 180;
    const tempAt = tm => { let t = tm; for (const p of PH) { if (t <= p[0]) return [p[1] + (p[2] - p[1]) * (p[0] ? t / p[0] : 1), p[3]]; t -= p[0]; } return [100, PH[3][3]]; };
    const GX = t => 40 + t * 260 / TOT, GY = T => 190 - (T + 20) * 160 / 130;
    const el = $('<div>' + HINT('أمسك الكأس وضعه فوق اللهب وراقب المنحنى') +
      '<button ' + BTN + ' data-rs>🔄 أعد التجربة</button>' +
      '<div style="' + BOX + '"><svg viewBox="0 0 320 350" width="100%"><rect width="320" height="350" fill="#e2e8f0"/><rect y="332" width="320" height="18" fill="#a16207"/>' +
      '<line x1="40" y1="190" x2="300" y2="190" stroke="#334155" stroke-width="2"/><line x1="40" y1="30" x2="40" y2="190" stroke="#334155" stroke-width="2"/>' +
      '<line x1="40" y1="' + GY(0) + '" x2="300" y2="' + GY(0) + '" stroke="#94a3b8" stroke-dasharray="4 4"/><line x1="40" y1="' + GY(100) + '" x2="300" y2="' + GY(100) + '" stroke="#94a3b8" stroke-dasharray="4 4"/>' +
      '<text x="36" y="' + (GY(0) + 4) + '" text-anchor="end" font-size="10" fill="#334155">0</text><text x="36" y="' + (GY(100) + 4) + '" text-anchor="end" font-size="10" fill="#334155">100</text><text x="170" y="206" text-anchor="middle" font-size="10" fill="#334155">الزمن</text><text x="14" y="110" font-size="10" fill="#334155" transform="rotate(-90 14 110)" text-anchor="middle">T (°C)</text>' +
      '<polyline data-tr fill="none" stroke="#dc2626" stroke-width="3"/><circle data-dt r="5" fill="#dc2626"/>' +
      '<rect x="66" y="325" width="48" height="7" fill="#475569"/><g data-fx><path d="M-14 0C-10 -14 -4 -20 0 -30 4 -20 10 -14 14 0Z" fill="#f97316"/></g>' +
      '<g data-bk><path d="M-35 -35V35H35V-35" fill="none" stroke="#475569" stroke-width="4"/><rect data-wt x="-33" width="66" fill="#38bdf8" opacity=".75"/><g data-ic><rect x="-22" y="14" width="18" height="18" fill="#e0f2fe" stroke="#7dd3fc"/><rect x="2" y="10" width="20" height="22" fill="#e0f2fe" stroke="#7dd3fc"/></g><g data-bb></g>' + hit(48) + '</g></svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let tm = 0, bx = 230, by = 297, on = false, dg = false, raf = 0, pts = [[0, -10]];
    const render = () => {
      const [T, name] = tempAt(tm);
      q('[data-bk]').setAttribute('transform', 'translate(' + bx + ',' + by + ')');
      q('[data-tr]').setAttribute('points', pts.map(p => GX(p[0]) + ',' + GY(p[1])).join(' '));
      const d = q('[data-dt]'); d.setAttribute('cx', GX(tm)); d.setAttribute('cy', GY(T));
      q('[data-fx]').setAttribute('transform', 'translate(90,325)'); q('[data-fx]').style.display = on ? '' : 'none';
      const mf = tm < 10 ? 0 : tm < 50 ? (tm - 10) / 40 : 1, wh = tm < 110 ? 66 * mf : 66 - 10 * (tm - 110) / 70;
      const w = q('[data-wt]'); w.setAttribute('height', wh); w.setAttribute('y', 35 - wh);
      q('[data-ic]').setAttribute('opacity', 1 - mf);
      q('[data-bb]').innerHTML = tm >= 100 ? [0, 1, 2, 3].map(i => '<circle cx="' + (-20 + i * 14) + '" cy="' + (28 - ((tm * 2 + i * 11) % 40)) + '" r="3" fill="#fff" opacity=".8"/>').join('') : '';
      const flat = (tm > 10 && tm < 50) || tm >= 110;
      q('[data-p]').innerHTML = panel('أثناء تغير الحالة تبقى درجة الحرارة ثابتة رغم استمرار التسخين',
        stp('①', 'ضع الكأس فوق اللهب بيدك', on || tm > 0 ? 2 : 1) + stp('②', 'راقب الجليد ينصهر والحرارة ثابتة عند 0 °C', tm >= 50 ? 2 : tm > 10 ? 1 : 0) + stp('③', 'راقب الغليان والحرارة ثابتة عند 100 °C', tm >= 180 ? 2 : tm >= 110 ? 1 : 0),
        row('درجة الحرارة', T.toFixed(0) + ' °C') + row('الحالة', name) + row('ملاحظة', flat ? ok('الحرارة ثابتة أثناء تغير الحالة ✅') : 'الحرارة ترتفع'));
    };
    const tick = () => {
      cancelAnimationFrame(raf); if (!el.isConnected) return;
      if (on && tm < TOT) { tm = Math.min(TOT, tm + .25); pts.push([tm, tempAt(tm)[0]]); }
      render(); if ((on && tm < TOT) || dg) raf = requestAnimationFrame(tick);
    };
    drag(svg, q('[data-bk]'), {
      pos: () => [bx, by], start: () => { dg = true; on = false; tick(); },
      move: (x, y) => { bx = clamp(x, 45, 275); by = clamp(y, 250, 297); },
      end: () => { dg = false; if (Math.abs(bx - 90) < 40 && by < 285) { bx = 90; by = 262; on = true; } else by = 297; tick(); }
    });
    const reset = () => { cancelAnimationFrame(raf); tm = 0; bx = 230; by = 297; on = false; dg = false; pts = [[0, -10]]; render(); };
    q('[data-rs]').onclick = reset; reset();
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
    3: [{ t: '🌡️ الاتزان الحراري', d: 'ضع قطعة حديد ساخنة في ماء بارد وراقب الدرجتين حتى تتساويا.', fn: eqExp },
        { t: '🧪 المحرار والمقاييس', d: 'أنزل المحرار في ماء مختلف الحرارة واقرأه بالسلسيوس والكلفن والفهرنهايت.', fn: thermExp },
        { t: '🔥 انتقال الحرارة بالتوصيل', d: 'سخّن طرف قضيب وشاهد المسامير الشمعية تسقط، وقارن بين النحاس والحديد والخشب.', fn: condExp }],
    4: [{ t: '⚪ التمدد الحراري: الكرة والحلقة', d: 'سخّن كرة معدنية بيدك وشاهد أنها لم تعد تمر من الحلقة.', fn: ballExp },
        { t: '💧 شذوذ الماء', d: 'اسحب نقطة على منحنى كثافة الماء وراقب أكبر كثافة عند 4 °C.', fn: anomalyExp },
        { t: '🫧 الانصهار والغليان', d: 'ضع كأس جليد على اللهب وراقب ثبات الحرارة أثناء الانصهار والغليان.', fn: curveExp }]
  };

  window.renderLabView = function () {
    prevLab();
    if (currentGradeKey !== 'g1m') return;
    const list = EXPS[currentChapterIndex]; if (!list) return;
    const c = document.getElementById('labCardsContainer'), br = document.getElementById('mindmapBranches');
    c.querySelectorAll('.lab-stage').forEach(x => x.remove());
    if (br) br.innerHTML = '';
    list.forEach((e, i) => {
      const open = () => openExp(e.t, e.fn());
      const card = $('<article class="lesson-card is-free" style="cursor:pointer"><div class="lesson-top"><span class="code-tag">' + (currentChapterIndex + 1) + '-' + (i + 1) + '</span><span class="free-tag">تجربة عملية</span></div><h4>' + e.t + '</h4><p>' + e.d + '</p><p style="color:#38bdf8;font-weight:800;margin-top:.5rem">اضغط لفتح التجربة العملية ⬇️</p></article>');
      card.onclick = open; c.appendChild(card);
    });
  };
})();
