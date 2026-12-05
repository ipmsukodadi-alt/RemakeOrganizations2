
/* galeri.js: kartu foto dari data G (data.js), filter kategori, lightbox */

let gk = 'Semua', fotoAktif = [], li = 0;

const fd = t => `${+t.slice(8)} ${mo[+t.slice(5,7)-1]} ${t.slice(0,4)}`;

const cats = ['Semua', ...new Set(G.map(g => g.kat))];

$('#gF').innerHTML = cats.map(c =>
  `<button class="f ${c == gk ? 'on' : ''}">${c}<b>${c == 'Semua' ? G.length : G.filter(g => g.kat == c).length}</b></button>`
).join('');

function gal() {
  fotoAktif = G.filter(g => gk == 'Semua' || g.kat == gk);

  $('#gc').textContent = fotoAktif.length + ' foto';

  $('#gaL').innerHTML = fotoAktif.map((g, i) => {
    const em = g.emoji || '📷';
    const p = PAL[i % PAL.length];

    return `
      <button class="pf rv" data-i="${i}"
        style="--i:${i%4};--a:${p[0]};--b:${p[1]}">
        <span class="tp"></span>
        ${g.foto
          ? `<img src="${g.foto}" alt="${g.judul}" loading="lazy"
              onerror="this.outerHTML='<em>${em}</em>'">`
          : `<em>${em}</em>`}
        <span class="kt">${g.kat}</span>
        <i class="ex">⤢</i>
        <span class="cap">
          <b>${g.judul}</b>
          ${g.tgl ? `<small>${fd(g.tgl)}</small>` : ''}
        </span>
      </button>`;
  }).join('') || '<p class="lead">Belum ada foto.</p>';

  observe();
}

$('#gF').onclick = e => {
  const b = e.target.closest('.f');
  if (!b) return;

  gk = b.firstChild.textContent;

  $$('.f', $('#gF')).forEach(x =>
    x.classList.toggle('on', x == b)
  );

  gal();
};

const LB = $('#lb'), F = $('#lbf');

function lb(d) {
  li = (li + d + fotoAktif.length) % fotoAktif.length;

  const g = fotoAktif[li];

  F.innerHTML =
    (g.foto
      ? `<img src="${g.foto}" alt="${g.judul}">`
      : `<div class="em">${g.emoji || '📷'}</div>`
    ) +
    `<figcaption>
      <i class="lk">${g.kat}</i>
      <b>${g.judul}</b>
      ${g.tgl ? `<small>${fd(g.tgl)}</small>` : ''}
    </figcaption>`;

  F.classList.remove('z');
  void F.offsetWidth;
  F.classList.add('z');
}

$('#gaL').onclick = e => {
  const b = e.target.closest('.pf');
  if (!b) return;

  li = +b.dataset.i;
  lb(0);
  LB.classList.add('show');
};

LB.onclick = e => {
  const b = e.target.closest('button');

  if (b) {
    b.classList.contains('pv')
      ? lb(-1)
      : b.classList.contains('nx')
        ? lb(1)
        : LB.classList.remove('show');
  } else if (!e.target.closest('figure')) {
    LB.classList.remove('show');
  }
};

let sx = 0;

LB.addEventListener('touchstart', e => {
  sx = e.touches[0].clientX;
}, { passive: true });

LB.addEventListener('touchend', e => {
  const dx = e.changedTouches[0].clientX - sx;

  if (Math.abs(dx) > 50) lb(dx < 0 ? 1 : -1);
});

addEventListener('keydown', e => {
  if (!LB.classList.contains('show')) return;

  if (e.key == 'Escape') LB.classList.remove('show');
  if (e.key == 'ArrowRight') lb(1);
  if (e.key == 'ArrowLeft') lb(-1);
});

gal();
