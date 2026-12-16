<div align="center">

# Bidi Form Lab · مختبر الفورم ثنائي الاتجاه

**فورم واحد يشتغل صح بالعربي (RTL) والإنجليزي (LTR)، حتى لو الحقل فيه عربي وإنجليزي وأرقام.**
<br>
**One form that works right in Arabic (RTL) and English (LTR), even when a field mixes scripts and numbers.**

![HTML](https://img.shields.io/badge/HTML-only-0f8a52?style=flat-square)
![CSS](https://img.shields.io/badge/CSS-logical_properties-0f8a52?style=flat-square)
![JS](https://img.shields.io/badge/JavaScript-no_libraries-0f8a52?style=flat-square)
![Build](https://img.shields.io/badge/build-none-121514?style=flat-square)
![Privacy](https://img.shields.io/badge/data-never_sent-121514?style=flat-square)
![License](https://img.shields.io/badge/license-MIT-b8f5d0?style=flat-square&labelColor=121514)

<img src="docs/demo.gif" width="720" alt="Loading a mixed Arabic–English sample, switching to English and back, changing digits between ١٢٣ and 123, then comparing the sentence with and without bdi">

[العربي](#-بالعربي) · [English](#-english) · [Run it](#-التشغيل--run-it) · [License](#-الرخصة--license)

</div>

---

## 🇪🇬 بالعربي

### المشكلة في صورة واحدة

نفس الجملة ونفس البيانات. الفرق الوحيد إن القيم فوق معزولة جوه `<bdi>`:

<p align="center"><img src="docs/bdi-compare.png" width="720" alt="نفس الجملة مع bdi وبدونه: من غير عزل اسم Sara محمود بيتقلب ورقم الموبايل بيتقري بالعكس"></p>

من غير عزل:
- 🔁 **«Sara محمود» بيتقلب** وبيبان «محمود Sara».
- 📱 **رقم الموبايل بيتقري بالعكس**: `011 2345 6789` بيبان `6789 2345 011`.
- 🔀 **الأقواس بتتنقل** من مكانها.

السبب إن خوارزمية Unicode Bidi بتخمّن اتجاه كل حتة من الحروف اللي جنبها. `<bdi>` بيقولها: «القيمة دي جزيرة لوحدها، احسب اتجاهها جواها بس».

### إيه اللي في الديمو

| | الحاجة | الطريقة |
|:-:|---|---|
| 🌐 | تبديل اللغة | زر بيغيّر `lang` و`dir` على `<html>` ويترجم النصوص بس، **فالمدخلات ما بتتمسحش** |
| 📐 | الـ layout | CSS logical properties (`margin-inline` و`padding-block` و`inset-inline-end`…): ملف CSS واحد للاتجاهين |
| ➡️ | الإيميل والموبايل والمبلغ والتاريخ | `dir="ltr"` دايمًا |
| 🔄 | الاسم والملاحظات | `dir="auto"`، والصفحة بتقولك الاتجاه اللي المتصفح اختاره وإنت بتكتب |
| 🏝️ | المعاينة | كل قيمة جوه `<bdi>`، ومعاها مقارنة لنفس الجملة من غير عزل |
| 🧩 | نصوص الواجهة | القيم اللي بتتحط جوه الرسايل بتتعزل بـ FSI/PDI ‏(`U+2068` / `U+2069`) |
| 💷 | المبلغ والتاريخ | `Intl.NumberFormat` بعملة EGP و`Intl.DateTimeFormat` |
| 🔢 | شكل الأرقام | ١٢٣ أو 123، **مستقل عن اللغة** (`numberingSystem: 'arab' \| 'latn'`) |
| ⌨️ | الإدخال | المبلغ والموبايل بيقبلوا أرقام عربية أو لاتينية، و`٬ ٫` أو `, .`، و`+20` أو `0020` |
| ⚠️ | الأخطاء | رسالة تحت كل حقل، و`aria-invalid`، وملخص فوق الفورم بيوديك للحقل، بالعربي والإنجليزي |
| 🔒 | الخصوصية | بيانات وهمية بس، ومفيش `fetch` ولا `action` ولا `localStorage` |

### نفس الفورم في الاتجاهين

<table>
<tr>
<th align="center">عربي · RTL</th>
<th align="center">English · LTR</th>
</tr>
<tr>
<td><img src="docs/form-ar.png" width="360" alt="الفورم بالعربي"></td>
<td><img src="docs/form-en.png" width="360" alt="The form in English with the same values"></td>
</tr>
</table>

> 💡 القيم نفسها في الصورتين: تقليب اللغة ما مسحش ولا حرف.

### الأرقام: اختيار مستقل عن اللغة

<table>
<tr>
<th align="center">١٢٣ · <code>arab</code></th>
<th align="center">123 · <code>latn</code></th>
</tr>
<tr>
<td><img src="docs/digits-arab.png" width="360" alt="المعاينة بأرقام عربية"></td>
<td><img src="docs/digits-latn.png" width="360" alt="المعاينة بأرقام لاتينية"></td>
</tr>
</table>

### أخطاء واضحة · والوضع الغامق

<table>
<tr>
<th align="center">الأخطاء</th>
<th align="center">Dark mode</th>
</tr>
<tr>
<td><img src="docs/errors.png" width="360" alt="رسائل الأخطاء وملخصها"></td>
<td valign="top"><img src="docs/dark-mobile.png" width="360" alt="الوضع الغامق على الموبايل"></td>
</tr>
</table>

### إزاي البيانات بتمشي جوه الصفحة

```mermaid
flowchart LR
  A["⌨️ إدخال المستخدم<br>١٬٢٥٠٫٥٠ · +20 1…"] --> B["🔧 توحيد<br>أرقام عربية ← لاتينية"]
  B --> C{"✅ تحقق"}
  C -- غلط --> E["⚠️ رسالة + aria-invalid<br>+ ملخص"]
  C -- تمام --> D["💷 Intl<br>عملة · تاريخ · شكل الأرقام"]
  D --> F["🏝️ #lt;bdi#gt; في المعاينة"]
  L["🌐 زر اللغة"] -. "lang + dir + نصوص بس" .-> F
```

### جرّب بنفسك (٦ خطوات)

1. دوس مثال **«Sara محمود» و1,250.50** وبص على الجملة في المعاينة.
2. علّم على **«اعرض نفس الجملة من غير عزل»** وقارن.
3. دوس **English**: الاتجاه والنصوص بيتغيروا، والمدخلات زي ما هي.
4. بدّل الأرقام بين **١٢٣ و123**: المعاينة والرسائل بتتغير، واللغة لأ.
5. اكتب في الاسم حرف عربي الأول وبعدين جرّب تبدأ بحرف إنجليزي، وبص على شارة **«الاتجاه دلوقتي»**.
6. دوس **«بيانات غلط»** واستخدم الكيبورد بس (Tab وEnter ومسافة).

---

## 🌍 English

### The problem
Arabic reads right to left; English, emails and numbers read left to right. When they share a line, the Unicode Bidi algorithm guesses the order from neighbouring characters, and it often guesses wrong. In the screenshot above, the bottom sentence has no isolation: “Sara محمود” flips, the phone number reads backwards and the brackets move. Wrapping each value in `<bdi>` fixes all three.

### What the demo shows
- **Language switch without data loss:** only `lang`, `dir` and UI texts change; input values are never touched.
- **One stylesheet for both directions,** built on CSS logical properties.
- **Fixed vs automatic direction:** email, mobile, amount and date are `dir="ltr"`; name and notes are `dir="auto"`, with a live badge showing the direction the browser picked.
- **Isolation:** `<bdi>` in the preview, FSI/PDI marks for values inside UI strings, and a side-by-side “without bdi” comparison.
- **Intl formatting:** `Intl.NumberFormat` (EGP) and `Intl.DateTimeFormat`, plus a digit-shape switch (١٢٣ / 123) independent of the language.
- **Forgiving input:** Arabic or Latin digits, `٬ ٫` or `, .` separators, `+20` / `0020` mobile prefixes.
- **Accessible errors:** a message under each field, `aria-invalid`, and a focusable summary that jumps to the field, in both languages.
- **Private by design:** fake samples only; no `fetch`, no form `action`, no `localStorage`, `autocomplete="off"`.

### Try it
Load the «Sara محمود» sample → tick “show without isolation” → press **English** → switch digits → load the invalid sample and use only the keyboard.

---

## 🚀 التشغيل · Run it

```bash
# اختيار ١: افتح الملف على طول · Option 1: just open it
open index.html            # macOS
start index.html           # Windows
xdg-open index.html        # Linux

# اختيار ٢: سيرفر محلي · Option 2: local server
python3 -m http.server 8000   # → http://localhost:8000
```

مفيش حاجة تتسطب، ومفيش build. · Nothing to install, no build step.

## 📁 الملفات · Files

```
bidi-form-lab/
├── index.html    ← الهيكل والـ labels · markup & labels
├── styles.css    ← logical properties، فاتح/غامق · light/dark
├── app.js        ← الترجمة، Intl، التحقق، المعاينة · i18n, Intl, validation, preview
├── docs/         ← صور الـ README · README images
├── LICENSE       ← MIT
└── README.md
```

<details>
<summary><b>🧠 ملاحظات تقنية · Technical notes</b></summary>

- `<bdi>` من غير `dir` بيتعامل كأنه `dir="auto"`. حطّينا `dir="ltr"` صريح للإيميل والموبايل لأن اتجاههم معروف.
- `dir="auto"` بياخد الاتجاه من **أول حرف قوي**، والأرقام مش حروف قوية، فـ«١٢ أحمد» هيبقى RTL و«12 Ali» هيبقى LTR.
- منتقي التاريخ `<input type="date">` شكله بيتبع لغة المتصفح، مش `lang` الصفحة. عشان كده المعاينة بتتنسق بـ `Intl`.
- `ar-EG` مع `numberingSystem: 'latn'` بيدي «‏1,250.50 ج.م.‏» وفيها علامات RLM من CLDR، فبنعزلها برضه.
- Logical corners (`border-start-end-radius`) بتمشي على اتجاه العنصر نفسه، فحقل `dir="ltr"` جوه صفحة RTL محتاج معاملة خاصة. شوف `.affix` في `styles.css`.

</details>

## 📜 الرخصة · License

[MIT](LICENSE): استخدمه وعدّل عليه بحرية، بشرط تحتفظ بإشعار الرخصة. · Use and modify freely; keep the license notice.
