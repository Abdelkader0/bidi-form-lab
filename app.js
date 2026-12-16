// Bidi Form Lab — plain JavaScript, no libraries, no network, no storage.
// Nothing typed here leaves the page: there is no fetch, no form action and no localStorage.
{
  const FIELDS = ['name', 'email', 'phone', 'amount', 'date', 'notes'];
  const el = Object.fromEntries(FIELDS.map(k => [k, document.getElementById(k)]));
  const form = document.getElementById('f');
  const $ = id => document.getElementById(id);

  // ui language and digit shape are two independent choices
  const state = { lang: 'ar', nu: 'arab', errors: {}, submitted: false };

  // ---------- texts ----------
  // {x} placeholders: numbers are formatted with Intl, strings get the chosen digit shape.
  const T = {
    ar: {
      docTitle: 'مختبر الفورم ثنائي الاتجاه',
      title: 'مختبر الفورم ثنائي الاتجاه',
      subtitle: 'جرّب فورم بيشتغل صح بالعربي (RTL) والإنجليزي (LTR)، حتى لو الحقل الواحد فيه عربي وإنجليزي وأرقام.',
      switchTo: 'English', switchAria: 'Switch to English', switchLang: 'en',
      digits: 'شكل الأرقام',
      examples: 'أمثلة جاهزة',
      exSample: '«{who}» ومبلغ {amt}',
      exBad: 'بيانات غلط عشان تشوف الأخطاء',
      fakeNote: 'كل الأمثلة بيانات وهمية. الصفحة مش بتبعت ولا بتخزن أي حاجة بتكتبها.',
      name: 'الاسم',
      nameHint: 'اتجاهه تلقائي `dir="auto"`: بياخد اتجاه أول حرف تكتبه.',
      email: 'الإيميل',
      emailHint: 'دايمًا من الشمال لليمين `dir="ltr"`.',
      phone: 'رقم الموبايل',
      phoneHint: 'موبايل مصري من {n11} رقم، بأرقام عربية أو لاتينية. اتجاهه LTR.',
      amount: 'المبلغ بالجنيه المصري',
      currency: 'ج.م',
      amountHint: 'ينفع ١٬٢٥٠٫٥٠ أو 1,250.50، ولحد رقمين بعد العلامة العشرية.',
      date: 'التاريخ',
      dateHint: 'شكل منتقي التاريخ بيتبع لغة المتصفح، والمعاينة بتتنسق بـ Intl.',
      notes: 'ملاحظات (اختياري)',
      notesHint: 'اتجاهها تلقائي زي الاسم.',
      dirNow: 'الاتجاه دلوقتي: {d}',
      dirEmpty: 'الاتجاه: لسه فاضي',
      rtl: 'يمين لشمال', ltr: 'شمال ليمين',
      counter: '{n} من {max} حرف',
      check: 'راجع البيانات',
      reset: 'امسح الكل',
      ok: 'كله تمام. مفيش حاجة اتبعتت ولا اتخزنت، دي معاينة بس.',
      cleared: 'اتمسح كل اللي في الفورم.',
      summary: 'محتاج تصلّح دول ({n}):',
      preview: 'المعاينة',
      previewNote: 'كل قيمة معزولة جوه `<bdi>` فبتاخد اتجاهها من غير ما تلخبط اللي حواليها.',
      sentenceH: 'جملة فيها كل القيم',
      sentence: 'العميل {name} (موبايل {phone}) دفع {amount} يوم {date}.',
      withBdi: 'مع `bdi`',
      withoutBdi: 'من غير `bdi`: لاحظ الأقواس والأرقام بتتنقل',
      showBroken: 'اعرض نفس الجملة من غير عزل',
      notNumber: '(مش رقم صالح)',
      foot: 'Bidi Form Lab: HTML وCSS وJavaScript بس، من غير مكتبات ومن غير إرسال.',
      nameReq: 'اكتب الاسم.',
      nameShort: 'الاسم لازم يكون حرفين على الأقل.',
      emailReq: 'اكتب الإيميل.',
      emailBad: 'الإيميل مش مظبوط. اكتبه بالشكل ده: `name@example.com`',
      phoneReq: 'اكتب رقم الموبايل.',
      phoneBad: 'الرقم لازم يكون {n11} رقم ويبدأ بـ {p0} أو {p1} أو {p2} أو {p5}.',
      amountReq: 'اكتب المبلغ.',
      amountBad: 'اكتب المبلغ بالأرقام بس، زي ١٬٢٥٠٫٥٠ أو 1250.50.',
      amountDec: 'مسموح برقمين بس بعد العلامة العشرية (قروش).',
      amountZero: 'المبلغ لازم يكون أكبر من صفر.',
      dateReq: 'اختار التاريخ.',
      dateBad: 'التاريخ ده مش صحيح.'
    },
    en: {
      docTitle: 'Bidi Form Lab',
      title: 'Bidi Form Lab',
      subtitle: 'Try a form that works in Arabic (RTL) and English (LTR), even when one field mixes Arabic, English and numbers.',
      switchTo: 'عربي', switchAria: 'التحويل للعربي', switchLang: 'ar',
      digits: 'Digits',
      examples: 'Ready-made samples',
      exSample: '«{who}» and {amt}',
      exBad: 'Invalid data to see the errors',
      fakeNote: 'All samples are fake. This page never sends or stores anything you type.',
      name: 'Name',
      nameHint: 'Direction is automatic (`dir="auto"`): it follows the first letter you type.',
      email: 'Email',
      emailHint: 'Always left to right (`dir="ltr"`).',
      phone: 'Mobile number',
      phoneHint: 'Egyptian mobile, {n11} digits, Arabic or Latin digits. Always LTR.',
      amount: 'Amount in Egyptian pounds',
      currency: 'EGP',
      amountHint: '١٬٢٥٠٫٥٠ or 1,250.50 both work, up to two decimal places.',
      date: 'Date',
      dateHint: 'The date picker follows the browser language; the preview is formatted with Intl.',
      notes: 'Notes (optional)',
      notesHint: 'Direction is automatic, like the name.',
      dirNow: 'Direction now: {d}',
      dirEmpty: 'Direction: still empty',
      rtl: 'right to left', ltr: 'left to right',
      counter: '{n} of {max} characters',
      check: 'Check details',
      reset: 'Clear all',
      ok: 'All good. Nothing was sent or stored; this is only a preview.',
      cleared: 'The form was cleared.',
      summary: 'Please fix these ({n}):',
      preview: 'Preview',
      previewNote: 'Each value sits in its own `<bdi>`, so it keeps its direction without scrambling the text around it.',
      sentenceH: 'A sentence with every value',
      sentence: 'Customer {name} (mobile {phone}) paid {amount} on {date}.',
      withBdi: 'With `bdi`',
      withoutBdi: 'Without `bdi`: watch the brackets and numbers move',
      showBroken: 'Show the same sentence without isolation',
      notNumber: '(not a valid number)',
      foot: 'Bidi Form Lab: just HTML, CSS and JavaScript. No libraries, nothing is sent.',
      nameReq: 'Enter a name.',
      nameShort: 'The name needs at least 2 characters.',
      emailReq: 'Enter an email address.',
      emailBad: 'That email doesn’t look right. Use this shape: `name@example.com`',
      phoneReq: 'Enter a mobile number.',
      phoneBad: 'The number must be {n11} digits and start with {p0}, {p1}, {p2} or {p5}.',
      amountReq: 'Enter an amount.',
      amountBad: 'Use digits only, like 1250.50 or ١٬٢٥٠٫٥٠.',
      amountDec: 'Only two digits are allowed after the decimal point (piastres).',
      amountZero: 'The amount must be more than zero.',
      dateReq: 'Choose a date.',
      dateBad: 'That date isn’t valid.'
    }
  };
  const DEFAULTS = { n11: 11, max: 500, p0: '010', p1: '011', p2: '012', p5: '015' };

  // ---------- digits & Intl ----------
  const locale = () => (state.lang === 'ar' ? 'ar-EG' : 'en-EG');
  const toLatin = s => s
    .replace(/[٠-٩]/g, c => String(c.charCodeAt(0) - 0x0660))   // Arabic-Indic ٠-٩
    .replace(/[۰-۹]/g, c => String(c.charCodeAt(0) - 0x06F0));  // Persian ۰-۹
  const shape = s => (state.nu === 'arab'
    ? String(s).replace(/[0-9]/g, c => String.fromCharCode(0x0660 + +c))
    : toLatin(String(s)));
  const fmtInt = n => new Intl.NumberFormat(locale(), { numberingSystem: state.nu }).format(n);
  const fmtMoney = n => new Intl.NumberFormat(locale(), {
    style: 'currency', currency: 'EGP', numberingSystem: state.nu,
    minimumFractionDigits: 2, maximumFractionDigits: 2
  }).format(n);
  const fmtDate = iso => {
    const [y, m, d] = iso.split('-').map(Number);     // build a local date: no UTC shift
    return new Intl.DateTimeFormat(locale(), {
      weekday: 'long', day: 'numeric', month: 'long', year: 'numeric',
      calendar: 'gregory', numberingSystem: state.nu
    }).format(new Date(y, m - 1, d));
  };

  // Each inserted value is wrapped in FSI…PDI (U+2068 / U+2069), the plain-text twin of <bdi>.
  // Without it "٠١٠, ٠١١, ٠١٢" inside an English sentence is shown in reverse order.
  const t = (key, params = {}) => (T[state.lang][key] ?? key).replace(/\{(\w+)\}/g, (_, p) => {
    const v = p in params ? params[p] : DEFAULTS[p];
    return '\u2068' + (typeof v === 'number' ? fmtInt(v) : shape(v ?? '')) + '\u2069';
  });

  // Put text into a node. `backticks` become <code dir="ltr">, an isolated LTR run,
  // so tokens like dir="auto" or name@example.com never flip inside Arabic text.
  function rich(node, str) {
    node.replaceChildren(...str.split(/`([^`]+)`/).map((part, i) => {
      if (i % 2 === 0) return document.createTextNode(part);
      const c = document.createElement('code');
      c.dir = 'ltr';
      c.textContent = part;
      return c;
    }));
  }

  // Fill {slots} of a raw template with nodes, isolating each value in its own <bdi>.
  function fill(template, slots) {
    return template.split(/(\{\w+\})/).filter(Boolean).map(part => {
      const m = part.match(/^\{(\w+)\}$/);
      return m && slots[m[1]] ? slots[m[1]] : document.createTextNode(part);
    });
  }

  // ---------- parsing ----------
  // Accepts ١٬٢٥٠٫٥٠, 1,250.50, 1250.5, ١٢٥٠.٥ … returns {value} or {err}
  function parseAmount(raw) {
    let s = toLatin(raw.trim())
      .replace(/[\s  ‎‏]/g, '')
      .replace(/[٬،]/g, ',')   // Arabic thousands separator / Arabic comma
      .replace(/٫/g, '.');          // Arabic decimal separator
    if (!/^[\d.,]+$/.test(s) || (s.match(/\./g) || []).length > 1) return { err: 'amountBad' };
    let [int, dec = null] = s.split('.');
    if (int === '' && dec) int = '0';    // ٫٥ or .5 means 0.5
    if (int.includes(',') && !/^\d{1,3}(,\d{3})+$/.test(int)) return { err: 'amountBad' };
    const digits = int.replace(/,/g, '');
    if (!/^\d+$/.test(digits) || (dec !== null && !/^\d+$/.test(dec))) return { err: 'amountBad' };
    if (dec && dec.length > 2) return { err: 'amountDec' };
    const value = Number(digits + (dec ? '.' + dec : ''));
    if (!(value > 0)) return { err: 'amountZero' };
    return { value };
  }

  // Egyptian mobile: 01[0125] + 8 digits. Accepts +20 / 0020, spaces, dashes, Arabic digits.
  function normPhone(raw) {
    let s = toLatin(raw).replace(/[\s\-().‎‏]/g, '');
    if (s.startsWith('+20')) s = '0' + s.slice(3);
    else if (s.startsWith('0020')) s = '0' + s.slice(4);
    return /^01[0125]\d{8}$/.test(s) ? s : null;
  }
  const groupPhone = s => `${s.slice(0, 3)} ${s.slice(3, 7)} ${s.slice(7)}`;

  // ---------- validation ----------
  const RULES = {
    name: v => (!v.trim() ? 'nameReq' : [...v.trim()].length < 2 ? 'nameShort' : ''),
    email: v => (!v.trim() ? 'emailReq' : /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)*\.[^\s@.]{2,}$/.test(v.trim()) ? '' : 'emailBad'),
    phone: v => (!v.trim() ? 'phoneReq' : normPhone(v) ? '' : 'phoneBad'),
    amount: v => (!v.trim() ? 'amountReq' : parseAmount(v).err || ''),
    date: v => (v ? '' : el.date.validity.badInput ? 'dateBad' : 'dateReq'),
    notes: () => ''
  };

  function validate(k) {
    const code = RULES[k](el[k].value);
    if (code) state.errors[k] = code; else delete state.errors[k];
    showError(k);
    return !code;
  }

  function showError(k) {
    const box = $(k + '-err');
    if (!box) return;
    const code = state.errors[k];
    box.hidden = !code;
    rich(box, code ? t(code) : '');
    if (code) el[k].setAttribute('aria-invalid', 'true'); else el[k].removeAttribute('aria-invalid');
  }

  function renderSummary() {
    const box = $('summary');
    const keys = FIELDS.filter(k => state.errors[k]);
    if (!state.submitted || !keys.length) { box.hidden = true; box.replaceChildren(); return; }
    const p = document.createElement('p');
    p.textContent = t('summary', { n: keys.length });
    const ul = document.createElement('ul');
    for (const k of keys) {
      const li = document.createElement('li');
      const b = document.createElement('button');
      b.type = 'button';
      rich(b, `${t(k)}: ${t(state.errors[k])}`);
      b.addEventListener('click', () => el[k].focus());
      li.append(b);
      ul.append(li);
    }
    box.replaceChildren(p, ul);
    box.hidden = false;
  }

  // ---------- direction readout for dir="auto" fields ----------
  function detectDir(node) {
    if (!node.value.trim()) return null;
    try { return node.matches(':dir(rtl)') ? 'rtl' : 'ltr'; } catch {
      // fallback for browsers without :dir(): first strong character wins
      const m = node.value.match(/[\p{L}]/u);
      return m && /[֐-ࣿיִ-﷿ﹰ-﻿]/.test(m[0]) ? 'rtl' : 'ltr';
    }
  }
  function renderDirTags() {
    for (const k of ['name', 'notes']) {
      const d = detectDir(el[k]);
      $(k + '-dir').textContent = d ? t('dirNow', { d: t(d) }) : t('dirEmpty');
    }
  }

  // ---------- preview ----------
  // returns {text, dir} where dir is what <bdi dir> should be ('' = auto)
  function display(k) {
    const v = el[k].value;
    if (!v.trim()) return null;
    switch (k) {
      case 'email': return { text: v.trim(), dir: 'ltr' };
      case 'phone': { const p = normPhone(v); return { text: shape(p ? groupPhone(p) : v.trim()), dir: 'ltr' }; }
      case 'amount': { const r = parseAmount(v); return r.err ? { text: v.trim(), dir: '', bad: true } : { text: fmtMoney(r.value), dir: '' }; }
      case 'date': return { text: fmtDate(v), dir: '' };
      default: return { text: k === 'notes' ? v : v.trim(), dir: '' };
    }
  }

  function bdi(text, dir) {
    const b = document.createElement('bdi');
    if (dir) b.dir = dir;
    b.textContent = text;
    return b;
  }

  function renderPreview() {
    const dl = $('pv');
    const out = [];
    for (const k of FIELDS) {
      const dt = document.createElement('dt');
      dt.textContent = t(k);
      const dd = document.createElement('dd');
      dd.className = k;
      const v = display(k);
      if (!v) {
        const s = document.createElement('span');
        s.className = 'empty';
        s.textContent = '—';
        dd.append(s);
      } else {
        dd.append(bdi(v.text, v.dir));
        const tag = document.createElement('span');
        tag.className = 'dir';
        tag.textContent = v.bad ? t('notNumber') : (v.dir ? `dir="${v.dir}"` : 'dir="auto"');
        tag.setAttribute('dir', 'ltr');
        if (!v.bad) tag.setAttribute('aria-hidden', 'true');
        dd.append(tag);
      }
      out.push(dt, dd);
    }
    dl.replaceChildren(...out);
    renderSentence();
  }

  // Builds the sentence twice: once with every value isolated in <bdi>, once as plain text.
  function renderSentence() {
    const tpl = T[state.lang].sentence;
    const vals = {};
    for (const k of ['name', 'phone', 'amount', 'date']) vals[k] = display(k) || { text: '…', dir: '' };
    const slots = Object.fromEntries(Object.entries(vals).map(([k, v]) => [k, bdi(v.text, v.dir)]));
    $('good').replaceChildren(...fill(tpl, slots));
    $('bad').textContent = tpl.replace(/\{(\w+)\}/g, (_, k) => vals[k].text);   // same text, no isolation
  }

  function renderCounter() {
    $('notes-count').textContent = t('counter', { n: [...el.notes.value].length, max: 500 });
  }

  // ---------- language ----------
  function applyLang() {
    const root = document.documentElement;
    root.lang = state.lang;
    root.dir = state.lang === 'ar' ? 'rtl' : 'ltr';
    document.title = t('docTitle');
    for (const n of document.querySelectorAll('[data-i18n]')) rich(n, t(n.dataset.i18n));
    for (const b of document.querySelectorAll('[data-ex]')) {
      const s = SAMPLES[b.dataset.ex];
      b.replaceChildren(...(s.label
        ? fill(T[state.lang].exSample, { who: bdi(s.name), amt: bdi(s.amount) })
        : [document.createTextNode(t('exBad'))]));
    }
    const btn = $('lang');
    const span = document.createElement('span');
    span.lang = t('switchLang');
    span.dir = span.lang === 'ar' ? 'rtl' : 'ltr';
    span.textContent = t('switchTo');
    btn.replaceChildren(span);
    btn.setAttribute('aria-label', t('switchAria'));
    el.name.placeholder = state.lang === 'ar' ? 'مثلاً: أحمد Ali' : 'e.g. Sara محمود';
    el.email.placeholder = 'name@example.com';
    el.phone.placeholder = shape('010 1234 5678');
    el.amount.placeholder = shape('1,250.50').replace(/,/g, state.nu === 'arab' ? '٬' : ',')
      .replace(/\./g, state.nu === 'arab' ? '٫' : '.');
    renderAll();
  }

  function renderAll() {
    for (const k of FIELDS) showError(k);
    renderSummary();
    renderDirTags();
    renderCounter();
    renderPreview();
    const st = $('status');
    if (st.dataset.key) st.textContent = t(st.dataset.key);
  }

  function setStatus(key) {
    const st = $('status');
    st.dataset.key = key || '';
    st.textContent = key ? t(key) : '';
  }

  // ---------- samples (all fake) ----------
  const SAMPLES = {
    mixed: {
      name: 'أحمد Ali', email: 'ahmed.ali@example.com', phone: '٠١٠٠١٢٣٤٥٦٧',
      amount: '١٬٢٥٠٫٥٠', date: '2026-03-15',
      notes: 'الطلب رقم A-1029 يتسلّم يوم ٢٠ مارس (call before 5 PM).', label: true
    },
    latin: {
      name: 'Sara محمود', email: 'sara.m@example.org', phone: '+20 112 345 6789',
      amount: '1,250.50', date: '2026-07-01',
      notes: 'Deliver to مدينة نصر, building 12 (floor 3).', label: true
    },
    bad: { name: 'A', email: 'ahmed@', phone: '٠١٢٣٤', amount: '١٢٫٣٤٥', date: '', notes: '' }
  };

  function loadSample(id) {
    const s = SAMPLES[id];
    for (const k of FIELDS) el[k].value = s[k];
    setStatus('');
    if (id === 'bad') {
      state.submitted = true;
      for (const k of FIELDS) validate(k);
    } else {
      state.submitted = false;
      state.errors = {};
    }
    renderAll();
  }

  // ---------- events ----------
  $('lang').addEventListener('click', () => {
    state.lang = state.lang === 'ar' ? 'en' : 'ar';
    applyLang();                       // inputs are never touched, so typed values stay
  });

  for (const r of document.querySelectorAll('input[name=nu]')) {
    r.addEventListener('change', () => { state.nu = r.value; applyLang(); });
  }

  for (const b of document.querySelectorAll('[data-ex]')) {
    b.addEventListener('click', () => loadSample(b.dataset.ex));
  }

  // show the same sentence without <bdi> next to the isolated one
  $('cmp').addEventListener('change', e => { $('badbox').hidden = !e.target.checked; });

  form.addEventListener('input', e => {
    const k = e.target.id;
    if (!FIELDS.includes(k)) return;
    if (state.errors[k]) { validate(k); renderSummary(); }   // clear an error as soon as it is fixed
    setStatus('');
    renderDirTags();
    renderCounter();
    renderPreview();
  });

  // check a field when leaving it, but only once something was typed (or after a submit)
  form.addEventListener('focusout', e => {
    const k = e.target.id;
    if (!FIELDS.includes(k)) return;
    if (el[k].value.trim() || state.submitted) { validate(k); renderSummary(); }
  });

  form.addEventListener('submit', e => {
    e.preventDefault();                // nowhere to send: this lab never submits
    state.submitted = true;
    const ok = FIELDS.map(validate).every(Boolean);
    renderSummary();
    if (ok) { setStatus('ok'); renderPreview(); }
    else { setStatus(''); $('summary').focus(); }
  });

  form.addEventListener('reset', () => {
    setTimeout(() => {                 // let the browser clear the inputs first
      state.errors = {};
      state.submitted = false;
      setStatus('cleared');
      renderAll();
      el.name.focus();
    });
  });

  applyLang();
}
