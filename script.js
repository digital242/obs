// ===== Portfolio data =====
// Numbers come from the clients' Meta Ads Manager statements.

const CASE_STUDIES = [
  {
    id: 'claramount',
    client: 'Claramount',
    title: 'Lead generation & ad recall',
    type: 'India & NRI audiences',
    dates: 'Jul–Aug 2026',
    goal: 'Collect enquiries through Meta lead forms and build brand recall',
    currency: '₹',
    spend: 63501.77,
    reach: 2745881,
    views: 3983761,
    frequency: 1.45,
    result: { value: '585', label: 'leads from forms' },
    costPer: '₹94.63 per lead',
    summary: 'Claramount needed a steady flow of enquiries. We ran two campaigns side by side: a lead campaign with instant forms, aimed at people in India and at NRIs (Indians living abroad), and a low-cost ad recall campaign so millions of people would see and remember the brand.',
    points: [
      '585 leads in total from Meta lead forms, at ₹94.63 each on average.',
      'In India the average cost per lead was ₹62.68. The cheapest ad, "Creative 2", brought in 149 leads at just ₹41.88 each.',
      '"Model v2" was the main lead ad, bringing in 391 leads.',
      'NRI audiences abroad are smaller and cost more to reach: 30 leads at ₹685.81 each.',
      'The ad recall campaign reached 2.1 million people for ₹8,142. Meta estimates 90,200 of them would remember the ad, at about 9 paise each.'
    ],
    creatives: [
      { name: 'Model v2 (leads, India)', reach: 457545, views: 645101, spend: 27180.76 },
      { name: 'Model v3 (leads, NRI)', reach: 22870, views: 39665, spend: 15225.86 },
      { name: 'Creative 2 (leads, India)', reach: 104486, views: 146328, spend: 6240.43 },
      { name: 'Model v2 (ad recall)', reach: 1071328, views: 1344133, spend: 3354.74 },
      { name: 'Model v1 (ad recall)', reach: 1229432, views: 1639505, spend: 3351.74 }
    ],
    statements: [
      { title: 'Leads campaign, India ad set: ₹34,785.47 · 555 leads at ₹62.68', rows: [
        ['Model v2 Leads', 27180.76, 457545, 645101, '391 leads (₹69.52 each)'],
        ['Creative 2', 6240.43, 104486, 146328, '149 leads (₹41.88 each)'],
        ['Faiz bhai Leads', 944.88, 9796, 11328, '10 leads (₹94.49 each)'],
        ['Model v4 Lead', 419.40, 8046, 9691, '5 leads (₹83.88 each)']
      ]},
      { title: 'Leads campaign, NRI ad set: ₹20,574.23 · 30 leads at ₹685.81', rows: [
        ['Model v3 Leads', 15225.86, 22870, 39665, '21 leads (₹725.04 each)'],
        ['Model v1 Leads', 4991.25, 7719, 10370, '9 leads (₹554.58 each)'],
        ['Creative 1', 357.12, 4190, 4937, '–']
      ]},
      { title: 'Ad recall campaign: ₹8,142.07 · 90,200 est. ad recall lift at ₹0.09', rows: [
        ['Model v2', 3354.74, 1071328, 1344133, '42,800 recall lift (₹0.08 each)'],
        ['Model v1', 3351.74, 1229432, 1639505, '54,500 recall lift (₹0.06 each)'],
        ['vfx', 194.94, 50882, 63865, '2,140 recall lift (₹0.09 each)'],
        ['NRI V1', 1240.65, 46349, 68838, '1,660 recall lift (₹0.75 each)']
      ]}
    ],
    report: 'assets/reports/claramount-meta-report.png'
  },
  {
    id: 'kitchen-digital',
    client: 'The Kitchen Digital',
    title: 'Christmas & New Year events',
    type: 'Restaurant · London',
    dates: 'Dec 2025',
    goal: 'Fill holiday events and hire kitchen staff',
    currency: '£',
    spend: 428.23,
    reach: 49845,
    views: 79718,
    frequency: 1.58,
    result: { value: '1,420', label: 'event RSVPs & enquiries' },
    costPer: '30p per RSVP',
    summary: 'A London restaurant wanted to fill its Christmas Eve and New Year\'s Eve events. We ran the campaign in two parts: first to build interest, then to scale up and remind people who had already seen the ads.',
    points: [
      'A DJ teaser reel became the top ad, with 31,700+ views on its own.',
      'A small hiring ad in Chiswick cost just £20.98 and brought in 15+ local CVs in under 10 days.',
      'Reach grew from about 10,000 people in the first half of December to nearly 40,000 in the second half.',
      'Each person saw the ads about 1.6 times on average, enough to remember them without getting annoyed.'
    ],
    creatives: [
      { name: 'DJ Enigmaa teaser reel', reach: 16568, views: 31753, spend: 210.50, url: 'https://www.instagram.com/reel/DR7FsAiDb1j/' },
      { name: 'Christmas Eve dinner', reach: 11300, views: 15932, spend: 121.00, url: 'https://www.instagram.com/reel/DSM8Rr2jfyK/' },
      { name: 'Kitchen hiring ad', reach: 3846, views: 4000, spend: 20.98, url: 'https://www.instagram.com/reel/DXhDhrzCHRN/' }
    ],
    audience: [
      ['Women 25–34', 28], ['Men 25–34', 24], ['Women 18–24', 22], ['Men 18–24', 18], ['Women 35–44', 5], ['Women 45+', 3]
    ],
    statements: [
      { title: 'Part 1: Dec 1–15, 2025', rows: [
        ['New Year\'s Eve DJ Enigmaa', 100.02, 6577, 11932, 'Ad recall lift of 5.1%'],
        ['Kitchen hiring (Chiswick)', 20.98, 3846, 4000, '15+ CVs submitted']
      ]},
      { title: 'Part 2: Dec 16–31, 2025', rows: [
        ['Enigmaa Celebration (main reel)', 279.61, 20486, 38786, '1,120 event RSVPs'],
        ['New Year\'s Eve, 29 Dec (support)', 27.62, 18936, 25000, '300 RSVPs']
      ]}
    ]
  },
  {
    id: 'pinnova',
    client: 'Pinnova London',
    title: '30% off holiday offer',
    type: 'Restaurant · London',
    dates: 'Dec 2025',
    goal: 'Get people to claim a holiday discount',
    currency: '£',
    spend: 379.90,
    reach: 91772,
    views: 198412,
    frequency: 2.17,
    result: { value: '2,840', label: 'offer clicks' },
    costPer: '13p per click',
    summary: 'Pinnova wanted more diners over the holidays. We built the campaign around a bold "30% off" reel, then added a Christmas menu ad for people who had already visited the website.',
    points: [
      'The "30% off" reel did most of the work: 171,000+ of the 198,000 total views.',
      'The Christmas menu ad was shown to warm audiences only, about 1.4 times each, as a gentle reminder.',
      'Each offer click cost about 13p.'
    ],
    creatives: [
      { name: '30% off holiday reel', reach: 80516, views: 171553, spend: 333.90, url: 'https://www.instagram.com/reel/DQy3QRUgnfx/' },
      { name: 'Christmas menu & dining room', reach: 19207, views: 26859, spend: 46.00, url: 'https://www.instagram.com/reel/DP8yMzgAuAv/' }
    ],
    audience: [
      ['Women 25–34', 42], ['Men 25–34', 22], ['Women 18–24', 15], ['Women 35–44', 14], ['Women 45+', 7]
    ],
    statements: [
      { title: 'Phase 1: Dec 1–15, 2025', rows: [
        ['30% discount poster', 210.09, 43044, 100500, '2,100 offer clicks'],
        ['Christmas set menu', 3.42, 1554, 1738, '40 menu views']
      ]},
      { title: 'Phase 2: Dec 16–25, 2025', rows: [
        ['30% discount poster', 123.81, 37472, 71053, '1,510 clicks'],
        ['Christmas set menu (scaled)', 42.58, 17653, 25121, '340 clicks']
      ]}
    ]
  },
  {
    id: 'indiawaale',
    client: 'Indiawaale',
    title: 'Christmas brand awareness',
    type: 'Indian restaurant · London',
    dates: 'Dec 2025',
    goal: 'Make more local people know and remember the brand',
    currency: '£',
    spend: 182.08,
    reach: 52219,
    views: 103617,
    frequency: 1.98,
    result: { value: '103,617', label: 'ad views' },
    costPer: '£1.76 per 1,000 views',
    summary: 'Indiawaale wanted to stand out in a busy December. We put almost the whole budget behind one strong Christmas menu reel and added a small greeting ad as a reminder.',
    points: [
      '97% of the budget (£177.52) went to the Christmas menu reel, which reached 51,000+ people.',
      'People saw the ads about twice each, enough to remember the brand without getting tired of it.',
      'Over 100,000 views for under £185.'
    ],
    creatives: [
      { name: 'Christmas set menu reel', reach: 51322, views: 100719, spend: 177.52, url: 'https://www.instagram.com/reel/DRpJNrXgmC3/' },
      { name: 'Christmas greeting', reach: 2466, views: 2898, spend: 4.56, url: 'https://www.instagram.com/reel/DRcXHlbAjcW/' }
    ],
    audience: [
      ['Women 25–34', 38], ['Men 25–34', 30], ['Women 18–24', 12], ['Men 18–24', 10], ['Women 35–44', 6], ['Men 45+', 4]
    ],
    statements: [
      { title: 'Dec 1–31, 2025', rows: [
        ['Christmas set menu (main reel)', 177.52, 51322, 100719, 'Ad recall lift of 8.2%'],
        ['Celebrate Christmas (greeting)', 4.56, 2466, 2898, 'Brand reminder']
      ]}
    ]
  },
  {
    id: 'mothers-day',
    client: 'Local restaurant',
    title: 'Mother\'s Day bookings',
    type: 'Restaurant · UK',
    dates: 'Mar–May 2025',
    goal: 'Get Mother\'s Day table bookings',
    currency: '£',
    spend: 67.32,
    reach: 18280,
    views: 24500,
    frequency: 1.34,
    result: { value: '130', label: 'website clicks & phone bookings' },
    costPer: '27p per website click',
    summary: 'A local restaurant wanted Mother\'s Day bookings on a very small budget. We split it into two ads: one to send people to the website, and one with a "Call now" button for direct phone bookings.',
    points: [
      '127 website clicks at just 27p each.',
      '3 phone table bookings at about £11.20 per call.',
      'Ads shown only to people within 5 miles, aged 25–45, the people most likely to book for their mum.'
    ],
    creatives: [
      { name: 'Mother\'s Day story reel', reach: 12400, views: 16500, spend: 33.71, url: 'https://www.instagram.com/reel/DNsuVYcRKbN/' },
      { name: 'Chef\'s "Call to book" reel', reach: 5880, views: 8000, spend: 33.61, url: 'https://www.instagram.com/reel/DUdSLO0DOTC/' }
    ],
    audience: [
      ['Women 25–34', 45], ['Women 35–44', 25], ['Men 25–34', 15], ['Men 35–44', 10], ['Women 45+', 5]
    ],
    statements: [
      { title: 'Mar 15 – May 14, 2025', rows: [
        ['Mother\'s Day story (website clicks)', 33.71, 12400, 16500, '127 website clicks'],
        ['Call-to-book (phone calls)', 33.61, 5880, 8000, '3 reservations']
      ]}
    ]
  }
];

const REELS = [
  { title: 'DJ night event teaser', metric: '31.7K views', note: 'Top ad for The Kitchen Digital\'s holiday events', category: 'Events', url: 'https://www.instagram.com/reel/DR7FsAiDb1j/' },
  { title: '30% off holiday offer', metric: '171.5K views', note: 'Main money-maker for Pinnova London', category: 'Offers', url: 'https://www.instagram.com/reel/DQy3QRUgnfx/' },
  { title: 'Christmas set menu', metric: '100K+ views', note: 'Indiawaale\'s Christmas awareness reel', category: 'Food & menus', url: 'https://www.instagram.com/reel/DRpJNrXgmC3/' },
  { title: 'Christmas menu & dining room', metric: '26.8K views', note: 'Reminder ad for Pinnova website visitors', category: 'Food & menus', url: 'https://www.instagram.com/reel/DP8yMzgAuAv/' },
  { title: 'Mother\'s Day story', metric: '16.5K views', note: '127 website clicks at 27p each', category: 'Events', url: 'https://www.instagram.com/reel/DNsuVYcRKbN/' },
  { title: 'Christmas feast teaser', metric: '15.9K views', note: 'Close-up food shots for early table bookings', category: 'Food & menus', url: 'https://www.instagram.com/reel/DSM8Rr2jfyK/' },
  { title: 'Launch countdown', metric: '15K+ views', note: '45+ early RSVPs using a countdown hook', category: 'Events', url: 'https://www.instagram.com/reel/DVk_g-sCCON/' },
  { title: 'Menu launch & plating', metric: '12K+ views', note: 'Close-up plating shots for a premium look', category: 'Food & menus', url: 'https://www.instagram.com/reel/DTDVwBEgros/' },
  { title: 'Chef\'s "Call to book"', metric: '8K views', note: 'Brought in direct phone bookings', category: 'Offers', url: 'https://www.instagram.com/reel/DUdSLO0DOTC/' },
  { title: 'Kitchen team hiring', metric: '4K views', note: '15+ local CVs for £20.98', category: 'Brand & hiring', url: 'https://www.instagram.com/reel/DXhDhrzCHRN/' },
  { title: 'Christmas greeting', metric: '2.8K views', note: 'Small reminder ad for Indiawaale', category: 'Brand & hiring', url: 'https://www.instagram.com/reel/DRcXHlbAjcW/' }
];

const WHATSAPP = '919322867229';
const EMAIL = 'yashwantnrathod@gmail.com';

// ===== Helpers =====
const fmt = n => n.toLocaleString('en-GB');
const money = (c, n) => c + n.toLocaleString('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
const short = n => {
  if (n >= 1e6) return (n / 1e6).toFixed(1).replace(/\.0$/, '') + 'M';
  if (n >= 1000) return (n / 1000).toFixed(n >= 100000 ? 0 : 1).replace(/\.0$/, '') + 'K';
  return String(n);
};
const esc = s => String(s).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));

// ===== Results cards =====
function renderResults() {
  const grid = document.getElementById('results-grid');
  grid.innerHTML = CASE_STUDIES.map(c => `
    <button type="button" class="result-card spot tilt" data-id="${c.id}" aria-haspopup="dialog">
      <div class="result-top">
        <span class="badge">${esc(c.client)}</span>
        <span class="date">${esc(c.dates)}</span>
      </div>
      <h3>${esc(c.title)}</h3>
      <p class="goal">Goal: ${esc(c.goal)}</p>
      <div class="flow">
        <div><span>Spent</span><strong>${c.currency}${fmt(Math.round(c.spend))}</strong></div>
        <div><span>Reached</span><strong>${short(c.reach)}</strong><span>people</span></div>
        <div class="highlight"><span>Got</span><strong>${c.result.value}</strong><span>${esc(c.result.label)}</span></div>
      </div>
      <span class="more">See full case study →</span>
    </button>
  `).join('') + `
    <a href="#contact" class="result-card result-cta spot">
      <img src="assets/logo.png" alt="" width="70" height="91" />
      <h3>Your brand next?</h3>
      <p class="goal">Get a free review of your ads and a simple plan to bring in more customers.</p>
      <span class="more">Start a project →</span>
    </a>`;

  grid.addEventListener('click', e => {
    const card = e.target.closest('button.result-card');
    if (card) openCase(card.dataset.id);
  });
}

// ===== Case study popup =====
const modal = document.getElementById('case-modal');
const modalBody = document.getElementById('modal-body');

function openCase(id) {
  const c = CASE_STUDIES.find(x => x.id === id);
  if (!c) return;
  const maxShare = c.audience ? Math.max(...c.audience.map(a => a[1])) : 1;
  modalBody.innerHTML = `
    <span class="badge">${esc(c.client)} · ${esc(c.type)}</span>
    <h2 id="modal-title" style="margin-top:12px">${esc(c.title)}</h2>
    <p class="summary">${esc(c.summary)}</p>

    <div class="kpis">
      <div><strong>${money(c.currency, c.spend)}</strong><span>Ad budget spent</span></div>
      <div><strong>${fmt(c.reach)}</strong><span>People reached</span></div>
      <div><strong>${fmt(c.views)}</strong><span>Ad views</span></div>
      <div><strong>${c.result.value}</strong><span>${esc(c.result.label)}</span></div>
    </div>
    <p style="margin-top:10px;color:var(--muted);font-size:.9rem">Cost: ${esc(c.costPer)} · Each person saw the ads ${c.frequency} times on average</p>

    <h3>What worked</h3>
    <ul class="points">${c.points.map(p => `<li>${esc(p)}</li>`).join('')}</ul>

    <h3>The ads</h3>
    <div class="table-wrap"><table>
      <thead><tr><th>Ad</th><th>Spent</th><th>Reached</th><th>Views</th><th></th></tr></thead>
      <tbody>${c.creatives.map(a => `
        <tr><td>${esc(a.name)}</td><td>${money(c.currency, a.spend)}</td><td>${fmt(a.reach)}</td><td>${fmt(a.views)}</td>
        <td>${a.url ? `<a href="${a.url}" target="_blank" rel="noopener">Watch ↗</a>` : ''}</td></tr>`).join('')}
      </tbody>
    </table></div>

    ${c.audience ? `
    <h3>Who saw the ads</h3>
    <div class="bars">${c.audience.map(([label, pct]) => `
      <div class="bar-row"><span>${esc(label)}</span><div class="bar"><i style="width:${(pct / maxShare) * 100}%"></i></div><strong>${pct}%</strong></div>`).join('')}
    </div>` : ''}

    <h3>From the Meta ad report</h3>
    ${c.statements.map(s => `
      <p style="font-weight:700;margin:14px 0 6px">${esc(s.title)}</p>
      <div class="table-wrap"><table>
        <thead><tr><th>Ad</th><th>Spent</th><th>Reached</th><th>Views</th><th>Result</th></tr></thead>
        <tbody>${s.rows.map(r => `
          <tr><td>${esc(r[0])}</td><td>${money(c.currency, r[1])}</td><td>${fmt(r[2])}</td><td>${fmt(r[3])}</td><td>${esc(r[4])}</td></tr>`).join('')}
        </tbody>
      </table></div>`).join('')}

    ${c.report ? `
    <h3>Original Meta Ads Manager report</h3>
    <a href="${c.report}" target="_blank" rel="noopener" class="report-shot">
      <img src="${c.report}" alt="Screenshot of the ${esc(c.client)} report in Meta Ads Manager" loading="lazy" />
      <span>Open full size ↗</span>
    </a>` : ''}

    <p style="margin-top:28px"><a href="#contact" class="btn" data-close>Want results like this? Talk to OBE Studio</a></p>
  `;
  if (typeof modal.showModal === 'function') modal.showModal();
  else modal.setAttribute('open', '');
  modalBody.scrollTop = 0;
}

function closeModal() {
  if (typeof modal.close === 'function') modal.close();
  else modal.removeAttribute('open');
}

document.getElementById('modal-close').addEventListener('click', closeModal);
modal.addEventListener('click', e => {
  if (e.target === modal || e.target.closest('[data-close]')) closeModal();
});

// ===== Reels =====
let activeCategory = 'All';

function renderFilters() {
  const cats = ['All', ...new Set(REELS.map(r => r.category))];
  const box = document.getElementById('reel-filters');
  box.innerHTML = cats.map(c => `<button type="button" class="filter" aria-pressed="${c === activeCategory}">${esc(c)}</button>`).join('');
  box.onclick = e => {
    const b = e.target.closest('.filter');
    if (!b) return;
    activeCategory = b.textContent;
    renderFilters();
    renderReels();
  };
}

function renderReels() {
  const list = REELS.filter(r => activeCategory === 'All' || r.category === activeCategory);
  document.getElementById('reels-grid').innerHTML = list.map(r => `
    <a class="reel spot" href="${r.url}" target="_blank" rel="noopener" aria-label="Watch ${esc(r.title)} on Instagram">
      <div class="reel-cover">
        <span class="tag">${esc(r.category)}</span>
        <span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z"/></svg></span>
        <span class="metric">${esc(r.metric)}</span>
      </div>
      <div class="reel-info">
        <h3>${esc(r.title)}</h3>
        <p>${esc(r.note)}</p>
      </div>
    </a>
  `).join('');
}

// ===== Watch reels (playable Instagram embeds) =====
function reelId(url) { const m = url.match(/\/reel\/([^/?#]+)/); return m ? m[1] : ''; }

function renderWatch() {
  const track = document.getElementById('watch-track');
  track.innerHTML = REELS.map(r => {
    const id = reelId(r.url);
    return `
    <figure class="watch-item">
      <div class="watch-frame" data-id="${esc(id)}">
        <button type="button" class="watch-poster" aria-label="Play ${esc(r.title)}">
          <img src="assets/logo.png" alt="" width="60" height="78" loading="lazy" />
          <span class="play" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M6 4l14 8-14 8z"/></svg></span>
          <span class="metric">${esc(r.metric)}</span>
        </button>
      </div>
      <figcaption>
        <strong>${esc(r.title)}</strong>
        <span>${esc(r.note)}</span>
        <a href="${r.url}" target="_blank" rel="noopener">Open on Instagram ↗</a>
      </figcaption>
    </figure>`;
  }).join('');

  // Swap the poster for the Instagram player when tapped
  track.addEventListener('click', e => {
    const btn = e.target.closest('.watch-poster');
    if (!btn) return;
    const frame = btn.parentElement;
    const id = frame.dataset.id;
    const title = btn.getAttribute('aria-label').replace(/^Play /, '');
    frame.innerHTML = `<iframe src="https://www.instagram.com/reel/${encodeURIComponent(id)}/embed/" title="${esc(title)} (Instagram reel)" allow="autoplay; encrypted-media; picture-in-picture; clipboard-write" allowfullscreen scrolling="no"></iframe>`;
    frame.classList.add('playing');
  });

  const step = () => (track.querySelector('.watch-item')?.offsetWidth || 320) + 20;
  document.getElementById('watch-prev').addEventListener('click', () => track.scrollBy({ left: -step() * 2, behavior: 'smooth' }));
  document.getElementById('watch-next').addEventListener('click', () => track.scrollBy({ left: step() * 2, behavior: 'smooth' }));
}

// ===== Mobile menu =====
const toggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('main-nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
nav.addEventListener('click', e => {
  if (e.target.closest('a')) {
    nav.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
    toggle.setAttribute('aria-label', 'Open menu');
  }
});

// ===== Contact form: opens WhatsApp or email with the message filled in =====
document.getElementById('contact-form').addEventListener('submit', e => {
  e.preventDefault();
  const form = e.target;
  if (!form.reportValidity()) return;
  const via = e.submitter?.dataset.via || 'whatsapp';
  const fields = form.elements;
  const name = fields.namedItem('name').value.trim();
  const business = fields.namedItem('business').value.trim();
  const message = fields.namedItem('message').value.trim();
  const text = `Hi OBE Studio, I'm ${name}${business ? ' from ' + business : ''}.\n\n${message}`;
  if (via === 'email') {
    const subject = `OBE Studio enquiry from ${name}`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(text)}`;
  } else {
    window.open(`https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`, '_blank', 'noopener');
  }
});

document.getElementById('year').textContent = new Date().getFullYear();

renderResults();
renderFilters();
renderReels();
renderWatch();

// ===== Reveal on scroll =====
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const revealEls = document.querySelectorAll('.reveal, .result-card');
if ('IntersectionObserver' in window && !reduce) {
  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
  }, { threshold: 0.12 });
  revealEls.forEach(el => { el.classList.add('reveal'); io.observe(el); });
} else {
  revealEls.forEach(el => el.classList.add('in'));
}

// ===== Count-up stats =====
const statEls = document.querySelectorAll('.stats [data-count]');
if ('IntersectionObserver' in window && !reduce) {
  const so = new IntersectionObserver(entries => {
    entries.forEach(en => {
      if (!en.isIntersecting) return;
      const el = en.target; so.unobserve(el);
      const target = parseFloat(el.dataset.count), dec = String(el.dataset.count).includes('.') ? 1 : 0;
      const suffix = el.dataset.suffix || '', t0 = performance.now(), dur = 1400;
      const tick = now => {
        const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
        const v = target * e;
        el.textContent = (dec ? v.toFixed(1) : Math.round(v).toLocaleString('en-GB')) + suffix;
        if (k < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }, { threshold: 0.5 });
  statEls.forEach(el => so.observe(el));
}


// ===================================================================
// ===== Engagement layer ============================================
// ===================================================================
const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

// ----- Scroll progress + floating WhatsApp -----
const bar = document.getElementById('progress-bar');
const floatWa = document.getElementById('float-wa');
function onScroll() {
  const h = document.documentElement;
  const p = h.scrollTop / Math.max(1, h.scrollHeight - h.clientHeight);
  bar.style.transform = `scaleX(${p})`;
  floatWa.classList.toggle('show', h.scrollTop > 700);
}
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();

// ----- Rotating word in hero -----
const rot = document.getElementById('rotator');
const words = ['restaurants', 'events', 'local brands', 'cafés & bars', 'new launches'];
let wi = 0;
if (!reduce) setInterval(() => {
  rot.classList.add('out');
  setTimeout(() => { wi = (wi + 1) % words.length; rot.textContent = words[wi]; rot.classList.remove('out'); }, 300);
}, 2400);

// ----- Spotlight glow that follows the mouse on cards -----
document.addEventListener('pointermove', e => {
  const el = e.target.closest && e.target.closest('.spot');
  if (!el) return;
  const r = el.getBoundingClientRect();
  el.style.setProperty('--mx', `${e.clientX - r.left}px`);
  el.style.setProperty('--my', `${e.clientY - r.top}px`);
}, { passive: true });

if (finePointer && !reduce) {
  // ----- Custom cursor -----
  const cur = document.getElementById('cursor');
  let cx = innerWidth / 2, cy = innerHeight / 2, tx = cx, ty = cy;
  document.body.classList.add('has-cursor');
  addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; cur.classList.add('on'); }, { passive: true });
  document.addEventListener('pointerleave', () => cur.classList.remove('on'));
  document.addEventListener('pointerover', e => {
    const t = e.target.closest('a, button, input[type=range], .result-card, .reel');
    cur.classList.toggle('big', !!t);
    cur.dataset.label = t && (t.matches('.reel, .watch-poster') ? 'Play' : t.matches('.result-card:not(.result-cta)') ? 'Open' : '') || '';
  });
  (function loop() {
    cx += (tx - cx) * 0.2; cy += (ty - cy) * 0.2;
    cur.style.transform = `translate(${cx}px, ${cy}px)`;
    requestAnimationFrame(loop);
  })();

  // ----- Hero logo follows the mouse -----
  const logo = document.getElementById('hero-logo');
  const hero = document.querySelector('.hero');
  hero.addEventListener('pointermove', e => {
    const r = hero.getBoundingClientRect();
    const dx = (e.clientX - r.left) / r.width - 0.5, dy = (e.clientY - r.top) / r.height - 0.5;
    logo.style.transform = `perspective(800px) rotateY(${dx * 22}deg) rotateX(${-dy * 18}deg) translate(${dx * 20}px, ${dy * 14}px)`;
  });
  hero.addEventListener('pointerleave', () => { logo.style.transform = ''; });

  // ----- 3D tilt on result cards -----
  document.querySelectorAll('.tilt').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      const dx = (e.clientX - r.left) / r.width - 0.5, dy = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `perspective(900px) rotateY(${dx * 8}deg) rotateX(${-dy * 8}deg) translateY(-4px)`;
    });
    card.addEventListener('pointerleave', () => { card.style.transform = ''; });
  });

  // ----- Magnetic buttons -----
  document.querySelectorAll('.magnetic, .main-nav .btn').forEach(b => {
    b.addEventListener('pointermove', e => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * 0.25}px, ${(e.clientY - r.top - r.height / 2) * 0.35}px)`;
    });
    b.addEventListener('pointerleave', () => { b.style.transform = ''; });
  });
}

// ----- Budget estimator -----
// Benchmarks are averages from the case studies on this page.
// India (₹): Claramount, ₹63,501.77 spent, 2,745,881 reached, 3,983,761 views, 585 leads.
// UK (£): 4 campaigns, £1,057.53 spent, 212,116 reached, 406,247 views;
//         results (RSVPs, offer clicks, website clicks & calls) 4,390 from £875.45.
// Every other currency is converted to £ and uses the UK benchmark.
const BENCH = {
  INR: { reach: 2745881 / 63501.77, views: 3983761 / 63501.77, result: 585 / 63501.77, label: 'Leads from forms' },
  GBP: { reach: 212116 / 1057.53, views: 406247 / 1057.53, result: 4390 / 875.45, label: 'Clicks, RSVPs & calls' }
};

// Approximate units per 1 US dollar. Replaced by live rates when they load.
let RATES = {
  AED:3.67,AFN:70,ALL:85,AMD:390,ANG:1.79,AOA:915,ARS:1200,AUD:1.53,AWG:1.79,AZN:1.7,BAM:1.68,BBD:2,BDT:122,BGN:1.68,
  BHD:0.376,BIF:2950,BMD:1,BND:1.29,BOB:6.91,BRL:5.5,BSD:1,BTN:86,BWP:13.5,BYN:3.27,BZD:2,CAD:1.37,CDF:2850,CHF:0.8,
  CLP:940,CNY:7.18,COP:4000,CRC:505,CUP:24,CVE:94.5,CZK:21.3,DJF:178,DKK:6.4,DOP:60,DZD:130,EGP:49.5,ERN:15,ETB:135,
  EUR:0.86,FJD:2.25,FKP:0.74,GBP:0.74,GEL:2.72,GHS:10.5,GIP:0.74,GMD:72,GNF:8650,GTQ:7.68,GYD:209,HKD:7.85,HNL:26.2,
  HTG:131,HUF:345,IDR:16300,ILS:3.4,INR:86,IQD:1310,IRR:42000,ISK:122,JMD:160,JOD:0.709,JPY:147,KES:129,KGS:87.4,
  KHR:4010,KMF:423,KRW:1380,KWD:0.305,KYD:0.833,KZT:520,LAK:21600,LBP:89500,LKR:300,LRD:200,LSL:17.8,LYD:5.4,MAD:9,
  MDL:17,MGA:4450,MKD:52.8,MMK:2100,MNT:3580,MOP:8.08,MRU:39.8,MUR:45.5,MVR:15.4,MWK:1735,MXN:18.7,MYR:4.22,MZN:63.9,
  NAD:17.8,NGN:1530,NIO:36.8,NOK:10.1,NPR:137,NZD:1.67,OMR:0.385,PAB:1,PEN:3.55,PGK:4.1,PHP:56.5,PKR:283,PLN:3.65,
  PYG:7900,QAR:3.64,RON:4.37,RSD:100,RUB:79,RWF:1440,SAR:3.75,SBD:8.3,SCR:14.5,SDG:600,SEK:9.6,SGD:1.28,SHP:0.74,
  SLE:22.7,SOS:571,SRD:37,STN:21,SYP:13000,SZL:17.8,THB:32.5,TJS:9.6,TMT:3.5,TND:2.93,TOP:2.37,TRY:40,TTD:6.78,
  TWD:29.5,TZS:2600,UAH:41.5,UGX:3580,USD:1,UYU:40,UZS:12600,VES:120,VND:26200,VUV:119,WST:2.75,XAF:564,XCD:2.7,
  XOF:564,XPF:103,YER:241,ZAR:17.8,ZMW:23.5
};
let liveRates = false;
const POPULAR = ['INR', 'GBP', 'USD', 'EUR', 'AED', 'AUD', 'CAD', 'SGD', 'SAR', 'NZD'];

let curKey = 'INR';
const range = document.getElementById('budget');
const curSelect = document.getElementById('currency');
const $ = id => document.getElementById(id);
const curName = (() => {
  try { const dn = new Intl.DisplayNames(['en'], { type: 'currency' }); return c => dn.of(c); }
  catch { return c => c; }
})();
const symbolOf = c => {
  try { return new Intl.NumberFormat('en', { style: 'currency', currency: c, currencyDisplay: 'narrowSymbol' }).formatToParts(0).find(p => p.type === 'currency').value; }
  catch { return c; }
};
const locale = c => c === 'INR' ? 'en-IN' : 'en-GB';
const nfmt = (n, c = curKey) => Math.round(n).toLocaleString(locale(c));
const money0 = (n, c = curKey) => {
  try { return new Intl.NumberFormat(locale(c), { style: 'currency', currency: c, currencyDisplay: 'narrowSymbol', maximumFractionDigits: 0, minimumFractionDigits: 0 }).format(n); }
  catch { return c + ' ' + nfmt(n, c); }
};
// Round to a "nice" number: 1, 2, 2.5 or 5 times a power of ten
const nice = n => { const p = Math.pow(10, Math.floor(Math.log10(n))), f = n / p; return (f < 1.5 ? 1 : f < 2.25 ? 2 : f < 3.5 ? 2.5 : f < 7.5 ? 5 : 10) * p; };

// Budget range for a currency: ₹ has its own; everything else mirrors £100–£2,000
function rangeFor(c) {
  if (c === 'INR') return { min: 10000, max: 200000, step: 5000, def: 50000 };
  const k = RATES[c] / RATES.GBP;
  const min = nice(100 * k), max = nice(2000 * k), step = nice(max / 40);
  return { min, max, step, def: Math.round((500 * k) / step) * step || min };
}

function fillCurrencies() {
  const codes = Object.keys(RATES).filter(c => /^[A-Z]{3}$/.test(c)).sort((a, b) => curName(a).localeCompare(curName(b)));
  const opt = c => `<option value="${c}">${esc(curName(c))} (${c} ${esc(symbolOf(c))})</option>`;
  curSelect.innerHTML =
    `<optgroup label="Popular">${POPULAR.filter(c => RATES[c]).map(opt).join('')}</optgroup>` +
    `<optgroup label="All currencies">${codes.map(opt).join('')}</optgroup>`;
  curSelect.value = curKey;
}

const shown = { reach: 0, views: 0, result: 0 };
let animId;

function updateEstimate(animate = true) {
  const b = +range.value;
  const bench = curKey === 'INR' ? BENCH.INR : BENCH.GBP;
  const base = curKey === 'INR' ? b : (b / RATES[curKey]) * RATES.GBP; // budget in ₹ or £
  const r = rangeFor(curKey);
  const baseMax = curKey === 'INR' ? r.max : (r.max / RATES[curKey]) * RATES.GBP;

  $('budget-out').textContent = money0(b);
  range.style.setProperty('--fill', `${((b - r.min) / (r.max - r.min)) * 100}%`);
  const target = { reach: base * bench.reach, views: base * bench.views, result: base * bench.result };
  ['reach', 'views', 'result'].forEach(k => { $('bar-' + k).style.width = `${(base / baseMax) * 100}%`; });
  $('est-result-label').textContent = bench.label;
  $('est-note').textContent =
    curKey === 'INR' ? 'Estimates use the average results of our India lead campaign on this page.' :
    curKey === 'GBP' ? 'Estimates use the average results of our UK restaurant and event campaigns on this page.' :
    `Converted to £ at ${liveRates ? 'today’s' : 'approximate'} exchange rates and based on our UK campaign averages. Ad costs vary a lot from country to country.`;
  $('est-note').textContent += ' Real results depend on your offer, area and creative.';
  $('est-cta').dataset.msg = `Hi, I'd like a campaign plan for a budget of about ${money0(b)} (${curKey}) a month.`;

  cancelAnimationFrame(animId);
  const from = { ...shown }, t0 = performance.now(), dur = animate && !reduce ? 450 : 0;
  const tick = now => {
    const k = dur ? Math.min(1, (now - t0) / dur) : 1, e = 1 - Math.pow(1 - k, 3);
    ['reach', 'views', 'result'].forEach(key => {
      shown[key] = from[key] + (target[key] - from[key]) * e;
      const v = shown[key], rr = v >= 10000 ? 1000 : v >= 1000 ? 100 : 10;
      $('est-' + key).textContent = '~' + nfmt(Math.round(v / rr) * rr);
    });
    if (k < 1) animId = requestAnimationFrame(tick);
  };
  animId = requestAnimationFrame(tick);
}

function setCurrency(c, keepBudget = false) {
  const prev = curKey, prevVal = +range.value;
  curKey = c;
  const r = rangeFor(c);
  Object.assign(range, { min: r.min, max: r.max, step: r.step });
  if (keepBudget && RATES[prev]) {
    // keep roughly the same real budget when switching currency
    const v = (prevVal / RATES[prev]) * RATES[c];
    range.value = Math.min(r.max, Math.max(r.min, Math.round(v / r.step) * r.step));
  } else range.value = r.def;
  $('range-min').textContent = money0(r.min);
  $('range-max').textContent = money0(r.max);
  curSelect.value = c;
  updateEstimate();
}

curSelect.addEventListener('change', () => setCurrency(curSelect.value, true));
range.addEventListener('input', () => updateEstimate());
$('est-cta').addEventListener('click', e => {
  const ta = document.querySelector('#contact-form textarea');
  if (ta && !ta.value.trim()) ta.value = e.currentTarget.dataset.msg;
});
fillCurrencies();
setCurrency('INR');

// Live exchange rates (free, no key). Falls back to the table above if offline.
fetch('https://open.er-api.com/v6/latest/USD')
  .then(r => r.ok ? r.json() : Promise.reject())
  .then(d => {
    if (d.result !== 'success' || !d.rates || !d.rates.GBP || !d.rates.INR) return;
    RATES = d.rates; liveRates = true;
    fillCurrencies();
    const v = +range.value; setCurrency(curKey); range.value = v; updateEstimate(false);
  })
  .catch(() => {});

// ----- Hero words animate in -----
requestAnimationFrame(() => document.body.classList.add('loaded'));
