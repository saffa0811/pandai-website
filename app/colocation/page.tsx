"use client";
import { Check, ShieldCheck, Maximize, RefreshCcw, Zap } from 'lucide-react';
import Footer from '../footer';
import Navbar from '../navigasi';
import Link from 'next/link';

export default function ColocationPage() {
    const makassarPlans = [
        {
            name: 'IDC Makassar',
            price: 'Rp 1.500.000',
            originalPrice: 'Rp 1.800.000',
            period: 'Monthly Package',
            specs: [
                '1 U Chasis Rackmount',
                'UpTo 1 Gbps Bandwidth',
                '250 Watt Max PSU',
                '1 Public IP Address'
            ],
            link: '/checkout/idc-makassar',
            isPopular: false,
        },
        {
            name: 'NeuCentrIX Makassar',
            price: 'Rp 1.200.000',
            originalPrice: 'Rp 1.700.000',
            period: 'Monthly Package',
            specs: [
                '1 U Chasis Rackmount',
                'UpTo 1 Gbps Bandwidth',
                '250 Watt Max PSU',
                '1 Public IP Address'
            ],
            link: '/checkout/neucentrix-makassar',
            isPopular: false,
        },
        {
            name: 'Grahapena',
            price: 'Rp 1.000.000',
            originalPrice: 'Rp 1.500.000',
            period: 'Monthly Package',
            specs: [
                '1 U Chasis Rackmount',
                'UpTo 1 Gbps Bandwidth',
                '250 Watt Max PSU',
                '1 Public IP Address'
            ],
            link: '/checkout/grahapena',
            discount: 'SPECIAL PRICE',
            isPopular: true,
        }
    ];

    const jakartaPlans = [
        {
            name: 'IDC Duren 3',
            price: 'Rp 1.200.000',
            originalPrice: 'Rp 1.500.000',
            period: 'Monthly Package',
            specs: [
                '1 U Chasis Rackmount',
                'UpTo 1 Gbps Bandwidth',
                '250 Watt Max PSU',
                '1 Public IP Address'
            ],
            link: '/checkout/idc-duren-3',
            isPopular: false,
        },
        {
            name: 'CYBER 1 APJII',
            price: 'Rp 1.500.000',
            originalPrice: 'Rp 1.700.000',
            period: 'Monthly Package',
            specs: [
                '1 U Chasis Rackmount',
                'UpTo 1 Gbps Bandwidth',
                '250 Watt Max PSU',
                '1 Public IP Address'
            ],
            link: '/checkout/cyber-1-apjii',
            isPopular: false,
        },
        {
            name: 'DCI Cibitung',
            price: 'Rp 2.500.000',
            originalPrice: 'Rp 2.800.000',
            period: 'Monthly Package',
            specs: [
                '1 U Chasis Rackmount',
                'UpTo 1 Gbps Bandwidth',
                '250 Watt Max PSU',
                '1 Public IP Address'
            ],
            link: '/checkout/dci-cibitung',
            isPopular: false,
        }
    ];

    const PlanCard = ({ plan }: { plan: any }) => (
        <div className="relative p-8 rounded-[2rem] bg-white text-slate-900 shadow-xl border-4 border-[#2D689F] hover:shadow-2xl hover:border-[#4fa3ff] hover:-translate-y-2 transition-all duration-300 flex flex-col group">
            {plan.discount && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-[100%] bg-red-600 text-white text-[11px] font-black italic px-8 py-1.5 rounded-t-xl tracking-widest uppercase shadow-md">
                    {plan.discount}
                </div>
            )}
            
            <div className="text-center mb-6">
                <div className="text-sm font-bold text-red-500 line-through mb-1">{plan.originalPrice}</div>
                <div className="flex items-center justify-center baseline mb-2">
                    <span className="text-3xl md:text-[40px] font-black text-[#0a142f] tracking-tight">{plan.price}</span>
                </div>
                <div className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">
                    {plan.period}
                </div>
            </div>

            <ul className="space-y-3 flex-1 mb-6 border-b border-t py-6 border-slate-100">
                {plan.specs.map((feat: string, k: number) => (
                    <li key={k} className="flex items-center gap-2 text-sm">
                        <Check className="w-5 h-5 text-orange-500 shrink-0" strokeWidth={3} />
                        <span className="font-bold text-[#0a142f] text-[13px]">{feat}</span>
                    </li>
                ))}
            </ul>

            <div className="text-center mb-6">
                <h3 className="text-lg font-bold text-slate-500 uppercase tracking-widest">{plan.name}</h3>
            </div>

            <Link 
                href={plan.link} 
                className="w-full py-3.5 rounded-full font-bold transition-all text-center block bg-transparent border-2 border-slate-200 text-slate-600 hover:bg-[#204262] hover:border-[#204262] hover:text-white"
            >
                Order Sekarang
            </Link>
        </div>
    );

    return (
        <div className="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-blue-500/30">
            <Navbar />

            {/* --- HERO SECTION --- */}
            <section className="relative pt-44 pb-20 px-6 overflow-hidden bg-white">
                <div className="absolute inset-0 max-w-[1400px] mx-auto overflow-hidden pointer-events-none">
                    <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-blue-100/50 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3"></div>
                    <div className="absolute top-40 right-40 w-16 h-16 bg-blue-500 rounded-full"></div>
                    <div className="absolute top-24 right-24 w-12 h-12 bg-orange-500 rounded-full"></div>
                    <div className="absolute top-60 right-64 w-20 h-20 bg-[#204262] rounded-full"></div>
                </div>

                <div className="relative z-10 max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-16">
                    <div className="flex-1 text-center md:text-left">
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-black leading-tight mb-6 text-[#111]">
                            Colocation <br />
                            <span className="text-[#111]">Data Center</span>
                        </h1>
                        <p className="text-lg md:text-xl font-medium text-[#4fa3ff] max-w-xl mx-auto md:mx-0 mb-12 italic">
                            Dapatkan Infrastruktur TI Tangguh, Uptime Maksimal, dan Keamanan Tinggi untuk Bisnis Anda
                        </p>
                        
                        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
                            <div className="flex flex-col items-center">
                                <div className="w-16 h-16 mb-3 bg-[#4fa3ff] rounded-t-[1.5rem] rounded-b-[1.5rem] flex items-center justify-center text-white shadow-xl">
                                    <ShieldCheck className="w-8 h-8" strokeWidth={1.5} />
                                </div>
                                <div className="bg-[#4fa3ff] text-white text-[11px] font-bold w-full rounded-b-xl py-2 mt-[-10px] z-10 relative leading-tight px-2">
                                    Keamanan<br/>Terjamin
                                </div>
                            </div>
                            
                            <div className="flex flex-col items-center">
                                <div className="w-16 h-16 mb-3 bg-[#4fa3ff] rounded-t-[1.5rem] rounded-b-[1.5rem] flex items-center justify-center text-white shadow-xl">
                                    <Maximize className="w-8 h-8" strokeWidth={1.5} />
                                </div>
                                <div className="bg-[#4fa3ff] text-white text-[11px] font-bold w-full rounded-b-xl py-2 mt-[-10px] z-10 relative leading-tight px-2">
                                    Skalabilitas<br/>Tanpa Batas
                                </div>
                            </div>

                            <div className="flex flex-col items-center">
                                <div className="w-16 h-16 mb-3 bg-[#4fa3ff] rounded-t-[1.5rem] rounded-b-[1.5rem] flex items-center justify-center text-white shadow-xl">
                                    <RefreshCcw className="w-8 h-8" strokeWidth={1.5} />
                                </div>
                                <div className="bg-[#4fa3ff] text-white text-[11px] font-bold w-full rounded-b-xl py-2 mt-[-10px] z-10 relative leading-tight px-2">
                                    Backup<br/>Pemulihan
                                </div>
                            </div>
                            
                            <div className="flex flex-col items-center">
                                <div className="w-16 h-16 mb-3 bg-[#4fa3ff] rounded-t-[1.5rem] rounded-b-[1.5rem] flex items-center justify-center text-white shadow-xl">
                                    <Zap className="w-8 h-8" strokeWidth={1.5} />
                                </div>
                                <div className="bg-[#4fa3ff] text-white text-[11px] font-bold w-full rounded-b-xl py-2 mt-[-10px] z-10 relative leading-tight px-2">
                                    Daya Listrik<br/>Stabil
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="flex-1 relative w-full hidden md:block">
                        <div className="relative w-full aspect-square max-w-[600px] mx-auto group">
                            <img src="https://images.unsplash.com/photo-1558494949-ef010cbdcc31?auto=format&fit=crop&q=80&w=800" alt="Data Center Servers" className="rounded-[2.5rem] object-cover h-[450px] w-full shadow-2xl mix-blend-multiply border-4 border-slate-100" />
                        </div>
                    </div>
                </div>
            </section>

            {/* --- PRICING PLANS --- */}
            <section className="py-20 px-6 bg-slate-50 relative z-20">
                <div className="max-w-7xl mx-auto pb-10">
                    
                    {/* MAKASSAR DATA CENTER */}
                    <div className="mb-20">
                        <div className="flex items-center justify-center gap-3 mb-10 text-[#2D689F]">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none" className="w-6 h-6"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                            <h2 className="text-3xl font-bold tracking-tight">Makassar Data Center</h2>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 relative">
                            {makassarPlans.map((plan, i) => (
                                <PlanCard key={i} plan={plan} />
                            ))}
                            
                            {/* Contact Card for Desktop overlapping to the right */}
                            <div className="hidden xl:flex absolute -right-20 top-1/2 -translate-y-1/2 translate-x-full lg:w-80 p-8 bg-white border border-slate-200 rounded-[2rem] shadow-xl flex-col justify-center items-center text-center">
                                <h3 className="text-xl font-medium text-[#204262] mb-6">
                                    Keamanan Data Anda, <br/>
                                    <span className="font-bold text-[#4fa3ff]">Infrastruktur Kami</span>
                                </h3>
                                <div className="text-red-500 text-6xl mb-2">"</div>
                                <p className="text-xs italic text-slate-500 mb-8 border-b border-t border-slate-100 py-4 font-medium">
                                    Optimalkan operasi Bisnis dengan layanan Colocation kami, yang memberikan solusi penyimpanan server yang aman, scalable, dan selalu siap menghadapi tantangan masa depan
                                </p>
                                
                                <div className="w-full">
                                    <span className="text-sm font-bold text-slate-800 uppercase tracking-widest mb-3 block">contact me</span>
                                    <a href="https://wa.me/6288242944424" className="w-full py-4 rounded-full font-bold bg-[#2D689F] hover:bg-[#204262] text-white flex items-center justify-center gap-3 transition-colors shadow-lg">
                                        <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.347-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.876 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
                                        +62 882-4294-4424
                                    </a>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* JAKARTA DATA CENTER */}
                    <div>
                        <div className="flex items-center justify-center gap-3 mb-10 text-orange-500">
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="currentColor" stroke="none" className="w-6 h-6"><path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/></svg>
                            <h2 className="text-3xl font-bold tracking-tight">Jakarta Data Center</h2>
                        </div>
                        
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12 lg:w-3/4 mx-auto lg:mx-0">
                            {jakartaPlans.map((plan, i) => (
                                <PlanCard key={i} plan={plan} />
                            ))}
                        </div>
                        
                        {/* Mobile Contact visible only on small screens */}
                        <div className="xl:hidden mt-16 p-8 bg-white border border-slate-200 rounded-[2rem] shadow-xl flex flex-col justify-center items-center text-center">
                            <h3 className="text-xl font-medium text-[#204262] mb-6">
                                Keamanan Data Anda, <br/>
                                <span className="font-bold text-[#4fa3ff]">Infrastruktur Kami</span>
                            </h3>
                            <div className="w-full max-w-sm">
                                <span className="text-sm font-bold text-slate-800 uppercase tracking-widest mb-3 block">contact me</span>
                                <a href="https://wa.me/6288242944424" className="w-full py-4 rounded-full font-bold bg-[#2D689F] hover:bg-[#204262] text-white flex items-center justify-center gap-3 transition-colors shadow-lg">
                                    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.347-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.876 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z"/></svg>
                                    +62 882-4294-4424
                                </a>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <Footer />
        </div>
    );
}
