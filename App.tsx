
import React, { useState } from 'react';
import Layout from './components/Layout';
import { CreativeMode } from './types';
import { generateCreativeContent } from './services/geminiService';

const App: React.FC = () => {
  const [activeMode, setActiveMode] = useState<CreativeMode>(CreativeMode.PUISI);
  const [isLoading, setIsLoading] = useState(false);
  const [result, setResult] = useState<string>('');
  
  // Form States
  const [novelConfig, setNovelConfig] = useState({ genre: 'Drama Romantis', premise: '', tone: 'Melankolis' });
  const [puisiConfig, setPuisiConfig] = useState({ theme: 'Rindu di penghujung hujan', style: 'Bebas & Abstrak' });
  const [pantunConfig, setPantunConfig] = useState({ theme: 'Pendidikan' });

  const handleGenerate = async () => {
    setIsLoading(true);
    setResult('');
    try {
      let config = {};
      if (activeMode === CreativeMode.NOVEL) config = novelConfig;
      if (activeMode === CreativeMode.PUISI) config = puisiConfig;
      if (activeMode === CreativeMode.PANTUN) config = pantunConfig;
      
      const content = await generateCreativeContent(activeMode, config);
      setResult(content);
    } catch (error) {
      console.error(error);
      setResult("Terjadi kesalahan teknis. Silakan coba lagi.");
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    alert('Karya telah disalin ke papan klip!');
  };

  return (
    <Layout>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar Controls */}
        <div className="lg:col-span-4 space-y-6">
          <div className="bg-white p-6 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100">
            <h2 className="text-xl font-bold mb-6 text-slate-800">Pilih Jenis Karya</h2>
            <div className="flex flex-col gap-3">
              {[
                { id: CreativeMode.NOVEL, label: '📖 Tulis Novel', color: 'bg-indigo-50 text-indigo-700' },
                { id: CreativeMode.PUISI, label: '🖋️ Gubah Puisi', color: 'bg-rose-50 text-rose-700' },
                { id: CreativeMode.PANTUN, label: '🎭 Buat Pantun', color: 'bg-emerald-50 text-emerald-700' }
              ].map(mode => (
                <button
                  key={mode.id}
                  onClick={() => setActiveMode(mode.id)}
                  className={`w-full text-left px-5 py-4 rounded-2xl transition-all duration-200 font-semibold ${
                    activeMode === mode.id 
                    ? `${mode.color} ring-2 ring-offset-2 ring-current` 
                    : 'bg-slate-50 text-slate-500 hover:bg-slate-100'
                  }`}
                >
                  {mode.label}
                </button>
              ))}
            </div>
          </div>

          <div className="bg-white p-6 rounded-3xl shadow-xl shadow-slate-200/50 border border-slate-100">
            <h2 className="text-xl font-bold mb-6 text-slate-800">Detail Konfigurasi</h2>
            
            {activeMode === CreativeMode.NOVEL && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-500 mb-1">Genre</label>
                  <select 
                    value={novelConfig.genre}
                    onChange={(e) => setNovelConfig({...novelConfig, genre: e.target.value})}
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 transition-all outline-none"
                  >
                    <option>Drama Romantis</option>
                    <option>Misteri & Thriller</option>
                    <option>Fantasi Epik</option>
                    <option>Fiksi Sejarah</option>
                    <option>Komedi Satir</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-500 mb-1">Premis Cerita</label>
                  <textarea 
                    value={novelConfig.premise}
                    onChange={(e) => setNovelConfig({...novelConfig, premise: e.target.value})}
                    placeholder="Contoh: Seorang pemuda yang menemukan pintu rahasia di perpustakaan tua..."
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-indigo-500 transition-all outline-none min-h-[100px]"
                  />
                </div>
              </div>
            )}

            {activeMode === CreativeMode.PUISI && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-500 mb-1">Tema Utama</label>
                  <input 
                    type="text"
                    value={puisiConfig.theme}
                    onChange={(e) => setPuisiConfig({...puisiConfig, theme: e.target.value})}
                    placeholder="Contoh: Kehilangan, Harapan, Alam"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-rose-500 transition-all outline-none"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-slate-500 mb-1">Gaya Puisi</label>
                  <input 
                    type="text"
                    value={puisiConfig.style}
                    onChange={(e) => setPuisiConfig({...puisiConfig, style: e.target.value})}
                    placeholder="Contoh: Surealis, Melankolis, Klasik"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-rose-500 transition-all outline-none"
                  />
                </div>
              </div>
            )}

            {activeMode === CreativeMode.PANTUN && (
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-slate-500 mb-1">Tema Pantun</label>
                  <input 
                    type="text"
                    value={pantunConfig.theme}
                    onChange={(e) => setPantunConfig({...pantunConfig, theme: e.target.value})}
                    placeholder="Contoh: Nasihat Orang Tua, Jenaka, Perpisahan"
                    className="w-full px-4 py-3 rounded-xl border border-slate-200 focus:ring-2 focus:ring-emerald-500 transition-all outline-none"
                  />
                </div>
              </div>
            )}

            <button 
              disabled={isLoading}
              onClick={handleGenerate}
              className={`w-full mt-8 py-4 rounded-2xl font-bold text-white transition-all shadow-lg active:scale-95 flex items-center justify-center gap-2 ${
                isLoading 
                ? 'bg-slate-400 cursor-not-allowed' 
                : 'bg-slate-900 hover:bg-black shadow-slate-300'
              }`}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                  Merangkai Kata...
                </>
              ) : (
                'Gubah Sekarang'
              )}
            </button>
          </div>
        </div>

        {/* Output Display */}
        <div className="lg:col-span-8 flex flex-col">
          <div className="bg-white flex-grow rounded-[2rem] shadow-2xl shadow-slate-300/50 border border-slate-100 overflow-hidden relative">
            <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-amber-200 to-transparent"></div>
            
            <div className="p-8 md:p-12 h-full flex flex-col">
              {result ? (
                <div className="flex flex-col h-full animate-in fade-in duration-700">
                  <div className="flex justify-between items-center mb-8">
                    <span className="px-4 py-1.5 bg-slate-100 text-slate-500 rounded-full text-xs font-bold uppercase tracking-widest">
                      Karya Sastra Terangkai
                    </span>
                    <button 
                      onClick={copyToClipboard}
                      className="text-slate-400 hover:text-slate-600 transition-colors flex items-center gap-1 text-sm font-medium"
                    >
                      <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3"></path></svg>
                      Salin Teks
                    </button>
                  </div>
                  
                  <article className="flex-grow prose prose-slate prose-lg max-w-none">
                    <div className="whitespace-pre-wrap font-serif text-slate-800 leading-relaxed text-lg md:text-xl">
                      {result}
                    </div>
                  </article>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center h-full text-center py-20">
                  <div className="w-20 h-20 bg-paper rounded-full flex items-center justify-center mb-6">
                    <span className="text-4xl">✒️</span>
                  </div>
                  <h3 className="text-2xl font-serif font-bold text-slate-800 mb-2">Belum ada karya yang tercipta</h3>
                  <p className="text-slate-500 max-w-sm">
                    Tentukan konfigurasi di sebelah kiri dan biarkan sang Pujangga AI merajut imajinasi menjadi kata-kata.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default App;
