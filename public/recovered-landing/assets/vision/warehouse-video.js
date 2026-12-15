// The local walkthrough and the external post are independent, user-initiated media.
(() => {
  if (customElements.get('vf-warehouse-video')) return;
  const base = document.currentScript.src;
  const asset = file => new URL(file, base).href;
  const postId = '2128013064364609694';
  const postUrl = 'https://x.com/Ronald_vanLoon/status/' + postId;
  const booking = 'https://calendly.com/tleubaevruslan/hustle-trainer-s-interview';

  const copy = {
    ru: {
      demo: 'Демо VibeForge', label: 'Склад · Учебные данные',
      play: 'Посмотреть демо склада VibeForge, 37 секунд', source: 'Пост @Ronald_vanLoon',
      topic: 'Пример · Приёмка и отгрузка',
      title: 'Камера видит 10 коробок, телефон — 4. Сколько принять?',
      count: 'Две коробки попали в оба кадра. Система сверяет номера, исключает повторы и показывает, что принять нужно <strong>12 коробок.</strong>',
      ship: 'При отгрузке сканер сверяет коробки с заказом. Если отсканировали шесть из семи, кладовщик увидит, что осталось проверить коробку № 0177, пока машина ещё на складе.',
      try: 'Сверить коробки', pilot: 'Обсудить пилот',
      test: '<strong>Проверим на одной поставке.</strong> Сравним результат с ручным пересчётом и замерим, сколько времени занимает приёмка.',
      external: 'Внешняя публикация в X. Складское демо VibeForge показано отдельно.',
      open: 'Открыть оригинал в X', close: 'Закрыть',
      loading: 'Загружаем публикацию…', missing: 'Если публикация не загрузилась, откройте оригинал по ссылке выше.',
      failed: 'Открыть видео в отдельной вкладке'
    },
    en: {
      demo: 'VibeForge demo · EN subtitles', label: 'Warehouse · Sample data',
      play: 'Play the 37-second VibeForge warehouse demo', source: 'Post by @Ronald_vanLoon',
      topic: 'Example · Receiving and shipping',
      title: 'The camera sees 10 boxes. A phone sees 4. How many should you receive?',
      count: 'Two boxes appear in both images. Matching their IDs removes the duplicates and leaves <strong>12 boxes to receive.</strong>',
      ship: 'At dispatch, the scanner checks the order. If the team scans six of seven boxes, they can see that box 0177 still needs checking before the truck leaves.',
      try: 'Check the count', pilot: 'Discuss a pilot',
      test: '<strong>Start with one delivery.</strong> We’ll compare the result with a manual count and measure how long receiving takes.',
      external: 'An external post on X, separate from the VibeForge warehouse demo.',
      open: 'Open the original on X', close: 'Close',
      loading: 'Loading post…', missing: 'If the post did not load, open the original using the link above.',
      failed: 'Open the video in a new tab'
    }
  };

  const styles = `<style>
    :host {display:block;border-bottom:1px solid var(--line);padding-bottom:32px}
    * {box-sizing:border-box}
    [hidden] {display:none!important}
    button,a {font:inherit;cursor:pointer;border:0;background:none;color:var(--sea);text-decoration:none;padding:0}
    button:hover,a:hover {color:var(--mint)}
    button:focus-visible,a:focus-visible {outline:3px solid var(--mint);outline-offset:3px}
    .pair {display:grid;grid-template-columns:minmax(0,1.1fr) minmax(0,1fr);align-items:center;gap:clamp(26px,4vw,58px)}
    .movie {position:relative;overflow:hidden;border:1px solid #315263;border-radius:14px;background:#061117;aspect-ratio:1.69}
    video,.poster,.poster img {display:block;position:absolute;inset:0;width:100%;height:100%}
    video {object-fit:contain;background:#03080b}
    .poster:disabled {cursor:progress}
    .poster img {object-fit:cover}
    .poster:focus-visible {outline-offset:-4px}
    .poster::after {position:absolute;inset:0;content:"";background:linear-gradient(0deg,#021015dc,transparent 45%,#0210151c 65%,#0210158c)}
    .poster span {position:absolute;z-index:1;display:flex;align-items:center;justify-content:center}
    .play {inset:0;margin:auto;width:65px;height:65px;border-radius:50%;background:#a4e7e7;box-shadow:0 0 0 8px #03222b36}
    .poster:hover .play {background:#cafafa}
    .badge,.duration {background:#05131ceb;color:white;padding:6px 11px;gap:8px;letter-spacing:.025em;font-size:12px;line-height:1.5;font-weight:750;border-radius:5px}
    .badge {top:15px;left:15px}
    .badge::before {content:"";width:7px;height:7px;border-radius:50%;background:var(--mint)}
    .duration {bottom:14px;right:15px}
    .caption,.links,.bottom,.postHead {display:flex;align-items:center}
    .caption,.postHead {justify-content:space-between;gap:12px}
    .caption {color:var(--muted);padding-top:12px;font-size:13px;flex-wrap:wrap}
    .caption button,a,.try {display:inline-flex;gap:8px;align-items:center;font-weight:750;min-height:32px}
    .topic {color:var(--mint);text-transform:uppercase;font-size:12px;letter-spacing:.105em;font-weight:800}
    h3 {font-size:clamp(25px,2.25vw,32px);line-height:1.14;margin:12px 0 15px;font-weight:800;letter-spacing:-.035em;text-wrap:balance}
    p {font-size:clamp(15px,1.14vw,17px);color:var(--muted);margin:0 0 12px;line-height:1.55;text-wrap:pretty}
    strong {color:var(--ink)}
    .links {gap:10px 22px;margin-top:23px;flex-wrap:wrap;font-size:14px}
    .try {background:#a1e1e4;color:#05202a;border-radius:7px;min-height:45px;padding:12px 20px;gap:13px;line-height:1.3;font-weight:800}
    .try:hover {background:#ccf8fa;color:#051b22}
    .bottom {gap:14px;margin-top:24px;font-size:15px;color:#c4dadf}
    .bottom svg {flex:none;color:var(--sea);width:22px}
    dialog {padding:0 20px 18px;border:1px solid #385769;color:white;background:#07141d;width:min(590px,calc(100vw - 24px));max-height:90dvh;border-radius:15px}
    dialog::backdrop {background:#000c}
    .postHead {margin-bottom:15px;border-bottom:1px solid var(--line);font-size:18px;position:sticky;top:0;background:#07141d;z-index:1;padding-block:9px}
    .close {height:40px;width:40px;font-size:28px;line-height:1}
    dialog p,.fallback {font-size:14px;margin:8px 0}
    .embed {overflow-wrap:anywhere}
    @media(max-width:940px) {
      .pair {grid-template-columns:1fr;gap:22px}
    }
    @media(max-width:620px) {
      .links {gap:9px 15px;font-size:13px}
      .try {padding:11px 13px}
      .caption {font-size:12px;gap:0 10px;padding-top:6px}
      .bottom {font-size:14px;align-items:flex-start}
      .duration,.badge {font-size:10px;padding:4px 8px}
      .badge {top:10px;left:10px}
      .duration {right:10px;bottom:10px}
      .play {width:50px;height:50px}
    }
  </style>`;

  const arrow = '<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M3 13 13 3M4 3h9v9"/></svg>';

  function template(t) {
    return `${styles}
      <div class="pair">
        <div>
          <div class="movie">
            <video playsinline muted controls preload="none" aria-label="${t.play}" hidden></video>
            <button type="button" class="poster" aria-label="${t.play}">
              <img loading="lazy" decoding="async" src="${asset('aisle-view.png')}" alt="">
              <span class="badge">${t.demo}</span>
              <span class="play"><svg aria-hidden="true" width="25" height="28" viewBox="0 0 25 28"><path fill="#09232a" d="M5 3Q4 1 8 3L23 12Q25 14 23 16L8 25Q5 27 5 24Z"/></svg></span>
              <span class="duration">0:37</span>
            </button>
          </div>
          <a hidden class="fallback" href="${asset('warehouse.mp4')}" target="_blank" rel="noopener noreferrer">${t.failed} ${arrow}</a>
          <div class="caption">
            <span>${t.label}</span>
            <button type="button" class="post" aria-haspopup="dialog">
              <svg width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M18.9 2H22l-7.5 8.6L23 22h-6.5l-5.1-6.8L5.4 22H2.2l7.7-8.9L1.7 2h6.6l4.6 6.1L18.9 2Zm-1.1 18h1.8L7.2 3.9H5.3L17.8 20Z"/></svg>
              ${t.source}
            </button>
          </div>
        </div>
        <div>
          <div class="topic">${t.topic}</div>
          <h3>${t.title}</h3>
          <p>${t.count}</p>
          <p>${t.ship}</p>
          <div class="links">
            <button type="button" class="try">${t.try}<svg width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 20 20" aria-hidden="true"><path d="M10 2v15m-6-6 6 6 6-6"/></svg></button>
            <a target="_blank" rel="noopener noreferrer" href="${booking}">${t.pilot} ${arrow}</a>
          </div>
        </div>
      </div>
      <div class="bottom">
        <svg aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="m8 12 3 3 6-7"/></svg>
        <span>${t.test}</span>
      </div>
      <dialog aria-labelledby="author">
        <div class="postHead"><strong id="author">X · @Ronald_vanLoon</strong><button type="button" class="close" aria-label="${t.close}">×</button></div>
        <p>${t.external}</p>
        <a href="${postUrl}" target="_blank" rel="noreferrer noopener">${t.open} ${arrow}</a>
        <p role="status"></p>
        <div class="embed"></div>
      </dialog>`;
  }

  // Load X only on request. Keep the permalink available even if embeds are blocked.
  let widgetLoader;
  function getWidgets() {
    if (window.twttr?.widgets?.createTweet) return Promise.resolve(window.twttr.widgets);
    if (!widgetLoader) {
      widgetLoader = new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = 'https://platform.twitter.com/widgets.js';
        script.async = true;
        script.referrerPolicy = 'no-referrer';
        script.onload = () => resolve(window.twttr?.widgets);
        script.onerror = () => {
          script.remove();
          widgetLoader = null;
          reject(new Error('X widgets unavailable'));
        };
        document.head.append(script);
      });
    }
    return widgetLoader;
  }

  async function showPost(dialog, lang, t) {
    const container = dialog.querySelector('.embed');
    const mount = document.createElement('div');
    container.replaceChildren(mount);
    const status = dialog.querySelector('[role="status"]');
    status.textContent = t.loading;
    dialog.showModal();
    const timer = setTimeout(() => { status.textContent = t.missing; }, 8000);
    dialog.addEventListener('close', () => {
      clearTimeout(timer);
      mount.remove();
    }, {once:true});
    try {
      const widgets = await getWidgets();
      if (!mount.isConnected) return;
      const post = await widgets.createTweet(postId, mount, {theme:'dark',lang,conversation:'none',dnt:true,align:'center'});
      if (mount.isConnected) status.textContent = post ? '' : t.missing;
    } catch {
      if (mount.isConnected) status.textContent = t.missing;
    } finally {
      clearTimeout(timer);
    }
  }

  class WarehouseVideo extends HTMLElement {
    connectedCallback() {
      if (this.shadowRoot) return;
      const lang = this.lang === 'ru' ? 'ru' : 'en';
      const t = copy[lang];
      const root = this.attachShadow({mode:'open'});
      root.innerHTML = template(t);
      const video = root.querySelector('video');
      const poster = root.querySelector('.poster');
      const fallback = root.querySelector('.fallback');
      const dialog = root.querySelector('dialog');
      const showPoster = () => {
        const focused = root.activeElement === video;
        video.hidden = true;
        poster.hidden = false;
        if (focused) poster.focus({preventScroll:true});
      };
      const badge = poster.querySelector('.badge');
      const pause = () => {
        this.pending?.abort();
        video.pause();
      };
      poster.addEventListener('click', async () => {
        fallback.hidden = true;
        try {
          if (!video.hasAttribute('src')) {
            // This short clip is served as a whole file on some hosts. A blob
            // keeps native seeking available without requiring HTTP ranges.
            let src = asset('warehouse.mp4');
            if (location.protocol !== 'file:') {
              this.pending = new AbortController();
              poster.disabled = true;
              badge.textContent = lang === 'ru' ? 'Загружаем видео…' : 'Loading video…';
              const response = await fetch(src, {signal:this.pending.signal});
              if (!response.ok) throw new Error('Video unavailable');
              const file = await response.blob();
              if (this.pending.signal.aborted) return;
              this.objectUrl = URL.createObjectURL(file);
              src = this.objectUrl;
            }
            if (lang === 'en' && !video.querySelector('track')) {
              const track = document.createElement('track');
              track.kind = 'subtitles';
              track.label = 'English';
              track.srclang = 'en';
              track.default = true;
              track.src = asset('warehouse.en.vtt');
              video.append(track);
            }
            video.src = src;
          }
          poster.hidden = true;
          video.hidden = false;
          video.focus({preventScroll:true});
          await video.play();
        } catch (error) {
          if (error.name !== 'AbortError') {
            showPoster();
            fallback.hidden = false;
          }
        } finally {
          this.pending = null;
          poster.disabled = false;
          badge.textContent = t.demo;
        }
      });
      video.addEventListener('ended', showPoster);
      root.querySelector('.try').addEventListener('click', () => {
        pause();
        this.dispatchEvent(new Event('try-warehouse'));
      });
      root.querySelector('.post').addEventListener('click', () => {
        pause();
        showPost(dialog, lang, t);
      });
      root.querySelector('.close').addEventListener('click', () => dialog.close());
    }

    disconnectedCallback() {
      this.pending?.abort();
      const video = this.shadowRoot.querySelector('video');
      video.pause();
      video.removeAttribute('src');
      video.load();
      if (this.objectUrl) URL.revokeObjectURL(this.objectUrl);
      this.objectUrl = null;
      video.hidden = true;
      this.shadowRoot.querySelector('.poster').hidden = false;
    }
  }

  customElements.define('vf-warehouse-video', WarehouseVideo);
})();
