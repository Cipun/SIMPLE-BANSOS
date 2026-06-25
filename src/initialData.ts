import { BansosApplication, BansosType, FAQItem } from './types';

export const INITIAL_APPLICATIONS: BansosApplication[] = [
  {
    id: 'BNS-001',
    nik: '3275010000000003',
    nama: 'Mbah Sukarni (Lansia)',
    noKK: '3275011212880001',
    jenisBantuan: 'Bansos Sembako',
    penghasilan: 0,
    tanggungan: 1,
    statusPekerjaan: 'Tidak Bekerja',
    provinsi: 'Jawa Barat',
    kabupaten: 'Kota Bekasi',
    kecamatan: 'Bekasi Timur',
    kelurahan: 'Duren Jaya',
    alamat: 'Jl. Melati No. 12, RT 02/RW 03',
    score: 95,
    statusVerifikasi: 'Menunggu Verifikasi',
    tanggalDaftar: '2026-06-20',
    statusKriteriaAwal: 'Lolos Kriteria Awal',
    catatanPetugas: 'Membutuhkan bantuan segera untuk kebutuhan pangan harian.'
  },
  {
    id: 'BNS-002',
    nik: '3275040000000012',
    nama: 'Budi Setiawan',
    noKK: '3275040909980045',
    jenisBantuan: 'BLT Pendidikan',
    penghasilan: 1800000,
    tanggungan: 3,
    statusPekerjaan: 'Buruh',
    provinsi: 'Jawa Barat',
    kabupaten: 'Kota Bekasi',
    kecamatan: 'Bekasi Barat',
    kelurahan: 'Bintara',
    alamat: 'Kp. Baru RT 05/RW 11',
    score: 82,
    statusVerifikasi: 'Menunggu Verifikasi',
    tanggalDaftar: '2026-06-22',
    statusKriteriaAwal: 'Lolos Kriteria Awal',
    catatanPetugas: 'Tiga anak usia sekolah, satu di SMK dan dua di SMP.'
  },
  {
    id: 'BNS-003',
    nik: '3275090000000045',
    nama: 'Hendrawan Joko',
    noKK: '3275091503920032',
    jenisBantuan: 'BPJS Kesehatan (PBI)',
    penghasilan: 4500000,
    tanggungan: 2,
    statusPekerjaan: 'Karyawan Swasta',
    provinsi: 'DKI Jakarta',
    kabupaten: 'Jakarta Timur',
    kecamatan: 'Duren Sawit',
    kelurahan: 'Klender',
    alamat: 'Gg. Swadaya IV No. 22',
    score: 45,
    statusVerifikasi: 'Menunggu Verifikasi',
    tanggalDaftar: '2026-06-23',
    statusKriteriaAwal: 'Antrean Khusus',
    catatanPetugas: 'Penghasilan di atas rata-rata nasional namun memiliki tanggungan biaya pengobatan kronis.'
  },
  {
    id: 'BNS-004',
    nik: '3275110000000098',
    nama: 'Ibu Ratna Kumala',
    noKK: '3275111810840007',
    jenisBantuan: 'PKH (Program Keluarga Harapan)',
    penghasilan: 800000,
    tanggungan: 4,
    statusPekerjaan: 'Tidak Bekerja',
    provinsi: 'Jawa Tengah',
    kabupaten: 'Semarang',
    kecamatan: 'Banyumanik',
    kelurahan: 'Pudakpayung',
    alamat: 'Jl. Cemara Permai No. 8',
    score: 90,
    statusVerifikasi: 'Disetujui (Penerima Tetap)',
    tanggalDaftar: '2026-06-18',
    statusKriteriaAwal: 'Lolos Kriteria Awal',
    catatanPetugas: 'Keluarga pra-sejahtera dengan balita dan anak sekolah. Berkas divalidasi lunas dan valid.'
  },
  {
    id: 'BNS-005',
    nik: '1201010000000101',
    nama: 'Yusuf Siregar',
    noKK: '1201011111900002',
    jenisBantuan: 'Bansos Sembako',
    penghasilan: 1200000,
    tanggungan: 2,
    statusPekerjaan: 'Buruh',
    provinsi: 'Sumatera Utara',
    kabupaten: 'Medan',
    kecamatan: 'Medan Baru',
    kelurahan: 'Darussalam',
    alamat: 'Jl. Iskandar Muda Gg. Tape',
    score: 75,
    statusVerifikasi: 'Ditolak (Tidak Layak)',
    tanggalDaftar: '2026-06-15',
    statusKriteriaAwal: 'Lolos Kriteria Awal',
    catatanPetugas: 'Ditemukan kepemilikan aset motor 2 unit dan usaha toko kelontong aktif saat survei.'
  }
];

export const BANSOS_PROGRAMS: BansosType[] = [
  {
    id: 'sembako',
    name: 'Bansos Sembako',
    shortDesc: 'Bantuan Pangan Non-Tunai (BPNT)',
    longDesc: 'Program bantuan sosial pangan dalam bentuk non-tunai yang disalurkan setiap bulan untuk memenuhi kebutuhan pokok pangan bergizi.',
    target: 'Keluarga pra-sejahtera / desil 1-2 DTKS',
    quota: 1500,
    allocated: 1245,
    amount: 'Rp 200.000 / Bulan',
    icon: 'box-open'
  },
  {
    id: 'pendidikan',
    name: 'BLT Pendidikan',
    shortDesc: 'Program Indonesia Pintar (PIP)',
    longDesc: 'Bantuan tunai pendidikan bagi anak usia sekolah dari keluarga miskin atau rentan miskin untuk mencegah putus sekolah.',
    target: 'Pelajar SD/SMP/SMA berumur 6-21 tahun',
    quota: 2000,
    allocated: 1812,
    amount: 's.d Rp 1.000.000 / Tahun',
    icon: 'graduation-cap'
  },
  {
    id: 'bpjs',
    name: 'BPJS Kesehatan (PBI)',
    shortDesc: 'Penerima Bantuan Iuran Jaminan Kesehatan',
    longDesc: 'Program jaminan kesehatan nasional di mana iuran kepesertaan dibayarkan sepenuhnya oleh pemerintah agar warga dapat berobat gratis.',
    target: 'Masyarakat miskin dan tidak mampu bekerja',
    quota: 5000,
    allocated: 4890,
    amount: 'Gratis Iuran Kesehatan Kelas III',
    icon: 'notes-medical'
  },
  {
    id: 'pkh',
    name: 'PKH (Program Keluarga Harapan)',
    shortDesc: 'Bantuan Sosial Bersyarat Keluarga',
    longDesc: 'Bantuan sosial bersyarat kepada Keluarga Miskin (KM) yang ditetapkan sebagai keluarga penerima manfaat PKH bidang kesehatan & pendidikan.',
    target: 'Ibu hamil, balita, lansia, disabilitas, anak sekolah',
    quota: 1000,
    allocated: 920,
    amount: 's.d Rp 3.000.000 / Tahun',
    icon: 'hand-holding-heart'
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'Apa itu SIMPLE-BANSOS?',
    answer: 'SIMPLE-BANSOS adalah platform digital monitoring dan simulasi pendaftaran bantuan sosial terintegrasi yang bertujuan memberikan transparansi, efisiensi, dan mempermudah warga dalam memeriksa status kelayakan penerimaan bantuan.',
    category: 'Pendaftaran'
  },
  {
    question: 'Bagaimana sistem menentukan status "Lolos Kriteria Awal"?',
    answer: 'Sistem menggunakan algoritma penilaian (Scoring Engine) berdasarkan dua parameter utama: tingkat penghasilan bulanan di bawah Rp 2.000.000, dan memiliki minimal 1 orang tanggungan keluarga. Skor akhir di atas 60 dianggap lolos kriteria awal.',
    category: 'Kriteria'
  },
  {
    question: 'Berapa lama proses verifikasi oleh petugas dinas sosial?',
    answer: 'Proses verifikasi berkas dan survei lapangan biasanya berlangsung antara 7 sampai 14 hari kerja setelah Anda mengirimkan formulir pendaftaran secara online.',
    category: 'Penyaluran'
  },
  {
    question: 'Mengapa pendaftaran saya dialihkan ke "Antrean Khusus"?',
    answer: 'Status ini terjadi jika penghasilan Anda melampaui batas kriteria utama (Rp 2.000.000) namun Anda memiliki tanggungan yang banyak atau faktor risiko lain. Komite verifikasi akan melakukan penilaian manual lebih lanjut.',
    category: 'Kriteria'
  },
  {
    question: 'Bagaimana cara menghubungi petugas jika ada kendala data NIK?',
    answer: 'Anda bisa menggunakan menu Pengaduan / Help Center di bagian bawah, atau mengunjungi Kantor Dinas Sosial terdekat dengan membawa KTP dan Kartu Keluarga asli untuk perbaikan data sinkronisasi DTKS.',
    category: 'Kendala'
  },
  {
    question: 'Apakah pendaftaran bantuan sosial ini dipungut biaya?',
    answer: 'Tidak. Seluruh proses pendaftaran, verifikasi, hingga pencairan bantuan sosial oleh pemerintah Republik Indonesia sepenuhnya GRATIS dan bebas dari pungutan liar apa pun.',
    category: 'Pendaftaran'
  }
];
