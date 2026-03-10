# نجد الشمال - دليل المشروع الكامل (PRD A to Z)

## 🗒️ نظرة عامة على المشروع (Project Overview)
المشروع هو صفحة هبوط (Landing Page) فاخرة لموقع نجد الشمال (Najd Alshamal) لبيع منتجات الكولاجين المستوردة، يتميز بالتصميم الأرجواني والذهبي الفخم (Premium Purple & Gold Design).

## 📂 القائمة النهائية للملفات (FINAL FILE LIST)
**⚠️ هذه هي القائمة الكاملة التي يجب رفعها على Vercel فقط:**

1.  `index.html` (الصفحة الرئيسية)
2.  `how-it-works.html`
3.  `about.html`
4.  `contact.html`
5.  `guarantee.html`
6.  `results.html`
7.  `products.html`
8.  `product-details.html`
9.  `style.css` (ملف التنسيق الأساسي)
10. `najd-style.css` (ملف التنسيق الإضافي الفاخر)
11. `main.js` (ملف البرمجة)
12. `vercel.json` (ملف الإعدادات)
13. `.gitignore`
**🖼️ الصور (يجب رفع كل هذه الصور في المجلد الرئيسي مباشرة):**
- `1.png`, `2.png`
- `all_of_them_in_pictures.png`
- `product-dtx.png`, `product-mane.png`, `product-pink.png`, `product-vitac.png`
- `Whisk_dtx_collagen.png`, `whisk_collagen_vita_c.png`
- `gluta_collagen_vita_c.webp`, `manee_gluta_collgaen_with_model.png`, `q10_plus.webp`

---

## 🏗️ التقنيات المستخدمة (Tech Stack)
- **Front-end**: HTML5, CSS3, Vanilla JavaScript.
- **Fonts**: Montserrat (EN), Noto Kufi Arabic, Tajawal (AR).
- **Deployment**: Vercel Static Hosting.
- **Encoding**: UTF-8 (لضمان صحة النصوص العربية).

---

## ⚡ الـ Prompts الأساسية (للاستخدام مع أدوات AI أخرى)
إذا أردت إنشاء الموقع من جديد في أي أداة AI، استخدم هذا الـ Prompt:

> "Build a premium Landing Page for an ecommerce brand called 'Najd Alshamal' selling imported Collagen. Use a luxury color palette of Deep Purple (#2B0839) and Gold (#C5A059). The site must be RTL (Arabic) with English subtitles. Key sections: Hero with product image, 4-Package Grid (Bundle offers), 'What's Inside' section with circular product cards, Before/After results image grid, and a floating WhatsApp button (+971 50 5964516). Ensure the site is 100% responsive and uses Google Fonts (Tajawal/Noto Kufi Arabic). All assets must be in the root directory for simple Vercel/Netlify hosting."

---

## 🛠️ أهم الإعدادات التقنية (Key Technical Fixes)
1. **مسارات "مسطحة" (Flat Paths)**: لضمان عمل الصور على Vercel، تم وضع الصور بجانب الـ HTML مباشرة لتقليل أخطاء 404.
2. **الترميز (UTF-8 with NO BOM)**: لضمان عدم ظهور رموز غريبة مثل `????` في الخوادم العالمية.
3. **التصميم المتجاوب (Responsive)**: استخدام `flex-wrap: wrap` و `clamp()` للأحجام ليعمل الموقع على كل الأجهزة.
