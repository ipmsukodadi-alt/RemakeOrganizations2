/* PC IPM Sukodadi - data.js: data contoh, ganti dengan data asli */
/* ===== DATA CONTOH: ganti dengan data asli PC IPM Sukodadi ===== */
/* logo: path file logo bawaan, mis. 'logo.png'; kosong = emblem contoh */
const CFG={logo:'logo.png',wa:'62xxxxxxxxxxx',ig:'@nama_instagram',mail:'email@contoh.id',alamat:'Sekretariat PC IPM Sukodadi, Kec. Sukodadi, Kab. Lamongan'};
const AG=[['2026-12-06','Rapat Kerja Cabang','Sekretariat PC IPM','Organisasi'],['2026-12-13','Kajian Pelajar Santai','Masjid setempat','Kajian'],['2026-12-20','Taruna Melati 1','Sekolah Muhammadiyah','Perkaderan'],['2027-01-10','Bakti Sosial dan Bersih Lingkungan','Desa sekitar','Aksi'],['2026-07-18','Milad IPM ke-65','Lapangan desa','Milad']];
/* galeri: [judul, emoji, warna1, warna2, rasio, url foto (opsional)] */
/* GALERI: satu baris per foto. foto = alamat file di folder foto (kosongkan untuk tile emoji). tgl = tahun-bulan-tanggal. Isi di bawah hanya contoh. */
const G=[
{judul:'Taruna Melati',kat:'Perkaderan',tgl:'2026-12-20',emoji:'🔥',foto:''},
{judul:'Kajian Santai',kat:'Kajian',tgl:'2026-12-13',emoji:'🌙',foto:''},
{judul:'Bakti Sosial',kat:'Aksi',tgl:'2026-10-24',emoji:'🤝',foto:''},
{judul:'Literasi Digital',kat:'Kajian',tgl:'2026-09-12',emoji:'💻',foto:''},
{judul:'Lomba dan Kreasi',kat:'Kreasi',tgl:'2026-08-30',emoji:'🎨',foto:''},
{judul:'Olahraga',kat:'Kreasi',tgl:'2026-08-16',emoji:'⚽',foto:''},
{judul:'Milad IPM',kat:'Milad',tgl:'2026-07-18',emoji:'🎉',foto:''},
{judul:'Rapat Kerja',kat:'Organisasi',tgl:'2026-12-06',emoji:'📋',foto:''}
];
/* pustaka: [judul, kategori, deskripsi, url, emoji] */
const P=[['Buku Saku IPM','Panduan','Pengenalan dasar organisasi, nilai, dan struktur IPM.','','📘'],['Modul Taruna Melati 1','Modul','Materi perkaderan tingkat dasar untuk kader baru.','','📗'],['Materi Kajian Pelajar','Kajian','Bahan kajian keislaman yang ramah pelajar.','','🕌'],['Majalah Digital','Majalah','Karya jurnalistik pelajar Sukodadi.','','📰'],['Template Surat dan Proposal','Template','Contoh format administrasi organisasi.','','🗂️'],['Panduan Literasi Digital','Panduan','Tips bijak bermedia sosial untuk pelajar.','','💡']];
const CP=[['Ketua Umum','Nama Lengkap','👑'],['Sekretaris Umum','Nama Lengkap','📝'],['Humas dan Media','Nama Lengkap','📣']];
/* STRUKTUR: kode = judul besar di kartu, nama = nama lengkap, foto = potret (pimpinan) atau foto bersama (bidang), anggota = daftar nama (opsional, tampil saat kartu diketuk) */
const S1=[
{jabatan:'Ketua Umum',kode:'KETUA',emoji:'👑',nama:'Nama Lengkap',foto:''},
{jabatan:'Sekretaris Umum',kode:'SEKRETARIS',emoji:'📝',nama:'Nama Lengkap',foto:''},
{jabatan:'Bendahara Umum',kode:'BENDAHARA',emoji:'💰',nama:'Nama Lengkap',foto:''}];
const S2=[
{jabatan:'Bidang Perkaderan',kode:'PERKADERAN',emoji:'🔥',nama:'Nama Lengkap',foto:'',anggota:[]},
{jabatan:'Bidang Organisasi',kode:'ORGANISASI',emoji:'🏛️',nama:'Nama Lengkap',foto:'',anggota:[]},
{jabatan:'Bidang Kajian Dakwah Islam',kode:'KDI',emoji:'🌙',nama:'Nama Lengkap',foto:'',anggota:[]},
{jabatan:'Bidang Pengembangan Ilmu Pengetahuan',kode:'PIP',emoji:'📚',nama:'Nama Lengkap',foto:'',anggota:[]},
{jabatan:'Bidang Apresiasi Seni Budaya dan Olahraga',kode:'ASBO',emoji:'🎨',nama:'Nama Lengkap',foto:'',anggota:[]},
{jabatan:'Bidang Advokasi dan Lingkungan',kode:'ADVOKASI',emoji:'🌱',nama:'Nama Lengkap',foto:'',anggota:[]}];
const K=['🎓 Taruna Melati','🌙 Kajian Pelajar','🤝 Bakti Sosial','💻 Literasi Digital','🎨 Lomba dan Kreasi','🎤 Debat dan Pidato','📰 Jurnalistik','⚽ Olahraga','🌱 Peduli Lingkungan'];
