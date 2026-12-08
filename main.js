/* Page behaviour. The words and projects come from content.js. */
(function () {
  const S = window.SITE;
  const $ = (id) => document.getElementById(id);
  const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  /* ---------- the little ghost ---------- */
  const BODY = '<path d="M29 6c13 0 22 10 22 24v26l-6-4-5 4-5-4-6 4-5-4-5 4-6-4V30C13 16 16 6 29 6z" fill="#fff" stroke="#3D2E4F" stroke-width="2.5"/><ellipse cx="17" cy="35" rx="3.5" ry="2.2" fill="#FF9EBB"/><ellipse cx="41" cy="35" rx="3.5" ry="2.2" fill="#FF9EBB"/>';
  const EYES = '<circle cx="22" cy="28" r="2.6" fill="#3D2E4F"/><circle cx="36" cy="28" r="2.6" fill="#3D2E4F"/><path d="M26 35 q3 3 6 0" fill="none" stroke="#3D2E4F" stroke-width="2" stroke-linecap="round"/>';
  const WAVE = '<path d="M51 36 q9 -3 8 -13" fill="none" stroke="#3D2E4F" stroke-width="2.5" stroke-linecap="round"/>';
  const POINT = '<path d="M7 36 q-7 -4 -5 -12" fill="none" stroke="#3D2E4F" stroke-width="2.5" stroke-linecap="round"/>';
  const SLEEP = '<path d="M19 28 q3 3 6 0 M33 28 q3 3 6 0" fill="none" stroke="#3D2E4F" stroke-width="2" stroke-linecap="round"/><text x="46" y="4" font-family="Fredoka, sans-serif" font-weight="700" font-size="13" fill="#3D2E4F">z</text><text x="55" y="-6" font-family="Fredoka, sans-serif" font-weight="700" font-size="10" fill="#3D2E4F">z</text>';
  const MOODS = { happy: EYES, wave: EYES + WAVE, point: EYES + POINT, sleep: SLEEP };
  const ghostSVG = (mood, w) =>
    `<svg aria-hidden="true" width="${w}" height="${Math.round((w * 64) / 58)}" viewBox="0 0 58 64" style="overflow:visible">${BODY}${MOODS[mood] || EYES}</svg>`;

  document.querySelectorAll('.mini-ghost').forEach((el) => {
    el.innerHTML = ghostSVG(el.dataset.mood, Number(el.dataset.size) || 34);
  });

  /* ---------- simple text from content.js ---------- */
  document.querySelectorAll('[data-text]').forEach((el) => {
    el.textContent = S[el.dataset.text] || '';
  });
  document.title = S.name + ' · AR & HCI';

  const P = S.projects;
  const indexOf = (id) => P.findIndex((p) => p.id === id);
  const questOrder = (S.questOrder || P.map((p) => p.id)).map(indexOf).filter((i) => i >= 0);

  const mediaHTML = (m) => {
    if (!m || m.type === 'placeholder') return esc((m && m.text) || '');
    if (m.type === 'image') return `<img src="${esc(m.src)}" alt="${esc(m.alt || '')}" loading="lazy">`;
    if (m.type === 'video') return `<video src="${esc(m.src)}" autoplay muted loop playsinline aria-label="${esc(m.alt || '')}"></video>`;
    return '';
  };

  /* ---------- pins and route ---------- */
  const pinsEl = $('pins');
  P.forEach((p, i) => {
    const b = document.createElement('button');
    b.className = 'pin';
    b.style.left = p.x + '%';
    b.style.top = p.y + '%';
    b.style.background = p.color;
    b.setAttribute('aria-label', `Open postcard ${p.n}: ${p.title}`);
    b.innerHTML = `<span>${esc(p.n)}</span>`;
    b.addEventListener('click', () => openPin(i));
    pinsEl.appendChild(b);
  });
  const pts = P.map((p) => [p.x * 5.6, p.y * 4.8]);
  let d = pts.length ? `M${pts[0][0]} ${pts[0][1]}` : '';
  for (let i = 1; i < pts.length; i++) {
    const [x0, y0] = pts[i - 1], [x1, y1] = pts[i];
    d += ` C ${x0 + (x1 - x0) * 0.4} ${y0 - 40}, ${x1 - (x1 - x0) * 0.4} ${y1 - 40}, ${x1} ${y1}`;
  }
  $('route').setAttribute('d', d);

  /* ---------- project cards ---------- */
  $('cards').innerHTML = P.map((p, i) => {
    const nx = P[i + 1];
    const links = (p.links || []).filter((l) => l.url).map((l) => `<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} ↗</a>`).join('');
    return `<article class="card project" id="${esc(p.id)}">
      <div class="card-media dots" style="background-color:${esc(p.color)}"><span class="card-tag">${esc(p.n)} · ${esc(p.tag)}</span>${mediaHTML(p.media)}</div>
      <div class="card-body">
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.blurb)}</p>
        ${links ? `<div class="card-links">${links}</div>` : ''}
        <div class="card-nav">
          <a href="#map" class="to-map">← Back to map</a>
          <a href="${nx ? '#' + esc(nx.id) : '#research'}">${nx ? 'Next stop ' + esc(nx.n) + ' →' : 'End of route: papers ✎'}</a>
        </div>
      </div>
    </article>`;
  }).join('');

  /* ---------- papers ---------- */
  $('papers').innerHTML = (S.papers || []).map((r) => {
    const title = r.url ? `<a href="${esc(r.url)}" target="_blank" rel="noopener">${esc(r.title)}</a>` : esc(r.title);
    return `<div class="paper"><span class="venue" style="background:${esc(r.color || '#fff')}">${esc(r.venue)}</span><div class="paper-title">${title} <span>· ${esc(r.detail)}</span></div></div>`;
  }).join('');

  /* ---------- about / contact ---------- */
  if (S.photo) $('avatar').innerHTML = `<img src="${esc(S.photo)}" alt="Photo of ${esc(S.name)}">`;
  const contact = [];
  contact.push(S.cv
    ? `<a class="primary" id="cv" href="${esc(S.cv)}" target="_blank" rel="noopener">Download my CV <span>↓</span></a>`
    : `<a class="primary todo" id="cv" href="#about">[ADD YOUR CV IN content.js] <span>↓</span></a>`);
  contact.push(S.email
    ? `<a href="mailto:${esc(S.email)}">${esc(S.email)} <span>↗</span></a>`
    : `<a class="todo" href="#about">[ADD YOUR EMAIL] <span>↗</span></a>`);
  (S.links || []).filter((l) => l.url).forEach((l) => contact.push(`<a href="${esc(l.url)}" target="_blank" rel="noopener">${esc(l.label)} <span>↗</span></a>`));
  $('contact').innerHTML = contact.join('');
  if (S.cv) { $('nav-cv').href = S.cv; $('unlock').href = S.cv; }

  /* ---------- state ---------- */
  let visited = [];
  try { visited = JSON.parse(localStorage.getItem('qw-passport') || '[]').filter((i) => P[i]); } catch (e) { visited = []; }
  const state = { mode: 'guide', open: -1, flipped: false, q: 0, msg: '' };
  const save = () => { try { localStorage.setItem('qw-passport', JSON.stringify(visited)); } catch (e) { /* storage blocked: fine */ } };

  const map = $('map'), world = $('world'), ghost = $('ghost'), ghostBody = $('ghost-body');
  const postcard = $('postcard'), inner = $('postcard-inner');

  function openPin(i) {
    if (state.mode === 'quest' && state.q < questOrder.length) {
      if (i !== questOrder[state.q]) {
        state.msg = 'Hmm, not this one. Read my hint again ♪';
        const pin = pinsEl.children[i];
        pin.classList.remove('wrong'); void pin.offsetWidth; pin.classList.add('wrong');
        render();
        return;
      }
      state.q += 1;
      state.msg = 'You found it! ✿';
    }
    state.open = i;
    state.flipped = false;
    if (!visited.includes(i)) { visited.push(i); save(); state.justGot = i; }
    render();
    inner.querySelector('.front [data-act="flip"]').focus({ preventScroll: true });
  }
  function closeCard() {
    const was = state.open;
    state.open = -1; state.flipped = false;
    render();
    if (was >= 0) pinsEl.children[was].focus({ preventScroll: true });
  }

  document.querySelectorAll('.pill[data-mode]').forEach((b) =>
    b.addEventListener('click', () => {
      state.mode = b.dataset.mode; state.open = -1; state.flipped = false; state.q = 0; state.msg = '';
      render();
    })
  );
  postcard.addEventListener('click', (e) => {
    const act = e.target.closest('[data-act]');
    if (!act) return;
    if (act.dataset.act === 'flip') { state.flipped = !state.flipped; render(); }
    if (act.dataset.act === 'close') closeCard();
  });
  $('pc-more').addEventListener('click', () => { state.open = -1; render(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && state.open >= 0) closeCard(); });
  $('bubble-go').addEventListener('click', () => {
    const next = P.findIndex((_, i) => !visited.includes(i));
    openPin(next === -1 ? 0 : next);
  });

  /* ---------- draw everything from state ---------- */
  function render() {
    const { mode, open } = state;
    const hasOpen = open >= 0;
    map.dataset.mode = mode;
    document.querySelectorAll('.pill[data-mode]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.mode === mode)));
    $('mode-tag').textContent = mode === 'guide' ? 'Guided tour ♪' : mode === 'quest' ? 'Quest mode ✦' : 'Free explore ☁';
    $('explore-note').hidden = !(mode === 'explore' && !hasOpen);

    // pins: in a quest, unvisited places hide their number
    [...pinsEl.children].forEach((pin, i) => {
      const hide = mode === 'quest' && state.q < questOrder.length && !visited.includes(i);
      pin.firstChild.textContent = hide ? '?' : P[i].n;
    });

    // zoom toward the opened place
    world.style.transformOrigin = hasOpen ? `${P[open].x}% ${P[open].y}%` : '50% 50%';
    world.style.transform = hasOpen ? 'scale(1.5)' : 'scale(1)';

    // postcard
    postcard.hidden = !hasOpen;
    inner.classList.toggle('flipped', state.flipped);
    inner.querySelector('.front').inert = state.flipped;
    inner.querySelector('.back').inert = !state.flipped;
    if (hasOpen) {
      const p = P[open];
      const media = $('pc-media');
      media.style.backgroundColor = p.color;
      media.innerHTML = `<span class="stamp">${esc(p.n)}</span>` + mediaHTML(p.media);
      $('pc-title').textContent = p.title;
      $('pc-title-back').textContent = p.title;
      $('pc-kicker').textContent = `${p.n} · ${p.tag}`;
      $('pc-blurb').textContent = p.blurb;
      $('pc-more').href = '#' + p.id;
    }

    // ghost position, face and words
    const gState = hasOpen ? 'card' : mode;
    ghost.dataset.state = gState;
    ghostBody.innerHTML = ghostSVG(gState === 'explore' ? 'sleep' : gState === 'guide' ? 'point' : 'happy', 64);
    const go = $('bubble-go');
    let say = '';
    go.hidden = true;
    if (mode === 'guide') {
      const next = P.findIndex((_, i) => !visited.includes(i));
      if (next === -1) say = "That's the whole tour! Look at your passport ✦";
      else { say = `Next stop: ${P[next].n} · ${P[next].title}`; go.hidden = false; }
    } else if (mode === 'quest') {
      say = state.q >= questOrder.length
        ? 'Quest complete! You found every place ✿'
        : (state.msg ? state.msg + ' ' : '') + `Quest ${state.q + 1}/${questOrder.length}: ` + P[questOrder[state.q]].quest;
    }
    $('bubble-text').textContent = say;

    // passport
    $('stamps').innerHTML = P.map((p, i) => {
      const got = visited.includes(i);
      return `<span class="stamp-slot${got ? ' got' : ''}${i === state.justGot ? ' new' : ''}" style="${got ? 'background:' + esc(p.color) : ''}" aria-label="Stamp ${esc(p.n)}${got ? ' collected' : ''}">${got ? '✓' : esc(p.n)}</span>`;
    }).join('');
    const done = visited.length;
    $('stamp-note').textContent = done === P.length ? 'Every stamp collected!' : `${done} of ${P.length} stamps · visit a place to get one`;
    $('unlock').hidden = done !== P.length;
    state.justGot = -1;
  }

  render();
})();
