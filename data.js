/* PC IPM Sukodadi - data.js: data contoh, ganti dengan data asli */
/* ===== DATA CONTOH: ganti dengan data asli PC IPM Sukodadi ===== */
/* logo: path file logo bawaan, mis. 'logo.png'; kosong = emblem contoh */
const CFG={logo:'logo.png',wa:'085137122268',ig:'@pcipmsukodadi',mail:'email@contoh.id',alamat:'Sekretariat PC IPM Sukodadi, Kec. Sukodadi, Kab. Lamongan'};
const AG=[['2026-12-06','Rapat Kerja Cabang','Sekretariat PC IPM','Organisasi'],['2026-12-13','Kajian Pelajar Santai','Masjid setempat','Kajian'],['2026-12-20','Taruna Melati 1','Sekolah Muhammadiyah','Perkaderan'],['2027-01-10','Bakti Sosial dan Bersih Lingkungan','Desa sekitar','Aksi'],['2026-07-18','Milad IPM ke-65','Lapangan desa','Milad']];
/* galeri: [judul, emoji, warna1, warna2, rasio, url foto (opsional)] */
/* GALERI: satu baris per foto. foto = alamat file di folder foto (kosongkan untuk tile emoji). tgl = tahun-bulan-tanggal. Isi di bawah hanya contoh. */
const G=[
{
  judul:'Rapat Pelantikan',
  kat:'Organisasi',
  tgl:'2026-12-05',
  emoji:'📷',
  foto:'foto/rapatpelantikan.jpg'
},
{
  judul:'SKD Road To Musyda',
  kat:'Perkaderan',
  tgl:'2026-09-12',
  emoji:'📷',
  foto:'foto/musyda.jpg'
},
{
  judul:'Kajian Pelajar',
  kat:'Kajian',
  tgl:'2026-11-15',
  emoji:'📷',
  foto:'foto/kajian.jpg'
}
];
/* pustaka: [judul, kategori, deskripsi, url, emoji] */
const P=[['Buku Saku IPM','Panduan','Pengenalan dasar organisasi, nilai, dan struktur IPM.','','📘'],['Modul Taruna Melati 1','Modul','Materi perkaderan tingkat dasar untuk kader baru.','','📗'],['Materi Kajian Pelajar','Kajian','Bahan kajian keislaman yang ramah pelajar.','','🕌'],['Majalah Digital','Majalah','Karya jurnalistik pelajar Sukodadi.','','📰'],['Template Surat dan Proposal','Template','Contoh format administrasi organisasi.','','🗂️'],['Panduan Literasi Digital','Panduan','Tips bijak bermedia sosial untuk pelajar.','','💡']];
const CP=[['Ketua Umum','Nama Lengkap','👑'],['Sekretaris Umum','Nama Lengkap','📝'],['Humas dan Media','Nama Lengkap','📣']];
/* STRUKTUR: kode = judul besar di kartu, nama = nama lengkap, foto = potret (pimpinan) atau foto bersama (bidang), anggota = daftar nama (opsional, tampil saat kartu diketuk) */

const S1=[
  {
    jabatan:'Ketua Umum',
    kode:'KETUA',
    emoji:'👑',
    nama:'Nama Ketua Umum',
    foto:'foto/ketum.jpg'
  },
  {
    jabatan:'Sekretaris Umum',
    kode:'SEKRETARIS',
    emoji:'📝',
    nama:'Nama Sekretaris Umum',
    foto:'foto/sekretaris.jpg'
  },
  {
    jabatan:'Bendahara Umum',
    kode:'BENDAHARA',
    emoji:'💰',
    nama:'Nama Bendahara Umum',
    foto:'foto/bendahara.jpg'
  }
];


const S2=[
  {
    jabatan:'Bidang Perkaderan',
    kode:'PERKADERAN',
    emoji:'🔥',
    nama:'Nama Ketua Bidang',
    foto:'foto/perkaderan.jpg',
    anggota:['Anggota 1','Anggota 2','Anggota 3']
  },
  {
    jabatan:'Bidang Organisasi',
    kode:'ORGANISASI',
    emoji:'🏛️',
    nama:'Nama Ketua Bidang',
    foto:'foto/organisasi.jpg',
    anggota:['Anggota 1','Anggota 2','Anggota 3']
  },
  {
    jabatan:'Bidang Kajian Dakwah Islam',
    kode:'KDI',
    emoji:'🌙',
    nama:'Nama Ketua Bidang',
    foto:'foto/kdi.jpg',
    anggota:['Anggota 1','Anggota 2']
  },
  {
    jabatan:'Bidang Pengembangan Ilmu Pengetahuan',
    kode:'PIP',
    emoji:'📚',
    nama:'Nama Ketua Bidang',
    foto:'foto/pip.jpg',
    anggota:['Anggota 1','Anggota 2']
  },
  {
    jabatan:'Bidang Apresiasi Seni Budaya dan Olahraga',
    kode:'ASBO',
    emoji:'🎨',
    nama:'Nama Ketua Bidang',
    foto:'foto/asbo.jpg',
    anggota:['Anggota 1','Anggota 2']
  },
  {
    jabatan:'Bidang Advokasi dan Lingkungan',
    kode:'ADVOKASI',
    emoji:'🌱',
    nama:'Nama Ketua Bidang',
    foto:'foto/advokasi.jpg',
    anggota:['Anggota 1','Anggota 2']
  }
];

const K=['🎓 Taruna Melati','🌙 Kajian Pelajar','🤝 Bakti Sosial','💻 Literasi Digital','🎨 Lomba dan Kreasi','🎤 Debat dan Pidato','📰 Jurnalistik','⚽ Olahraga','🌱 Peduli Lingkungan'];
