/* محتوى الأول المتوسط: الكتاب، القوانين، التجارب التفاعلية */
(function () {
  const G = 'g1m';

  /* ===== الفصول ===== */
  const CH = [
    { t: 'الفصل 1: خواص المادة',
      lessons: [
        ['المادة والكتلة والحجم', 'المادة هي كل ما له كتلة ويشغل حيزاً من الفراغ. الكتلة هي مقدار ما في الجسم من مادة، وتقاس بالكيلوغرام (kg) بالميزان. الحجم هو الحيز الذي يشغله الجسم، ويقاس باللتر أو بالسنتيمتر المكعب (cm³).'],
        ['الكثافة', 'الكثافة هي كتلة وحدة الحجم من المادة. كثافة الماء 1 g/cm³، فالجسم الأكبر كثافة منه يغوص فيه، والأقل كثافة يطفو عليه.'],
        ['قياس حجم جسم صلب غير منتظم', 'نضع ماءً في مخبار مدرج ونقرأ حجمه، ثم نغمر الجسم فيرتفع الماء. الفرق بين القراءتين هو حجم الجسم.']
      ],
      laws: [['الكثافة', '$\\rho=\\dfrac{m}{V}$', 'ρ الكثافة، m الكتلة، V الحجم'],
             ['الحجم بالإزاحة', '$V=V_2-V_1$', 'V₂ قراءة المخبار بعد الغمر، V₁ قبله']],
      ex: ['كتلة قطعة حديد 156 g وحجمها 20 cm³. ما كثافتها؟', 'ρ = m ÷ V = 156 ÷ 20 = 7.8 g/cm³'],
      q: [['ما وحدة قياس الكتلة في النظام الدولي؟', 'الكيلوغرام (kg)'],
          ['لماذا يطفو الخشب على الماء؟', 'لأن كثافته أقل من كثافة الماء']] },

    { t: 'الفصل 2: القوة',
      lessons: [
        ['القوة وتأثيرها', 'القوة سحب أو دفع على جسم، وتقاس بالنيوتن (N) بالميزان النابضي. قد تغير القوة سرعة الجسم أو اتجاه حركته أو شكله.'],
        ['الوزن', 'الوزن هو قوة جذب الأرض للجسم. تبقى الكتلة ثابتة أينما كان الجسم، أما الوزن فيتغير بتغير الجاذبية، فوزن الجسم على القمر أقل منه على الأرض.'],
        ['الاحتكاك', 'الاحتكاك قوة تعاكس حركة جسم على سطح يلامسه. يزداد بخشونة السطح وبثقل الجسم، ويقل بالتزييت.']
      ],
      laws: [['الوزن', '$W=m\\,g$', 'W الوزن بالنيوتن، m الكتلة بالكيلوغرام، g تسارع الجاذبية (≈ 10 m/s² على الأرض)'],
             ['محصلة قوتين بنفس الاتجاه', '$R=F_1+F_2$', 'تجمع القوتان'],
             ['محصلة قوتين متعاكستين', '$R=F_1-F_2$', 'تطرح الصغرى من الكبرى']],
      ex: ['جسم كتلته 5 kg. ما وزنه على الأرض (g = 10)؟', 'W = m × g = 5 × 10 = 50 N'],
      q: [['ما الفرق بين الكتلة والوزن؟', 'الكتلة مقدار المادة وثابتة، والوزن قوة الجذب ويتغير بالمكان'],
          ['اذكر طريقتين لتقليل الاحتكاك', 'تزييت الأسطح وتنعيمها']] },

    { t: 'الفصل 3: الضغط',
      lessons: [
        ['ضغط الأجسام الصلبة', 'الضغط هو القوة العمودية المؤثرة على وحدة المساحة. كلما صغرت المساحة زاد الضغط لنفس القوة، ولهذا تُحدّد السكين.'],
        ['ضغط السوائل', 'يزداد ضغط السائل بزيادة العمق وبزيادة كثافة السائل، ويؤثر في جميع الاتجاهات.'],
        ['الضغط الجوي', 'للهواء وزن فيضغط على كل ما في الأرض. يقاس بالبارومتر ويقل كلما ارتفعنا عن سطح البحر.']
      ],
      laws: [['الضغط', '$P=\\dfrac{F}{A}$', 'P الضغط بالباسكال (Pa)، F القوة بالنيوتن، A المساحة بالمتر المربع'],
             ['ضغط السائل', '$P=\\rho\\,g\\,h$', 'ρ كثافة السائل، g الجاذبية، h العمق']],
      ex: ['قوة 200 N تؤثر عمودياً على مساحة 0.5 m². ما الضغط؟', 'P = F ÷ A = 200 ÷ 0.5 = 400 Pa'],
      q: [['لماذا نلبس حذاء عريض الأسفل على الثلج؟', 'لزيادة المساحة فيقل الضغط فلا نغوص'],
          ['ماذا يحدث لضغط السائل بزيادة العمق؟', 'يزداد']] },

    { t: 'الفصل 4: الحرارة',
      lessons: [
        ['الحرارة ودرجة الحرارة', 'الحرارة شكل من أشكال الطاقة وتقاس بالجول (J). درجة الحرارة مقياس لمدى سخونة الجسم وتقاس بالمحرار بوحدة السلسيوس (°C) أو الكلفن (K).'],
        ['انتقال الحرارة', 'تنتقل الحرارة بثلاث طرق: التوصيل في المواد الصلبة، والحمل في السوائل والغازات، والإشعاع الذي لا يحتاج إلى وسط، ومنه وصول حرارة الشمس إلينا.']
      ],
      laws: [['التحويل إلى كلفن', '$T=t+273$', 'T بالكلفن، t بالسلسيوس']],
      ex: ['حوّل 27 °C إلى كلفن.', 'T = 27 + 273 = 300 K'],
      q: [['ما طرق انتقال الحرارة؟', 'التوصيل والحمل والإشعاع'],
          ['بأي جهاز تقاس درجة الحرارة؟', 'المحرار (الترمومتر)']] },

    { t: 'الفصل 5: أثر الحرارة في المواد',
      lessons: [
        ['التمدد الحراري', 'تتمدد معظم المواد بالتسخين وتنكمش بالتبريد، ولهذا تُترك فواصل بين قضبان السكك الحديدية.'],
        ['تغير حالة المادة', 'تتحول المادة بين الصلب والسائل والغاز بالتسخين أو التبريد: الانصهار، التبخر، التكثف، التجمد.'],
        ['الحرارة النوعية', 'الحرارة النوعية هي كمية الحرارة اللازمة لرفع درجة حرارة 1 kg من المادة درجة واحدة. للماء حرارة نوعية عالية (4200 J/kg·°C).']
      ],
      laws: [['كمية الحرارة', '$Q=m\\,c\\,\\Delta T$', 'Q الحرارة بالجول، m الكتلة، c الحرارة النوعية، ΔT تغير درجة الحرارة']],
      ex: ['كم حرارة يحتاجها 2 kg ماء لترتفع حرارته 10 °C (c = 4200)؟', 'Q = 2 × 4200 × 10 = 84000 J'],
      q: [['لماذا تترك فواصل بين قضبان السكة الحديدية؟', 'لأن الحديد يتمدد بالحرارة'],
          ['ما اسم تحول السائل إلى غاز؟', 'التبخر']] }
  ];

  /* ===== التجارب التفاعلية ===== */
  const SIMS = [
    { title: '🧪 قياس الحجم بالإزاحة',
      ins: [['a', 'قراءة الماء الابتدائية (mL)', 30, 80, 1, 50], ['b', 'حجم الجسم (mL)', 5, 40, 1, 20]],
      out: v => `قراءة المخبار بعد الغمر: <b>${v.a + v.b} mL</b><br>حجم الجسم = ${v.a + v.b} − ${v.a} = <b>${v.b} mL</b>` },
    { title: '⚖️ الكثافة: هل يطفو أم يغوص؟',
      ins: [['m', 'الكتلة (g)', 10, 500, 10, 100], ['v', 'الحجم (cm³)', 10, 500, 10, 100]],
      out: v => { const d = v.m / v.v; return `الكثافة = ${v.m} ÷ ${v.v} = <b>${d.toFixed(2)} g/cm³</b><br>${d < 1 ? '⬆️ يطفو على الماء' : d > 1 ? '⬇️ يغوص في الماء' : 'يبقى معلقاً'}`; } },
    { title: '🌙 الوزن على الأرض والقمر والمريخ',
      ins: [['m', 'الكتلة (kg)', 1, 100, 1, 10], ['g', 'الجاذبية', 'sel', [['الأرض', 9.8], ['المريخ', 3.7], ['القمر', 1.6]]]],
      out: v => `الوزن = ${v.m} × ${v.g} = <b>${(v.m * v.g).toFixed(1)} N</b><br>الكتلة تبقى ${v.m} kg في كل مكان` },
    { title: '📌 الضغط: القوة والمساحة',
      ins: [['F', 'القوة (N)', 10, 1000, 10, 200], ['A', 'المساحة (cm²)', 1, 100, 1, 50]],
      out: v => { const p = v.F / (v.A / 10000); return `الضغط = F ÷ A = <b>${p.toLocaleString()} Pa</b> (${(p / 1000).toFixed(1)} kPa)<br>قلّل المساحة وشاهد الضغط يزداد`; } },
    { title: '🌊 ضغط السائل والعمق',
      ins: [['r', 'السائل', 'sel', [['ماء', 1000], ['ماء مالح', 1030], ['زيت', 900], ['زئبق', 13600]]], ['h', 'العمق (m)', 0.5, 10, 0.5, 2]],
      out: v => `الضغط = ρ × g × h = ${v.r} × 10 × ${v.h} = <b>${(v.r * 10 * v.h / 1000).toFixed(1)} kPa</b>` },
    { title: '🔥 كمية الحرارة اللازمة للتسخين',
      ins: [['m', 'الكتلة (kg)', 0.5, 10, 0.5, 2], ['c', 'المادة', 'sel', [['ماء', 4200], ['ألمنيوم', 900], ['حديد', 450], ['نحاس', 390]]], ['t', 'ارتفاع الحرارة (°C)', 1, 100, 1, 10]],
      out: v => `Q = m × c × ΔT = ${v.m} × ${v.c} × ${v.t} = <b>${(v.m * v.c * v.t).toLocaleString()} J</b><br>جرّب تبديل المادة: أيها يسخن بأقل حرارة؟` }
  ];

  const css = 'display:block;margin:.5rem 0;font-size:.9rem';
  function sim(s) {
    const el = document.createElement('div');
    el.className = 'lab-stage';
    el.style.gridColumn = '1 / -1';
    el.innerHTML = '<h3 style="margin-bottom:.4rem">' + s.title + '</h3>' + s.ins.map(i => i[2] === 'sel'
      ? '<label style="' + css + '">' + i[1] + ': <select data-k="' + i[0] + '" style="padding:.3rem;border-radius:8px">' + i[3].map(o => '<option value="' + o[1] + '">' + o[0] + '</option>').join('') + '</select></label>'
      : '<label style="' + css + '">' + i[1] + ': <b data-v="' + i[0] + '">' + i[5] + '</b><input data-k="' + i[0] + '" type="range" min="' + i[2] + '" max="' + i[3] + '" step="' + i[4] + '" value="' + i[5] + '" style="width:100%"></label>'
    ).join('') + '<div class="formula-box" style="direction:rtl" data-out></div>';
    const run = () => {
      const v = {};
      el.querySelectorAll('[data-k]').forEach(x => {
        v[x.dataset.k] = +x.value;
        const b = el.querySelector('[data-v="' + x.dataset.k + '"]');
        if (b) b.textContent = x.value;
      });
      el.querySelector('[data-out]').innerHTML = s.out(v);
    };
    el.addEventListener('input', run);
    run();
    return el;
  }

  /* ===== ربط المحتوى بالصفحة ===== */
  const oLab = window.renderLabView, oRead = window.renderReaderView, oSwitch = window.switchMainView;

  window.renderLabView = function () {
    oLab();
    if (currentGradeKey === G) {
      const box = document.getElementById('labCardsContainer');
      SIMS.forEach(s => box.appendChild(sim(s)));
    }
  };

  window.g1Ch = function (k) { currentChapterIndex = k; window.renderReaderView(); };

  window.renderReaderView = function () {
    if (currentGradeKey !== G) return oRead();
    const g = gradesCatalog[G];
    const i = Math.min(currentChapterIndex, CH.length - 1), c = CH[i];
    document.getElementById('readerGradeLabel').textContent = g.name;
    document.getElementById('readerChaptersInfo').textContent = '(' + CH.length + ' فصول)';
    document.getElementById('btnBookMode').classList.toggle('is-active', currentReaderMode === 'book');
    document.getElementById('btnSummaryMode').classList.toggle('is-active', currentReaderMode === 'summary');

    const nav = '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">' + CH.map((x, k) =>
      '<button type="button" onclick="g1Ch(' + k + ')" style="padding:6px 14px;border-radius:999px;border:0;font-weight:800;cursor:pointer;' +
      (k === i ? 'background:#0f766e;color:#fff' : 'background:#e2e8f0;color:#0f172a') + '">ف' + (k + 1) + '</button>').join('') + '</div>';
    const banner = '<div class="chapter-banner"><strong>' + c.t + '</strong></div>';
    const lawsHtml = '<div class="def-callout" style="border-right-color:#1d4ed8;background:#eff6ff"><strong>القوانين:</strong>' +
      c.laws.map(l => '<div style="margin-top:.5rem"><b>' + l[0] + ':</b> ' + l[1] + '<br><small>' + l[2] + '</small></div>').join('') + '</div>';

    let body;
    if (currentReaderMode === 'book') {
      body = c.lessons.map((l, k) => '<div class="def-callout"><strong>الدرس ' + (k + 1) + ': ' + l[0] + '</strong><br>' + l[1] + '</div>').join('') +
        lawsHtml +
        '<div class="def-callout" style="background:#fffbeb;border-right-color:#d97706"><strong>مثال محلول:</strong><br>' + c.ex[0] + '<br><b>الحل:</b> ' + c.ex[1] + '</div>' +
        '<strong>أسئلة الفصل</strong>' + c.q.map(q => '<details style="margin:.5rem 0"><summary style="cursor:pointer">' + q[0] + '</summary><p style="padding:.4rem 0;color:#0f766e"><b>الجواب:</b> ' + q[1] + '</p></details>').join('');
    } else {
      body = '<div class="def-callout"><strong>الخلاصة:</strong><ul style="padding-right:1.2rem;margin-top:.3rem">' +
        c.lessons.map(l => '<li><b>' + l[0] + ':</b> ' + l[1].split('.')[0] + '.</li>').join('') + '</ul></div>' + lawsHtml;
    }
    document.getElementById('readerSheet').innerHTML = nav + banner + body;
    typesetSafe();
  };

  const F = document.querySelector('#view-formulas .cards-stack');
  const ORIG_LAWS = F ? F.innerHTML : '';
  window.switchMainView = function (v) {
    oSwitch(v);
    if (v === 'formulas' && F) {
      F.innerHTML = currentGradeKey === G
        ? CH.map(c => c.laws.map((l, k) =>
            '<article class="lesson-card is-free"><div class="lesson-top"><span class="code-tag">' + c.t.split(':')[0] + '</span><span class="free-tag">أساسي</span></div><h4>' + l[0] + '</h4><p>' + l[2] + '</p><div class="formula-box">' + l[1] + '</div></article>').join('')).join('')
        : ORIG_LAWS;
      typesetSafe();
    }
  };
})();
