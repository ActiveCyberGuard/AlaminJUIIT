/* main.js — behaviour. Content lives in data.js (load data.js first). */
function lsGet(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
function lsSet(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
const $ = id => document.getElementById(id);

/* ---------- helpers ---------- */
const FALLBACK = "data:image/svg+xml;utf8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="500" height="375"><rect width="100%" height="100%" fill="#151c2c"/><text x="50%" y="50%" fill="#7c6cff" font-family="sans-serif" font-size="22" text-anchor="middle">Image not found</text></svg>');
const AVATAR_FB = "data:image/svg+xml;utf8," + encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" width="200" height="200"><rect width="100%" height="100%" fill="#151c2c"/><circle cx="100" cy="78" r="36" fill="#7c6cff"/><path d="M30 190c0-40 31-66 70-66s70 26 70 66z" fill="#7c6cff"/></svg>');
function img(src){ return encodeURI(String(src || '').replace(/^\/+/, '')); }
function safeUrl(u){ return /^https?:\/\//i.test(String(u || '').trim()) ? String(u).trim() : ''; }

document.addEventListener('error', e => {
  const el = e.target;
  if(el && el.tagName === 'IMG' && !el.dataset.failed){
    el.dataset.failed = '1';
    el.src = el.dataset.fb === 'avatar' ? AVATAR_FB : FALLBACK;
  }
}, true);

function esc(s){ return String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function toast(msg){
  const t = $('toast'); if(!t) return;
  t.textContent = msg; t.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => t.classList.remove('show'), 2200);
}
function dlName(title, src, i, n){
  const ext = (src.split('?')[0].split('.').pop() || 'jpg').toLowerCase().slice(0, 5);
  const base = title.replace(/[^\w\- ]+/g, '').trim() || 'image';
  return base + (n > 1 ? '-' + (i + 1) : '') + '.' + ext;
}

/* ---------- socials, CV links, year ---------- */
const socialTpl = $('socialTpl');
if(socialTpl){
  document.querySelectorAll('[data-socials]').forEach(c => c.appendChild(socialTpl.content.cloneNode(true)));
}
if($('yr')) $('yr').textContent = new Date().getFullYear();

const viewHref = typeof CV_URL === 'string' ? CV_URL : '#';
const dlHref = (typeof CV_DOWNLOAD_URL === 'string' && CV_DOWNLOAD_URL) ? CV_DOWNLOAD_URL : viewHref;
if($('cvViewBtn')) $('cvViewBtn').href = viewHref;
if($('cvDownloadBtn')) $('cvDownloadBtn').href = dlHref;
document.querySelectorAll('.cv-link').forEach(el => { el.href = dlHref; });

/* ---------- layer manager (so browser/phone Back closes viewers) ---------- */
let layers = [], histOK = true, closeTimer = null, lastTrigger = null;
const LAYER_IDS = { modal:'modalBg', panel:'panelBg', lightbox:'lb' };
function showLayer(n){ const el = $(LAYER_IDS[n]); if(el) el.classList.add('open'); lockScroll(); }
function hideLayer(n){ const el = $(LAYER_IDS[n]); if(el) el.classList.remove('open'); lockScroll(); }
function lockScroll(){ document.body.style.overflow = layers.length ? 'hidden' : ''; }
function openLayer(n, trigger){
  if(trigger) lastTrigger = trigger;
  layers.push(n); showLayer(n);
  if(histOK){ try{ history.pushState({ depth: layers.length }, ''); }catch(e){ histOK = false; } }
}
function applyDepth(d){
  clearTimeout(closeTimer);
  while(layers.length > d){ hideLayer(layers.pop()); }
  lockScroll();
  if(!layers.length && lastTrigger && typeof lastTrigger.focus === 'function'){
    lastTrigger.focus(); lastTrigger = null;
  }
}
function closeTo(d){
  if(layers.length <= d) return;
  clearTimeout(closeTimer);
  if(histOK){
    const delta = d - layers.length;
    history.go(delta);
    closeTimer = setTimeout(() => { if(layers.length > d) applyDepth(d); }, 350);
  } else {
    applyDepth(d);
  }
}
window.addEventListener('popstate', e => {
  clearTimeout(closeTimer);
  applyDepth((e.state && typeof e.state.depth === 'number') ? e.state.depth : 0);
});
function topLayer(){ return layers[layers.length - 1]; }

/* ---------- detail viewer (certificates / activities / tours) ---------- */
let detail = { title:'', meta:'', text:'', images:[], idx:0 };
function openDetail(d, trigger){
  detail = Object.assign({ text:'', idx:0 }, d);
  renderDetail(); openLayer('modal', trigger);
}
function renderDetail(){
  const n = detail.images.length, src = detail.images[detail.idx] || '';
  $('modalTitle').textContent = detail.title;
  $('modalMeta').textContent = detail.meta;
  const im = $('modalImg'); delete im.dataset.failed; im.src = img(src); im.alt = detail.title;
  $('mPrev').style.display = $('mNext').style.display = n > 1 ? 'flex' : 'none';
  $('mCount').style.display = n > 1 ? 'block' : 'none';
  $('mCount').textContent = (detail.idx + 1) + ' / ' + n;
  const th = $('mThumbs'); th.innerHTML = '';
  th.style.display = n > 1 ? 'flex' : 'none';
  if(n > 1){
    detail.images.forEach((s, i) => {
      const t = document.createElement('img'); t.src = img(s); t.alt = 'Photo ' + (i + 1); t.loading = 'lazy';
      if(i === detail.idx) t.className = 'active';
      t.addEventListener('click', () => { detail.idx = i; renderDetail(); });
      th.appendChild(t);
    });
  }
  const tx = $('modalText'); tx.textContent = detail.text; tx.style.display = detail.text ? 'block' : 'none';
  const dl = $('modalDownload'); dl.href = img(src); dl.setAttribute('download', dlName(detail.title, src, detail.idx, n));
}
function detailStep(d){
  const n = detail.images.length; if(n < 2) return;
  detail.idx = (detail.idx + d + n) % n; renderDetail();
}
$('mPrev').addEventListener('click', e => { e.stopPropagation(); detailStep(-1); });
$('mNext').addEventListener('click', e => { e.stopPropagation(); detailStep(1); });
$('mMedia').addEventListener('click', () => openLightbox(detail.images, detail.idx, detail.title, $('modalFull')));
$('modalFull').addEventListener('click', () => openLightbox(detail.images, detail.idx, detail.title, $('modalFull')));
$('modalClose').addEventListener('click', () => closeTo(0));
$('modalBg').addEventListener('click', e => { if(e.target === $('modalBg')) closeTo(0); });

/* ---------- full-size lightbox with Back ---------- */
let lbState = { images:[], idx:0, title:'' };
function openLightbox(images, idx, title, trigger){
  lbState = { images, idx, title };
  renderLb(); openLayer('lightbox', trigger);
}
function renderLb(){
  const s = lbState, n = s.images.length, src = s.images[s.idx] || '';
  const im = $('lbImg'); delete im.dataset.failed; im.src = img(src); im.alt = s.title;
  $('lbStage').classList.remove('zoom'); $('lbStage').scrollTo(0, 0);
  $('lbTitle').textContent = s.title;
  $('lbPrev').style.display = $('lbNext').style.display = n > 1 ? 'flex' : 'none';
  $('lbCount').style.display = n > 1 ? 'block' : 'none';
  $('lbCount').textContent = (s.idx + 1) + ' / ' + n;
  const dl = $('lbDl'); dl.href = img(src); dl.setAttribute('download', dlName(s.title, src, s.idx, n));
}
function lbStep(d){
  const n = lbState.images.length; if(n < 2) return;
  lbState.idx = (lbState.idx + d + n) % n; renderLb();
  if(detail.images === lbState.images){ detail.idx = lbState.idx; renderDetail(); }
}
$('lbBack').addEventListener('click', () => closeTo(layers.length - 1));
$('lbClose').addEventListener('click', () => closeTo(0));
$('lbPrev').addEventListener('click', () => lbStep(-1));
$('lbNext').addEventListener('click', () => lbStep(1));
$('lbImg').addEventListener('click', () => $('lbStage').classList.toggle('zoom'));
let tx0 = null;
$('lbStage').addEventListener('touchstart', e => { tx0 = e.touches[0].clientX; }, { passive:true });
$('lbStage').addEventListener('touchend', e => {
  if(tx0 === null || $('lbStage').classList.contains('zoom')) return;
  const dx = e.changedTouches[0].clientX - tx0; tx0 = null;
  if(Math.abs(dx) > 50) lbStep(dx < 0 ? 1 : -1);
}, { passive:true });

document.addEventListener('keydown', e => {
  const t = topLayer(); if(!t) return;
  if(e.key === 'Escape') closeTo(layers.length - 1);
  else if(e.key === 'ArrowRight') (t === 'lightbox' ? lbStep(1) : t === 'modal' && detailStep(1));
  else if(e.key === 'ArrowLeft') (t === 'lightbox' ? lbStep(-1) : t === 'modal' && detailStep(-1));
});

/* ---------- info panel (supervisors / project) ---------- */
function openPanel(title, sub, html, trigger){
  $('panelTitle').textContent = title; $('panelSub').textContent = sub || '';
  $('panelBody').innerHTML = html; openLayer('panel', trigger);
}
$('panelClose').addEventListener('click', () => closeTo(0));
$('panelBg').addEventListener('click', e => { if(e.target === $('panelBg')) closeTo(0); });

$('supBtn').addEventListener('click', () => {
  const html = '<div class="sup-grid">' + supervisors.map((s, i) => `
    <div class="sup-card">
      <img class="sup-photo" data-fb="avatar" data-sup="${i}" src="${img(s.image)}" alt="${esc(s.name)}" title="Click to enlarge">
      <span class="sup-role">${esc(s.role)}</span>
      <h5>${esc(s.name)}</h5>
      <div class="sup-desig">${esc(s.designation)}</div>
      <p class="sup-note">${esc(s.note)}</p>
    </div>`).join('') + '</div>';
  openPanel('Internship Supervisors', 'Sonali Bank PLC — Business IT Division', html, $('supBtn'));
  $('panelBody').querySelectorAll('[data-sup]').forEach(el => {
    el.addEventListener('click', () => { const s = supervisors[+el.dataset.sup]; openLightbox([s.image], 0, s.name, el); });
  });
});

$('projBtn').addEventListener('click', () => {
  const p = internshipProject;
  const gh = safeUrl(p.github);
  const live = safeUrl(p.live);
  const html = `
    ${p.image ? `<img class="pp-img" id="ppImg" src="${img(p.image)}" alt="${esc(p.title)}" title="Click to enlarge">` : ''}
    <p style="color:var(--muted); font-size:.92rem;">${esc(p.desc)}</p>
    <div class="pp-sub">Tech &amp; Tools</div>
    <ul class="exp-tags">${p.stack.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    <div class="pp-sub">Highlights</div>
    <ul class="pp-list">${p.highlights.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
    <div class="modal-actions">
      ${gh ? `<a class="btn btn-primary" href="${esc(gh)}" target="_blank" rel="noopener">💻 GitHub</a>` : ''}
      ${live ? `<a class="btn btn-ghost" href="${esc(live)}" target="_blank" rel="noopener">🚀 Live Demo</a>` : ''}
    </div>`;
  openPanel(p.title, p.subtitle, html, $('projBtn'));
  const pi = $('ppImg'); if(pi) pi.addEventListener('click', () => openLightbox([p.image], 0, p.title, pi));
});

/* ---------- CGPA ---------- */
const average = cgpa.length ? cgpa.reduce((s, c) => s + c.val, 0) / cgpa.length : 0;
if($('avgNum')) $('avgNum').textContent = average.toFixed(2);
const pointColors = ['#ff5c7a','#ffb648','#00e0c6','#7c6cff','#3da9fc','#a3e635','#f472b6','#facc15'];
try{
  if(window.Chart && $('cgpaChart')){
    const cs = getComputedStyle(document.documentElement);
    const muted = cs.getPropertyValue('--muted').trim() || '#9aa5b8';
    const line = cs.getPropertyValue('--line').trim() || 'rgba(255,255,255,.08)';
    Chart.defaults.color = muted;
    Chart.defaults.font.family = "'Poppins',sans-serif";
    new Chart($('cgpaChart'), {
      type: 'line',
      data: {
        labels: cgpa.map(c => c.label),
        datasets: [{
          label: 'CGPA', data: cgpa.map(c => c.val),
          borderColor: '#7c6cff', backgroundColor: 'rgba(124,108,255,0.15)',
          borderWidth: 3, pointRadius: 6, pointHoverRadius: 9,
          pointBackgroundColor: pointColors, pointBorderColor: pointColors, pointHoverBackgroundColor: pointColors,
          pointBorderWidth: 3, fill: true, tension: 0.4
        }]
      },
      options: {
        responsive: true, maintainAspectRatio: false,
        plugins: { legend: { display: false }, tooltip: { callbacks: { label: c => ' CGPA: ' + c.parsed.y.toFixed(2) } } },
        scales: {
          y: { min: 0, max: 4, ticks: { stepSize: 0.5 }, grid: { color: line }, title: { display: true, text: 'CGPA' } },
          x: { grid: { color: line }, ticks: { maxRotation: 45, minRotation: 25 } }
        }
      }
    });
  }
}catch(err){ console.error('Chart error:', err); }

/* ---------- skills ---------- */
const skillsGrid = $('skillsGrid');
skills.forEach(s => {
  const el = document.createElement('div'); el.className = 'skill-card';
  el.innerHTML = `<div style="display:flex;justify-content:space-between;font-weight:600;margin-bottom:8px;"><span>${esc(s.name)}</span><span style="color:var(--accent)">${esc(s.pct)}%</span></div><div class="bar-track"><span class="bar-fill" data-w="${esc(s.pct)}"></span></div>`;
  skillsGrid.appendChild(el);
});

/* ---------- certificates ---------- */
function buildCertCard(c, type){
  const el = document.createElement('div'); el.className = 'cert-card';
  const metaLine = type === 'extra' ? c.event : c.institute;
  el.innerHTML = `<div class="cert-img"><img src="${img(c.image)}" alt="${esc(c.title)}" loading="lazy"></div>
    <div class="cert-body"><h4>${esc(c.title)}</h4><p>${esc(metaLine)}</p><div class="cert-meta"><span>${esc(c.year)}</span><span>View Larger ↗</span></div></div>`;
  el.addEventListener('click', () => openDetail({ title: c.title, meta: metaLine + ' • ' + c.year, images: [c.image] }, el));
  return el;
}
extraCerts.forEach(c => $('extraGrid').appendChild(buildCertCard(c, 'extra')));
courseCerts.forEach(c => $('courseGrid').appendChild(buildCertCard(c, 'course')));

/* ---------- blog / tours ---------- */
blogPosts.forEach(p => {
  const el = document.createElement('div'); el.className = 'blog-card';
  const badge = p.images.length > 1 ? `<span class="photo-badge">📷 ${p.images.length}</span>` : '';
  el.innerHTML = `<div class="blog-img"><img src="${img(p.images[0])}" alt="${esc(p.title)}" loading="lazy">${badge}</div>
    <div class="blog-body"><span class="blog-date">${esc(p.date)}</span><h4>${esc(p.title)}</h4><p class="blog-excerpt">${esc(p.excerpt)}</p><span class="blog-read">Read Full Story →</span></div>`;
  el.addEventListener('click', () => openDetail({ title: p.title, meta: p.date, images: p.images, text: p.text }, el));
  $('blogGrid').appendChild(el);
});

/* ---------- projects ---------- */
(function renderProjects(){
  const g = $('projGrid');
  projects.forEach(p => {
    const live = safeUrl(p.live);
    const gh = safeUrl(p.github);
    const el = document.createElement('div'); el.className = 'proj-card';
    el.innerHTML = `${live ? `<a class="proj-img" href="${esc(live)}" target="_blank" rel="noopener"><img src="${img(p.image)}" alt="${esc(p.name)}" loading="lazy"></a>` : `<div class="proj-img"><img src="${img(p.image)}" alt="${esc(p.name)}" loading="lazy"></div>`}
      <div class="proj-body">
        <h4>${esc(p.name)}</h4>
        <ul class="exp-tags">${p.tools.map(x => `<li>${esc(x)}</li>`).join('')}</ul>
        <p class="proj-desc">${esc(p.desc)}</p>
        <div class="proj-links">
          ${live ? `<a class="btn btn-primary" href="${esc(live)}" target="_blank" rel="noopener">🚀 Live Demo</a>` : ''}
          ${gh ? `<a class="btn btn-ghost" href="${esc(gh)}" target="_blank" rel="noopener">💻 GitHub Code</a>` : ''}
        </div>
      </div>`;
    g.appendChild(el);
  });
})();

/* ---------- internship certificate ---------- */
if(expCert.image){
  const box = $('expCert');
  $('expCertImg').src = img(expCert.image);
  box.style.display = 'block';
  box.addEventListener('click', () => openDetail({ title: expCert.title, meta: 'Sonali Bank PLC — Business IT Division • ' + expCert.year, images: [expCert.image] }, box));
}

/* ---------- email links: Gmail on desktop, mail app on mobile ---------- */
const isMobile = /Android|iPhone|iPad|Mobi/i.test(navigator.userAgent);
document.querySelectorAll('.mail-link').forEach(a => {
  a.addEventListener('click', e => {
    if(!isMobile){
      e.preventDefault();
      window.open('https://mail.google.com/mail/?view=cm&fs=1&to=' + encodeURIComponent(CONTACT_EMAIL), '_blank', 'noopener');
    }
  });
});

/* ---------- copy buttons ---------- */
document.querySelectorAll('.copy-btn').forEach(b => {
  b.addEventListener('click', async () => {
    const v = b.dataset.copy;
    try{ await navigator.clipboard.writeText(v); }
    catch(e){
      const ta = document.createElement('textarea'); ta.value = v; document.body.appendChild(ta); ta.select();
      try{ document.execCommand('copy'); }catch(_){} ta.remove();
    }
    b.textContent = 'Copied ✓'; toast('Copied to clipboard'); setTimeout(() => b.textContent = 'Copy', 1600);
  });
});

/* ---------- contact form ---------- */
const form = $('contactForm'), formCard = $('formCard'), sendBtn = $('sendBtn');
let topic = 'General';
$('chips').addEventListener('click', e => {
  const c = e.target.closest('.chip'); if(!c) return;
  document.querySelectorAll('.chip').forEach(x => x.classList.remove('active'));
  c.classList.add('active'); topic = c.dataset.topic;
});
formCard.addEventListener('mousemove', e => {
  const r = formCard.getBoundingClientRect();
  formCard.style.setProperty('--mx', (e.clientX - r.left) + 'px');
  formCard.style.setProperty('--my', (e.clientY - r.top) + 'px');
});
$('fMsg').addEventListener('input', () => {
  const n = $('fMsg').value.length; $('msgCount').textContent = n;
  $('counterLine').classList.toggle('warn', n > 900);
});
const validators = {
  name: v => v.trim().length >= 2,
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
  message: v => v.trim().length >= 10
};
function setInvalid(key, bad){
  const f = form.querySelector(`[data-f="${key}"]`);
  const input = f.querySelector('input, textarea');
  f.classList.toggle('invalid', bad);
  if(input) input.setAttribute('aria-invalid', String(bad));
  if(bad){ f.classList.remove('shake'); void f.offsetWidth; f.classList.add('shake'); }
}
['name','email','message'].forEach(k => {
  const el = form.elements[k];
  el.addEventListener('input', () => {
    if(validators[k](el.value)){
      form.querySelector(`[data-f="${k}"]`).classList.remove('invalid');
      el.setAttribute('aria-invalid', 'false');
    }
  });
  el.addEventListener('blur', () => {
    if(el.value){
      const bad = !validators[k](el.value);
      form.querySelector(`[data-f="${k}"]`).classList.toggle('invalid', bad);
      el.setAttribute('aria-invalid', String(bad));
    }
  });
});
form.addEventListener('submit', async e => {
  e.preventDefault();
  let ok = true;
  ['name','email','message'].forEach(k => {
    const bad = !validators[k](form.elements[k].value);
    setInvalid(k, bad); if(bad) ok = false;
  });
  if(!ok){ toast('Please check the highlighted fields'); return; }
  if(form.elements._gotcha.value) return;

  const name = form.elements.name.value.trim(), email = form.elements.email.value.trim(), message = form.elements.message.value.trim();
  const subject = `[Portfolio] ${topic} — ${name}`;
  const body = `${message}\n\n— ${name} (${email})`;

  if(FORM_ENDPOINT){
    sendBtn.classList.add('loading'); $('sendLbl').textContent = 'Sending…';
    try{
      const r = await fetch(FORM_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
        body: JSON.stringify({ name, email, topic, message, _subject: subject })
      });
      if(!r.ok) throw new Error('bad status');
      $('successText').textContent = "Your message has been sent. I'll reply to " + email + " soon.";
      formCard.classList.add('sent');
    }catch(err){
      toast('Could not send — opening your mail app instead');
      openMail(subject, body);
      $('successText').textContent = 'Your mail app is open with the message ready — just press send.';
      formCard.classList.add('sent');
    }
    sendBtn.classList.remove('loading'); $('sendLbl').textContent = 'Send Message';
  } else {
    sendBtn.classList.add('loading'); $('sendLbl').textContent = 'Preparing…';
    openMail(subject, body);
    setTimeout(() => {
      sendBtn.classList.remove('loading'); $('sendLbl').textContent = 'Send Message';
      $('successText').textContent = isMobile
        ? 'Your mail app should open with the message ready — just press send.'
        : 'Gmail opened in a new tab with your message ready — just press send. (If nothing opened, please allow pop-ups.)';
      formCard.classList.add('sent');
    }, 700);
  }
});
function openMail(subject, body){
  if(isMobile){
    window.location.href = `mailto:${encodeURIComponent(CONTACT_EMAIL)}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  } else {
    window.open(`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`, '_blank', 'noopener');
  }
}
$('againBtn').addEventListener('click', () => {
  form.reset(); $('msgCount').textContent = '0';
  form.querySelectorAll('.field').forEach(f => {
    f.classList.remove('invalid');
    const inp = f.querySelector('input, textarea');
    if(inp) inp.removeAttribute('aria-invalid');
  });
  formCard.classList.remove('sent');
});

/* ---------- reveal, bars, scroll spy, progress, back-to-top ---------- */
const io = new IntersectionObserver(entries => {
  entries.forEach(en => { if(en.isIntersecting){ en.target.classList.add('show'); io.unobserve(en.target); } });
}, { threshold: .15 });
document.querySelectorAll('.reveal').forEach(el => io.observe(el));

const barIO = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if(en.isIntersecting){
      en.target.querySelectorAll('.bar-fill').forEach(b => { b.style.width = b.dataset.w + '%'; });
      barIO.unobserve(en.target);
    }
  });
}, { threshold: .2 });
if(skillsGrid) barIO.observe(skillsGrid);

const navAs = document.querySelectorAll('.navlinks a');
const spy = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if(en.isIntersecting){
      navAs.forEach(a => a.classList.toggle('active', a.getAttribute('href') === '#' + en.target.id));
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });
['home','about','projects','skills','extra','courses','blog','contact'].forEach(id => { const s = $(id); if(s) spy.observe(s); });

window.addEventListener('scroll', () => {
  const h = document.documentElement, max = h.scrollHeight - h.clientHeight;
  if($('progress')) $('progress').style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + '%';
  if($('toTop')) $('toTop').classList.toggle('show', h.scrollTop > 500);
}, { passive: true });
if($('toTop')) $('toTop').addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* ---------- visitor counter (db when published on Claude, localStorage fallback elsewhere) ---------- */
(async () => {
  const countEl = $('visitCount');
  if(!countEl) return;
  try{
    const db = (window.claude && window.claude.use) ? await window.claude.use('db') : null;
    if(!db){ countEl.textContent = localFallbackCounter(); return; }
    const ref = db.doc('stats/visits');
    let current = 0;
    try{
      const snap = await ref.get();
      current = (snap && snap.data && snap.data.count) ? snap.data.count : 0;
    }catch(e){ current = 0; }
    current += 1;
    countEl.textContent = current;
    try{ await ref.set({ count: current }); }catch(e){}
  }catch(err){
    countEl.textContent = localFallbackCounter();
  }
})();
function localFallbackCounter(){
  const n = parseInt(lsGet('al_amin_visits') || '0', 10) + 1;
  lsSet('al_amin_visits', n);
  return n;
}

/* ---------- mobile menu ---------- */
const menuBtn = $('menuBtn'), navLinks = $('navLinks');
function setMenu(open){
  navLinks.classList.toggle('open', open);
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.textContent = open ? '✕' : '☰';
}
menuBtn.addEventListener('click', () => setMenu(!navLinks.classList.contains('open')));
navLinks.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
document.addEventListener('click', e => { if(!e.target.closest('nav')) setMenu(false); });
window.addEventListener('resize', () => { if(window.innerWidth > 960) setMenu(false); });