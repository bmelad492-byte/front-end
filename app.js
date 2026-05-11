// ============================================================
//  BESHOY MILAD ACADEMY — app.js
//  Full logic: courses, lessons, tasks, AI chat, supervisor
// ============================================================

// ─── COURSE DATA ────────────────────────────────────────────
const COURSES = {
  html: {
    name: 'HTML',
    icon: '🌐',
    color: 'var(--accent-html)',
    total: 37,
    lessons: [
      { id: 1, title: 'مقدمة وما تحتاج لتعلمه', content: generateHTMLLesson(1), task: 'قم بكتابة جملة تقديمية تعرف فيها بنفسك باستخدام HTML. اكتب اسمك داخل علامة <h1> وهوايتك داخل علامة <p>.', taskHint: 'مثال: <h1>اسمي بيشوي</h1><p>هوايتي البرمجة</p>' },
      { id: 2, title: 'أدوات العمل والمحرر', content: generateHTMLLesson(2), task: 'اذكر ثلاثة محررات كود شهيرة واذكر ميزة واحدة لكل منها في إجابتك.', taskHint: 'VS Code, Sublime Text, Atom...' },
      { id: 3, title: 'أول مشروع وأول صفحة', content: generateHTMLLesson(3), task: 'أنشئ هيكل HTML كامل مع DOCTYPE و html و head و body واكتب داخلها عنوان صفحتك الأولى.', taskHint: '<!DOCTYPE html><html><head><title>...</title></head><body>...</body></html>' },
      { id: 4, title: 'العنصر Head والعناصر المتداخلة', content: generateHTMLLesson(4), task: 'أضف داخل head: title وmeta charset وmeta description لصفحتك.', taskHint: '<meta charset="UTF-8"> <meta name="description" content="...">'},
      { id: 5, title: 'العناوين Headings', content: generateHTMLLesson(5), task: 'استخدم جميع عناوين HTML من h1 حتى h6 مع كتابة نص مناسب في كل منها.', taskHint: '<h1>رئيسي</h1><h2>فرعي</h2>...' },
      { id: 6, title: 'الفقرات Paragraphs', content: generateHTMLLesson(6), task: 'اكتب ثلاث فقرات عن موضوع تحبه مع استخدام عناصر br وhr بينها.', taskHint: '<p>النص...</p><br><hr>' },
      { id: 7, title: 'عنصر div والتقسيمات', content: generateHTMLLesson(7), task: 'قسّم صفحة لثلاثة أجزاء: header، main، footer باستخدام div مع إضافة id لكل منها.', taskHint: '<div id="header">...</div>' },
      { id: 8, title: 'الروابط Links', content: generateHTMLLesson(8), task: 'أنشئ قائمة تنقل بها 4 روابط: رابط خارجي، رابط إلى قسم في الصفحة، رابط بريد إلكتروني، ورابط هاتف.', taskHint: 'href="https://..." | href="#section" | href="mailto:..." | href="tel:..."' },
      { id: 9, title: 'الصور Images', content: generateHTMLLesson(9), task: 'أضف صورة لصفحتك مع تحديد alt وwidth وheight مناسبين، ولف الصورة برابط.', taskHint: '<a href="..."><img src="..." alt="..." width="300"></a>' },
      { id: 10, title: 'القوائم Lists', content: generateHTMLLesson(10), task: 'أنشئ قائمة مرتبة ومرتبة بنقاط وقائمة تعريف (dl). اجعل قائمة النقاط داخل قائمة مرتبة (قائمة متداخلة).', taskHint: '<ol><li><ul><li>...</li></ul></li></ol>' },
      { id: 11, title: 'الجداول Tables', content: generateHTMLLesson(11), task: 'أنشئ جدول يحتوي على جدول مواعيد أسبوعي مع رأس الجدول وبيانات مناسبة.', taskHint: '<table><thead><tr><th>...</th></tr></thead><tbody>...</tbody></table>' },
      { id: 12, title: 'النماذج Forms - الجزء الأول', content: generateHTMLLesson(12), task: 'أنشئ نموذج تسجيل مستخدم يحتوي على: اسم، بريد، كلمة مرور، وزر إرسال.', taskHint: '<form><input type="text"><input type="email"><input type="password"><button>إرسال</button></form>' },
      { id: 13, title: 'النماذج Forms - الجزء الثاني', content: generateHTMLLesson(13), task: 'أضف لنموذجك: قائمة اختيار، checkbox، radio buttons، وtextarea.', taskHint: '<select><option>...</option></select><input type="checkbox"><input type="radio"><textarea></textarea>' },
      { id: 14, title: 'الإدخالات Inputs وخصائصها', content: generateHTMLLesson(14), task: 'أنشئ نموذج بحث مع autocomplete وplaceholder وrequired وpattern.', taskHint: '<input type="search" placeholder="ابحث..." required autocomplete="on">' },
      { id: 15, title: 'عناصر HTML5 الدلالية', content: generateHTMLLesson(15), task: 'أعد كتابة صفحتك باستخدام العناصر الدلالية: header, nav, main, article, aside, footer.', taskHint: 'استبدل div بعناصر semantic' },
      { id: 16, title: 'الوسائط المتعددة Audio وVideo', content: generateHTMLLesson(16), task: 'أضف عنصر audio وعنصر video مع controls وautoplay=false وloop. أضف poster للفيديو.', taskHint: '<video controls poster="img.jpg"><source src="..." type="video/mp4"></video>' },
      { id: 17, title: 'Iframe والتضمين', content: generateHTMLLesson(17), task: 'ضمّن خريطة Google Maps في صفحتك باستخدام iframe مع تحديد عرض وارتفاع مناسبين.', taskHint: '<iframe src="google-maps-embed-url" width="600" height="450"></iframe>' },
      { id: 18, title: 'عناصر التنسيق النصي', content: generateHTMLLesson(18), task: 'اكتب جملة تستخدم فيها: strong, em, mark, del, ins, sup, sub, abbr.', taskHint: '<strong>غامق</strong> <em>مائل</em> <mark>محدد</mark>' },
      { id: 19, title: 'خصائص عامة Global Attributes', content: generateHTMLLesson(19), task: 'أضف id وclass وtitle وdata-* وtabindex لعناصر مختلفة في صفحتك.', taskHint: '<div id="myDiv" class="card" title="معلومة" data-id="1" tabindex="0">' },
      { id: 20, title: 'Meta Tags والـ SEO', content: generateHTMLLesson(20), task: 'أضف جميع meta tags المهمة: description, keywords, author, viewport, og:title, og:image.', taskHint: '<meta property="og:title" content="...">' },
      { id: 21, title: 'Canvas والرسم', content: generateHTMLLesson(21), task: 'أنشئ canvas بحجم 400x300 ورسم عليه مستطيل أحمر ودائرة زرقاء باستخدام JS.', taskHint: 'const ctx = canvas.getContext("2d"); ctx.fillRect(...)' },
      { id: 22, title: 'SVG والرسومات المتجهة', content: generateHTMLLesson(22), task: 'ارسم في SVG: دائرة، مستطيل، خط، ومثلث. أضف لكل شكل لون مختلف.', taskHint: '<svg><circle cx="50" cy="50" r="30" fill="blue"/></svg>' },
      { id: 23, title: 'Web Storage', content: generateHTMLLesson(23), task: 'اكتب كود يخزن اسم المستخدم في localStorage ويعرضه عند تحميل الصفحة.', taskHint: 'localStorage.setItem("name", val); localStorage.getItem("name")' },
      { id: 24, title: 'Drag And Drop API', content: generateHTMLLesson(24), task: 'أنشئ عنصرين: أحدهم قابل للسحب draggable والآخر منطقة إفلات. اجعل عملية السحب تنقل النص.', taskHint: 'draggable="true" ondragstart ondragover ondrop' },
      { id: 25, title: 'Details وSummary', content: generateHTMLLesson(25), task: 'أنشئ قسم FAQ بـ 5 أسئلة وإجابات باستخدام details وsummary.', taskHint: '<details><summary>السؤال؟</summary>الإجابة...</details>' },
      { id: 26, title: 'Figure وFigcaption', content: generateHTMLLesson(26), task: 'أضف 3 صور لصفحتك مع وسم figure وfigcaption لكل منها مع وصف مناسب.', taskHint: '<figure><img src="..."><figcaption>وصف الصورة</figcaption></figure>' },
      { id: 27, title: 'التحقق من المدخلات Validation', content: generateHTMLLesson(27), task: 'أنشئ نموذج مع تحقق HTML5 كامل: required, minlength, maxlength, pattern, min, max.', taskHint: '<input minlength="3" maxlength="20" pattern="[A-Za-z]+">' },
      { id: 28, title: 'العناصر الجديدة في HTML5', content: generateHTMLLesson(28), task: 'استخدم عناصر: progress, meter, datalist, output في صفحة واحدة.', taskHint: '<progress value="70" max="100"></progress>' },
      { id: 29, title: 'Character Entities', content: generateHTMLLesson(29), task: 'اكتب جملة تحتوي على: &, <, >, ", ©, ®, ™, nbsp باستخدام entities.', taskHint: '&amp; &lt; &gt; &quot; &copy; &reg; &trade; &nbsp;' },
      { id: 30, title: 'Viewport والتجاوب', content: generateHTMLLesson(30), task: 'اضبط meta viewport الصحيح واختبر كيف يؤثر على عرض الصفحة.', taskHint: '<meta name="viewport" content="width=device-width, initial-scale=1.0">' },
      { id: 31, title: 'Picture وSrcset', content: generateHTMLLesson(31), task: 'استخدم picture element مع sources مختلفة لأحجام شاشات مختلفة.', taskHint: '<picture><source media="(max-width:768px)" srcset="small.jpg"><img src="large.jpg"></picture>' },
      { id: 32, title: 'Input Types المتقدمة', content: generateHTMLLesson(32), task: 'أنشئ نموذج يحتوي على: date, time, color, range, number, tel, url.', taskHint: '<input type="date"> <input type="color"> <input type="range">' },
      { id: 33, title: 'قوائم البيانات Datalist', content: generateHTMLLesson(33), task: 'أنشئ حقل بحث مع datalist لـ 10 خيارات من دول عربية.', taskHint: '<input list="countries"><datalist id="countries"><option value="مصر"></datalist>' },
      { id: 34, title: 'Contenteditable', content: generateHTMLLesson(34), task: 'أنشئ محرر نصوص بسيط باستخدام contenteditable مع أزرار: تغيير اللون، الغامق، المائل.', taskHint: '<div contenteditable="true">اكتب هنا...</div>' },
      { id: 35, title: 'Template Element', content: generateHTMLLesson(35), task: 'استخدم template element لإنشاء بطاقة مستخدم وكررها 5 مرات بـ JavaScript.', taskHint: 'document.querySelector("template").content.cloneNode(true)' },
      { id: 36, title: 'مراجعة شاملة وأفضل الممارسات', content: generateHTMLLesson(36), task: 'راجع كود صفحتك وتأكد من: إمكانية الوصول accessibility، SEO، semantic HTML، وتحقق الصحة.', taskHint: 'استخدم validator.w3.org للتحقق من كودك' },
      { id: 37, title: 'مشروع نهائي HTML', content: generateHTMLLesson(37), task: 'أنشئ صفحة ويب كاملة لشركة وهمية تحتوي على: header بنافذة تنقل، قسم hero، قسم خدمات، قسم اتصل بنا مع نموذج، وfooter.', taskHint: 'استخدم كل ما تعلمته! semantic HTML, forms, images, lists...' }
    ]
  },
  css: {
    name: 'CSS',
    icon: '🎨',
    color: 'var(--accent-css)',
    total: 58,
    lessons: generateCSSLessons()
  },
  js: {
    name: 'JavaScript',
    icon: '⚡',
    color: 'var(--accent-js)',
    total: 72,
    lessons: generateJSLessons()
  }
};

// ─── GENERATE HTML LESSONS ───────────────────────────────────
function generateHTMLLesson(n) {
  const lessons = {
    1: `<h3>ما هو HTML؟</h3>
<p>HTML هو اختصار لـ <strong>HyperText Markup Language</strong>، وهو لغة الوسوم التي تُستخدم لبناء هيكل صفحات الويب. إنه ليس لغة برمجة، بل لغة وصف تخبر المتصفح كيف يعرض المحتوى.</p>
<div class="tip-box"><strong>💡 نكتة مهمة:</strong> HTML هو الهيكل العظمي للصفحة. CSS هو الملابس والمظهر. JavaScript هو الحركة والتفاعل.</div>
<h3>لماذا تتعلم HTML أولاً؟</h3>
<p>كل موقع ويب في العالم يبدأ بـ HTML. بدون HTML لا يوجد موقع. هذا هو السبب في أنه النقطة الأولى لأي مبرمج ويب.</p>
<h3>ما ستتعلمه في هذه الدورة</h3>
<ul>
  <li>بنية صفحة HTML الكاملة</li>
  <li>العناوين والفقرات والروابط</li>
  <li>الصور والجداول والقوائم</li>
  <li>النماذج وعناصر الإدخال</li>
  <li>عناصر HTML5 الحديثة</li>
</ul>
<div class="code-block"><span class="comment">&lt;!-- هذا أبسط مثال HTML --&gt;</span>
<span class="tag">&lt;!DOCTYPE</span> <span class="attr">html</span><span class="tag">&gt;</span>
<span class="tag">&lt;html&gt;</span>
  <span class="tag">&lt;head&gt;</span>
    <span class="tag">&lt;title&gt;</span>صفحتي الأولى<span class="tag">&lt;/title&gt;</span>
  <span class="tag">&lt;/head&gt;</span>
  <span class="tag">&lt;body&gt;</span>
    <span class="tag">&lt;h1&gt;</span>مرحباً بالعالم!<span class="tag">&lt;/h1&gt;</span>
  <span class="tag">&lt;/body&gt;</span>
<span class="tag">&lt;/html&gt;</span></div>`,
    2: `<h3>أدوات العمل</h3><p>لكتابة HTML تحتاج فقط إلى محرر نصوص ومتصفح. لكن محررات الكود المتخصصة تجعل حياتك أسهل كثيراً.</p>
<h3>أشهر محررات الكود</h3>
<ul>
  <li><strong>VS Code</strong> — الأشهر والمجاني. إضافات لا حصر لها.</li>
  <li><strong>Sublime Text</strong> — سريع وخفيف.</li>
  <li><strong>WebStorm</strong> — احترافي لكنه مدفوع.</li>
</ul>
<h3>إعداد VS Code</h3>
<p>بعد تثبيت VS Code، ثبّت هذه الإضافات الضرورية:</p>
<ul>
  <li><strong>Live Server</strong> — لمعاينة الصفحة فورياً</li>
  <li><strong>Auto Rename Tag</strong> — لتغيير الوسوم تلقائياً</li>
  <li><strong>Prettier</strong> — لتنسيق الكود جميلاً</li>
</ul>
<div class="tip-box"><strong>💡 اختصار مفيد:</strong> في VS Code اكتب <code>!</code> ثم اضغط Tab لإنشاء هيكل HTML كامل تلقائياً (Emmet).</div>`,
    3: `<h3>أول مشروع</h3><p>لننشئ أول صفحة HTML خطوة بخطوة. أنشئ مجلداً باسم <code>my-first-project</code> ثم ملف <code>index.html</code>.</p>
<h3>هيكل HTML الأساسي</h3>
<div class="code-block"><span class="tag">&lt;!DOCTYPE</span> <span class="attr">html</span><span class="tag">&gt;</span>  <span class="comment">&lt;!-- يخبر المتصفح أن هذا HTML5 --&gt;</span>
<span class="tag">&lt;html</span> <span class="attr">lang=</span><span class="val">"ar"</span><span class="tag">&gt;</span>  <span class="comment">&lt;!-- لغة الصفحة --&gt;</span>
  <span class="tag">&lt;head&gt;</span>  <span class="comment">&lt;!-- معلومات الصفحة (غير مرئية) --&gt;</span>
    <span class="tag">&lt;meta</span> <span class="attr">charset=</span><span class="val">"UTF-8"</span><span class="tag">&gt;</span>
    <span class="tag">&lt;title&gt;</span>أول صفحة<span class="tag">&lt;/title&gt;</span>
  <span class="tag">&lt;/head&gt;</span>
  <span class="tag">&lt;body&gt;</span>  <span class="comment">&lt;!-- محتوى الصفحة المرئي --&gt;</span>
    <span class="tag">&lt;h1&gt;</span>مرحباً! 👋<span class="tag">&lt;/h1&gt;</span>
    <span class="tag">&lt;p&gt;</span>هذه أول صفحة لي<span class="tag">&lt;/p&gt;</span>
  <span class="tag">&lt;/body&gt;</span>
<span class="tag">&lt;/html&gt;</span></div>
<div class="warning-box"><strong>⚠️ مهم:</strong> دائماً سمّ ملفك الرئيسي <code>index.html</code>. هذا الاسم يجعله الصفحة الافتراضية التي يفتحها المتصفح تلقائياً.</div>`,
  };
  return lessons[n] || `<h3>الدرس ${n}</h3><p>محتوى هذا الدرس يغطي مفاهيم متقدمة في HTML. اقرأ بتمعن وطبّق كل مثال بنفسك للفهم الأعمق.</p><div class="tip-box"><strong>💡 نصيحة:</strong> أفضل طريقة للتعلم هي الممارسة المستمرة. لا تنتقل للدرس التالي حتى تطبق المهمة.</div>`;
}

// ─── GENERATE CSS LESSONS ───────────────────────────────────
function generateCSSLessons() {
  const titles = [
    'مقدمة إلى CSS', 'طرق تطبيق CSS', 'المحددات Selectors', 'المحددات المتقدمة',
    'الألوان Colors', 'الخلفيات Backgrounds', 'الحدود Borders', 'الهوامش والحشوات',
    'نموذج الصندوق Box Model', 'الأبعاد Width والHeight', 'العرض Display',
    'التعويم Float', 'التموضع Position', 'Z-Index والطبقات', 'المتغيرات CSS Variables',
    'الوحدات Units', 'النصوص Typography', 'الخطوط Fonts', 'Google Fonts',
    'الظلال Box Shadow', 'ظلال النص Text Shadow', 'التدرجات Gradients',
    'التحولات Transitions', 'الأنيميشن Animations', 'التحويلات Transforms',
    'Flexbox - المقدمة', 'Flexbox - المحور الرئيسي', 'Flexbox - المحور الثانوي',
    'Flexbox - العناصر الأبناء', 'Grid Layout - المقدمة', 'Grid - الأعمدة والصفوف',
    'Grid - المناطق', 'Grid - المحاذاة', 'Responsive Design', 'Media Queries',
    'Mobile First', 'الزخارف الزائفة ::before ::after', 'الحالات الزائفة :hover :focus',
    'المرشحات Filters', 'الأقنعة Masks', 'Clip Path', 'Object Fit',
    'Overflow', 'Scroll Behavior', 'Sticky Elements', 'CSS Shapes',
    'Writing Modes', 'محددات Attribute', 'محددات CSS4', 'Custom Properties متقدمة',
    'CSS Logical Properties', 'Container Queries', 'Cascade Layers', 'Nesting CSS',
    'تحسين الأداء', 'CSS للطباعة Print', 'إمكانية الوصول Accessibility', 'مراجعة وأفضل الممارسات', 'مشروع نهائي CSS'
  ];
  return titles.map((title, i) => ({
    id: i + 1,
    title,
    content: generateCSSLessonContent(i + 1, title),
    task: generateCSSTask(i + 1, title),
    taskHint: 'طبّق ما تعلمته في هذا الدرس مباشرةً في الـ Playground!'
  }));
}

function generateCSSLessonContent(n, title) {
  const base = {
    1: `<h3>ما هو CSS؟</h3><p><strong>CSS</strong> هو اختصار لـ Cascading Style Sheets. هو اللغة المسؤولة عن مظهر وتنسيق صفحات الويب. بدون CSS ستبدو صفحاتك بيضاء وبسيطة جداً.</p>
<h3>كيف يعمل CSS؟</h3>
<div class="code-block"><span class="comment">/* محدد { خصائص: قيم } */</span>
<span class="fn">h1</span> {
  <span class="attr">color</span>: <span class="str">blue</span>;
  <span class="attr">font-size</span>: <span class="num">32px</span>;
  <span class="attr">text-align</span>: <span class="str">center</span>;
}</div>
<div class="tip-box"><strong>💡 القاعدة الذهبية:</strong> كل قاعدة CSS تتكون من: محدد + خصائص داخل أقواس {}.</div>`,
    2: `<h3>طرق تطبيق CSS</h3>
<p>هناك ثلاث طرق لإضافة CSS إلى HTML:</p>
<h4>1. Inline CSS (داخل العنصر)</h4>
<div class="code-block"><span class="tag">&lt;p</span> <span class="attr">style=</span><span class="val">"color: red; font-size: 20px;"</span><span class="tag">&gt;</span>نص أحمر<span class="tag">&lt;/p&gt;</span></div>
<h4>2. Internal CSS (داخل head)</h4>
<div class="code-block"><span class="tag">&lt;style&gt;</span>
  <span class="fn">p</span> { <span class="attr">color</span>: <span class="str">blue</span>; }
<span class="tag">&lt;/style&gt;</span></div>
<h4>3. External CSS (ملف خارجي) ✅ الأفضل</h4>
<div class="code-block"><span class="tag">&lt;link</span> <span class="attr">rel=</span><span class="val">"stylesheet"</span> <span class="attr">href=</span><span class="val">"style.css"</span><span class="tag">&gt;</span></div>
<div class="warning-box"><strong>⚠️ الأولوية:</strong> Inline > Internal > External. الـ Inline له أعلى أولوية.</div>`,
  };
  return base[n] || `<h3>${title}</h3><p>في هذا الدرس ستتعلم كل شيء عن <strong>${title}</strong> في CSS. هذا الموضوع من أهم مفاهيم CSS الحديثة ويستخدم بكثرة في المشاريع الحقيقية.</p><div class="tip-box"><strong>💡 نصيحة:</strong> جرب كل مثال في الـ Playground لترى النتيجة مباشرةً!</div><div class="code-block"><span class="comment">/* مثال على ${title} */</span>
<span class="fn">.element</span> {
  <span class="comment">/* أضف كودك هنا */</span>
}</div>`;
}

function generateCSSTask(n, title) {
  const tasks = {
    1: 'اكتب قاعدة CSS تجعل كل h1 في الصفحة لونه أحمر وحجمه 40px ومحاذاته في الوسط.',
    2: 'جرب الطرق الثلاثة لإضافة CSS: inline، internal، external. لاحظ الأولوية بينها.',
    3: 'استخدم 5 محددات مختلفة: element، class، id، universal، descendant.',
    4: 'طبق محددات: :nth-child، :first-child، :last-child، :not()، [attribute].',
    5: 'تدرب على ألوان CSS: hex، rgb، rgba، hsl، hsla. أنشئ لوحة ألوان بـ 10 ألوان.',
  };
  return tasks[n] || `طبق مفهوم "${title}" الذي تعلمته بإنشاء مثال عملي يوضح الفرق قبل وبعد التطبيق.`;
}

// ─── GENERATE JS LESSONS ────────────────────────────────────
function generateJSLessons() {
  const titles = [
    'مقدمة إلى JavaScript', 'طرق إضافة JS', 'المتغيرات var let const',
    'أنواع البيانات', 'العمليات الحسابية', 'العمليات المنطقية', 'المقارنة',
    'الشرط If / Else', 'Switch Statement', 'الحلقات Loops - for',
    'While وDo While', 'Break وContinue', 'الدوال Functions',
    'Arrow Functions', 'الدوال المتقدمة', 'النطاق Scope', 'Hoisting',
    'Closures', 'المصفوفات Arrays', 'طرق المصفوفات', 'الكائنات Objects',
    'Object Methods', 'الدوال البانية', 'Prototype', 'Classes وOOP',
    'Inheritance', 'الاستثناءات Try Catch', 'DOM - المقدمة',
    'DOM - تحديد العناصر', 'DOM - التعديل على العناصر', 'DOM - إنشاء العناصر',
    'DOM - حذف العناصر', 'الأحداث Events', 'Event Listeners', 'Event Object',
    'Event Delegation', 'Form Validation', 'BOM - Browser Object Model',
    'Timers setTimeout setInterval', 'Regular Expressions', 'JSON',
    'Fetch API', 'Promises', 'Async / Await', 'Error Handling متقدم',
    'Modules - Import Export', 'Destructuring', 'Spread وRest',
    'Template Literals', 'Optional Chaining', 'Nullish Coalescing',
    'Map وSet', 'WeakMap وWeakSet', 'Symbol', 'Iterators وGenerators',
    'Proxy وReflect', 'Web Workers', 'Service Workers', 'LocalStorage وSessionStorage',
    'Cookies', 'Canvas API', 'Web Animations API', 'Intersection Observer',
    'Mutation Observer', 'Performance API', 'Security في JS', 'Testing الأساسي',
    'أفضل الممارسات', 'TypeScript مقدمة', 'مشروع نهائي JavaScript'
  ];
  return titles.map((title, i) => ({
    id: i + 1,
    title,
    content: generateJSLessonContent(i + 1, title),
    task: generateJSTask(i + 1, title),
    taskHint: 'اكتب الكود وجربه في الـ Playground!'
  }));
}

function generateJSLessonContent(n, title) {
  const base = {
    1: `<h3>ما هو JavaScript؟</h3><p>JavaScript هي لغة البرمجة الوحيدة التي تعمل في المتصفح مباشرةً. هي التي تجعل المواقع تتفاعل معك.</p>
<h3>ماذا يمكن أن تفعل JS؟</h3>
<ul>
  <li>✅ تغيير محتوى الصفحة ديناميكياً</li>
  <li>✅ التحقق من مدخلات المستخدم</li>
  <li>✅ التواصل مع الخوادم (APIs)</li>
  <li>✅ إنشاء تطبيقات كاملة (React, Vue, etc)</li>
</ul>
<div class="code-block"><span class="comment">// أول كود JavaScript</span>
<span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"مرحباً بالعالم! 👋"</span>);

<span class="kw">let</span> message = <span class="str">"أنا أتعلم JavaScript"</span>;
<span class="fn">alert</span>(message);</div>`,
    2: `<h3>طرق إضافة JavaScript</h3>
<h4>1. Inline (لا يُنصح به)</h4>
<div class="code-block"><span class="tag">&lt;button</span> <span class="attr">onclick=</span><span class="val">"alert('مرحباً')"</span><span class="tag">&gt;</span>اضغط<span class="tag">&lt;/button&gt;</span></div>
<h4>2. Internal (داخل &lt;script&gt;)</h4>
<div class="code-block"><span class="tag">&lt;script&gt;</span>
  <span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"مرحباً"</span>);
<span class="tag">&lt;/script&gt;</span></div>
<h4>3. External ✅ الأفضل</h4>
<div class="code-block"><span class="tag">&lt;script</span> <span class="attr">src=</span><span class="val">"app.js"</span> <span class="attr">defer</span><span class="tag">&gt;&lt;/script&gt;</span></div>
<div class="tip-box"><strong>💡 defer:</strong> يجعل ملف JS يتحمل بعد اكتمال تحميل HTML. ضعه دائماً في head مع defer.</div>`,
    3: `<h3>المتغيرات في JavaScript</h3>
<p>المتغيرات هي صناديق لتخزين البيانات. في JavaScript لديك 3 طرق للتعريف:</p>
<div class="code-block"><span class="comment">// var - قديم، تجنبه</span>
<span class="kw">var</span> name = <span class="str">"بيشوي"</span>;

<span class="comment">// let - للمتغيرات القابلة للتغيير ✅</span>
<span class="kw">let</span> age = <span class="num">25</span>;
age = <span class="num">26</span>; <span class="comment">// يمكن تغييرها</span>

<span class="comment">// const - للثوابت ✅</span>
<span class="kw">const</span> PI = <span class="num">3.14159</span>;
<span class="comment">// PI = 3; // خطأ! لا يمكن تغييرها</span></div>
<div class="warning-box"><strong>⚠️ القاعدة:</strong> استخدم <code>const</code> دائماً. استخدم <code>let</code> فقط عند الحاجة للتغيير. لا تستخدم <code>var</code> أبداً.</div>`,
  };
  return base[n] || `<h3>${title}</h3><p>هذا الدرس يغطي مفهوم <strong>${title}</strong> وهو من المفاهيم الأساسية في JavaScript الحديثة.</p>
<div class="code-block"><span class="comment">// مثال على ${title}</span>
<span class="kw">const</span> example = () => {
  <span class="comment">// كودك هنا</span>
  <span class="fn">console</span>.<span class="fn">log</span>(<span class="str">"جرب الكود في Playground!"</span>);
};</div>
<div class="tip-box"><strong>💡 نصيحة:</strong> افتح الـ Playground وجرب الكود مباشرةً لترى النتيجة.</div>`;
}

function generateJSTask(n, title) {
  const tasks = {
    1: 'اكتب كود JS يعرض رسالة "مرحباً [اسمك]!" في console و alert.',
    2: 'جرب الطرق الثلاثة لإضافة JS. أضف كود يطبع "Hello from [طريقة التضمين]".',
    3: 'عرّف 3 متغيرات: اسمك بـ const، عمرك بـ let، ثم غيّر العمر. حاول تغيير const وشاهد الخطأ.',
    4: 'اكتب متغيرات من كل نوع (string, number, boolean, null, undefined, array, object) وافحص نوعها بـ typeof.',
    5: 'اكتب حاسبة بسيطة: اسأل المستخدم عن رقمين باستخدام prompt، ثم اعرض: الجمع والطرح والضرب والقسمة.',
  };
  return tasks[n] || `اكتب كود يطبق مفهوم "${title}" ويحل مشكلة عملية. اشرح في تعليقات ما يفعله كل جزء من الكود.`;
}

// ─── STATE ───────────────────────────────────────────────────
function getState() {
  try {
    return JSON.parse(localStorage.getItem('beshoy_academy') || '{}');
  } catch { return {}; }
}
function setState(data) {
  localStorage.setItem('beshoy_academy', JSON.stringify(data));
}
function getLessonState(course, lessonId) {
  const s = getState();
  return s[course]?.[lessonId] || { completed: false, taskDone: false };
}
function setLessonState(course, lessonId, data) {
  const s = getState();
  if (!s[course]) s[course] = {};
  s[course][lessonId] = { ...getLessonState(course, lessonId), ...data };
  setState(s);
}
function isLessonUnlocked(course, lessonId) {
  if (lessonId === 1) return true;
  return getLessonState(course, lessonId - 1).taskDone;
}
function getCourseProgress(course) {
  const total = COURSES[course].total;
  let done = 0;
  const s = getState()[course] || {};
  for (let i = 1; i <= total; i++) {
    if (s[i]?.taskDone) done++;
  }
  return { done, total, pct: Math.round((done / total) * 100) };
}

// ─── NAVIGATION ──────────────────────────────────────────────
function goToCourse(course) {
  window.location.href = `course.html?lang=${course}`;
}
function updateHomeProgress() {
  let totalDone = 0, totalAll = 0;
  ['html', 'css', 'js'].forEach(c => {
    const p = getCourseProgress(c);
    totalDone += p.done;
    totalAll += p.total;
    const fill = document.getElementById(`${c}-prog`);
    const text = document.getElementById(`${c}-prog-text`);
    if (fill) fill.style.width = p.pct + '%';
    if (text) text.textContent = p.pct + '%';
  });
  const pct = totalAll ? Math.round((totalDone / totalAll) * 100) : 0;
  const bar = document.getElementById('total-progress-bar');
  const txt = document.getElementById('total-progress-text');
  if (bar) bar.style.width = pct + '%';
  if (txt) txt.textContent = `تقدمك الكلي: ${pct}%`;
}

// ─── NOTIFICATIONS ────────────────────────────────────────────
let notifOpen = false;
function toggleAIPanel() {
  notifOpen = !notifOpen;
  const panel = document.getElementById('notification-panel');
  if (panel) {
    panel.classList.toggle('hidden', !notifOpen);
    if (notifOpen) generateAINotification();
  }
}
function closeNotif() {
  notifOpen = false;
  const panel = document.getElementById('notification-panel');
  if (panel) panel.classList.add('hidden');
}

function generateAINotification() {
  const s = getState();
  const msgs = [];
  ['html', 'css', 'js'].forEach(c => {
    const p = getCourseProgress(c);
    if (p.done === 0) msgs.push(`🚀 لم تبدأ بعد دورة <strong>${COURSES[c].name}</strong>! ابدأ الدرس الأول الآن.`);
    else if (p.pct < 50) msgs.push(`📚 أكملت ${p.pct}% من <strong>${COURSES[c].name}</strong>. استمر!`);
    else if (p.pct < 100) msgs.push(`🔥 رائع! <strong>${COURSES[c].name}</strong> اكتملت ${p.pct}%. إنت قريب من النهاية!`);
    else msgs.push(`🏆 أحسنت! أكملت دورة <strong>${COURSES[c].name}</strong> بالكامل!`);
  });
  const body = document.getElementById('notif-body');
  if (body) body.innerHTML = msgs.map(m => `<p style="margin-bottom:0.8rem">${m}</p>`).join('');
}

function showToast(msg, type = 'ok') {
  const t = document.getElementById('toast');
  if (!t) return;
  t.textContent = msg;
  t.className = `toast ${type === 'err' ? 'error' : ''}`;
  t.classList.remove('hidden');
  setTimeout(() => t.classList.add('hidden'), 3500);
}

// ─── AI SUPERVISOR ─────────────────────────────────────────────
function updateAISupervisorMsg() {
  const el = document.getElementById('ai-supervisor-msg');
  if (!el) return;
  let totalDone = 0;
  ['html', 'css', 'js'].forEach(c => { totalDone += getCourseProgress(c).done; });
  const msgs = [
    'مرحباً! أنا هنا أراقب تقدمك وأرشدك. ابدأ أول درس الآن!',
    'عظيم! لقد أكملت أول درس. استمر هكذا!',
    `ممتاز! أكملت ${totalDone} درساً. لا تتوقف، أنت في المسار الصحيح!`,
    'رائع! تقدمك ملحوظ. تأكد من تطبيق كل تاسك قبل الانتقال للدرس التالي.',
    `أحسنت! ${totalDone} درس مكتمل. إنت بتثبت إنك مبرمج جاد!`
  ];
  const idx = Math.min(Math.floor(totalDone / 5), msgs.length - 1);
  el.textContent = msgs[idx];
}

// ─── COURSE PAGE CHAT ────────────────────────────────────────
function openCourseChat(course) {
  window.location.href = `course.html?lang=${course}&chat=1`;
}

// ─── GLOBAL EXPORTS (used by course.html) ────────────────────
window.COURSES = COURSES;
window.getState = getState;
window.setState = setState;
window.getLessonState = getLessonState;
window.setLessonState = setLessonState;
window.isLessonUnlocked = isLessonUnlocked;
window.getCourseProgress = getCourseProgress;
window.goToCourse = goToCourse;
window.updateHomeProgress = updateHomeProgress;
window.toggleAIPanel = toggleAIPanel;
window.closeNotif = closeNotif;
window.showToast = showToast;
window.updateAISupervisorMsg = updateAISupervisorMsg;
window.openCourseChat = openCourseChat;

// Init on home page
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => { updateAISupervisorMsg?.(); });
} else {
  updateAISupervisorMsg?.();
}
