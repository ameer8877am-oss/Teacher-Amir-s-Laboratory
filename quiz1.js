/* اختبارات الأول المتوسط: اختبار لكل فصل (10 أسئلة) + اختبار شامل (20 سؤالاً) */
(function () {
  const prevR = window.renderReaderView;
  const $ = h => { const d = document.createElement('div'); d.innerHTML = h; return d.firstElementChild; };

  /* السؤال: [نص، [الخيارات]، رقم الإجابة الصحيحة، التفسير] */
  const BANK = [
    [ /* الفصل 1: خواص المادة */
      ['أي حالة من حالات المادة لها شكل وحجم ثابتان؟', ['الصلبة', 'السائلة', 'الغازية'], 0, 'المادة الصلبة تحتفظ بشكلها وحجمها.'],
      ['مادة تأخذ شكل الإناء ولها حجم ثابت، فهي:', ['صلبة', 'سائلة', 'غازية'], 1, 'السائل يأخذ شكل إنائه وحجمه ثابت.'],
      ['وحدة قياس الكتلة في النظام الدولي:', ['g', 'kg', 'L', 'N'], 1, 'الكيلوغرام (kg) هو وحدة الكتلة.'],
      ['اللتر الواحد (1 L) يساوي:', ['100 mL', '1000 mL', '10 mL'], 1, '1 L = 1000 mL.'],
      ['حجم متوازي مستطيلات أبعاده 5 cm و4 cm و3 cm:', ['12 cm³', '60 cm³', '20 cm³', '47 cm³'], 1, 'V = 5 × 4 × 3 = 60 cm³.'],
      ['مخبار فيه 40 mL ماء، وبعد غمر جسم صار 55 mL. حجم الجسم:', ['15 mL', '95 mL', '40 mL', '55 mL'], 0, 'V = 55 − 40 = 15 mL.'],
      ['غاز حجمه 8 L وضغطه 100 kPa ضُغط حتى صار حجمه 4 L بثبات الحرارة. ضغطه الجديد:', ['50 kPa', '200 kPa', '400 kPa', '100 kPa'], 1, 'P₂ = (100 × 8) ÷ 4 = 200 kPa (قانون بويل).'],
      ['كتلة جسم 200 g وحجمه 50 cm³. كثافته:', ['4 g/cm³', '0.25 g/cm³', '150 g/cm³', '10000 g/cm³'], 0, 'ρ = 200 ÷ 50 = 4 g/cm³.'],
      ['جسم كثافته 0.6 g/cm³ عند وضعه في الماء:', ['يغوص', 'يطفو', 'يبقى معلقاً'], 1, 'كثافته أقل من 1 فيطفو.'],
      ['كثافة الحديد 7.8 g/cm³. كتلة 10 cm³ منه:', ['0.78 g', '78 g', '7.8 g', '780 g'], 1, 'm = 7.8 × 10 = 78 g.']
    ],
    [ /* الفصل 2: القوة */
      ['وحدة قياس القوة:', ['kg', 'N', 'Pa', 'J'], 1, 'القوة تقاس بالنيوتن (N).'],
      ['الجهاز المستخدم لقياس القوة:', ['الميزان العادي', 'الميزان النابضي', 'المخبار المدرج', 'المحرار'], 1, 'الميزان النابضي (الدينامومتر) يقيس القوة.'],
      ['وزن جسم كتلته 6 kg (g = 10 m/s²):', ['6 N', '16 N', '60 N', '0.6 N'], 2, 'W = 6 × 10 = 60 N.'],
      ['عند نقل جسم من الأرض إلى القمر يتغير:', ['كتلته', 'وزنه', 'الاثنان', 'لا شيء'], 1, 'الكتلة ثابتة والوزن يقل لأن جاذبية القمر أقل.'],
      ['محصلة قوتين 30 N و20 N في الاتجاه نفسه:', ['10 N', '50 N', '600 N'], 1, 'R = 30 + 20 = 50 N.'],
      ['محصلة قوتين متعاكستين 50 N و20 N:', ['70 N', '30 N', '1000 N'], 1, 'R = 50 − 20 = 30 N.'],
      ['يكون الجسم متزناً إذا كانت محصلة القوى المؤثرة فيه:', ['أكبر ما يمكن', 'صفراً', 'تساوي وزنه'], 1, 'الاتزان يعني أن المحصلة تساوي صفراً.'],
      ['من قوى المجال:', ['الاحتكاك', 'الشد في الحبل', 'الجاذبية', 'الدفع باليد'], 2, 'الجاذبية تؤثر عن بُعد دون تلامس.'],
      ['طول السهم الذي يمثل قوة 40 N بمقياس رسم 1 cm = 10 N:', ['4 cm', '40 cm', '0.4 cm'], 0, '40 ÷ 10 = 4 cm.'],
      ['عناصر تمثيل القوة:', ['نقطة التأثير والاتجاه والمقدار', 'الكتلة والحجم', 'السرعة والزمن'], 0, 'القوة كمية متجهة تُمثَّل بسهم.']
    ],
    [ /* الفصل 3: الضغط */
      ['وحدة الضغط:', ['N', 'Pa', 'kg', 'J'], 1, 'الضغط يقاس بالباسكال (Pa).'],
      ['الضغط الناتج عن قوة 100 N على مساحة 0.5 m²:', ['50 Pa', '200 Pa', '100 Pa', '0.005 Pa'], 1, 'P = 100 ÷ 0.5 = 200 Pa.'],
      ['لتقليل الضغط مع بقاء القوة نفسها:', ['نقلل المساحة', 'نزيد المساحة', 'نزيد الكتلة'], 1, 'P = F ÷ A ، فزيادة المساحة تقلل الضغط.'],
      ['ينص مبدأ باسكال على أن الضغط في سائل محصور:', ['ينتقل بالتساوي إلى جميع نقاطه', 'يقل مع المسافة', 'يزداد في القاع فقط'], 0, 'ينتقل الضغط بالمقدار نفسه في كل الاتجاهات.'],
      ['مكبس هيدروليكي نسبة مساحتيه 10 والقوة على الصغير 20 N، فالقوة على الكبير:', ['2 N', '200 N', '30 N', '10 N'], 1, 'F₂ = 20 × 10 = 200 N.'],
      ['ضغط الماء (ρ = 1000 kg/m³) على عمق 3 m (g = 10):', ['3000 Pa', '30000 Pa', '300 Pa', '1000 Pa'], 1, 'P = 1000 × 10 × 3 = 30000 Pa.'],
      ['الجهاز الذي يقيس الضغط الجوي:', ['المحرار', 'البارومتر', 'الدينامومتر'], 1, 'البارومتر يقيس الضغط الجوي.'],
      ['كلما ارتفعنا عن سطح البحر فإن الضغط الجوي:', ['يزداد', 'يقل', 'لا يتغير'], 1, 'لأن عمود الهواء فوقنا يقصر.'],
      ['قوة الطفو على جسم مغمور تساوي:', ['وزن الجسم', 'وزن المائع المزاح', 'كتلة المائع'], 1, 'هذا مبدأ أرخميدس.'],
      ['وزن حجر في الهواء 12 N وقوة الطفو عليه 5 N، فوزنه الظاهر:', ['17 N', '7 N', '60 N', '5 N'], 1, 'W_app = 12 − 5 = 7 N.']
    ],
    [ /* الفصل 4: الحرارة */
      ['تنتقل الحرارة من الجسم:', ['الأبرد إلى الأسخن', 'الأسخن إلى الأبرد', 'لا تنتقل'], 1, 'من الأسخن إلى الأبرد.'],
      ['عند الاتزان الحراري بين جسمين:', ['تتساوى درجتا حرارتهما', 'تزداد حرارة الأسخن', 'تنخفض الاثنتان إلى الصفر'], 0, 'تتساوى الدرجتان وتتوقف الحرارة عن الانتقال.'],
      ['درجة غليان الماء بالكلفن:', ['100 K', '273 K', '373 K', '212 K'], 2, 'T = 100 + 273 = 373 K.'],
      ['30 °C بالكلفن تساوي:', ['303 K', '243 K', '30 K', '273 K'], 0, 'T = 30 + 273 = 303 K.'],
      ['10 °C بالفهرنهايت تساوي:', ['18 °F', '50 °F', '42 °F', '32 °F'], 1, 'F = 1.8 × 10 + 32 = 50 °F.'],
      ['تصل حرارة الشمس إلى الأرض بـ:', ['التوصيل', 'الحمل', 'الإشعاع'], 2, 'الإشعاع لا يحتاج إلى وسط.'],
      ['تنتقل الحرارة في المواد الصلبة بـ:', ['التوصيل', 'الحمل', 'الإشعاع'], 0, 'التوصيل يحدث بين الجسيمات المتجاورة.'],
      ['تسخين الماء في إبريق يتم بانتقال الحرارة بـ:', ['التوصيل', 'الحمل', 'الإشعاع'], 1, 'الحمل في السوائل والغازات.'],
      ['نسيم البحر يهب:', ['من البحر إلى اليابسة نهاراً', 'من اليابسة إلى البحر نهاراً', 'من البحر إلى اليابسة ليلاً'], 0, 'اليابسة تسخن أسرع نهاراً فيتجه هواء البحر إليها.'],
      ['أيّ مما يلي عازل جيد للحرارة؟', ['النحاس', 'الخشب', 'الحديد', 'الألمنيوم'], 1, 'الخشب عازل والمعادن موصلة.']
    ],
    [ /* الفصل 5: أثر الحرارة في المواد */
      ['تتمدد معظم المواد عند:', ['التبريد', 'التسخين', 'الضغط فقط'], 1, 'التسخين يزيد حجم معظم المواد.'],
      ['تُترك فواصل بين قضبان السكة الحديدية لأن:', ['للزينة', 'الحديد يتمدد بالحرارة', 'لتقليل الوزن'], 1, 'حتى لا تنحني القضبان عند التمدد.'],
      ['أكبر كثافة للماء تكون عند:', ['0 °C', '4 °C', '100 °C'], 1, 'هذا هو شذوذ الماء.'],
      ['يطفو الجليد على الماء لأن:', ['كثافته أقل من الماء', 'كثافته أكبر', 'كتلته صغيرة'], 0, 'كثافة الجليد 0.92 g/cm³ أقل من 1.'],
      ['تحول المادة من الصلبة إلى السائلة يسمى:', ['الانجماد', 'الانصهار', 'التكاثف', 'التسامي'], 1, 'هذا هو الانصهار.'],
      ['أثناء انصهار الجليد تبقى درجة الحرارة:', ['ترتفع', 'تنخفض', 'ثابتة عند 0 °C'], 2, 'الحرارة ثابتة أثناء تغير الحالة.'],
      ['تحول الغاز إلى سائل يسمى:', ['التبخر', 'التكاثف', 'الانصهار'], 1, 'هذا هو التكاثف.'],
      ['التسامي هو تحول المادة من:', ['صلب إلى سائل', 'صلب إلى غاز مباشرة', 'سائل إلى صلب'], 1, 'مثل النفثالين والثلج الجاف.'],
      ['التبخر يحدث:', ['من سطح السائل عند أي درجة', 'من كل السائل عند الغليان فقط', 'في الأجسام الصلبة فقط'], 0, 'التبخر من السطح وعند أي حرارة.'],
      ['درجة غليان الماء النقي عند الضغط الجوي المعتاد:', ['0 °C', '50 °C', '100 °C', '4 °C'], 2, 'يغلي الماء عند 100 °C.']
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
    if (currentGradeKey !== 'g1m') return;
    const sheet = document.getElementById('readerSheet'), foot = sheet.lastElementChild, ch = Math.min(currentChapterIndex, BANK.length - 1);
    const name = gradesCatalog.g1m.chapters[ch];
    const blk = document.createElement('div'); blk.className = 'no-print';
    blk.innerHTML = '<div style="margin-top:1.1rem;padding:.8rem;border-radius:14px;background:linear-gradient(135deg,#1e3a8a,#6d28d9);color:#fff;text-align:center"><div style="font-weight:900;margin-bottom:.4rem">🎯 اختبر نفسك</div>' +
      '<button type="button" data-q1 style="width:100%;padding:.6rem;margin:.25rem 0;border:0;border-radius:10px;background:#fff;color:#1e3a8a;font:inherit;font-weight:800;cursor:pointer">📝 اختبار ' + name.split(':')[0] + ' (10 أسئلة)</button>' +
      '<button type="button" data-q2 style="width:100%;padding:.6rem;margin:.25rem 0;border:0;border-radius:10px;background:#fbbf24;color:#451a03;font:inherit;font-weight:800;cursor:pointer">🏆 الاختبار الشامل للصف (20 سؤالاً)</button></div>';
    blk.querySelector('[data-q1]').onclick = () => runQuiz('📝 اختبار ' + name, () => forChapter(ch));
    blk.querySelector('[data-q2]').onclick = () => runQuiz('🏆 الاختبار الشامل: الأول المتوسط', forAll);
    sheet.insertBefore(blk, foot);
  };
})();
