// Semua foto disimpan di assets/images/. Cukup taruh file dengan nama yang sama.
const U=(name)=>`assets/images/${name}.jpg`;
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const FB="this.remove()"; // gambar rusak -> latar teal tetap tampil
const rp=n=>'Rp '+Math.round(n).toLocaleString('id-ID');

// Hero slider
const sl=$('#slides'),dt=$('#dots');let cur=0,timer;
HERO.forEach((id,i)=>{sl.insertAdjacentHTML('beforeend',`<div class="slide ${i?'':'on'}"><img src="${U(id)}" alt="Pemandangan Krui ${i+1}" ${i?'loading="lazy"':''} onerror="${FB}"></div>`);
 dt.insertAdjacentHTML('beforeend',`<button class="w-3 h-3 rounded-full border-2 border-white ${i?'':'bg-white'} transition" aria-label="Slide ${i+1}"></button>`)});
function go(n){cur=(n+HERO.length)%HERO.length;$$('.slide').forEach((s,i)=>{s.classList.toggle('on',i===cur);if(i===cur){const im=s.querySelector('img');if(im){im.style.animation='none';im.offsetWidth;im.style.animation=''}}});$$('#dots button').forEach((d,i)=>d.classList.toggle('bg-white',i===cur))}
function auto(){clearInterval(timer);timer=setInterval(()=>go(cur+1),5000)}
$$('#dots button').forEach((d,i)=>d.onclick=()=>{go(i);auto()});auto();

// Destinasi
$('#dst').innerHTML=DEST.map(d=>`<a href="#paket" data-spot="${d[3]}" class="dc zoom relative block w-56 sm:w-60 h-72 rounded-2xl overflow-hidden bg-gradient-to-b from-teal-mid to-teal lift">
 <img src="${U(d[2])}" alt="${d[0]}" loading="lazy" class="w-full h-full object-cover" onerror="${FB}">
 <div class="absolute inset-0" style="background:linear-gradient(0deg,rgba(0,0,0,.75),transparent 55%)"></div>
 <div class="absolute bottom-3 left-4 right-4 text-white"><b class="block">${d[0]}</b><span class="text-xs">${d[1]}</span></div>
 <span class="absolute bottom-3 right-3 w-7 h-7 rounded-full bg-white/25 backdrop-blur flex items-center justify-center text-xs">📍</span></a>`).join('');

// Modal detail paket
const dm=document.createElement('div');
dm.id='dm';
dm.className='hidden fixed inset-0 z-[60] bg-black/75 items-center justify-center p-4';
dm.setAttribute('role','dialog');
dm.setAttribute('aria-modal','true');
dm.setAttribute('aria-label','Detail paket wisata');
dm.innerHTML=`<div class="bg-white rounded-2xl max-w-md w-full overflow-hidden shadow-2xl">
  <div class="relative h-48 bg-gradient-to-br from-teal-mid to-teal">
    <img id="dm-img" alt="" class="w-full h-full object-cover" onerror="${FB}">
    <button type="button" id="dm-close" class="absolute top-3 right-3 w-9 h-9 rounded-full bg-black/50 text-white text-xl leading-none flex items-center justify-center hover:bg-black/70" aria-label="Tutup">&times;</button>
    <span id="dm-disc" class="absolute top-3 left-3 px-2.5 py-1 rounded-md bg-[#EF4444] text-white text-xs font-bold"></span>
  </div>
  <div class="p-5">
    <p id="dm-spot" class="text-xs font-bold uppercase tracking-wider text-teal"></p>
    <h3 id="dm-title" class="text-xl font-extrabold text-slate-900 mt-1"></h3>
    <p id="dm-dur" class="text-sm text-slate-500 mt-1"></p>
    <div class="mt-4 p-3 rounded-xl bg-[#eef7f8] text-sm text-slate-700 space-y-1">
      <p>✔ Pemandu lokal berpengalaman</p>
      <p>✔ Dokumentasi foto &amp; tips spot terbaik</p>
      <p>✔ Jadwal fleksibel sesuai cuaca &amp; ombak</p>
    </div>
    <div class="mt-4 flex items-end justify-between">
      <div><s id="dm-old" class="block text-xs text-slate-400"></s><b id="dm-price" class="text-2xl text-teal"></b></div>
      <a id="dm-wa" target="_blank" rel="noopener" class="px-5 py-2.5 rounded-lg bg-teal text-white text-sm font-semibold hover:bg-teal-mid">Pesan via WA</a>
    </div>
  </div>
</div>`;
document.body.appendChild(dm);
const closeDm=()=>{dm.classList.add('hidden');dm.classList.remove('flex')};
$('#dm-close').onclick=closeDm;
dm.onclick=e=>{if(e.target===dm)closeDm()};
addEventListener('keydown',e=>{if(e.key==='Escape')closeDm()});

function openDetail(p){
  const n=p[3]*(100-p[2])/100;
  $('#dm-img').src=U(p[4]);
  $('#dm-img').alt=p[0];
  $('#dm-disc').textContent=`${p[2]}% OFF`;
  $('#dm-spot').textContent=`📍 ${p[5]} • ${p[6]==='surf'?'Surfing':'Tour & Ekowisata'}`;
  $('#dm-title').textContent=p[0];
  $('#dm-dur').textContent=`🕒 Durasi: ${p[1]}`;
  $('#dm-old').textContent=rp(p[3]);
  $('#dm-price').textContent=rp(n);
  $('#dm-wa').href=`https://wa.me/${WA}?text=${encodeURIComponent('Halo Krui.co, saya tertarik paket '+p[0]+' ('+p[1]+') '+rp(n))}`;
  dm.classList.remove('hidden');
  dm.classList.add('flex');
}

// Favorit (localStorage)
const FAV_KEY='krui_fav_pkgs';
let favs=[];
try{favs=JSON.parse(localStorage.getItem(FAV_KEY)||'[]');if(!Array.isArray(favs))favs=[]}catch{favs=[]}
let onlyFav=false;
const saveFavs=()=>{try{localStorage.setItem(FAV_KEY,JSON.stringify(favs))}catch{}};
function updateFavChip(){
  const fc=$('#fav-chip');
  if(!fc)return;
  fc.textContent=`♥ Favorit (${favs.length})`;
  fc.classList.toggle('bg-[#EF4444]',onlyFav);
  fc.classList.toggle('text-white',onlyFav);
  fc.classList.toggle('border-[#EF4444]',onlyFav);
  fc.classList.toggle('bg-white',!onlyFav);
  fc.classList.toggle('text-slate-600',!onlyFav);
  fc.classList.toggle('border-slate-200',!onlyFav);
}

// Paket
function paket(list){$('#pk').innerHTML=list.length?list.map((p,idx)=>{const n=p[3]*(100-p[2])/100,isFav=favs.includes(p[0]);return `<article class="fade zoom lift bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
 <div class="relative h-44 bg-gradient-to-br from-teal-mid to-teal overflow-hidden"><img src="${U(p[4])}" alt="${p[0]}" loading="lazy" class="w-full h-full object-cover" onerror="${FB}">
 <button type="button" data-fav="${p[0]}" aria-label="Simpan ${p[0]} ke favorit" class="btn-fav absolute top-3 left-3 w-8 h-8 rounded-full bg-white/90 backdrop-blur flex items-center justify-center text-sm shadow ${isFav?'text-[#EF4444]':'text-slate-400 hover:text-[#EF4444]'}">${isFav?'♥':'♡'}</button>
 <span class="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#EF4444] text-white text-xs font-bold">${p[2]}% OFF</span></div>
 <div class="p-4"><h3 class="font-bold">${p[0]}</h3><div class="mt-2 flex items-end justify-between"><span class="text-xs text-slate-500">🕒 ${p[1]}</span>
 <span class="text-right"><s class="block text-xs text-slate-400">${rp(p[3])}</s><b class="text-teal text-lg">${rp(n)}</b></span></div>
 <div class="mt-3 grid grid-cols-2 gap-2">
 <button type="button" data-idx="${idx}" class="btn-detail py-2 rounded-lg border border-teal text-teal text-sm font-semibold hover:bg-[#eef7f8]">Lihat Detail</button>
 <a target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent('Halo Krui.co, saya tertarik paket '+p[0]+' ('+p[1]+') '+rp(n))}" class="text-center py-2 rounded-lg bg-teal text-white text-sm font-semibold hover:bg-teal-mid">Pesan WA</a></div></div></article>`}).join(''):`<p class="col-span-full text-center text-slate-500 py-10">${onlyFav?'Belum ada paket favorit yang disimpan. Klik ikon ♡ pada paket pilihan Anda.':'Belum ada paket yang cocok. Coba pilih spot lain atau hubungi kami.'}</p>`;
 $$('.btn-detail').forEach(b=>b.onclick=()=>{const p=list[Number(b.dataset.idx)];if(p)openDetail(p)});
 $$('.btn-fav').forEach(b=>b.onclick=()=>{const name=b.dataset.fav;favs=favs.includes(name)?favs.filter(x=>x!==name):[...favs,name];saveFavs();updateFavChip();if(typeof applyFilters==='function')applyFilters(false)})}
paket(PKG);

// Testimoni
$('#tst').innerHTML=REV.map(r=>`<div class="lift w-72 bg-white rounded-xl border border-slate-100 shadow-sm p-4"><div class="flex items-center gap-3"><span class="w-10 h-10 rounded-full bg-teal-mid text-white font-bold flex items-center justify-center">${r[0][0]}</span><div><b class="text-sm">${r[0]}</b><div class="text-gold text-sm" aria-label="5 bintang">★★★★★</div></div></div><p class="mt-3 text-sm text-slate-600">${r[1]}</p></div>`).join('');
$$('.arr').forEach(b=>b.onclick=()=>{const r=$('#'+b.dataset.t);if(!r||!r.firstElementChild)return;r.scrollBy({left:b.dataset.d*(r.firstElementChild.offsetWidth+16)*(b.dataset.t==='tst'?1:2),behavior:'smooth'})});
setInterval(()=>{const r=$('#tst');if(!r||!r.firstElementChild)return;r.scrollLeft+r.clientWidth>=r.scrollWidth-4?r.scrollTo({left:0,behavior:'smooth'}):r.scrollBy({left:r.firstElementChild.offsetWidth+16,behavior:'smooth'})},6000);

// Search & filter
let tabIdx=0,searchQuery='',sortBy='default';
const tabs=$$('#tabs .tab'),spotSelect=$('#sw'),pinfo=$('#pinfo'),pkGrid=$('#pk');
DEST.forEach(d=>{if(![...spotSelect.options].some(o=>o.value===d[3]))spotSelect.add(new Option(d[3],d[3]))});

// Filter kategori, pencarian, & pengurutan interaktif di bagian Paket Tour
const filterBar=document.createElement('div');
filterBar.className='mb-5 flex flex-col lg:flex-row lg:items-center justify-between gap-3';
filterBar.innerHTML=`
  <div id="cat-chips" class="flex flex-wrap items-center gap-2">
    <button type="button" data-cat="0" class="px-4 py-1.5 rounded-full text-xs font-semibold border transition bg-teal text-white border-teal">Semua</button>
    <button type="button" data-cat="1" class="px-4 py-1.5 rounded-full text-xs font-semibold border transition bg-white text-slate-600 border-slate-200 hover:border-teal">Surfing</button>
    <button type="button" data-cat="2" class="px-4 py-1.5 rounded-full text-xs font-semibold border transition bg-white text-slate-600 border-slate-200 hover:border-teal">Tour &amp; Ekowisata</button>
    <button type="button" data-cat="3" class="px-4 py-1.5 rounded-full text-xs font-semibold border transition bg-white text-slate-600 border-slate-200 hover:border-teal">Promo ≥20%</button>
    <button type="button" id="fav-chip" class="px-4 py-1.5 rounded-full text-xs font-semibold border transition bg-white text-slate-600 border-slate-200 hover:border-[#EF4444]">♥ Favorit (${favs.length})</button>
    <button type="button" id="preset" class="hidden px-3 py-1.5 rounded-full text-xs font-semibold text-[#EF4444] border border-[#EF4444]/30 hover:bg-[#EF4444]/5">Reset Filter</button>
  </div>
  <div class="flex flex-col sm:flex-row gap-2">
    <input id="pq" type="search" placeholder="Cari paket atau destinasi..." aria-label="Cari paket atau destinasi" class="w-full sm:w-56 px-4 py-2 rounded-full border border-slate-200 text-sm bg-white focus:outline-none focus:border-teal">
    <select id="psort" aria-label="Urutkan paket" class="px-4 py-2 rounded-full border border-slate-200 text-sm bg-white text-slate-700 focus:outline-none focus:border-teal">
      <option value="default">Urutkan: Rekomendasi</option>
      <option value="price-asc">Harga: Terendah</option>
      <option value="price-desc">Harga: Tertinggi</option>
      <option value="disc-desc">Diskon: Terbesar</option>
    </select>
  </div>
`;
if(pkGrid&&pkGrid.parentElement){pkGrid.parentElement.insertBefore(filterBar,pinfo)}
const chips=$$('#cat-chips button[data-cat]'),pqInput=$('#pq'),psort=$('#psort'),preset=$('#preset');

function syncActiveCat(idx){
  tabIdx=idx;
  tabs.forEach((x,i)=>x.classList.toggle('on',i===idx));
  chips.forEach((c,i)=>{
    const active=i===idx;
    c.classList.toggle('bg-teal',active);
    c.classList.toggle('text-white',active);
    c.classList.toggle('border-teal',active);
    c.classList.toggle('bg-white',!active);
    c.classList.toggle('text-slate-600',!active);
    c.classList.toggle('border-slate-200',!active);
  });
}

function filt(spot,info,scroll){
  let l=[...PKG];
  if(spot)l=l.filter(p=>p[5]===spot);
  if(tabIdx===1)l=l.filter(p=>p[6]==='surf');
  if(tabIdx===2)l=l.filter(p=>p[6]==='tour');
  if(tabIdx===3)l=l.filter(p=>p[2]>=20);
  if(onlyFav)l=l.filter(p=>favs.includes(p[0]));
  const q=searchQuery.trim().toLowerCase();
  if(q)l=l.filter(p=>p[0].toLowerCase().includes(q)||p[5].toLowerCase().includes(q)||p[1].toLowerCase().includes(q));
  const net=p=>p[3]*(100-p[2])/100;
  if(sortBy==='price-asc')l.sort((a,b)=>net(a)-net(b));
  if(sortBy==='price-desc')l.sort((a,b)=>net(b)-net(a));
  if(sortBy==='disc-desc')l.sort((a,b)=>b[2]-a[2]);
  if(preset)preset.classList.toggle('hidden',!(spot||tabIdx||onlyFav||q||sortBy!=='default'));
  paket(l);
  const label=info?`${info} (${l.length} paket)`:(q?`Menampilkan ${l.length} paket untuk "${searchQuery.trim()}"`:'');
  pinfo.textContent=label;
  pinfo.classList.toggle('hidden',!label);
  if(scroll)$('#paket').scrollIntoView({behavior:'smooth'});
}

function applyFilters(scroll){
  const spot=spotSelect.value,category=tabs[tabIdx]?tabs[tabIdx].textContent.trim().replace(/^\S+\s*/,''):'Destinasi';
  const info=spot||tabIdx?`Menampilkan ${category.toLowerCase()}${spot?' di '+spot:''}`:'';
  filt(spot,info,scroll);
}

tabs.forEach((t,i)=>t.onclick=e=>{e.preventDefault();syncActiveCat(i);applyFilters(false)});
chips.forEach(c=>c.onclick=()=>{syncActiveCat(Number(c.dataset.cat));applyFilters(false)});
spotSelect.onchange=()=>applyFilters(false);
if(pqInput)pqInput.oninput=e=>{searchQuery=e.target.value;applyFilters(false)};
if(psort)psort.onchange=e=>{sortBy=e.target.value;applyFilters(false)};
const favChip=$('#fav-chip');
if(favChip)favChip.onclick=()=>{onlyFav=!onlyFav;updateFavChip();applyFilters(false)};
if(preset)preset.onclick=()=>{onlyFav=false;updateFavChip();spotSelect.value='';searchQuery='';sortBy='default';if(pqInput)pqInput.value='';if(psort)psort.value='default';syncActiveCat(0);filt('','',false)};

$('#sf').onsubmit=e=>{e.preventDefault();const s=spotSelect.value,ci=$('#ci').value,co=$('#co').value;if(ci&&co&&co<ci){alert('Tanggal check out harus setelah check in.');return}
 const category=tabs[tabIdx]?tabs[tabIdx].textContent.trim().replace(/^\S+\s*/,''):'Destinasi';filt(s,`Hasil ${category.toLowerCase()}: ${s||'semua spot'} • ${$('#gt').value}${ci?' • '+ci+(co?' s/d '+co:''):''}`,true)};
$$('.dc').forEach(c=>c.onclick=()=>{spotSelect.value=c.dataset.spot;searchQuery='';if(pqInput)pqInput.value='';syncActiveCat(0);filt(c.dataset.spot,'Paket untuk '+c.dataset.spot,true)});
$('#all').onclick=()=>{spotSelect.value='';searchQuery='';if(pqInput)pqInput.value='';syncActiveCat(0);filt('','',false)};

// Navbar, menu, video, newsletter
const nav=$('#nav');const sc=()=>{const s=scrollY>60;nav.style.background=s?'rgba(7,30,46,.95)':'transparent';nav.style.backdropFilter=s?'blur(8px)':'none'};sc();addEventListener('scroll',sc,{passive:true});
$('#mb').onclick=()=>{const h=$('#mm').classList.toggle('hidden');$('#mb').setAttribute('aria-expanded',!h)};
$$('#mm a').forEach(a=>a.onclick=()=>$('#mm').classList.add('hidden'));
const vm=$('#vm');
function vo(){$('#vb').innerHTML=VIDEO_URL?`<iframe class="w-full h-full" src="${VIDEO_URL}?autoplay=1" allow="autoplay; encrypted-media" allowfullscreen title="Video Krui"></iframe>`:'<div class="w-full h-full flex items-center justify-center text-white text-center p-6">Video wisata Krui akan segera hadir.<br>(Isi variabel VIDEO_URL pada script.)</div>';vm.classList.remove('hidden');vm.classList.add('flex')}
function vx(){vm.classList.add('hidden');vm.classList.remove('flex');$('#vb').innerHTML=''}
$('#pv').onclick=vo;$('#vc').onclick=vx;vm.onclick=e=>{if(e.target===vm)vx()};addEventListener('keydown',e=>{if(e.key==='Escape')vx()});
$('#nl').onsubmit=e=>{e.preventDefault();$('#nlm').textContent='Terima kasih! '+$('#em').value+' berhasil terdaftar.';e.target.reset()};
