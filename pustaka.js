/* pustaka.js: pencarian + kategori */
let pk='Semua',pq='';
const cats=['Semua',...new Set(P.map(p=>p[1]))];
$('#pF').innerHTML=cats.map(c=>`<button class="f ${c==pk?'on':''}">${c}<b>${c=='Semua'?P.length:P.filter(p=>p[1]==c).length}</b></button>`).join('');
function pus(){$('#pL').innerHTML=P.filter(p=>(pk=='Semua'||p[1]==pk)&&(p[0]+p[2]).toLowerCase().includes(pq)).map((p,i)=>`<article class="card bk rv" style="--i:${i%4}"><div class="cv">${p[4]}</div><div><h3>${p[0]}</h3><p>${p[2]}</p><span class="chip">${p[1]}</span></div><a class="btn o" href="${p[3]||'pustaka.html'}" ${p[3]?'target="_blank" rel="noopener"':''}>Buka ↗</a></article>`).join('')||'<p class="lead">Tidak ditemukan.</p>';observe()}
$('#pF').onclick=e=>{const b=e.target.closest('.f');if(!b)return;pk=b.firstChild.textContent;$$('.f',$('#pF')).forEach(x=>x.classList.toggle('on',x==b));pus()};
$('#pQ').oninput=e=>{pq=e.target.value.toLowerCase();pus()};
pus();
