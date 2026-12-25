/*
  동사모 활동 기록 목록
  ─────────────────────────────────────────────
  새 활동을 추가할 때는 아래 activities 목록 맨 위에 한 덩어리를 추가하면
  메인 페이지 '활동 기록'에 자동으로 카드가 생깁니다. (날짜 최신순 자동 정렬)

  category : 'service'(봉사) · 'event'(행사) · 'meeting'(창립 준비) · 'notice'(소식)
  href     : 따로 만든 게시글 페이지 주소 (있으면 카드를 누르면 그 페이지로 이동)
  story    : 게시글 페이지 없이 짧은 글만 팝업으로 보여줄 때
  image    : 카드 사진 (없으면 글자 표지)
  status   : '진행 중' 처럼 카드에 붙일 표시 (없으면 생략)
*/
const activities = [
  {
    id: 'jeondal',
    date: '2026-12-21',
    dateLabel: '2026.12.21',
    category: 'service',
    title: '온누리상품권 전달식',
    summary: '첫 봉사 \'어르신 생신상 챙겨드리기\' · 지역 업체·단체 13곳이 찬조로 함께했습니다',
    href: 'jeondal-2026.html',
    image: 'instagram-media/jeondal-card.jpg'
  },
  {
    id: 'saengsin',
    date: '2026-12-01',
    dateLabel: '2026.12',
    category: 'service',
    status: '진행 중',
    title: '어르신, 생신 축하드려요',
    summary: '동사모의 첫 봉사 · 홀로 지내시는 이웃 어르신께 생신 미역국을 전합니다',
    href: 'saengsin-2026.html',
    image: 'instagram-media/saengsin-cover.jpg'
  },
  {
    id: 'launch',
    date: '2026-11-28',
    dateLabel: '2026.11.28',
    category: 'event',
    title: '동사모 공식 출범',
    summary: '동래문화회관 야외원형극장에서 주민과 함께한 첫걸음',
    href: 'launch-2026.html',
    image: 'launch-photos/01.webp'
  },
  {
    id: 'making',
    date: '2026-11-20',
    dateLabel: '출범식 준비',
    category: 'event',
    title: '함께 만든 출범식',
    summary: '로고, 초대장, 현수막, 음원과 기념타올',
    cover: 'second',
    coverText: '함께 만든<br>출범식',
    coverImage: 'geumsaem.webp',
    story: '금정산 금샘을 담은 로고에서 시작해 초대장과 현수막을 만들었습니다. 식순에 맞춰 오케스트라 음원을 고르고, 출범을 기념할 타올도 준비했습니다.'
  },
  {
    id: 'venue',
    date: '2026-11-10',
    dateLabel: '장소 선정',
    category: 'event',
    title: '동래에서 시작하는 이유',
    summary: '동래문화회관을 출범식 장소로 정하기까지',
    cover: 'third',
    coverText: '동래에서<br>시작하는 이유',
    coverImage: 'fortress.webp',
    story: '출범식을 열 장소로 여러 후보를 검토했습니다. 동래구를 사랑하는 사람들의 모임이라는 이름에 맞춰, 첫 공식 행사를 동래문화회관 야외원형극장에서 열기로 했습니다.'
  },
  {
    id: 'meeting',
    date: '2026-10-09',
    dateLabel: '2026.10.09',
    category: 'meeting',
    title: '동사모의 첫걸음',
    summary: '창립준비모임에서 시작된 동사모 이야기',
    cover: 'first',
    coverText: '동사모의<br>첫걸음',
    story: '2026년 10월 9일, 동사모 창립준비모임이 열렸습니다. 동래구를 사랑하는 사람들이 한자리에 모인 이날을 동사모의 첫 기록으로 남깁니다.'
  }
];

const categoryNames = { service: '봉사', event: '행사', meeting: '창립 준비', notice: '소식' };

function escapeHtml(text) {
  return String(text).replace(/[&<>"']/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch]));
}

function cardHtml(item, featured) {
  const meta = `${categoryNames[item.category] || ''} · ${escapeHtml(item.dateLabel)}`;
  const badge = item.status ? `<span class="badge">${escapeHtml(item.status)}</span>` : '';
  const copy = `<div class="card-copy"><p class="meta">${meta}${badge}</p><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.summary)}</p></div>`;
  const cls = featured ? ' class="featured"' : '';
  if (item.href) {
    const img = item.image ? `<div class="card-img"><img src="${item.image}" alt="" loading="lazy"></div>` : '';
    return `<article data-category="${item.category}"${cls}><a href="${item.href}" class="photo-card">${img}${copy}</a></article>`;
  }
  const coverImg = item.coverImage ? `<img src="${item.coverImage}" alt="">` : '';
  return `<article data-category="${item.category}"${cls}><button type="button" class="cover ${item.cover || 'first'}" data-story="${item.id}"><span>${escapeHtml(item.dateLabel)}</span><strong>${item.coverText}</strong>${coverImg}</button>${copy}</article>`;
}

function renderRecords() {
  const grid = document.getElementById('record-grid');
  if (!grid) return;
  const sorted = activities.slice().sort((a, b) => b.date.localeCompare(a.date));
  grid.innerHTML = sorted.map((item, i) => cardHtml(item, i === 0)).join('');

  // 분류 버튼: 실제 있는 분류만 표시
  const filterBox = document.querySelector('.filters');
  const used = Object.keys(categoryNames).filter(key => activities.some(a => a.category === key));
  filterBox.innerHTML = '<button type="button" data-filter="all" aria-pressed="true">전체</button>' +
    used.map(key => `<button type="button" data-filter="${key}" aria-pressed="false">${categoryNames[key]}</button>`).join('');

  const filters = filterBox.querySelectorAll('[data-filter]');
  const cards = grid.querySelectorAll('[data-category]');
  filters.forEach(button => {
    button.addEventListener('click', () => {
      filters.forEach(f => f.setAttribute('aria-pressed', String(f === button)));
      const category = button.dataset.filter;
      cards.forEach(card => { card.hidden = category !== 'all' && card.dataset.category !== category; });
    });
  });

  const dialog = document.querySelector('dialog');
  grid.querySelectorAll('[data-story]').forEach(button => {
    button.addEventListener('click', () => {
      const item = activities.find(a => a.id === button.dataset.story);
      document.getElementById('story-meta').textContent = `${categoryNames[item.category]} · ${item.dateLabel}`;
      document.getElementById('story-title').textContent = item.title;
      document.getElementById('story-body').textContent = item.story;
      dialog.showModal();
    });
  });
}

// 계좌번호 복사 (모든 페이지 공통)
function copyAccount(text) {
  const toast = document.getElementById('toast');
  const show = () => {
    if (!toast) return;
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 1800);
  };
  const fallback = () => {
    const ta = document.createElement('textarea');
    ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
    document.body.appendChild(ta); ta.select();
    try { document.execCommand('copy'); show(); } catch (e) { alert(text); }
    ta.remove();
  };
  try {
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(show, fallback);
    else fallback();
  } catch (e) { fallback(); }
}

function startHeroSlides() {
  const slides = document.querySelectorAll('.hero-photo .slide');
  const dots = document.querySelectorAll('.hero-photo .dots button');
  if (slides.length < 2) return;
  let current = 0, timer;
  const show = i => {
    slides[current].classList.remove('is-active');
    dots[current]?.setAttribute('aria-current', 'false');
    current = (i + slides.length) % slides.length;
    slides[current].classList.add('is-active');
    dots[current]?.setAttribute('aria-current', 'true');
  };
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const restart = () => { clearInterval(timer); if (!reduce) timer = setInterval(() => show(current + 1), 7000); };
  dots.forEach((dot, i) => dot.addEventListener('click', () => { show(i); restart(); }));
  restart();
}

document.addEventListener('DOMContentLoaded', () => {
  renderRecords();
  startHeroSlides();
  document.querySelectorAll('[data-copy]').forEach(btn => btn.addEventListener('click', () => copyAccount(btn.dataset.copy)));
});
