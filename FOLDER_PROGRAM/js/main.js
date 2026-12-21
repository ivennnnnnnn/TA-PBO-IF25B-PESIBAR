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

// Paket
function paket(list){$('#pk').innerHTML=list.length?list.map(p=>{const n=p[3]*(100-p[2])/100;return `<article class="fade zoom lift bg-white rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
 <div class="relative h-44 bg-gradient-to-br from-teal-mid to-teal overflow-hidden"><img src="${U(p[4])}" alt="${p[0]}" loading="lazy" class="w-full h-full object-cover" onerror="${FB}">
 <span class="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-[#EF4444] text-white text-xs font-bold">${p[2]}% OFF</span></div>
 <div class="p-4"><h3 class="font-bold">${p[0]}</h3><div class="mt-2 flex items-end justify-between"><span class="text-xs text-slate-500">🕒 ${p[1]}</span>
 <span class="text-right"><s class="block text-xs text-slate-400">${rp(p[3])}</s><b class="text-teal text-lg">${rp(n)}</b></span></div>
 <a target="_blank" rel="noopener" href="https://wa.me/${WA}?text=${encodeURIComponent('Halo Krui.co, saya tertarik paket '+p[0]+' ('+p[1]+') '+rp(n))}" class="mt-3 block text-center py-2 rounded-lg bg-teal text-white text-sm font-semibold hover:bg-teal-mid">Pesan / Detail</a></div></article>`}).join(''):'<p class="col-span-full text-center text-slate-500 py-10">Belum ada paket yang cocok. Coba pilih spot lain atau hubungi kami.</p>'}
paket(PKG);

// Testimoni
$('#tst').innerHTML=REV.map(r=>`<div class="lift w-72 bg-white rounded-xl border border-slate-100 shadow-sm p-4"><div class="flex items-center gap-3"><span class="w-10 h-10 rounded-full bg-teal-mid text-white font-bold flex items-center justify-center">${r[0][0]}</span><div><b class="text-sm">${r[0]}</b><div class="text-gold text-sm" aria-label="5 bintang">★★★★★</div></div></div><p class="mt-3 text-sm text-slate-600">${r[1]}</p></div>`).join('');
$$('.arr').forEach(b=>b.onclick=()=>{const r=$('#'+b.dataset.t);r.scrollBy({left:b.dataset.d*(r.firstElementChild.offsetWidth+16)*(b.dataset.t==='tst'?1:2),behavior:'smooth'})});
setInterval(()=>{const r=$('#tst');r.scrollLeft+r.clientWidth>=r.scrollWidth-4?r.scrollTo({left:0,behavior:'smooth'}):r.scrollBy({left:r.firstElementChild.offsetWidth+16,behavior:'smooth'})},6000);

// Search & filter
let tabIdx=0;
const tabs=$$('#tabs .tab'),spotSelect=$('#sw');
DEST.forEach(d=>{if(![...spotSelect.options].some(o=>o.value===d[3]))spotSelect.add(new Option(d[3],d[3]))});
function filt(spot,info,scroll){let l=PKG;if(spot)l=l.filter(p=>p[5]===spot);if(tabIdx===1)l=l.filter(p=>p[6]==='surf');if(tabIdx===2)l=l.filter(p=>p[6]==='tour');if(tabIdx===3)l=l.filter(p=>p[2]>=20);paket(l);const i=$('#pinfo');i.textContent=info;i.classList.toggle('hidden',!info);if(scroll)$('#paket').scrollIntoView({behavior:'smooth'})}
function applyFilters(scroll){const spot=spotSelect.value,category=tabs[tabIdx].textContent.trim().replace(/^\S+\s*/,''),info=spot||tabIdx?`Menampilkan ${category.toLowerCase()}${spot?' di '+spot:''}`:'';filt(spot,info,scroll)}
tabs.forEach((t,i)=>t.onclick=e=>{e.preventDefault();tabs.forEach(x=>x.classList.remove('on'));t.classList.add('on');tabIdx=i;applyFilters(false)});
spotSelect.onchange=()=>applyFilters(false);
$('#sf').onsubmit=e=>{e.preventDefault();const s=spotSelect.value,ci=$('#ci').value,co=$('#co').value;if(ci&&co&&co<ci){alert('Tanggal check out harus setelah check in.');return}
 const category=tabs[tabIdx].textContent.trim().replace(/^\S+\s*/,'');filt(s,`Hasil ${category.toLowerCase()}: ${s||'semua spot'} • ${$('#gt').value}${ci?' • '+ci+(co?' s/d '+co:''):''}`,true)};
$$('.dc').forEach(c=>c.onclick=()=>{spotSelect.value=c.dataset.spot;tabs.forEach(x=>x.classList.remove('on'));tabs[0].classList.add('on');tabIdx=0;filt(c.dataset.spot,'Paket untuk '+c.dataset.spot,true)});
$('#all').onclick=()=>{spotSelect.value='';tabs.forEach(x=>x.classList.remove('on'));tabs[0].classList.add('on');tabIdx=0;filt('','',false)};

// Navbar, menu, video, newsletter
const nav=$('#nav');const sc=()=>{const s=scrollY>60;nav.style.background=s?'rgba(7,30,46,.95)':'transparent';nav.style.backdropFilter=s?'blur(8px)':'none'};sc();addEventListener('scroll',sc,{passive:true});
$('#mb').onclick=()=>{const h=$('#mm').classList.toggle('hidden');$('#mb').setAttribute('aria-expanded',!h)};
$$('#mm a').forEach(a=>a.onclick=()=>$('#mm').classList.add('hidden'));
const vm=$('#vm');
function vo(){$('#vb').innerHTML=VIDEO_URL?`<iframe class="w-full h-full" src="${VIDEO_URL}?autoplay=1" allow="autoplay; encrypted-media" allowfullscreen title="Video Krui"></iframe>`:'<div class="w-full h-full flex items-center justify-center text-white text-center p-6">Video wisata Krui akan segera hadir.<br>(Isi variabel VIDEO_URL pada script.)</div>';vm.classList.remove('hidden');vm.classList.add('flex')}
function vx(){vm.classList.add('hidden');vm.classList.remove('flex');$('#vb').innerHTML=''}
$('#pv').onclick=vo;$('#vc').onclick=vx;vm.onclick=e=>{if(e.target===vm)vx()};addEventListener('keydown',e=>{if(e.key==='Escape')vx()});
$('#nl').onsubmit=e=>{e.preventDefault();$('#nlm').textContent='Terima kasih! '+$('#em').value+' berhasil terdaftar.';e.target.reset()};
