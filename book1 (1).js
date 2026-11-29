/* كتاب الأول المتوسط - الفصل الأول: خواص المادة (تصميم ملون + اسم المدرس + حفظ PDF) */
(function () {
  const prev = window.renderReaderView;
  const NAME = 'الأستاذ امير الخاقاني', TEL = '07818761812', TG = '@Taech_ameer';

  /* ===== أنماط الطباعة (حفظ PDF) ===== */
  const st = document.createElement('style');
  st.textContent = '@page{margin:10mm}@media print{.topbar,.hero-banner,.footer-shell,.reader-toolbar,#view-home,#view-lab,#view-formulas,.no-print{display:none!important}' +
    'body{background:#fff!important}.container{padding:0!important;max-width:none!important}.book-sheet{box-shadow:none!important;border-radius:0!important;border-top:0!important}' +
    '*{-webkit-print-color-adjust:exact;print-color-adjust:exact}}';
  document.head.appendChild(st);
  window.addEventListener('beforeprint', () => document.querySelectorAll('#readerSheet details').forEach(d => { d.open = true; }));

  /* ===== مكوّنات التصميم ===== */
  const sec = (n, t, c) => '<div style="background:linear-gradient(135deg,' + c[0] + ',' + c[1] + ');color:#fff;border-radius:12px;padding:.6rem .9rem;margin:1.1rem 0 .5rem;display:flex;gap:.6rem;align-items:center"><span style="background:#fff;color:' + c[0] + ';border-radius:8px;padding:.05rem .55rem;font-weight:900">' + n + '</span><strong>' + t + '</strong></div>';
  const def = (h, b) => '<div style="border-right:5px solid #0d9488;background:#f0fdfa;border-radius:10px;padding:.7rem .85rem;margin:.6rem 0"><div style="color:#0f766e;font-weight:900">📘 ' + h + '</div>' + b + '</div>';
  const law = (n, f, d) => '<div style="background:linear-gradient(135deg,#1e3a8a,#6d28d9);color:#fff;border-radius:14px;padding:.7rem;margin:.6rem 0;text-align:center"><div style="display:inline-block;background:#fbbf24;color:#451a03;font-weight:900;font-size:.78rem;padding:.1rem .7rem;border-radius:999px">⚖️ قانون: ' + n + '</div><div dir="ltr" style="font-size:1.5rem;font-weight:900;margin:.4rem 0;color:#fde68a">' + f + '</div>' + (d ? '<div style="font-size:.82rem;opacity:.92">' + d + '</div>' : '') + '</div>';
  const note = b => '<div style="border-right:5px solid #e11d48;background:#fff1f2;border-radius:10px;padding:.6rem .85rem;margin:.6rem 0"><b style="color:#be123c">💡 تذكّر:</b> ' + b + '</div>';
  const ex = (q, a) => '<div style="border-right:5px solid #d97706;background:#fffbeb;border-radius:10px;padding:.7rem .85rem;margin:.6rem 0"><div style="color:#b45309;font-weight:900">✏️ مثال محلول</div>' + q + '<div style="margin-top:.3rem;color:#166534"><b>الحل:</b> ' + a + '</div></div>';
  const steps = a => '<div style="margin:.4rem 0">' + a.map((s, i) => '<div style="display:flex;gap:.5rem;margin:.3rem 0"><span style="flex:0 0 1.6rem;height:1.6rem;border-radius:50%;background:#7c3aed;color:#fff;text-align:center;font-weight:900;line-height:1.6rem">' + (i + 1) + '</span><span>' + s + '</span></div>').join('') + '</div>';
  const table = (head, rows, c) => '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;margin:.5rem 0;font-size:.85rem;text-align:center"><tr>' +
    head.map(h => '<th style="background:' + c + ';color:#fff;padding:.4rem;border:1px solid #cbd5e1">' + h + '</th>').join('') + '</tr>' +
    rows.map((r, i) => '<tr style="background:' + (i % 2 ? '#f8fafc' : '#fff') + '">' + r.map(x => '<td style="padding:.4rem;border:1px solid #cbd5e1">' + x + '</td>').join('') + '</tr>').join('') + '</table></div>';

  window.g1q = function (b, ok) {
    b.style.background = ok ? '#bbf7d0' : '#fecaca';
    b.style.borderColor = ok ? '#16a34a' : '#dc2626';
    b.parentNode.querySelector('.fb').textContent = ok ? '✅ إجابة صحيحة' : '❌ حاول مرة أخرى';
  };
  const mcq = (q, o, r) => '<div style="margin:.7rem 0;padding:.6rem;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc"><b>' + q + '</b>' +
    o.map((x, i) => '<button type="button" onclick="g1q(this,' + (i === r) + ')" style="display:block;width:100%;text-align:right;margin-top:.4rem;padding:.45rem .7rem;border:1.5px solid #cbd5e1;border-radius:8px;background:#fff;color:#0f172a;font:inherit;cursor:pointer">' + x + '</button>').join('') + '<div class="fb" style="margin-top:.4rem;font-weight:800"></div></div>';
  const qa = (q, a) => '<details style="margin:.5rem 0"><summary style="cursor:pointer"><b>' + q + '</b></summary><p style="padding:.4rem 0;color:#0f766e"><b>الجواب:</b> ' + a + '</p></details>';

  const head = sub => '<div style="background:linear-gradient(135deg,#0f172a,#1e3a8a);color:#fff;border-radius:12px;padding:.7rem .9rem;margin-bottom:.8rem;display:flex;justify-content:space-between;align-items:center;gap:.5rem;flex-wrap:wrap">' +
    '<div><div style="font-weight:900">🎓 ' + NAME + '</div><div style="font-size:.78rem;opacity:.85">مدرس الفيزياء — مكتبتي التعليمية</div></div><div style="font-size:.8rem">الأول المتوسط • ' + sub + '</div></div>';
  const foot = '<div style="margin-top:1.2rem;border:2px dashed #0f766e;border-radius:12px;padding:.7rem;text-align:center"><b>🎓 ' + NAME + '</b><br><span dir="ltr">' + TEL + ' • ' + TG + '</span><br><small>بالتوفيق للجميع 🌟</small></div>';
  const pdf = '<div class="no-print" style="margin-bottom:.7rem"><button type="button" onclick="window.print()" style="width:100%;padding:.6rem 1rem;border:0;border-radius:10px;background:#0f766e;color:#fff;font:inherit;font-weight:800;cursor:pointer">📄 حفظ الفصل كملف PDF</button><div style="font-size:.75rem;color:#64748b;text-align:center;margin-top:.25rem">من نافذة الطباعة اختر «حفظ كملف PDF»</div></div>';

  const G1 = ['#0f766e', '#14b8a6'], G2 = ['#1d4ed8', '#38bdf8'], G3 = ['#6d28d9', '#a78bfa'], G4 = ['#be123c', '#fb923c'];

  const BOOK =
    sec('1-1', 'المادة وحالاتها', G1) +
    def('المادة', 'هي كل ما له كتلة ويشغل حيزاً من الفراغ، مثل الماء والهواء والحديد والخشب. وتوجد في الطبيعة بثلاث حالات:') +
    table(['الحالة', 'الشكل', 'الحجم', 'مثال'], [['صلبة', 'ثابت', 'ثابت', 'الحديد'], ['سائلة', 'يأخذ شكل الإناء', 'ثابت', 'الماء'], ['غازية', 'يأخذ شكل الإناء', 'يملأ الإناء كله', 'الهواء']], '#0f766e') +

    sec('1-2', 'الكتلة والحجم', G2) +
    def('الكتلة', 'مقدار ما في الجسم من مادة. لا تتغير بتغير المكان، فكتلة جسم على الأرض هي نفسها على القمر. تقاس بالميزان، ووحدتها الكيلوغرام (kg) أو الغرام (g).') +
    def('الحجم', 'مقدار الحيز الذي يشغله الجسم. وحدته المتر المكعب (m³) أو السنتيمتر المكعب (cm³). ويقاس حجم السوائل بالمخبار المدرج بوحدة اللتر (L) أو الملليلتر (mL).') +
    note('1 kg = 1000 g &nbsp;،&nbsp; 1 L = 1000 mL &nbsp;،&nbsp; 1 mL = 1 cm³') +

    sec('1-3', 'قياس الحجم', G3) +
    def('أولاً: الجسم المنتظم', 'كالمكعب ومتوازي المستطيلات، نحسب حجمه من أبعاده:') +
    law('حجم الجسم المنتظم', '$V=L\\times W\\times H$', 'الطول × العرض × الارتفاع') +
    ex('متوازي مستطيلات أبعاده 5 cm و4 cm و3 cm. ما حجمه؟', 'V = 5 × 4 × 3 = <b>60 cm³</b>') +
    def('ثانياً: الجسم غير المنتظم (طريقة الإزاحة)', steps(['نضع ماءً في مخبار مدرج ونقرأ حجمه V₁.', 'نغمر الجسم بالكامل في الماء فيرتفع المستوى، ونقرأ V₂.', 'حجم الجسم هو الفرق بين القراءتين.'])) +
    law('حجم الجسم بالإزاحة', '$V=V_2-V_1$', 'ويقاس بوحدة mL أو cm³') +
    ex('مخبار فيه 50 mL ماء، وبعد غمر حجر صار المستوى 68 mL. ما حجم الحجر؟', 'V = V₂ − V₁ = 68 − 50 = <b>18 mL = 18 cm³</b>') +

    sec('1-4', 'الكثافة', G4) +
    def('الكثافة', 'هي كتلة وحدة الحجم من المادة. وهي صفة مميزة للمادة: فقطعة صغيرة من الحديد وقطعة كبيرة منه لهما الكثافة نفسها.') +
    law('الكثافة', '$\\rho=\\dfrac{m}{V}$', 'ρ الكثافة، m الكتلة، V الحجم') +
    law('الكتلة', '$m=\\rho\\times V$', 'لإيجاد الكتلة') +
    law('الحجم', '$V=\\dfrac{m}{\\rho}$', 'لإيجاد الحجم') +
    note('وحدة الكثافة g/cm³ أو kg/m³ ، وكل 1 g/cm³ = 1000 kg/m³') +
    '<strong>كثافة بعض المواد (تقريبية):</strong>' +
    table(['المادة', 'الكثافة (g/cm³)', 'في الماء'], [['خشب الصنوبر', '0.5', '⬆️ يطفو'], ['الثلج', '0.92', '⬆️ يطفو'], ['الماء', '1.00', '—'], ['الألمنيوم', '2.7', '⬇️ يغوص'], ['الحديد', '7.8', '⬇️ يغوص'], ['النحاس', '8.9', '⬇️ يغوص'], ['الزئبق', '13.6', '⬇️ يغوص']], '#be123c') +
    def('الطفو والغوص', 'قارن كثافة الجسم بكثافة الماء (1 g/cm³):<br>⬆️ إذا كانت أقل من 1 فالجسم <b>يطفو</b>.<br>⬇️ إذا كانت أكبر من 1 فالجسم <b>يغوص</b>.') +
    ex('كتلة قطعة حديد 156 g وحجمها 20 cm³. ما كثافتها؟', 'ρ = m ÷ V = 156 ÷ 20 = <b>7.8 g/cm³</b>') +
    ex('قطعة ألمنيوم كتلتها 270 g وكثافتها 2.7 g/cm³. ما حجمها؟', 'V = m ÷ ρ = 270 ÷ 2.7 = <b>100 cm³</b>') +
    ex('قطعة ثلج حجمها 50 cm³ وكثافتها 0.92 g/cm³. ما كتلتها؟', 'm = ρ × V = 0.92 × 50 = <b>46 g</b>') +
    '<button type="button" class="no-print" onclick="currentChapterIndex=0;switchMainView(\'lab\')" style="margin:.8rem 0;padding:.6rem 1rem;border:0;border-radius:10px;background:#7c3aed;color:#fff;font:inherit;font-weight:800;cursor:pointer;width:100%">🧪 جرّب تجارب هذا الفصل في المختبر</button>' +

    sec('❓', 'أسئلة الفصل الأول', ['#334155', '#64748b']) +
    mcq('وحدة قياس الكتلة في النظام الدولي هي:', ['الغرام (g)', 'الكيلوغرام (kg)', 'اللتر (L)', 'النيوتن (N)'], 1) +
    mcq('جسم كثافته 0.8 g/cm³ عند وضعه في الماء:', ['يغوص', 'يطفو', 'يبقى معلقاً في منتصف الماء'], 1) +
    mcq('اللتر الواحد (1 L) يساوي:', ['100 mL', '10 mL', '1000 mL'], 2) +
    mcq('الجهاز المستخدم لقياس حجم السوائل هو:', ['الميزان', 'المخبار المدرج', 'المحرار'], 1) +
    qa('هل تتغير كتلة جسم عند نقله من الأرض إلى القمر؟', 'لا، الكتلة ثابتة لا تتغير بتغير المكان.') +
    qa('ما الفرق بين الجسم المنتظم وغير المنتظم عند قياس الحجم؟', 'المنتظم نحسب حجمه من أبعاده (الطول × العرض × الارتفاع)، وغير المنتظم نقيس حجمه بالإزاحة في المخبار المدرج.') +
    qa('كتلة جسم 90 g وحجمه 30 cm³. احسب كثافته، وهل يطفو على الماء؟', 'ρ = 90 ÷ 30 = 3 g/cm³ وهي أكبر من 1، فالجسم يغوص.') +
    qa('كثافة الزيت 0.9 g/cm³. أيهما يعلو الآخر عند خلطه بالماء؟', 'الزيت يعلو الماء لأن كثافته أقل.');

  /* ملخص الفصل الأول كاملاً */
  const SUMMARY =
    sec('📝', 'ملخص الفصل الأول: خواص المادة', ['#0f766e', '#6d28d9']) +
    def('المادة وحالاتها', 'المادة كل ما له كتلة ويشغل حيزاً. حالاتها: صلبة (شكل وحجم ثابتان)، سائلة (حجم ثابت وشكل الإناء)، غازية (تملأ الإناء).') +
    def('الكتلة والحجم', 'الكتلة مقدار المادة (kg، g) وتقاس بالميزان وهي ثابتة في كل مكان. الحجم هو الحيز الذي يشغله الجسم (m³، cm³، L، mL).') +
    note('1 kg = 1000 g &nbsp;،&nbsp; 1 L = 1000 mL &nbsp;،&nbsp; 1 mL = 1 cm³') +
    law('حجم الجسم المنتظم', '$V=L\\times W\\times H$', '') +
    law('حجم الجسم غير المنتظم (الإزاحة)', '$V=V_2-V_1$', '') +
    law('الكثافة', '$\\rho=\\dfrac{m}{V}$', 'وحدتها g/cm³ وكثافة الماء 1 g/cm³') +
    def('الطفو والغوص', '⬆️ ρ أقل من 1: يطفو في الماء.<br>⬇️ ρ أكبر من 1: يغوص في الماء.') +
    def('الكثافة صفة مميزة', 'لا تتغير بتغير كمية المادة: قطعة صغيرة وكبيرة من الحديد لهما الكثافة نفسها (7.8 g/cm³).');

  window.renderReaderView = function () {
    if (currentGradeKey !== 'g1m' || currentChapterIndex !== 0) return prev();
    const g = gradesCatalog.g1m, book = currentReaderMode === 'book';
    document.getElementById('readerGradeLabel').textContent = g.name;
    document.getElementById('readerChaptersInfo').textContent = '(5 فصول)';
    document.getElementById('btnBookMode').classList.toggle('is-active', book);
    document.getElementById('btnSummaryMode').classList.toggle('is-active', !book);
    const nav = '<div class="no-print" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">' + [0, 1, 2, 3, 4].map(k =>
      '<button type="button" onclick="g1Ch(' + k + ')" style="padding:6px 14px;border-radius:999px;border:0;font-weight:800;cursor:pointer;' +
      (k === 0 ? 'background:#0f766e;color:#fff' : 'background:#e2e8f0;color:#0f172a') + '">ف' + (k + 1) + '</button>').join('') + '</div>';
    document.getElementById('readerSheet').innerHTML = nav + pdf + head(book ? 'الفصل الأول: خواص المادة' : 'ملخص الفصل الأول') + (book ? BOOK : SUMMARY) + foot;
    typesetSafe();
  };
})();
