'use client';

import React from 'react';
import Link from 'next/link';

const Footer = () => {
  return (
    <footer className="bg-[#112D4E] text-white pt-16 pb-8 px-6 md:px-20 border-t border-white/5">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-10">
        
        {/* KOLOM 1: LOGO & SOSMED (4/12) */}
        <div className="md:col-span-4 flex flex-col items-center md:items-start text-center md:text-left">
          <img 
            src="/pandaihosTlogo.svg" 
            alt="Pandai Host Logo" 
            className="h-16 mb-6 w-auto" 
          />
          
          <div className="flex gap-4 mb-6">
            {/* Menggunakan logomediasosial.svg atau link icon */}
            <Link href="#" className="transition-transform hover:scale-110">
              <img src="/logomediasosial.svg" alt="Social Media" className="h-10 w-auto" />
            </Link>
          </div>
          
          <p className="text-sm font-medium tracking-wide">
            Opening Hours: 08:30 - 17:00
          </p>
        </div>

        {/* KOLOM 2: HUBUNGI KAMI (3/12) */}
        <div className="md:col-span-3 border-l-0 md:border-l border-white/20 md:pl-8">
          <h4 className="text-xl font-bold mb-6 border-b border-white/20 pb-2 inline-block">
            Hubungi Kami
          </h4>
          <div className="space-y-4 text-sm text-blue-50/80">
            <p>
              <span className="block font-bold text-white mb-1">Telepon:</span>
              +6282259822664
            </p>
            <p>
              <span className="block font-bold text-white mb-1">Email/Contact:</span>
              info@panda.id
            </p>
            <p>
              <span className="block font-bold text-white mb-1 uppercase">Makassar</span>
              Graha Pena Lt. 3 (Kav 317-318) Jl. Urip Sumohardjo No. 20 Makassar – Indonesia
            </p>
          </div>
        </div>

        {/* KOLOM 3: LAYANAN (2/12) */}
        <div className="md:col-span-2 border-l-0 md:border-l border-white/20 md:pl-8">
          <h4 className="text-xl font-bold mb-6 border-b border-white/20 pb-2 inline-block">
            Layanan
          </h4>
          <ul className="space-y-2 text-sm text-blue-50/80">
            <li><Link href="#" className="hover:text-[#4fa3ff] transition">Hosting Murah</Link></li>
            <li><Link href="#" className="hover:text-[#4fa3ff] transition">WordPress Hosting</Link></li>
            <li><Link href="#" className="hover:text-[#4fa3ff] transition">Cloud Hosting</Link></li>
            <li><Link href="#" className="hover:text-[#4fa3ff] transition">VPS Murah</Link></li>
            <li><Link href="#" className="hover:text-[#4fa3ff] transition">Dedicated Server</Link></li>
            <li><Link href="#" className="hover:text-[#4fa3ff] transition">Domain Murah</Link></li>
            <li><Link href="#" className="hover:text-[#4fa3ff] transition">SSL</Link></li>
            <li><Link href="#" className="hover:text-[#4fa3ff] transition">Email Bisnis</Link></li>
          </ul>
        </div>

        {/* KOLOM 4: INFORMASI (3/12) */}
        <div className="md:col-span-3 border-l-0 md:border-l border-white/20 md:pl-8">
          <h4 className="text-xl font-bold mb-6 border-b border-white/20 pb-2 inline-block">
            Informasi
          </h4>
          <ul className="space-y-2 text-sm text-blue-50/80">
            <li><Link href="#" className="hover:text-[#4fa3ff] transition">Informasi</Link></li>
            <li><Link href="#" className="hover:text-[#4fa3ff] transition">Tentang Rumahweb</Link></li>
            <li><Link href="#" className="hover:text-[#4fa3ff] transition">Pembayaran</Link></li>
            <li><Link href="#" className="hover:text-[#4fa3ff] transition">Knowledgebase</Link></li>
            <li><Link href="#" className="hover:text-[#4fa3ff] transition">Service Level Agreement</Link></li>
            <li><Link href="#" className="hover:text-[#4fa3ff] transition">Kebijakan Privasi</Link></li>
            <li><Link href="#" className="hover:text-[#4fa3ff] transition">We're Hiring!</Link></li>
          </ul>
        </div>

      </div>

      {/* COPYRIGHT BOTTOM */}
      <div className="max-w-7xl mx-auto mt-16 pt-6 border-t border-white/10 flex justify-center items-center">
        <p className="text-[10px] text-white/30 uppercase tracking-widest text-center">
          © 2026 PT. Pintu Data Indonesia. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;