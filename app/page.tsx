"use client";
import { Cloud, Code, Database, Globe, Server, ShieldCheck, Users, Zap } from 'lucide-react';
import Footer from './footer';
import Navbar from './navigasi';

export default function PandaiHome() {
  // Data 7 Box Layanan
  const services = [
    {
      title: 'Internet Exchange (IX)',
      icon: <Globe className="w-8 h-8 text-blue-500 group-hover:text-white transition-colors" />,
      desc: 'Optimalkan koneksi internet dengan layanan IX kami yang cepat dan handal untuk pertukaran data efisien.'
    },
    {
      title: 'Colocation Service',
      icon: <Server className="w-8 h-8 text-indigo-500 group-hover:text-white transition-colors" />,
      desc: 'Keamanan dan ketersediaan data tinggi di rak server kami untuk infrastruktur TI Anda.'
    },
    {
      title: 'Cloud Service',
      icon: <Cloud className="w-8 h-8 text-sky-500 group-hover:text-white transition-colors" />,
      desc: 'Migrasikan bisnis ke awan dengan fleksibilitas, skalabilitas, dan keamanan tingkat tinggi.'
    },
    {
      title: 'IT Consulting',
      icon: <Users className="w-8 h-8 text-violet-500 group-hover:text-white transition-colors" />,
      desc: 'Konsultasi TI untuk mengoptimalkan potensi digital dan infrastruktur bisnis Anda.'
    },
    {
      title: 'Software Development',
      icon: <Code className="w-8 h-8 text-pink-500 group-hover:text-white transition-colors" />,
      desc: 'Solusi aplikasi kustom dari ide hingga peluncuran oleh tim ahli kami.'
    },
    {
      title: 'Data Center',
      icon: <Database className="w-8 h-8 text-emerald-500 group-hover:text-white transition-colors" />,
      desc: 'Layanan Data Center andal dengan infrastruktur canggih dan support 24/7.'
    },
    {
      title: 'Local Loop & Metro E',
      icon: <Zap className="w-8 h-8 text-yellow-500 group-hover:text-white transition-colors" />,
      desc: 'Konektivitas privat berkecepatan tinggi dengan latensi ultra-rendah.'
    }
  ];

  // Data Partner untuk Section 4
  const partners = [
    { name: 'RUDAL WIFI', logo: '/rudal.png' },
    { name: 'Globallink', logo: '/globallink.png' },
    { name: 'HERZA', logo: '/herza.png' },
    { name: 'PDS ID', logo: '/pds.png' },
    { name: 'NTT', logo: '/ntt.png' }
  ];

  return (
    <div className="min-h-screen bg-white text-slate-900 font-sans">
      <Navbar />

      {/* --- SECTION 1: HERO --- */}
      <section
        className="relative py-32 px-10 text-white overflow-hidden bg-cover bg-center bg-no-repeat min-h-[850px] flex items-center"
        style={{ backgroundImage: "url('/bg1.svg')", backgroundColor: "#0056b3" }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-900/40 to-transparent z-0"></div>
        <div className="max-w-7xl mx-auto w-full relative z-10 pt-20">
          <div className="animate-fade-in-up max-w-4xl">
            <h1 className="font-bold text-white leading-[1.1] tracking-[-0.02em] text-[75px]" style={{ fontFamily: "'Inter', sans-serif" }}>
              Tingkatkan Bisnis <br /> Online Anda Bersama <br />
              <span className="text-[#4fa3ff] drop-shadow-md">PandaiHost</span>
            </h1>
            <p className="mt-8 text-blue-50 text-xl md:text-2xl max-w-2xl opacity-95">
              <span className="text-white font-bold underline decoration-[#4fa3ff] decoration-4">PandaiHost</span> fokus pada layanan infrastruktur digital terbaik untuk bisnis Anda.
            </p>
            <div className="mt-10">
              <button className="bg-[#4fa3ff] hover:bg-[#3d8ceb] text-white px-12 py-5 rounded-full font-bold transition-all shadow-lg flex items-center gap-3 text-xl group">
                Pesan Layanan Sekarang <span className="group-hover:translate-x-2 transition-transform">→</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 2: TENTANG KAMI --- */}
      <section className="py-20 px-6 md:px-20 bg-slate-50 flex justify-center">
        <div className="max-w-6xl w-full bg-white rounded-[60px] shadow-2xl p-10 md:p-20 flex flex-col md:flex-row items-center border border-slate-100">
          <div className="flex-1">
            <h2 className="text-5xl font-extrabold text-black mb-6">Tentang Kami</h2>
            <h3 className="text-[#305B96] text-2xl font-bold mb-4">PT. Pintu Data Indonesia</h3>
            <p className="text-slate-700 text-lg leading-relaxed mb-10 text-justify">
              PANDAI (Pintu Data Indonesia) menyediakan solusi IT komprehensif mulai dari konsultasi, fiber optic, data center, hingga software development.
            </p>

            {/* Bagian Statistik */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {[
                { count: '20', label: 'Trusted Partners' },
                { count: '25', label: 'Digital Solutions' },
                { count: '20+', label: 'Corporate Clients' },
                { count: '15', label: 'IT Specialists' }
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-[#305B96] text-4xl font-black mb-1">{stat.count}</div>
                  <div className="text-[#305B96] text-[10px] md:text-xs font-bold uppercase tracking-wider leading-tight">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Elemen Gambar Tunggal di Sebelah Kanan dengan Pop-up & Shadow */}
          <div className="flex-1 mt-10 md:mt-0 flex justify-center relative group">
            <div className="relative cursor-pointer transition-transform duration-500 hover:scale-105">

              {/* Gambar Utama dengan Shadow Dinamis saat Hover */}
              <img
                src="/elementtentangkami.svg"
                className="w-full max-w-[400px] drop-shadow-xl group-hover:drop-shadow-[0_35px_35px_rgba(48,91,150,0.3)] transition-all duration-500"
                alt="Tentang Kami"
              />

              {/* Pop-up Singkat */}
              <div className="absolute -top-5 -right-5 w-48 bg-[#305B96] text-white p-4 rounded-2xl shadow-2xl opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-300 pointer-events-none z-20">
                <p className="text-[11px] font-bold leading-tight">
                  <span className="underline decoration-blue-400">99.9% Uptime</span> dengan Support Teknis 24/7 Siaga.
                </p>
                {/* Segitiga kecil pop-up */}
                <div className="absolute -bottom-1 left-6 w-3 h-3 bg-[#305B96] rotate-45"></div>
              </div>

            </div>
          </div>
        </div>
      </section>

      {/* --- SECTION 3: MENGAPA MEMILIH PANDAIHOST? (Gen Z Style) --- */}
      <section className="relative py-32 bg-slate-50 overflow-hidden">
        {/* Decorative Blobs */}
        <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-indigo-200/30 rounded-full blur-3xl translate-x-1/3 translate-y-1/3"></div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">

          {/* Header Section from Design */}
          <div className="relative text-center mb-24 pt-10">
            {/* Decorative Network Lines & Icons (Background) */}
            <div className="absolute inset-0 pointer-events-none flex items-center justify-center z-0">
              {/* SVG Lines */}
              <svg className="absolute w-full h-full max-w-4xl mx-auto" viewBox="0 0 800 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M100 250 C 200 200, 300 280, 400 150" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="6 6" />
                <path d="M700 80 C 600 120, 500 50, 400 150" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="6 6" />
                <path d="M750 220 C 650 200, 600 150, 550 150" stroke="#CBD5E1" strokeWidth="2" strokeDasharray="6 6" />
              </svg>

              {/* Floating Icons matching image */}
              {/* Left Bottom - Menu */}
              <div className="absolute left-[10%] bottom-0 md:bottom-10 w-12 h-12 bg-white rounded-full border border-slate-200 shadow-sm flex items-center justify-center text-slate-300">
                <div className="w-6 h-0.5 bg-slate-300 mb-1"></div>
                <div className="w-6 h-0.5 bg-slate-300 mb-1"></div>
                <div className="w-6 h-0.5 bg-slate-300"></div>
              </div>

              {/* Right Middle - Shield */}
              <div className="absolute right-[15%] top-1/2 w-14 h-14 bg-white rounded-full border border-slate-200 shadow-sm flex items-center justify-center text-slate-300">
                <ShieldCheck className="w-7 h-7" />
              </div>

              {/* Right Top - Menu */}
              <div className="absolute right-[5%] top-0 w-12 h-12 bg-white rounded-full border border-slate-200 shadow-sm flex items-center justify-center text-slate-300">
                <div className="w-5 h-0.5 bg-slate-300 mb-1"></div>
                <div className="w-5 h-0.5 bg-slate-300"></div>
              </div>
            </div>

            <div className="relative z-10">
              {/* Badge */}
              <div className="inline-block mb-6">
                <span className="px-6 py-2 rounded-full bg-gradient-to-b from-blue-50 to-blue-100 border border-blue-200 text-[#305B96] text-xs font-extrabold tracking-wider uppercase shadow-sm">
                  Fitur Unggulan
                </span>
              </div>

              {/* Main Title - Clean & Consistent Theme */}
              <h2 className="text-5xl md:text-7xl font-extrabold tracking-tight text-slate-900 leading-tight mb-8">
                Mengapa memilih <br />
                <span className="text-[#305B96]">PandaiHost?</span>
              </h2>

              {/* Description */}
              <p className="text-slate-600 text-lg md:text-xl font-medium max-w-3xl mx-auto leading-relaxed">
                Kami menyediakan solusi hosting terbaik dengan teknologi terkini dan dukungan luar biasa untuk kesuksesan bisnis Anda
              </p>
            </div>
          </div>

          {/* Modern Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 auto-rows-[minmax(280px,auto)]">
            {services.map((service, index) => {
              // Layout Logic
              const isWide = index === 0 || index === 4 || index === 6;
              const isDark = index === 4;
              const isBlue = index === 0; // Primary Brand Card
              const isWhite = !isDark && !isBlue;

              return (
                <div
                  key={index}
                  className={`
                    group relative flex flex-col justify-between p-8 rounded-[2.5rem] transition-all duration-500 cursor-pointer overflow-hidden
                    ${isWide ? 'md:col-span-2' : 'md:col-span-1'}
                    ${isBlue ? 'bg-[#305B96] text-white shadow-xl shadow-[#305B96]/20' : ''}
                    ${isDark ? 'bg-slate-900 text-white shadow-xl shadow-slate-200' : ''}
                    ${isWhite ? 'bg-white text-slate-900 border border-slate-100 hover:border-[#305B96]/30 hover:shadow-2xl' : ''}
                    hover:-translate-y-2
                  `}
                >
                  {/* Decorative Background Elements */}
                  {isBlue && (
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2 scale-0 group-hover:scale-150 transition-transform duration-700"></div>
                  )}
                  {isDark && (
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-[#305B96] opacity-20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2 group-hover:opacity-30 transition-opacity duration-700"></div>
                  )}
                  {isWhite && (
                    <div className="absolute inset-0 bg-gradient-to-br from-slate-50 to-white opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                  )}

                  {/* Icon & Content */}
                  <div className="relative z-10">
                    <div className={`
                      w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform duration-500 group-hover:scale-110 group-hover:rotate-6
                      ${isBlue ? 'bg-white/10 text-white backdrop-blur-md' : ''}
                      ${isDark ? 'bg-slate-800 text-[#305B96]' : ''}
                      ${isWhite ? 'bg-[#305B96]/10 text-[#305B96] group-hover:bg-[#305B96] group-hover:text-white transition-colors' : ''}
                    `}>
                      {service.icon}
                    </div>

                    <h3 className={`text-2xl font-bold mb-3 ${isWhite ? 'group-hover:text-[#305B96]' : ''} transition-colors`}>
                      {service.title}
                    </h3>

                    <p className={`text-base leading-relaxed ${isBlue || isDark ? 'text-white/80' : 'text-slate-500'}`}>
                      {service.desc}
                    </p>
                  </div>

                  {/* Action/Arrow (Removed) */}

                </div>
              );
            })}

            {/* Security Box - Highlighted Gradient */}
            <div className="md:col-span-2 group relative p-8 rounded-[2.5rem] overflow-hidden flex flex-row items-center justify-between shadow-2xl hover:-translate-y-2 transition-transform duration-500 cursor-default">
              <div className="absolute inset-0 bg-gradient-to-r from-[#305B96] to-[#1e3a61]"></div>
              <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150"></div>

              {/* Content */}
              <div className="relative z-10 flex-1 pr-6">
                <div className="flex items-center gap-3 mb-2">
                  <ShieldCheck className="w-8 h-8 text-blue-200" />
                  <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-bold text-white uppercase tracking-wider backdrop-blur-md border border-white/10">Highest Security</span>
                </div>
                <h3 className="text-3xl font-black text-white mb-2">Datacenter Tier-4 Ready</h3>
                <p className="text-blue-100 text-lg">Jaminan keamanan data level enterprise dengan proteksi DDoS aktif 24/7.</p>
              </div>

              {/* Visual Element */}
              <div className="hidden sm:flex relative z-10 w-32 h-32 items-center justify-center">
                <div className="absolute inset-0 border-4 border-white/10 rounded-full animate-[spin_10s_linear_infinite]"></div>
                <div className="absolute inset-4 border-4 border-white/20 rounded-full border-dashed animate-[spin_15s_linear_infinite_reverse]"></div>
                <ShieldCheck className="w-12 h-12 text-white drop-shadow-lg" />
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* --- SECTION 4: OUR PARTNERS --- */}
      <section className="relative py-20 flex flex-col items-center overflow-hidden bg-white">


        {/* Infinite Scroll Partner Marquee */}
        <div className="w-full relative z-10 overflow-hidden mask-linear-fade">
          <div className="flex w-max animate-marquee gap-6 md:gap-8 py-4">
            {[
              { name: 'RUDAL WIFI', logo: '/rudalwifi.svg' },
              { name: 'Globallink', logo: '/globalmedialink.svg' },
              { name: 'HERZA', logo: '/herza.svg' },
              { name: 'PDS ID', logo: '/pds.svg' },
              { name: 'NTT', logo: '/NTT.svg' },
              { name: 'RUDAL WIFI', logo: '/rudalwifi.svg' },
              { name: 'Globallink', logo: '/globalmedialink.svg' },
              { name: 'HERZA', logo: '/herza.svg' },
              { name: 'PDS ID', logo: '/pds.svg' },
              { name: 'NTT', logo: '/NTT.svg' },
              { name: 'RUDAL WIFI', logo: '/rudalwifi.svg' },
              { name: 'Globallink', logo: '/globalmedialink.svg' },
              { name: 'HERZA', logo: '/herza.svg' },
              { name: 'PDS ID', logo: '/pds.svg' },
              { name: 'NTT', logo: '/NTT.svg' },
              { name: 'RUDAL WIFI', logo: '/rudalwifi.svg' },
              { name: 'Globallink', logo: '/globalmedialink.svg' },
              { name: 'HERZA', logo: '/herza.svg' },
              { name: 'PDS ID', logo: '/pds.svg' },
              { name: 'NTT', logo: '/NTT.svg' },
            ].map((item, index) => (
              <div
                key={index}
                className="w-[200px] md:w-[280px] h-[100px] md:h-[120px] rounded-[2rem] bg-white border border-slate-100 flex items-center justify-center p-6 transition-all duration-300 hover:scale-105 hover:shadow-[0_20px_40px_-15px_rgba(48,91,150,0.15)] hover:border-blue-100 group relative overflow-hidden flex-shrink-0"
              >
                {/* Hover Effect Background */}
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-blue-50/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>

                <img
                  src={item.logo}
                  alt={item.name}
                  className="relative z-10 max-h-[60%] max-w-[80%] object-contain filter grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-500"
                />
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Tetap putih agar menyambung mulus ke atas Section 5 */}

      {/* --- SECTION 5: CTA (READY TO UPGRADE) --- */}
      <section
        className="relative py-32 px-6 overflow-hidden flex flex-col items-center justify-center text-center"
        style={{
          backgroundImage: "linear-gradient(to bottom, white 0%, rgba(45, 104, 159, 0.1) 20%, #2D689F 100%), url('/bg3.svg')",
          backgroundSize: 'cover',
          backgroundPosition: 'center'
        }}
      >
        {/* Konten Utama - Ditambahkan pt-20 agar teks agak turun */}
        <div className="relative z-10 max-w-5xl mx-auto pt-20">
          <h2 className="text-white font-bold text-5xl md:text-7xl mb-8 leading-tight drop-shadow-xl">
            Siap Tingkatkan Performa <br /> Website Anda?
          </h2>

          <p className="text-blue-50 text-xl md:text-2xl mb-12 max-w-3xl mx-auto opacity-90 leading-relaxed">
            Bergabunglah dengan 50.000+ pelanggan yang sudah mempercayai PandaiHost.
            Dapatkan diskon 70% dan domain gratis untuk paket tahunan!
          </p>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
            <button className="bg-[#5da2f2] hover:bg-[#4a91e2] text-white px-10 py-5 rounded-xl font-bold text-xl transition-all shadow-lg flex items-center gap-3 group min-w-[240px] justify-center">
              Coba Sekarang
              <span className="group-hover:translate-x-2 transition-transform">→</span>
            </button>

            <button className="bg-transparent hover:bg-white/10 text-white border-2 border-white/60 px-10 py-5 rounded-xl font-bold text-xl transition-all min-w-[240px] justify-center">
              Hubungi Sales
            </button>
          </div>
        </div>
      </section>

      <Footer /> {/* PANGGIL FOOTER */}

      <style jsx global>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
      `}</style>
    </div>
  );
}