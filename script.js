// 실제 초대 링크를 입력하면 참여 버튼에서 디스코드로 이동합니다.
const DISCORD_INVITE_URL = 'https://discord.gg/4bPYK6SZWG';

const inviteButton = document.querySelector('#invite-button');
const inviteDialog = document.querySelector('#invite-dialog');

// 소식 내용은 news.js에서 관리합니다. HTML 문자열 대신 텍스트로 표시합니다.
const news = window.RHYTHM_NEWS;
if (news && Array.isArray(news.목록)) {
  document.querySelector('#news h2').textContent = news.제목 || '리듬세상 소식';
  document.querySelector('#news .section-aside').textContent = news.안내문구 || '';
  const list = document.querySelector('#news .news-list');
  const items = news.목록.filter(item => item && typeof item === 'object');
  const sizeSelect = document.querySelector('#news-size');
  const pageSelect = document.querySelector('#news-page');
  const previous = document.querySelector('#news-prev');
  const next = document.querySelector('#news-next');
  let pageSize = Number(news.페이지당개수) === 10 ? 10 : 5;
  let page = 1;
  sizeSelect.value = String(pageSize);

  function renderNews() {
    const pages = Math.max(1, Math.ceil(items.length / pageSize));
    page = Math.max(1, Math.min(page, pages));
    const start = (page - 1) * pageSize;
    list.replaceChildren();
    for (const item of items.slice(start, start + pageSize)) {
    const row = document.createElement('article');
    row.className = 'news-row';
    const tag = document.createElement('span');
    tag.className = item.색상 === '빨강' ? 'tag red' : item.색상 === '보라' ? 'tag purple' : 'tag';
    tag.textContent = item.분류 || '소식';
    const content = document.createElement('div');
    const title = document.createElement('h3');
    title.textContent = item.제목 || '';
    try {
      const url = new URL(item.링크);
      if (['https:', 'http:'].includes(url.protocol)) {
        const link = document.createElement('a');
        link.href = url.href;
        link.className = 'news-link';
        link.textContent = title.textContent;
        title.replaceChildren(link);
      }
    } catch {
      // 비어 있거나 잘못된 주소는 일반 제목으로 표시합니다.
    }
    const description = document.createElement('p');
    description.textContent = item.설명 || '';
    const date = document.createElement('span');
    date.className = 'draft';
    date.textContent = item.날짜 || '';
    content.append(title, description);
    row.append(tag, content, date);
    list.append(row);
    }
    if (!list.children.length) {
    const empty = document.createElement('p');
    empty.className = 'sample-note';
    empty.textContent = '새로운 소식을 준비하고 있어요.';
      list.append(empty);
    }
    document.querySelector('#news .news-controls').hidden = items.length === 0;
    document.querySelector('#news .news-pagination').hidden = pages === 1;
    document.querySelector('#news-summary').textContent = items.length
      ? `전체 ${items.length}개 중 ${start + 1}–${Math.min(start + pageSize, items.length)}개 · ${page} / ${pages}페이지`
      : '등록된 소식이 없습니다.';
    pageSelect.replaceChildren();
    for (let number = 1; number <= pages; number++) {
      const option = document.createElement('option');
      option.value = String(number);
      option.textContent = `${number} / ${pages}`;
      pageSelect.append(option);
    }
    pageSelect.value = String(page);
    previous.disabled = page === 1;
    next.disabled = page === pages;
  }
  sizeSelect.addEventListener('change', () => {
    pageSize = Number(sizeSelect.value) === 10 ? 10 : 5;
    page = 1;
    renderNews();
  });
  previous.addEventListener('click', () => { page--; renderNews(); });
  next.addEventListener('click', () => { page++; renderNews(); });
  pageSelect.addEventListener('change', () => { page = Number(pageSelect.value); renderNews(); });
  renderNews();
}

document.querySelector('#year').textContent = new Date().getFullYear();
if (DISCORD_INVITE_URL) {
  inviteButton.textContent = '디스코드 참여하기';
  document.querySelector('.join-note').textContent = '디스코드에서 만나요!';
}
inviteButton.addEventListener('click', () => {
  if (DISCORD_INVITE_URL) {
    window.location.assign(DISCORD_INVITE_URL);
  } else {
    inviteDialog.showModal();
  }
});
document.querySelectorAll('.dialog-close, .dialog-confirm').forEach(button => {
  button.addEventListener('click', () => inviteDialog.close());
});
inviteDialog.addEventListener('click', event => {
  if (event.target === inviteDialog) {
    const rect = inviteDialog.getBoundingClientRect();
    if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) inviteDialog.close();
  }
});
