/* الثاني المتوسط: الكتاب + الملخص + القوانين (الجزء الأول: الفصول 1 إلى 3) */
(function () {
  const prevR = window.renderReaderView, prevL = window.renderLaws;
  const NAME = 'الأستاذ امير الخاقاني', TEL = '07818761812', TG = '@Taech_ameer';

  /* ===== مكوّنات التصميم (تُشارَك مع الجزء الثاني) ===== */
  const sec = (n, t, c) => '<div style="background:linear-gradient(135deg,' + c[0] + ',' + c[1] + ');color:#fff;border-radius:12px;padding:.6rem .9rem;margin:1.1rem 0 .5rem;display:flex;gap:.6rem;align-items:center"><span style="background:#fff;color:' + c[0] + ';border-radius:8px;padding:.05rem .55rem;font-weight:900">' + n + '</span><strong>' + t + '</strong></div>';
  const def = (h, b) => '<div style="border-right:5px solid #0d9488;background:#f0fdfa;border-radius:10px;padding:.7rem .85rem;margin:.6rem 0"><div style="color:#0f766e;font-weight:900">📘 ' + h + '</div>' + b + '</div>';
  const law = (n, f, d) => '<div style="background:linear-gradient(135deg,#1e3a8a,#6d28d9);color:#fff;border-radius:14px;padding:.7rem;margin:.6rem 0;text-align:center"><div style="display:inline-block;background:#fbbf24;color:#451a03;font-weight:900;font-size:.78rem;padding:.1rem .7rem;border-radius:999px">⚖️ قانون: ' + n + '</div><div dir="ltr" style="font-size:1.5rem;font-weight:900;margin:.4rem 0;color:#fde68a">' + f + '</div>' + (d ? '<div style="font-size:.82rem;opacity:.92">' + d + '</div>' : '') + '</div>';
  const note = b => '<div style="border-right:5px solid #e11d48;background:#fff1f2;border-radius:10px;padding:.6rem .85rem;margin:.6rem 0"><b style="color:#be123c">💡 تذكّر:</b> ' + b + '</div>';
  const ex = (q, a) => '<div style="border-right:5px solid #d97706;background:#fffbeb;border-radius:10px;padding:.7rem .85rem;margin:.6rem 0"><div style="color:#b45309;font-weight:900">✏️ مثال محلول</div>' + q + '<div style="margin-top:.3rem;color:#166534"><b>الحل:</b> ' + a + '</div></div>';
  const steps = a => '<div style="margin:.4rem 0">' + a.map((s, i) => '<div style="display:flex;gap:.5rem;margin:.3rem 0"><span style="flex:0 0 1.6rem;height:1.6rem;border-radius:50%;background:#7c3aed;color:#fff;text-align:center;font-weight:900;line-height:1.6rem">' + (i + 1) + '</span><span>' + s + '</span></div>').join('') + '</div>';
  const table = (head, rows, c) => '<div style="overflow-x:auto"><table style="width:100%;border-collapse:collapse;margin:.5rem 0;font-size:.85rem;text-align:center"><tr>' + head.map(h => '<th style="background:' + c + ';color:#fff;padding:.4rem;border:1px solid #cbd5e1">' + h + '</th>').join('') + '</tr>' +
    rows.map((r, i) => '<tr style="background:' + (i % 2 ? '#f8fafc' : '#fff') + '">' + r.map(x => '<td style="padding:.4rem;border:1px solid #cbd5e1">' + x + '</td>').join('') + '</tr>').join('') + '</table></div>';
  const mcq = (q, o, r) => '<div style="margin:.7rem 0;padding:.6rem;border:1px solid #cbd5e1;border-radius:10px;background:#f8fafc"><b>' + q + '</b>' +
    o.map((x, i) => '<button type="button" onclick="g1q(this,' + (i === r) + ')" style="display:block;width:100%;text-align:right;margin-top:.4rem;padding:.45rem .7rem;border:1.5px solid #cbd5e1;border-radius:8px;background:#fff;color:#0f172a;font:inherit;cursor:pointer">' + x + '</button>').join('') + '<div class="fb" style="margin-top:.4rem;font-weight:800"></div></div>';
  const qa = (q, a) => '<details style="margin:.5rem 0"><summary style="cursor:pointer"><b>' + q + '</b></summary><p style="padding:.4rem 0;color:#0f766e"><b>الجواب:</b> ' + a + '</p></details>';
  const COL = [['#0f766e', '#14b8a6'], ['#1d4ed8', '#38bdf8'], ['#6d28d9', '#a78bfa'], ['#be123c', '#fb923c'], ['#0369a1', '#22d3ee']];
  const L = (n, f, d) => [n, f, d];

  const NAMES = ['الفصل 1: الحركة', 'الفصل 2: قوانين الحركة', 'الفصل 3: الشغل والقدرة والطاقة', 'الفصل 4: الآلات البسيطة', 'الفصل 5: الحركة الموجية والصوت', 'الفصل 6: الضوء'];
  const UNITS = ['الوحدة الأولى: الحركة والقوة', 'الوحدة الأولى: الحركة والقوة', 'الوحدة الثانية: القوة والطاقة', 'الوحدة الثانية: القوة والطاقة', 'الوحدة الثالثة: الصوت والضوء', 'الوحدة الثالثة: الصوت والضوء'];
  const G2 = window.G2 = window.G2 || {};
  G2.CH = []; G2.LAWS = []; G2.NAMES = NAMES; G2.h = { sec, def, law, note, ex, steps, table, mcq, qa, COL, L };

  /* ---------- الفصل 1: الحركة ---------- */
  G2.CH.push({ secs: [
    { n: '1-1', t: 'القياس',
      c: def('الكمية المقدارية', 'كمية تُحدَّد بالمقدار والوحدة فقط، مثل الكتلة والزمن والمسافة والانطلاق ودرجة الحرارة.') +
        def('الكمية الاتجاهية', 'كمية تحتاج إلى مقدار واتجاه معاً، مثل الإزاحة والسرعة والتعجيل والقوة.') +
        table(['', 'مقدارية', 'اتجاهية'], [['تُحدَّد بـ', 'مقدار + وحدة', 'مقدار + وحدة + اتجاه'], ['أمثلة', 'الكتلة، الزمن، المسافة، الانطلاق', 'الإزاحة، السرعة، التعجيل، القوة'], ['تمثيلها', 'عدد ووحدة', 'سهم يبين الاتجاه']], '#0f766e') +
        def('النظام الدولي للوحدات (SI)', 'نظام موحد للقياس في العالم، وحداته الأساسية: الطول بالمتر (m)، والكتلة بالكيلوغرام (kg)، والزمن بالثانية (s).') +
        '<strong>البادئات الشائعة:</strong>' + table(['البادئة', 'الرمز', 'معناها'], [['ميغا', 'M', '10⁶ (مليون)'], ['كيلو', 'k', '10³ (ألف)'], ['سنتي', 'c', '10⁻² (جزء من مئة)'], ['ملي', 'm', '10⁻³ (جزء من ألف)'], ['ميكرو', 'μ', '10⁻⁶ (جزء من مليون)']], '#1d4ed8') +
        ex('حوّل 2.5 km إلى متر.', '2.5 × 1000 = <b>2500 m</b>') + ex('حوّل 450 mm إلى متر.', '450 ÷ 1000 = <b>0.45 m</b>'),
      k: ['المقدارية: مقدار ووحدة (الكتلة، الزمن، المسافة). الاتجاهية: مقدار واتجاه (الإزاحة، السرعة، القوة).', 'وحدات SI الأساسية: المتر والكيلوغرام والثانية.', 'البادئات: كيلو 10³، ملي 10⁻³، سنتي 10⁻²، ميكرو 10⁻⁶، ميغا 10⁶.'] },
    { n: '1-2', t: 'الحركة وأنواعها',
      c: def('الحركة', 'تغير موضع الجسم بمرور الزمن بالنسبة إلى جسم آخر يُسمى الإطار المرجعي. وإذا لم يتغير موضعه فهو ساكن.') +
        note('الحركة والسكون نسبيان: راكب السيارة ساكن بالنسبة إلى السيارة، ومتحرك بالنسبة إلى الشارع.') +
        table(['نوع الحركة', 'التعريف', 'مثال'], [['انتقالية مستقيمة', 'تغير الموضع على خط مستقيم', 'سيارة على طريق مستقيم'], ['انتقالية منحنية', 'المسار منحنٍ', 'كرة مقذوفة'], ['دورانية', 'الجسم يدور حول محور', 'عجلة الدراجة، المروحة'], ['اهتزازية', 'ذهاب وإياب حول موضع الاتزان', 'بندول الساعة، وتر الكمان'], ['دورية', 'تتكرر في فترات زمنية متساوية', 'دوران الأرض حول الشمس']], '#6d28d9'),
      k: ['الحركة تغير الموضع بالنسبة إلى إطار مرجعي، والحركة والسكون نسبيان.', 'أنواعها: انتقالية (مستقيمة ومنحنية)، دورانية، اهتزازية، دورية.'] },
    { n: '1-3', t: 'وصف الحركة',
      c: def('المسافة', 'طول المسار الذي يقطعه الجسم، كمية مقدارية، وحدتها m.') +
        def('الإزاحة', 'أقصر بعد بين نقطتي البداية والنهاية مع بيان الاتجاه، كمية اتجاهية.') +
        ex('مشى طالب 3 m شرقاً ثم 4 m شمالاً. ما المسافة وما الإزاحة؟', 'المسافة = 3 + 4 = <b>7 m</b>. الإزاحة = √(3² + 4²) = <b>5 m</b> بالاتجاه الشمالي الشرقي.') +
        def('الانطلاق والسرعة', 'الانطلاق كمية مقدارية، والسرعة كمية اتجاهية. وحدتهما m/s.') +
        law('الانطلاق المتوسط', '$v=\\dfrac{d}{t}$', 'd المسافة الكلية، t الزمن') +
        law('السرعة المتجهة', '$v=\\dfrac{\\Delta x}{t}$', 'Δx الإزاحة، t الزمن') +
        note('للتحويل: 1 m/s = 3.6 km/h') +
        ex('قطعت سيارة 120 km في ساعتين. ما انطلاقها المتوسط؟', 'v = 120 ÷ 2 = <b>60 km/h</b>') +
        def('التعجيل', 'معدل تغير السرعة بالنسبة إلى الزمن، كمية اتجاهية، وحدته m/s².') +
        law('التعجيل', '$a=\\dfrac{v_2-v_1}{t}$', 'v₁ السرعة الابتدائية، v₂ السرعة النهائية') +
        ex('تزايدت سرعة دراجة من الصفر إلى 20 m/s خلال 5 s. ما تعجيلها؟', 'a = (20 − 0) ÷ 5 = <b>4 m/s²</b>'),
      k: ['المسافة طول المسار (مقدارية)، والإزاحة أقصر بعد مع الاتجاه (اتجاهية).', 'الانطلاق v = d ÷ t، والسرعة v = Δx ÷ t، ووحدتهما m/s.', 'التعجيل a = (v₂ − v₁) ÷ t ووحدته m/s².'] }
  ], q: mcq('أي مما يلي كمية اتجاهية؟', ['الكتلة', 'الزمن', 'الإزاحة', 'المسافة'], 2) +
        mcq('1 km يساوي:', ['100 m', '1000 m', '10 m'], 1) +
        mcq('حركة بندول الساعة تُسمى حركة:', ['دورانية', 'اهتزازية', 'انتقالية مستقيمة'], 1) +
        mcq('وحدة التعجيل في النظام الدولي:', ['m/s', 'm/s²', 'N'], 1) +
        qa('قطع قطار 180 km في 3 h. ما انطلاقه المتوسط؟', 'v = 180 ÷ 3 = 60 km/h.') +
        qa('ما الفرق بين المسافة والإزاحة؟', 'المسافة طول المسار وهي مقدارية، والإزاحة أقصر بعد بين البداية والنهاية مع الاتجاه وهي اتجاهية.') });
  G2.LAWS.push([L('الانطلاق المتوسط', '$v=\\dfrac{d}{t}$', 'd المسافة الكلية، t الزمن'), L('السرعة المتجهة', '$v=\\dfrac{\\Delta x}{t}$', 'Δx الإزاحة، t الزمن'), L('التعجيل', '$a=\\dfrac{v_2-v_1}{t}$', 'v₁ الابتدائية، v₂ النهائية')]);

  /* ---------- الفصل 2: قوانين الحركة ---------- */
  G2.CH.push({ secs: [
    { n: '2-1', t: 'قوانين نيوتن في الحركة',
      c: def('القانون الأول (القصور الذاتي)', 'يبقى الجسم الساكن ساكناً، والجسم المتحرك يبقى متحركاً بسرعة ثابتة في خط مستقيم، ما لم تؤثر فيه قوة محصلة. والقصور الذاتي مقاومة الجسم لتغير حالته الحركية، ويزداد بزيادة الكتلة.') +
        note('مثال: تندفع للأمام عند توقف الحافلة فجأة بسبب قصورك الذاتي.') +
        def('القانون الثاني', 'التعجيل الذي يكتسبه الجسم يتناسب طردياً مع محصلة القوى المؤثرة فيه، وعكسياً مع كتلته، وفي اتجاه القوة.') +
        law('القانون الثاني لنيوتن', '$F=m\\,a$', 'F القوة المحصلة (N)، m الكتلة (kg)، a التعجيل (m/s²)') +
        note('1 N = 1 kg·m/s² ، وهي القوة التي تكسب كتلة 1 kg تعجيلاً مقداره 1 m/s².') +
        ex('جسم كتلته 5 kg أثرت فيه قوة محصلة 15 N. ما تعجيله؟', 'a = F ÷ m = 15 ÷ 5 = <b>3 m/s²</b>') +
        ex('ما القوة اللازمة لإكساب كتلة 4 kg تعجيلاً 5 m/s²؟', 'F = m × a = 4 × 5 = <b>20 N</b>') +
        def('القانون الثالث', 'لكل فعل رد فعل مساوٍ له في المقدار ومعاكس له في الاتجاه، ويؤثران في جسمين مختلفين.') +
        note('أمثلة: انطلاق الصاروخ، وسباحة السباح بدفع الماء للخلف، ومشي الإنسان.'),
      k: ['الأول: الجسم يحافظ على حالته الحركية ما لم تؤثر قوة محصلة (القصور الذاتي يزداد بالكتلة).', 'الثاني: F = m a ، والنيوتن = kg·m/s².', 'الثالث: لكل فعل رد فعل مساوٍ له ومعاكس، ويؤثران في جسمين مختلفين.'] },
    { n: '2-2', t: 'الجاذبية والسقوط الحر',
      c: def('الجاذبية', 'قوة تجاذب بين أي جسمين، وتزداد بزيادة كتلتيهما وتقل بزيادة المسافة بينهما. ونشعر بها بسبب جذب الأرض لنا نحو مركزها.') +
        def('تعجيل الجاذبية الأرضية', 'g ≈ 9.8 m/s² (نستعمل 10 m/s² للتبسيط). وجاذبية القمر نحو 1.6 m/s².') +
        law('الوزن', '$W=m\\,g$', 'W الوزن (N)، m الكتلة (kg)') +
        def('السقوط الحر', 'حركة جسم تحت تأثير الجاذبية وحدها مع إهمال مقاومة الهواء. تسقط جميع الأجسام بالتعجيل نفسه g مهما اختلفت كتلتها.') +
        law('السرعة في السقوط الحر', '$v=g\\,t$', 'تبدأ السرعة من الصفر') +
        law('المسافة في السقوط الحر', '$h=\\dfrac{1}{2}\\,g\\,t^{2}$', 'h المسافة التي يقطعها الجسم') +
        ex('سقط جسم سقوطاً حراً مدة 3 s (g = 10). ما سرعته وما المسافة التي قطعها؟', 'v = 10 × 3 = <b>30 m/s</b> ، h = ½ × 10 × 3² = <b>45 m</b>') +
        note('الريشة تسقط ببطء في الهواء بسبب مقاومة الهواء، أما في الفراغ فتسقط مع الحجر معاً.'),
      k: ['الجاذبية قوة تجاذب تزداد بالكتلة وتقل بالمسافة، و g ≈ 9.8 m/s².', 'السقوط الحر: التعجيل g لجميع الأجسام، v = g t و h = ½ g t².', 'الوزن W = m g.'] }
  ], q: mcq('حسب قانون نيوتن الأول يبقى الجسم الساكن ساكناً إذا كانت:', ['القوة المحصلة صفراً', 'كتلته كبيرة فقط', 'سرعته كبيرة'], 0) +
        mcq('وحدة القوة في النظام الدولي:', ['kg', 'N', 'm/s²'], 1) +
        mcq('تعجيل جسم كتلته 2 kg أثرت فيه قوة 10 N:', ['5 m/s²', '20 m/s²', '0.2 m/s²'], 0) +
        mcq('سرعة جسم سقط سقوطاً حراً مدة 2 s (g = 10):', ['5 m/s', '20 m/s', '12 m/s'], 1) +
        qa('لماذا تندفع للأمام عند توقف السيارة فجأة؟', 'لأن جسمك يحافظ على حالته الحركية (القصور الذاتي) بحسب قانون نيوتن الأول.') +
        qa('اذكر مثالاً على القانون الثالث لنيوتن.', 'انطلاق الصاروخ: غازات الاحتراق تُدفع للأسفل فيدفعها الصاروخ للأعلى.') });
  G2.LAWS.push([L('القانون الثاني لنيوتن', '$F=m\\,a$', 'F القوة المحصلة، m الكتلة، a التعجيل'), L('الوزن', '$W=m\\,g$', 'W الوزن (N)'), L('سرعة السقوط الحر', '$v=g\\,t$', 'تبدأ من السكون'), L('مسافة السقوط الحر', '$h=\\dfrac{1}{2}\\,g\\,t^{2}$', 'h المسافة')]);

  /* ---------- الفصل 3: الشغل والقدرة والطاقة ---------- */
  G2.CH.push({ secs: [
    { n: '3-1', t: 'الشغل والقدرة',
      c: def('الشغل', 'يُنجَز شغل عندما تؤثر قوة في جسم فتحركه مسافة في اتجاه القوة. وحدته الجول (J).') +
        law('الشغل', '$W=F\\times d$', 'W الشغل (J)، F القوة (N)، d الإزاحة بنفس اتجاه القوة (m)') +
        note('1 J = 1 N × 1 m . ولا يُنجَز شغل إذا لم يتحرك الجسم، أو كانت القوة عمودية على اتجاه الحركة.') +
        ex('دفع شخص صندوقاً بقوة 50 N مسافة 4 m. ما الشغل المنجز؟', 'W = 50 × 4 = <b>200 J</b>') +
        def('القدرة', 'المعدل الزمني لإنجاز الشغل، أي الشغل المنجز في الثانية الواحدة. وحدتها الواط (W).') +
        law('القدرة', '$P=\\dfrac{W}{t}$', 'P القدرة (W)، W الشغل (J)، t الزمن (s)') +
        note('1 W = 1 J/s ، 1 kW = 1000 W ، والحصان الميكانيكي ≈ 746 W') +
        ex('أنجزت آلة شغلاً مقداره 600 J خلال 20 s. ما قدرتها؟', 'P = 600 ÷ 20 = <b>30 W</b>'),
      k: ['الشغل W = F × d ووحدته الجول، ولا شغل بلا إزاحة.', 'القدرة P = W ÷ t ووحدتها الواط (1 W = 1 J/s).'] },
    { n: '3-2', t: 'الطاقة: الحركية والكامنة وقانون حفظ الطاقة',
      c: def('الطاقة', 'القدرة على إنجاز شغل، وتقاس بالجول (J).') +
        def('الطاقة الحركية', 'طاقة يمتلكها الجسم بسبب حركته، وتزداد بزيادة كتلته وسرعته.') +
        law('الطاقة الحركية', '$KE=\\dfrac{1}{2}\\,m\\,v^{2}$', 'm الكتلة (kg)، v السرعة (m/s)') +
        def('الطاقة الكامنة (التثاقلية)', 'طاقة يخزنها الجسم بسبب موضعه، فكلما ارتفع الجسم زادت طاقته الكامنة.') +
        law('الطاقة الكامنة', '$PE=m\\,g\\,h$', 'h الارتفاع عن مستوى الإسناد (m)') +
        def('قانون حفظ الطاقة', 'الطاقة لا تفنى ولا تُستحدث، بل تتحول من شكل إلى آخر، ومجموعها ثابت في نظام معزول.') +
        note('عند سقوط جسم تتحول طاقته الكامنة إلى حركية، ويبقى مجموعهما ثابتاً (بإهمال الاحتكاك).') +
        ex('ما الطاقة الحركية لجسم كتلته 2 kg يتحرك بسرعة 3 m/s؟', 'KE = ½ × 2 × 3² = <b>9 J</b>') +
        ex('ما الطاقة الكامنة لجسم كتلته 5 kg على ارتفاع 4 m (g = 10)؟', 'PE = 5 × 10 × 4 = <b>200 J</b>') +
        ex('أُسقط جسم من ارتفاع 5 m (g = 10). ما سرعته عند الأرض؟', 'عند الأرض KE = PE ⟹ ½ v² = g h ⟹ v² = 2 × 10 × 5 = 100 ⟹ <b>v = 10 m/s</b>'),
      k: ['الطاقة القدرة على إنجاز شغل (J).', 'KE = ½ m v² ، PE = m g h.', 'حفظ الطاقة: لا تفنى ولا تُستحدث بل تتحول، ومجموع الحركية والكامنة ثابت بإهمال الاحتكاك.'] }
  ], q: mcq('وحدة الشغل:', ['الواط', 'الجول', 'النيوتن'], 1) +
        mcq('قوة 10 N حرّكت جسماً 3 m بنفس اتجاهها. الشغل المنجز:', ['30 J', '13 J', '3.3 J'], 0) +
        mcq('الطاقة الكامنة تزداد بزيادة:', ['الارتفاع', 'درجة الحرارة', 'الزمن'], 0) +
        mcq('1 kW يساوي:', ['10 W', '100 W', '1000 W'], 2) +
        qa('احسب قدرة آلة تنجز 1500 J في 10 s.', 'P = 1500 ÷ 10 = 150 W.') +
        qa('متى لا يُنجَز شغل رغم وجود قوة؟', 'إذا لم يتحرك الجسم، أو كانت القوة عمودية على اتجاه الحركة.') });
  G2.LAWS.push([L('الشغل', '$W=F\\times d$', 'F القوة، d الإزاحة'), L('القدرة', '$P=\\dfrac{W}{t}$', 'الشغل ÷ الزمن'), L('الطاقة الحركية', '$KE=\\dfrac{1}{2}\\,m\\,v^{2}$', 'm الكتلة، v السرعة'), L('الطاقة الكامنة', '$PE=m\\,g\\,h$', 'h الارتفاع')]);

  /* ===== تحديث أسماء فصول الثاني المتوسط في الموقع ===== */
  const G = gradesCatalog.g2m; G.chapters = NAMES; G.chaptersCount = NAMES.length;

  /* ===== عرض الكتاب والملخص ===== */
  const head = (sub, u) => '<div style="background:linear-gradient(135deg,#0f172a,#1e3a8a);color:#fff;border-radius:12px;padding:.7rem .9rem;margin-bottom:.8rem;display:flex;justify-content:space-between;align-items:center;gap:.5rem;flex-wrap:wrap"><div><div style="font-weight:900">🎓 ' + NAME + '</div><div style="font-size:.78rem;opacity:.85">مدرس الفيزياء — مكتبتي التعليمية</div></div><div style="font-size:.8rem;text-align:left">الثاني المتوسط<br>' + u + '</div></div>';
  const foot = '<div style="margin-top:1.2rem;border:2px dashed #0f766e;border-radius:12px;padding:.7rem;text-align:center"><b>🎓 ' + NAME + '</b><br><span dir="ltr">' + TEL + ' • ' + TG + '</span><br><small>بالتوفيق للجميع 🌟</small></div>';
  const pdf = '<div class="no-print" style="margin-bottom:.7rem"><button type="button" onclick="window.print()" style="width:100%;padding:.6rem 1rem;border:0;border-radius:10px;background:#0f766e;color:#fff;font:inherit;font-weight:800;cursor:pointer">📄 حفظ الفصل كملف PDF</button><div style="font-size:.75rem;color:#64748b;text-align:center;margin-top:.25rem">من نافذة الطباعة اختر «حفظ كملف PDF»</div></div>';
  window.renderReaderView = function () {
    if (currentGradeKey !== 'g2m') return prevR();
    const ch = Math.min(currentChapterIndex, NAMES.length - 1), c = G2.CH[ch], book = currentReaderMode === 'book';
    document.getElementById('readerGradeLabel').textContent = G.name;
    document.getElementById('readerChaptersInfo').textContent = '(' + NAMES.length + ' فصول)';
    document.getElementById('btnBookMode').classList.toggle('is-active', book);
    document.getElementById('btnSummaryMode').classList.toggle('is-active', !book);
    const nav = '<div class="no-print" style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:12px">' + NAMES.map((x, k) =>
      '<button type="button" onclick="g1Ch(' + k + ')" style="padding:6px 14px;border-radius:999px;border:0;font-weight:800;cursor:pointer;' + (k === ch ? 'background:#0f766e;color:#fff' : 'background:#e2e8f0;color:#0f172a') + '">ف' + (k + 1) + '</button>').join('') + '</div>';
    let body;
    if (!c) body = '<div class="chapter-banner"><strong>' + NAMES[ch] + '</strong></div><div class="def-callout">محتوى هذا الفصل قيد الإعداد وسيُضاف قريباً.</div>';
    else if (book) body = '<div class="chapter-banner"><strong>' + NAMES[ch] + '</strong></div>' + c.secs.map((s, i) => sec(s.n, s.t, COL[i % 5]) + s.c).join('') +
      '<button type="button" class="no-print" onclick="currentChapterIndex=' + ch + ';switchMainView(\'lab\')" style="margin:.8rem 0;padding:.6rem 1rem;border:0;border-radius:10px;background:#7c3aed;color:#fff;font:inherit;font-weight:800;cursor:pointer;width:100%">🧪 جرّب تجارب هذا الفصل في المختبر</button>' +
      sec('❓', 'أسئلة ' + NAMES[ch].split(':')[0], ['#334155', '#64748b']) + c.q;
    else {
      const ls = (G2.LAWS[ch] || []).map(l => law(l[0], l[1], l[2])).join('');
      body = sec('📝', 'ملخص ' + NAMES[ch], ['#0f766e', '#6d28d9']) + c.secs.map((s, i) => sec(s.n, s.t, COL[i % 5]) + def('أهم النقاط', '<ul style="padding-right:1.2rem;margin:.3rem 0">' + s.k.map(x => '<li>' + x + '</li>').join('') + '</ul>')).join('') + (ls ? sec('⚖️', 'قوانين الفصل', ['#1e3a8a', '#6d28d9']) + ls : '');
    }
    document.getElementById('readerSheet').innerHTML = nav + pdf + head(NAMES[ch], UNITS[ch]) + body + foot;
    typesetSafe();
  };

  /* ===== صفحة القوانين للثاني المتوسط ===== */
  window.renderLaws = function () {
    if (currentGradeKey !== 'g2m') return prevL();
    const sc = document.getElementById('view-formulas'), old = sc.querySelector('.cards-stack');
    if (old) old.style.display = 'none';
    let box = document.getElementById('lawsBox');
    if (!box) { box = document.createElement('div'); box.id = 'lawsBox'; sc.appendChild(box); }
    const ch = currentChapterIndex;
    const pills = NAMES.map((c, k) => '<button type="button" class="filter-pill' + (k === ch ? ' is-active' : '') + '" onclick="currentChapterIndex=' + k + ';renderLaws()">ف' + (k + 1) + '</button>').join('');
    const list = G2.LAWS[ch] || [];
    const cards = list.length ? list.map(l => '<article class="lesson-card is-free"><div class="lesson-top"><span class="code-tag">' + NAMES[ch].split(':')[0] + '</span><span class="free-tag">أساسي</span></div><h4>' + l[0] + '</h4><p>' + l[2] + '</p><div class="formula-box">' + l[1] + '</div></article>').join('')
      : '<article class="lesson-card" style="grid-column:1/-1">' + (G2.CH[ch] ? 'لا توجد قوانين لهذا الفصل.' : 'قوانين هذا الفصل قيد الإعداد.') + '</article>';
    box.innerHTML = '<div style="margin-bottom:.6rem;font-weight:800">' + G.name + ' — ' + NAMES[ch] + '</div><div class="filter-strip">' + pills + '</div><div class="cards-stack">' + cards + '</div>';
    typesetSafe();
  };
})();
