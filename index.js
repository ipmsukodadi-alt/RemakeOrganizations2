/* index.js: Beranda */
$$('.mr').forEach((r,i)=>{const k=i?[...K].reverse():K;r.innerHTML=[...k,...k].map(x=>`<span>${x}</span>`).join('')});
$('#hA').innerHTML=AG.filter(a=>a[0]>=T).sort(by).slice(0,3).map(evt).join('')||'<p class="lead">Agenda berikutnya segera diumumkan.</p>';
/* tumpukan kartu kegiatan yang berputar */
$('#deck').innerHTML=K.slice(0,3).map(k=>{const [e,...t]=k.split(' ');return `<div class="dc"><i>${e}</i><div><b>${t.join(' ')}</b><small>PC IPM Sukodadi</small></div></div>`}).join('');
const cs=$$('.dc');let ord=[0,1,2];
const lay=()=>ord.forEach((c,p)=>cs[c].dataset.p=p);
lay();setInterval(()=>{ord.push(ord.shift());lay()},3200);
/* tab tiga semangat */
const SEM=[['📚','Berilmu','Rajin belajar, kritis, dan melek literasi digital.'],['🌙','Berakhlak Mulia','Kokoh iman, santun, dan menjadi teladan di lingkungan.'],['🛠️','Terampil','Kreatif berkarya dan siap bergerak untuk masyarakat.']];
let ti=0,ta;
$('#tl').innerHTML=SEM.map((s,i)=>`<button class="f" data-i="${i}">${s[0]} ${s[1]}</button>`).join('');
function tab(i){ti=i;const s=SEM[i],p=$('#tp');p.innerHTML=`<i class="ic">${s[0]}</i><h3>${s[1]}</h3><p>${s[2]}</p>`;p.classList.remove('sw');void p.offsetWidth;p.classList.add('sw');$$('.f',$('#tl')).forEach((b,j)=>b.classList.toggle('on',j==i))}
$('#tl').onclick=e=>{const b=e.target.closest('.f');if(b){clearInterval(ta);tab(+b.dataset.i)}};
tab(0);ta=setInterval(()=>tab((ti+1)%3),4500);
observe();
