import React, { useState } from 'react';
import { 
  Users, 
  Check, 
  X, 
  Search, 
  FileText, 
  Clock, 
  MapPin, 
  Filter, 
  Settings, 
  AlertCircle,
  TrendingUp, 
  Trash2, 
  CheckCircle, 
  XCircle,
  HelpCircle,
  SlidersHorizontal,
  UserPlus,
  RefreshCw
} from 'lucide-react';
import { BansosApplication, BansosType } from '../types';

interface AdminDashboardProps {
  applications: BansosApplication[];
  programs: BansosType[];
  onUpdateStatus: (id: string, status: BansosApplication['statusVerifikasi'], notes?: string) => void;
  onAddApplication: (app: BansosApplication) => void;
  onResetDatabase: () => void;
  onDeleteApplication: (id: string) => void;
}

export default function AdminDashboard({ 
  applications, 
  programs, 
  onUpdateStatus, 
  onAddApplication,
  onResetDatabase,
  onDeleteApplication
}: AdminDashboardProps) {
  const [activeTab, setActiveTab] = useState<'all' | 'pending' | 'approved' | 'rejected' | 'survey'>('all');
  const [selectedProgramFilter, setSelectedProgramFilter] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  
  // Selected Application for detailed viewer modal
  const [viewingApp, setViewingApp] = useState<BansosApplication | null>(null);
  const [verifierNotes, setVerifierNotes] = useState<string>('');

  // Form for injecting mock application
  const [isInjecting, setIsInjecting] = useState<boolean>(false);

  // Filter application records
  const filteredApps = applications.filter(app => {
    // 1. Tab filter
    if (activeTab === 'pending' && app.statusVerifikasi !== 'Menunggu Verifikasi') return false;
    if (activeTab === 'approved' && app.statusVerifikasi !== 'Disetujui (Penerima Tetap)') return false;
    if (activeTab === 'rejected' && app.statusVerifikasi !== 'Ditolak (Tidak Layak)') return false;
    if (activeTab === 'survey' && app.statusVerifikasi !== 'Butuh Survei Lapangan') return false;

    // 2. Program filter
    if (selectedProgramFilter !== 'all' && app.jenisBantuan !== selectedProgramFilter) return false;

    // 3. Search query (NIK or Name)
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      const matchName = app.nama.toLowerCase().includes(q);
      const matchNIK = app.nik.includes(q);
      if (!matchName && !matchNIK) return false;
    }

    return true;
  });

  // Inject a mock random applicant
  const handleInjectRandom = () => {
    const randomNames = [
      'Pak Slamet Riyadi', 'Ibu Aminah Tarigan', 'Agus Budiman', 'Nenek Siti Aminah', 
      'Rizky Ramadhan', 'Ibu Kartini Lestari', 'Mbah Rejo Kromo', 'Dewi Lestari'
    ];
    const randomNIKs = [
      '3275031204850003', '3275080911760012', '1202051110900004', '3275101010400001',
      '3174092408990002', '3578011212850009', '3275112211450002', '1204011508930007'
    ];
    const randomJobs = ['Tidak Bekerja', 'Buruh', 'Karyawan Swasta'];
    const randomProvinces = ['Jawa Barat', 'DKI Jakarta', 'Sumatera Utara', 'Jawa Tengah'];
    const randomDistricts = ['Bekasi Utara', 'Cengkareng', 'Medan Area', 'Semarang Barat'];
    const randomWards = ['Harapan Baru', 'Rawa Buaya', 'Sukaramai', 'Krapyak'];
    const randomBansos = ['Bansos Sembako', 'BLT Pendidikan', 'BPJS Kesehatan (PBI)', 'PKH (Program Keluarga Harapan)'];

    const idx = Math.floor(Math.random() * randomNames.length);
    const gaj = Math.floor(Math.random() * 4) * 800000; // Rp 0, 800k, 1.6m, 2.4m
    const tangg = Math.floor(Math.random() * 5) + 1; // 1-5
    const job = randomJobs[Math.floor(Math.random() * randomJobs.length)];
    const bansos = randomBansos[Math.floor(Math.random() * randomBansos.length)];

    // Calculate score
    let score = 0;
    if (gaj <= 1000000) score += 50;
    else if (gaj <= 2000000) score += 35;
    else if (gaj <= 3000000) score += 15;

    if (tangg >= 4) score += 30;
    else if (tangg >= 2) score += 20;
    else if (tangg === 1) score += 10;

    if (job === 'Tidak Bekerja') score += 20;
    else if (job === 'Buruh') score += 15;
    else if (job === 'Karyawan Swasta') score += 5;

    const newApp: BansosApplication = {
      id: `BNS-0${Math.floor(Math.random() * 900 + 100)}`,
      nik: randomNIKs[idx],
      nama: randomNames[idx],
      noKK: `32750${Math.floor(Math.random() * 90000000000 + 10000000000)}`,
      jenisBantuan: bansos,
      penghasilan: gaj,
      tanggungan: tangg,
      statusPekerjaan: job,
      provinsi: randomProvinces[Math.floor(Math.random() * randomProvinces.length)],
      kabupaten: 'Kota Bekasi',
      kecamatan: randomDistricts[Math.floor(Math.random() * randomDistricts.length)],
      kelurahan: randomWards[Math.floor(Math.random() * randomWards.length)],
      alamat: `Jl. Cempaka Indah No. ${Math.floor(Math.random() * 50 + 1)}`,
      score,
      statusVerifikasi: 'Menunggu Verifikasi',
      tanggalDaftar: new Date().toISOString().split('T')[0],
      statusKriteriaAwal: score >= 60 ? 'Lolos Kriteria Awal' : 'Antrean Khusus',
      catatanPetugas: 'Pendaftaran otomatis via Simulator Petugas.'
    };

    onAddApplication(newApp);
    setIsInjecting(true);
    setTimeout(() => {
      setIsInjecting(false);
    }, 600);
  };

  const handleOpenModal = (app: BansosApplication) => {
    setViewingApp(app);
    setVerifierNotes(app.catatanPetugas || '');
  };

  const handleSaveModal = (status: BansosApplication['statusVerifikasi']) => {
    if (!viewingApp) return;
    onUpdateStatus(viewingApp.id, status, verifierNotes);
    setViewingApp(null);
  };

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="space-y-6">
      {/* Simulation Controls Card */}
      <div className="bg-pink-900 text-white rounded-3xl p-5 md:p-6 shadow-xl flex flex-col md:flex-row justify-between items-center gap-4 border border-pink-800">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-pink-800 rounded-2xl">
            <Settings className="w-5 h-5 text-pink-300 animate-spin-slow" />
          </div>
          <div>
            <h4 className="text-sm font-bold">Simulator & Pengendali Sistem Petugas</h4>
            <p className="text-xs text-pink-200 mt-0.5">
              Gunakan kontrol ini untuk menyimulasikan data pendaftar baru atau menyetel ulang data pengujian.
            </p>
          </div>
        </div>

        <div className="flex gap-2 w-full md:w-auto">
          <button
            onClick={handleInjectRandom}
            disabled={isInjecting}
            className="flex-1 md:flex-initial bg-white text-pink-900 hover:bg-pink-50 px-4 py-2.5 rounded-xl font-bold text-xs shadow-md transition flex items-center justify-center gap-1.5"
          >
            {isInjecting ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-pink-600" />
            ) : (
              <UserPlus className="w-3.5 h-3.5 text-pink-600" />
            )}
            <span>{isInjecting ? 'Memasukkan...' : 'Suntik Pendaftar Acak'}</span>
          </button>
          <button
            onClick={() => {
              if (confirm('Apakah Anda yakin ingin mengatur ulang pendaftar ke data awal?')) {
                onResetDatabase();
              }
            }}
            className="bg-pink-800/80 hover:bg-pink-800 text-pink-200 border border-pink-700 px-4 py-2.5 rounded-xl font-bold text-xs transition flex items-center justify-center gap-1"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span>Atur Ulang DB</span>
          </button>
        </div>
      </div>

      {/* Main Back-Office Table Card */}
      <div className="bg-white rounded-[2rem] border border-pink-100/50 shadow-sm overflow-hidden">
        
        {/* Table Toolbar Controls */}
        <div className="p-6 md:p-8 border-b border-gray-100 space-y-4">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-gray-800">Daftar Pendaftaran Masuk</h3>
              <p className="text-xs text-gray-500">Gunakan tindakan verifikasi untuk mengubah status kelayakan warga secara real-time</p>
            </div>

            <div className="flex flex-col sm:flex-row gap-2">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Cari Nama / NIK..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-9 pr-4 py-2 w-full sm:w-56 rounded-xl border border-gray-200 outline-none text-xs focus:ring-2 focus:ring-pink-400 transition"
                />
              </div>

              {/* Program filter select */}
              <div className="relative">
                <select
                  value={selectedProgramFilter}
                  onChange={(e) => setSelectedProgramFilter(e.target.value)}
                  className="appearance-none bg-white border border-gray-200 rounded-xl pl-4 pr-10 py-2 text-xs font-semibold text-gray-600 focus:ring-2 focus:ring-pink-400 outline-none cursor-pointer transition w-full"
                >
                  <option value="all">Semua Program Bansos</option>
                  {programs.map(prog => (
                    <option key={prog.id} value={prog.name}>{prog.name}</option>
                  ))}
                </select>
                <Filter className="absolute right-3 top-3 w-3.5 h-3.5 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>

          {/* Verification Tab Filter buttons */}
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-gray-50">
            {[
              { id: 'all', label: 'Semua Berkas', count: applications.length, color: 'text-gray-600 bg-gray-50' },
              { id: 'pending', label: 'Menunggu Verifikasi', count: applications.filter(app => app.statusVerifikasi === 'Menunggu Verifikasi').length, color: 'text-amber-700 bg-amber-50' },
              { id: 'approved', label: 'Disetujui', count: applications.filter(app => app.statusVerifikasi === 'Disetujui (Penerima Tetap)').length, color: 'text-emerald-700 bg-emerald-50' },
              { id: 'rejected', label: 'Ditolak', count: applications.filter(app => app.statusVerifikasi === 'Ditolak (Tidak Layak)').length, color: 'text-red-700 bg-red-50' },
              { id: 'survey', label: 'Survei Lapangan', count: applications.filter(app => app.statusVerifikasi === 'Butuh Survei Lapangan').length, color: 'text-purple-700 bg-purple-50' }
            ].map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-2 ${
                  activeTab === tab.id
                    ? 'bg-pink-500 text-white shadow-md shadow-pink-500/10'
                    : 'bg-white text-gray-600 hover:bg-gray-50 border border-gray-200'
                }`}
              >
                <span>{tab.label}</span>
                <span className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold ${
                  activeTab === tab.id ? 'bg-white/20 text-white' : 'bg-slate-100 text-slate-600'
                }`}>
                  {tab.count}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Responsive Table Grid */}
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-gray-50/70 border-b border-gray-100 text-gray-500 text-[10px] font-bold uppercase tracking-wider">
                <th className="p-4 pl-6">ID / Nama Pendaftar</th>
                <th className="p-4">Kecamatan (Domisili)</th>
                <th className="p-4">Jenis Bantuan</th>
                <th className="p-4 text-right">Penghasilan / Tanggungan</th>
                <th className="p-4 text-center">Analisis Skor</th>
                <th className="p-4">Status</th>
                <th className="p-4 text-center pr-6">Tindakan Petugas</th>
              </tr>
            </thead>
            <tbody className="text-gray-700 text-xs divide-y divide-gray-100 bg-white">
              {filteredApps.length > 0 ? (
                filteredApps.map((app) => (
                  <tr key={app.id} className="hover:bg-slate-50/50 transition">
                    <td className="p-4 pl-6">
                      <div className="font-bold text-gray-800 text-sm flex items-center gap-1.5">
                        {app.nama}
                      </div>
                      <div className="text-[10px] text-gray-400 font-medium font-mono mt-0.5">
                        ID: {app.id} | NIK: {app.nik}
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="font-medium text-gray-700">{app.kecamatan}</div>
                      <div className="text-[10px] text-gray-400">{app.provinsi}</div>
                    </td>
                    <td className="p-4">
                      <span className="bg-pink-50 text-pink-700 border border-pink-100 px-2.5 py-1 rounded-full text-[10px] font-bold">
                        {app.jenisBantuan}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <div className="font-bold text-gray-800">{formatRupiah(app.penghasilan)}</div>
                      <div className="text-[10px] text-gray-400 mt-0.5">Tanggungan: {app.tanggungan} orang</div>
                    </td>
                    <td className="p-4 text-center">
                      <div className="inline-flex flex-col items-center">
                        <span className="text-xs font-extrabold bg-pink-100 text-pink-700 px-2 py-0.5 rounded border border-pink-200">
                          {app.score} Poin
                        </span>
                        <span className={`text-[9px] font-bold mt-1 ${
                          app.statusKriteriaAwal === 'Lolos Kriteria Awal' ? 'text-emerald-600' : 'text-amber-600'
                        }`}>
                          {app.statusKriteriaAwal}
                        </span>
                      </div>
                    </td>
                    <td className="p-4">
                      {app.statusVerifikasi === 'Disetujui (Penerima Tetap)' && (
                        <span className="bg-emerald-50 text-emerald-700 border border-emerald-200 px-2.5 py-1 rounded-full text-[10px] font-bold inline-flex items-center gap-1">
                          <Check className="w-3 h-3" />
                          <span>Disetujui</span>
                        </span>
                      )}
                      {app.statusVerifikasi === 'Ditolak (Tidak Layak)' && (
                        <span className="bg-red-50 text-red-700 border border-red-200 px-2.5 py-1 rounded-full text-[10px] font-bold inline-flex items-center gap-1">
                          <X className="w-3 h-3" />
                          <span>Ditolak</span>
                        </span>
                      )}
                      {app.statusVerifikasi === 'Menunggu Verifikasi' && (
                        <span className="bg-amber-50 text-amber-700 border border-amber-200 px-2.5 py-1 rounded-full text-[10px] font-bold inline-flex items-center gap-1">
                          <Clock className="w-3 h-3 animate-pulse" />
                          <span>Menunggu</span>
                        </span>
                      )}
                      {app.statusVerifikasi === 'Butuh Survei Lapangan' && (
                        <span className="bg-purple-50 text-purple-700 border border-purple-200 px-2.5 py-1 rounded-full text-[10px] font-bold inline-flex items-center gap-1">
                          <MapPin className="w-3 h-3" />
                          <span>Survei</span>
                        </span>
                      )}
                    </td>
                    <td className="p-4 pr-6">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => handleOpenModal(app)}
                          className="bg-pink-50 hover:bg-pink-100 text-pink-700 p-2 rounded-xl border border-pink-100 transition"
                          title="Buka Berkas & Tinjau"
                        >
                          <FileText className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onUpdateStatus(app.id, 'Disetujui (Penerima Tetap)')}
                          className="bg-emerald-500 hover:bg-emerald-600 text-white p-2 rounded-xl transition shadow-sm shadow-emerald-500/10"
                          title="Setujui Langsung"
                        >
                          <Check className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onUpdateStatus(app.id, 'Ditolak (Tidak Layak)')}
                          className="bg-gray-100 hover:bg-gray-200 text-gray-600 p-2 rounded-xl border border-gray-200 transition"
                          title="Tolak Langsung"
                        >
                          <X className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => onDeleteApplication(app.id)}
                          className="bg-red-50 hover:bg-red-100 text-red-600 p-2 rounded-xl transition"
                          title="Hapus Data"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={7} className="p-12 text-center text-gray-400">
                    <AlertCircle className="w-8 h-8 mx-auto text-gray-300 mb-2" />
                    <p className="text-sm font-bold">Tidak ada pendaftar</p>
                    <p className="text-[10px] text-gray-400">Silakan sesuaikan filter pencarian atau klik "Suntik Pendaftar Acak"</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Detailed Viewer Verification Modal */}
      {viewingApp && (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2rem] p-6 md:p-8 max-w-2xl w-full shadow-2xl border border-pink-100/50 max-h-[90vh] overflow-y-auto space-y-6">
            <div className="flex justify-between items-start">
              <div>
                <span className="bg-pink-100 text-pink-700 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider">
                  Detail Berkas Pendaftar
                </span>
                <h3 className="text-xl font-bold text-gray-800 mt-2">{viewingApp.nama}</h3>
                <p className="text-xs text-gray-400">NIK: {viewingApp.nik} | ID: {viewingApp.id}</p>
              </div>
              <button 
                onClick={() => setViewingApp(null)} 
                className="p-1.5 rounded-full hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Columns */}
            <div className="grid md:grid-cols-2 gap-6 bg-slate-50/50 p-5 rounded-3xl border border-slate-100">
              <div className="space-y-3.5 text-xs">
                <h4 className="font-bold text-gray-800 border-b border-gray-100 pb-1.5 uppercase text-[10px] text-gray-400 tracking-wider">Informasi Umum</h4>
                <div>
                  <span className="text-gray-400 block font-medium">No. Kartu Keluarga:</span>
                  <span className="font-semibold text-gray-800">{viewingApp.noKK}</span>
                </div>
                <div>
                  <span className="text-gray-400 block font-medium">Pekerjaan Kepala Keluarga:</span>
                  <span className="font-semibold text-gray-800">{viewingApp.statusPekerjaan}</span>
                </div>
                <div>
                  <span className="text-gray-400 block font-medium">Bantuan yang Diajukan:</span>
                  <span className="font-semibold text-pink-700">{viewingApp.jenisBantuan}</span>
                </div>
                <div>
                  <span className="text-gray-400 block font-medium">Tanggal Masuk Berkas:</span>
                  <span className="font-semibold text-gray-800">{viewingApp.tanggalDaftar}</span>
                </div>
              </div>

              <div className="space-y-3.5 text-xs">
                <h4 className="font-bold text-gray-800 border-b border-gray-100 pb-1.5 uppercase text-[10px] text-gray-400 tracking-wider">Alamat & Domisili</h4>
                <div>
                  <span className="text-gray-400 block font-medium">Alamat KTP:</span>
                  <span className="font-semibold text-gray-800">{viewingApp.alamat}</span>
                </div>
                <div>
                  <span className="text-gray-400 block font-medium">Kelurahan / Kecamatan:</span>
                  <span className="font-semibold text-gray-800">{viewingApp.kelurahan} / {viewingApp.kecamatan}</span>
                </div>
                <div>
                  <span className="text-gray-400 block font-medium">Kabupaten / Provinsi:</span>
                  <span className="font-semibold text-gray-800">{viewingApp.kabupaten} / {viewingApp.provinsi}</span>
                </div>
              </div>
            </div>

            {/* Analysis Metrics */}
            <div className="grid grid-cols-3 gap-4 text-center">
              <div className="bg-pink-50/50 p-3 rounded-2xl border border-pink-100 text-xs">
                <span className="text-[10px] text-gray-400 block font-medium">Penghasilan</span>
                <span className="font-bold text-gray-800">{formatRupiah(viewingApp.penghasilan)}</span>
              </div>
              <div className="bg-pink-50/50 p-3 rounded-2xl border border-pink-100 text-xs">
                <span className="text-[10px] text-gray-400 block font-medium">Tanggungan</span>
                <span className="font-bold text-gray-800">{viewingApp.tanggungan} Jiwa</span>
              </div>
              <div className="bg-pink-50/50 p-3 rounded-2xl border border-pink-100 text-xs">
                <span className="text-[10px] text-gray-400 block font-medium">Skor Otomatis</span>
                <span className="font-extrabold text-pink-700">{viewingApp.score} Poin</span>
              </div>
            </div>

            {/* Verifier Notes text area */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide flex items-center gap-1">
                <span>Catatan Verifikator / Alasan Kelayakan</span>
              </label>
              <textarea
                rows={3}
                placeholder="Tulis alasan kelayakan berkas, kesimpulan survei lapangan, atau instruksi tindak lanjut penyaluran dana..."
                value={verifierNotes}
                onChange={(e) => setVerifierNotes(e.target.value)}
                className="w-full border border-gray-200 rounded-2xl p-4 text-xs outline-none focus:ring-2 focus:ring-pink-400 transition"
              />
            </div>

            {/* Decision Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-2 pt-2 border-t border-gray-100">
              <button
                onClick={() => handleSaveModal('Disetujui (Penerima Tetap)')}
                className="flex-1 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3.5 rounded-xl text-xs shadow-md transition flex items-center justify-center gap-1.5"
              >
                <Check className="w-4 h-4" />
                <span>Setujui Berkas (Penerima Tetap)</span>
              </button>
              <button
                onClick={() => handleSaveModal('Butuh Survei Lapangan')}
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3.5 px-5 rounded-xl text-xs transition flex items-center justify-center gap-1.5"
              >
                <MapPin className="w-4 h-4" />
                <span>Agendakan Survei Lapangan</span>
              </button>
              <button
                onClick={() => handleSaveModal('Ditolak (Tidak Layak)')}
                className="bg-gray-100 hover:bg-gray-200 text-gray-600 font-bold py-3.5 px-5 rounded-xl text-xs transition flex items-center justify-center gap-1.5"
              >
                <X className="w-4 h-4" />
                <span>Tolak Permohonan</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
