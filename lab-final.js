/* السكربت النهائي للمختبر: فصل التجارب حسب الصف والفصل + أدوات تُسحب باليد + قراءات مرتبة وقوانين */
(function () {
  const prev = window.renderLabView;
  const $ = h => { const d = document.createElement('div'); d.innerHTML = h; return d.firstElementChild; };
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const R = (id, a, b) => '<radialGradient id="' + id + '" cx=".35" cy=".3"><stop offset="0" stop-color="' + a + '"/><stop offset="1" stop-color="' + b + '"/></radialGradient>';
  const G = (id, a, b, o) => '<linearGradient id="' + id + '" x1="0" x2="1"><stop offset="0" stop-color="' + a + '"' + (o ? ' stop-opacity="' + o + '"' : '') + '/><stop offset="1" stop-color="' + b + '"' + (o ? ' stop-opacity="' + o + '"' : '') + '/></linearGradient>';
  const DEFS = '<defs>' +
    '<linearGradient id="gl" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity=".6"/><stop offset=".5" stop-color="#fff" stop-opacity=".05"/><stop offset="1" stop-color="#fff" stop-opacity=".4"/></linearGradient>' +
    '<linearGradient id="wa" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7dd3fc" stop-opacity=".55"/><stop offset="1" stop-color="#0284c7" stop-opacity=".75"/></linearGradient>' +
    '<linearGradient id="tb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#a16207"/><stop offset="1" stop-color="#713f12"/></linearGradient>' +
    R('st', '#d1d5db', '#4b5563') + R('ir', '#9ca3af', '#1f2937') + R('gb', '#ecfeff', '#22d3ee') +
    G('wd', '#d4a373', '#a0673a') + G('ic', '#e0f2fe', '#7dd3fc', .85) + G('al', '#e5e7eb', '#9ca3af') +
    G('fe', '#6b7280', '#1f2937') + G('cu', '#fdba74', '#b45309') + '</defs>';
  const BOX = 'background:#e2e8f0;border-radius:14px;overflow:hidden;margin-top:.5rem';
  const HINT = '<p style="text-align:center;color:#38bdf8;font-weight:800;margin:.3rem 0">☝️ HINT</p>';
  const BTN = 'class="mode-btn is-active" type="button" style="margin:.4rem 0"';

  /* ===== لوحة القراءات: قانون + خطوات + جدول ===== */
  const step = (n, t, st) => '<div style="color:' + (st === 2 ? '#34d399' : st === 1 ? '#60a5fa' : 'var(--muted)') + ';font-weight:' + (st === 1 ? 800 : 600) + '">' + (st === 2 ? '✅' : n) + ' ' + t + '</div>';
  const row = (l, v) => '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding:.55rem .8rem;border-top:1px solid var(--border)"><span style="color:var(--muted);font-size:.88rem">' + l + '</span><b dir="ltr" style="font-size:1.05rem">' + v + '</b></div>';
  const panel = (law, steps, rows) => '<div style="background:var(--bg-card-2);border:1px solid var(--border);border-radius:14px;margin-top:.6rem;overflow:hidden">' +
    '<div style="background:rgba(59,130,246,.18);padding:.55rem .8rem;font-weight:800;text-align:center;line-height:1.9">📐 ' + law + '</div>' +
    '<div style="padding:.5rem .8rem;font-size:.88rem;line-height:1.9">' + steps + '</div>' + rows + '</div>';
  const ok = t => '<span style="color:#34d399">' + t + '</span>';

  /* ===== محرك السحب: أمسك الجسم بإصبعك وارفعه وضعه ===== */
  function engine(svg, o) {
    const S = { x: 0, y: 0, vy: 0, in: false, pa: true, drag: false, raf: 0, dx: 0, dy: 0, calm: 0 };
    const pt = e => { const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY; return p.matrixTransform(svg.getScreenCTM().inverse()); };
    function fix(x, y) {
      const h = o.half(), g0 = o.glass[0], g1 = o.glass[1], lo = g0 + h + 3, hi = g1 - h - 3;
      x = clamp(x, h, o.w - h);
      if (y + h <= o.rim) { S.in = false; S.pa = true; return [x, y]; }
      if (S.in || (S.pa && x >= lo && x <= hi)) { S.in = true; S.pa = false; return [clamp(x, lo, hi), Math.min(y, o.floorIn - h)]; }
      if (S.pa && x > g0 - h - 2 && x < g1 + h + 2) return [x, o.rim - h];
      S.pa = false;
      if (x > g0 - h - 2 && x < g1 + h + 2) x = (o.left || x < (g0 + g1) / 2) ? g0 - h - 2 : g1 + h + 2;
      x = clamp(x, h, o.w - h);
      return [x, Math.min(y, o.floorAt(x) - h)];
    }
    function loop() {
      if (S.drag) { S.raf = 0; return; }
      const h = o.half(), iw = S.in && S.y + h > o.waterTop(), f = o.float ? o.float() : null;
      let vy = S.vy;
      if (iw && f !== null) { vy += (f - S.y) * .06; vy *= .88; }
      else vy = Math.min(vy + (iw ? .5 : 1.1), iw ? 3.2 : 16);
      const y = S.y + vy, p = fix(S.x, y);
      if (p[1] < y - .001) vy = 0;
      S.x = p[0]; S.y = p[1]; S.vy = vy; o.render();
      S.calm = Math.abs(vy) < .08 ? S.calm + 1 : 0;
      if (S.calm > 12) { S.raf = 0; return; }
      S.raf = requestAnimationFrame(loop);
    }
    const g = o.grab;
    svg.style.touchAction = 'none'; svg.style.pointerEvents = 'none'; g.style.cursor = 'grab';
    g.addEventListener('pointerdown', e => {
      e.preventDefault(); S.drag = true; cancelAnimationFrame(S.raf); S.raf = 0;
      const p = pt(e); S.dx = S.x - p.x; S.dy = S.y - p.y; g.setPointerCapture(e.pointerId);
    });
    g.addEventListener('pointermove', e => {
      if (!S.drag) return;
      const p = pt(e), r = fix(p.x + S.dx, p.y + S.dy);
      S.x = r[0]; S.y = r[1]; S.vy = 0; o.render();
    });
    const up = () => { if (!S.drag) return; S.drag = false; S.calm = 0; loop(); o.render(); };
    g.addEventListener('pointerup', up); g.addEventListener('pointercancel', up);
    S.reset = (x, y) => { cancelAnimationFrame(S.raf); S.raf = 0; S.x = x; S.y = y; S.vy = 0; S.in = false; S.pa = true; S.drag = false; o.render(); };
    return S;
  }

  /* ===== التجربة 1: قياس الحجم بالإزاحة ===== */
  function disp() {
    const el = $('<div>' + HINT.replace('HINT', 'أمسك الجسم بإصبعك وارفعه، ثم أنزله في المخبار') +
      '<label style="display:block;margin:.3rem 0">الجسم: <select data-o style="padding:.4rem;border-radius:8px"><option value="18">حجر</option><option value="12">كرة زجاجية</option><option value="25">قطعة حديد</option></select></label>' +
      '<label style="display:block">الماء الابتدائي: <b data-l>50</b> mL<input data-a type="range" min="30" max="70" step="5" value="50" style="width:100%"></label>' +
      '<button ' + BTN + ' data-rs>🔄 أعد الجسم إلى الطاولة</button>' +
      '<div style="' + BOX + '"><svg viewBox="0 0 300 330" width="100%">' + DEFS +
      '<rect width="300" height="330" fill="#e2e8f0"/><rect y="285" width="300" height="45" fill="url(#tb)"/>' +
      '<rect x="110" y="40" width="60" height="232" fill="#fff" fill-opacity=".3"/><g data-ob></g>' +
      '<rect data-w x="111" width="58" fill="url(#wa)"/><ellipse data-me cx="140" rx="28" ry="3" fill="#bae6fd" opacity=".9" stroke="#0284c7" stroke-opacity=".5"/>' +
      '<rect x="110" y="40" width="60" height="232" rx="3" fill="url(#gl)" stroke="#94a3b8" stroke-width="2"/><rect x="116" y="46" width="5" height="220" rx="2" fill="#fff" opacity=".5"/>' +
      '<g data-t></g><ellipse cx="140" cy="283" rx="50" ry="8" fill="#475569"/><rect x="128" y="272" width="24" height="10" fill="#64748b"/>' +
      '<line data-ln x1="98" x2="172" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="3 3"/><text data-rl x="178" font-size="13" font-weight="800" fill="#dc2626"></text>' +
      '</svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg');
    let t = '';
    for (let i = 0; i <= 20; i++) {
      const y = 272 - 11 * i, M = i % 2 === 0;
      t += '<line x1="110" x2="' + (M ? 98 : 104) + '" y1="' + y + '" y2="' + y + '" stroke="#334155" stroke-width="' + (M ? 1.5 : 1) + '"/>';
      if (M) t += '<text x="94" y="' + (y + 4) + '" text-anchor="end" font-size="11" fill="#334155">' + i * 5 + '</text>';
    }
    q('[data-t]').innerHTML = t;
    const rad = () => 6 + Math.cbrt(+q('[data-o]').value) * 4;
    const shape = (i, r) => {
      const hit = '<circle r="' + (r + 16) + '" fill="transparent" pointer-events="all"/>';
      if (i === 0) return '<polygon points="' + [[-1, -.7], [-.2, -1], [.8, -.8], [1, .1], [.5, .9], [-.6, .8], [-1, .2]].map(p => (p[0] * r) + ',' + (p[1] * r)).join(' ') + '" fill="url(#st)" stroke="#374151"/>' + hit;
      if (i === 1) return '<circle r="' + r + '" fill="url(#gb)" stroke="#0e7490"/><ellipse cx="' + (-r / 3) + '" cy="' + (-r / 3) + '" rx="' + r / 4 + '" ry="' + r / 6 + '" fill="#fff" opacity=".85"/>' + hit;
      return '<rect x="' + -r + '" y="' + -r * .8 + '" width="' + 2 * r + '" height="' + 1.6 * r + '" rx="4" fill="url(#ir)" stroke="#111827"/>' + hit;
    };
    let E;
    const render = () => {
      const v1 = +q('[data-a]').value, o = q('[data-o]'), ov = +o.value, r = rad(), yw1 = 272 - 2.2 * v1;
      const f = E.in ? clamp((E.y + r - yw1) / (2 * r), 0, 1) : 0, L = v1 + ov * f, yw = 272 - 2.2 * L;
      const g = q('[data-ob]'), k = o.selectedIndex + '/' + r;
      if (g.dataset.k !== k) { g.innerHTML = shape(o.selectedIndex, r); g.dataset.k = k; }
      g.setAttribute('transform', 'translate(' + E.x + ',' + E.y + ')');
      const w = q('[data-w]'); w.setAttribute('y', yw); w.setAttribute('height', 272 - yw); q('[data-me]').setAttribute('cy', yw);
      const ln = q('[data-ln]'); ln.setAttribute('y1', yw); ln.setAttribute('y2', yw);
      const rl = q('[data-rl]'); rl.setAttribute('y', yw + 5); rl.textContent = '◀ ' + L.toFixed(0) + ' mL';
      const stage = (E.in && f > .98 && !E.drag) ? 2 : (E.in && f > 0 ? 1 : 0);
      q('[data-p]').innerHTML = panel('قانون الإزاحة: حجم الجسم = V₂ − V₁',
        step('①', 'اقرأ مستوى الماء قبل غمر الجسم (V₁)', 2) +
        step('②', 'أمسك الجسم وأنزله في الماء بيدك', stage === 2 ? 2 : 1) +
        step('③', 'اقرأ المستوى الجديد (V₂) ثم احسب الحجم', stage === 2 ? 2 : 0),
        row('V₁ (قبل الغمر)', v1 + ' mL') +
        row('V₂ (بعد الغمر)', stage ? L.toFixed(0) + ' mL' : '—') +
        row('حجم الجسم = V₂ − V₁', stage === 2 ? (v1 + ov) + ' − ' + v1 + ' = ' + ok(ov + ' mL') : '—'));
    };
    E = engine(svg, { w: 300, half: rad, glass: [110, 170], rim: 40, floorIn: 272, floorAt: () => 284, waterTop: () => 272 - 2.2 * (+q('[data-a]').value), render, grab: q('[data-ob]') });
    const reset = () => { q('[data-l]').textContent = q('[data-a]').value; E.reset(235, 284 - rad()); };
    el.addEventListener('input', reset); q('[data-rs]').onclick = reset;
    reset();
    return el;
  }

  /* ===== التجربة 2: الكثافة (الميزان وحوض الماء) ===== */
  function floatLab() {
    const mats = [['خشب الصنوبر', .5, 'wd'], ['ثلج', .92, 'ic'], ['ألمنيوم', 2.7, 'al'], ['حديد', 7.8, 'fe'], ['نحاس', 8.9, 'cu']];
    const el = $('<div>' + HINT.replace('HINT', 'أمسك المكعب من الميزان وضعه في الماء بيدك') +
      '<label style="display:block;margin:.3rem 0">المادة: <select data-s style="padding:.4rem;border-radius:8px">' + mats.map((m, i) => '<option value="' + i + '">' + m[0] + '</option>').join('') + '</select></label>' +
      '<label style="display:block">حجم المكعب: <b data-l>27</b> cm³<input data-a type="range" min="8" max="125" value="27" style="width:100%"></label>' +
      '<button ' + BTN + ' data-rs>🔄 أعد المكعب إلى الميزان</button>' +
      '<div style="' + BOX + '"><svg viewBox="0 0 320 300" width="100%">' + DEFS +
      '<rect width="320" height="300" fill="#e2e8f0"/><rect y="262" width="320" height="38" fill="url(#tb)"/>' +
      '<rect x="8" y="236" width="104" height="26" rx="6" fill="#334155"/><rect x="20" y="242" width="62" height="14" rx="2" fill="#052e16"/><text data-dp x="51" y="253" font-size="11" font-weight="800" fill="#4ade80" text-anchor="middle"></text>' +
      '<ellipse cx="60" cy="231" rx="44" ry="6" fill="#cbd5e1" stroke="#64748b"/><g data-ob></g>' +
      '<rect data-w x="171" width="128" fill="url(#wa)"/><ellipse data-me cx="235" rx="64" ry="3" fill="#bae6fd" opacity=".8"/>' +
      '<ellipse data-r1 ry="3" fill="none" stroke="#fff" stroke-width="1.5" opacity="0"/>' +
      '<rect x="170" y="60" width="130" height="202" rx="4" fill="url(#gl)" stroke="#94a3b8" stroke-width="2.5"/>' +
      [0, 1, 2, 3, 4, 5].map(i => '<line x1="300" x2="290" y1="' + (250 - 30 * i) + '" y2="' + (250 - 30 * i) + '" stroke="#475569"/>').join('') +
      '<rect x="176" y="66" width="5" height="190" rx="2" fill="#fff" opacity=".5"/>' +
      '</svg></div><div data-p></div></div>');
    const q = s => el.querySelector(s), svg = q('svg'), YW = 130;
    const mat = () => mats[+q('[data-s]').value], side = () => 9 * Math.cbrt(+q('[data-a]').value), half = () => side() / 2;
    let E;
    const render = () => {
      const m = mat(), d = m[1], V = +q('[data-a]').value, s = side(), h = s / 2;
      const g = q('[data-ob]'), key = m[2] + '/' + s;
      if (g.dataset.k !== key) {
        let dec = '<rect x="' + (-h + 3) + '" y="' + (-h + 3) + '" width="' + s * .18 + '" height="' + (s - 6) + '" fill="#fff" opacity=".35"/>';
        if (m[2] === 'wd') for (let i = 1; i < 4; i++) dec += '<path d="M' + -h + ' ' + (-h + s * i / 4) + ' q' + s / 2 + ' -4 ' + s + ' 0" stroke="#7c4a1e" fill="none" opacity=".6"/>';
        g.innerHTML = '<rect x="' + -h + '" y="' + -h + '" width="' + s + '" height="' + s + '" fill="url(#' + m[2] + ')" stroke="#451a03" stroke-width="1.5"/>' + dec +
          '<rect x="' + (-h - 14) + '" y="' + (-h - 14) + '" width="' + (s + 28) + '" height="' + (s + 28) + '" fill="transparent" pointer-events="all"/>';
        g.dataset.k = key;
      }
      g.setAttribute('transform', 'translate(' + E.x + ',' + E.y + ')');
      const sub = E.in ? clamp(E.y + h - YW, 0, s) : 0, yw = YW - .2 * sub;
      const w = q('[data-w]'); w.setAttribute('y', yw); w.setAttribute('height', 262 - yw); q('[data-me]').setAttribute('cy', yw);
      const rp = q('[data-r1]'); rp.setAttribute('cy', yw); rp.setAttribute('rx', h + 10); rp.setAttribute('cx', E.x);
      rp.setAttribute('opacity', d < 1 && sub > 0 && Math.abs(E.vy) < 1 ? 1 : 0);
      const mm = (d * V).toFixed(1), onPlate = !E.in && E.x >= 16 && E.x <= 104 && Math.abs(E.y + h - 227) < 2;
      q('[data-dp]').textContent = onPlate ? mm + ' g' : '0.0 g';
      const stage = (E.in && !E.drag && Math.abs(E.vy) < .15) ? 2 : (E.in ? 1 : 0);
      const res = d < 1
        ? ok('ρ < 1 ⟵ يطفو ⬆️') + '<br><small style="color:var(--muted)">يغمر منه ' + Math.round(d * 100) + '٪ (ρ ÷ 1)</small>'
        : ok('ρ > 1 ⟵ يغوص ⬇️');
      q('[data-p]').innerHTML = panel('قانون الكثافة: ρ = m ÷ V &nbsp;|&nbsp; كثافة الماء = 1 g/cm³',
        step('①', 'اقرأ الكتلة m من الميزان واحسب الكثافة ρ', 2) +
        step('②', 'أمسك المكعب وضعه في الماء بيدك', stage === 2 ? 2 : 1) +
        step('③', 'قارن ρ بكثافة الماء (1) لتعرف: يطفو أم يغوص', stage === 2 ? 2 : 0),
        row('الكتلة m (الميزان)', mm + ' g') +
        row('الحجم V', V + ' cm³') +
        row('الكثافة ρ = m ÷ V', mm + ' ÷ ' + V + ' = ' + ok(d + ' g/cm³')) +
        row('النتيجة', stage === 2 ? res : '—'));
    };
    E = engine(svg, { w: 320, half, glass: [170, 300], rim: 60, floorIn: 262, left: true, floorAt: x => (x >= 16 && x <= 104 ? 227 : 262), waterTop: () => YW,
      float: () => { const d = mat()[1]; return d < 1 ? YW + side() * d - half() : null; }, render, grab: q('[data-ob]') });
    const reset = () => { q('[data-l]').textContent = q('[data-a]').value; E.reset(60, 227 - half()); };
    el.addEventListener('input', reset); q('[data-rs]').onclick = reset;
    reset();
    return el;
  }

  /* ===== المحرار ===== */
  function thermo() {
    const d = document.createElement('div');
    d.className = 'lab-stage'; d.style.gridColumn = '1/-1';
    d.innerHTML = '<h3 style="margin-bottom:.5rem">🌡️ المحرار: السلسيوس والكلفن</h3>' +
      '<label style="display:block">درجة الحرارة: <b data-l>27</b> °C<input data-a type="range" min="-20" max="100" value="27" style="width:100%"></label>' +
      '<div class="spring-visual"><svg viewBox="0 0 120 260" width="100%" style="max-width:140px">' +
      '<rect x="50" y="10" width="20" height="200" rx="10" fill="#e2e8f0" stroke="#334155" stroke-width="3"/><rect data-h x="55" width="10" fill="#ef4444"/>' +
      '<circle cx="60" cy="225" r="20" fill="#ef4444" stroke="#334155" stroke-width="3"/></svg>' +
      '<div data-p style="width:100%"></div></div>';
    const run = () => {
      const t = +d.querySelector('[data-a]').value, y = 210 - (t + 20) * 190 / 120;
      const h = d.querySelector('[data-h]'); h.setAttribute('y', y); h.setAttribute('height', 215 - y);
      d.querySelector('[data-l]').textContent = t;
      d.querySelector('[data-p]').innerHTML = panel('قانون التحويل: T = t + 273', '', row('t (سلسيوس)', t + ' °C') + row('T = t + 273', t + ' + 273 = ' + ok((t + 273) + ' K')) +
        row('الحالة', t <= 0 ? '❄️ الماء يتجمد' : t >= 100 ? '♨️ الماء يغلي' : '💧 الماء سائل'));
    };
    d.addEventListener('input', run); run();
    return d;
  }

  /* ===== النافذة المنبثقة ===== */
  let ov = null, onClose = null;
  function closeModal() {
    if (!ov) return;
    if (onClose) onClose();
    ov.remove(); ov = null; onClose = null; document.body.style.overflow = '';
  }
  function openModal(title, body, back) {
    closeModal();
    ov = $('<div style="position:fixed;inset:0;z-index:200;background:rgba(2,6,23,.82);display:flex;align-items:center;justify-content:center;padding:12px">' +
      '<div style="width:100%;max-width:480px;max-height:94vh;overflow:auto;background:var(--bg-card);color:var(--text);border:1px solid var(--border);border-radius:20px">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;padding:12px 16px;background:linear-gradient(135deg,#2563eb,#1e40af);color:#fff;position:sticky;top:0;z-index:2">' +
      '<b data-t></b><button type="button" data-x style="width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.4);background:rgba(15,23,42,.35);color:#fff;font-size:1rem;cursor:pointer">✕</button></div>' +
      '<div data-b style="padding:12px 14px"></div></div></div>');
    ov.querySelector('[data-t]').textContent = title;
    ov.querySelector('[data-b]').appendChild(body);
    ov.querySelector('[data-x]').onclick = closeModal;
    ov.onclick = e => { if (e.target === ov) closeModal(); };
    onClose = back || null;
    document.body.appendChild(ov);
    document.body.style.overflow = 'hidden';
  }
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
  const openD = () => openModal('🧪 قياس حجم جسم بالإزاحة', disp());
  const openF = () => openModal('⚖️ الكثافة وعلاقتها بالكتلة والحجم', floatLab());
  function openStage(st) {
    const par = st.parentNode, nx = st.nextSibling, dis = st.style.display, gc = st.style.gridColumn;
    st.style.display = ''; st.style.gridColumn = '';
    openModal(((st.querySelector('h3') || {}).textContent || '').trim(), st, () => { par.insertBefore(st, nx); st.style.display = dis; st.style.gridColumn = gc; });
  }

  /* ===== توزيع التجارب على الصفوف والفصول ===== */
  const CARD = { g2m: { '2-1': 0, '2-2': 1 }, g3m: { '3-1': 0, '3-2': 2 }, g4s: { '2-1': 1, '2-2': 1 }, g5s: { '5-1': 3, '5-2': 6 }, g6s: { '1-1': 0, '1-2': 0 } };
  const SIM = [['الميزان النابضي', 1], ['الضغط: القوة', 2], ['ضغط السائل', 2], ['المحرار', 3], ['كمية الحرارة', 4]];
  const ttl = el => ((el.querySelector('h3') || {}).textContent || '').trim();
  const flash = x => { x.scrollIntoView({ behavior: 'smooth', block: 'center' }); x.style.outline = '3px solid #7c3aed'; setTimeout(() => { x.style.outline = ''; }, 2000); };
  const branch = (t, fn) => { const b = document.createElement('div'); b.className = 'branch-node'; b.innerHTML = '<strong>' + t + '</strong><small>تجربة عملية</small>'; b.onclick = fn; return b; };

  window.renderLabView = function () {
    prev();
    const g = currentGradeKey, ch = currentChapterIndex;
    const c = document.getElementById('labCardsContainer'), br = document.getElementById('mindmapBranches');
    const spring = document.querySelector('#view-lab > .lab-stage');
    const showSpring = g === 'g4s' && ch === 1;
    if (spring) spring.style.display = showSpring ? '' : 'none';
    let shown = showSpring ? 1 : 0;

    if (g === 'g1m') {
      c.appendChild(thermo());
      br.innerHTML = '';
      c.querySelectorAll('.lesson-card').forEach(card => {
        const on = ch === 0;
        card.style.display = on ? '' : 'none';
        if (!on) return;
        shown++;
        const fn = card.id === 'item-1-1' ? openD : openF;
        card.style.cursor = 'pointer'; card.onclick = fn;
        const p = document.createElement('p');
        p.style.cssText = 'color:#38bdf8;font-weight:800;margin-top:.5rem';
        p.textContent = 'اضغط لفتح التجربة العملية ⬇️';
        card.appendChild(p);
        br.appendChild(branch(ttl(card) || card.querySelector('h4').textContent, fn));
      });
      c.querySelectorAll('.lab-stage').forEach(st => {
        const m = SIM.find(x => ttl(st).includes(x[0])), on = !!m && m[1] === ch;
        st.style.display = on ? '' : 'none';
        if (on) { shown++; br.appendChild(branch(ttl(st), () => openStage(st))); }
      });
    } else {
      const m = CARD[g] || {}, items = gradesCatalog[g].items;
      c.querySelectorAll('.lesson-card').forEach(card => {
        const on = m[card.id.replace('item-', '')] === ch;
        card.style.display = on ? '' : 'none'; if (on) shown++;
      });
      document.querySelectorAll('#mindmapBranches .branch-node').forEach((b, i) => { b.style.display = m[items[i].code] === ch ? '' : 'none'; });
    }
    if (!shown) {
      const msg = document.createElement('div');
      msg.className = 'lesson-card'; msg.style.gridColumn = '1/-1';
      msg.textContent = 'لا توجد تجارب مضافة لهذا الفصل بعد.';
      c.appendChild(msg);
    }
  };
})();
