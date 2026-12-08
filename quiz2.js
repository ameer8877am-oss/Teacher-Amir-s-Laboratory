/* اختبارات الثاني المتوسط: اختبار لكل فصل (10 أسئلة) + اختبار شامل (24 سؤالاً) */
(function () {
  const prevR = window.renderReaderView;
  const $ = h => { const d = document.createElement('div'); d.innerHTML = h; return d.firstElementChild; };

  /* السؤال: [نص، [الخيارات]، رقم الإجابة الصحيحة، التفسير] */
  const BANK = [
    [ /* الفصل 1: الحركة */
      ['أي مما يلي كمية مقدارية؟', ['الإزاحة', 'السرعة', 'المسافة', 'التعجيل'], 2, 'المسافة لها مقدار ووحدة فقط.'],
      ['أي مما يلي كمية اتجاهية؟', ['الزمن', 'الكتلة', 'القوة', 'الانطلاق'], 2, 'القوة لها مقدار واتجاه.'],
      ['3 km تساوي:', ['300 m', '3000 m', '30 m', '0.3 m'], 1, '3 × 1000 = 3000 m.'],
      ['250 mm بالمتر تساوي:', ['25 m', '2.5 m', '0.25 m', '0.025 m'], 2, '250 ÷ 1000 = 0.25 m.'],
      ['حركة عجلة الدراجة حول محورها حركة:', ['انتقالية', 'دورانية', 'اهتزازية'], 1, 'يدور الجسم حول محور فهي دورانية.'],
      ['مشى طالب 6 m شرقاً ثم 8 m شمالاً. إزاحته:', ['14 m', '10 m', '2 m', '48 m'], 1, 'الإزاحة = √(6² + 8²) = 10 m.'],
      ['قطعت سيارة 150 km في 3 h. انطلاقها المتوسط:', ['50 km/h', '450 km/h', '153 km/h'], 0, 'v = 150 ÷ 3 = 50 km/h.'],
      ['36 km/h تساوي بوحدة m/s:', ['10 m/s', '36 m/s', '3.6 m/s', '100 m/s'], 0, '36 ÷ 3.6 = 10 m/s.'],
      ['زادت سرعة جسم من 5 إلى 25 m/s خلال 4 s. تعجيله:', ['5 m/s²', '20 m/s²', '7.5 m/s²', '0.2 m/s²'], 0, 'a = (25 − 5) ÷ 4 = 5 m/s².'],
      ['أقصر بعد بين نقطتي البداية والنهاية مع الاتجاه يسمى:', ['المسافة', 'الإزاحة', 'الانطلاق'], 1, 'هذا تعريف الإزاحة.']
    ],
    [ /* الفصل 2: قوانين الحركة */
      ['يسمى قانون نيوتن الأول قانون:', ['الجاذبية', 'القصور الذاتي', 'الفعل ورد الفعل'], 1, 'الجسم يقاوم تغير حالته الحركية.'],
      ['يزداد القصور الذاتي للجسم بزيادة:', ['سرعته', 'كتلته', 'الزمن'], 1, 'كلما زادت الكتلة زاد القصور الذاتي.'],
      ['القوة اللازمة لإكساب كتلة 6 kg تعجيلاً 3 m/s²:', ['2 N', '9 N', '18 N', '0.5 N'], 2, 'F = 6 × 3 = 18 N.'],
      ['تعجيل جسم كتلته 4 kg أثرت فيه قوة 20 N:', ['80 m/s²', '5 m/s²', '0.2 m/s²', '24 m/s²'], 1, 'a = 20 ÷ 4 = 5 m/s².'],
      ['النيوتن (N) يكافئ:', ['kg·m/s²', 'kg/m', 'm/s²'], 0, '1 N = 1 kg·m/s².'],
      ['في القانون الثالث لنيوتن، قوة الفعل ورد الفعل:', ['تؤثران في الجسم نفسه', 'متساويتان ومتعاكستان وتؤثران في جسمين', 'مختلفتان في المقدار'], 1, 'لكل فعل رد فعل مساوٍ له ومعاكس، على جسمين مختلفين.'],
      ['سرعة جسم سقط سقوطاً حراً 4 s (g = 10):', ['40 m/s', '14 m/s', '2.5 m/s'], 0, 'v = g t = 10 × 4 = 40 m/s.'],
      ['المسافة التي يقطعها جسم في 2 s سقوطاً حراً (g = 10):', ['10 m', '20 m', '40 m'], 1, 'h = ½ × 10 × 4 = 20 m.'],
      ['في الفراغ تصل الريشة والحجر إلى الأرض:', ['معاً', 'الحجر أولاً', 'الريشة أولاً'], 0, 'لا توجد مقاومة هواء فيسقطان بالتعجيل نفسه.'],
      ['وزن جسم كتلته 3 kg على الأرض (g = 10):', ['3 N', '13 N', '30 N'], 2, 'W = 3 × 10 = 30 N.']
    ],
    [ /* الفصل 3: الشغل والقدرة والطاقة */
      ['وحدة الشغل:', ['الواط', 'الجول', 'النيوتن'], 1, 'يقاس الشغل بالجول (J).'],
      ['قوة 20 N حرّكت جسماً 5 m بنفس اتجاهها. الشغل:', ['4 J', '100 J', '25 J'], 1, 'W = 20 × 5 = 100 J.'],
      ['1 kW تساوي:', ['10 W', '100 W', '1000 W'], 2, 'الكيلو يعني ألفاً.'],
      ['قدرة آلة تنجز 800 J في 20 s:', ['16000 W', '40 W', '780 W'], 1, 'P = 800 ÷ 20 = 40 W.'],
      ['الطاقة الحركية لجسم كتلته 4 kg وسرعته 5 m/s:', ['50 J', '100 J', '20 J'], 0, 'KE = ½ × 4 × 25 = 50 J.'],
      ['الطاقة الكامنة لجسم كتلته 2 kg على ارتفاع 3 m (g = 10):', ['6 J', '60 J', '23 J'], 1, 'PE = 2 × 10 × 3 = 60 J.'],
      ['لا يُنجَز شغل إذا كانت القوة:', ['عمودية على اتجاه الحركة', 'كبيرة', 'ثابتة'], 0, 'يلزم أن تكون القوة بمركّبة في اتجاه الإزاحة.'],
      ['ينص قانون حفظ الطاقة على أن الطاقة:', ['تفنى بالاحتكاك', 'لا تفنى ولا تُستحدث بل تتحول', 'تزداد دائماً'], 1, 'الطاقة تتحول من شكل إلى آخر.'],
      ['عند سقوط جسم تتحول طاقته:', ['الحركية إلى كامنة', 'الكامنة إلى حركية', 'الحرارية إلى كامنة'], 1, 'يقل الارتفاع وتزداد السرعة.'],
      ['1 W يساوي:', ['1 J/s', '1 N·s', '1 J·s'], 0, 'الواط جول في الثانية.']
    ],
    [ /* الفصل 4: الآلات البسيطة */
      ['شرط اتزان العتلة:', ['F × d_F = R × d_R', 'F = R دائماً', 'd_F = d_R دائماً'], 0, 'حاصل ضرب الجهد في ذراعه = حاصل ضرب المقاومة في ذراعها.'],
      ['عتلة جهدها 20 N وذراعه 3 m، وذراع المقاومة 1 m. المقاومة:', ['60 N', '6.7 N', '23 N'], 0, 'R = (20 × 3) ÷ 1 = 60 N.'],
      ['الفائدة الميكانيكية لسطح مائل طوله 8 m وارتفاعه 2 m:', ['4', '16', '0.25'], 0, 'MA = L ÷ h = 8 ÷ 2 = 4.'],
      ['الملقط عتلة من الصنف:', ['الأول', 'الثاني', 'الثالث'], 2, 'الجهد بين الارتكاز والمقاومة.'],
      ['عربة اليد عتلة من الصنف:', ['الأول', 'الثاني', 'الثالث'], 1, 'المقاومة بين الارتكاز والجهد.'],
      ['البكرة الثابتة:', ['تضاعف القوة', 'تغير اتجاه القوة فقط', 'تقلل المسافة'], 1, 'فائدتها الميكانيكية 1.'],
      ['الفائدة الميكانيكية للبكرة المتحركة:', ['1', '2', '4'], 1, 'تضاعف القوة مرتين.'],
      ['بذلت آلة شغلاً 200 J وأنتجت 150 J. كفاءتها:', ['75%', '133%', '50%'], 0, 'η = (150 ÷ 200) × 100% = 75%.'],
      ['يتكون الإسفين من:', ['سطحين مائلين متصلين', 'عتلة', 'بكرتين'], 0, 'كالسكين والفأس.'],
      ['الآلات البسيطة:', ['لا توفر شغلاً', 'توفر شغلاً دائماً', 'تنتج طاقة'], 0, 'توفر قوة على حساب المسافة فقط.']
    ],
    [ /* الفصل 5: الحركة الموجية والصوت */
      ['موجة الصوت:', ['مستعرضة', 'طولية', 'كهرومغناطيسية'], 1, 'اهتزازها موازٍ لاتجاه انتشارها.'],
      ['موجة ترددها 20 Hz وطولها الموجي 5 m. سرعتها:', ['4 m/s', '100 m/s', '25 m/s'], 1, 'v = f λ = 20 × 5 = 100 m/s.'],
      ['الزمن الدوري لموجة ترددها 5 Hz:', ['5 s', '0.2 s', '25 s'], 1, 'T = 1 ÷ 5 = 0.2 s.'],
      ['لا ينتقل الصوت في:', ['الهواء', 'الماء', 'الفراغ'], 2, 'الصوت موجة ميكانيكية تحتاج وسطاً.'],
      ['حدة الصوت ترتبط بـ:', ['السعة', 'التردد', 'الوسط'], 1, 'التردد الأكبر صوت أحد.'],
      ['شدة الصوت ترتبط بـ:', ['السعة', 'التردد', 'الطول الموجي فقط'], 0, 'السعة الأكبر شدة أكبر.'],
      ['مجال سمع الإنسان تقريباً:', ['20 إلى 20000 Hz', '2 إلى 200 Hz', '20000 إلى 40000 Hz'], 0, 'خارج هذا المجال لا يسمع الإنسان.'],
      ['سُمع الصدى بعد 4 s (v = 340 m/s). بعد الحاجز:', ['680 m', '1360 m', '340 m'], 0, 'd = 340 × 4 ÷ 2 = 680 m.'],
      ['أقل زمن لسماع الصدى منفصلاً:', ['0.01 s', '0.1 s', '1 s'], 1, 'أقل من 0.1 s يختلط بالصوت الأصلي.'],
      ['ينتقل الصوت أسرع ما يكون في:', ['الهواء', 'الماء', 'الحديد'], 2, 'سرعته أكبر في الصلب.']
    ],
    [ /* الفصل 6: الضوء */
      ['أي مما يلي مصدر مضيء؟', ['القمر', 'الشمس', 'الكتاب'], 1, 'الشمس تُصدر الضوء بنفسها.'],
      ['سرعة الضوء في الفراغ تقريباً:', ['3 × 10⁸ m/s', '340 m/s', '3 × 10⁵ m/s'], 0, 'هي أكبر سرعة معروفة.'],
      ['الجسم الذي يسمح بمرور جزء من الضوء:', ['شفاف', 'شبه شفاف', 'معتم'], 1, 'مثل الزجاج المصنفر.'],
      ['زاوية سقوط شعاع 25°، فزاوية انعكاسه:', ['25°', '65°', '50°'], 0, 'زاوية الانعكاس = زاوية السقوط.'],
      ['جسم يبعد 2 m عن مرآة مستوية. بعد صورته عن المرآة:', ['1 m', '2 m', '4 m'], 1, 'بعد الصورة = بعد الجسم.'],
      ['الصورة في المرآة المستوية:', ['حقيقية', 'خيالية معتدلة', 'حقيقية مقلوبة'], 1, 'مساوية للجسم ومعكوسة جانبياً.'],
      ['ينكسر الضوء نحو العمود عند انتقاله:', ['من الماء إلى الهواء', 'من الهواء إلى الماء', 'في الوسط نفسه'], 1, 'من الأقل إلى الأكبر كثافة ضوئية.'],
      ['سرعة الضوء في وسط معامل انكساره 2 (c = 3 × 10⁸ m/s):', ['6 × 10⁸ m/s', '1.5 × 10⁸ m/s', '3 × 10⁸ m/s'], 1, 'v = c ÷ n = 1.5 × 10⁸ m/s.'],
      ['يحدث كسوف الشمس عندما:', ['يقع القمر بين الشمس والأرض', 'تقع الأرض بين الشمس والقمر', 'تقع الشمس بين الأرض والقمر'], 0, 'يحجب القمر ضوء الشمس عن جزء من الأرض.'],
      ['الانعكاس على سطح خشن يسمى:', ['منتظماً', 'منتشراً', 'كلياً'], 1, 'تتفرق الأشعة في اتجاهات كثيرة.']
    ]
  ];

  const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const forChapter = c => shuffle(BANK[c]);
  const forAll = () => { let s = []; BANK.forEach(b => { s = s.concat(shuffle(b).slice(0, 4)); }); return shuffle(s); };

  /* ===== النافذة المنبثقة ===== */
  function openModal(title, node) {
    const old = document.getElementById('expOv'); if (old) old.remove();
    const ov = $('<div id="expOv" style="position:fixed;inset:0;z-index:200;background:rgba(2,6,23,.82);display:flex;align-items:center;justify-content:center;padding:12px"><div style="width:100%;max-width:480px;max-height:94vh;overflow:auto;background:var(--bg-card);color:var(--text);border:1px solid var(--border);border-radius:20px">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;padding:12px 16px;background:linear-gradient(135deg,#2563eb,#6d28d9);color:#fff;position:sticky;top:0;z-index:2"><b data-t></b><button type="button" data-x style="width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.4);background:rgba(15,23,42,.35);color:#fff;font-size:1rem;cursor:pointer">✕</button></div><div data-b style="padding:14px"></div></div></div>');
    ov.querySelector('[data-t]').textContent = title; ov.querySelector('[data-b]').appendChild(node);
    const close = () => { ov.remove(); document.body.style.overflow = ''; };
    ov.querySelector('[data-x]').onclick = close; ov.onclick = e => { if (e.target === ov) close(); };
    ov._close = close; document.body.appendChild(ov); document.body.style.overflow = 'hidden';
  }

  /* ===== تشغيل الاختبار ===== */
  const OPT = 'display:block;width:100%;text-align:right;margin-top:.5rem;padding:.65rem .8rem;border:1.5px solid var(--border);border-radius:10px;background:var(--bg-card-2);color:var(--text);font:inherit;cursor:pointer;unicode-bidi:plaintext';
  const BIG = 'display:block;width:100%;margin-top:.7rem;padding:.7rem 1rem;border:0;border-radius:10px;color:#fff;font:inherit;font-weight:800;cursor:pointer';
  function runQuiz(title, getQs) {
    const box = document.createElement('div');
    const start = () => {
      const items = getQs().map(x => ({ q: x[0], o: shuffle(x[1].map((t, i) => ({ t, ok: i === x[2] }))), why: x[3] }));
      let i = 0, score = 0; const wrong = [];
      const show = () => {
        if (i >= items.length) return end();
        const it = items[i];
        box.innerHTML = '<div style="display:flex;justify-content:space-between;font-size:.85rem;color:var(--muted)"><span>سؤال ' + (i + 1) + ' من ' + items.length + '</span><span>الدرجة: ' + score + '</span></div>' +
          '<div style="height:8px;border-radius:99px;background:var(--bg-card-2);margin:.4rem 0 .8rem;overflow:hidden"><div style="height:100%;width:' + (i / items.length * 100) + '%;background:linear-gradient(90deg,#2563eb,#7c3aed)"></div></div>' +
          '<div style="font-weight:800;line-height:1.9;unicode-bidi:plaintext">' + it.q + '</div>' +
          it.o.map((o, k) => '<button type="button" data-k="' + k + '" style="' + OPT + '">' + o.t + '</button>').join('') + '<div data-fb></div>';
        box.querySelectorAll('button[data-k]').forEach(b => { b.onclick = () => answer(+b.dataset.k); });
      };
      const answer = k => {
        const it = items[i], right = it.o[k].ok;
        box.querySelectorAll('button[data-k]').forEach((b, n) => {
          b.disabled = true; b.style.cursor = 'default';
          if (it.o[n].ok) { b.style.background = '#14532d'; b.style.borderColor = '#22c55e'; }
          else if (n === k) { b.style.background = '#7f1d1d'; b.style.borderColor = '#ef4444'; }
        });
        if (right) score++; else wrong.push(it);
        box.querySelector('[data-fb]').innerHTML = '<div style="margin-top:.7rem;padding:.6rem .8rem;border-radius:10px;background:var(--bg-card-2);line-height:1.8"><b style="color:' + (right ? '#34d399' : '#f87171') + '">' + (right ? '✅ إجابة صحيحة' : '❌ إجابة خاطئة') + '</b><br>' + it.why + '</div>' +
          '<button type="button" data-nx style="' + BIG + ';background:#2563eb">' + (i + 1 === items.length ? 'عرض النتيجة' : 'السؤال التالي ➡️') + '</button>';
        box.querySelector('[data-nx]').onclick = () => { i++; show(); };
      };
      const end = () => {
        const pct = Math.round(score / items.length * 100);
        const msg = pct >= 90 ? '🏆 ممتاز! أداء رائع' : pct >= 75 ? '🌟 جيد جداً' : pct >= 60 ? '👍 جيد، راجع الأخطاء' : '📖 راجع الفصل ثم أعد المحاولة';
        box.innerHTML = '<div style="text-align:center"><div style="font-size:2.4rem;font-weight:900;color:' + (pct >= 60 ? '#34d399' : '#f87171') + '" dir="ltr">' + score + ' / ' + items.length + '</div>' +
          '<div style="color:var(--muted)">' + pct + '٪</div><div style="font-weight:800;margin:.5rem 0">' + msg + '</div></div>' +
          (wrong.length ? '<div style="font-weight:800;margin:.6rem 0 .2rem">مراجعة الأخطاء:</div>' + wrong.map(w => '<div style="margin:.4rem 0;padding:.6rem .8rem;border-radius:10px;background:var(--bg-card-2);line-height:1.8"><span style="unicode-bidi:plaintext">' + w.q + '</span><br><b style="color:#34d399">الصحيح: ' + w.o.find(o => o.ok).t + '</b><br><small style="color:var(--muted)">' + w.why + '</small></div>').join('') : '<div style="text-align:center;color:#34d399;font-weight:800">لا أخطاء! 🎉</div>') +
          '<button type="button" data-rt style="' + BIG + ';background:#7c3aed">🔄 اختبار جديد</button>';
        box.querySelector('[data-rt]').onclick = start;
      };
      show();
    };
    box.innerHTML = '<div style="text-align:center;padding:.5rem 0"><div style="font-size:2.4rem">📝</div><div style="font-weight:800;margin:.4rem 0">' + title + '</div><div style="color:var(--muted);line-height:1.9">أسئلة اختيار من متعدد.<br>تظهر النتيجة والتفسير بعد كل سؤال.</div><button type="button" data-go style="' + BIG + ';background:#16a34a">ابدأ الاختبار ▶️</button></div>';
    box.querySelector('[data-go]').onclick = start;
    openModal(title, box);
  }

  /* ===== إضافة أزرار الاختبار في الكتاب والملخص ===== */
  window.renderReaderView = function () {
    prevR();
    if (currentGradeKey !== 'g2m') return;
    const sheet = document.getElementById('readerSheet'), foot = sheet.lastElementChild, ch = Math.min(currentChapterIndex, BANK.length - 1);
    const name = gradesCatalog.g2m.chapters[ch];
    const blk = document.createElement('div'); blk.className = 'no-print';
    blk.innerHTML = '<div style="margin-top:1.1rem;padding:.8rem;border-radius:14px;background:linear-gradient(135deg,#1e3a8a,#6d28d9);color:#fff;text-align:center"><div style="font-weight:900;margin-bottom:.4rem">🎯 اختبر نفسك</div>' +
      '<button type="button" data-q1 style="width:100%;padding:.6rem;margin:.25rem 0;border:0;border-radius:10px;background:#fff;color:#1e3a8a;font:inherit;font-weight:800;cursor:pointer">📝 اختبار ' + name.split(':')[0] + ' (10 أسئلة)</button>' +
      '<button type="button" data-q2 style="width:100%;padding:.6rem;margin:.25rem 0;border:0;border-radius:10px;background:#fbbf24;color:#451a03;font:inherit;font-weight:800;cursor:pointer">🏆 الاختبار الشامل للصف (24 سؤالاً)</button></div>';
    blk.querySelector('[data-q1]').onclick = () => runQuiz('📝 اختبار ' + name, () => forChapter(ch));
    blk.querySelector('[data-q2]').onclick = () => runQuiz('🏆 الاختبار الشامل: الثاني المتوسط', forAll);
    sheet.insertBefore(blk, foot);
  };
})();
