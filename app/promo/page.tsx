"use client";
import { ArrowRight, BadgePercent, CheckCircle2, Clock, Zap } from 'lucide-react';
import Footer from '../footer';
import Navbar from '../navigasi';

export default function PromoPage() {
    const promos = [
        {
            title: 'Mega Flash Sale Hosting',
            discount: '70%',
            desc: 'Diskon gila-gilaan untuk paket Cloud Hosting tahunan. Stok terbatas!',
            code: 'FLASH70',
            validUntil: '31 Des 2025',
            color: 'bg-[#2D689F]' // Diubah ke Biru Tema
        },
        {
            title: 'Gratis Domain .COM',
            discount: 'FREE',
            desc: 'Beli paket hosting Business minimal 1 tahun, dapatkan domain .COM gratis.',
            code: 'FREEDOMAIN',
            validUntil: 'Selamanya',
            color: 'bg-blue-500' // Biru
        },
        {
            title: 'VPS Starter Pack',
            discount: '50%',
            desc: 'Diskon 50% untuk 3 bulan pertama berlangganan VPS tipe apa saja.',
            code: 'VPS50OFF',
            validUntil: 'Limited Time',
            color: 'bg-[#1e466e]' // Diubah ke Biru Gelap Tema
        }
    ];

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans">
            <Navbar />

            {/* --- HERO SECTION --- */}
            <section className="relative pt-40 pb-32 px-6 text-center overflow-hidden bg-gradient-to-r from-[#2D689F] to-[#CAD3DC]">
                <div className="absolute inset-0 bg-[url('/bg1.svg')] bg-cover bg-center opacity-10 mix-blend-overlay"></div>

                <div className="relative z-10 max-w-4xl mx-auto text-white">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-md border border-white/20 mb-6 mx-auto">
                        <BadgePercent className="w-5 h-5 text-yellow-400" />
                        <span className="text-sm font-bold tracking-wider uppercase">Spesial Offer</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl font-black mb-6 tracking-tight">
                        Promo & Diskon <br />
                        <span className="text-[#204262]">Terbaik Hari Ini</span>
                    </h1>
                    <p className="text-xl text-blue-100 max-w-2xl mx-auto leading-relaxed">
                        Hemat budget infrastruktur Anda dengan penawaran eksklusif dari PandaiHost.
                        Klaim kodenya sekarang sebelum kehabisan!
                    </p>
                </div>
            </section>

            {/* --- PROMO LIST --- */}
            {/* margin-top diubah dari -mt-20 menjadi -mt-10 agar posisi tabel lebih turun */}
            <section className="py-24 px-6 md:px-20 relative -mt-10 z-20">
                <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                    {promos.map((promo, index) => (
                        <div key={index} className="group bg-white rounded-[2.5rem] p-8 shadow-xl hover:-translate-y-2 transition-all duration-300 border border-slate-100 relative overflow-hidden">
                            {/* Decorative Gradient */}
                            <div className={`absolute top-0 left-0 w-full h-2 ${promo.color}`}></div>

                            <div className="flex justify-between items-start mb-6">
                                <div className={`w-16 h-16 rounded-2xl ${promo.color} text-white flex items-center justify-center shadow-lg font-black text-2xl`}>
                                    {promo.discount}
                                </div>
                                <div className="px-3 py-1 bg-slate-100 rounded-full text-xs font-bold text-slate-500 flex items-center gap-1">
                                    <Clock className="w-3 h-3" /> {promo.validUntil}
                                </div>
                            </div>

                            <h3 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                                {promo.title}
                            </h3>
                            <p className="text-slate-500 mb-8 leading-relaxed">
                                {promo.desc}
                            </p>

                            <div className="bg-slate-50 border-2 border-dashed border-slate-200 rounded-xl p-4 flex justify-between items-center group-hover:border-blue-300 transition-colors">
                                <div className="text-sm text-slate-400 font-bold uppercase tracking-wider">Masa Berlaku</div>
                                <div className="font-mono text-lg font-black text-slate-700 tracking-wider">
                                    {promo.code}
                                </div>
                            </div>

                            <button className="w-full mt-6 bg-[#4fa3ff] text-white py-4 rounded-xl font-bold hover:bg-blue-400 transition-all shadow-lg shadow-blue-200 hover:shadow-xl hover:-translate-y-1 flex items-center justify-center gap-2">
                                Klaim Promo <ArrowRight className="w-5 h-5" />
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {/* --- WHY CHOOSE PROMO? --- */}
            <section className="py-20 px-6 bg-white">
                <div className="max-w-6xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-extrabold text-slate-900 mb-4">Kenapa Harus <span className="text-[#4fa3ff]">PandaiHost?</span></h2>
                        <p className="text-slate-500 max-w-2xl mx-auto">Meski harga promo, kualitas tetap nomor satu. Kami tidak mengorbankan performa demi harga murah.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="p-8 rounded-[2rem] bg-blue-50 border border-blue-100 flex items-start gap-6">
                            <div className="w-12 h-12 rounded-full bg-blue-600 text-white flex-shrink-0 flex items-center justify-center">
                                <Zap className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-slate-900 mb-2">Performa Tinggi</h4>
                                <p className="text-slate-600">Server tetap menggunakan hardware enterprise grade, NVMe SSD, dan Network 10Gbps.</p>
                            </div>
                        </div>
                        <div className="p-8 rounded-[2rem] bg-green-50 border border-green-100 flex items-start gap-6">
                            <div className="w-12 h-12 rounded-full bg-green-600 text-white flex-shrink-0 flex items-center justify-center">
                                <CheckCircle2 className="w-6 h-6" />
                            </div>
                            <div>
                                <h4 className="text-xl font-bold text-slate-900 mb-2">Garansi Uptime</h4>
                                <p className="text-slate-600">Tetap mendapatkan jaminan uptime 99.9% dan support prioritas 24/7 tanpa kompromi.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}