'use client';

import { Box, ChevronDown, Server } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

export default function Navbar() {
  const [activeMenu, setActiveMenu] = useState('Hosting');
  const [isScrolled, setIsScrolled] = useState(false);
  const [isLayananOpen, setIsLayananOpen] = useState(false);
  const pathname = usePathname();
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown on click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsLayananOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const isLightPage = pathname === '/produk' || pathname === '/colocation';
  // Use blue logo if scrolled or if on a light page (like /produk)
  const logoSrc = (isScrolled || isLightPage) ? "/logopandai3biru.svg" : "/logopandaiputih2.svg";

  // Decide navigation text color based on page background
  const navTextColor = (isLightPage && !isScrolled) ? '#204262' : 'white';
  const navTextShadow = (isLightPage && !isScrolled) ? 'none' : '0px 1px 4px rgba(0, 0, 0, 0.4)';

  // Navigation Items
  const navItems = [
    { label: 'Layanan', isDropdown: true },
    { label: 'Kontak', href: '/kontak' }
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 h-[80px] md:h-[90px] transition-all duration-500 ${isScrolled
        ? 'bg-white/70 backdrop-blur-xl shadow-lg rounded-b-3xl mx-2 md:mx-6 border border-white/40 border-t-0'
        : 'bg-transparent backdrop-blur-none'
        }`}
    >
      <div className="max-w-7xl mx-auto h-full flex items-center justify-between px-6 md:px-16">

        {/* LOGO */}
        <div className="flex items-center">
          <Link href="/" className="transition-transform duration-300 hover:scale-105">
            <img
              src={logoSrc}
              alt="Pandai Logo"
              className="h-[45px] md:h-[55px] w-auto transition-all duration-300"
            />
          </Link>
        </div>

        {/* MENU NAVIGASI */}
        <div className="hidden md:flex items-center gap-4 lg:gap-8 relative">
          <nav className={`flex items-center space-x-1 p-1 rounded-full border transition-all duration-300 ${isScrolled
            ? 'bg-slate-100/50 border-slate-200 shadow-sm'
            : isLightPage
              ? 'bg-white/50 border-white/60 shadow-sm backdrop-blur-md'
              : 'bg-white/10 border-white/30 backdrop-blur-md'
            }`}
            ref={dropdownRef}
          >
            {navItems.map((item) => (
              item.isDropdown ? (
                <div key={item.label} className="relative">
                  <button
                    onClick={() => setIsLayananOpen(!isLayananOpen)}
                    className={`relative px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 tracking-wide outline-none active:scale-90 flex items-center gap-1.5`}
                    style={{
                      color: isScrolled ? '#204262' : navTextColor,
                      textShadow: isScrolled ? 'none' : navTextShadow
                    }}
                  >
                    {activeMenu === item.label && (
                      <div
                        className="absolute inset-0 rounded-full -z-10 animate-in fade-in zoom-in duration-300"
                        style={{
                          backgroundColor: '#4fa3ff',
                          boxShadow: '0 0 20px rgba(79, 163, 255, 0.6)'
                        }}
                      ></div>
                    )}
                    <span className={activeMenu === item.label ? 'text-white' : ''} style={{ textShadow: activeMenu === item.label ? '0px 1px 4px rgba(0, 0, 0, 0.4)' : '' }}>{item.label}</span>
                    <ChevronDown className={`w-4 h-4 transition-transform ${isLayananOpen ? 'rotate-180' : ''} ${activeMenu === item.label ? 'text-white drop-shadow-md' : ''}`} />
                  </button>

                  {/* Enhanced Dropdown Menu */}
                  {isLayananOpen && (
                    <div className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[600px] bg-white rounded-3xl shadow-[0_20px_50px_-15px_rgba(32,66,98,0.15)] border border-slate-100 p-4 py-5 flex flex-col gap-2 overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300"
                      style={{ zIndex: 100 }}>
                      <div className="px-4 mb-2">
                        <span className="text-[10px] font-black tracking-widest text-[#4fa3ff] uppercase">Pilih Layanan</span>
                      </div>

                      <Link
                        href="/"
                        onClick={() => { setActiveMenu('Layanan'); setIsLayananOpen(false); }}
                        className="group flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors"
                      >
                        <div className="w-12 h-12 rounded-[1rem] bg-emerald-50 text-emerald-500 flex flex-shrink-0 items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-home w-6 h-6"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" /><polyline points="9 22 9 12 15 12 15 22" /></svg>
                        </div>
                        <div>
                          <div className="font-bold text-[#204262] mb-1 group-hover:text-emerald-500 transition-colors">Beranda</div>
                          <div className="text-xs text-slate-500 font-medium leading-relaxed">Halaman utama layanan Hosting & Domain PandaiHost.</div>
                        </div>
                      </Link>

                      <Link
                        href="/produk"
                        onClick={() => { setActiveMenu('Layanan'); setIsLayananOpen(false); }}
                        className="group flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors"
                      >
                        <div className="w-12 h-12 rounded-[1rem] bg-blue-50 text-[#4fa3ff] flex flex-shrink-0 items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <Box className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="font-bold text-[#204262] mb-1 group-hover:text-[#4fa3ff] transition-colors">Produk Kami</div>
                          <div className="text-xs text-slate-500 font-medium leading-relaxed">Website & Aplikasi instansi terpadu untuk edukasi dan korporat.</div>
                        </div>
                      </Link>

                      <Link
                        href="/server"
                        onClick={() => { setActiveMenu('Layanan'); setIsLayananOpen(false); }}
                        className="group flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors"
                      >
                        <div className="w-12 h-12 rounded-[1rem] bg-indigo-50 text-indigo-500 flex flex-shrink-0 items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <Server className="w-6 h-6" />
                        </div>
                        <div>
                          <div className="font-bold text-[#204262] mb-1 group-hover:text-indigo-500 transition-colors">Server / VPS</div>
                          <div className="text-xs text-slate-500 font-medium leading-relaxed">Hosting & Server berperforma tinggi untuk kebutuhan bisnis.</div>
                        </div>
                      </Link>

                      <Link
                        href="/colocation"
                        onClick={() => { setActiveMenu('Layanan'); setIsLayananOpen(false); }}
                        className="group flex items-start gap-4 p-4 rounded-2xl hover:bg-slate-50 transition-colors"
                      >
                        <div className="w-12 h-12 rounded-[1rem] bg-orange-50 text-orange-500 flex flex-shrink-0 items-center justify-center group-hover:scale-110 transition-transform duration-300">
                          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-hard-drive w-6 h-6"><line x1="22" x2="2" y1="12" y2="12" /><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z" /><line x1="6" x2="6.01" y1="16" y2="16" /><line x1="10" x2="10.01" y1="16" y2="16" /></svg>
                        </div>
                        <div>
                          <div className="font-bold text-[#204262] mb-1 group-hover:text-orange-500 transition-colors">Colocation Center</div>
                          <div className="text-xs text-slate-500 font-medium leading-relaxed">Infrastruktur TI Tangguh, Uptime Maksimal untuk Bisnis Anda.</div>
                        </div>
                      </Link>

                      <div className="mt-2 pt-4 px-4 border-t border-slate-100 flex items-center justify-between">
                        <span className="text-xs font-bold text-slate-500">Butuh bantuan?</span>
                        <Link href="/kontak" className="text-xs font-bold text-[#4fa3ff] hover:text-blue-600">Hubungi CS →</Link>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <Link
                  key={item.label}
                  href={item.href || '#'}
                  onClick={() => setActiveMenu(item.label)}
                  className={`relative px-6 py-2 rounded-full text-sm font-bold transition-all duration-300 tracking-wide outline-none active:scale-90 transform-gpu block`}
                  style={{
                    color: isScrolled ? '#204262' : navTextColor,
                    textShadow: isScrolled ? 'none' : navTextShadow
                  }}
                >
                  {activeMenu === item.label && (
                    <div
                      className="absolute inset-0 rounded-full -z-10 animate-in fade-in zoom-in duration-300"
                      style={{
                        backgroundColor: '#4fa3ff',
                        boxShadow: '0 0 20px rgba(79, 163, 255, 0.6)'
                      }}
                    ></div>
                  )}
                  <span className={activeMenu === item.label ? 'text-white' : ''} style={{ textShadow: activeMenu === item.label ? '0px 1px 4px rgba(0, 0, 0, 0.4)' : '' }}>{item.label}</span>
                </Link>
              )
            ))}
          </nav>

          <button className="bg-[#4fa3ff] hover:bg-blue-500 text-white px-8 py-2.5 rounded-full font-bold text-sm transition-all duration-300 shadow-[0_0_20px_rgba(79,163,255,0.3)] border border-white/30 active:scale-95">
            Mulai Sekarang
          </button>
        </div>
      </div>
    </header>
  );
}