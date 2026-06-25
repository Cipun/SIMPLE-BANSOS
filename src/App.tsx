import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  Search, 
  PlusCircle, 
  FileText, 
  AlertCircle, 
  LogOut, 
  UserCheck, 
  HelpCircle, 
  ChevronRight, 
  Award, 
  ShieldAlert,
  Sliders,
  CheckCircle2,
  ListRestart,
  BarChart3,
  MapPin,
  Boxes,
  Briefcase,
  Users
} from 'lucide-react';
import { BansosApplication, BansosType } from './types';
import { INITIAL_APPLICATIONS, BANSOS_PROGRAMS } from './initialData';
import StatsSection from './components/StatsSection';
import EligibilityCalculator from './components/EligibilityCalculator';
import StatusChecker from './components/StatusChecker';
import AdminDashboard from './components/AdminDashboard';
import HelpCenter from './components/HelpCenter';

export default function App() {
  // Navigation Tabs: 'home' | 'program' | 'daftar' | 'checker' | 'help' | 'admin'
  const [currentTab, setCurrentTab] = useState<'home' | 'program' | 'daftar' | 'checker' | 'help' | 'admin'>('home');

  // Unified State
  const [applications, setApplications] = useState<BansosApplication[]>([]);
  const [programs, setPrograms] = useState<BansosType[]>(BANSOS_PROGRAMS);

  // Auth States
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState<boolean>(false);
  const [loginModalOpen, setLoginModalOpen] = useState<boolean>(false);
  const [username, setUsername] = useState<string>('');
  const [password, setPassword] = useState<string>('');
  const [loginError, setLoginError] = useState<string>('');

  // Form States for Registration
  const [formNama, setFormNama] = useState<string>('');
  const [formNik, setFormNik] = useState<string>('');
  const [formKK, setFormKK] = useState<string>('');
  const [formJenisBantuan, setFormJenisBantuan] = useState<string>('Bansos Sembako');
  const [formGaji, setFormGaji] = useState<string>('');
  const [formTanggungan, setFormTanggungan] = useState<string>('1');
  const [formPekerjaan, setFormPekerjaan] = useState<string>('Buruh');
  const [formProvinsi, setFormProvinsi] = useState<string>('Jawa Barat');
  const [formKabupaten, setFormKabupaten] = useState<string>('Kota Bekasi');
  const [formKecamatan, setFormKecamatan] = useState<string>('');
  const [formKelurahan, setFormKelurahan] = useState<string>('');
  const [formAlamat, setFormAlamat] = useState<string>('');

  // Form submission success states
  const [registrationSuccess, setRegistrationSuccess] = useState<boolean>(false);
  const [lastRegisteredId, setLastRegisteredId] = useState<string>('');
  const [lastRegisteredScore, setLastRegisteredScore] = useState<number>(0);
  const [isSubmittingForm, setIsSubmittingForm] = useState<boolean>(false);

  // Load from LocalStorage
  useEffect(() => {
    const savedApps = localStorage.getItem('simple_bansos_applications');
    if (savedApps) {
      try {
        setApplications(JSON.parse(savedApps));
      } catch (e) {
        setApplications(INITIAL_APPLICATIONS);
      }
    } else {
      setApplications(INITIAL_APPLICATIONS);
      localStorage.setItem('simple_bansos_applications', JSON.stringify(INITIAL_APPLICATIONS));
    }
  }, []);

  // Update localStorage helper
  const updateApplicationsState = (newApps: BansosApplication[]) => {
    setApplications(newApps);
    localStorage.setItem('simple_bansos_applications', JSON.stringify(newApps));
  };

  // Handler: Update Applicant Status (Approve/Reject/Survey)
  const handleUpdateStatus = (id: string, status: BansosApplication['statusVerifikasi'], notes?: string) => {
    const updated = applications.map(app => {
      if (app.id === id) {
        return {
          ...app,
          statusVerifikasi: status,
          catatanPetugas: notes !== undefined ? notes : app.catatanPetugas
        };
      }
      return app;
    });
    updateApplicationsState(updated);
  };

  // Handler: Add Application
  const handleAddApplication = (newApp: BansosApplication) => {
    const updated = [newApp, ...applications];
    updateApplicationsState(updated);
  };

  // Handler: Reset Database
  const handleResetDatabase = () => {
    updateApplicationsState(INITIAL_APPLICATIONS);
  };

  // Handler: Delete Application
  const handleDeleteApplication = (id: string) => {
    const updated = applications.filter(app => app.id !== id);
    updateApplicationsState(updated);
  };

  // Handle Submit Registration Form
  const handleRegisterFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formNama || !formNik || !formGaji || !formKecamatan || !formKelurahan || !formAlamat) {
      alert('Mohon lengkapi semua isian formulir kelayakan!');
      return;
    }

    if (formNik.length !== 16) {
      alert('NIK wajib berjumlah 16 digit angka!');
      return;
    }

    setIsSubmittingForm(true);

    setTimeout(() => {
      const gajiNum = Number(formGaji);
      const tanggunganNum = Number(formTanggungan);

      // Automated score calculations
      let calculatedScore = 0;
      if (gajiNum <= 1000000) calculatedScore += 50;
      else if (gajiNum <= 2000000) calculatedScore += 35;
      else if (gajiNum <= 3000000) calculatedScore += 15;

      if (tanggunganNum >= 4) calculatedScore += 30;
      else if (tanggunganNum >= 2) calculatedScore += 20;
      else if (tanggunganNum === 1) calculatedScore += 10;

      if (formPekerjaan === 'Tidak Bekerja') calculatedScore += 20;
      else if (formPekerjaan === 'Buruh') calculatedScore += 15;
      else if (formPekerjaan === 'Karyawan Swasta') calculatedScore += 5;

      // PNS hard rule
      if (formPekerjaan === 'PNS/TNI/Polri') {
        calculatedScore = 0;
      }

      const generatedId = `BNS-0${Math.floor(Math.random() * 900 + 100)}`;
      
      const newApp: BansosApplication = {
        id: generatedId,
        nik: formNik,
        nama: formNama,
        noKK: formKK || `32750${Math.floor(Math.random() * 90000000000 + 10000000000)}`,
        jenisBantuan: formJenisBantuan,
        penghasilan: gajiNum,
        tanggungan: tanggunganNum,
        statusPekerjaan: formPekerjaan,
        provinsi: formProvinsi,
        kabupaten: formKabupaten,
        kecamatan: formKecamatan,
        kelurahan: formKelurahan,
        alamat: formAlamat,
        score: calculatedScore,
        statusVerifikasi: 'Menunggu Verifikasi',
        tanggalDaftar: new Date().toISOString().split('T')[0],
        statusKriteriaAwal: calculatedScore >= 60 ? 'Lolos Kriteria Awal' : 'Antrean Khusus',
        catatanPetugas: 'Pendaftaran mandiri via portal Simple-Bansos.'
      };

      handleAddApplication(newApp);
      setLastRegisteredId(generatedId);
      setLastRegisteredScore(calculatedScore);
      setRegistrationSuccess(true);
      setIsSubmittingForm(false);

      // Scroll to result view
      window.scrollTo({ top: 400, behavior: 'smooth' });
    }, 1200);
  };

  // Reset form function for registering another person
  const handleResetForm = () => {
    setFormNama('');
    setFormNik('');
    setFormKK('');
    setFormGaji('');
    setFormKecamatan('');
    setFormKelurahan('');
    setFormAlamat('');
    setRegistrationSuccess(false);
  };

  // Handles verification login
  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (username === 'admin' && password === 'admin123') {
      setIsAdminLoggedIn(true);
      setLoginModalOpen(false);
      setCurrentTab('admin');
      setLoginError('');
      // reset form credentials
      setUsername('');
      setPassword('');
    } else {
      setLoginError('Kredensial salah! Gunakan: admin dan admin123');
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-pink-50 text-slate-800 antialiased font-sans">
      
      {/* NAVBAR */}
      <nav className="bg-white/90 backdrop-blur-md sticky top-0 z-40 py-4 px-6 md:px-12 flex justify-between items-center border-b border-pink-100 shadow-sm">
        <div 
          onClick={() => setCurrentTab('home')}
          className="flex items-center gap-2 cursor-pointer group"
        >
          <div className="bg-pink-500 p-2 rounded-2xl text-white shadow-md shadow-pink-500/20 group-hover:scale-105 transition">
            <Heart className="w-5 h-5 fill-white text-white" />
          </div>
          <span className="text-xl font-black text-pink-600 tracking-tighter">SIMPLE-BANSOS</span>
        </div>

        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-8 text-pink-900 font-bold text-xs uppercase tracking-wider">
          <button 
            onClick={() => setCurrentTab('home')} 
            className={`hover:text-pink-500 transition py-2 border-b-2 ${currentTab === 'home' ? 'border-pink-500 text-pink-500' : 'border-transparent'}`}
          >
            Beranda
          </button>
          <button 
            onClick={() => setCurrentTab('program')} 
            className={`hover:text-pink-500 transition py-2 border-b-2 ${currentTab === 'program' ? 'border-pink-500 text-pink-500' : 'border-transparent'}`}
          >
            Jenis Bantuan
          </button>
          <button 
            onClick={() => setCurrentTab('daftar')} 
            className={`hover:text-pink-500 transition py-2 border-b-2 ${currentTab === 'daftar' ? 'border-pink-500 text-pink-500' : 'border-transparent'}`}
          >
            Formulir Pendaftaran
          </button>
          <button 
            onClick={() => setCurrentTab('checker')} 
            className={`hover:text-pink-500 transition py-2 border-b-2 ${currentTab === 'checker' ? 'border-pink-500 text-pink-500' : 'border-transparent'}`}
          >
            Cek Status NIK
          </button>
          <button 
            onClick={() => setCurrentTab('help')} 
            className={`hover:text-pink-500 transition py-2 border-b-2 ${currentTab === 'help' ? 'border-pink-500 text-pink-500' : 'border-transparent'}`}
          >
            Pusat Pengaduan
          </button>

          {/* Login/Dashboard CTA */}
          {isAdminLoggedIn ? (
            <div className="flex items-center gap-2 pl-4 border-l border-pink-100">
              <button 
                onClick={() => setCurrentTab('admin')}
                className={`bg-pink-100 hover:bg-pink-200 text-pink-700 px-4 py-2.5 rounded-xl transition flex items-center gap-1.5`}
              >
                <UserCheck className="w-4 h-4" />
                <span>Dashboard Petugas</span>
              </button>
              <button 
                onClick={() => {
                  setIsAdminLoggedIn(false);
                  setCurrentTab('home');
                }}
                className="bg-red-50 hover:bg-red-100 text-red-600 p-2.5 rounded-xl transition"
                title="Log Keluar"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <button 
              onClick={() => setLoginModalOpen(true)}
              className="bg-pink-500 text-white px-5 py-2.5 rounded-full hover:bg-pink-600 transition shadow-md font-bold text-[11px] tracking-wide"
            >
              <i className="fas fa-lock mr-1.5"></i>Login Petugas
            </button>
          )}
        </div>

        {/* Small screen menu triggers */}
        <div className="flex lg:hidden items-center gap-2">
          {isAdminLoggedIn ? (
            <button 
              onClick={() => setCurrentTab('admin')} 
              className="bg-pink-500 text-white text-[10px] font-bold px-3 py-1.5 rounded-xl flex items-center gap-1"
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Petugas</span>
            </button>
          ) : (
            <button 
              onClick={() => setLoginModalOpen(true)} 
              className="bg-pink-500 text-white text-[10px] font-bold px-3 py-1.5 rounded-xl"
            >
              Login
            </button>
          )}
        </div>
      </nav>

      {/* MOBILE NAV HELPER (Visible on mobile screens) */}
      <div className="lg:hidden bg-white/70 backdrop-blur border-b border-pink-100 flex overflow-x-auto py-2 px-4 gap-2 text-[10px] font-extrabold uppercase tracking-wide scrollbar-none">
        <button 
          onClick={() => setCurrentTab('home')} 
          className={`px-3 py-1.5 rounded-lg shrink-0 ${currentTab === 'home' ? 'bg-pink-500 text-white' : 'bg-pink-50 text-pink-700'}`}
        >
          Beranda
        </button>
        <button 
          onClick={() => setCurrentTab('program')} 
          className={`px-3 py-1.5 rounded-lg shrink-0 ${currentTab === 'program' ? 'bg-pink-500 text-white' : 'bg-pink-50 text-pink-700'}`}
        >
          Program
        </button>
        <button 
          onClick={() => setCurrentTab('daftar')} 
          className={`px-3 py-1.5 rounded-lg shrink-0 ${currentTab === 'daftar' ? 'bg-pink-500 text-white' : 'bg-pink-50 text-pink-700'}`}
        >
          Daftar Kelayakan
        </button>
        <button 
          onClick={() => setCurrentTab('checker')} 
          className={`px-3 py-1.5 rounded-lg shrink-0 ${currentTab === 'checker' ? 'bg-pink-500 text-white' : 'bg-pink-50 text-pink-700'}`}
        >
          Status NIK
        </button>
        <button 
          onClick={() => setCurrentTab('help')} 
          className={`px-3 py-1.5 rounded-lg shrink-0 ${currentTab === 'help' ? 'bg-pink-500 text-white' : 'bg-pink-50 text-pink-700'}`}
        >
          Aduan Warga
        </button>
        {isAdminLoggedIn && (
          <button 
            onClick={() => setCurrentTab('admin')} 
            className={`px-3 py-1.5 rounded-lg shrink-0 ${currentTab === 'admin' ? 'bg-pink-500 text-white' : 'bg-pink-500/10 text-pink-700 border border-pink-200'}`}
          >
            Panel Verifikasi
          </button>
        )}
      </div>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 max-w-7xl mx-auto w-full p-4 md:p-8 space-y-8">
        
        {/* TAB 1: HOME PAGE */}
        {currentTab === 'home' && (
          <div className="space-y-12">
            
            {/* Hero Banner Section */}
            <section className="bg-white rounded-[2.5rem] p-6 md:p-12 border border-pink-100 flex flex-col lg:flex-row items-center gap-10 shadow-sm relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-pink-100/30 rounded-full filter blur-3xl opacity-60 -mr-20 -mt-20"></div>
              
              <div className="flex-1 space-y-6 text-center lg:text-left">
                <span className="bg-pink-100 text-pink-600 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-widest border border-pink-200 inline-block">
                  Terpercaya & Transparan
                </span>
                <h1 className="text-3xl md:text-5xl font-black text-gray-800 tracking-tight leading-tight">
                  Monitoring Bantuan Sosial Jadi <span className="text-pink-500 relative">Lebih Mudah.</span>
                </h1>
                <p className="text-gray-500 text-sm md:text-base leading-relaxed max-w-xl mx-auto lg:mx-0">
                  Sistem monitoring dan penilaian mandiri untuk mewujudkan penyaluran bantuan sosial yang tepat sasaran, objektif, dan adil bagi seluruh lapisan masyarakat Indonesia.
                </p>
                <div className="flex flex-col sm:flex-row gap-3 justify-center lg:justify-start pt-2">
                  <button 
                    onClick={() => setCurrentTab('daftar')}
                    className="bg-pink-500 text-white px-8 py-4 rounded-2xl font-bold text-xs shadow-lg shadow-pink-500/20 hover:bg-pink-600 transition"
                  >
                    Daftar Kelayakan
                  </button>
                  <button 
                    onClick={() => setCurrentTab('program')}
                    className="border-2 border-pink-500 text-pink-500 px-8 py-4 rounded-2xl font-bold text-xs hover:bg-pink-50 transition"
                  >
                    Lihat Program
                  </button>
                </div>
              </div>

              {/* Graphic illustration placeholder styled beautifully */}
              <div className="w-full lg:w-96 shrink-0 relative">
                <div className="absolute -z-10 top-6 left-6 w-full h-full bg-pink-100 rounded-[2rem] filter blur-xl opacity-60"></div>
                <div className="bg-gradient-to-tr from-pink-500 to-pink-400 p-8 rounded-[2rem] text-white shadow-xl flex flex-col justify-between h-80 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
                  <div>
                    <Heart className="w-12 h-12 text-white fill-white mb-6" />
                    <h3 className="text-lg font-black tracking-tight">Keadilan Penyaluran Bansos</h3>
                    <p className="text-xs text-pink-100 mt-2 leading-relaxed">
                      Komitmen Simple-Bansos menyelaraskan data verifikasi Kependudukan dengan realita kemiskinan di lapangan.
                    </p>
                  </div>
                  <div className="flex items-center justify-between pt-6 border-t border-white/20 text-[10px] font-bold uppercase tracking-wider text-pink-100">
                    <span>DTKS Nasional</span>
                    <span>BEKASI TIMUR</span>
                  </div>
                </div>
              </div>
            </section>

            {/* Core Stats Overview */}
            <section className="space-y-4">
              <h3 className="text-lg font-extrabold text-gray-800 tracking-tight">Status Pengawasan & Alur Distribusi</h3>
              <StatsSection applications={applications} programs={programs} />
            </section>

            {/* Quick NIK search and calculator preview inline */}
            <section className="grid md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <h3 className="text-lg font-extrabold text-gray-800 tracking-tight">Cek Cepat Status Penerimaan</h3>
                <StatusChecker applications={applications} />
              </div>
              <div className="space-y-3">
                <h3 className="text-lg font-extrabold text-gray-800 tracking-tight">Kalkulator Kelayakan Mandiri</h3>
                <EligibilityCalculator />
              </div>
            </section>
          </div>
        )}

        {/* TAB 2: DETAILED PROGRAM INFORMATION */}
        {currentTab === 'program' && (
          <div className="space-y-8">
            <div className="max-w-2xl mx-auto text-center">
              <span className="bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-pink-200">
                Katalog Program Pemerintah
              </span>
              <h2 className="text-2xl font-black text-gray-800 mt-2">Daftar Jenis Bantuan Tersedia</h2>
              <p className="text-xs text-gray-500 mt-1">
                Kenali target sasaran, nominal bantuan, dan sisa alokasi kuota penyaluran bansos aktif untuk periode ini.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              {programs.map((prog) => (
                <div 
                  key={prog.id}
                  className="bg-white p-6 md:p-8 rounded-[2rem] border border-pink-100/50 shadow-sm space-y-6 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="p-3 bg-pink-50 rounded-2xl text-pink-500">
                        {prog.id === 'sembako' && <Boxes className="w-6 h-6" />}
                        {prog.id === 'pendidikan' && <Award className="w-6 h-6" />}
                        {prog.id === 'bpjs' && <Heart className="w-6 h-6" />}
                        {prog.id === 'pkh' && <Users className="w-6 h-6" />}
                      </div>
                      <div>
                        <h3 className="text-base font-extrabold text-gray-800">{prog.name}</h3>
                        <p className="text-xs text-gray-400">{prog.shortDesc}</p>
                      </div>
                    </div>

                    <p className="text-xs text-gray-500 leading-relaxed">{prog.longDesc}</p>

                    <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-50 text-xs">
                      <div>
                        <span className="text-[10px] text-gray-400 block font-semibold uppercase">Sasaran Penerima</span>
                        <span className="font-bold text-gray-700">{prog.target}</span>
                      </div>
                      <div>
                        <span className="text-[10px] text-gray-400 block font-semibold uppercase">Nominal / Manfaat</span>
                        <span className="font-extrabold text-pink-600">{prog.amount}</span>
                      </div>
                    </div>
                  </div>

                  {/* Quota bar */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs font-semibold">
                      <span className="text-gray-400">Kuota Terisi</span>
                      <span className="font-bold text-gray-800">
                        {applications.filter(app => app.statusVerifikasi === 'Disetujui (Penerima Tetap)' && app.jenisBantuan.toLowerCase().includes(prog.name.toLowerCase().split(' ')[0])).length + prog.allocated} / {prog.quota} Warga
                      </span>
                    </div>
                    <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
                      <div 
                        className="bg-pink-500 h-2 rounded-full transition-all duration-500"
                        style={{ 
                          width: `${Math.min(
                            ((applications.filter(app => app.statusVerifikasi === 'Disetujui (Penerima Tetap)' && app.jenisBantuan.toLowerCase().includes(prog.name.toLowerCase().split(' ')[0])).length + prog.allocated) / prog.quota) * 100, 
                            100
                          )}%` 
                        }}
                      />
                    </div>
                    
                    <button 
                      onClick={() => {
                        setFormJenisBantuan(prog.name);
                        setCurrentTab('daftar');
                      }}
                      className="w-full bg-pink-50 hover:bg-pink-100 text-pink-700 font-bold py-3 rounded-2xl text-xs transition border border-pink-100"
                    >
                      Daftar Program Ini
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: REGISTRATION FORM */}
        {currentTab === 'daftar' && (
          <div className="space-y-8">
            <div className="max-w-2xl mx-auto text-center">
              <span className="bg-pink-100 text-pink-600 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest border border-pink-200">
                Pendaftaran Terpadu DTKS
              </span>
              <h2 className="text-2xl font-black text-gray-800 mt-2">Formulir Kelayakan Penerima Bansos</h2>
              <p className="text-xs text-gray-500 mt-1">
                Isi data keluarga Anda dengan lengkap dan jujur. Algoritma penilai kami akan menghitung kriteria awal kelayakan Anda sebelum verifikasi petugas dinas sosial.
              </p>
            </div>

            {registrationSuccess ? (
              <div className="max-w-xl mx-auto bg-white p-8 rounded-[2.5rem] border border-pink-100 shadow-sm text-center space-y-6">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto shadow-inner">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <div className="space-y-2">
                  <h3 className="text-lg font-bold text-gray-800">Pendaftaran Berhasil Dikirim</h3>
                  <p className="text-xs text-gray-500 px-4">
                    Data diri Anda telah tersimpan ke dalam database Simple-Bansos. Nomor ID Pendaftaran Anda adalah:
                  </p>
                  <p className="text-sm font-bold font-mono text-pink-600 bg-pink-50 py-1.5 px-4 rounded-xl border border-pink-100 inline-block">
                    {lastRegisteredId}
                  </p>
                </div>

                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 space-y-2 text-left">
                  <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider block">Skor Evaluasi Kelayakan Otomatis</span>
                  <div className="flex justify-between items-center">
                    <span className="text-xs font-bold text-gray-700">Skor Kriteria:</span>
                    <span className="text-sm font-extrabold text-pink-600">{lastRegisteredScore} / 100 Poin</span>
                  </div>
                  <div className="flex justify-between items-center text-xs">
                    <span className="font-bold text-gray-700">Status Awal:</span>
                    <span className={`font-extrabold ${lastRegisteredScore >= 60 ? 'text-emerald-600' : 'text-amber-600'}`}>
                      {lastRegisteredScore >= 60 ? 'Lolos Kriteria Awal' : 'Antrean Khusus'}
                    </span>
                  </div>
                  <p className="text-[10px] text-gray-400 mt-2 border-t border-gray-100 pt-2">
                    *Gunakan menu "Cek Status NIK" di bagian atas untuk melacak progres verifikasi data ini secara langsung.
                  </p>
                </div>

                <div className="flex gap-2">
                  <button
                    onClick={() => setCurrentTab('checker')}
                    className="flex-1 bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 rounded-2xl text-xs transition shadow-md"
                  >
                    Cek Status Penyaluran
                  </button>
                  <button
                    onClick={handleResetForm}
                    className="bg-white hover:bg-slate-50 text-gray-700 font-bold py-3 px-5 rounded-2xl text-xs transition border border-gray-200"
                  >
                    Daftar Baru
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                
                {/* Form column */}
                <div className="lg:col-span-7 bg-white rounded-[2rem] border border-pink-100/50 shadow-sm p-6 md:p-8 space-y-6">
                  <div className="flex items-center gap-2 border-b border-gray-50 pb-4">
                    <div className="p-2 bg-pink-50 text-pink-500 rounded-xl">
                      <PlusCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <h3 className="text-base font-bold text-gray-800">Lengkapi Berkas Anda</h3>
                      <p className="text-[11px] text-gray-400">Harap isi sesuai dengan KTP dan Kartu Keluarga asli</p>
                    </div>
                  </div>

                  <form onSubmit={handleRegisterFormSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-wider mb-1.5">Nama Lengkap Sesuai KTP</label>
                        <input
                          type="text"
                          required
                          placeholder="Andi Wijaya"
                          value={formNama}
                          onChange={(e) => setFormNama(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-pink-400 text-xs transition"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-wider mb-1.5">Nomor NIK KTP (16 Digit)</label>
                        <input
                          type="number"
                          required
                          placeholder="327501xxxxxxxxxx"
                          value={formNik}
                          onChange={(e) => setFormNik(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-pink-400 text-xs transition"
                        />
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-wider mb-1.5">Nomor Kartu Keluarga (KK)</label>
                        <input
                          type="number"
                          placeholder="327501xxxxxxxxxx"
                          value={formKK}
                          onChange={(e) => setFormKK(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-pink-400 text-xs transition"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-wider mb-1.5">Pilih Program Bansos</label>
                        <select
                          value={formJenisBantuan}
                          onChange={(e) => setFormJenisBantuan(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-pink-400 text-xs font-semibold text-gray-700 transition"
                        >
                          <option>Bansos Sembako</option>
                          <option>BLT Pendidikan</option>
                          <option>BPJS Kesehatan (PBI)</option>
                          <option>PKH (Program Keluarga Harapan)</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-3 gap-4 border-t border-dashed border-gray-100 pt-4">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-wider mb-1.5">Penghasilan / Bulan</label>
                        <input
                          type="number"
                          required
                          placeholder="Isi angka saja (contoh: 1200000)"
                          value={formGaji}
                          onChange={(e) => setFormGaji(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-pink-400 text-xs transition"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-wider mb-1.5">Jumlah Tanggungan</label>
                        <select
                          value={formTanggungan}
                          onChange={(e) => setFormTanggungan(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-pink-400 text-xs transition font-semibold text-gray-700"
                        >
                          <option value="0">Tidak Ada</option>
                          <option value="1">1 Orang</option>
                          <option value="2">2 Orang</option>
                          <option value="3">3 Orang</option>
                          <option value="4">4 Orang atau lebih</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-wider mb-1.5">Pekerjaan Utama</label>
                        <select
                          value={formPekerjaan}
                          onChange={(e) => setFormPekerjaan(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-pink-400 text-xs transition font-semibold text-gray-700"
                        >
                          <option>Tidak Bekerja</option>
                          <option>Buruh</option>
                          <option>Karyawan Swasta</option>
                          <option>PNS/TNI/Polri</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 border-t border-dashed border-gray-100 pt-4">
                      <div>
                        <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-wider mb-1.5">Kecamatan</label>
                        <input
                          type="text"
                          required
                          placeholder="Contoh: Bekasi Timur"
                          value={formKecamatan}
                          onChange={(e) => setFormKecamatan(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-pink-400 text-xs transition"
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-wider mb-1.5">Kelurahan</label>
                        <input
                          type="text"
                          required
                          placeholder="Contoh: Duren Jaya"
                          value={formKelurahan}
                          onChange={(e) => setFormKelurahan(e.target.value)}
                          className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-pink-400 text-xs transition"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-bold text-gray-600 uppercase tracking-wider mb-1.5">Alamat Jalan Lengkap & RT/RW</label>
                      <textarea
                        required
                        rows={2}
                        placeholder="Contoh: Jl. Anggrek No. 25, RT 01/RW 04"
                        value={formAlamat}
                        onChange={(e) => setFormAlamat(e.target.value)}
                        className="w-full border border-gray-200 rounded-xl p-3.5 text-xs outline-none focus:ring-2 focus:ring-pink-400 transition"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmittingForm}
                      className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-pink-500/10 hover:shadow-pink-500/25 transition flex items-center justify-center gap-1.5 text-xs uppercase tracking-wide transform hover:-translate-y-0.5"
                    >
                      {isSubmittingForm ? (
                        <span>Mengirim Berkas Evaluasi...</span>
                      ) : (
                        <span>Kirim & Cek Kelayakan Otomatis</span>
                      )}
                    </button>
                  </form>
                </div>

                {/* Score guide sidebar inside Form screen */}
                <div className="lg:col-span-5 space-y-6">
                  {/* Dynamic calculation live preview panel */}
                  <div className="bg-pink-900 text-white p-6 rounded-[2rem] shadow-xl border border-pink-800">
                    <h3 className="text-base font-bold flex items-center gap-2">
                      <Sliders className="w-5 h-5 text-pink-300" />
                      <span>Live Preview Kelayakan</span>
                    </h3>
                    <p className="text-[11px] text-pink-200 mt-1 leading-relaxed">
                      Skor kelayakan sementara untuk isian formulir di sebelah kiri:
                    </p>

                    {/* Show simple live preview state based on input form */}
                    <div className="mt-6 flex flex-col items-center p-4 bg-pink-950/40 rounded-2xl text-center">
                      <span className="text-[9px] font-bold text-pink-300 uppercase tracking-wider block mb-1">Skor Kriteria Sementara</span>
                      <div className="text-4xl font-extrabold text-pink-200">
                        {(() => {
                          const g = Number(formGaji) || 0;
                          const t = Number(formTanggungan) || 0;
                          const p = formPekerjaan;
                          if (p === 'PNS/TNI/Polri') return 0;
                          let s = 0;
                          if (g <= 1000000) s += 50;
                          else if (g <= 2000000) s += 35;
                          else if (g <= 3000000) s += 15;

                          if (t >= 4) s += 30;
                          else if (t >= 2) s += 20;
                          else if (t === 1) s += 10;

                          if (p === 'Tidak Bekerja') s += 20;
                          else if (p === 'Buruh') s += 15;
                          else if (p === 'Karyawan Swasta') s += 5;
                          return s;
                        })()}
                        <span className="text-xs font-semibold text-pink-400 ml-1">/ 100 Poin</span>
                      </div>

                      {/* Status badge and text */}
                      <div className="mt-4 text-xs font-extrabold text-pink-300">
                        {(() => {
                          const g = Number(formGaji) || 0;
                          const t = Number(formTanggungan) || 0;
                          const p = formPekerjaan;
                          if (p === 'PNS/TNI/Polri') return 'TIDAK LAYAK (Aparatur)';
                          let s = 0;
                          if (g <= 1000000) s += 50;
                          else if (g <= 2000000) s += 35;
                          else if (g <= 3000000) s += 15;

                          if (t >= 4) s += 30;
                          else if (t >= 2) s += 20;
                          else if (t === 1) s += 10;

                          if (p === 'Tidak Bekerja') s += 20;
                          else if (p === 'Buruh') s += 15;
                          else if (p === 'Karyawan Swasta') s += 5;

                          if (s >= 60) return '✓ LOLOS KRITERIA AWAL';
                          return '⚠ ANTREAN KHUSUS / CADANGAN';
                        })()}
                      </div>
                    </div>

                    <div className="mt-6 space-y-3.5 text-[11px] text-pink-200">
                      <div className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-pink-400 rounded-full mt-1.5 shrink-0"></span>
                        <p><strong>Desil 1-2</strong> otomatis diproses verifikasi berkas tanpa syarat tambahan.</p>
                      </div>
                      <div className="flex items-start gap-2">
                        <span className="w-1.5 h-1.5 bg-pink-400 rounded-full mt-1.5 shrink-0"></span>
                        <p>Pastikan isian alamat lengkap RT/RW guna kelancaran penemuan domisili saat survei.</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-[2rem] border border-pink-100 shadow-sm space-y-3">
                    <h4 className="text-xs font-bold text-gray-800 uppercase tracking-wider flex items-center gap-1.5">
                      <AlertCircle className="w-4 h-4 text-pink-500" />
                      <span>Keamanan Berkas</span>
                    </h4>
                    <p className="text-[11px] text-gray-500 leading-relaxed">
                      Sistem ini diawasi ketat oleh Komite Pengawasan Kebijakan Sosial. Memberikan keterangan palsu demi kelayakan bansos melanggar ketentuan hukum dan data Anda dapat diblokir dari antrean DTKS Pusat.
                    </p>
                  </div>
                </div>

              </div>
            )}
          </div>
        )}

        {/* TAB 4: STATUS NIK CHECKER */}
        {currentTab === 'checker' && (
          <div className="space-y-4">
            <StatusChecker applications={applications} />
          </div>
        )}

        {/* TAB 5: FAQ & REPORT CENTRE */}
        {currentTab === 'help' && (
          <div className="space-y-4">
            <HelpCenter />
          </div>
        )}

        {/* TAB 6: OFFICER VERIFICATION DASHBOARD */}
        {currentTab === 'admin' && (
          <div className="space-y-4">
            {isAdminLoggedIn ? (
              <AdminDashboard 
                applications={applications} 
                programs={programs} 
                onUpdateStatus={handleUpdateStatus}
                onAddApplication={handleAddApplication}
                onResetDatabase={handleResetDatabase}
                onDeleteApplication={handleDeleteApplication}
              />
            ) : (
              <div className="max-w-md mx-auto bg-white p-8 rounded-[2.5rem] border border-pink-100 shadow-sm text-center">
                <ShieldAlert className="w-12 h-12 text-pink-500 mx-auto mb-4" />
                <h3 className="text-base font-bold">Akses Terbatas Petugas</h3>
                <p className="text-xs text-gray-400 mt-1 mb-4">
                  Silakan masuk menggunakan tombol login petugas di navigasi atas terlebih dahulu.
                </p>
                <button 
                  onClick={() => setLoginModalOpen(true)}
                  className="bg-pink-500 hover:bg-pink-600 text-white font-bold py-2 px-5 rounded-full text-xs shadow-md"
                >
                  Buka Form Login
                </button>
              </div>
            )}
          </div>
        )}

      </main>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white py-12 px-6 md:px-12 mt-16 border-t border-gray-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="bg-pink-500 p-1.5 rounded-lg text-white">
                <Heart className="w-4 h-4 fill-white text-white" />
              </div>
              <span className="text-lg font-black tracking-tighter">SIMPLE-BANSOS</span>
            </div>
            <p className="text-gray-400 text-xs max-w-sm leading-relaxed">
              Sistem Portal Terintegrasi untuk pemantauan, verifikasi, dan pendaftaran mandiri jaminan bantuan sosial masyarakat Indonesia secara adil dan merata.
            </p>
          </div>
          <div className="flex gap-4 text-sm text-gray-400">
            <button onClick={() => setCurrentTab('home')} className="hover:text-pink-400 transition">Beranda</button>
            <span>•</span>
            <button onClick={() => setCurrentTab('program')} className="hover:text-pink-400 transition">Program</button>
            <span>•</span>
            <button onClick={() => setCurrentTab('daftar')} className="hover:text-pink-400 transition">Daftar</button>
            <span>•</span>
            <button onClick={() => setCurrentTab('checker')} className="hover:text-pink-400 transition">Status NIK</button>
          </div>
        </div>
        <div className="max-w-7xl mx-auto border-t border-gray-800 mt-8 pt-6 text-center text-gray-500 text-[10px] flex flex-col sm:flex-row justify-between items-center gap-2">
          <span>&copy; 2026 SIMPLE-BANSOS. Dinas Sosial Terintegrasi. All Rights Reserved.</span>
          <span className="text-pink-500/80 font-bold uppercase tracking-wider bg-pink-950/20 px-2 py-0.5 rounded">Versi 2.4.0-Stable</span>
        </div>
      </footer>

      {/* OFFICER LOGIN MODAL */}
      {loginModalOpen && (
        <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-[2.5rem] p-6 md:p-8 max-w-sm w-full shadow-2xl border border-pink-100 transform transition-all space-y-6">
            <div className="flex justify-between items-center pb-3 border-b border-gray-50">
              <div className="flex items-center gap-2">
                <div className="p-1.5 bg-pink-500 text-white rounded-lg">
                  <ShieldAlert className="w-4 h-4" />
                </div>
                <h3 className="text-base font-bold text-gray-800">Login Petugas</h3>
              </div>
              <button 
                onClick={() => {
                  setLoginModalOpen(false);
                  setLoginError('');
                }} 
                className="text-gray-400 hover:text-gray-600 text-lg font-bold p-1"
              >
                &times;
              </button>
            </div>

            {loginError && (
              <div className="p-3 bg-red-50 text-red-700 text-xs rounded-xl border border-red-100 flex items-center gap-1.5 font-medium">
                <AlertCircle className="w-4 h-4 shrink-0 text-red-500" />
                <span>{loginError}</span>
              </div>
            )}

            <form className="space-y-4" onSubmit={handleLoginSubmit}>
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Username Petugas</label>
                <input
                  type="text"
                  required
                  placeholder="Isi 'admin'"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-pink-400 text-xs transition bg-slate-50 focus:bg-white"
                />
              </div>
              <div>
                <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Sandi Autentikasi</label>
                <input
                  type="password"
                  required
                  placeholder="Isi 'admin123'"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 outline-none focus:ring-2 focus:ring-pink-400 text-xs transition bg-slate-50 focus:bg-white"
                />
              </div>

              <div className="p-3 bg-pink-50/50 rounded-xl border border-pink-100/50 text-[10px] text-pink-700 space-y-1">
                <p className="font-bold">Kredensial Demo Pengujian:</p>
                <p>Username: <code className="font-mono bg-white px-1 py-0.5 rounded border">admin</code></p>
                <p>Sandi: <code className="font-mono bg-white px-1 py-0.5 rounded border">admin123</code></p>
              </div>

              <button
                type="submit"
                className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 rounded-xl shadow-lg hover:shadow-pink-500/25 transition text-xs uppercase tracking-wide"
              >
                Masuk ke Dashboard
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}
