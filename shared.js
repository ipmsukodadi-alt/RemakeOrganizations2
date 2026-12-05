/* PC IPM Sukodadi - shared.js: helper, navigasi, footer, logo, animasi muncul */
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const D=new Date(),T=new Date(D-D.getTimezoneOffset()*6e4).toISOString().slice(0,10);
const mo=['JAN','FEB','MAR','APR','MEI','JUN','JUL','AGU','SEP','OKT','NOV','DES'];
const by=(x,y)=>x[0]<y[0]?-1:1;
const PAL=[['#e53935','#b71c1c'],['#f5c400','#e08a00'],['#ff7a59','#e53935'],['#f5c400','#e53935'],['#b71c1c','#4a0e0e'],['#ffb300','#ff7a59']];
const evt=(a,i)=>`<article class="card ev rv" style="--i:${i}"><div class="dt"><b>${+a[0].slice(8)}</b><small>${mo[+a[0].slice(5,7)-1]} ${a[0].slice(0,4)}</small></div><div><h3>${a[1]}</h3><p>📍 ${a[2]}</p></div><span class="chip">${a[3]}</span></article>`;
/* navigasi dan footer: satu tempat untuk semua halaman */
$('#nav').innerHTML=`<div class="logo"><div class="lgw"><a class="lg" href="index.html" aria-label="Beranda"><img id="logoImg" alt="Logo PC IPM Sukodadi"><svg id="logoSvg" viewBox="0 0 48 48" width="40" height="40" aria-hidden="true"><path d="M24 5c6 8 6 19 0 31-6-12-6-23 0-31z" fill="#f5c400"/><path d="M3 18c13 0 19 8 21 20C11 38 5 30 3 18z" fill="#b71c1c"/><path d="M45 18c-13 0-19 8-21 20 13 0 19-8 21-20z" fill="#e53935"/><path d="M6 43h36" stroke="#4a0e0e" stroke-width="3" stroke-linecap="round"/></svg></a><label class="lgedit" title="Ganti foto logo" aria-label="Ganti foto logo">📷<input id="logoIn" type="file" accept="image/*" hidden></label><button id="logoDel" class="lgedit del" title="Hapus foto logo" aria-label="Hapus foto logo">✕</button></div><a class="brand" href="index.html"><span>PC IPM<small>SUKODADI</small></span></a></div>
<nav id="menu"><div class="dd"><button>Halaman<b> ▾</b></button><div class="sub"><a href="index.html">Beranda</a><a href="agenda.html">Agenda</a><a href="galeri.html">Galeri</a><a href="pustaka.html">Pustaka Digital</a></div></div><div class="dd"><button>Profil<b> ▾</b></button><div class="sub"><a href="profil.html">Profil Organisasi</a><a href="struktur.html">Struktur Pemimpin Cabang</a></div></div><a href="kontak.html">Contact Person</a></nav>
<button id="tg" aria-label="Menu">☰</button>`;
$('#ft').innerHTML=`<div class="wrap fg"><div><b>PC IPM Sukodadi</b><p>Pimpinan Cabang Ikatan Pelajar Muhammadiyah Sukodadi · Lamongan</p></div><div><h4>Halaman</h4><a href="index.html">Beranda</a><a href="agenda.html">Agenda</a><a href="galeri.html">Galeri</a><a href="pustaka.html">Pustaka Digital</a></div><div><h4>Profil</h4><a href="profil.html">Profil Organisasi</a><a href="struktur.html">Struktur Pemimpin Cabang</a></div><div><h4>Contact Person</h4><p>📍 ${CFG.alamat}<br>✉️ ${CFG.mail}<br>📸 ${CFG.ig}</p></div></div><div class="wrap fe"><p>© ${D.getFullYear()} PC IPM Sukodadi</p></div>`;
const cur=(location.pathname.split('/').pop()||'index').replace('.html','')||'index';
$$('#menu a').forEach(a=>a.classList.toggle('act',a.getAttribute('href').replace('.html','')==cur));
$$('.dd').forEach(d=>d.classList.toggle('act',!!$('.act',d)));
/* menu */
const mn=$('#menu'),tg=$('#tg');
tg.onclick=e=>{e.stopPropagation();mn.classList.toggle('open')};
$$('.dd>button').forEach(b=>b.onclick=e=>{e.stopPropagation();const d=b.parentNode,o=d.classList.contains('open');$$('.dd').forEach(x=>x.classList.remove('open'));d.classList.toggle('open',!o)});
document.addEventListener('click',()=>{$$('.dd').forEach(x=>x.classList.remove('open'));mn.classList.remove('open')});
/* logo: ganti foto lewat tombol kamera di navigasi (tersimpan di browser perangkat ini) */
const LK='ipm-sukodadi-logo',LDEF=CFG.logo||'';
function setLogo(src,own){const i=$('#logoImg');i.style.display=src?'block':'none';$('#logoSvg').style.display=src?'none':'block';$('#logoDel').style.display=own?'grid':'none';if(src)i.src=src}
$('#logoImg').onerror=()=>{$('#logoImg').style.display='none';$('#logoSvg').style.display='block'};
function loadLogo(){let u=null;try{u=localStorage.getItem(LK)}catch(x){}setLogo(u||LDEF,!!u)}
$('#logoIn').onchange=e=>{const f=e.target.files[0];if(!f)return;const r=new FileReader();r.onload=()=>{e.target.value='';const im=new Image();im.onload=()=>{const W=im.naturalWidth||256,H=im.naturalHeight||256,k=Math.min(1,256/Math.max(W,H)),c=document.createElement('canvas');c.width=Math.round(W*k);c.height=Math.round(H*k);c.getContext('2d').drawImage(im,0,0,c.width,c.height);const d=c.toDataURL('image/png');setLogo(d,true);try{localStorage.setItem(LK,d)}catch(x){}};im.src=r.result};r.readAsDataURL(f)};
$('#logoDel').onclick=()=>{try{localStorage.removeItem(LK)}catch(x){}loadLogo()};
loadLogo();
/* animasi muncul saat scroll + hitung angka */
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){const t=e.target;t.classList.add('in');if(t.dataset.n)cnt(t);io.unobserve(t)}}),{threshold:.15});
const observe=()=>$$('.rv:not(.in),.qt:not(.in)').forEach(e=>io.observe(e));
function cnt(el){const b=$('b',el),n=+el.dataset.n;let s=null;(function f(t){s=s||t;const p=Math.min((t-s)/1200,1);b.textContent=Math.round(n*(1-Math.pow(1-p,3)));if(p<1)requestAnimationFrame(f)})(performance.now())}
observe();
