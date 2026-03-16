"use client";
import { BookOpen, ShoppingCart, Briefcase, GraduationCap, Users, Layout, ShieldCheck, Maximize, Code } from 'lucide-react';
import Footer from '../footer';
import Navbar from '../navigasi';
import Link from 'next/link';

export default function ProdukPage() {
    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-500/30">
            <Navbar />

            {/* --- HERO SECTION --- */}
            <section className="relative pt-44 pb-20 px-6 overflow-hidden">
                {/* Background Patterns Removed */}
                
                {/* Geometric shapes from the design */}
                <div className="hidden lg:block absolute top-32 left-16 w-16 h-16 bg-slate-300/30 rotate-45 rounded-md"></div>
                <div className="hidden lg:block absolute top-48 left-12 w-12 h-12 border-4 border-slate-300/30 rotate-12 rounded-md"></div>
                <div className="hidden lg:block absolute top-64 right-24 w-10 h-10 border-4 border-slate-300/50 rounded-full"></div>
                <div className="hidden lg:block absolute top-80 right-16 w-0 h-0 border-l-[15px] border-r-[15px] border-t-[25px] border-transparent border-t-[#204262] opacity-80"></div>

                <div className="relative z-10 max-w-4xl mx-auto text-center">
                    <h1 className="text-4xl md:text-5xl lg:text-[54px] font-black leading-tight mb-6 text-slate-900 tracking-tight uppercase">
                        INOVASI DIGITAL UNTUK <br className="hidden md:block" /> MASA DEPAN
                    </h1>
                    <p className="text-base md:text-lg font-semibold text-slate-600 max-w-2xl mx-auto mb-16">
                        Solusi Aplikasi & Website Canggih Terpisah untuk <br className="hidden md:block"/> Kebutuhan Edukasi dan Korporat.
                    </p>
                </div>


            </section>

            {/* --- FEATURES SECTION --- */}
            <section className="py-16 px-6 bg-slate-50 relative z-10">
                <div className="max-w-6xl mx-auto">
                    <h3 className="text-2xl font-black text-center text-slate-900 mb-12">
                        FITUR UNGGULAN KAMI
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="flex gap-5 px-2">
                            <div className="w-12 h-12 shrink-0 bg-[#f0f4f8] text-[#204262] rounded-xl flex items-center justify-center border border-slate-200">
                                <Layout className="w-6 h-6"/>
                            </div>
                            <div>
                                <h4 className="text-[15px] font-black text-slate-900 mb-2">Desain Modern & Responsif</h4>
                                <p className="text-sm text-slate-600 font-medium leading-relaxed">
                                    Desain Modern & responsif yang cocok untuk Instansi Pendidikan.
                                </p>
                            </div>
                        </div>
                        
                        <div className="flex gap-5 px-2">
                            <div className="w-12 h-12 shrink-0 bg-[#f0f4f8] text-[#204262] rounded-xl flex items-center justify-center border border-slate-200">
                                <ShieldCheck className="w-6 h-6"/>
                            </div>
                            <div>
                                <h4 className="text-[15px] font-black text-slate-900 mb-2">Performa Tinggi & Keamanan</h4>
                                <p className="text-sm text-slate-600 font-medium leading-relaxed">
                                    Performa tinggi & Keamanan terjamin di sistem kami.
                                </p>
                            </div>
                        </div>
                        
                        <div className="flex gap-5 px-2">
                            <div className="w-12 h-12 shrink-0 bg-[#f0f4f8] text-[#204262] rounded-xl flex items-center justify-center border border-slate-200">
                                <Maximize className="w-6 h-6"/>
                            </div>
                            <div>
                                <h4 className="text-[15px] font-black text-slate-900 mb-2">Skalabilitas Mudah</h4>
                                <p className="text-sm text-slate-600 font-medium leading-relaxed">
                                    Skalabilitas mudah to elevate possibilities and scalability.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- PRODUCTS & SERVICES SECTION --- */}
            <section className="py-16 px-6 bg-slate-50 relative z-10">
                <div className="max-w-6xl mx-auto">
                    <h3 className="text-2xl font-black text-center text-slate-900 mb-12">
                        PRODUK & LAYANAN
                    </h3>
                    
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
                        {/* Education Category */}
                        <div className="bg-white p-8 rounded-[2rem] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)] border border-slate-100">
                            <div className="mb-6 flex items-center gap-3">
                                <div className="w-10 h-10 bg-blue-50 text-[#204262] rounded-xl flex items-center justify-center">
                                    <GraduationCap className="w-5 h-5" />
                                </div>
                                <h4 className="text-xl font-black text-slate-900">Education</h4>
                            </div>
                            
                            <div className="space-y-6">
                                {/* Item 1: Sistem Akademik */}
                                <div className="group bg-slate-50 border border-slate-100 p-5 rounded-2xl hover:border-[#4fa3ff]/40 transition-all hover:shadow-md hover:bg-white flex flex-col sm:flex-row gap-6 justify-between">
                                    <div className="flex-1">
                                        <div className="flex gap-3 mb-4 items-center">
                                            <div className="w-8 h-8 shrink-0 bg-[#204262] text-white rounded-lg flex items-center justify-center shadow-md">
                                                <GraduationCap className="w-4 h-4" />
                                            </div>
                                            <h5 className="font-bold text-[15px] text-slate-900 leading-none">Sistem Akademik (IRIS)</h5>
                                        </div>
                                        <p className="text-[12px] text-slate-500 mb-3 leading-relaxed">Platform bigdata untuk memudahkan proses transformasi administrasi menuju digitalisasi akademik.</p>
                                        <ul className="space-y-2 text-[13px] text-slate-600 font-medium">
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#4fa3ff]"></div>E-Academy & E-Meeting</li>
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#4fa3ff]"></div>Modul E-LSP & Smart Lab</li>
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#4fa3ff]"></div>Penerimaan Siswa Baru</li>
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#4fa3ff]"></div>Absensi & Penilaian Semester</li>
                                        </ul>
                                    </div>
                                    <div className="w-full sm:w-32 h-40 sm:h-auto rounded-xl overflow-hidden shadow-sm shrink-0 border border-slate-200">
                                        <img src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=400" alt="IRIS Dashboard" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                    </div>
                                </div>
                                
                                {/* Item 2: E-Prala */}
                                <div className="group bg-slate-50 border border-slate-100 p-5 rounded-2xl hover:border-[#4fa3ff]/40 transition-all hover:shadow-md hover:bg-white flex flex-col sm:flex-row gap-6 justify-between">
                                    <div className="flex-1">
                                        <div className="flex gap-3 mb-4 items-center">
                                            <div className="w-8 h-8 shrink-0 bg-[#204262] text-white rounded-lg flex items-center justify-center shadow-md">
                                                <Users className="w-4 h-4" />
                                            </div>
                                            <h5 className="font-bold text-[15px] text-slate-900 leading-none">E-Prala (SIM Taruna)</h5>
                                        </div>
                                        <p className="text-[12px] text-slate-500 mb-3 leading-relaxed">Sistem Informasi Monitoring untuk melakukan pendataan dan penilaian pada taruna.</p>
                                        <ul className="space-y-2 text-[13px] text-slate-600 font-medium">
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#4fa3ff]"></div>Manajemen Database Taruna</li>
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#4fa3ff]"></div>Penilaian Aktifitas & Akademik</li>
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#4fa3ff]"></div>Presensi Asrama / Non-Asrama</li>
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#4fa3ff]"></div>Master Ujian & Upload Laporan</li>
                                        </ul>
                                    </div>
                                    <div className="w-full sm:w-32 h-40 sm:h-auto rounded-xl overflow-hidden shadow-sm shrink-0 border border-slate-200">
                                        <img src="https://images.unsplash.com/photo-1544396821-4dd40b938ed3?auto=format&fit=crop&q=80&w=400" alt="E-Prala Mockup" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                    </div>
                                </div>

                                {/* Item 3: E-Learning */}
                                <div className="group bg-slate-50 border border-slate-100 p-5 rounded-2xl hover:border-[#4fa3ff]/40 transition-all hover:shadow-md hover:bg-white flex flex-col sm:flex-row gap-6 justify-between">
                                    <div className="flex-1">
                                        <div className="flex gap-3 mb-4 items-center">
                                            <div className="w-8 h-8 shrink-0 bg-[#204262] text-white rounded-lg flex items-center justify-center shadow-md">
                                                <BookOpen className="w-4 h-4" />
                                            </div>
                                            <h5 className="font-bold text-[15px] text-slate-900 leading-none">E-Learning Platform</h5>
                                        </div>
                                        <p className="text-[12px] text-slate-500 mb-3 leading-relaxed">Pembelajaran online interaktif dengan materi fleksibel, penilaian, dan persyaratan teknis terpadu.</p>
                                        <ul className="space-y-2 text-[13px] text-slate-600 font-medium">
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#4fa3ff]"></div>Basic Source Search (Pencarian Kelas)</li>
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#4fa3ff]"></div>Filter Pencarian Modul & Materi</li>
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#4fa3ff]"></div>Fitur Absensi Kelas (Instruktur)</li>
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#4fa3ff]"></div>Pantau Kehadiran & Aktivitas Peserta</li>
                                        </ul>
                                    </div>
                                    <div className="w-full sm:w-32 h-40 sm:h-auto rounded-xl overflow-hidden shadow-sm shrink-0 border border-slate-200">
                                        <img src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=400" alt="E-Learning Mockup" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                    </div>
                                </div>
                            </div>
                        </div>
                        
                        {/* Corporate Category */}
                        <div className="bg-white p-8 rounded-[2rem] shadow-[0_10px_30px_-15px_rgba(0,0,0,0.05)] border border-slate-100">
                            <div className="mb-6 flex items-center gap-3">
                                <div className="w-10 h-10 bg-blue-50 text-[#204262] rounded-xl flex items-center justify-center">
                                    <Briefcase className="w-5 h-5" />
                                </div>
                                <h4 className="text-xl font-black text-slate-900">Corporate</h4>
                            </div>
                            
                            <div className="space-y-6">
                                {/* Item 1: E-commerce */}
                                <div className="group bg-slate-50 border border-slate-100 p-5 rounded-2xl hover:border-[#4fa3ff]/40 transition-all hover:shadow-md hover:bg-white flex flex-col sm:flex-row gap-6 justify-between">
                                    <div className="flex-1">
                                        <div className="flex gap-3 mb-4 items-center">
                                            <div className="w-8 h-8 shrink-0 bg-[#204262] text-white rounded-lg flex items-center justify-center shadow-md">
                                                <ShoppingCart className="w-4 h-4" />
                                            </div>
                                            <h5 className="font-bold text-[15px] text-slate-900 leading-none">E-commerce Platform</h5>
                                        </div>
                                        <ul className="space-y-2 text-[13px] text-slate-600 font-medium">
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#4fa3ff]"></div>Manj. Katalog Produk</li>
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#4fa3ff]"></div>Sistem Pembayaran Aman</li>
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#4fa3ff]"></div>Pelacakan Pesanan</li>
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#4fa3ff]"></div>Analisis Penjualan</li>
                                        </ul>
                                    </div>
                                    <div className="w-full sm:w-32 h-40 sm:h-auto rounded-xl overflow-hidden shadow-sm shrink-0 border border-slate-200">
                                        <img src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?auto=format&fit=crop&q=80&w=400" alt="E-commerce Mockup" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                    </div>
                                </div>
                                
                                {/* Item 2: Website Profil */}
                                <div className="group bg-slate-50 border border-slate-100 p-5 rounded-2xl hover:border-[#4fa3ff]/40 transition-all hover:shadow-md hover:bg-white flex flex-col sm:flex-row gap-6 justify-between">
                                    <div className="flex-1">
                                        <div className="flex gap-3 mb-4 items-center">
                                            <div className="w-8 h-8 shrink-0 bg-[#204262] text-white rounded-lg flex items-center justify-center shadow-md">
                                                <Code className="w-4 h-4" />
                                            </div>
                                            <h5 className="font-bold text-[15px] text-slate-900 leading-none">Website Profil Perusahaan</h5>
                                        </div>
                                        <ul className="space-y-2 text-[13px] text-slate-600 font-medium">
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#4fa3ff]"></div>Tentang Kami & Tim</li>
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#4fa3ff]"></div>Layanan & Portofolio</li>
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#4fa3ff]"></div>Testimoni Klien</li>
                                            <li className="flex items-center gap-2"><div className="w-1.5 h-1.5 rounded-full bg-[#4fa3ff]"></div>Formulir Kontak</li>
                                        </ul>
                                    </div>
                                    <div className="w-full sm:w-32 h-40 sm:h-auto rounded-xl overflow-hidden shadow-sm shrink-0 border border-slate-200">
                                        <img src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=400" alt="Website Mockup" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
