"use client";
import { Check, Cpu, HardDrive, Shield, Zap, Lock } from 'lucide-react';
import Footer from '../footer';
import Navbar from '../navigasi';
import Link from 'next/link';
import { useState } from 'react';

export default function ServerPage() {
    const plans = [
        {
            name: 'KVM 1',
            price: 'Rp 116.900',
            originalPrice: 'Rp 330.000',
            period: '/bln',
            image: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=400&h=300',
            specs: [
                '1 vCPU core',
                '4 GB RAM',
                '50 GB NVMe disk space',
                '4 TB bandwidth'
            ],
            link: '/checkout/kvm-1',
            discount: 'DISKON 65%',
            isPopular: false,
        },
        {
            name: 'KVM 2',
            price: 'Rp 155.900',
            originalPrice: 'Rp 427.000',
            period: '/bln',
            image: 'https://images.unsplash.com/photo-1597852074816-d933c7d2b988?auto=format&fit=crop&q=80&w=400&h=300',
            specs: [
                '2 vCPU core',
                '8 GB RAM',
                '100 GB NVMe disk space',
                '8 TB bandwidth'
            ],
            link: '/checkout/kvm-2',
            discount: 'DISKON 62%',
            isPopular: true,
        },
        {
            name: 'KVM 4',
            price: 'Rp 213.900',
            originalPrice: 'Rp 670.000',
            period: '/bln',
            image: 'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=400&h=300',
            specs: [
                '4 vCPU core',
                '16 GB RAM',
                '200 GB NVMe disk space',
                '16 TB bandwidth'
            ],
            link: '/checkout/kvm-4',
            discount: 'DISKON 68%',
            isPopular: false,
        },
        {
            name: 'KVM 8',
            price: 'Rp 426.900',
            originalPrice: 'Rp 1.303.000',
            period: '/bln',
            image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=400&h=300',
            specs: [
                '8 vCPU core',
                '32 GB RAM',
                '400 GB NVMe disk space',
                '32 TB bandwidth'
            ],
            link: '/checkout/kvm-8',
            discount: 'DISKON 65%',
            isPopular: false,
        }
    ];

    // Default ke index 1 (KVM 2) karena diset sebagai isPopular
    const [selectedPlanIndex, setSelectedPlanIndex] = useState(1);

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-500/30">
            <Navbar />

            {/* --- HERO SECTION --- */}
            <section className="relative pt-44 pb-32 px-6 overflow-hidden bg-gradient-to-r from-[#2D689F] to-[#CAD3DC]">
                {/* Abstract Background */}
                <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-white/40 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/2"></div>
                <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-400/20 rounded-full blur-[100px] translate-y-1/2 -translate-x-1/2"></div>
                <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-10 mix-blend-overlay"></div>

                <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
                    <div className="flex-1 text-center md:text-left">
                        <span className="inline-block px-4 py-2 rounded-full bg-white/20 border border-white/30 text-white text-sm font-bold tracking-widest mb-6 uppercase backdrop-blur-md shadow-sm">
                            Diskon 69% AI managed VPS hosting
                        </span>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight mb-8 text-white">
                            Kelola VPS dengan <br />
                            <span className="text-[#204262]">
                                AI agent pribadi
                            </span>
                        </h1>
                        <ul className="space-y-4 mb-10 inline-block text-left text-sm md:text-base">
                            <li className="flex items-center gap-3 text-white font-medium text-shadow-sm">
                                <Check className="text-green-400 w-5 h-5 flex-shrink-0 drop-shadow-sm" /> Prosesor AMD EPYC dan NVMe SSD
                            </li>
                            <li className="flex items-center gap-3 text-white font-medium text-shadow-sm">
                                <Check className="text-green-400 w-5 h-5 flex-shrink-0 drop-shadow-sm" /> Gratis backup mingguan
                            </li>
                            <li className="flex items-center gap-3 text-white font-medium text-shadow-sm">
                                <Check className="text-green-400 w-5 h-5 flex-shrink-0 drop-shadow-sm" /> Lindungi & optimalkan web dengan AI
                            </li>
                        </ul>
                        <div className="mb-8 md:text-left text-center">
                            <p className="text-white/80 text-sm mb-1 font-semibold uppercase tracking-wider">Mulai dari</p>
                            <div className="text-4xl font-black text-white drop-shadow-md">Rp116.900<span className="text-lg font-bold text-white/80">/bln</span></div>
                        </div>
                        <div className="flex flex-col sm:flex-row items-center gap-6 justify-center md:justify-start">
                            <button className="bg-[#4fa3ff] hover:bg-blue-400 w-full sm:w-auto text-white px-10 py-4 rounded-xl font-bold text-lg transition-all shadow-xl hover:shadow-2xl hover:-translate-y-1">
                                Cek promo
                            </button>
                            <div className="flex items-center gap-2 text-white/90 text-sm font-semibold drop-shadow-sm">
                                <Shield className="w-4 h-4" /> Jaminan 30 hari uang kembali
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 relative w-full">
                        {/* Visual server illustration - Adapted for Light Theme Hero */}
                        <div className="relative w-full aspect-square max-w-[500px] mx-auto group">
                            {/* Glow Effect behind */}
                            <div className="absolute inset-0 bg-blue-400/30 rounded-full blur-[80px] scale-90 group-hover:scale-100 transition-transform duration-700"></div>

                            <div className="relative h-full bg-gradient-to-br from-white/80 to-white/40 backdrop-blur-2xl rounded-[2.5rem] border border-white/60 p-5 md:p-8 flex gap-4 md:gap-6 shadow-[0_30px_60px_-15px_rgba(0,0,0,0.1)] transition-all duration-300 hover:shadow-[0_40px_80px_-20px_rgba(32,66,98,0.15)]">

                                {/* Left: Animated Graph (Diagram) */}
                                <div className="flex-1 bg-slate-50/30 rounded-[1.8rem] p-4 md:p-5 flex items-end justify-between gap-1 md:gap-2 border border-white/40 shadow-inner">
                                    {[35, 60, 45, 80, 55, 90, 40, 75, 50, 95].map((h, i) => (
                                        <div
                                            key={i}
                                            className="w-full bg-white/40 rounded-full relative overflow-hidden"
                                            style={{ height: '100%' }}
                                        >
                                            <div
                                                className="absolute bottom-0 left-0 w-full bg-[#204262] rounded-full transition-all duration-700 ease-out group-hover:bg-[#2D689F]"
                                                style={{ height: `${h}%`, opacity: 0.8 + (i % 2) * 0.2 }}
                                            ></div>
                                        </div>
                                    ))}
                                </div>

                                {/* Right: Status & Specs (Teks) */}
                                <div className="w-28 md:w-36 flex flex-col justify-between">
                                    {/* Header Status */}
                                    <div className="bg-white/50 p-3 rounded-[1.2rem] border border-white/50 shadow-sm backdrop-blur-md">
                                        <div className="flex items-center gap-2 mb-1">
                                            <span className="relative flex h-2.5 w-2.5">
                                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
                                                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-green-500"></span>
                                            </span>
                                            <span className="font-bold text-slate-700 text-[10px] uppercase tracking-wide">Online</span>
                                        </div>
                                        <div className="text-[10px] font-mono text-slate-500 pl-4.5">SRV-01</div>
                                    </div>

                                    {/* Specs Vertical */}
                                    <div className="flex flex-col gap-3">
                                        <div className="bg-white/80 p-3 rounded-[1.2rem] shadow-sm border border-white hover:bg-white transition-colors group/card">
                                            <div className="p-2 bg-blue-50 rounded-xl text-[#4fa3ff] w-fit mb-2"><Cpu size={16} className="md:w-[18px] md:h-[18px]" /></div>
                                            <div className="text-[10px] text-slate-400 font-bold uppercase">CPU</div>
                                            <div className="font-bold text-slate-800 text-xs truncate">AMD EPYC</div>
                                        </div>
                                        <div className="bg-white/80 p-3 rounded-[1.2rem] shadow-sm border border-white hover:bg-white transition-colors group/card">
                                            <div className="p-2 bg-blue-50 rounded-xl text-[#4fa3ff] w-fit mb-2"><HardDrive size={16} className="md:w-[18px] md:h-[18px]" /></div>
                                            <div className="text-[10px] text-slate-400 font-bold uppercase">Storage</div>
                                            <div className="font-bold text-slate-800 text-xs truncate">NVMe gen4</div>
                                        </div>
                                    </div>
                                </div>

                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* --- PRICING PLANS --- */}
            <section className="py-20 px-6 bg-slate-50 relative z-20">
                <div className="max-w-7xl mx-auto">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-5xl font-black text-slate-900 mb-6">Berani memulai dengan promo <br className="hidden md:block"/> terbesar Pandai Host</h2>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {plans.map((plan, i) => {
                            // Gunakan hover untuk mengubah background menjadi gelap modern, dan state isPopular default (atau hover target)
                            const isSelected = selectedPlanIndex === i;

                            return (
                                <div 
                                    key={i} 
                                    onMouseEnter={() => setSelectedPlanIndex(i)}
                                    className={`relative p-8 rounded-3xl transition-all duration-300 flex flex-col cursor-pointer hover:-translate-y-2
                                        ${isSelected 
                                            ? 'bg-[#204262] text-white shadow-2xl shadow-blue-900/20 ring-4 ring-blue-500/10' 
                                            : 'bg-white text-slate-900 shadow-xl border border-slate-100 shadow-slate-200/50'
                                        }`}
                                >
                                    {plan.isPopular && (
                                        <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#4fa3ff] text-white text-[10px] font-bold px-6 py-1.5 rounded-full tracking-widest uppercase shadow-lg z-10">
                                            Terpopuler
                                        </div>
                                    )}

                                    <div className="flex justify-between items-start mb-6 w-full">
                                        <h3 className={`text-2xl font-black transition-colors ${isSelected ? 'text-white' : 'text-[#0a142f]'}`}>{plan.name}</h3>
                                        <span className={`text-[10px] font-bold px-3 py-1.5 rounded-full uppercase tracking-wider transition-colors
                                            ${isSelected 
                                                ? 'bg-transparent text-white' 
                                                : 'bg-[#e9f1ff] text-[#4fa3ff]'
                                            }`}
                                        >
                                            {plan.discount}
                                        </span>
                                    </div>

                                    {/* GAMBAR PRODUK */}
                                    <div className={`mb-6 rounded-2xl overflow-hidden relative h-40 w-full border ${isSelected ? 'bg-[#16314b] border-white/10' : 'bg-slate-100 border-slate-200/50'}`}>
                                        <img 
                                            src={plan.image} 
                                            alt={plan.name} 
                                            className={`object-cover w-full h-full transition-transform duration-700 ease-out ${isSelected ? 'scale-110 blur-0' : 'scale-100'}`} 
                                        />
                                        <div className={`absolute inset-0 bg-gradient-to-t transition-colors duration-300 ${isSelected ? 'from-[#204262] via-[#204262]/30 to-transparent' : 'from-white/10 to-transparent'}`}></div>
                                    </div>

                                    <div className="mb-6">
                                        <div className={`text-sm mb-1 font-medium transition-colors ${isSelected ? 'text-slate-400' : 'text-[#8890a5]'}`}>{plan.originalPrice}</div>
                                        <div className="flex items-baseline mb-2">
                                            <span className={`text-3xl font-black transition-colors ${isSelected ? 'text-white' : 'text-[#0a142f]'}`}>{plan.price}</span>
                                            <span className={`ml-1 text-sm font-semibold transition-colors ${isSelected ? 'text-slate-400' : 'text-[#8890a5]'}`}>{plan.period}</span>
                                        </div>
                                        <div className={`text-[11px] leading-relaxed font-medium transition-colors ${isSelected ? 'text-slate-300' : 'text-[#5e6983]'}`}>
                                            Biaya perpanjangan {plan.originalPrice}{plan.period} untuk 2 tahun. Bisa dibatalkan kapan saja.
                                        </div>
                                    </div>

                                    {/* FITUR / SPESIFIKASI */}
                                    <ul className="space-y-4 flex-1 mb-8">
                                        {plan.specs.map((feat, k) => (
                                            <li key={k} className="flex items-center gap-3 text-sm">
                                                <div className={`shrink-0 flex items-center justify-center p-1 rounded-full transition-colors ${isSelected ? 'bg-white/10' : 'bg-[#e9f1ff]'}`}>
                                                    <Check className={`w-3.5 h-3.5 transition-colors ${isSelected ? 'text-white' : 'text-[#4fa3ff]'}`} style={{ strokeWidth: 3 }} />
                                                </div>
                                                <span className={`font-medium transition-colors ${isSelected ? 'text-white' : 'text-[#0a142f]'}`}>{feat}</span>
                                            </li>
                                        ))}
                                    </ul>

                                    {/* LINK PRODUK */}
                                    <Link 
                                        href={plan.link} 
                                        className={`w-full py-4 rounded-xl font-bold transition-all text-center block ${isSelected ? 'bg-white text-[#204262] hover:bg-slate-100 shadow-md' : 'bg-[#4fa3ff] text-white hover:bg-blue-400 shadow-md shadow-blue-500/20'}`}
                                    >
                                        Pilih paket
                                    </Link>

                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* --- FEATURES LIST --- */}
            <section className="py-16 px-6 bg-slate-50">
                <div className="max-w-5xl mx-auto bg-white rounded-[2.5rem] p-8 md:p-12 shadow-xl border border-slate-100 relative overflow-hidden">
                    <div className="absolute -top-32 -right-32 w-64 h-64 bg-blue-50 rounded-full blur-[80px]"></div>
                    <div className="absolute -bottom-32 -left-32 w-64 h-64 bg-indigo-50 rounded-full blur-[80px]"></div>
                    
                    <h3 className="text-xl md:text-2xl font-black text-center text-slate-900 mb-10 relative z-10">
                        Setiap paket punya <span className="text-[#4fa3ff]">fitur yang Anda butuhkan</span> dan keunggulan lainnya
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-y-6 gap-x-8 text-sm md:text-base relative z-10">
                        {[
                            'Prosesor AMD EPYC',
                            'Gratis backup mingguan',
                            'Public API',
                            'NVMe SSD storage',
                            'Manajemen Firewall',
                            'AI Assistant berbasis MCP',
                            'Data center di seluruh dunia',
                            'Kecepatan Jaringan 1 Gbps',
                            'Domain gratis selama 1 tahun'
                        ].map((feature, i) => (
                            <div key={i} className="flex items-center gap-3">
                                <div className="p-1 rounded-full bg-green-50 shrink-0">
                                    <Check className="w-4 h-4 text-green-500" />
                                </div>
                                <span className="text-slate-700 font-semibold">{feature}</span>
                            </div>
                        ))}
                    </div>
                </div>
                <p className="text-center text-slate-500 font-medium text-xs mt-8 max-w-3xl mx-auto">
                    Paket harus lunas dibayar di awal. Harga bulanan yang ditampilkan adalah total harga produk dibagi durasi paket.
                </p>
            </section>

            {/* --- BOTTOM CARDS --- */}
            <section className="py-20 px-6 bg-slate-50">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-3xl md:text-5xl font-black text-center text-slate-900 mb-12">
                        VPS hosting aman, cepat, dan <br className="hidden md:block"/> andal
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="bg-white rounded-[2.5rem] p-8 shadow-lg hover:shadow-xl border border-slate-100 transition-all flex flex-col items-center justify-center min-h-[250px] relative overflow-hidden group">
                            <div className="absolute inset-0 bg-blue-50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <Cpu className="w-16 h-16 text-slate-300 mb-6 group-hover:text-[#4fa3ff] transition-colors duration-500 relative z-10" />
                            <h3 className="text-3xl font-black text-slate-800 group-hover:text-[#204262] transition-colors relative z-10">AMD EPYC™</h3>
                        </div>
                        <div className="bg-white rounded-[2.5rem] p-8 shadow-lg hover:shadow-xl border border-slate-100 transition-all flex flex-col items-center justify-center min-h-[250px] relative overflow-hidden group">
                            <div className="absolute inset-0 bg-blue-50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="w-24 h-24 rounded-full border border-blue-100 flex items-center justify-center mb-0 relative group-hover:border-[#4fa3ff]/40 transition-colors z-10 bg-white group-hover:bg-transparent">
                                <div className="absolute inset-0 rounded-full bg-blue-400 animate-ping opacity-20"></div>
                                <Zap className="w-10 h-10 text-[#4fa3ff]" />
                            </div>
                        </div>
                        <div className="bg-white rounded-[2.5rem] p-8 shadow-lg hover:shadow-xl border border-slate-100 transition-all flex flex-col items-center justify-center min-h-[250px] relative overflow-hidden group">
                            <div className="absolute inset-0 bg-blue-50 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                            <div className="absolute top-6 right-6 p-2 rounded-xl bg-slate-50 relative z-10">
                                <Lock className="w-5 h-5 text-slate-400 group-hover:text-[#4fa3ff] transition-colors" />
                            </div>
                            <h3 className="text-4xl font-black text-slate-300 group-hover:text-[#204262] transition-colors duration-500 relative z-10 mt-4">API</h3>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
