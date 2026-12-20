import { useEffect, useState } from 'react';
import { Link, usePage } from '@inertiajs/react';
import { Menu, X, MapPin, Clock, Phone, CheckCircle2, AlertCircle } from 'lucide-react';
import { Button } from '@/Components/ui/Button';
import { ScrollProgressBar } from '@/Components/ui/ScrollReveal';

const NAV_LINKS = [
    { label: 'Beranda', routeName: 'home', match: '/' },
    { label: 'Program Belajar', routeName: 'programs', match: '/program-belajar' },
    { label: 'Pengajar', routeName: 'teachers', match: '/pengajar' },
    { label: 'Tentang Kami', routeName: 'about', match: '/tentang-kami' },
    { label: 'Kontak', routeName: 'contact', match: '/kontak' },
];

export default function PublicLayout({ children }) {
    const { url, props } = usePage();
    const { site, flash } = props;
    const [mobileOpen, setMobileOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 12);
        onScroll();
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    const isActive = (match) => {
        if (match === '/') return url === '/';
        return url.startsWith(match);
    };

    return (
        <div className="min-h-screen flex flex-col bg-[#FFFDF8] text-[#292638]">
            <ScrollProgressBar />
            {/* Sticky Navbar — 5 Menu Utama + CTA Pendaftaran */}
            <header
                className={`sticky top-0 z-40 border-b transition-all duration-300 ${scrolled
                    ? 'bg-white/95 backdrop-blur-md border-[#e6e0f0] shadow-soft'
                    : 'bg-white/90 backdrop-blur-md border-[#f0ecf6]'
                    }`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 flex items-center justify-between gap-4">
                    <Link href={route('home')} className="flex items-center gap-2.5 shrink-0">
                        <img
                            src="/images/smart-child-logo.jpg"
                            alt="Logo Smart Child"
                            className="h-11 w-11 rounded-xl object-contain bg-white p-0.5 shadow-sm border border-[#f0ecf6]"
                        />
                        <div className="leading-tight">
                            <span className="block font-display text-lg font-extrabold text-[#292638] tracking-tight">
                                {site?.name || 'Smart Child'}
                            </span>
                            <span className="block text-[10px] font-semibold text-[#00A8A2]">
                                Bimbingan Belajar
                            </span>
                        </div>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden lg:flex items-center gap-7" aria-label="Navigasi utama">
                        {NAV_LINKS.map((item) => (
                            <Link
                                key={item.routeName}
                                href={route(item.routeName)}
                                className={`text-[13px] font-medium transition-colors ${isActive(item.match)
                                    ? 'text-[#00A8A2] font-semibold'
                                    : 'text-[#524e5e] hover:text-[#60349B]'
                                    }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                    </nav>

                    {/* CTA Action */}
                    <div className="flex items-center gap-2.5">
                        <Link href={route('enroll')} className="hidden sm:block">
                            <Button size="sm" className="rounded-xl px-4 font-semibold">
                                Daftar Sekarang
                            </Button>
                        </Link>
                        <button
                            type="button"
                            onClick={() => setMobileOpen(!mobileOpen)}
                            className="lg:hidden inline-flex items-center justify-center h-9 w-9 rounded-xl border border-[#ece9f2] text-[#292638] hover:bg-[#F1EAF9] cursor-pointer"
                            aria-label="Menu navigasi"
                        >
                            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
                        </button>
                    </div>
                </div>

                {/* Mobile Drawer */}
                {mobileOpen && (
                    <div className="lg:hidden bg-white border-t border-[#f0ecf6] px-4 py-4 space-y-1 shadow-lg">
                        {NAV_LINKS.map((item) => (
                            <Link
                                key={item.routeName}
                                href={route(item.routeName)}
                                onClick={() => setMobileOpen(false)}
                                className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium ${isActive(item.match)
                                    ? 'bg-[#E6F6F5] text-[#008C87] font-semibold'
                                    : 'text-[#292638] hover:bg-[#F1EAF9]/60'
                                    }`}
                            >
                                {item.label}
                            </Link>
                        ))}
                        <Link
                            href={route('enroll')}
                            onClick={() => setMobileOpen(false)}
                            className="mt-2 block sm:hidden"
                        >
                            <Button size="sm" className="w-full rounded-xl">
                            Daftar Sekarang
                            </Button>
                        </Link>
                    </div>
                )}
            </header>

            {/* Flash Alerts */}
            {(flash?.success || flash?.error) && (
                <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-4">
                    {flash.success && (
                        <div className="flex items-center gap-2.5 rounded-2xl bg-[#E6F6EC] border border-[#25A65A]/25 px-4 py-3 text-sm font-medium text-[#1D8448]">
                            <CheckCircle2 className="h-4 w-4 shrink-0" />
                            <span>{flash.success}</span>
                        </div>
                    )}
                    {flash.error && (
                        <div className="flex items-center gap-2.5 rounded-2xl bg-[#FCE8F3] border border-[#D91B8B]/25 px-4 py-3 text-sm font-medium text-[#B51672]">
                            <AlertCircle className="h-4 w-4 shrink-0" />
                            <span>{flash.error}</span>
                        </div>
                    )}
                </div>
            )}

            <main className="flex-1">{children}</main>

            {/* Footer */}
            <footer className="bg-[#231f33] text-white mt-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">
                    <div>
                        <div className="flex items-center gap-3">
                            <img
                                src="/images/smart-child-logo.jpg"
                                alt="Logo Smart Child"
                                className="h-12 w-12 rounded-xl bg-white p-1 object-contain"
                            />
                            <div>
                                <div className="font-display font-extrabold text-lg leading-tight">
                                    {site?.name || 'Smart Child'}
                                </div>
                                <div className="text-[11px] font-semibold text-[#F4C51C]">
                                    {site?.tagline || 'Bimbingan Belajar PAUD, TK & SD'}
                                </div>
                            </div>
                        </div>
                        <p className="mt-4 text-xs leading-relaxed text-white/70 max-w-xs">
                            Membantu buah hati belajar dengan rasa aman, gembira, dan penuh percaya diri setiap hari bersama pengajar ramah anak.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-display font-bold text-sm mb-3 text-white">Menu Cepat</h4>
                        <ul className="space-y-2 text-xs text-white/70">
                            <li><Link href={route('home')} className="hover:text-[#00A8A2] transition-colors">Beranda</Link></li>
                            <li><Link href={route('programs')} className="hover:text-[#00A8A2] transition-colors">Program Belajar</Link></li>
                            <li><Link href={route('teachers')} className="hover:text-[#00A8A2] transition-colors">Pengajar & Jadwal</Link></li>
                            <li><Link href={route('about')} className="hover:text-[#00A8A2] transition-colors">Tentang Kami</Link></li>
                            <li><Link href={route('contact')} className="hover:text-[#00A8A2] transition-colors">Kontak</Link></li>
                            <li><Link href={route('enroll')} className="hover:text-[#F28C28] transition-colors">Pendaftaran Siswa</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-display font-bold text-sm mb-3 text-white">Kontak & Lokasi</h4>
                        <ul className="space-y-2.5 text-xs text-white/70">
                            <li className="flex items-start gap-2.5">
                                <MapPin className="h-4 w-4 text-[#00A8A2] shrink-0 mt-0.5" />
                                <span className="min-w-0 break-words">{site?.address || 'Jl. Mindugading No.38, RT.3/RW.1, Mindu, Mindugading, Kec. Tarik, Kabupaten Sidoarjo, Jawa Timur 61265'}</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <Clock className="h-4 w-4 text-[#F4C51C] shrink-0 mt-0.5" />
                                <span className="min-w-0 break-words">{site?.hours || 'Senin - Jumat, 16.00 – 20.00 WIB'}</span>
                            </li>
                            <li className="flex items-start gap-2.5">
                                <Phone className="h-4 w-4 text-[#F28C28] shrink-0 mt-0.5" />
                                <span className="min-w-0 break-words">{site?.whatsapp_display || '(+62) 856-4533-6851'}</span>
                            </li>
                        </ul>
                    </div>
                </div>
                <div className="border-t border-white/10">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:flex-wrap items-center justify-between gap-2 text-center sm:text-left text-[11px] text-white/50">
                        <span>© {new Date().getFullYear()} {site?.name || 'Smart Child'}. Hak cipta dilindungi.</span>
                        <span>Built by MilavuraTech</span>
                        <span>Bimbingan Belajar PAUD, TK & SD • Sesi Sore 16.00–20.00 WIB</span>
                    </div>
                </div>
            </footer>
        </div>
    );
}
