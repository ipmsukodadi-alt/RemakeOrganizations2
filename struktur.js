/* struktur.js: kartu foto pimpinan dan bidang dari data S1 dan S2 (data.js); ketuk kartu untuk detail */
const ALL=[...S1,...S2];
const card=(s,i)=>{const em=s.emoji||'👤';return `<button class="pc rv" data-i="${i}" style="--i:${i%4}"><span class="pk">${s.kode||s.jabatan}</span>${s.foto?`<img src="${s.foto}" alt="${s.nama||s.jabatan}" loading="lazy" onerror="this.outerHTML='<em>${em}</em>'">`:`<em>${em}</em>`}<span class="pn"><b>${s.nama||'Nama Lengkap'}</b><small>${s.jabatan}</small></span><i class="pp">+</i></button>`};
$('#o1').innerHTML=card(S1[0],0);
$('#o2').innerHTML=S1.slice(1).map((s,i)=>card(s,i+1)).join('');
$('#o3').innerHTML=S2.map((s,i)=>card(s,i+3)).join('');
const MD=$('#md');
function det(i){const s=ALL[i];$('#mp').innerHTML=s.foto?`<img src="${s.foto}" alt="${s.nama||s.jabatan}">`:(s.emoji||'👤');$('#mt').innerHTML=`<small>${s.jabatan}</small><h3>${s.nama||'Nama Lengkap'}</h3>${s.anggota&&s.anggota.length?`<ul>${s.anggota.map(a=>`<li>${a}</li>`).join('')}</ul>`:''}`;MD.classList.add('show')}
$('.org').onclick=e=>{const b=e.target.closest('.pc');if(b)det(+b.dataset.i)};
MD.onclick=e=>{if(e.target==MD||e.target.closest('.mx'))MD.classList.remove('show')};
addEventListener('keydown',e=>{if(e.key=='Escape')MD.classList.remove('show')});
observe();
