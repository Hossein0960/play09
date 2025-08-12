const themes = [
  { id: 'theme-classic-light', name: 'کلاسیک روشن', colors: ['#fcfaf5', '#b08968', '#8c7b6f'] },
  { id: 'theme-classic-dark',  name: 'کلاسیک تیره',  colors: ['#151515', '#d4a373', '#9a9a9a'] },
  { id: 'theme-sepia',         name: 'سپیا',        colors: ['#f8f0dc', '#c08552', '#8c7a5d'] },
  { id: 'theme-night',         name: 'شب',          colors: ['#1c2541', '#5bc0be', '#a3b5cc'] },
  { id: 'theme-emerald',       name: 'زمردی',       colors: ['#f4fbf8', '#2a9d8f', '#4b8773'] },
  { id: 'theme-royal',         name: 'آبی سلطنتی',  colors: ['#f6f7ff', '#3a57e8', '#6b72a8'] },
  { id: 'theme-rose',          name: 'رز',          colors: ['#fff6f7', '#e11d48', '#a3556a'] },
  { id: 'theme-coffee',        name: 'قهوه‌ای',      colors: ['#fbf7f3', '#7b4b2a', '#8b6f61'] },
  { id: 'theme-forest',        name: 'جنگل',        colors: ['#f6fbf5', '#2b8a3e', '#50745b'] },
  { id: 'theme-ocean',         name: 'اقیانوس',     colors: ['#f3faff', '#2081c3', '#5f8598'] },
];

const novelTitles = [
  'طریق وصال', 'شب قدر', 'سجادهٔ باران', 'دعای سحر', 'نسیم حرم', 'نور الاَنوار', 'نخلستان صبر', 'روضهٔ وصل', 'عطر یقین', 'چراغ راه',
  'کوثر معرفت', 'آینهٔ فلق', 'سِرّ سجود', 'پیمان عاشقی', 'چشمهٔ تسنیم', 'کویر و کوکب', 'مناجات باران', 'حریر توبه', 'قبلهٔ دل', 'فصل تطهیر',
  'فلق ایمان', 'صدای سحرگاه', 'در سایهٔ عرش', 'طاووس بهشت', 'راه روشن', 'محرم راز', 'قصهٔ نجوا', 'سلوک تماشا', 'جانِ مؤمن', 'مهرِ محراب',
  'مسیر طاعت', 'زلال نیایش', 'بهار سبز', 'آرامِ آیه‌ها', 'پاییزِ تسبیح', 'ستارهٔ صحرا', 'شبنم حوض کوثر', 'گنبدِ طلا', 'سفرِ اربعین', 'روضهٔ رضوان',
  'خورشیدِ ولایت', 'پیمانِ توکل', 'سجدهٔ سپاس', 'بارانِ استغفار', 'صبحِ صادق', 'روضهٔ زینب', 'حجلهٔ ایمان', 'طوافِ دل', 'دعای کمیل', 'زمزمهٔ عاشقی',
  'چراغِ هدایت', 'کوچهٔ نور', 'پیرهنِ صبر', 'یاسِ عترت', 'نقشِ سجود', 'مرثیهٔ ماه', 'عقیقِ اشک', 'مرزِ توحید', 'ذکرِ یوسف', 'فصلِ یقین'
];

// Build the 60 novels with seeds and ids
const novels = novelTitles.map((title, index) => ({
  id: String(index + 1).padStart(2, '0'),
  title: `رمان ${String(index + 1).padStart(2, '0')}: ${title}`,
  seed: pickSeed(index),
}));

function pickSeed(i) {
  const seeds = [
    'در نسیم آرام سحرگاه، دلِ مسافر با نام او می‌تپید؛ و هر گام که برمی‌داشت، خاکِ راه، قصه‌های قدسی را زمزمه می‌کرد.',
    'آیه‌ها بر شانه‌های شب فرود می‌آمدند و محراب، عطرِ حضور می‌گرفت؛ دل، به اندازهٔ یک سجده روشن بود.',
    'بارانِ توبه از پشتِ ابرهای تردید گذشت و درختِ جان، شکوفهٔ یقین روئید؛ راه از میان نور می‌گذشت.',
    'وقتی که دست‌هایش به آسمان گره خورد، تسبیح در انگشتانش ستاره شد و دعا، راهِ دور را کوتاه کرد.',
    'هر کس که از کوچهٔ ایمان عبور کند، پنجره‌ها به نشانیِ لبخند باز می‌شوند و خانه‌ها بوی سلام می‌گیرند.',
    'میانِ حیرت و امید، صدایی که از محراب می‌آمد می‌گفت: «راهِ تو از دلِ تو می‌گذرد و دل، خانهٔ اوست.»',
  ];
  return seeds[i % seeds.length];
}

function generateLongContent(novel) {
  const paragraphsPerChapter = 6;
  const chapters = 24; // long enough; 24 chapters × 6 paragraphs
  const sections = [];

  for (let ch = 1; ch <= chapters; ch++) {
    const chapterTitle = `${toPersianDigits(ch)} — ${pickChapterName(ch)}`;
    sections.push(`<h3>فصل ${chapterTitle}</h3>`);

    for (let p = 0; p < paragraphsPerChapter; p++) {
      const variation = varyParagraph(novel.seed, ch, p);
      sections.push(`<p>${variation}</p>`);
    }
  }

  // Add a closing prayer-like epilogue
  sections.push('<h3>فرجام</h3>');
  sections.push('<p>خدایا! قدم‌هایمان را در راهِ روشن نگاه دار و دل‌هایمان را به نورِ یقین بیارای. آمین.</p>');

  return sections.join('\n');
}

function varyParagraph(base, ch, p) {
  const addOns = [
    ' و بادِ ملایم، زمزمهٔ حمد را تا افق می‌بُرد.',
    ' دلِ کوچکِ انسان، به بزرگیِ آسمان باور داشت.',
    ' در نگاهِ او، هر غروب، طلوعی تازه بود.',
    ' آینه‌ها، نامِ دوست را تمرین می‌کردند.',
    ' لبخندی آرام، رازِ اطمینان را شرح می‌داد.',
    ' راه، به قدرِ نیت‌ها کوتاه و بلند می‌شد.',
    ' هر آه، پلی بود میانِ خاک و افلاک.',
    ' نور، واژه‌ها را از غبارِ تردید می‌رهاند.',
  ];
  const end = addOns[(ch + p) % addOns.length];
  return `${base} فصل ${toPersianDigits(ch)}، بند ${toPersianDigits(p + 1)}.${end}`;
}

function pickChapterName(ch) {
  const names = ['طلوع امید', 'راهِ روشن', 'رازِ سجده', 'بارانِ توبه', 'نسیمِ آیه‌ها', 'چراغِ صبر', 'پلِ یقین', 'کوچهٔ نور'];
  return names[ch % names.length];
}

function toPersianDigits(num) {
  return String(num).replace(/[0-9]/g, (d) => '۰۱۲۳۴۵۶۷۸۹'[Number(d)]);
}

// DOM refs
const novelListEl = document.getElementById('novelList');
const novelTitleEl = document.getElementById('novelTitle');
const novelContentEl = document.getElementById('novelContent');
const searchInputEl = document.getElementById('searchInput');
const yearEl = document.getElementById('year');
const openSettingsBtn = document.getElementById('openSettingsBtn');
const closeSettingsBtn = document.getElementById('closeSettingsBtn');
const settingsPanel = document.getElementById('settingsPanel');
const themeGrid = document.getElementById('themeGrid');
const fontSizeSlider = document.getElementById('fontSizeSlider');
const fontSizeValue = document.getElementById('fontSizeValue');
const resetSettingsBtn = document.getElementById('resetSettingsBtn');

// Init
yearEl.textContent = new Date().getFullYear();

// Build sidebar list
let activeId = null;
function renderList(filterText = '') {
  const f = filterText.trim();
  novelListEl.innerHTML = '';
  const frag = document.createDocumentFragment();
  novels
    .filter(n => n.title.includes(f))
    .forEach((n) => {
      const btn = document.createElement('button');
      btn.className = 'novel-item' + (activeId === n.id ? ' active' : '');
      btn.textContent = n.title;
      btn.addEventListener('click', () => loadNovel(n.id));
      frag.appendChild(btn);
    });
  novelListEl.appendChild(frag);
}
renderList();

searchInputEl.addEventListener('input', (e) => {
  renderList(e.target.value);
});

function loadNovel(id) {
  const n = novels.find(x => x.id === id) || novels[Number(id) - 1];
  if (!n) return;
  activeId = n.id;
  document.querySelectorAll('.novel-item').forEach(el => el.classList.remove('active'));
  // Delay class add until after rerender if search filtered
  setTimeout(() => {
    const items = Array.from(document.querySelectorAll('.novel-item'));
    const item = items.find(el => el.textContent === n.title);
    if (item) item.classList.add('active');
  }, 0);

  novelTitleEl.textContent = n.title;
  novelContentEl.innerHTML = generateLongContent(n);
  novelContentEl.scrollTop = 0;
}

// Settings: Themes
function renderThemes() {
  themeGrid.innerHTML = '';
  const current = getSavedTheme();
  themes.forEach((t) => {
    const card = document.createElement('div');
    card.className = 'theme-card' + (current === t.id ? ' active' : '');
    card.setAttribute('data-theme', t.id);

    const sample = document.createElement('div');
    sample.className = 'theme-sample';
    sample.innerHTML = `
      <div style="background:${t.colors[0]}"></div>
      <div style="background:${t.colors[1]}"></div>
      <div style="background:${t.colors[2]}"></div>
    `;
    const name = document.createElement('div');
    name.className = 'theme-name';
    name.textContent = t.name;

    card.appendChild(sample);
    card.appendChild(name);
    card.addEventListener('click', () => {
      saveTheme(t.id);
      applyTheme(t.id);
      document.querySelectorAll('.theme-card').forEach(el => el.classList.remove('active'));
      card.classList.add('active');
    });

    themeGrid.appendChild(card);
  });
}

function getSavedTheme() {
  return localStorage.getItem('theme') || 'theme-classic-light';
}
function saveTheme(id) {
  localStorage.setItem('theme', id);
}
function applyTheme(id) {
  const b = document.body;
  themes.forEach(t => b.classList.remove(t.id));
  b.classList.add(id);
}

// Settings: Font size
function getSavedFontSize() {
  const v = Number(localStorage.getItem('fontSize') || '18');
  if (Number.isNaN(v)) return 18;
  return Math.min(26, Math.max(14, v));
}
function saveFontSize(px) {
  localStorage.setItem('fontSize', String(px));
}
function applyFontSize(px) {
  document.documentElement.style.setProperty('--font-size', `${px}px`);
  fontSizeValue.textContent = `${px}px`;
}

// Wire up settings panel
openSettingsBtn.addEventListener('click', () => {
  settingsPanel.classList.add('open');
  settingsPanel.setAttribute('aria-hidden', 'false');
});
closeSettingsBtn.addEventListener('click', () => closeSettings());
settingsPanel.addEventListener('click', (e) => {
  if (e.target === settingsPanel) closeSettings();
});
function closeSettings() {
  settingsPanel.classList.remove('open');
  settingsPanel.setAttribute('aria-hidden', 'true');
}

resetSettingsBtn.addEventListener('click', () => {
  saveTheme('theme-classic-light');
  applyTheme('theme-classic-light');
  saveFontSize(18);
  fontSizeSlider.value = '18';
  applyFontSize(18);
});

fontSizeSlider.addEventListener('input', (e) => {
  const px = Number(e.target.value);
  applyFontSize(px);
  saveFontSize(px);
});

// Initial apply saved prefs
applyTheme(getSavedTheme());
renderThemes();
const initialFont = getSavedFontSize();
fontSizeSlider.value = String(initialFont);
applyFontSize(initialFont);

// Prefetch the first novel content to show speed
setTimeout(() => loadNovel('01'), 50);

// Service worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js').catch(() => {/* noop */});
  });
}