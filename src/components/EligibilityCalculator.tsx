import React, { useState, useEffect } from 'react';
import { 
  Calculator, 
  HelpCircle, 
  CheckCircle2, 
  AlertTriangle, 
  XCircle, 
  Sparkles,
  Info
} from 'lucide-react';

export default function EligibilityCalculator() {
  const [gaji, setGaji] = useState<number>(1500000);
  const [tanggungan, setTanggungan] = useState<number>(3);
  const [pekerjaan, setPekerjaan] = useState<string>('Buruh');
  const [score, setScore] = useState<number>(0);
  const [status, setStatus] = useState<{
    label: string;
    colorClass: string;
    bgClass: string;
    borderClass: string;
    icon: React.ReactNode;
    desc: string;
  }>({
    label: 'Menghitung...',
    colorClass: 'text-gray-500',
    bgClass: 'bg-gray-50',
    borderClass: 'border-gray-200',
    icon: <Info className="w-5 h-5 text-gray-500" />,
    desc: ''
  });

  // Calculate score in real-time
  useEffect(() => {
    let currentScore = 0;

    // 1. Gaji
    if (gaji <= 1000000) currentScore += 50;
    else if (gaji <= 2000000) currentScore += 35;
    else if (gaji <= 3000000) currentScore += 15;
    else currentScore += 0;

    // 2. Tanggungan
    if (tanggungan >= 4) currentScore += 30;
    else if (tanggungan >= 2) currentScore += 20;
    else if (tanggungan === 1) currentScore += 10;
    else currentScore += 0;

    // 3. Pekerjaan
    if (pekerjaan === 'Tidak Bekerja') currentScore += 20;
    else if (pekerjaan === 'Buruh') currentScore += 15;
    else if (pekerjaan === 'Karyawan Swasta') currentScore += 5;
    else currentScore += 0;

    // Hard constraint: PNS/TNI/Polri cannot receive bansos
    if (pekerjaan === 'PNS/TNI/Polri') {
      currentScore = 0;
    }

    setScore(currentScore);

    // Determine Status
    if (pekerjaan === 'PNS/TNI/Polri') {
      setStatus({
        label: 'TIDAK LAYAK (Aparatur Negara)',
        colorClass: 'text-red-700',
        bgClass: 'bg-red-50',
        borderClass: 'border-red-200',
        icon: <XCircle className="w-5 h-5 text-red-600" />,
        desc: 'Undang-undang melarang PNS, TNI, POLRI, dan pejabat negara untuk menerima bantuan sosial jenis apa pun.'
      });
    } else if (currentScore >= 60) {
      setStatus({
        label: 'LOLOS KRITERIA AWAL',
        colorClass: 'text-emerald-700',
        bgClass: 'bg-emerald-50',
        borderClass: 'border-emerald-200',
        icon: <CheckCircle2 className="w-5 h-5 text-emerald-600" />,
        desc: 'Profil Anda memenuhi syarat prioritas utama. Sangat direkomendasikan untuk segera mendaftarkan diri pada program Bansos Sembako atau PKH.'
      });
    } else if (currentScore >= 40) {
      setStatus({
        label: 'ANTREAN KHUSUS',
        colorClass: 'text-amber-700',
        bgClass: 'bg-amber-50',
        borderClass: 'border-amber-200',
        icon: <AlertTriangle className="w-5 h-5 text-amber-600" />,
        desc: 'Profil Anda masuk dalam kelompok rentan bersyarat. Verifikasi berkas tambahan dan survei lapangan sangat menentukan kelayakan Anda.'
      });
    } else {
      setStatus({
        label: 'DI LUAR PRIORITAS UTAMA',
        colorClass: 'text-gray-700',
        bgClass: 'bg-gray-100',
        borderClass: 'border-gray-200',
        icon: <XCircle className="w-5 h-5 text-gray-600" />,
        desc: 'Tingkat kemandirian ekonomi Anda dinilai cukup memadai dibandingkan kelompok prioritas tinggi desil 1-2 DTKS.'
      });
    }
  }, [gaji, tanggungan, pekerjaan]);

  const formatRupiah = (val: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0
    }).format(val);
  };

  return (
    <div className="bg-white p-6 md:p-8 rounded-[2rem] border border-pink-100/50 shadow-sm relative overflow-hidden">
      {/* Decorative gradient */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-pink-100/50 rounded-full blur-3xl -mr-8 -mt-8"></div>
      
      <div className="flex items-center gap-3 mb-6">
        <div className="p-2.5 rounded-2xl bg-pink-500 text-white shadow-md shadow-pink-500/20">
          <Calculator className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-lg font-bold text-gray-800">Simulasi & Kalkulator Kelayakan</h3>
          <p className="text-xs text-gray-500">Hitung perkiraan kelayakan sebelum Anda mengisi formulir resmi</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Sliders and Controls */}
        <div className="space-y-6">
          {/* Gaji slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <label className="text-xs font-bold text-gray-700 uppercase tracking-wide">Penghasilan Bulanan</label>
              <span className="text-sm font-bold text-pink-600 bg-pink-50 px-2 py-0.5 rounded-lg border border-pink-100">
                {formatRupiah(gaji)}
              </span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="5000000" 
              step="100000"
              value={gaji} 
              onChange={(e) => setGaji(Number(e.target.value))}
              className="w-full accent-pink-500 h-1.5 bg-gray-100 rounded-lg cursor-pointer"
            />
            <div className="flex justify-between text-[10px] text-gray-400 mt-1 font-medium">
              <span>Rp 0</span>
              <span>Rp 2.5 Jt (Batas)</span>
              <span>Rp 5 Jt</span>
            </div>
          </div>

          {/* Tanggungan counter */}
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-2">Jumlah Tanggungan Keluarga</label>
            <div className="flex items-center gap-2">
              {[0, 1, 2, 3, 4, 5].map((num) => (
                <button
                  key={num}
                  type="button"
                  onClick={() => setTanggungan(num)}
                  className={`flex-1 py-2.5 rounded-xl font-bold text-sm transition border ${
                    tanggungan === num 
                      ? 'bg-pink-500 border-pink-500 text-white shadow-md shadow-pink-500/10' 
                      : 'bg-white hover:bg-gray-50 text-gray-700 border-gray-200'
                  }`}
                >
                  {num === 5 ? '5+' : num}
                </button>
              ))}
            </div>
          </div>

          {/* Pekerjaan select */}
          <div>
            <label className="block text-xs font-bold text-gray-700 uppercase tracking-wide mb-2">Pekerjaan Utama Kepala Keluarga</label>
            <div className="grid grid-cols-2 gap-2">
              {['Tidak Bekerja', 'Buruh', 'Karyawan Swasta', 'PNS/TNI/Polri'].map((job) => (
                <button
                  key={job}
                  type="button"
                  onClick={() => setPekerjaan(job)}
                  className={`py-3 px-3 rounded-xl font-semibold text-xs text-left transition border flex items-center justify-between ${
                    pekerjaan === job 
                      ? 'bg-pink-50 border-pink-300 text-pink-700 font-bold' 
                      : 'bg-white hover:bg-gray-50 text-gray-600 border-gray-200'
                  }`}
                >
                  <span>{job}</span>
                  {pekerjaan === job && <span className="w-1.5 h-1.5 bg-pink-500 rounded-full"></span>}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic score and recommendation summary */}
        <div className="flex flex-col justify-between">
          <div className="bg-gradient-to-br from-pink-50/50 to-white p-6 rounded-3xl border border-pink-100/50 flex flex-col items-center justify-center text-center">
            <span className="text-[10px] font-bold text-pink-600 uppercase tracking-widest bg-pink-50 px-3 py-1 rounded-full mb-3 border border-pink-100">
              Skor Kelayakan Otomatis
            </span>
            <div className="relative flex items-center justify-center mb-2">
              <svg className="w-28 h-28 transform -rotate-90">
                {/* Track circle */}
                <circle cx="56" cy="56" r="48" stroke="#fce4ec" strokeWidth="8" fill="transparent" />
                {/* Fill circle */}
                <circle 
                  cx="56" 
                  cy="56" 
                  r="48" 
                  stroke="#e91e63" 
                  strokeWidth="8" 
                  fill="transparent" 
                  strokeDasharray={2 * Math.PI * 48}
                  strokeDashoffset={2 * Math.PI * 48 * (1 - score / 100)}
                  strokeLinecap="round"
                  className="transition-all duration-500 ease-out"
                />
              </svg>
              <div className="absolute flex flex-col items-center">
                <span className="text-3xl font-extrabold text-gray-800">{score}</span>
                <span className="text-[10px] font-semibold text-gray-400">Poin</span>
              </div>
            </div>

            {/* Status box */}
            <div className={`w-full py-3 px-4 rounded-2xl border ${status.bgClass} ${status.borderClass} flex items-center justify-center gap-2 mt-2`}>
              {status.icon}
              <span className={`text-xs font-extrabold ${status.colorClass} tracking-wide`}>
                {status.label}
              </span>
            </div>
          </div>

          <div className="mt-4 p-4 bg-gray-50 rounded-2xl border border-gray-100 flex gap-3">
            <div className="p-1 rounded-lg bg-pink-100 text-pink-600 self-start">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="text-[11px] font-bold text-gray-700">Rekomendasi Penilai:</p>
              <p className="text-[11px] text-gray-500 leading-relaxed mt-0.5">{status.desc}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
