/* بوابة الاشتراك: التجربة الأولى في كل فصل مجانية، والباقي بكود تفعيل موقَّع (الأول والثاني المتوسط) */
(function () {
  const CFG = {
    whatsapp: '9647818761812',          /* رقم واتساب المدرس بصيغة دولية بلا + وبلا صفر */
    free: 1,                            /* عدد التجارب المجانية في كل فصل */
    grades: ['g1m', 'g2m'],             /* الصفوف المشمولة بالاشتراك */
    price: '',                          /* مثال: 'الاشتراك الشهري: 5000 دينار' (اتركه فارغاً إن لم ترد إظهار سعر) */
    teacher: 'الأستاذ امير الخاقاني'
  };
  const KEY = window.SUB_PUBLIC_KEY;    /* يأتي من السطر الذي تنشئه صفحة admin-codes.html */
  const LS = { email: 'amirEmail', sub: 'amirSub' };
  let subOK = false, subExp = '', cKey = null;
  const enc = new TextEncoder();

  const b64uBytes = s => { s = s.replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; const b = atob(s), a = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) a[i] = b.charCodeAt(i); return a; };
  const todayNum = () => { const d = new Date(); return d.getFullYear() * 10000 + (d.getMonth() + 1) * 100 + d.getDate(); };
  const fmt = n => String(n).replace(/^(\d{4})(\d{2})(\d{2})$/, '$1-$2-$3');
  const isGmail = e => /^[a-z0-9._%+-]+@gmail\.com$/i.test((e || '').trim());

  /* التحقق من الكود: توقيع ECDSA على (البريد|تاريخ الانتهاء) بالمفتاح العام */
  async function verify(email, code) {
    try {
      if (!KEY || !crypto.subtle) return { ok: false, msg: 'الاشتراك غير مُفعَّل بعد' };
      const m = /^(\d{8})-([A-Za-z0-9_-]{80,100})$/.exec((code || '').trim());
      if (!m) return { ok: false, msg: 'صيغة الكود غير صحيحة، انسخه كاملاً' };
      cKey = cKey || await crypto.subtle.importKey('jwk', KEY, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
      const good = await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, cKey, b64uBytes(m[2]), enc.encode((email || '').trim().toLowerCase() + '|' + m[1]));
      if (!good) return { ok: false, msg: 'الكود لا يطابق هذا البريد' };
      if (+m[1] < todayNum()) return { ok: false, msg: 'انتهى هذا الاشتراك بتاريخ ' + fmt(m[1]) };
      return { ok: true, exp: m[1] };
    } catch (e) { return { ok: false, msg: 'تعذر التحقق من الكود' }; }
  }
  window.SubGate = { verify };

  const active = () => !!KEY && CFG.grades.indexOf(window.currentGradeKey || (typeof currentGradeKey !== 'undefined' ? currentGradeKey : '')) > -1;
  const cards = () => { const c = document.getElementById('labCardsContainer'); return c ? [...c.children].filter(x => x.classList.contains('lesson-card') && x.style.display !== 'none') : []; };

  /* ===== نافذة الاشتراك ===== */
  function openSub(name) {
    const old = document.getElementById('subOv'); if (old) old.remove();
    const g = (typeof gradesCatalog !== 'undefined' && typeof currentGradeKey !== 'undefined' && gradesCatalog[currentGradeKey]) ? gradesCatalog[currentGradeKey].name : '';
    const IN = 'width:100%;padding:.65rem;border-radius:10px;border:1.5px solid var(--border);background:var(--bg-card-2);color:var(--text);font:inherit;margin:.3rem 0';
    const ov = document.createElement('div'); ov.id = 'subOv';
    ov.style.cssText = 'position:fixed;inset:0;z-index:300;background:rgba(2,6,23,.88);display:flex;align-items:center;justify-content:center;padding:12px';
    ov.innerHTML = '<div style="width:100%;max-width:440px;max-height:94vh;overflow:auto;background:var(--bg-card);color:var(--text);border:1px solid var(--border);border-radius:20px">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;padding:12px 16px;background:linear-gradient(135deg,#d97706,#7c3aed);color:#fff"><b>🔒 هذه التجربة للمشتركين</b><button type="button" data-x style="width:34px;height:34px;border-radius:50%;border:1px solid rgba(255,255,255,.4);background:rgba(15,23,42,.35);color:#fff;font-size:1rem;cursor:pointer">✕</button></div>' +
      '<div style="padding:14px;line-height:1.9">' + (name ? '<div style="color:var(--muted);font-size:.85rem">' + name + '</div>' : '') +
      '<p>🎁 التجربة الأولى في كل فصل مجانية. للاشتراك الشهري وفتح <b>كل التجارب</b>:</p>' +
      (CFG.price ? '<p style="color:#fbbf24;font-weight:800">' + CFG.price + '</p>' : '') +
      '<label style="font-weight:800">① بريدك على Gmail</label><input data-em type="email" dir="ltr" placeholder="example@gmail.com" value="' + (localStorage.getItem(LS.email) || '') + '" style="' + IN + '">' +
      '<button type="button" data-wa style="width:100%;padding:.75rem;border:0;border-radius:12px;background:#16a34a;color:#fff;font:inherit;font-weight:800;cursor:pointer;margin:.3rem 0">💬 ② اشترك عبر واتساب</button>' +
      '<div data-m1 style="min-height:1.4rem;font-size:.88rem"></div>' +
      '<hr style="border:0;border-top:1px dashed var(--border);margin:.8rem 0"><label style="font-weight:800">③ عندي كود تفعيل</label>' +
      '<textarea data-cd rows="3" dir="ltr" placeholder="الصق الكود هنا" style="' + IN + ';resize:none"></textarea>' +
      '<button type="button" data-ac style="width:100%;padding:.75rem;border:0;border-radius:12px;background:#2563eb;color:#fff;font:inherit;font-weight:800;cursor:pointer">✅ فعّل اشتراكي</button><div data-m2 style="min-height:1.4rem;margin-top:.4rem;font-size:.9rem"></div></div></div>';
    document.body.appendChild(ov); document.body.style.overflow = 'hidden';
    const q = s => ov.querySelector(s), close = () => { ov.remove(); document.body.style.overflow = ''; };
    q('[data-x]').onclick = close; ov.onclick = e => { if (e.target === ov) close(); };
    q('[data-wa]').onclick = () => {
      const em = q('[data-em]').value.trim().toLowerCase();
      if (!isGmail(em)) { q('[data-m1]').innerHTML = '<span style="color:#f87171">اكتب بريد Gmail صحيحاً ينتهي بـ @gmail.com</span>'; return; }
      localStorage.setItem(LS.email, em);
      const txt = 'السلام عليكم ' + CFG.teacher + '\nأريد الاشتراك الشهري في مكتبتي التعليمية (فتح كل التجارب).\nبريدي: ' + em + '\nالصف: ' + g + (name ? '\nالتجربة: ' + name : '');
      window.open('https://wa.me/' + CFG.whatsapp + '?text=' + encodeURIComponent(txt), '_blank');
      q('[data-m1]').innerHTML = '<span style="color:#34d399">تم فتح واتساب. بعد إتمام الدفع سيصلك كود التفعيل، الصقه في الخانة أدناه.</span>';
    };
    q('[data-ac]').onclick = async () => {
      const em = q('[data-em]').value.trim().toLowerCase(), code = q('[data-cd]').value.trim();
      if (!isGmail(em)) { q('[data-m2]').innerHTML = '<span style="color:#f87171">اكتب بريدك أولاً في الخانة ①</span>'; return; }
      q('[data-m2]').textContent = 'جارٍ التحقق...';
      const r = await verify(em, code);
      if (!r.ok) { q('[data-m2]').innerHTML = '<span style="color:#f87171">' + r.msg + '</span>'; return; }
      localStorage.setItem(LS.email, em); localStorage.setItem(LS.sub, JSON.stringify({ email: em, code })); subOK = true; subExp = r.exp;
      q('[data-m2]').innerHTML = '<span style="color:#34d399;font-weight:800">✅ تم التفعيل حتى ' + fmt(r.exp) + '</span>';
      refresh(); setTimeout(close, 1400);
    };
  }

  /* ===== تمييز البطاقات المقفلة وشريط الحالة ===== */
  function tag(c, text, css) {
    let t = c.querySelector('.free-tag'); if (!t) { const top = c.querySelector('.lesson-top'); if (!top) return; t = document.createElement('span'); t.className = 'free-tag'; top.appendChild(t); }
    t.textContent = text; t.style.cssText = css || '';
  }
  function decorate() {
    const c = document.getElementById('labCardsContainer'); if (!c) return;
    const old = document.getElementById('subStatus'); if (old) old.remove();
    if (!active()) return;
    cards().forEach((card, i) => {
      const hint = [...card.querySelectorAll('p')].find(p => /اضغط لفتح|اشترك لفتح/.test(p.textContent));
      if (i < CFG.free) { tag(card, '🎁 مجانية', ''); } else if (!subOK) { tag(card, '🔒 للمشتركين', 'background:rgba(245,158,11,.18);color:#fbbf24;border-color:rgba(245,158,11,.4)'); if (hint) { hint.textContent = '🔒 اشترك لفتح هذه التجربة'; hint.style.color = '#fbbf24'; } }
      else { tag(card, '✅ مفتوحة', ''); if (hint) { hint.textContent = 'اضغط لفتح التجربة العملية ⬇️'; hint.style.color = '#38bdf8'; } }
    });
    const bar = document.createElement('div'); bar.id = 'subStatus';
    bar.style.cssText = 'margin-bottom:.8rem;padding:.65rem .9rem;border-radius:12px;font-weight:800;display:flex;justify-content:space-between;align-items:center;gap:.5rem;flex-wrap:wrap;' + (subOK ? 'background:rgba(22,163,74,.15);color:#34d399;border:1px solid rgba(22,163,74,.4)' : 'background:rgba(245,158,11,.12);color:#fbbf24;border:1px solid rgba(245,158,11,.4)');
    bar.innerHTML = subOK ? '<span>✅ مشترك حتى ' + fmt(subExp) + '</span>' : '<span>🎁 تجربة مجانية في كل فصل، والباقي بالاشتراك الشهري</span><button type="button" style="padding:.4rem .9rem;border:0;border-radius:999px;background:#d97706;color:#fff;font:inherit;font-weight:800;cursor:pointer">اشترك الآن</button>';
    const b = bar.querySelector('button'); if (b) b.onclick = () => openSub('');
    c.parentNode.insertBefore(bar, c);
  }
  function refresh() { const v = document.getElementById('view-lab'); if (v && v.classList.contains('is-open') && typeof window.renderLabView === 'function') window.renderLabView(); }

  /* اعتراض الضغط على البطاقات المقفلة قبل أن تفتح */
  document.addEventListener('click', e => {
    if (!active() || subOK) return;
    const card = e.target.closest && e.target.closest('#labCardsContainer .lesson-card'); if (!card) return;
    const i = cards().indexOf(card); if (i < CFG.free) return;
    e.preventDefault(); e.stopPropagation(); e.stopImmediatePropagation();
    const h = card.querySelector('h4'); openSub(h ? h.textContent : '');
  }, true);

  const prev = window.renderLabView;
  window.renderLabView = function () { prev(); decorate(); };

  /* استعادة الاشتراك المحفوظ عند فتح الموقع */
  (async function init() {
    try { const s = JSON.parse(localStorage.getItem(LS.sub) || 'null'); if (!s) return; const r = await verify(s.email, s.code); if (r.ok) { subOK = true; subExp = r.exp; refresh(); } else localStorage.removeItem(LS.sub); } catch (e) { }
  })();
})();
