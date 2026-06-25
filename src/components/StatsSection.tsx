import React, { useState } from 'react';
import { 
  Users, 
  CheckCircle, 
  XCircle, 
  Clock, 
  Wallet, 
  HelpCircle, 
  TrendingUp, 
  Layers, 
  Calendar,
  Sparkles
} from 'lucide-react';
import { BansosApplication, BansosType } from '../types';

interface StatsSectionProps {
  applications: BansosApplication[];
  programs: BansosType[];
}

export default function StatsSection({ applications, programs }: StatsSectionProps) {
  const [hoveredBar, setHoveredBar] = useState<string | null>(null);

  // Calculate statistics
  const totalRegistered = applications.length;
  const totalApproved = applications.filter(app => app.statusVerifikasi === 'Disetujui (Penerima Tetap)').length;
  const totalRejected = applications.filter(app => app.statusVerifikasi === 'Ditolak (Tidak Layak)').length;
  const totalPending = applications.filter(app => app.statusVerifikasi === 'Menunggu Verifikasi').length;
  const totalSurvey = applications.filter(app => app.statusVerifikasi === 'Butuh Survei Lapangan').length;

  // Calculate estimated distributed budget
  // Sembako = 200,000 / month, BLT = 1,000,000 / year (say 1,000,000 flat), BPJS = 42,000 / month (say 500,000 flat), PKH = 3,000,000 (say 1,500,000 avg)
  const calculateBudget = () => {
    let budget = 0;
    applications.filter(app => app.statusVerifikasi === 'Disetujui (Penerima Tetap)').forEach(app => {
      if (app.jenisBantuan.includes('Sembako')) budget += 2400000; // Rp 200rb * 12 bln
      else if (app.jenisBantuan.includes('Pendidikan')) budget += 1000000;
      else if (app.jenisBantuan.includes('BPJS')) budget += 504000; // Rp 42rb * 12 bln
      else if (app.jenisBantuan.includes('PKH')) budget += 2000000;
      else budget += 1000000;
    });
    return budget;
  };

  const budgetAllocated = calculateBudget();

  // Group applications by Program
  const programCounts = programs.map(prog => {
    const count = applications.filter(app => app.jenisBantuan.toLowerCase().includes(prog.name.toLowerCase()) || prog.name.toLowerCase().includes(app.jenisBantuan.toLowerCase())).length;
    const approvedCount = applications.filter(app => 
      (app.jenisBantuan.toLowerCase().includes(prog.name.toLowerCase()) || prog.name.toLowerCase().includes(app.jenisBantuan.toLowerCase())) &&
      app.statusVerifikasi === 'Disetujui (Penerima Tetap)'
    ).length;
    return {
      name: prog.name,
      short: prog.shortDesc,
      count,
      approvedCount,
      quota: prog.quota,
      allocated: prog.allocated + approvedCount
    };
  });

  const formatter = new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    maximumFractionDigits: 0
  });

  return (
    <div className="space-y-8">
      {/* Metrics Row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
        {/* Total Pendaftar */}
        <div className="bg-white p-5 rounded-3xl border border-pink-100/50 shadow-sm relative overflow-hidden group hover:shadow-md transition">
          <div className="absolute -right-4 -bottom-4 text-pink-50 opacity-40 group-hover:scale-110 transition duration-300">
            <Users className="w-24 h-24 stroke-1" />
          </div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Total Pendaftar</span>
            <div className="p-2 rounded-2xl bg-pink-50 text-pink-500">
              <Users className="w-5 h-5" />
            </div>
          </div>
          <div className="relative z-10">
            <p className="text-2xl md:text-3xl font-bold text-gray-800">{totalRegistered}</p>
            <p className="text-xs text-pink-600 mt-1 flex items-center gap-1 font-medium">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Real-time Update</span>
            </p>
          </div>
        </div>

        {/* Total Disetujui */}
        <div className="bg-white p-5 rounded-3xl border border-pink-100/50 shadow-sm relative overflow-hidden group hover:shadow-md transition">
          <div className="absolute -right-4 -bottom-4 text-emerald-50 opacity-40 group-hover:scale-110 transition duration-300">
            <CheckCircle className="w-24 h-24 stroke-1" />
          </div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Disetujui</span>
            <div className="p-2 rounded-2xl bg-emerald-50 text-emerald-600">
              <CheckCircle className="w-5 h-5" />
            </div>
          </div>
          <div className="relative z-10">
            <p className="text-2xl md:text-3xl font-bold text-gray-800">{totalApproved}</p>
            <p className="text-xs text-emerald-600 mt-1 font-medium flex items-center gap-1">
              <Sparkles className="w-3 h-3" />
              <span>{totalRegistered > 0 ? ((totalApproved / totalRegistered) * 100).toFixed(0) : 0}% Kelayakan</span>
            </p>
          </div>
        </div>

        {/* Menunggu Verifikasi */}
        <div className="bg-white p-5 rounded-3xl border border-pink-100/50 shadow-sm relative overflow-hidden group hover:shadow-md transition">
          <div className="absolute -right-4 -bottom-4 text-amber-50 opacity-40 group-hover:scale-110 transition duration-300">
            <Clock className="w-24 h-24 stroke-1" />
          </div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Menunggu</span>
            <div className="p-2 rounded-2xl bg-amber-50 text-amber-600">
              <Clock className="w-5 h-5" />
            </div>
          </div>
          <div className="relative z-10">
            <p className="text-2xl md:text-3xl font-bold text-gray-800">{totalPending}</p>
            <p className="text-xs text-amber-600 mt-1 font-medium">
              {totalSurvey} butuh survei lapangan
            </p>
          </div>
        </div>

        {/* Anggaran Tersalurkan */}
        <div className="bg-white p-5 rounded-3xl border border-pink-100/50 shadow-sm relative overflow-hidden group hover:shadow-md transition">
          <div className="absolute -right-4 -bottom-4 text-pink-50 opacity-40 group-hover:scale-110 transition duration-300">
            <Wallet className="w-24 h-24 stroke-1" />
          </div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Est. Dana Salur</span>
            <div className="p-2 rounded-2xl bg-pink-100/50 text-pink-700">
              <Wallet className="w-5 h-5" />
            </div>
          </div>
          <div className="relative z-10">
            <p className="text-lg md:text-2xl font-bold text-pink-600 truncate">{formatter.format(budgetAllocated)}</p>
            <p className="text-xs text-gray-400 mt-1">Estimasi pengeluaran per tahun</p>
          </div>
        </div>
      </div>

      {/* Visual Analytics */}
      <div className="grid md:grid-cols-12 gap-6">
        {/* Custom Bar Chart Card */}
        <div className="md:col-span-7 bg-white p-6 md:p-8 rounded-[2rem] border border-pink-100/50 shadow-sm">
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-2 mb-6">
            <div>
              <h3 className="text-lg font-bold text-gray-800">Distribusi Pendaftar per Program</h3>
              <p className="text-xs text-gray-500">Jumlah pendaftar aktif berdasarkan jenis bantuan sosial</p>
            </div>
            <span className="self-start sm:self-center bg-pink-50 text-pink-600 px-3 py-1 rounded-full text-xs font-semibold flex items-center gap-1">
              <Calendar className="w-3 h-3" />
              <span>Juni 2026</span>
            </span>
          </div>

          {/* Interactive Chart Visualizer */}
          <div className="h-64 flex items-end gap-4 md:gap-8 pt-6 border-b border-gray-100 px-4">
            {programCounts.map((prog, idx) => {
              // Find max count to scale
              const maxVal = Math.max(...programCounts.map(p => p.count), 1);
              const heightPct = (prog.count / maxVal) * 80 + 10; // minimum 10% height

              return (
                <div 
                  key={idx} 
                  className="flex-1 flex flex-col items-center group cursor-pointer relative h-full justify-end"
                  onMouseEnter={() => setHoveredBar(prog.name)}
                  onMouseLeave={() => setHoveredBar(null)}
                >
                  {/* Tooltip */}
                  <div className={`absolute -top-12 z-20 bg-gray-900 text-white text-xs px-3 py-2 rounded-xl shadow-lg transition duration-200 pointer-events-none flex flex-col items-center ${
                    hoveredBar === prog.name ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
                  }`}>
                    <span className="font-semibold whitespace-nowrap">{prog.name}</span>
                    <span className="text-pink-300 text-[10px] whitespace-nowrap mt-0.5">{prog.count} Pendaftar ({prog.approvedCount} Disetujui)</span>
                    <div className="w-2.5 h-2.5 bg-gray-900 rotate-45 -mb-1 mt-1"></div>
                  </div>

                  {/* Main bar background track */}
                  <div className="w-full bg-pink-50/50 rounded-t-2xl h-full flex items-end overflow-hidden border border-pink-100/10 group-hover:bg-pink-50 transition">
                    {/* Approved Fill */}
                    <div 
                      className="w-full bg-pink-400 rounded-t-xl transition-all duration-500" 
                      style={{ height: `${heightPct}%` }}
                    >
                      {/* Nested segment for approved portion */}
                      <div 
                        className="bg-gradient-to-t from-pink-600 to-pink-500 w-full rounded-t-xl"
                        style={{ height: `${prog.count > 0 ? (prog.approvedCount / prog.count) * 100 : 0}%` }}
                      />
                    </div>
                  </div>

                  <span className="text-[10px] md:text-xs text-gray-500 font-semibold mt-3 truncate w-full text-center group-hover:text-pink-600 transition">
                    {prog.name.split(' ')[0]} {prog.name.split(' ')[1] || ''}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex gap-4 justify-center mt-4 text-[10px] md:text-xs text-gray-500">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 bg-pink-200 rounded-full inline-block"></span>
              <span>Menunggu / Survei</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 bg-pink-600 rounded-full inline-block"></span>
              <span>Disetujui</span>
            </div>
          </div>
        </div>

        {/* Right Info: DTKS Desil Category */}
        <div className="md:col-span-5 bg-pink-900 text-white p-6 md:p-8 rounded-[2rem] shadow-xl relative overflow-hidden flex flex-col justify-between">
          <div className="absolute top-0 right-0 w-48 h-48 bg-pink-800 rounded-full filter blur-3xl opacity-50 -mr-10 -mt-10"></div>
          
          <div>
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold">Kategori Kebutuhan DTKS</h3>
              <div className="p-2 rounded-2xl bg-white/10 backdrop-blur text-pink-300">
                <Layers className="w-5 h-5" />
              </div>
            </div>

            <p className="text-xs text-pink-200 leading-relaxed mb-6">
              Data Terpadu Kesejahteraan Sosial (DTKS) membagi desil kemiskinan menjadi beberapa tingkatan sasaran bansos:
            </p>

            <div className="space-y-4">
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-pink-200">Desil 1 (Sangat Miskin)</span>
                  <span className="font-bold text-white">95% Kelayakan</span>
                </div>
                <div className="w-full bg-pink-950 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-pink-400 h-1.5 rounded-full" style={{ width: '95%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-pink-200">Desil 2 (Miskin)</span>
                  <span className="font-bold text-white">75% Kelayakan</span>
                </div>
                <div className="w-full bg-pink-950 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-pink-400 h-1.5 rounded-full" style={{ width: '75%' }}></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-pink-200">Desil 3 (Hampir Miskin)</span>
                  <span className="font-bold text-white">45% Kelayakan</span>
                </div>
                <div className="w-full bg-pink-950 rounded-full h-1.5 overflow-hidden">
                  <div className="bg-pink-400 h-1.5 rounded-full" style={{ width: '45%' }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-4 border-t border-white/10 flex items-center gap-3">
            <div className="p-2 rounded-xl bg-pink-800 text-pink-200">
              <HelpCircle className="w-4 h-4" />
            </div>
            <p className="text-[10px] text-pink-100 leading-relaxed">
              *Desil 1-2 diprioritaskan otomatis untuk BPNT (Sembako) dan PKH. Desil 3 didorong masuk kuota cadangan atau antrean khusus.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
