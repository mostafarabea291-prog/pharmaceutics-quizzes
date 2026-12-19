# Pharmaceutics Quiz Portal

موقع تعليمي متكامل يضم **12 كويزًا تفاعليًا** في مادة **Pharmaceutics** (بإجمالي **390 سؤالًا**) بالترتيب المعتمد، جاهز للرفع والنشر مباشرة على استضافة Static Website مثل **Netlify** أو **GitHub Pages** أو **Cloudflare Pages**.

## هيكل المشروع

```text
pharmaceutics-quiz-portal/
├── index.html                  # الصفحة الرئيسية (تجمع كل المحاضرات الـ12)
├── assets/
│   ├── portal.css              # تصميم متجاوب للهواتف والكمبيوتر (بدون خطوط خارجية)
│   └── portal.js               # تصفية المواضيع، البحث، الوضع الفاتح/الداكن، وتخزين آمن
├── quizzes/
│   ├── dosage-forms-1.html     # 01 - Lecture 1 (35 MCQs)
│   ├── dosage-forms-2.html     # 02 - Lecture 2 (30 MCQs)
│   ├── dosage-forms-3.html     # 03 - Lecture 3 (30 MCQs)
│   ├── dosage-forms-4.html     # 04 - Lecture 4 (30 MCQs)
│   ├── dosage-forms-5.html     # 05 - Lecture 5 (30 MCQs)
│   ├── colloids-1.html         # 06 - Properties of Colloids (20 MCQs)
│   ├── colloids-2.html         # 07 - Lecture 7 (30 MCQs)
│   ├── suspensions-1.html      # 08 - Lecture 8 (30 MCQs)
│   ├── suspensions-2.html      # 09 - Lecture 10 (40 MCQs)
│   ├── emulsions-1.html        # 10 - Lecture 11 (40 MCQs)
│   ├── emulsions-2.html        # 11 - Lecture 12 (30 MCQs)
│   └── emulsions-3.html        # 12 - Elite Examination MCQ Bank (45 MCQs)
├── original-files/             # نسخ أصلية مطابقة للملفات الـ12 بالأسماء المعتمدة
├── AUDIT_REPORT.md             # تقرير المراجعة الفنية والاختبارات لكل كويز
├── netlify.toml                # إعدادات نشر Netlify
├── _headers                    # ترويسات UTF-8 والأمان
└── README.md                   # هذا الملف
```

## الروابط بعد النشر

بعد رفع المجلد على أي استضافة، استبدل `YOUR-DOMAIN` برابط موقعك:

- الرابط الرئيسي: `https://YOUR-DOMAIN/`
- الروابط المستقلة للكويزات:
  - `https://YOUR-DOMAIN/quizzes/dosage-forms-1.html`
  - `https://YOUR-DOMAIN/quizzes/dosage-forms-2.html`
  - `https://YOUR-DOMAIN/quizzes/dosage-forms-3.html`
  - `https://YOUR-DOMAIN/quizzes/dosage-forms-4.html`
  - `https://YOUR-DOMAIN/quizzes/dosage-forms-5.html`
  - `https://YOUR-DOMAIN/quizzes/colloids-1.html`
  - `https://YOUR-DOMAIN/quizzes/colloids-2.html`
  - `https://YOUR-DOMAIN/quizzes/suspensions-1.html`
  - `https://YOUR-DOMAIN/quizzes/suspensions-2.html`
  - `https://YOUR-DOMAIN/quizzes/emulsions-1.html`
  - `https://YOUR-DOMAIN/quizzes/emulsions-2.html`
  - `https://YOUR-DOMAIN/quizzes/emulsions-3.html`

## طريقة النشر (خطوتان — الأسهل والأسرع)

### الخيار 1: Netlify Drop (الأسهل — دقيقة واحدة)
1. فك ضغط ملف `pharmaceutics-quiz-portal.zip`.
2. افتح موقع [app.netlify.com/drop](https://app.netlify.com/drop).
3. اسحب مجلد `pharmaceutics-quiz-portal` وأفلته داخل الصفحة.
4. ستحصل فورًا على رابط HTTPS عام جاهز للمشاركة مع الطلاب على Telegram (ويفتح في Safari وChrome دون شاشة بيضاء).

### الخيار 2: GitHub Pages
1. أنشئ مستودعًا (Repository) عامًا على GitHub.
2. ارفع محتويات مجلد `pharmaceutics-quiz-portal` إلى جذر المستودع (`main`).
3. من **Settings → Pages**، اختر Branch: `main` والمجلد `/ (root)` ثم اضغط **Save**.
4. سيعمل الموقع خلال دقيقة على: `https://<username>.github.io/<repo-name>/`.

## التشغيل محليًا للاختبار

من داخل مجلد المشروع شغّل:

```bash
python3 -m http.server 8000
```

ثم افتح `http://localhost:8000` في المتصفح.

## ملاحظة للطلاب عند المشاركة على Telegram

لمنع ظهور أي شاشة بيضاء أو تحميل يدوي لملفات HTML:
- شارك **الرابط المنشور (`https://...`)** وليس ملف HTML.
- اطلب من الطالب فتح الرابط في **متصفح الهاتف (Safari على iPhone أو Chrome على Android)**.
