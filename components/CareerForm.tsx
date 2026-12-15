
import React, { useState } from 'react';
import { Send, FileText, Video, User, Mail, MapPin, Phone, DollarSign, Calendar, Briefcase, CheckCircle2 } from 'lucide-react';
import { supabase } from '../lib/supabase';
import { useLanguage } from './LanguageContext';
import { setupItems } from './LivestreamSetup';

const CareerForm: React.FC = () => {
  const { language } = useLanguage();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    email: '',
    nama: '',
    ttl: '',
    alamat: '',
    nohp: '62',
    gaji: '',
    posisi: 'Live streaming',
    videoLink: '',
    portfolioLink: ''
  });

  const formatGaji = (value: string) => {
    // Remove non-digits
    const number = value.replace(/\D/g, '');
    if (!number) return '';
    
    // Format with thousand separators
    const formatted = new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(Number(number));

    return formatted;
  };

  const handlePhoneChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    let value = e.target.value.replace(/\D/g, '');
    
    // Ensure it starts with 62 or handle if they try to delete 62
    if (!value.startsWith('62')) {
      if (value.startsWith('0')) {
        value = '62' + value.slice(1);
      } else {
        value = '62' + value;
      }
    }
    
    setFormData({ ...formData, nohp: value });
  };

  const handleGajiChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatGaji(e.target.value);
    setFormData({ ...formData, gaji: formatted });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    const timestamp = new Date().toISOString();
    const payload = {
      tanggal: new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' }),
      ...formData
    };

    try {
      // 1. Try to save to Supabase
      let sbSuccess = false;
      try {
        const { error: sbError } = await supabase
          .from('careers')
          .insert([{
            email: formData.email,
            nama: formData.nama,
            ttl: formData.ttl,
            alamat: formData.alamat,
            nohp: formData.nohp,
            gaji: formData.gaji,
            posisi: formData.posisi,
            video_link: formData.videoLink,
            portfolio_link: formData.portfolioLink,
            created_at: timestamp
          }]);

        if (!sbError) {
          sbSuccess = true;
          console.log('Supabase success');
        } else {
          console.error('Supabase error:', sbError);
        }
      } catch (err) {
        console.error('Supabase catch:', err);
      }

      // 2. Try to send to our backend API (which handles Google Sheets)
      let apiSuccess = false;
      try {
        console.log('Sending to API proxy...');
        const response = await fetch('/api/submit-lamaran', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });

        if (response.ok) {
          apiSuccess = true;
          console.log('API success');
        } else {
          const errorData = await response.json().catch(() => ({}));
          console.error('API error status:', response.status, errorData);
          if (response.status === 404) {
            setError('Error 404: Endpoint API tidak ditemukan. Pastikan server backend berjalan.');
          } else {
            setError(errorData.message || `Server error (${response.status})`);
          }
        }
      } catch (err: any) {
        console.error('API catch:', err);
        setError('Gagal menghubungi server: ' + err.message);
      }

      if (sbSuccess || apiSuccess) {
        setSubmitted(true);
        window.scrollTo(0, 0);
      } else {
        setError('Gagal mengirim lamaran.');
      }
    } catch (error) {
      console.error('Error:', error);
      // If we got here but Supabase worked earlier, it's still ok
      // But we check if submitted is still false
      setError('Gagal mengirim lamaran.');
    } finally {
      setLoading(false);
    }
  };

  if (submitted) {
    return (
      <div className="min-h-screen pt-32 pb-20 bg-slate-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-[40px] p-10 text-center shadow-xl border border-slate-100">
          <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 className="text-green-500" size={40} />
          </div>
          <h2 className="text-3xl font-black text-slate-900 mb-4">
            {language === 'en' ? 'Application Sent!' : 'Lamaran Terkirim!'}
          </h2>
          <p className="text-slate-600 mb-8 leading-relaxed">
            {language === 'en'
              ? 'Thank you for applying to Visibel Agency. Our team will review your portfolio shortly and contact you via WhatsApp if you proceed to the next stage.'
              : 'Terima kasih telah melamar di Visibel Agency. Tim kami akan segera meninjau portfolio Anda dan menghubungi melalui WhatsApp jika Anda lolos ke tahap berikutnya.'}
          </p>
          <button 
            onClick={() => window.location.href = '/'}
            className="w-full bg-yellow-500 text-slate-900 py-4 rounded-2xl font-bold text-lg hover:bg-yellow-600 transition-all"
          >
            {language === 'en' ? 'Back to Home' : 'Kembali ke Beranda'}
          </button>
        </div>
      </div>
    );
  }

  const collagePhotos = [setupItems[0], setupItems[1], setupItems[3]];

  return (
    <div className="min-h-screen pt-24 sm:pt-32 pb-12 sm:pb-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="sr-only">Join Us - Visibel Agency</h1>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 xl:gap-16 items-start">
          {/* Left Column: Yellow "JOIN Us" editorial poster with Our Livestream Setup photos */}
          <div className="lg:col-span-5 lg:sticky lg:top-28 flex flex-col items-center lg:items-start">
            <div className="relative w-full max-w-[330px] sm:max-w-[420px] lg:max-w-none aspect-square select-none">
              {/* Massive staggered condensed "JOIN" in Visibel Yellow */}
              <svg
                viewBox="0 0 420 420"
                className="w-full h-full drop-shadow-[0_10px_28px_rgba(234,179,8,0.14)]"
                aria-hidden="true"
              >
                {/* J */}
                <path
                  fill="#eab308"
                  d="M 12 18 H 98 V 202 C 98 230 78 248 52 248 C 26 248 10 230 10 202 V 178 H 46 V 200 C 46 210 50 216 54 216 C 58 216 62 210 62 200 V 50 H 12 Z"
                />
                {/* O */}
                <path
                  fill="#eab308"
                  fillRule="evenodd"
                  d="M 165 8 A 53 53 0 0 1 218 61 V 319 A 53 53 0 0 1 112 319 V 61 A 53 53 0 0 1 165 8 Z M 165 44 A 19 19 0 0 0 146 63 V 317 A 19 19 0 0 0 184 317 V 63 A 19 19 0 0 0 165 44 Z"
                />
                {/* I */}
                <rect x="234" y="12" width="40" height="294" rx="2" fill="#eab308" />
                {/* N */}
                <path
                  fill="#eab308"
                  d="M 290 16 H 330 L 372 288 V 16 H 408 V 406 H 368 L 326 134 V 406 H 290 Z"
                />
              </svg>

              {/* Photo 1 from Our Livestream Setup (bridging J & O) */}
              <div className="absolute top-[27%] left-[21%] w-[29%] aspect-square rounded-md overflow-hidden shadow-[0_14px_30px_rgba(15,23,42,0.22)] ring-2 ring-white bg-slate-100">
                <img
                  src={`https://lh3.googleusercontent.com/d/${collagePhotos[0].id}`}
                  alt={language === 'en' ? collagePhotos[0].titleEn : collagePhotos[0].titleId}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://images.unsplash.com/photo-1598550476439-6847785fce66?auto=format&fit=crop&q=80&w=800';
                  }}
                />
              </div>

              {/* Photo 2 from Our Livestream Setup (bridging O & I) */}
              <div className="absolute top-[46%] left-[42%] w-[20%] aspect-square rounded-md overflow-hidden shadow-[0_14px_30px_rgba(15,23,42,0.24)] ring-2 ring-white bg-slate-100 z-10">
                <img
                  src={`https://lh3.googleusercontent.com/d/${collagePhotos[1].id}`}
                  alt={language === 'en' ? collagePhotos[1].titleEn : collagePhotos[1].titleId}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://images.unsplash.com/photo-1598550476439-6847785fce66?auto=format&fit=crop&q=80&w=800';
                  }}
                />
              </div>

              {/* Photo 3 from Our Livestream Setup (inside lower O) */}
              <div className="absolute top-[58%] left-[34%] w-[18%] aspect-[4/5] rounded-md overflow-hidden shadow-[0_14px_30px_rgba(15,23,42,0.22)] ring-2 ring-white bg-slate-100">
                <img
                  src={`https://lh3.googleusercontent.com/d/${collagePhotos[2].id}`}
                  alt={language === 'en' ? collagePhotos[2].titleEn : collagePhotos[2].titleId}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                  onError={(e) => {
                    e.currentTarget.src =
                      'https://images.unsplash.com/photo-1598550476439-6847785fce66?auto=format&fit=crop&q=80&w=800';
                  }}
                />
              </div>

              {/* Handwritten "Us" script layered over the thick yellow I bar */}
              <span
                style={{ fontFamily: "'Caveat', cursive" }}
                className="absolute top-[19%] left-[54%] text-white font-bold text-4xl sm:text-5xl xl:text-6xl leading-none -rotate-6 pointer-events-none drop-shadow-[0_2px_10px_rgba(15,23,42,0.24)] z-20"
              >
                Us
              </span>
            </div>

            <p className="mt-4 sm:mt-6 text-sm sm:text-base text-slate-600 font-medium leading-relaxed text-center lg:text-left max-w-md">
              {language === 'en'
                ? 'Grow your creative career with Visibel Agency alongside our live streaming, content creator, and digital marketing teams.'
                : 'Bangun karir kreatifmu bersama tim live streaming, konten kreator, dan digital marketing Visibel Agency.'}
            </p>
          </div>

          {/* Right Column: Registration Form */}
          <div className="lg:col-span-7">
            {error && (
              <div className="mb-6 bg-red-50 border-l-4 border-red-500 p-6 rounded-2xl flex items-center justify-between animate-fade-in shadow-sm">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center text-red-500 mr-4">
                    <CheckCircle2 size={24} className="rotate-180" />
                  </div>
                  <div>
                    <p className="text-red-700 font-black text-lg">
                      {language === 'en' ? 'Failed to submit application.' : 'Gagal mengirim lamaran.'}
                    </p>
                    <p className="text-red-600 text-xs font-bold leading-tight">{error}</p>
                  </div>
                </div>
                <button
                  onClick={() => setError(null)}
                  className="bg-white/50 text-red-500 px-4 py-2 rounded-xl text-xs font-bold border border-red-200 hover:bg-white transition-all shadow-sm"
                >
                  {language === 'en' ? 'Close' : 'Tutup'}
                </button>
              </div>
            )}

        <div className="bg-white rounded-[24px] sm:rounded-[40px] shadow-2xl shadow-yellow-900/10 border border-slate-100 overflow-hidden">
          <div className="bg-yellow-500 p-4 sm:p-6 text-slate-900">
            <p className="font-bold flex items-center justify-center text-sm sm:text-base">
              <FileText size={18} className="mr-2" />
              {language === 'en' ? 'Career Registration Form' : 'Formulir Pendaftaran Karir'}
            </p>
          </div>
          
          <form onSubmit={handleSubmit} className="p-4 sm:p-10 space-y-4 sm:space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6">
              <div className="space-y-1">
                <label className="flex items-center text-[11px] sm:text-sm font-bold text-slate-700">
                  <User size={14} className="mr-1.5 text-yellow-500" />
                  {language === 'en' ? 'Full Name' : 'Nama Lengkap'}
                </label>
                <input 
                  required
                  type="text" 
                  placeholder={language === 'en' ? 'e.g., John Doe' : 'Contoh: Budi Santoso'}
                  className="w-full px-4 py-2.5 sm:px-5 sm:py-3.5 bg-slate-50 border border-slate-200 rounded-xl sm:rounded-2xl focus:ring-2 focus:ring-yellow-500 focus:outline-none focus:bg-white transition-all text-xs sm:text-base text-slate-900"
                  value={formData.nama}
                  onChange={(e) => setFormData({...formData, nama: e.target.value})}
                />
              </div>

              <div className="space-y-1">
                <label className="flex items-center text-[11px] sm:text-sm font-bold text-slate-700">
                  <Mail size={14} className="mr-1.5 text-yellow-500" />
                  Email Address
                </label>
                <input 
                  required
                  type="email" 
                  placeholder="name@email.com"
                  className="w-full px-4 py-2.5 sm:px-5 sm:py-3.5 bg-slate-50 border border-slate-200 rounded-xl sm:rounded-2xl focus:ring-2 focus:ring-yellow-500 focus:outline-none focus:bg-white transition-all text-xs sm:text-base text-slate-900"
                  value={formData.email}
                  onChange={(e) => setFormData({...formData, email: e.target.value})}
                />
              </div>

              <div className="space-y-1">
                <label className="flex items-center text-[11px] sm:text-sm font-bold text-slate-700">
                  <Calendar size={14} className="mr-1.5 text-yellow-500" />
                  {language === 'en' ? 'Place & Date of Birth' : 'Tempat Tanggal Lahir'}
                </label>
                <input 
                  required
                  type="text" 
                  placeholder="Jakarta, 01-01-1995"
                  className="w-full px-4 py-2.5 sm:px-5 sm:py-3.5 bg-slate-50 border border-slate-200 rounded-xl sm:rounded-2xl focus:ring-2 focus:ring-yellow-500 focus:outline-none focus:bg-white transition-all text-xs sm:text-base text-slate-900"
                  value={formData.ttl}
                  onChange={(e) => setFormData({...formData, ttl: e.target.value})}
                />
              </div>

              <div className="space-y-1">
                <label className="flex items-center text-[11px] sm:text-sm font-bold text-slate-700">
                  <Phone size={14} className="mr-1.5 text-yellow-500" />
                  {language === 'en' ? 'Phone / WhatsApp Number' : 'No HP / WhatsApp'}
                </label>
                <input 
                  required
                  type="tel" 
                  placeholder="6281234567890"
                  className="w-full px-4 py-2.5 sm:px-5 sm:py-3.5 bg-slate-50 border border-slate-200 rounded-xl sm:rounded-2xl focus:ring-2 focus:ring-yellow-500 focus:outline-none focus:bg-white transition-all text-xs sm:text-base text-slate-900"
                  value={formData.nohp}
                  onChange={handlePhoneChange}
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="flex items-center text-[11px] sm:text-sm font-bold text-slate-700">
                <MapPin size={14} className="mr-1.5 text-yellow-500" />
                {language === 'en' ? 'Full Address' : 'Alamat Lengkap'}
              </label>
              <textarea 
                required
                placeholder={language === 'en' ? 'Write your full address...' : 'Tuliskan alamat lengkap...'}
                rows={2}
                className="w-full px-4 py-2.5 sm:px-5 sm:py-3.5 bg-slate-50 border border-slate-200 rounded-xl sm:rounded-2xl focus:ring-2 focus:ring-yellow-500 focus:outline-none focus:bg-white transition-all text-xs sm:text-base text-slate-900 resize-none"
                value={formData.alamat}
                onChange={(e) => setFormData({...formData, alamat: e.target.value})}
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-6">
              <div className="space-y-1">
                <label className="flex items-center text-[11px] sm:text-sm font-bold text-slate-700">
                  <DollarSign size={14} className="mr-1.5 text-yellow-500" />
                  {language === 'en' ? 'Expected Salary' : 'Gaji yang Diharapkan'}
                </label>
                <input 
                  required
                  type="text" 
                  placeholder={language === 'en' ? 'e.g. Rp 2.000.000' : 'Rp 2.000.000'}
                  className="w-full px-4 py-2.5 sm:px-5 sm:py-3.5 bg-slate-50 border border-slate-200 rounded-xl sm:rounded-2xl focus:ring-2 focus:ring-yellow-500 focus:outline-none focus:bg-white transition-all text-xs sm:text-base text-slate-900"
                  value={formData.gaji}
                  onChange={handleGajiChange}
                />
              </div>

              <div className="space-y-1">
                <label className="flex items-center text-[11px] sm:text-sm font-bold text-slate-700">
                  <Briefcase size={14} className="mr-1.5 text-yellow-500" />
                  {language === 'en' ? 'Applied Position' : 'Posisi yang Dilamar'}
                </label>
                <select 
                  className="w-full px-4 py-2.5 sm:px-5 sm:py-3.5 bg-slate-50 border border-slate-200 rounded-xl sm:rounded-2xl focus:ring-2 focus:ring-yellow-500 focus:outline-none focus:bg-white transition-all text-xs sm:text-base text-slate-900 appearance-none"
                  value={formData.posisi}
                  onChange={(e) => setFormData({...formData, posisi: e.target.value})}
                >
                  <option value="Live streaming">Live streaming</option>
                  <option value="Content creator">Content creator</option>
                </select>
              </div>
            </div>

            <div className="space-y-3 pt-6 sm:pt-4 border-t border-slate-100">
              <div className="space-y-1">
                <label className="flex items-center text-[11px] sm:text-sm font-bold text-slate-700">
                  <Video size={14} className="mr-1.5 text-yellow-500" />
                  {language === 'en' ? 'Live Streaming Video (GDrive) ' : 'Video Live Streaming (GDrive) '}
                  {formData.posisi === 'Live streaming' && <span className="text-red-500 ml-1">{language === 'en' ? '(Required)' : '(Wajib)'}</span>}
                </label>
                <input 
                  required={formData.posisi === 'Live streaming'}
                  type="url" 
                  placeholder={formData.posisi === 'Live streaming' ? "https://drive.google.com/..." : (language === 'en' ? 'Optional' : 'Optional')}
                  className="w-full px-4 py-2.5 sm:px-5 sm:py-3.5 bg-slate-50 border border-slate-200 rounded-xl sm:rounded-2xl focus:ring-2 focus:ring-yellow-500 focus:outline-none focus:bg-white transition-all text-xs sm:text-base text-slate-900"
                  value={formData.videoLink}
                  onChange={(e) => setFormData({...formData, videoLink: e.target.value})}
                />
              </div>

              <div className="space-y-1">
                <label className="flex items-center text-[11px] sm:text-sm font-bold text-slate-700">
                  <FileText size={14} className="mr-1.5 text-yellow-500" />
                  {language === 'en' ? 'Portfolio Link (GDrive) ' : 'Link Portfolio (GDrive) '}
                  {formData.posisi === 'Content creator' && <span className="text-red-500 ml-1">{language === 'en' ? '(Required)' : '(Wajib)'}</span>}
                </label>
                <input 
                  required={formData.posisi === 'Content creator'}
                  type="url" 
                  placeholder={formData.posisi === 'Content creator' ? "https://drive.google.com/..." : (language === 'en' ? 'Optional' : 'Optional')}
                  className="w-full px-4 py-2.5 sm:px-5 sm:py-3.5 bg-slate-50 border border-slate-200 rounded-xl sm:rounded-2xl focus:ring-2 focus:ring-yellow-500 focus:outline-none focus:bg-white transition-all text-xs sm:text-base text-slate-900"
                  value={formData.portfolioLink}
                  onChange={(e) => setFormData({...formData, portfolioLink: e.target.value})}
                />
              </div>
            </div>

            <button 
              disabled={loading}
              type="submit"
              className={`w-full bg-yellow-500 text-slate-900 py-4 sm:py-5 rounded-xl sm:rounded-2xl font-bold text-sm sm:text-lg hover:bg-yellow-600 transition-all flex items-center justify-center group shadow-xl shadow-yellow-600/20 ${loading ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {loading ? (
                <div className="w-5 h-5 border-3 border-slate-900 border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  {language === 'en' ? 'Submit Application' : 'Kirim Lamaran'}
                  <Send className="ml-2 sm:ml-3 group-hover:translate-x-1 transition-transform" size={16} />
                </>
              )}
            </button>
          </form>
        </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CareerForm;
