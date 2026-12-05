/* agenda.js: kalender bulanan + daftar agenda (ketuk tanggal untuk menyaring) */
let af='all',sel='',cy=D.getFullYear(),cm=D.getMonth();
const MN=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const z2=n=>String(n).padStart(2,'0');
function cal(){const first=new Date(cy,cm,1).getDay(),n=new Date(cy,cm+1,0).getDate(),has=new Set(AG.map(a=>a[0]));
let h=['Min','Sen','Sel','Rab','Kam','Jum','Sab'].map(d=>`<i>${d}</i>`).join('')+'<span></span>'.repeat(first);
for(let d=1;d<=n;d++){const k=`${cy}-${z2(cm+1)}-${z2(d)}`;h+=`<button data-d="${k}" class="${has.has(k)?'has ':''}${k==T?'today ':''}${k==sel?'sel':''}">${d}</button>`}
$('#cg').innerHTML=h;$('#cmn').textContent=MN[cm]+' '+cy}
function ag(){const L=AG.filter(a=>sel?a[0]==sel:af=='all'||(af=='up'?a[0]>=T:a[0]<T)).sort(af=='done'?(x,y)=>-by(x,y):by);$('#agL').innerHTML=L.map(evt).join('')||'<p class="lead">Belum ada agenda.</p>';observe()}
$('#aF').onclick=e=>{const b=e.target.closest('.f');if(!b)return;af=b.dataset.f;sel='';$$('.f',$('#aF')).forEach(x=>x.classList.toggle('on',x==b));cal();ag()};
$('#cg').onclick=e=>{const b=e.target.closest('button');if(!b)return;sel=sel==b.dataset.d?'':b.dataset.d;cal();ag()};
$('#cp').onclick=()=>{cm--;if(cm<0){cm=11;cy--}cal()};
$('#cn').onclick=()=>{cm++;if(cm>11){cm=0;cy++}cal()};
cal();ag();
