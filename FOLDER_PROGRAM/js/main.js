// =====================================================================
// main.js — Interaksi & render dinamis Krui.co
// Sinkron dengan struktur index.html + css/style.css terbaru.
// Data konten berasal dari js/data.js (KONFIG, HERO, WISATA, PAKET, REV).
// =====================================================================

// -------------------- Helper umum --------------------
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const rp = n => 'Rp ' + Math.round(n).toLocaleString('id-ID');
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const hargaBersih = p => p.harga * (100 - p.diskon) / 100;
const waLink = teks => `https://wa.me/${KONFIG.wa}?text=${encodeURIComponent(teks)}`;
const labelKategori = id => (KATEGORI_WISATA.find(k => k.id === id) || { label: id }).label;
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const onErrorImg = 'this.remove()';
const CHIP = 'px-4 py-1.5 rounded-full text-xs font-semibold border transition cursor-pointer';

// -------------------- Modal (Esc, klik backdrop, fokus) --------------------
const modalStack = [];

function openModal(el, focusSel) {
  if (!el) return;
  if (el.classList.contains('hidden')) {
    el._opener = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    modalStack.push(el);
  }
  el.classList.remove('hidden');
  el.classList.add('flex');
  document.body.style.overflow = 'hidden';
  const target = (focusSel && $(focusSel, el)) || el.querySelector('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])');
  if (target) {
    requestAnimationFrame(() => {
      if (!el.classList.contains('hidden')) target.focus({ preventScroll: true });
    });
  }
}

function closeModal(el) {
  if (!el || el.classList.contains('hidden')) return;
  el.classList.add('hidden');
  el.classList.remove('flex');
  const i = modalStack.indexOf(el);
  if (i !== -1) modalStack.splice(i, 1);
  if (!modalStack.length) document.body.style.overflow = '';
  if (el.id === 'vm') {
    const vb = $('#vb');
    if (vb) vb.innerHTML = '';
  }
  const opener = el._opener;
  el._opener = null;
  if (opener && document.body.contains(opener)) opener.focus({ preventScroll: true });
}

document.addEventListener('keydown', e => {
  const top = modalStack[modalStack.length - 1];
  if (!top) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    closeModal(top);
    return;
  }
  if (e.key !== 'Tab') return;
  const fokus = $$('a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])', top)
    .filter(x => x.getClientRects().length > 0);
  if (!fokus.length) { e.preventDefault(); return; }
  const pertama = fokus[0];
  const terakhir = fokus[fokus.length - 1];
  if (e.shiftKey && (document.activeElement === pertama || !top.contains(document.activeElement))) {
    e.preventDefault();
    terakhir.focus();
  } else if (!e.shiftKey && (document.activeElement === terakhir || !top.contains(document.activeElement))) {
    e.preventDefault();
    pertama.focus();
  }
});

const vmEl = $('#vm');

// -------------------- Hero slider --------------------
const slidesEl = $('#slides');
const dotsEl = $('#dots');
let heroIdx = 0;
let heroTimer = null;

function renderHero() {
  if (!slidesEl || !dotsEl) return;
  slidesEl.innerHTML = HERO.map((h, i) => `<div class="slide${i === 0 ? ' on' : ''}"><img src="${esc(h.file)}" alt="${esc(h.alt)}" ${i === 0 ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async" onerror="${onErrorImg}"></div>`).join('');
  dotsEl.innerHTML = HERO.map((h, i) => `<button type="button" class="h-3 w-3 rounded-full border-2 border-white transition${i === 0 ? ' bg-white' : ''}" aria-label="Tampilkan slide ${i + 1}" aria-current="${i === 0 ? 'true' : 'false'}"></button>`).join('');
}

function goHero(n, manual = false) {
  if (!slidesEl || !dotsEl || !HERO.length) return;
  heroIdx = (n + HERO.length) % HERO.length;
  $$('.slide', slidesEl).forEach((s, i) => {
    const aktif = i === heroIdx;
    s.classList.toggle('on', aktif);
    if (aktif && !reducedMotion) {
      const im = s.querySelector('img');
      if (im) {
        im.style.animation = 'none';
        void im.offsetWidth;
        im.style.animation = '';
      }
    }
  });
  $$('button', dotsEl).forEach((d, i) => {
    d.classList.toggle('bg-white', i === heroIdx);
    d.setAttribute('aria-current', i === heroIdx ? 'true' : 'false');
  });
  if (manual) mulaiHeroTimer();
}

function hentikanHeroTimer() {
  if (heroTimer) {
    clearInterval(heroTimer);
    heroTimer = null;
  }
}

function mulaiHeroTimer() {
  hentikanHeroTimer();
  if (reducedMotion || HERO.length < 2 || document.hidden) return;
  heroTimer = setInterval(() => goHero(heroIdx + 1), 5500);
}

renderHero();

if (dotsEl) {
  dotsEl.addEventListener('click', e => {
    const btn = e.target.closest('button');
    if (!btn) return;
    goHero([...dotsEl.children].indexOf(btn), true);
  });
  const heroSection = $('#home');
  if (heroSection) {
    heroSection.addEventListener('mouseenter', hentikanHeroTimer);
    heroSection.addEventListener('mouseleave', mulaiHeroTimer);
    heroSection.addEventListener('focusin', hentikanHeroTimer);
    heroSection.addEventListener('focusout', e => {
      if (!heroSection.contains(e.relatedTarget)) mulaiHeroTimer();
    });
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) hentikanHeroTimer();
    else mulaiHeroTimer();
  });
  mulaiHeroTimer();
}


// -------------------- Destinasi: filter bar, kartu, modal detail --------------------
const dstEl = $('#dst');
const dstInfo = document.createElement('p');
dstInfo.id = 'dst-info';
dstInfo.className = 'hidden mb-4 w-fit max-w-full rounded-full border border-teal/15 bg-teal/10 px-4 py-2 text-[0.8rem] font-bold leading-relaxed text-teal';
dstInfo.setAttribute('role', 'status');
dstInfo.setAttribute('aria-live', 'polite');

const dstBar = document.createElement('div');
dstBar.id = 'dst-bar';
dstBar.className = 'mb-4 flex flex-col justify-between gap-3 lg:flex-row lg:items-center';
dstBar.innerHTML = `
  <div id="dst-chips" class="flex flex-wrap items-center gap-2" role="group" aria-label="Filter kategori destinasi">
    <button type="button" data-kat="semua" class="${CHIP} border-teal bg-teal text-white" aria-pressed="true">Semua</button>
    ${KATEGORI_WISATA.map(k => `<button type="button" data-kat="${k.id}" class="${CHIP} border-slate-200 bg-white text-slate-600 hover:border-teal" aria-pressed="false">${esc(k.label)}</button>`).join('')}
    <button type="button" id="dst-reset" class="hidden cursor-pointer rounded-full border border-[#EF4444]/30 px-3 py-1.5 text-xs font-semibold text-[#EF4444] transition hover:bg-[#EF4444]/5">Reset</button>
  </div>
  <div class="w-full lg:w-72">
    <input id="dst-q" type="search" placeholder="Cari destinasi atau kuliner..." aria-label="Cari destinasi atau kuliner" autocomplete="off"
      class="w-full rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 shadow-sm transition focus:border-teal focus:outline-none">
  </div>`;

if (dstEl && dstEl.parentElement) {
  dstEl.parentElement.insertBefore(dstBar, dstEl);
  dstEl.parentElement.insertBefore(dstInfo, dstEl);
}

// Gaya tambahan: hasil filter 1–2 item tidak collapse di layout grid desktop/tablet
const dstStyle = document.createElement('style');
dstStyle.textContent = `
@media (min-width: 640px) { #dst .dc.dc-solo { aspect-ratio: 16 / 9 !important; } }
@media (min-width: 1024px) { #dst .dc.dc-duo { aspect-ratio: 16 / 9 !important; } }
`;
document.head.appendChild(dstStyle);

const dstQ = $('#dst-q');
const dstReset = $('#dst-reset');
const dstChips = $('#dst-chips');
let dstKategori = 'semua';
let dstQuery = '';

function kartuDestinasi(item, total) {
  const kelas = 'dc zoom lift cursor-pointer text-left' + (total === 1 ? ' dc-solo' : total === 2 ? ' dc-duo' : '');
  return `<article class="${kelas}" role="button" tabindex="0" data-dst="${esc(item.id)}" aria-label="Lihat detail ${esc(item.nama)}">
    <img src="${esc(item.foto)}" alt="${esc(item.nama)} — ${esc(item.tagline)}" loading="lazy" decoding="async" onerror="${onErrorImg}">
    <span class="pointer-events-none absolute left-4 top-4 z-[2] rounded-full bg-navy/55 px-3 py-1 text-[0.64rem] font-extrabold uppercase tracking-[0.12em] text-white backdrop-blur-sm">${esc(labelKategori(item.kategori))}</span>
    <span class="pointer-events-none absolute right-4 top-4 z-[2] rounded-full bg-white/90 px-2.5 py-1 text-[0.68rem] font-extrabold text-navy shadow-sm">★ ${item.rating.toFixed(1)}</span>
    <div class="pointer-events-none absolute inset-0" aria-hidden="true"></div>
    <div class="pointer-events-none absolute bottom-3 left-4 right-4 text-white">
      <b>${esc(item.nama)}</b>
      <span class="text-xs">${esc(item.tagline)}</span>
    </div>
  </article>`;
}

function syncDstChips() {
  $$('#dst-chips button[data-kat]').forEach(btn => {
    const aktif = btn.dataset.kat === dstKategori;
    btn.classList.toggle('bg-teal', aktif);
    btn.classList.toggle('text-white', aktif);
    btn.classList.toggle('border-teal', aktif);
    btn.classList.toggle('bg-white', !aktif);
    btn.classList.toggle('text-slate-600', !aktif);
    btn.classList.toggle('border-slate-200', !aktif);
    btn.setAttribute('aria-pressed', String(aktif));
  });
}

function renderDestinasi() {
  if (!dstEl) return;
  const q = dstQuery.trim().toLowerCase();
  const list = WISATA.filter(item => {
    if (dstKategori !== 'semua' && item.kategori !== dstKategori) return false;
    if (!q) return true;
    return [item.nama, item.tagline, item.lokasi, item.spot, labelKategori(item.kategori), item.deskripsi, item.harga]
      .join(' ').toLowerCase().includes(q);
  });
  const adaFilter = dstKategori !== 'semua' || q.length > 0;
  const potongan = [];
  if (dstKategori !== 'semua') potongan.push(`kategori ${labelKategori(dstKategori).toLowerCase()}`);
  if (q) potongan.push(`kata kunci "${dstQuery.trim()}"`);
  let info = '';
  if (!list.length) {
    info = `Tidak ada destinasi yang cocok${q ? ` dengan kata kunci "${dstQuery.trim()}"` : ''}. Coba kata kunci lain atau tekan Reset.`;
  } else if (adaFilter) {
    info = `Menampilkan ${list.length} dari ${WISATA.length} destinasi · ${potongan.join(' · ')}`;
  }
  dstInfo.textContent = info;
  dstInfo.classList.toggle('hidden', !info);
  if (dstReset) dstReset.classList.toggle('hidden', !adaFilter);

  if (list.length) {
    dstEl.innerHTML = list.map(item => kartuDestinasi(item, list.length)).join('');
  } else {
    dstEl.innerHTML = `<div class="col-span-full w-full rounded-[1.5rem] border border-dashed border-slate-300 bg-white/70 px-6 py-10 text-center text-sm text-slate-500">
      <b class="block font-display text-xl font-semibold text-navy">Belum ada destinasi yang cocok</b>
      <p class="mx-auto mt-1.5 max-w-md">Coba kata kunci lain atau pilih kategori yang berbeda untuk melihat destinasi, spot surfing, dan kuliner Krui.</p>
      <button type="button" class="dst-empty-reset mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-teal px-5 py-2.5 text-xs font-bold text-white transition hover:bg-teal-mid">Tampilkan semua destinasi</button>
    </div>`;
  }
  syncDstChips();
}

function resetDestinasi() {
  dstKategori = 'semua';
  dstQuery = '';
  if (dstQ) dstQ.value = '';
  renderDestinasi();
}

if (dstChips) {
  dstChips.addEventListener('click', e => {
    if (e.target.closest('#dst-reset')) {
      resetDestinasi();
      return;
    }
    const chip = e.target.closest('button[data-kat]');
    if (!chip) return;
    dstKategori = chip.dataset.kat;
    renderDestinasi();
  });
}

if (dstQ) {
  dstQ.addEventListener('input', e => {
    dstQuery = e.target.value;
    renderDestinasi();
  });
}

// Modal detail destinasi (#ddm)
const ddm = document.createElement('div');
ddm.id = 'ddm';
ddm.className = 'hidden fixed inset-0 z-[60] items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-4';
ddm.setAttribute('role', 'dialog');
ddm.setAttribute('aria-modal', 'true');
ddm.setAttribute('aria-labelledby', 'ddm-title');
ddm.innerHTML = `<div class="relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-[1.75rem] bg-white shadow-2xl">
  <div class="relative h-52 flex-none bg-gradient-to-br from-teal-mid to-teal sm:h-64">
    <img id="ddm-img" alt="" class="h-full w-full object-cover">
    <div class="pointer-events-none absolute inset-0 bg-gradient-to-t from-navy/90 via-navy/25 to-transparent"></div>
    <button type="button" id="ddm-close" class="absolute right-3 top-3 z-10 flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/50 text-2xl leading-none text-white backdrop-blur transition hover:bg-black/75" aria-label="Tutup detail destinasi">&times;</button>
    <span id="ddm-cat" class="absolute left-4 top-4 z-10 rounded-full bg-white/90 px-3 py-1 text-[0.66rem] font-extrabold uppercase tracking-[0.12em] text-teal shadow-sm"></span>
    <div class="absolute inset-x-0 bottom-0 z-[1] p-5 text-white sm:p-6">
      <h3 id="ddm-title" class="font-display text-2xl font-semibold leading-tight sm:text-3xl"></h3>
      <p id="ddm-tag" class="mt-1 text-sm text-white/85"></p>
    </div>
  </div>
  <div class="overflow-y-auto p-5 sm:p-6">
    <div class="flex flex-wrap items-center gap-2 text-xs font-semibold text-slate-600">
      <span class="inline-flex max-w-full items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5"><b class="flex-none font-extrabold text-slate-800">Lokasi</b><span id="ddm-loc" class="min-w-0"></span></span>
      <span class="inline-flex max-w-full items-center gap-1.5 rounded-full bg-slate-100 px-3 py-1.5"><b class="flex-none font-extrabold text-slate-800">Jam buka</b><span id="ddm-jam" class="min-w-0"></span></span>
      <span class="inline-flex max-w-full items-center gap-1.5 rounded-full bg-teal/10 px-3 py-1.5 text-teal"><b class="flex-none font-extrabold">Biaya</b><span id="ddm-harga" class="min-w-0"></span></span>
      <span class="inline-flex flex-none items-center gap-1 rounded-full bg-amber-50 px-3 py-1.5 font-extrabold text-amber-700"><span id="ddm-rating"></span></span>
    </div>
    <p id="ddm-desc" class="mt-4 text-sm leading-relaxed text-slate-600 sm:text-[0.95rem]"></p>
    <div class="mt-5">
      <h4 class="text-xs font-extrabold uppercase tracking-[0.14em] text-slate-500">Highlight</h4>
      <ul id="ddm-hl" class="mt-2.5 grid gap-2 text-sm text-slate-700 sm:grid-cols-2"></ul>
    </div>
    <div class="mt-5 rounded-2xl border border-teal/10 bg-[#eef7f8] p-4 text-sm leading-relaxed text-slate-700">
      <b class="text-teal">Tips lokal:</b> <span id="ddm-tips"></span>
    </div>
    <div class="mt-5 flex flex-col-reverse gap-2 sm:flex-row sm:items-center sm:justify-end">
      <button type="button" id="ddm-close2" class="cursor-pointer rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-slate-600 transition hover:border-slate-300 hover:bg-slate-50">Tutup</button>
      <a id="ddm-wa" target="_blank" rel="noopener" class="inline-flex items-center justify-center rounded-xl border border-teal px-5 py-2.5 text-sm font-bold text-teal transition hover:bg-teal/5">Tanya via WhatsApp</a>
      <button type="button" id="ddm-paket" class="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-teal px-5 py-2.5 text-sm font-bold text-white shadow-lg transition hover:bg-teal-mid">Lihat paket terkait
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="h-4 w-4"><path d="M5 12h14M13 6l6 6-6 6"/></svg>
      </button>
    </div>
  </div>
</div>`;
document.body.appendChild(ddm);

const ddmImg = $('#ddm-img');
ddmImg.addEventListener('error', () => { ddmImg.style.display = 'none'; });
$('#ddm-close').addEventListener('click', () => closeModal(ddm));
$('#ddm-close2').addEventListener('click', () => closeModal(ddm));
ddm.addEventListener('click', e => { if (e.target === ddm) closeModal(ddm); });
$('#ddm-paket').addEventListener('click', () => {
  const spot = ddm.dataset.spot;
  closeModal(ddm);
  if (spot) tampilkanPaketSpot(spot);
});

function bukaDestinasi(id) {
  const item = WISATA.find(w => w.id === id);
  if (!item) return;
  ddm.dataset.spot = item.spot;
  ddm.dataset.id = item.id;
  ddmImg.style.display = '';
  ddmImg.src = item.foto;
  ddmImg.alt = `${item.nama} — ${item.tagline}`;
  $('#ddm-cat').textContent = labelKategori(item.kategori);
  $('#ddm-title').textContent = item.nama;
  $('#ddm-tag').textContent = item.tagline;
  $('#ddm-loc').textContent = item.lokasi;
  $('#ddm-jam').textContent = item.jamBuka;
  $('#ddm-harga').textContent = item.harga;
  $('#ddm-rating').textContent = `★ ${item.rating.toFixed(1)}`;
  $('#ddm-desc').textContent = item.deskripsi;
  $('#ddm-hl').innerHTML = item.highlight.map(h => `<li class="flex items-start gap-2">
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" class="mt-0.5 h-4 w-4 flex-none text-teal"><path d="m5 12 4 4 10-10"/></svg>
    <span>${esc(h)}</span></li>`).join('');
  $('#ddm-tips').textContent = item.tips;
  $('#ddm-wa').href = waLink(`Halo Krui.co, saya tertarik mengunjungi ${item.nama} (${item.lokasi}). Bisa bantu info paket dan estimasi biayanya?`);
  openModal(ddm, '#ddm-close');
}

if (dstEl) {
  dstEl.addEventListener('click', e => {
    if (e.target.closest('.dst-empty-reset')) {
      resetDestinasi();
      return;
    }
    const card = e.target.closest('.dc[data-dst]');
    if (card) bukaDestinasi(card.dataset.dst);
  });
  dstEl.addEventListener('keydown', e => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const card = e.target.closest('.dc[data-dst]');
    if (!card) return;
    e.preventDefault();
    bukaDestinasi(card.dataset.dst);
  });
}

renderDestinasi();


// -------------------- Paket tour: filter, favorit, kartu, modal --------------------
const pkEl = $('#pk');
const pinfo = $('#pinfo');
const tabEls = $$('#tabs .tab');
const swSelect = $('#sw');

// Lengkapi dropdown "Mau ke mana?" dengan semua spot dari data
if (swSelect) {
  [...new Set(WISATA.map(w => w.spot))].forEach(s => {
    if (![...swSelect.options].some(o => o.value === s)) swSelect.add(new Option(s, s));
  });
}

// Favorit paket (localStorage)
const FAV_KEY = 'krui_fav_pkgs';
let favs = [];
try {
  const mentah = JSON.parse(localStorage.getItem(FAV_KEY) || '[]');
  if (Array.isArray(mentah)) {
    favs = [...new Set(mentah.map(x => {
      if (PAKET.some(p => p.id === x)) return x;
      const lama = PAKET.find(p => p.nama === x);
      return lama ? lama.id : null;
    }).filter(Boolean))];
  }
} catch { favs = []; }

function simpanFavs() {
  try { localStorage.setItem(FAV_KEY, JSON.stringify(favs)); } catch { /* storage diblokir */ }
}

// State filter paket terpusat
const state = {
  tab: 0,           // 0 semua, 1 surfing, 2 tour, 3 promo >= 20%
  spot: '',
  query: '',
  sort: 'default',
  onlyFav: false,
  infoTambahan: ''
};

const LABEL_TAB = { 1: 'aktivitas surfing', 2: 'paket tour & ekowisata', 3: 'promo diskon ≥20%' };
const LABEL_SORT = { 'price-asc': 'harga terendah', 'price-desc': 'harga tertinggi', 'disc-desc': 'diskon terbesar' };

// Filter bar paket disisipkan sebelum #pinfo
const pkBar = document.createElement('div');
pkBar.className = 'mb-5 flex flex-col justify-between gap-3 lg:flex-row lg:items-center';
pkBar.innerHTML = `
  <div id="cat-chips" class="flex flex-wrap items-center gap-2" role="group" aria-label="Filter kategori paket">
    <button type="button" data-cat="0" class="${CHIP} border-teal bg-teal text-white" aria-pressed="true">Semua</button>
    <button type="button" data-cat="1" class="${CHIP} border-slate-200 bg-white text-slate-600 hover:border-teal" aria-pressed="false">Surfing</button>
    <button type="button" data-cat="2" class="${CHIP} border-slate-200 bg-white text-slate-600 hover:border-teal" aria-pressed="false">Tour &amp; Ekowisata</button>
    <button type="button" data-cat="3" class="${CHIP} border-slate-200 bg-white text-slate-600 hover:border-teal" aria-pressed="false">Promo ≥20%</button>
    <button type="button" id="fav-chip" class="${CHIP} border-slate-200 bg-white text-slate-600 hover:border-[#EF4444]" aria-pressed="false">♥ Favorit (0)</button>
    <button type="button" id="preset" class="hidden cursor-pointer rounded-full border border-[#EF4444]/30 px-3 py-1.5 text-xs font-semibold text-[#EF4444] transition hover:bg-[#EF4444]/5">Reset Filter</button>
  </div>
  <div class="flex flex-col gap-2 sm:flex-row">
    <input id="pq" type="search" placeholder="Cari paket atau spot..." aria-label="Cari paket atau spot" autocomplete="off"
      class="w-full rounded-full border border-slate-200 bg-white px-4 py-2 text-sm focus:border-teal focus:outline-none sm:w-56">
    <select id="psort" aria-label="Urutkan paket"
      class="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-700 focus:border-teal focus:outline-none">
      <option value="default">Urutkan: Rekomendasi</option>
      <option value="price-asc">Harga: Terendah</option>
      <option value="price-desc">Harga: Tertinggi</option>
      <option value="disc-desc">Diskon: Terbesar</option>
    </select>
  </div>`;
if (pinfo && pinfo.parentElement) pinfo.parentElement.insertBefore(pkBar, pinfo);

const pqInput = $('#pq');
const psort = $('#psort');
const presetBtn = $('#preset');
const favChip = $('#fav-chip');
const chipsEl = $('#cat-chips');

function toggleChip(btn, aktif) {
  btn.classList.toggle('bg-teal', aktif);
  btn.classList.toggle('text-white', aktif);
  btn.classList.toggle('border-teal', aktif);
  btn.classList.toggle('bg-white', !aktif);
  btn.classList.toggle('text-slate-600', !aktif);
  btn.classList.toggle('border-slate-200', !aktif);
}

function syncPaketUI() {
  tabEls.forEach((t, i) => t.classList.toggle('on', i === state.tab));
  $$('#cat-chips button[data-cat]').forEach(btn => {
    const aktif = Number(btn.dataset.cat) === state.tab;
    toggleChip(btn, aktif);
    btn.setAttribute('aria-pressed', String(aktif));
  });
  if (favChip) {
    favChip.textContent = `♥ Favorit (${favs.length})`;
    favChip.classList.toggle('bg-[#EF4444]', state.onlyFav);
    favChip.classList.toggle('text-white', state.onlyFav);
    favChip.classList.toggle('border-[#EF4444]', state.onlyFav);
    favChip.classList.toggle('bg-white', !state.onlyFav);
    favChip.classList.toggle('text-slate-600', !state.onlyFav);
    favChip.classList.toggle('border-slate-200', !state.onlyFav);
    favChip.setAttribute('aria-pressed', String(state.onlyFav));
  }
}

const adaFilterPaket = () => !!(state.tab || state.spot || state.query.trim() || state.sort !== 'default' || state.onlyFav || state.infoTambahan);

function daftarPaketTersaring() {
  const q = state.query.trim().toLowerCase();
  const list = PAKET.filter(p => {
    if (state.spot && p.spot !== state.spot) return false;
    if (state.tab === 1 && p.kategori !== 'surf') return false;
    if (state.tab === 2 && p.kategori !== 'tour') return false;
    if (state.tab === 3 && p.diskon < 20) return false;
    if (state.onlyFav && !favs.includes(p.id)) return false;
    if (q) {
      const teks = [p.nama, p.spot, p.durasi, p.deskripsi, p.kategori === 'surf' ? 'surfing surf' : 'tour ekowisata', ...p.fasilitas]
        .join(' ').toLowerCase();
      if (!teks.includes(q)) return false;
    }
    return true;
  });
  if (state.sort === 'price-asc') list.sort((a, b) => hargaBersih(a) - hargaBersih(b));
  else if (state.sort === 'price-desc') list.sort((a, b) => hargaBersih(b) - hargaBersih(a));
  else if (state.sort === 'disc-desc') list.sort((a, b) => b.diskon - a.diskon);
  return list;
}

function kartuPaket(p) {
  const net = hargaBersih(p);
  const fav = favs.includes(p.id);
  const teksWa = `Halo Krui.co, saya tertarik paket ${p.nama} (${p.durasi}) ${rp(net)}. Boleh info ketersediaan dan jadwalnya?`;
  return `<article class="fade zoom lift overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm" data-id="${esc(p.id)}">
    <div class="relative overflow-hidden bg-gradient-to-br from-teal-mid to-teal">
      <img src="${esc(p.foto)}" alt="${esc(p.nama)} — paket wisata ${esc(p.spot)}" loading="lazy" decoding="async" onerror="${onErrorImg}">
      <button type="button" class="btn-fav absolute left-3 top-3 flex items-center justify-center rounded-full backdrop-blur ${fav ? 'text-[#EF4444]' : 'text-slate-400 hover:text-[#EF4444]'}"
        data-fav="${esc(p.id)}" aria-label="${fav ? 'Hapus' : 'Simpan'} ${esc(p.nama)} ${fav ? 'dari' : 'ke'} favorit" aria-pressed="${fav}">${fav ? '♥' : '♡'}</button>
      <span class="absolute right-3 top-3">${p.diskon}% OFF</span>
    </div>
    <div class="flex flex-col">
      <h3>${esc(p.nama)}</h3>
      <div class="flex items-end justify-between gap-3">
        <div class="min-w-0">
          <span class="block text-xs font-semibold text-slate-500">${esc(p.durasi)}</span>
          <span class="mt-1 block truncate text-[0.72rem] text-slate-400">${esc(p.spot)} · ★ ${p.rating.toFixed(1)}</span>
        </div>
        <span class="flex-none text-right leading-none">
          <s class="block text-[0.72rem] text-slate-400">${rp(p.harga)}</s>
          <b class="mt-1 block font-display text-xl font-semibold text-teal">${rp(net)}</b>
        </span>
      </div>
      <div class="grid grid-cols-2 gap-2">
        <button type="button" class="btn-detail cursor-pointer border border-teal py-2 text-sm font-semibold text-teal" data-id="${esc(p.id)}">Lihat Detail</button>
        <a href="${waLink(teksWa)}" target="_blank" rel="noopener" class="bg-teal py-2 text-center text-sm font-semibold text-white hover:bg-teal-mid">Pesan WA</a>
      </div>
    </div>
  </article>`;
}

function renderPaket(list) {
  if (!pkEl) return;
  if (!list.length) {
    let pesan = 'Belum ada paket yang cocok dengan filter saat ini. Coba longgarkan filter atau tampilkan semua paket.';
    if (state.onlyFav && !favs.length) pesan = 'Belum ada paket favorit yang disimpan. Klik ikon ♡ pada kartu paket untuk menyimpannya di sini.';
    else if (state.onlyFav) pesan = 'Tidak ada paket favorit yang cocok dengan filter saat ini. Reset filter untuk melihat paket lainnya.';
    else if (state.query.trim()) pesan = `Tidak ada paket yang cocok dengan kata kunci "${state.query.trim()}". Coba kata kunci lain atau reset filter.`;
    pkEl.innerHTML = `<div class="col-span-full rounded-[1.5rem] border border-dashed border-slate-300 bg-white/70 px-6 py-10 text-center text-sm text-slate-500">
      <b class="block font-display text-xl font-semibold text-navy">Belum ada paket yang cocok</b>
      <p class="mx-auto mt-1.5 max-w-md">${esc(pesan)}</p>
      <button type="button" class="pk-empty-reset mt-4 inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-teal px-5 py-2.5 text-xs font-bold text-white transition hover:bg-teal-mid">Tampilkan semua paket</button>
    </div>`;
    return;
  }
  pkEl.innerHTML = list.map(kartuPaket).join('');
}

function filterPaket(scroll = false) {
  const list = daftarPaketTersaring();
  renderPaket(list);
  syncPaketUI();
  const aktif = adaFilterPaket();
  if (presetBtn) presetBtn.classList.toggle('hidden', !aktif);

  const bagian = [];
  if (state.tab) bagian.push(LABEL_TAB[state.tab]);
  if (state.spot) bagian.push(`spot ${state.spot}`);
  if (state.onlyFav) bagian.push('favorit');
  if (state.query.trim()) bagian.push(`kata kunci "${state.query.trim()}"`);
  if (state.sort !== 'default') bagian.push(LABEL_SORT[state.sort]);
  if (state.infoTambahan) bagian.push(state.infoTambahan);
  const info = bagian.length ? `Menampilkan ${list.length} paket · ${bagian.join(' · ')}` : '';
  if (pinfo) {
    pinfo.textContent = info;
    pinfo.classList.toggle('hidden', !info);
  }
  if (scroll) {
    const target = $('#paket');
    if (target) target.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  }
}

function resetFilterPaket(scroll = false) {
  state.tab = 0;
  state.spot = '';
  state.query = '';
  state.sort = 'default';
  state.onlyFav = false;
  state.infoTambahan = '';
  if (swSelect) swSelect.value = '';
  if (pqInput) pqInput.value = '';
  if (psort) psort.value = 'default';
  filterPaket(scroll);
}

function tampilkanPaketSpot(spot) {
  state.tab = 0;
  state.spot = spot;
  state.query = '';
  state.sort = 'default';
  state.onlyFav = false;
  state.infoTambahan = '';
  if (swSelect) swSelect.value = spot;
  if (pqInput) pqInput.value = '';
  if (psort) psort.value = 'default';
  filterPaket(true);
}

function toggleFav(id) {
  if (!PAKET.some(p => p.id === id)) return;
  favs = favs.includes(id) ? favs.filter(x => x !== id) : [...favs, id];
  simpanFavs();
  filterPaket(false);
  // Kembalikan fokus ke tombol favorit yang sama bila kartunya masih tampil
  requestAnimationFrame(() => {
    const btn = pkEl && pkEl.querySelector(`.btn-fav[data-fav="${id}"]`);
    if (btn) btn.focus({ preventScroll: true });
  });
}


// Modal detail paket (#dm) — ID & struktur dipertahankan sesuai CSS
const dmEl = document.createElement('div');
dmEl.id = 'dm';
dmEl.className = 'hidden fixed inset-0 z-[60] items-center justify-center bg-black/75 p-4';
dmEl.setAttribute('role', 'dialog');
dmEl.setAttribute('aria-modal', 'true');
dmEl.setAttribute('aria-label', 'Detail paket wisata');
dmEl.innerHTML = `<div class="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-2xl bg-white shadow-2xl">
  <div class="relative h-52 bg-gradient-to-br from-teal-mid to-teal sm:h-56">
    <img id="dm-img" alt="" class="h-full w-full object-cover">
    <button type="button" id="dm-close" class="absolute right-3 top-3 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/50 text-xl leading-none text-white" aria-label="Tutup detail paket">&times;</button>
    <span id="dm-disc" class="absolute left-3 top-3 rounded-md bg-[#EF4444] px-2.5 py-1 text-xs font-bold text-white"></span>
  </div>
  <div class="p-5 sm:p-6">
    <p id="dm-spot" class="text-xs font-bold uppercase tracking-wider text-teal"></p>
    <h3 id="dm-title" class="mt-1 font-display text-2xl font-semibold text-slate-900"></h3>
    <div class="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-500">
      <span id="dm-dur"></span>
      <span id="dm-meta" class="text-slate-400"></span>
    </div>
    <p id="dm-desc" class="mt-3 text-sm leading-relaxed text-slate-600"></p>
    <div class="mt-4 rounded-2xl bg-[#eef7f8] p-4 text-sm text-slate-700">
      <p class="text-xs font-extrabold uppercase tracking-wider text-teal">Fasilitas termasuk</p>
      <ul id="dm-fac" class="mt-2 grid gap-1.5 sm:grid-cols-2"></ul>
    </div>
    <div class="mt-5 flex items-end justify-between gap-3">
      <div>
        <s id="dm-old" class="block text-xs text-slate-400"></s>
        <b id="dm-price" class="font-display text-2xl font-semibold text-teal"></b><span class="text-xs text-slate-400"> / orang</span>
      </div>
      <a id="dm-wa" target="_blank" rel="noopener" class="inline-flex flex-none items-center justify-center rounded-lg bg-teal px-5 py-2.5 text-sm font-semibold text-white hover:bg-teal-mid">Pesan via WA</a>
    </div>
  </div>
</div>`;
document.body.appendChild(dmEl);

const dmImg = $('#dm-img');
dmImg.addEventListener('error', () => { dmImg.style.display = 'none'; });
$('#dm-close').addEventListener('click', () => closeModal(dmEl));
dmEl.addEventListener('click', e => { if (e.target === dmEl) closeModal(dmEl); });

function bukaDetailPaket(p) {
  const net = hargaBersih(p);
  const teksWa = `Halo Krui.co, saya tertarik paket ${p.nama} (${p.durasi}) ${rp(net)}. Boleh info ketersediaan dan jadwalnya?`;
  dmImg.style.display = '';
  dmImg.src = p.foto;
  dmImg.alt = `${p.nama} — paket wisata ${p.spot}`;
  $('#dm-disc').textContent = `${p.diskon}% OFF`;
  $('#dm-spot').textContent = `${p.spot} · ${p.kategori === 'surf' ? 'Aktivitas Surfing' : 'Tour & Ekowisata'}`;
  $('#dm-title').textContent = p.nama;
  $('#dm-dur').textContent = `Durasi ${p.durasi}`;
  $('#dm-meta').textContent = `★ ${p.rating.toFixed(1)} · ${p.pax}`;
  $('#dm-desc').textContent = p.deskripsi;
  $('#dm-fac').innerHTML = p.fasilitas.map(f => `<li class="flex items-start gap-2">
    <span class="mt-1.5 h-1.5 w-1.5 flex-none rounded-full bg-teal"></span><span>${esc(f)}</span></li>`).join('');
  $('#dm-old').textContent = rp(p.harga);
  $('#dm-price').textContent = rp(net);
  $('#dm-wa').href = waLink(teksWa);
  openModal(dmEl, '#dm-close');
}

// Event filter paket
if (chipsEl) {
  chipsEl.addEventListener('click', e => {
    if (e.target.closest('#preset')) {
      resetFilterPaket(false);
      return;
    }
    if (e.target.closest('#fav-chip')) {
      state.onlyFav = !state.onlyFav;
      filterPaket(false);
      return;
    }
    const chip = e.target.closest('button[data-cat]');
    if (!chip) return;
    state.tab = Number(chip.dataset.cat);
    filterPaket(false);
  });
}

tabEls.forEach((tab, i) => {
  tab.addEventListener('click', () => {
    state.tab = i;
    filterPaket(false);
  });
});

if (swSelect) {
  swSelect.addEventListener('change', e => {
    state.spot = e.target.value;
    filterPaket(false);
  });
}

if (pqInput) {
  pqInput.addEventListener('input', e => {
    state.query = e.target.value;
    filterPaket(false);
  });
}

if (psort) {
  psort.addEventListener('change', e => {
    state.sort = e.target.value;
    filterPaket(false);
  });
}

if (pkEl) {
  pkEl.addEventListener('click', e => {
    const favBtn = e.target.closest('.btn-fav');
    if (favBtn) {
      toggleFav(favBtn.dataset.fav);
      return;
    }
    const detailBtn = e.target.closest('.btn-detail');
    if (detailBtn) {
      const p = PAKET.find(x => x.id === detailBtn.dataset.id);
      if (p) bukaDetailPaket(p);
      return;
    }
    if (e.target.closest('.pk-empty-reset')) resetFilterPaket(false);
  });
}

const allLink = $('#all');
if (allLink) {
  allLink.addEventListener('click', e => {
    e.preventDefault();
    resetFilterPaket(false);
  });
}

filterPaket();


// -------------------- Ulasan wisatawan & panah carousel --------------------
const tstEl = $('#tst');

function renderUlasan() {
  if (!tstEl) return;
  tstEl.innerHTML = REV.map(r => {
    const bintang = Math.max(0, Math.min(5, Math.round(r.rating)));
    return `<div class="lift">
      <div class="flex items-center gap-3">
        <span aria-hidden="true">${esc(r.nama.charAt(0))}</span>
        <div class="min-w-0">
          <b>${esc(r.nama)}</b>
          <div class="text-gold" aria-label="Rating ${bintang} dari 5 bintang">${'★'.repeat(bintang)}${'☆'.repeat(5 - bintang)}</div>
        </div>
      </div>
      <p class="mt-3">&ldquo;${esc(r.teks)}&rdquo;</p>
      <div class="mt-3 text-[0.7rem] font-semibold uppercase tracking-wider text-slate-400">${esc(r.asal)} · ${esc(r.paket)}</div>
    </div>`;
  }).join('');
}
renderUlasan();

let tstPaused = false;
function langkahUlasan() {
  if (!tstEl || !tstEl.firstElementChild) return;
  if (tstPaused || document.hidden || reducedMotion) return;
  if (tstEl.scrollWidth <= tstEl.clientWidth + 4) return; // desktop grid statis
  const rect = tstEl.getBoundingClientRect();
  if (rect.bottom <= 0 || rect.top >= window.innerHeight) return; // hanya saat terlihat
  const gap = parseFloat(getComputedStyle(tstEl).columnGap) || 16;
  const langkah = tstEl.firstElementChild.getBoundingClientRect().width + gap;
  const max = tstEl.scrollWidth - tstEl.clientWidth;
  if (tstEl.scrollLeft >= max - 4) tstEl.scrollTo({ left: 0, behavior: 'smooth' });
  else tstEl.scrollBy({ left: langkah, behavior: 'smooth' });
}

if (tstEl) {
  setInterval(langkahUlasan, 6000);
  tstEl.addEventListener('mouseenter', () => { tstPaused = true; });
  tstEl.addEventListener('mouseleave', () => { tstPaused = false; });
  tstEl.addEventListener('focusin', () => { tstPaused = true; });
  tstEl.addEventListener('focusout', () => { tstPaused = false; });
  tstEl.addEventListener('touchstart', () => { tstPaused = true; }, { passive: true });
  tstEl.addEventListener('touchend', () => { tstPaused = false; }, { passive: true });
}

$$('.arr').forEach(btn => {
  btn.addEventListener('click', () => {
    const target = document.getElementById(btn.dataset.t);
    if (!target || !target.firstElementChild) return;
    const arah = Number(btn.dataset.d) || 1;
    const gap = parseFloat(getComputedStyle(target).columnGap) || 16;
    const langkah = target.firstElementChild.getBoundingClientRect().width + gap;
    const perilaku = reducedMotion ? 'auto' : 'smooth';
    const max = target.scrollWidth - target.clientWidth;
    if (max <= 0) return;
    if (btn.dataset.t === 'tst') {
      if (arah > 0 && target.scrollLeft >= max - 4) target.scrollTo({ left: 0, behavior: perilaku });
      else if (arah < 0 && target.scrollLeft <= 4) target.scrollTo({ left: max, behavior: perilaku });
      else target.scrollBy({ left: arah * langkah, behavior: perilaku });
    } else {
      const next = Math.max(0, Math.min(max, target.scrollLeft + arah * langkah));
      target.scrollTo({ left: next, behavior: perilaku });
    }
  });
});

// -------------------- Form pencarian --------------------
const sfForm = $('#sf');
const ciInput = $('#ci');
const coInput = $('#co');

function formatTanggal(v) {
  if (!v) return '';
  const d = new Date(v + 'T00:00:00');
  if (isNaN(d.getTime())) return v;
  return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' });
}

function validasiTanggal() {
  if (!coInput) return;
  if (ciInput && ciInput.value && coInput.value && coInput.value <= ciInput.value) {
    coInput.setCustomValidity('Tanggal check out harus setelah tanggal check in.');
  } else {
    coInput.setCustomValidity('');
  }
}

if (ciInput && coInput) {
  [ciInput, coInput].forEach(inp => {
    inp.addEventListener('change', validasiTanggal);
    inp.addEventListener('input', validasiTanggal);
  });
}

if (sfForm) {
  sfForm.addEventListener('submit', e => {
    e.preventDefault();
    validasiTanggal();
    if (coInput && !coInput.checkValidity()) {
      coInput.reportValidity();
      return;
    }
    if (swSelect) state.spot = swSelect.value;
    const tamu = $('#gt') ? $('#gt').value : '';
    let rentang = '';
    if (ciInput && coInput && ciInput.value && coInput.value) rentang = `${formatTanggal(ciInput.value)} – ${formatTanggal(coInput.value)}`;
    else if (ciInput && ciInput.value) rentang = `mulai ${formatTanggal(ciInput.value)}`;
    else if (coInput && coInput.value) rentang = `hingga ${formatTanggal(coInput.value)}`;
    state.infoTambahan = [tamu, rentang].filter(Boolean).join(' • ');
    filterPaket(true);
  });
}

// -------------------- Navbar & menu mobile --------------------
const nav = $('#nav');
function perbaruiNav() {
  if (!nav) return;
  const scrolled = window.scrollY > 60;
  nav.style.backgroundColor = scrolled ? 'rgba(7, 30, 46, 0.95)' : 'transparent';
  nav.style.backdropFilter = scrolled ? 'blur(10px)' : 'none';
  nav.style.boxShadow = scrolled ? '0 14px 34px -24px rgba(7, 30, 46, 0.85)' : 'none';
}
perbaruiNav();
window.addEventListener('scroll', perbaruiNav, { passive: true });

const mbBtn = $('#mb');
const mmNav = $('#mm');
const IKON_MENU = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
const IKON_TUTUP = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>';

function aturMenu(terbuka) {
  if (!mbBtn || !mmNav) return;
  mmNav.classList.toggle('hidden', !terbuka);
  mbBtn.setAttribute('aria-expanded', String(terbuka));
  mbBtn.setAttribute('aria-label', terbuka ? 'Tutup menu' : 'Buka menu');
  mbBtn.innerHTML = terbuka ? IKON_TUTUP : IKON_MENU;
}

if (mbBtn && mmNav) {
  mbBtn.addEventListener('click', () => aturMenu(mmNav.classList.contains('hidden')));
  mmNav.addEventListener('click', e => {
    if (e.target.closest('a')) aturMenu(false);
  });
  document.addEventListener('click', e => {
    if (mmNav.classList.contains('hidden')) return;
    if (nav && !nav.contains(e.target)) aturMenu(false);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !mmNav.classList.contains('hidden') && !modalStack.length) {
      aturMenu(false);
      mbBtn.focus({ preventScroll: true });
    }
  });
  const mqDesktop = window.matchMedia('(min-width: 1024px)');
  const tanganiDesktop = e => { if (e.matches) aturMenu(false); };
  if (mqDesktop.addEventListener) mqDesktop.addEventListener('change', tanganiDesktop);
  else if (mqDesktop.addListener) mqDesktop.addListener(tanganiDesktop);
}

// -------------------- Modal video --------------------
const pvBtn = $('#pv');
const vcBtn = $('#vc');
const vbEl = $('#vb');

function bukaVideo() {
  if (!vmEl || !vbEl) return;
  if (KONFIG.videoUrl) {
    // Dari file:// YouTube menolak embed (Error 153: tanpa referer), jadi buka langsung di tab baru.
    if (location.protocol === 'file:') {
      window.open(KONFIG.videoUrl.replace('/embed/', '/watch?v='), '_blank', 'noopener');
      return;
    }
    const url = /autoplay=/.test(KONFIG.videoUrl)
      ? KONFIG.videoUrl
      : `${KONFIG.videoUrl}${KONFIG.videoUrl.includes('?') ? '&' : '?'}autoplay=1`;
    vbEl.innerHTML = `<iframe class="h-full w-full" src="${esc(url)}" title="Video wisata Krui" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe>`;
  } else {
    vbEl.innerHTML = `<div class="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-navy via-teal to-teal-mid p-6 text-center text-white">
      <span class="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[0.65rem] font-extrabold uppercase tracking-[0.16em]">Video Segera Hadir</span>
      <b class="font-display text-xl sm:text-2xl">Cerita Krui segera tayang</b>
      <p class="max-w-md text-sm leading-relaxed text-white/75">Tim kami sedang menyiapkan video profil wisata Pesisir Barat. Sementara itu, jelajahi destinasi dan paket wisata di halaman ini.</p>
    </div>`;
  }
  openModal(vmEl, '#vc');
}

if (pvBtn) pvBtn.addEventListener('click', bukaVideo);
if (vcBtn) vcBtn.addEventListener('click', () => closeModal(vmEl));
if (vmEl) vmEl.addEventListener('click', e => { if (e.target === vmEl) closeModal(vmEl); });

// -------------------- Newsletter --------------------
const nlForm = $('#nl');
const emInput = $('#em');
const nlmEl = $('#nlm');

function pesanNewsletter(teks, sukses = true) {
  if (!nlmEl) return;
  nlmEl.textContent = teks;
  nlmEl.style.color = sukses ? '' : '#fecaca';
}

if (nlForm && emInput) {
  nlForm.noValidate = true; // validasi & pesan ditangani JS agar #nlm selalu tampil
  emInput.addEventListener('input', () => {
    emInput.setCustomValidity('');
    if (nlmEl && nlmEl.style.color) {
      nlmEl.textContent = '';
      nlmEl.style.color = '';
    }
  });
  nlForm.addEventListener('submit', e => {
    e.preventDefault();
    const email = emInput.value.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email);
    if (!valid) {
      emInput.setCustomValidity('Masukkan alamat email yang valid, contoh: nama@email.com');
      emInput.reportValidity();
      pesanNewsletter('Alamat email belum valid. Contoh format: nama@email.com', false);
      emInput.focus();
      return;
    }
    emInput.setCustomValidity('');
    pesanNewsletter(`Terima kasih! ${email} berhasil terdaftar untuk kabar ombak & promo Krui.`);
    nlForm.reset();
  });
}
