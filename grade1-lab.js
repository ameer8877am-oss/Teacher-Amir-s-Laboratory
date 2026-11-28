/* أدوات مختبر مرئية للأول المتوسط: مخبار مدرج، حوض الطفو، النابض الميزان */
(function () {
  const oLab = window.renderLabView;
  const mk = h => { const d = document.createElement('div'); d.innerHTML = h; return d.firstElementChild; };
  const box = (t, b) => mk('<div class="lab-stage" style="grid-column:1/-1"><h3 style="margin-bottom:.5rem">' + t + '</h3>' + b + '</div>');
  const sel = (k, o) => '<select data-s="' + k + '" style="padding:.4rem;border-radius:8px;margin:.3rem 0">' + o.map(x => '<option value="' + x[1] + '">' + x[0] + '</option>').join('') + '</select>';
  const Q = el => s => el.querySelector(s);
  const msg = 'text-align:center;font-weight:800;margin-top:.4rem';
  const svgOpen = h => '<div class="spring-visual"><svg viewBox="0 0 260 ' + h + '" width="100%" style="max-width:300px">';
  function tween(a, b, ms, fn) {
    const t0 = performance.now();
    (function f(t) { const k = Math.min(1, (t - t0) / ms); fn(a + (b - a) * k); if (k < 1) requestAnimationFrame(f); })(t0);
  }

  /* 1) المخبار المدرج والإزاحة */
  function displacement() {
    const el = box('🧪 قياس الحجم بالإزاحة (مخبار مدرج)',
      '<label>الجسم: ' + sel('o', [['حجر', 18], ['مفتاح', 8], ['كرة زجاجية', 12], ['قطعة حديد', 25]]) + '</label>' +
      '<label style="display:block">الماء الابتدائي: <b data-l>50</b> mL<input data-a type="range" min="30" max="70" step="5" value="50" style="width:100%"></label>' +
      '<button type="button" class="mode-btn is-active" data-go>⬇️ اغمر الجسم</button>' +
      svgOpen(240) + '<g data-t></g><rect data-w x="71" width="58" fill="#60a5fa" opacity=".6"/>' +
      '<rect x="70" y="20" width="60" height="200" fill="none" stroke="#334155" stroke-width="3"/>' +
      '<circle data-b fill="#92400e" stroke="#451a03" stroke-width="2"/></svg><div data-m style="' + msg + '"></div></div>');
    const q = Q(el);
    let t = '';
    for (let i = 0; i <= 10; i++) {
      const y = 220 - 20 * i;
      t += '<line x1="130" x2="' + (i % 5 ? 124 : 117) + '" y1="' + y + '" y2="' + y + '" stroke="#334155"/>';
      if (i % 2 === 0) t += '<text x="135" y="' + (y + 4) + '" font-size="10" fill="#334155">' + i * 10 + '</text>';
    }
    q('[data-t]').innerHTML = t;
    let down = false;
    const draw = k => {
      const v1 = +q('[data-a]').value, ov = +q('[data-s=o]').value, r = 4 + ov * 0.3, b = 219 - r;
      let x, y, L = v1;
      if (k < 0.4) { x = 215 - 115 * k / 0.4; y = 200 - 195 * k / 0.4; }
      else { const p = (k - 0.4) / 0.6; x = 100; y = 5 + (b - 5) * p; L = v1 + ov * p; }
      const w = q('[data-w]'); w.setAttribute('y', 220 - 2 * L); w.setAttribute('height', 2 * L);
      const c = q('[data-b]'); c.setAttribute('cx', x); c.setAttribute('cy', y); c.setAttribute('r', r);
      q('[data-m]').innerHTML = k < 1 ? 'V₁ = ' + v1 + ' mL'
        : 'V₁ = ' + v1 + ' mL ← V₂ = ' + (v1 + ov) + ' mL<br>حجم الجسم = V₂ − V₁ = <span style="color:#0f766e">' + ov + ' mL</span>';
    };
    q('[data-go]').onclick = function () {
      down = !down;
      this.textContent = down ? '⬆️ ارفع الجسم' : '⬇️ اغمر الجسم';
      tween(down ? 0 : 1, down ? 1 : 0, 1400, draw);
    };
    el.addEventListener('input', () => {
      down = false; q('[data-go]').textContent = '⬇️ اغمر الجسم';
      q('[data-l]').textContent = q('[data-a]').value; draw(0);
    });
    draw(0);
    return el;
  }

  /* 2) حوض الماء: طفو وغوص */
  function floatLab() {
    const el = box('⚖️ الكثافة: يطفو أم يغوص؟',
      '<label>المادة: ' + sel('m', [['خشب الصنوبر', 0.5], ['ثلج', 0.92], ['ألمنيوم', 2.7], ['حديد', 7.8], ['نحاس', 8.9]]) + '</label>' +
      '<label style="display:block">حجم المكعب: <b data-l>27</b> cm³<input data-a type="range" min="8" max="125" value="27" style="width:100%"></label>' +
      svgOpen(250) + '<rect x="50" y="100" width="160" height="120" fill="#60a5fa" opacity=".55"/>' +
      '<rect data-k stroke="#451a03" stroke-width="2"/><path d="M50 60V220H210V60" fill="none" stroke="#334155" stroke-width="4"/>' +
      '</svg><div data-m style="' + msg + '"></div></div>');
    const q = Q(el);
    const run = () => {
      const d = +q('[data-s=m]').value, V = +q('[data-a]').value, s = 12 * Math.cbrt(V), k = q('[data-k]');
      k.setAttribute('width', s); k.setAttribute('height', s); k.setAttribute('x', 130 - s / 2);
      k.setAttribute('y', d < 1 ? 100 + s * d - s : 220 - s);
      k.setAttribute('fill', 'hsl(30,55%,' + Math.max(20, 65 - d * 5) + '%)');
      q('[data-l]').textContent = V;
      const m = (d * V).toFixed(1);
      q('[data-m]').innerHTML = 'الميزان: كتلة المكعب = ' + m + ' g<br>الكثافة = ' + m + ' ÷ ' + V + ' = <span style="color:#0f766e">' + d + ' g/cm³</span><br>' +
        (d < 1 ? '⬆️ يطفو لأن كثافته أقل من كثافة الماء' : '⬇️ يغوص لأن كثافته أكبر من كثافة الماء');
    };
    el.addEventListener('input', run); run();
    return el;
  }

  /* 3) الميزان النابضي: الوزن */
  function weightLab() {
    const el = box('🌙 الميزان النابضي: الوزن على الأرض والقمر',
      '<label>المكان: ' + sel('g', [['الأرض', 9.8], ['القمر', 1.6], ['المريخ', 3.7]]) + '</label>' +
      '<label style="display:block">الكتلة: <b data-l>5</b> kg<input data-a type="range" min="1" max="10" value="5" style="width:100%"></label>' +
      svgOpen(300) + '<rect x="105" y="10" width="50" height="130" rx="8" fill="#e2e8f0" stroke="#334155" stroke-width="3"/><g data-t></g>' +
      '<polygon data-p fill="#dc2626"/><polyline data-sp fill="none" stroke="#475569" stroke-width="3"/>' +
      '<rect data-b x="105" width="50" height="34" rx="6" fill="#2563eb"/><text data-bt x="130" fill="#fff" font-size="14" text-anchor="middle" font-weight="800"></text>' +
      '</svg><div data-m style="' + msg + '"></div></div>');
    const q = Q(el);
    let t = '';
    for (let w = 0; w <= 100; w += 20) t += '<line x1="105" x2="115" y1="' + (30 + w) + '" y2="' + (30 + w) + '" stroke="#334155"/><text x="119" y="' + (34 + w) + '" font-size="9" fill="#334155">' + w + ' N</text>';
    q('[data-t]').innerHTML = t;
    const run = () => {
      const g = +q('[data-s=g]').value, m = +q('[data-a]').value, W = m * g, len = 30 + W * 0.9;
      q('[data-l]').textContent = m;
      const py = 30 + W;
      q('[data-p]').setAttribute('points', '155,' + py + ' 143,' + (py - 5) + ' 143,' + (py + 5));
      let pts = '';
      for (let i = 0; i <= 12; i++) pts += (130 + (i === 0 || i === 12 ? 0 : (i % 2 ? 10 : -10))) + ',' + (140 + len * i / 12) + ' ';
      q('[data-sp]').setAttribute('points', pts);
      q('[data-b]').setAttribute('y', 140 + len);
      const tx = q('[data-bt]'); tx.setAttribute('y', 140 + len + 22); tx.textContent = m + ' kg';
      q('[data-m]').innerHTML = 'الوزن = m × g = ' + m + ' × ' + g + ' = <span style="color:#0f766e">' + W.toFixed(1) + ' N</span><br>الكتلة ثابتة (' + m + ' kg) في كل مكان';
    };
    el.addEventListener('input', run); run();
    return el;
  }

  /* ===== استبدال التجارب النصية الثلاث بالأدوات المرئية ===== */
  const OLD = ['قياس الحجم بالإزاحة', 'الكثافة: هل', 'الوزن على الأرض'];
  window.renderLabView = function () {
    oLab();
    if (currentGradeKey !== 'g1m') return;
    const c = document.getElementById('labCardsContainer');
    c.querySelectorAll('.lab-stage').forEach(x => {
      const h = x.querySelector('h3');
      if (h && OLD.some(s => h.textContent.indexOf(s) > -1)) x.remove();
    });
    const first = c.querySelector('.lab-stage');
    [displacement, floatLab, weightLab].forEach(f => c.insertBefore(f(), first));
  };
})();
