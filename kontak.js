/* kontak.js: kartu kontak + kirim pesan lewat WhatsApp */
$('#cpL').innerHTML=CP.map(c=>`<a class="cp" href="https://wa.me/${CFG.wa}" target="_blank" rel="noopener"><b>${c[2]}</b><div><small>${c[0]}</small><h3>${c[1]}</h3></div><span>Chat WhatsApp →</span></a>`).join('');
$('#inf').innerHTML=`📍 ${CFG.alamat}<br>✉️ ${CFG.mail}<br>📸 ${CFG.ig}`;
$('#wa').onclick=function(){this.href=`https://wa.me/${CFG.wa}?text=`+encodeURIComponent(`Assalamu’alaikum, saya ${$('#nm').value||'sahabat IPM'}. ${$('#pesan').value}`)};
observe();
