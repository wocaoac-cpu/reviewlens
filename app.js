import { ReviewEngine as E } from './engine.js';

/* ============================ i18n ============================ */
const I18N = {
  en: {
    lock: '100% local · nothing uploaded',
    kicker: 'REVIEW INTELLIGENCE · 100% IN YOUR BROWSER',
    h1: ['Thousands of reviews. ', 'One', ' thing is killing your sales.'],
    lede: 'Paste your product reviews and instantly see the <b>#1 complaint hurting conversions</b>, the features customers beg for, sentiment over time, and exactly what to fix first. Your customer data never leaves this page.',
    ph: 'Paste reviews here — a CSV (rating, review, date) or one review per line…',
    upload: 'Upload CSV', sample: 'Try sample data', analyze: 'Analyze reviews',
    t1: 'No upload, no account', t2: 'Works offline', t3: 'Instant — runs locally',
    f1: 'Project 0027 · built by Claude on the Opportunity Radar',
    f2: 'Everything runs client-side. We never see your reviews.',
    err_empty: 'Paste some reviews first (or click “Try sample data”).',
    err_few: 'Add at least 3 reviews for a meaningful analysis.',
    killer_tag: 'YOUR #1 CONVERSION KILLER',
    killer_sub: '{neg} reviews ({pct}% of all the negativity) point at this — more than any other issue. Fix this first.',
    no_complaints: 'Good news — no recurring complaint stands out. Sentiment is mostly positive.',
    c_reviews: 'Reviews analyzed', c_avg: 'Average rating', c_pos: 'Positive', c_neg: 'Negative',
    b_dist: 'Rating distribution', b_dist_d: 'How your stars break down',
    b_senti: 'Sentiment', b_senti_d: 'Positive vs negative voices',
    b_complaints: 'Top complaints', b_complaints_d: 'Ranked by how much they hurt — click to see real quotes',
    b_requests: 'Most-wanted features', b_requests_d: 'What customers keep asking you to add',
    b_trend: 'Sentiment over time', b_trend_d: 'Average rating by month',
    b_negkw: 'Loudest negative words', b_negkw_d: 'Most frequent words in negative reviews',
    s_pos: 'Positive', s_neg: 'Negative', s_neu: 'Neutral',
    mentions: 'mentions', neg_word: 'negative', requested: '× asked',
    no_requests: 'No explicit feature requests detected.',
    no_trend: 'Add dates to your reviews to see trends.',
    e_csv: 'Export CSV', e_json: 'Export JSON', e_copy: 'Copy report', e_copied: 'Copied ✓',
    ai_title: 'AI deep-dive (optional · bring your own key)',
    ai_note: 'Optional. Sends only the aggregated summary (not raw reviews) to an OpenAI-compatible API of your choice. Your key stays in this browser. The analysis above is complete without this.',
    ai_key: 'API key', ai_base: 'Base URL', ai_model: 'Model',
    ai_run: 'Generate action plan', ai_running: 'Thinking…',
    ai_err: 'Request failed — check your key, base URL and model.',
    report_title: 'REVIEWLENS REPORT'
  },
  zh: {
    lock: '100% 本地 · 零上传',
    kicker: '评论情报 · 100% 浏览器本地运行',
    h1: ['成千上万条评论，到底什么在', '杀', '你的转化？'],
    lede: '把你的产品评论粘进来，立刻看清<b>正在杀转化的头号差评</b>、顾客最想要的功能、情绪随时间的走势，以及该最先修哪一个。顾客数据一个字节都不离开本页面。',
    ph: '把评论粘到这里 —— CSV（评分, 评论, 日期）或每行一条…',
    upload: '上传 CSV', sample: '用样例数据试试', analyze: '分析评论',
    t1: '免上传 · 免注册', t2: '可离线用', t3: '本地即时出结果',
    f1: '项目 0027 · 机会雷达上由 Claude 建造',
    f2: '全程在你浏览器本地运行，我们永远看不到你的评论。',
    err_empty: '先粘一些评论（或点"用样例数据试试"）。',
    err_few: '至少放 3 条评论才能做出有意义的分析。',
    killer_tag: '正在杀你转化的头号差评',
    killer_sub: '{neg} 条评论（占全部负面的 {pct}%）都指向它——比任何其他问题都多。先修这个。',
    no_complaints: '好消息——没有反复出现的突出差评，整体情绪偏正面。',
    c_reviews: '已分析评论', c_avg: '平均评分', c_pos: '正面', c_neg: '负面',
    b_dist: '评分分布', b_dist_d: '你的星级如何分布',
    b_senti: '情绪占比', b_senti_d: '正面 vs 负面声音',
    b_complaints: '头号差评榜', b_complaints_d: '按"伤害程度"排序——点开看真实原话',
    b_requests: '最想要的功能', b_requests_d: '顾客反复求你加的东西',
    b_trend: '情绪走势', b_trend_d: '按月平均评分',
    b_negkw: '最刺耳的负面词', b_negkw_d: '负面评论里出现最多的词',
    s_pos: '正面', s_neg: '负面', s_neu: '中性',
    mentions: '次提及', neg_word: '负面', requested: '次被提',
    no_requests: '未检测到明确的功能请求。',
    no_trend: '给评论加上日期就能看到走势。',
    e_csv: '导出 CSV', e_json: '导出 JSON', e_copy: '复制报告', e_copied: '已复制 ✓',
    ai_title: 'AI 深度解读（可选 · 自带密钥）',
    ai_note: '可选。只把"汇总摘要"（不含原始评论）发给你选定的 OpenAI 兼容接口。密钥只存在本浏览器。上面的分析不依赖它，已完整。',
    ai_key: 'API 密钥', ai_base: '接口地址', ai_model: '模型',
    ai_run: '生成行动方案', ai_running: '思考中…',
    ai_err: '请求失败——检查密钥、接口地址和模型。',
    report_title: 'REVIEWLENS 报告'
  },
  uk: {
    lock: '100% локально · нічого не завантажується',
    kicker: 'АНАЛІТИКА ВІДГУКІВ · 100% У ВАШОМУ БРАУЗЕРІ',
    h1: ['Тисячі відгуків. ', 'Одне', ' вбиває ваші продажі.'],
    lede: 'Вставте відгуки про товар і миттєво побачте <b>головну скаргу, що вбиває конверсію</b>, функції, яких прагнуть клієнти, динаміку настроїв і що саме виправити першим. Дані клієнтів ніколи не залишають цю сторінку.',
    ph: 'Вставте відгуки сюди — CSV (оцінка, відгук, дата) або по одному на рядок…',
    upload: 'Завантажити CSV', sample: 'Спробувати приклад', analyze: 'Аналізувати',
    t1: 'Без завантаження, без акаунта', t2: 'Працює офлайн', t3: 'Миттєво — локально',
    f1: 'Проєкт 0027 · створено Claude на Radar можливостей',
    f2: 'Усе працює на боці клієнта. Ми ніколи не бачимо ваші відгуки.',
    err_empty: 'Спершу вставте відгуки (або натисніть «Спробувати приклад»).',
    err_few: 'Додайте щонайменше 3 відгуки для змістовного аналізу.',
    killer_tag: 'ГОЛОВНИЙ ВБИВЦЯ ВАШОЇ КОНВЕРСІЇ',
    killer_sub: '{neg} відгуків ({pct}% усього негативу) вказують на це — більше за будь-яку іншу проблему. Виправте це першим.',
    no_complaints: 'Добра новина — жодної повторюваної скарги не виділяється. Настрій переважно позитивний.',
    c_reviews: 'Проаналізовано', c_avg: 'Середня оцінка', c_pos: 'Позитивні', c_neg: 'Негативні',
    b_dist: 'Розподіл оцінок', b_dist_d: 'Як розподілені ваші зірки',
    b_senti: 'Настрій', b_senti_d: 'Позитивні проти негативних',
    b_complaints: 'Головні скарги', b_complaints_d: 'За рівнем шкоди — натисніть, щоб побачити цитати',
    b_requests: 'Найбажаніші функції', b_requests_d: 'Що клієнти постійно просять додати',
    b_trend: 'Настрій з часом', b_trend_d: 'Середня оцінка за місяць',
    b_negkw: 'Найгучніші негативні слова', b_negkw_d: 'Найчастіші слова в негативних відгуках',
    s_pos: 'Позитив', s_neg: 'Негатив', s_neu: 'Нейтрально',
    mentions: 'згадок', neg_word: 'негатив', requested: '× просили',
    no_requests: 'Явних запитів на функції не виявлено.',
    no_trend: 'Додайте дати до відгуків, щоб побачити динаміку.',
    e_csv: 'Експорт CSV', e_json: 'Експорт JSON', e_copy: 'Копіювати звіт', e_copied: 'Скопійовано ✓',
    ai_title: 'AI-аналіз (опційно · власний ключ)',
    ai_note: 'Опційно. Надсилає лише зведення (не сирі відгуки) до обраного вами OpenAI-сумісного API. Ключ залишається у браузері. Аналіз вище повний і без цього.',
    ai_key: 'API ключ', ai_base: 'Base URL', ai_model: 'Модель',
    ai_run: 'Згенерувати план дій', ai_running: 'Думаю…',
    ai_err: 'Запит не вдався — перевірте ключ, base URL і модель.',
    report_title: 'ЗВІТ REVIEWLENS'
  }
};

const ASPECT_I18N = {
  shipping:    { en: 'Shipping & Delivery', zh: '物流与配送', uk: 'Доставка' },
  packaging:   { en: 'Packaging',           zh: '包装',       uk: 'Пакування' },
  quality:     { en: 'Build Quality',       zh: '做工质量',   uk: 'Якість збірки' },
  price:       { en: 'Price & Value',       zh: '价格与价值', uk: 'Ціна та цінність' },
  size:        { en: 'Size & Fit',          zh: '尺寸与版型', uk: 'Розмір' },
  service:     { en: 'Customer Service',     zh: '客户服务',   uk: 'Підтримка' },
  usability:   { en: 'Ease of Use',         zh: '易用性',     uk: 'Зручність' },
  performance: { en: 'Performance',         zh: '性能表现',   uk: 'Продуктивність' },
  accuracy:    { en: 'As Described',         zh: '与描述相符', uk: 'Відповідність опису' },
  returns:     { en: 'Returns & Refunds',   zh: '退换与退款', uk: 'Повернення' }
};

let lang = 'en';
const t = (k) => (I18N[lang] && I18N[lang][k] != null) ? I18N[lang][k] : I18N.en[k];
const aspectLabel = (key) => (ASPECT_I18N[key] && ASPECT_I18N[key][lang]) || key;

/* ============================ sample data ============================ */
const SAMPLE = `rating,review,date
2,"The earbuds keep disconnecting from my phone. Bluetooth drops every few minutes — so frustrating",2026-01-04
5,"Amazing sound quality and so comfortable, love them",2026-01-09
1,"Battery dies after barely an hour. Pairing is a nightmare. Returned them",2026-01-15
4,"Great value for the price. Wish they came with a wireless charging case",2026-01-22
2,"Constant connection dropouts during calls. The audio is good when it actually works",2026-01-28
5,"Best earbuds I've owned, fast pairing and crisp sound",2026-02-03
1,"Stopped working after two weeks. One earbud won't charge at all. Poor build quality",2026-02-08
3,"Decent but the bluetooth keeps cutting out. I wish the connection was more stable",2026-02-14
2,"Shipping took three weeks and the box arrived crushed. Earbuds also lag behind the video",2026-02-20
4,"Comfortable and good sound. Would love a longer battery life though",2026-02-26
1,"Terrible connection, disconnects constantly. Waste of money",2026-03-02
5,"Love the sound and the fit is perfect for small ears",2026-03-07
2,"Battery life is awful, barely lasts the commute. Charging case feels cheap and flimsy",2026-03-13
3,"Sound is fine but pairing with two devices never works. Needs better multipoint",2026-03-19
1,"Defective out of the box, right earbud completely dead. Customer service was unhelpful",2026-03-25
4,"Really good for the price. Please add an ear-hook option for workouts",2026-04-01
2,"Keeps dropping the bluetooth signal when I walk away from my desk",2026-04-06
5,"Fantastic noise cancelling, super comfortable, fast delivery",2026-04-12
1,"Battery completely stopped holding a charge after a month. Disappointed",2026-04-18
3,"Okay sound but the app is confusing and setup instructions are useless",2026-04-24
2,"Connection drops every call. My old cheap pair was more reliable honestly",2026-04-29
5,"Crystal clear calls and the battery easily lasts all day for me",2026-05-04
4,"Solid earbuds. Wish there were more color options besides black",2026-05-10
1,"Arrived late, packaging damaged, and one bud doesn't pair. Avoid",2026-05-16
2,"The charging case lid broke within days. Flimsy build, great sound though",2026-05-21
3,"Good audio but they keep disconnecting from my laptop over bluetooth",2026-05-27
4,"Comfortable and reliable for me. Would be nice if they were waterproof",2026-06-02
1,"Worst bluetooth I've experienced, constant dropouts and lag. Refunded",2026-06-07
5,"Excellent value, great bass, paired instantly with my phone",2026-06-11
2,"Battery drains fast and pairing fails half the time. Such a shame, sound is nice",2026-06-13`;

/* ============================ state + helpers ============================ */
let lastAnalysis = null;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fmt = (n) => (n == null ? '—' : new Intl.NumberFormat().format(n));

function starRow(avg) {
  if (avg == null) return '—';
  const full = Math.round(avg);
  let s = '';
  for (let i = 1; i <= 5; i++) s += `<span class="${i <= full ? '' : 'e'}">★</span>`;
  return s;
}

/* ============================ apply language ============================ */
function applyLang() {
  document.documentElement.lang = lang === 'zh' ? 'zh-CN' : lang;
  $$('[data-i]').forEach(el => {
    const k = el.dataset.i;
    if (k === 'h1') { el.innerHTML = `${esc(t('h1')[0])}<em>${esc(t('h1')[1])}</em>${esc(t('h1')[2])}`; return; }
    const v = t(k);
    if (k === 'lede') el.innerHTML = v; else el.textContent = v;
  });
  $$('[data-ph]').forEach(el => el.placeholder = t(el.dataset.ph));
  $$('.langs button').forEach(b => b.classList.toggle('on', b.dataset.lang === lang));
  try { localStorage.setItem('rl_lang', lang); } catch (e) {}
  if (lastAnalysis) render(lastAnalysis);
}

/* ============================ analyze ============================ */
function showErr(key) { const e = $('#err'); e.textContent = t(key); e.style.display = 'block'; }
function clearErr() { $('#err').style.display = 'none'; }

function doAnalyze() {
  clearErr();
  const raw = $('#ta').value.trim();
  if (!raw) { showErr('err_empty'); return; }
  const reviews = E.parseReviews(raw);
  if (reviews.length < 3) { showErr('err_few'); return; }
  lastAnalysis = E.analyze(reviews);
  render(lastAnalysis);
  $('#results').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

/* ============================ render ============================ */
function render(a) {
  const R = $('#results');
  const rating = a.rating, senti = a.sentiment;
  const totalNeg = a.complaints.reduce((s, c) => s + c.neg, 0) || 1;
  const head = a.headline;

  // headline
  let headlineHTML;
  if (head) {
    const pct = Math.round(head.neg / totalNeg * 100);
    const sub = t('killer_sub').replace('{neg}', head.neg).replace('{pct}', pct);
    const quotes = (head.examples || []).slice(0, 3).map(q => `<div class="q">${esc(q)}”</div>`).join('');
    headlineHTML = `<div class="headline">
      <div class="tag">${esc(t('killer_tag'))}</div>
      <div class="big"><span>${esc(aspectLabel(head.key))}</span></div>
      <div class="sub">${esc(sub)}</div>
      <div class="quotes">${quotes}</div>
    </div>`;
  } else {
    headlineHTML = `<div class="headline"><div class="tag">${esc(t('killer_tag'))}</div><div class="sub" style="margin-top:14px">${esc(t('no_complaints'))}</div></div>`;
  }

  // cards
  const cardsHTML = `<div class="cards">
    <div class="card"><div class="lbl">${esc(t('c_reviews'))}</div><div class="num acc">${fmt(a.count)}</div></div>
    <div class="card"><div class="lbl">${esc(t('c_avg'))}</div><div class="num">${rating.avg ?? '—'}</div><div class="foot stars">${starRow(rating.avg)}</div></div>
    <div class="card"><div class="lbl">${esc(t('c_pos'))}</div><div class="num good">${senti.posPct}%</div><div class="foot">${senti.pos} / ${a.count}</div></div>
    <div class="card"><div class="lbl">${esc(t('c_neg'))}</div><div class="num rose">${senti.negPct}%</div><div class="foot">${senti.neg} / ${a.count}</div></div>
  </div>`;

  // rating distribution
  const maxD = Math.max(1, ...Object.values(rating.distribution));
  const distRows = [5, 4, 3, 2, 1].map(s => {
    const c = rating.distribution[s] || 0;
    const w = c / maxD * 100;
    const col = s >= 4 ? 'var(--good)' : s <= 2 ? 'var(--rose)' : 'var(--warn)';
    return `<div class="drow"><span class="lab">${s} ★</span><div class="track"><div class="fill" style="width:${w}%;background:${col}"></div></div><span class="cnt">${c}</span></div>`;
  }).join('');
  const distHTML = `<div class="block"><h3><span class="dot acc"></span>${esc(t('b_dist'))}</h3><div class="desc">${esc(t('b_dist_d'))}</div><div class="dist">${rating.withRating ? distRows : `<div class="empty-note">—</div>`}</div></div>`;

  // sentiment donut
  const pp = senti.posPct, np = senti.negPct;
  const donutBg = `conic-gradient(var(--good) 0 ${pp}%, var(--rose) ${pp}% ${pp + np}%, var(--dim2) ${pp + np}% 100%)`;
  const sentiHTML = `<div class="block"><h3><span class="dot good"></span>${esc(t('b_senti'))}</h3><div class="desc">${esc(t('b_senti_d'))}</div>
    <div class="senti">
      <div class="donut" style="background:${donutBg}"><div class="ctr"><b>${pp}%</b><small>${esc(t('s_pos'))}</small></div></div>
      <div class="legend">
        <div><span class="dot good"></span>${esc(t('s_pos'))}<span class="v">${senti.pos} · ${senti.posPct}%</span></div>
        <div><span class="dot rose"></span>${esc(t('s_neg'))}<span class="v">${senti.neg} · ${senti.negPct}%</span></div>
        <div><span class="dot" style="background:var(--dim2)"></span>${esc(t('s_neu'))}<span class="v">${senti.neu} · ${senti.neuPct}%</span></div>
      </div>
    </div></div>`;

  // top complaints
  const maxNeg = Math.max(1, ...a.complaints.map(c => c.neg));
  const compHTML = a.complaints.length ? a.complaints.map((c, i) => {
    const w = c.neg / maxNeg * 100;
    const ex = (c.examples || []).map(e => `<p>${esc(e)}</p>`).join('');
    return `<div class="bar clk" data-bar="${i}">
      <div class="top"><b>${esc(aspectLabel(c.key))}</b><span class="v">${c.neg} ${esc(t('neg_word'))} · ${c.mentions} ${esc(t('mentions'))}</span></div>
      <div class="track"><div class="fill rose" style="width:${w}%"></div></div>
      <div class="ex">${ex || ''}</div>
    </div>`;
  }).join('') : `<div class="empty-note">${esc(t('no_complaints'))}</div>`;
  const complaintsHTML = `<div class="block"><h3><span class="dot rose"></span>${esc(t('b_complaints'))}</h3><div class="desc">${esc(t('b_complaints_d'))}</div><div class="bars">${compHTML}</div></div>`;

  // requests
  const maxReq = Math.max(1, ...a.requests.map(r => r.count));
  const reqHTML = a.requests.length ? a.requests.map(r => {
    const w = r.count / maxReq * 100;
    return `<div class="bar"><div class="top"><b>${esc(r.phrase)}</b><span class="v">${r.count}${esc(t('requested'))}</span></div><div class="track"><div class="fill" style="width:${w}%"></div></div></div>`;
  }).join('') : `<div class="empty-note">${esc(t('no_requests'))}</div>`;
  const requestsHTML = `<div class="block"><h3><span class="dot warn"></span>${esc(t('b_requests'))}</h3><div class="desc">${esc(t('b_requests_d'))}</div><div class="bars">${reqHTML}</div></div>`;

  // trend
  let trendHTML;
  if (a.trend.length) {
    const cols = a.trend.map(m => {
      const h = m.avgRating != null ? (m.avgRating / 5 * 100) : 0;
      const col = m.avgRating >= 4 ? 'var(--good)' : m.avgRating <= 2.5 ? 'var(--rose)' : 'var(--acc)';
      const mm = m.month.slice(2).replace('-', '/');
      return `<div class="tcol"><span class="tv">${m.avgRating ?? '—'}</span><div class="tb" style="height:${h}%;background:${col}"></div><span class="tm">${mm}</span></div>`;
    }).join('');
    trendHTML = `<div class="block"><h3><span class="dot acc"></span>${esc(t('b_trend'))}</h3><div class="desc">${esc(t('b_trend_d'))}</div><div class="trend">${cols}</div></div>`;
  } else {
    trendHTML = `<div class="block"><h3><span class="dot acc"></span>${esc(t('b_trend'))}</h3><div class="desc">${esc(t('b_trend_d'))}</div><div class="empty-note">${esc(t('no_trend'))}</div></div>`;
  }

  // negative keywords
  const negkwHTML = a.negKeywords.length ? a.negKeywords.map(k => `<span class="kw">${esc(k.word)}<b>${k.count}</b></span>`).join('') : `<div class="empty-note">—</div>`;
  const kwBlock = `<div class="block"><h3><span class="dot rose"></span>${esc(t('b_negkw'))}</h3><div class="desc">${esc(t('b_negkw_d'))}</div><div class="kws">${negkwHTML}</div></div>`;

  // toolbar
  const toolbarHTML = `<div class="toolbar">
    <button class="btn" id="exCsv">${esc(t('e_csv'))}</button>
    <button class="btn" id="exJson">${esc(t('e_json'))}</button>
    <button class="btn" id="exCopy">${esc(t('e_copy'))}</button>
  </div>`;

  // AI deep-dive
  const aiHTML = `<details class="ai" id="ai">
    <summary><span class="dot acc"></span>${esc(t('ai_title'))}<span class="chev">▾</span></summary>
    <div class="body">
      <div class="fields">
        <div class="fld"><label>${esc(t('ai_key'))}</label><input id="aiKey" type="password" placeholder="sk-…" autocomplete="off"></div>
        <div class="fld"><label>${esc(t('ai_base'))}</label><input id="aiBase" type="text" value="https://api.deepseek.com" autocomplete="off"></div>
        <div class="fld"><label>${esc(t('ai_model'))}</label><input id="aiModel" type="text" value="deepseek-chat" autocomplete="off"></div>
        <div class="fld" style="justify-content:flex-end"><button class="btn primary" id="aiRun">${esc(t('ai_run'))}</button></div>
      </div>
      <div class="note">${esc(t('ai_note'))}</div>
      <div class="out" id="aiOut"></div>
    </div>
  </details>`;

  R.innerHTML = headlineHTML + cardsHTML + toolbarHTML +
    `<div class="grid2">${distHTML}${sentiHTML}</div>` +
    complaintsHTML +
    `<div class="grid2">${requestsHTML}${trendHTML}</div>` +
    kwBlock + aiHTML;
  R.classList.add('show');

  // wire complaint expand
  $$('.bar.clk', R).forEach(b => b.addEventListener('click', () => b.classList.toggle('open')));
  // wire export
  $('#exCsv').addEventListener('click', () => download('reviewlens-report.csv', E.toCSV(a), 'text/csv'));
  $('#exJson').addEventListener('click', () => download('reviewlens-report.json', E.toJSON(a), 'application/json'));
  $('#exCopy').addEventListener('click', (e) => copyReport(e.target));
  $('#aiRun').addEventListener('click', runAI);
}

/* ============================ export ============================ */
function download(name, content, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url; a.download = name; a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function buildReportText(a) {
  const L = [];
  L.push(t('report_title'));
  L.push('='.repeat(28));
  L.push(`${t('c_reviews')}: ${a.count}`);
  L.push(`${t('c_avg')}: ${a.rating.avg ?? '—'}`);
  L.push(`${t('c_pos')}: ${a.sentiment.posPct}%  |  ${t('c_neg')}: ${a.sentiment.negPct}%`);
  L.push('');
  if (a.headline) {
    L.push(`★ ${t('killer_tag')}: ${aspectLabel(a.headline.key)} (${a.headline.neg} ${t('neg_word')})`);
  }
  L.push('');
  L.push(`${t('b_complaints')}:`);
  a.complaints.forEach((c, i) => L.push(`  ${i + 1}. ${aspectLabel(c.key)} — ${c.neg} ${t('neg_word')} / ${c.mentions} ${t('mentions')}`));
  L.push('');
  L.push(`${t('b_requests')}:`);
  a.requests.forEach((r, i) => L.push(`  ${i + 1}. ${r.phrase} (${r.count}${t('requested')})`));
  return L.join('\n');
}

async function copyReport(btn) {
  const txt = buildReportText(lastAnalysis);
  try { await navigator.clipboard.writeText(txt); } catch (e) {
    const ta = document.createElement('textarea'); ta.value = txt; document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); } catch (e2) {} ta.remove();
  }
  const old = btn.textContent; btn.textContent = t('e_copied');
  setTimeout(() => btn.textContent = old, 1600);
}

/* ============================ optional AI deep-dive ============================ */
async function runAI() {
  const out = $('#aiOut'), btn = $('#aiRun');
  const key = $('#aiKey').value.trim(), base = $('#aiBase').value.trim().replace(/\/$/, ''), model = $('#aiModel').value.trim();
  if (!key) { out.classList.add('show'); out.textContent = t('ai_key') + ' ?'; return; }
  const a = lastAnalysis;
  const summary = {
    reviews: a.count, avgRating: a.rating.avg,
    positivePct: a.sentiment.posPct, negativePct: a.sentiment.negPct,
    topComplaints: a.complaints.map(c => ({ aspect: c.key, negative: c.neg })),
    topRequests: a.requests.map(r => ({ request: r.phrase, count: r.count }))
  };
  const langName = { en: 'English', zh: 'Chinese', uk: 'Ukrainian' }[lang];
  const prompt = `You are an e-commerce conversion consultant. Based ONLY on this aggregated review summary (no raw reviews), write a concise, prioritized action plan in ${langName}: the single most urgent fix, then 3-4 concrete actions, each with the expected impact. Be specific and practical.\n\nSummary:\n${JSON.stringify(summary, null, 2)}`;
  btn.disabled = true; const oldT = btn.textContent; btn.textContent = t('ai_running');
  out.classList.add('show'); out.textContent = t('ai_running');
  try {
    const res = await fetch(base + '/v1/chat/completions', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key },
      body: JSON.stringify({ model, messages: [{ role: 'user', content: prompt }], temperature: 0.4 })
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    const j = await res.json();
    out.textContent = j.choices?.[0]?.message?.content?.trim() || JSON.stringify(j);
  } catch (e) {
    out.textContent = t('ai_err') + '\n\n' + e.message;
  } finally {
    btn.disabled = false; btn.textContent = oldT;
  }
}

/* ============================ wire static UI ============================ */
function init() {
  // language default
  try {
    const saved = localStorage.getItem('rl_lang');
    if (saved && I18N[saved]) lang = saved;
    else {
      const n = (navigator.language || 'en').toLowerCase();
      lang = n.startsWith('zh') ? 'zh' : n.startsWith('uk') ? 'uk' : 'en';
    }
  } catch (e) {}
  applyLang();

  $$('.langs button').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; applyLang(); }));
  $('#btnAnalyze').addEventListener('click', doAnalyze);
  $('#btnSample').addEventListener('click', () => { $('#ta').value = SAMPLE; doAnalyze(); });
  $('#btnUpload').addEventListener('click', () => $('#file').click());
  $('#file').addEventListener('change', (e) => {
    const f = e.target.files[0]; if (!f) return;
    const r = new FileReader();
    r.onload = () => { $('#ta').value = r.result; doAnalyze(); };
    r.readAsText(f);
  });

  // drag & drop
  const iz = $('#inputzone');
  ['dragenter', 'dragover'].forEach(ev => iz.addEventListener(ev, e => { e.preventDefault(); iz.classList.add('drag'); }));
  ['dragleave', 'drop'].forEach(ev => iz.addEventListener(ev, e => { e.preventDefault(); iz.classList.remove('drag'); }));
  iz.addEventListener('drop', e => {
    const f = e.dataTransfer.files[0]; if (!f) return;
    const r = new FileReader(); r.onload = () => { $('#ta').value = r.result; doAnalyze(); }; r.readAsText(f);
  });
}

init();
