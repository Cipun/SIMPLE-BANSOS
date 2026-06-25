export interface BansosApplication {
  id: string;
  nik: string;
  nama: string;
  noKK: string;
  jenisBantuan: string;
  penghasilan: number;
  tanggungan: number;
  statusPekerjaan: string;
  provinsi: string;
  kabupaten: string;
  kecamatan: string;
  kelurahan: string;
  alamat: string;
  score: number;
  statusVerifikasi: 'Menunggu Verifikasi' | 'Disetujui (Penerima Tetap)' | 'Ditolak (Tidak Layak)' | 'Butuh Survei Lapangan';
  tanggalDaftar: string;
  catatanPetugas?: string;
  statusKriteriaAwal: 'Lolos Kriteria Awal' | 'Antrean Khusus';
}

export interface BansosType {
  id: string;
  name: string;
  shortDesc: string;
  longDesc: string;
  target: string;
  quota: number;
  allocated: number;
  amount: string;
  icon: string;
}

export interface SystemStats {
  totalRegistered: number;
  totalApproved: number;
  totalRejected: number;
  totalPending: number;
  totalSurveyNeeded: number;
  totalBudgetAllocated: number;
}

export interface FAQItem {
  question: string;
  answer: string;
  category: 'Pendaftaran' | 'Kriteria' | 'Penyaluran' | 'Kendala';
}
