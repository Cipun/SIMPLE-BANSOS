import React, { useState } from 'react';
import { 
  Search, 
  HelpCircle, 
  MessageSquare, 
  Send, 
  Sparkles, 
  Mail, 
  MapPin, 
  Phone,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  RefreshCw
} from 'lucide-react';
import { FAQ_ITEMS } from '../initialData';
import { FAQItem } from '../types';

export default function HelpCenter() {
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  // Complaint Form states
  const [fullName, setFullName] = useState<string>('');
  const [nik, setNik] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [message, setMessage] = useState<string>('');
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [submitting, setSubmitting] = useState<boolean>(false);

  // Filter FAQs based on search & category
  const filteredFAQs = FAQ_ITEMS.filter(item => {
    const matchQuery = item.question.toLowerCase().includes(searchQuery.toLowerCase()) || 
                       item.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchCategory = selectedCategory === 'all' || item.category === selectedCategory;
    return matchQuery && matchCategory;
  });

  const handleSubmitComplaint = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !message) return;

    setSubmitting(true);
    setTimeout(() => {
      setSubmitted(true);
      setSubmitting(false);
      // clear form
      setFullName('');
      setNik('');
      setEmail('');
      setMessage('');
    }, 1000);
  };

  const handleToggleFAQ = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="space-y-12">
      {/* FAQ & Help Resources */}
      <div className="grid md:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: FAQ Accordion */}
        <div className="md:col-span-7 bg-white p-6 md:p-8 rounded-[2rem] border border-pink-100/50 shadow-sm space-y-6">
          <div>
            <h3 className="text-lg font-bold text-gray-800">Pusat Bantuan & Pertanyaan Umum (FAQ)</h3>
            <p className="text-xs text-gray-500 mt-1">
              Temukan jawaban cepat atas kendala teknis dan kriteria penerimaan dana bansos pemerintah
            </p>
          </div>

          {/* Search bar & categories */}
          <div className="space-y-3">
            <div className="relative">
              <Search className="absolute left-3.5 top-3 w-4 h-4 text-gray-400" />
              <input
                type="text"
                placeholder="Cari kata kunci bantuan (contoh: NIK, DTKS, nominal)..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-9 pr-4 py-2.5 w-full rounded-xl border border-gray-200 outline-none text-xs focus:ring-2 focus:ring-pink-400 transition"
              />
            </div>

            {/* Category tabs */}
            <div className="flex flex-wrap gap-1.5">
              {['all', 'Pendaftaran', 'Kriteria', 'Penyaluran', 'Kendala'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1.5 rounded-xl text-[10px] font-bold border transition ${
                    selectedCategory === cat
                      ? 'bg-pink-500 border-pink-500 text-white'
                      : 'bg-white text-gray-600 hover:bg-gray-50 border-gray-200'
                  }`}
                >
                  {cat === 'all' ? 'Semua Kategori' : cat}
                </button>
              ))}
            </div>
          </div>

          {/* FAQ list */}
          <div className="space-y-2.5">
            {filteredFAQs.length > 0 ? (
              filteredFAQs.map((faq, idx) => {
                const isOpen = openIndex === idx;
                return (
                  <div 
                    key={idx} 
                    className={`border rounded-2xl transition duration-200 ${
                      isOpen ? 'border-pink-200 bg-pink-50/20' : 'border-gray-100'
                    }`}
                  >
                    <button
                      onClick={() => handleToggleFAQ(idx)}
                      className="w-full text-left p-4 flex justify-between items-center gap-4 hover:bg-slate-50/50 transition rounded-2xl"
                    >
                      <span className="text-xs font-bold text-gray-700 leading-snug">{faq.question}</span>
                      <span className="text-pink-500 shrink-0">
                        {isOpen ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                      </span>
                    </button>
                    {isOpen && (
                      <div className="px-4 pb-4 pt-1 text-xs text-gray-500 leading-relaxed border-t border-dashed border-pink-100/50">
                        <p>{faq.answer}</p>
                        <span className="inline-block mt-2 text-[9px] font-bold text-pink-600 bg-pink-100/60 px-2 py-0.5 rounded-md">
                          Kategori: {faq.category}
                        </span>
                      </div>
                    )}
                  </div>
                );
              })
            ) : (
              <div className="text-center py-8 text-gray-400">
                <p className="text-xs font-medium">Pertanyaan tidak ditemukan</p>
                <p className="text-[10px] text-gray-400">Gunakan kata kunci pencarian yang berbeda</p>
              </div>
            )}
          </div>
        </div>

        {/* Right Column: Contact & Complaint Form */}
        <div className="md:col-span-5 bg-white p-6 md:p-8 rounded-[2rem] border border-pink-100/50 shadow-sm flex flex-col justify-between">
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 text-pink-600">
                <MessageSquare className="w-5 h-5" />
                <h3 className="text-base font-bold">Layanan Pengaduan & Aspirasi</h3>
              </div>
              <p className="text-xs text-gray-500 mt-1">
                Kirimkan kendala pendaftaran atau usulan bantuan sosial langsung ke Dinas Sosial.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 bg-emerald-50 rounded-2xl border border-emerald-100 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-500 text-white flex items-center justify-center mx-auto shadow-md">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h4 className="text-sm font-bold text-emerald-800">Pengaduan Terkirim</h4>
                <p className="text-[10px] text-emerald-600 leading-relaxed">
                  Terima kasih atas laporan Anda. Tiket pengaduan berhasil dicatat dalam antrean sistem DTKS. Petugas kami akan meninjau secepatnya.
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="mt-2 text-xs font-semibold text-emerald-700 bg-white hover:bg-emerald-100 px-3 py-1.5 rounded-xl border border-emerald-200 transition"
                >
                  Kirim Aduan Lain
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmitComplaint} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Nama Lengkap</label>
                  <input
                    type="text"
                    required
                    placeholder="Contoh: Andi Wijaya"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-pink-400 outline-none text-xs transition"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">NIK (Opsional)</label>
                    <input
                      type="number"
                      placeholder="16 Digit NIK"
                      value={nik}
                      onChange={(e) => setNik(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-pink-400 outline-none text-xs transition"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Email / No. HP</label>
                    <input
                      type="text"
                      placeholder="Contoh: 0812xxx"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 focus:ring-2 focus:ring-pink-400 outline-none text-xs transition"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Isi Laporan / Kendala</label>
                  <textarea
                    required
                    rows={4}
                    placeholder="Deskripsikan dengan detail mengenai kendala sinkronisasi data KTP atau penyaluran bansos..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full border border-gray-200 rounded-xl p-3.5 text-xs outline-none focus:ring-2 focus:ring-pink-400 transition"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-pink-500 hover:bg-pink-600 text-white font-bold py-3 rounded-xl shadow-lg hover:shadow-pink-500/20 transition flex items-center justify-center gap-1.5 text-xs"
                >
                  {submitting ? (
                    <RefreshCw className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4" />
                  )}
                  <span>{submitting ? 'Mengirim Aduan...' : 'Kirim Aduan'}</span>
                </button>
              </form>
            )}
          </div>

          {/* Footer Contact Details */}
          <div className="mt-8 pt-6 border-t border-gray-100 grid grid-cols-3 gap-2 text-center text-gray-400">
            <div className="flex flex-col items-center">
              <Mail className="w-4 h-4 text-pink-400 mb-1" />
              <span className="text-[8px] font-semibold text-gray-500">EMAIL</span>
              <span className="text-[8px] mt-0.5 truncate w-full">info@simplebansos.go.id</span>
            </div>
            <div className="flex flex-col items-center">
              <Phone className="w-4 h-4 text-pink-400 mb-1" />
              <span className="text-[8px] font-semibold text-gray-500">HOTLINE</span>
              <span className="text-[8px] mt-0.5">1500-299</span>
            </div>
            <div className="flex flex-col items-center">
              <MapPin className="w-4 h-4 text-pink-400 mb-1" />
              <span className="text-[8px] font-semibold text-gray-500">KANTOR</span>
              <span className="text-[8px] mt-0.5">Dinsos Jakarta</span>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
