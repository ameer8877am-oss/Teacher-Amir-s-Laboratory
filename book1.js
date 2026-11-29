/* كتاب الأول المتوسط - الفصل الأول: خواص المادة (شرح مفصل بصياغة خاصة) */
(function () {
  const prev = window.renderReaderView;
  const TB = 'width:100%;border-collapse:collapse;margin:.5rem 0;font-size:.85rem;text-align:center';
  const TH = 'background:#0f766e;color:#fff;padding:.4rem;border:1px solid #cbd5e1';
  const TD = 'padding:.4rem;border:1px solid #cbd5e1';
  const table = (head, rows) => '<div style="overflow-x:auto"><table style="' + TB + '"><tr>' + head.map(h => '<th style="' + TH + '">' + h + '</th>').join('') + '</tr>' +
    rows.map(r => '<tr>' + r.map(c => '<td style="' + TD + '">' + c + '</td>').join('') + '</tr>').join('') + '</table></div>';
  const box = (h, b, c) => '<div class="def-callout"' + (c ? ' style="border-right-color:' + c[0] + ';background:' + c[1] + '"' : '') + '><strong>' + h + '</strong><br>' + b + '</div>';
  const BLUE = ['#1d4ed8', '#eff6ff'], AMB = ['#d97706', '#fffbeb'];
  const law = (n, f, d) => '<div style="margin-top:.4rem"><b>' + n + ':</b> ' + f + '<br><small>' + d + '</small></div>';
  const ex = (q, a) => box('مثال محلول', q + '<br><b>الحل:</b> ' + a, AMB);
  const sec = t => '<div class="chapter-banner" style="background:#0f766e;margin-top:1rem"><strong>' + t + '</strong></div>';

  /* سؤال اختيار من متعدد: الضغط على الإجابة يلوّنها */
  window.g1q = function (b, ok) {
    b.style.background = ok ? '#bbf7d0' : '#fecaca';
    b.style.borderColor = ok ? '#16a34a' : '#dc2626';
    b.parentNode.querySelector('.fb').textContent = ok ? '✅ إجابة صحيحة' : '❌ حاول مرة أخرى';
  };
  const mcq = (q, opts, right) => '<div style="margin:.7rem 0;padding:.6rem;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc"><b>' + q + '</b>' +
    opts.map((o, i) => '<button type="button" onclick="g1q(this,' + (i === right) + ')" style="display:block;width:100%;text-align:right;margin-top:.4rem;padding:.45rem .7rem;border:1.5px solid #cbd5e1;border-radius:8px;background:#fff;color:#0f172a;font:inherit;cursor:pointer">' + o + '</button>').join('') +
    '<div class="fb" style="margin-top:.4rem;font-weight:800"></div></div>';
  const qa = (q, a) => '<details style="margin:.5rem 0"><summary style="cursor:pointer"><b>' + q + '</b></summary><p style="padding:.4rem 0;color:#0f766e"><b>الجواب:</b> ' + a + '</p></details>';

  const BOOK =
    sec('1-1 المادة وحالاتها') +
    box('المادة', 'هي كل ما له كتلة ويشغل حيزاً من الفراغ، مثل الماء والهواء والحديد والخشب. وتوجد المادة في الطبيعة بثلاث حالات:') +
    table(['الحالة', 'الشكل', 'الحجم', 'مثال'], [['صلبة', 'ثابت', 'ثابت', 'الحديد'], ['سائلة', 'يأخذ شكل الإناء', 'ثابت', 'الماء'], ['غازية', 'يأخذ شكل الإناء', 'يملأ الإناء كله', 'الهواء']]) +

    sec('1-2 الكتلة والحجم') +
    box('الكتلة', 'مقدار ما في الجسم من مادة. لا تتغير بتغير المكان، فكتلة جسم على الأرض هي نفسها على القمر. تقاس بالميزان، ووحدتها الكيلوغرام (kg) أو الغرام (g).') +
    box('الحجم', 'مقدار الحيز الذي يشغله الجسم. وحدته المتر المكعب (m³) أو السنتيمتر المكعب (cm³). ويقاس حجم السوائل بالمخبار المدرج بوحدة اللتر (L) أو الملليلتر (mL).') +
    box('تحويلات مهمة', '1 kg = 1000 g ، 1 L = 1000 mL ، 1 mL = 1 cm³', BLUE) +

    sec('1-3 قياس الحجم') +
    box('أولاً: الجسم المنتظم', 'كالمكعب ومتوازي المستطيلات، نحسب حجمه بقانون:' + law('الحجم', '$V=L\\times W\\times H$', 'الطول × العرض × الارتفاع'), BLUE) +
    ex('متوازي مستطيلات أبعاده 5 cm و4 cm و3 cm. ما حجمه؟', 'V = 5 × 4 × 3 = 60 cm³') +
    box('ثانياً: الجسم غير المنتظم (طريقة الإزاحة)', '١) نضع ماءً في مخبار مدرج ونقرأ حجمه V₁.<br>٢) نغمر الجسم بالكامل في الماء فيرتفع المستوى، ونقرأ V₂.<br>٣) حجم الجسم يساوي الفرق بين القراءتين.' + law('حجم الجسم', '$V=V_2-V_1$', 'ويقاس بوحدة mL أو cm³'), BLUE) +
    ex('مخبار فيه 50 mL ماء، وبعد غمر حجر صار المستوى 68 mL. ما حجم الحجر؟', 'V = V₂ − V₁ = 68 − 50 = 18 mL = 18 cm³') +

    sec('1-4 الكثافة') +
    box('الكثافة', 'هي كتلة وحدة الحجم من المادة. وهي صفة مميزة للمادة: فقطعة صغيرة من الحديد وقطعة كبيرة منه لهما الكثافة نفسها.' +
      law('قانون الكثافة', '$\\rho=\\dfrac{m}{V}$', 'ρ الكثافة، m الكتلة، V الحجم') +
      law('الكتلة', '$m=\\rho\\times V$', 'تُستخدم لإيجاد الكتلة') +
      law('الحجم', '$V=\\dfrac{m}{\\rho}$', 'يُستخدم لإيجاد الحجم') +
      '<br>الوحدة: g/cm³ أو kg/m³ ، وكل 1 g/cm³ = 1000 kg/m³', BLUE) +
    '<strong>كثافة بعض المواد (تقريبية):</strong>' +
    table(['المادة', 'الكثافة (g/cm³)', 'في الماء'], [['خشب الصنوبر', '0.5', 'يطفو'], ['الثلج', '0.92', 'يطفو'], ['الماء', '1.00', '—'], ['الألمنيوم', '2.7', 'يغوص'], ['الحديد', '7.8', 'يغوص'], ['النحاس', '8.9', 'يغوص'], ['الزئبق', '13.6', 'يغوص']]) +
    box('الطفو والغوص', 'قارن كثافة الجسم بكثافة الماء (1 g/cm³):<br>• إذا كانت كثافته أقل من 1 فإنه <b>يطفو</b>.<br>• إذا كانت أكبر من 1 فإنه <b>يغوص</b>.') +
    ex('كتلة قطعة حديد 156 g وحجمها 20 cm³. ما كثافتها؟', 'ρ = m ÷ V = 156 ÷ 20 = 7.8 g/cm³') +
    ex('قطعة ألمنيوم كتلتها 270 g وكثافة الألمنيوم 2.7 g/cm³. ما حجمها؟', 'V = m ÷ ρ = 270 ÷ 2.7 = 100 cm³') +
    ex('قطعة ثلج حجمها 50 cm³ وكثافتها 0.92 g/cm³. ما كتلتها؟', 'm = ρ × V = 0.92 × 50 = 46 g') +
    '<button type="button" onclick="currentChapterIndex=0;switchMainView(\'lab\')" style="margin:.8rem 0;padding:.6rem 1rem;border:0;border-radius:10px;background:#7c3aed;color:#fff;font:inherit;font-weight:800;cursor:pointer;width:100%">🧪 جرّب تجارب هذا الفصل في المختبر</button>' +

    sec('أسئلة الفصل الأول') +
    mcq('وحدة قياس الكتلة في النظام الدولي هي:', ['الغرام (g)', 'الكيلوغرام (kg)', 'اللتر (L)', 'النيوتن (N)'], 1) +
    mcq('جسم كثافته 0.8 g/cm³ عند وضعه في الماء:', ['يغوص', 'يطفو', 'يبقى معلقاً في منتصف الماء'], 1) +
    mcq('اللتر الواحد (1 L) يساوي:', ['100 mL', '10 mL', '1000 mL'], 2) +
    mcq('الجهاز المستخدم لقياس حجم السوائل هو:', ['الميزان', 'المخبار المدرج', 'المحرار'], 1) +
    qa('هل تتغير كتلة جسم عند نقله من الأرض إلى القمر؟', 'لا، الكتلة ثابتة لا تتغير بتغير المكان.') +
    qa('ما الفرق بين الجسم المنتظم وغير المنتظم عند قياس الحجم؟', 'المنتظم نحسب حجمه بقانون الأبعاد (الطول × العرض × الارتفاع)، وغير المنتظم نقيس حجمه بطريقة الإزاحة في المخبار المدرج.') +
    qa('كتلة جسم 90 g وحجمه 30 cm³. احسب كثافته، وهل يطفو على الماء؟', 'ρ = 90 ÷ 30 = 3 g/cm³ وهي أكبر من 1، فالجسم يغوص.') +
    qa('كثافة الزيت 0.9 g/cm³. أيهما يعلو الآخر عند خلطه بالماء؟', 'الزيت يعلو الماء لأن كثافته أقل.');

  const SUMMARY =
    box('المادة', 'كل ما له كتلة ويشغل حيزاً، وحالاتها: صلبة وسائلة وغازية.') +
    box('الكتلة والحجم', 'الكتلة مقدار المادة (kg، g) وتقاس بالميزان. الحجم الحيز الذي يشغله الجسم (m³، cm³، L، mL).') +
    box('تحويلات', '1 kg = 1000 g ، 1 L = 1000 mL ، 1 mL = 1 cm³', BLUE) +
    box('القوانين', law('حجم المنتظم', '$V=L\\times W\\times H$', '') + law('حجم غير منتظم', '$V=V_2-V_1$', '') + law('الكثافة', '$\\rho=\\dfrac{m}{V}$', 'وكثافة الماء 1 g/cm³'), BLUE) +
    box('الطفو والغوص', 'ρ أقل من 1: يطفو. ρ أكبر من 1: يغوص.', AMB);

  window.renderReaderView = function () {
    if (currentGradeKey !== 'g1m' || currentChapterIndex !== 0) return prev();
    const g = gradesCatalog.g1m, book = currentReaderMode === 'book';
    document.getElementById('readerGradeLabel').textContent = g.name;
    document.getElementById('readerChaptersInfo').textContent = '(5 فصول)';
    document.getElementById('btnBookMode').classList.toggle('is-active', book);
    document.getElementById('btnSummaryMode').classList.toggle('is-active', !book);
    const nav = '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">' + [0, 1, 2, 3, 4].map(k =>
      '<button type="button" onclick="g1Ch(' + k + ')" style="padding:6px 14px;border-radius:999px;border:0;font-weight:800;cursor:pointer;' +
      (k === 0 ? 'background:#0f766e;color:#fff' : 'background:#e2e8f0;color:#0f172a') + '">ف' + (k + 1) + '</button>').join('') + '</div>';
    document.getElementById('readerSheet').innerHTML = nav +
      '<div class="book-sheet-header"><span>مكتبتي التعليمية — ' + g.name + '</span><span>' + (book ? 'الكتاب' : 'الملخص') + '</span></div>' +
      '<div class="chapter-banner"><strong>الفصل 1: خواص المادة</strong></div>' + (book ? BOOK : SUMMARY);
    typesetSafe();
  };
})();
