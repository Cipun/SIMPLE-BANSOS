import React, { useState } from 'react';
import { 
  Search, 
  User, 
  MapPin, 
  Award, 
  ClipboardCheck, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Eye, 
  RefreshCw,
  Sparkles
} from 'lucide-react';
import { BansosApplication } from '../types';

interface StatusCheckerProps {
  applications: BansosApplication[];
}

export default function StatusChecker({ applications }: StatusCheckerProps) {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedApp, setSelectedApp] = useState<BansosApplication | null>(null);
  const [searched, setSearched] = useState<boolean>(false);
  const [isSearching, setIsSearching] = useState<boolean>(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;

    setIsSearching(true);
    setTimeout(() => {
      const q = searchQuery.trim().toLowerCase();
      // search by exact NIK or partial name
      const found = applications.find(
        app => app.nik === q || app.nama.toLowerCase().includes(q)
      );
      setSelectedApp(found || null);
      setSearched(true);
      setIsSearching(false);
    }, 800);
  };

  const handleQuickSearch = (nik: string) => {
    setSearchQuery(nik);
    setIsSearching(true);
    setTimeout(() => {
      const found = applications.find(app => app.nik === nik);
      setSelectedApp(found || null);
      setSearched(true);
      setIsSearching(false);
    }, 600);
  };

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-[2rem] border border-pink-100/50 shadow-sm">
      <div className="max-w-xl mx-auto text-center mb-8">
        <span className="bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-pink-200">
          Cek Penerima Bansos (DTKS)
        </span>
        <h3 className="text-xl font-bold text-gray-800 mt-2">Pencarian Status Penyaluran</h3>
        <p className="text-xs text-gray-500 mt-1">
          Masukkan Nomor Induk Kependudukan (NIK) atau nama Anda untuk memantau status persetujuan berkas bantuan Anda.
        </p>
      </div>

      {/* Search Bar */}
      <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-6">
        <div className="relative flex items-center">
          <div className="absolute left-4 text-gray-400">
            <Search className="w-5 h-5" />
          </div>
          <input
            type="text"
            placeholder="Ketik NIK KTP Anda (Contoh: 3275010000000003)"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-32 py-4 rounded-2xl border border-gray-200 focus:ring-2 focus:ring-pink-400 focus:border-pink-400 outline-none transition text-sm bg-gray-50/50 focus:bg-white"
          />
          <button
            type="submit"
            disabled={isSearching}
            className="absolute right-2 bg-pink-500 hover:bg-pink-600 text-white px-5 py-2.5 rounded-xl font-bold text-xs shadow-md transition flex items-center gap-1.5"
          >
            {isSearching ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <Search className="w-3.5 h-3.5" />
            )}
            <span>{isSearching ? 'Mencari...' : 'Cari Data'}</span>
          </button>
        </div>
      </form>

      {/* Quick Search Tags */}
      <div className="max-w-2xl mx-auto flex flex-wrap items-center justify-center gap-2 mb-8">
        <span className="text-[10px] font-semibold text-gray-400 uppercase tracking-wider mr-1">Coba NIK Contoh:</span>
        <button
          onClick={() => handleQuickSearch('3275010000000003')}
          className="text-[10px] bg-pink-50 hover:bg-pink-100 text-pink-700 font-bold px-3 py-1.5 rounded-xl border border-pink-100 transition"
        >
          Mbah Sukarni (Lansia)
        </button>
        <button
          onClick={() => handleQuickSearch('3275040000000012')}
          className="text-[10px] bg-pink-50 hover:bg-pink-100 text-pink-700 font-bold px-3 py-1.5 rounded-xl border border-pink-100 transition"
        >
          Budi Setiawan (Buruh)
        </button>
        <button
          onClick={() => handleQuickSearch('3275110000000098')}
          className="text-[10px] bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-bold px-3 py-1.5 rounded-xl border border-emerald-100 transition"
        >
          Ibu Ratna Kumala (Selesai)
        </button>
      </div>

      {/* Search Result Box */}
      {searched && (
        <div className="max-w-3xl mx-auto border border-pink-100 rounded-3xl overflow-hidden shadow-sm">
          {selectedApp ? (
            <div>
              {/* Header result */}
              <div className="bg-pink-50 border-b border-pink-100 p-6 flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-white flex items-center justify-center text-pink-500 shadow-sm">
                    <User className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="text-base font-bold text-gray-800">{selectedApp.nama}</h4>
                    <p className="text-xs text-gray-500">NIK: {selectedApp.nik.replace(/(\d{6})\d{6}(\d{4})/, '$1******$2')}</p>
                  </div>
                </div>

                <div className="self-start sm:self-center">
                  {selectedApp.statusVerifikasi === 'Disetujui (Penerima Tetap)' && (
                    <span className="bg-emerald-100 text-emerald-800 border border-emerald-200 px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-sm">
                      <CheckCircle className="w-4 h-4 text-emerald-600" />
                      <span>{selectedApp.statusVerifikasi}</span>
                    </span>
                  )}
                  {selectedApp.statusVerifikasi === 'Ditolak (Tidak Layak)' && (
                    <span className="bg-red-100 text-red-800 border border-red-200 px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-sm">
                      <XCircle className="w-4 h-4 text-red-600" />
                      <span>{selectedApp.statusVerifikasi}</span>
                    </span>
                  )}
                  {selectedApp.statusVerifikasi === 'Menunggu Verifikasi' && (
                    <span className="bg-amber-100 text-amber-800 border border-amber-200 px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-sm">
                      <Clock className="w-4 h-4 text-amber-600" />
                      <span>{selectedApp.statusVerifikasi}</span>
                    </span>
                  )}
                  {selectedApp.statusVerifikasi === 'Butuh Survei Lapangan' && (
                    <span className="bg-purple-100 text-purple-800 border border-purple-200 px-3.5 py-1.5 rounded-full text-xs font-bold flex items-center gap-1.5 shadow-sm">
                      <MapPin className="w-4 h-4 text-purple-600" />
                      <span>Butuh Survei Lapangan</span>
                    </span>
                  )}
                </div>
              </div>

              {/* Grid content and Timeline */}
              <div className="p-6 md:p-8 grid md:grid-cols-12 gap-8 bg-white">
                {/* Details column */}
                <div className="md:col-span-5 space-y-4">
                  <h5 className="text-xs font-bold text-gray-400 uppercase tracking-widest border-b border-gray-100 pb-2">Data Permohonan</h5>
                  
                  <div>
                    <span className="text-[10px] text-gray-400 font-semibold uppercase block">Program Bansos</span>
                    <span className="text-sm font-bold text-gray-800">{selectedApp.jenisBantuan}</span>
                  </div>

                  <div>
                    <span className="text-[10px] text-gray-400 font-semibold uppercase block">Skor Penilaian Awal</span>
                    <div className="flex items-center gap-1.5 mt-1">
                      <span className="text-xs font-extrabold bg-pink-100 text-pink-700 px-2 py-0.5 rounded-md border border-pink-200">
                        {selectedApp.score} / 100 Poin
                      </span>
                      <span className={`text-[10px] font-bold ${
                        selectedApp.statusKriteriaAwal === 'Lolos Kriteria Awal' ? 'text-emerald-600' : 'text-amber-600'
                      }`}>
                        ({selectedApp.statusKriteriaAwal})
                      </span>
                    </div>
                  </div>

                  <div>
                    <span className="text-[10px] text-gray-400 font-semibold uppercase block">Domisili Warga</span>
                    <p className="text-xs text-gray-600 leading-relaxed mt-0.5">
                      {selectedApp.alamat}, {selectedApp.kelurahan}, Kec. {selectedApp.kecamatan}, {selectedApp.kabupaten}, {selectedApp.provinsi}
                    </p>
                  </div>

                  {selectedApp.catatanPetugas && (
                    <div className="p-3 bg-slate-50 rounded-2xl border border-gray-100">
                      <span className="text-[9px] text-gray-400 font-bold uppercase block mb-1">Catatan Verifikator</span>
                      <p className="text-xs text-gray-600 italic">"{selectedApp.catatanPetugas}"</p>
                    </div>
                  )}
                </div>

                {/* Timeline Progress column */}
                <div className="md:col-span-7 space-y-6 border-l border-gray-100 pl-6 sm:pl-8">
                  <h5 className="text-xs font-bold text-gray-400 uppercase tracking-widest pb-2">Progres Validasi Berkas</h5>

                  {/* Stepper */}
                  <div className="space-y-6 relative">
                    {/* Progress vertical connector line */}
                    <div className="absolute top-2 left-3 w-0.5 bg-gray-200 h-[85%] -z-10" />

                    {/* Step 1: Submit */}
                    <div className="flex gap-4">
                      <div className="w-6.5 h-6.5 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xs shadow-sm shadow-emerald-500/20">
                        ✓
                      </div>
                      <div>
                        <h6 className="text-xs font-bold text-gray-800">Pendaftaran Berkas Online Berhasil</h6>
                        <p className="text-[10px] text-gray-400 mt-0.5">Terdaftar pada tanggal {selectedApp.tanggalDaftar}</p>
                      </div>
                    </div>

                    {/* Step 2: Scoring */}
                    <div className="flex gap-4">
                      <div className="w-6.5 h-6.5 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xs shadow-sm shadow-emerald-500/20">
                        ✓
                      </div>
                      <div>
                        <h6 className="text-xs font-bold text-gray-800">Analisis Kriteria & Skor Otomatis</h6>
                        <p className="text-[10px] text-emerald-600 mt-0.5 font-semibold flex items-center gap-0.5">
                          <Sparkles className="w-2.5 h-2.5" />
                          <span>Poin Kelayakan Terverifikasi: {selectedApp.score}/100</span>
                        </p>
                      </div>
                    </div>

                    {/* Step 3: Verifikasi Berkas (In-progress or completed) */}
                    {selectedApp.statusVerifikasi === 'Menunggu Verifikasi' ? (
                      <div className="flex gap-4">
                        <div className="w-6.5 h-6.5 rounded-full bg-amber-100 border-2 border-amber-500 text-amber-600 flex items-center justify-center font-bold text-xs animate-pulse">
                          ●
                        </div>
                        <div>
                          <h6 className="text-xs font-bold text-gray-800">Verifikasi Berkas Administrasi</h6>
                          <p className="text-[10px] text-amber-600 mt-0.5">Petugas sedang mencocokkan data NIK dengan Dukcapil dan DTKS</p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex gap-4">
                        <div className="w-6.5 h-6.5 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xs">
                          ✓
                        </div>
                        <div>
                          <h6 className="text-xs font-bold text-gray-800">Verifikasi Berkas Administrasi Selesai</h6>
                          <p className="text-[10px] text-gray-400 mt-0.5">Berkas sesuai dan sinkron dengan sistem DTKS</p>
                        </div>
                      </div>
                    )}

                    {/* Step 4: Survei Lapangan (Conditionally shown/skipped) */}
                    {selectedApp.statusVerifikasi === 'Butuh Survei Lapangan' ? (
                      <div className="flex gap-4">
                        <div className="w-6.5 h-6.5 rounded-full bg-purple-100 border-2 border-purple-500 text-purple-600 flex items-center justify-center font-bold text-xs animate-pulse">
                          ●
                        </div>
                        <div>
                          <h6 className="text-xs font-bold text-purple-700">Agenda Survei Lapangan Petugas</h6>
                          <p className="text-[10px] text-purple-600 mt-0.5">Petugas Dinas Sosial sedang dijadwalkan meninjau kondisi tempat tinggal secara langsung.</p>
                        </div>
                      </div>
                    ) : selectedApp.statusVerifikasi === 'Menunggu Verifikasi' ? (
                      <div className="flex gap-4">
                        <div className="w-6.5 h-6.5 rounded-full bg-gray-100 border border-gray-200 text-gray-400 flex items-center justify-center font-bold text-xs">
                          4
                        </div>
                        <div>
                          <h6 className="text-xs font-bold text-gray-400">Survei Lapangan Kelayakan</h6>
                          <p className="text-[10px] text-gray-400 mt-0.5">Menunggu kelulusan tahap validasi berkas</p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex gap-4">
                        <div className="w-6.5 h-6.5 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xs">
                          ✓
                        </div>
                        <div>
                          <h6 className="text-xs font-bold text-gray-800">Verifikasi Lapangan Selesai</h6>
                          <p className="text-[10px] text-gray-400 mt-0.5">Telah ditinjau dan dinyatakan layak secara objektif.</p>
                        </div>
                      </div>
                    )}

                    {/* Step 5: Keputusan Akhir */}
                    {selectedApp.statusVerifikasi === 'Menunggu Verifikasi' || selectedApp.statusVerifikasi === 'Butuh Survei Lapangan' ? (
                      <div className="flex gap-4">
                        <div className="w-6.5 h-6.5 rounded-full bg-gray-100 border border-gray-200 text-gray-400 flex items-center justify-center font-bold text-xs">
                          5
                        </div>
                        <div>
                          <h6 className="text-xs font-bold text-gray-400">Keputusan Penerimaan Bantuan</h6>
                          <p className="text-[10px] text-gray-400 mt-0.5">Surat Keputusan (SK) Dinas Sosial belum diterbitkan</p>
                        </div>
                      </div>
                    ) : selectedApp.statusVerifikasi === 'Disetujui (Penerima Tetap)' ? (
                      <div className="flex gap-4">
                        <div className="w-6.5 h-6.5 rounded-full bg-emerald-500 text-white flex items-center justify-center font-bold text-xs shadow-md">
                          ✓
                        </div>
                        <div>
                          <h6 className="text-xs font-bold text-emerald-700">SK Penerimaan Diterbitkan</h6>
                          <p className="text-[10px] text-emerald-600 mt-0.5 font-semibold">Selamat! Anda ditetapkan sebagai Penerima Tetap program ini.</p>
                        </div>
                      </div>
                    ) : (
                      <div className="flex gap-4">
                        <div className="w-6.5 h-6.5 rounded-full bg-red-500 text-white flex items-center justify-center font-bold text-xs">
                          ✕
                        </div>
                        <div>
                          <h6 className="text-xs font-bold text-red-700">Permohonan Tidak Lolos Seleksi</h6>
                          <p className="text-[10px] text-red-500 mt-0.5">Pengajuan dianulir karena melampaui ambang batas kepemilikan aset ekonomi mandiri.</p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="p-10 text-center bg-gray-50/50">
              <div className="w-16 h-16 bg-red-50 rounded-full flex items-center justify-center text-red-500 mx-auto mb-4">
                <XCircle className="w-8 h-8" />
              </div>
              <h4 className="text-base font-bold text-gray-800">Data Tidak Ditemukan</h4>
              <p className="text-xs text-gray-500 max-w-md mx-auto mt-1">
                Maaf, NIK atau nama "<span className="font-semibold text-pink-600">{searchQuery}</span>" tidak terdaftar di DTKS Simple-Bansos. Silakan coba NIK contoh di atas atau isi Formulir Kelayakan untuk mendaftarkan diri.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
