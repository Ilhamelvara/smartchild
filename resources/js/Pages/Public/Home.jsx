import { Head, Link, usePage } from '@inertiajs/react';
import {
    ArrowRight,
    Sparkles,
    CheckCircle2,
    BookOpen,
    Users,
    HeartHandshake,
    ShieldCheck,
    Eye,
    Flag,
    CalendarCheck,
    MessageCircle,
    Shapes,
    Calculator,
    Award,
    Clock,
} from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import { Button } from '@/Components/ui/Button';
import { TeacherAvatar } from '@/Components/ui/Shared';
import { ScrollReveal } from '@/Components/ui/ScrollReveal';
import { TestimonialMarquee } from '@/Components/public/TestimonialMarquee';
import { LEVEL_STYLES, formatRupiah } from '@/lib/formatters';

const LEVEL_ICONS = {
    PAUD: Shapes,
    TK: BookOpen,
    SD: Calculator,
};

const ADVANTAGES = [
    {
        icon: Users,
        title: 'Kelas Kecil (Maks. 5 Anak)',
        desc: 'Maksimal 5 siswa per pengajar dalam setiap sesi agar setiap anak mendapat perhatian personal.',
        color: '#00A8A2',
        bg: '#E6F6F5',
    },
    {
        icon: Clock,
        title: 'Sesi Fokus 60 Menit',
        desc: 'Jadwal sore terstruktur pukul 16.00–20.00 WIB dengan durasi 60 menit per sesi yang efektif.',
        color: '#F28C28',
        bg: '#FEF1E4',
    },
    {
        icon: ShieldCheck,
        title: 'Pengajar Ramah Anak',
        desc: 'Dibimbing oleh 5 pengajar sabar, komunikatif, dan memahami tahap tumbuh kembang anak.',
        color: '#60349B',
        bg: '#F1EAF9',
    },
    {
        icon: HeartHandshake,
        title: 'Belajar Menyenangkan',
        desc: 'Pendekatan kreatif berbasis aktivitas bermain, visual, dan praktik yang disukai anak.',
        color: '#25A65A',
        bg: '#E6F6EC',
    },
];

export default function Home({ programs = [], teachers = [], testimonials = [] }) {
    const { site } = usePage().props;

    return (
        <PublicLayout>
            <Head title="Beranda" />

            {/* HERO SECTION */}
            <section className="relative overflow-hidden pt-8 pb-16 lg:pt-14 lg:pb-22">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    <div className="lg:col-span-6 space-y-6">
                        <ScrollReveal variant="fade-down" immediate delay={40} duration={600}>
                            <div className="inline-flex items-center gap-2 rounded-full bg-[#FEF8DC] border border-[#F4C51C]/40 px-3.5 py-1.5 text-[11px] font-bold tracking-wide text-[#8A6D00] uppercase">
                                <Sparkles className="h-3.5 w-3.5 text-[#F28C28]" />
                                PAUD • TK • SD
                            </div>
                        </ScrollReveal>

                        <ScrollReveal variant="fade-up" immediate delay={120} duration={700}>
                            <h1 className="font-display text-4xl sm:text-5xl lg:text-[54px] font-black leading-[1.08] tracking-tight text-[#60349B]">
                                Belajar Ceria,
                                <br />
                                Tumbuh Berprestasi!
                            </h1>
                        </ScrollReveal>

                        <ScrollReveal variant="fade-up" immediate delay={200} duration={700}>
                            <p className="text-sm sm:text-base text-[#666272] leading-relaxed max-w-xl">
                                Tempat terbaik untuk mendampingi tumbuh kembang dan perjalanan belajar buah hati melalui pembelajaran yang menyenangkan, kreatif, dan berkualitas.
                            </p>
                        </ScrollReveal>

                        <ScrollReveal variant="fade-up" immediate delay={280} duration={700}>
                            <div className="flex flex-col sm:flex-row gap-3 pt-1">
                                <Link href={route('enroll')}>
                                    <Button size="lg" className="w-full sm:w-auto px-7 rounded-xl">
                                        Daftar Sekarang
                                        <ArrowRight className="h-4 w-4" />
                                    </Button>
                                </Link>
                                <Link href={route('programs')}>
                                    <Button variant="outline" size="lg" className="w-full sm:w-auto px-7 rounded-xl">
                                        Jelajahi Program
                                    </Button>
                                </Link>
                            </div>
                        </ScrollReveal>

                        {/* Configurable Stats */}
                        <ScrollReveal variant="fade-up" immediate delay={360} duration={700}>
                            <div className="pt-6 border-t border-[#ece9f2] grid grid-cols-1 min-[400px]:grid-cols-3 gap-4 max-w-md">
                                <div>
                                    <div className="font-display font-black text-xl sm:text-2xl text-[#00A8A2]">
                                        {site?.stat_levels || '3'} Jenjang
                                    </div>
                                    <div className="text-[11px] text-[#777481] mt-0.5">PAUD, TK & SD</div>
                                </div>
                                <div>
                                    <div className="font-display font-black text-xl sm:text-2xl text-[#60349B]">
                                        {site?.stat_teachers || '5'} Pengajar
                                    </div>
                                    <div className="text-[11px] text-[#777481] mt-0.5">Sabar & Ramah</div>
                                </div>
                                <div>
                                    <div className="font-display font-black text-xl sm:text-2xl text-[#292638]">
                                        Maks. {site?.stat_max_students || '5'}
                                    </div>
                                    <div className="text-[11px] text-[#777481] mt-0.5">Anak per Sesi</div>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>

                    {/* Hero Visual Card */}
                    <ScrollReveal variant="zoom-in" immediate delay={180} duration={800} className="lg:col-span-6">
                        <div className="bg-[#E6F6F5] rounded-[28px] p-4 sm:p-5 shadow-card border border-[#00A8A2]/10 sc-float-gentle">
                            <div className="overflow-hidden rounded-[22px] bg-[#FFF7E8]">
                                <img
                                    src="/images/hero-illustration.jpg"
                                    alt="Suasana belajar ceria Smart Child"
                                    className="w-full h-auto object-cover aspect-[4/3]"
                                />
                            </div>
                            <div className="mt-4 grid grid-cols-2 gap-3">
                                <div className="bg-white rounded-2xl p-3.5 shadow-soft flex items-center gap-3">
                                    <div className="h-9 w-9 rounded-xl bg-[#FEF8DC] text-[#C69C00] flex items-center justify-center shrink-0">
                                        <Award className="h-4.5 w-4.5" />
                                    </div>
                                    <div className="min-w-0">
                                        <div className="text-xs font-bold text-[#292638] truncate">Sesi 60 Menit</div>
                                        <div className="text-[10px] text-[#777481] truncate">Jadwal sore terarah</div>
                                    </div>
                                </div>
                                <div className="bg-white rounded-2xl p-3.5 shadow-soft flex items-center gap-3">
                                    <div className="h-9 w-9 rounded-xl bg-[#F1EAF9] text-[#60349B] flex items-center justify-center shrink-0">
                                        <CheckCircle2 className="h-4.5 w-4.5" />
                                    </div>
                                    <div className="min-w-0">
                                        <div className="text-xs font-bold text-[#292638] truncate">Maks. 5 Anak</div>
                                        <div className="text-[10px] text-[#777481] truncate">Per pengajar / sesi</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* ABOUT + VISI MISI */}
            <section className="py-16 lg:py-22 bg-white border-y border-[#f2eef8] overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                    <ScrollReveal variant="fade-right" className="lg:col-span-5">
                        <div className="rounded-[28px] overflow-hidden bg-[#F1EAF9] p-3 shadow-card">
                            <img
                                src="/images/about-illustration.jpg"
                                alt="Ruang belajar nyaman Smart Child"
                                className="w-full h-auto rounded-[22px] object-cover aspect-[4/3]"
                            />
                        </div>
                    </ScrollReveal>

                    <div className="lg:col-span-7 space-y-5">
                        <ScrollReveal variant="fade-left" delay={60}>
                            <span className="text-xs font-bold uppercase tracking-wider text-[#00A8A2]">
                                Tentang Smart Child
                            </span>
                            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-black text-[#60349B] leading-tight">
                                Mendampingi Langkah Awal Belajar dengan Penuh Kasih
                            </h2>
                        </ScrollReveal>
                        <ScrollReveal variant="fade-left" delay={140}>
                            <p className="text-sm sm:text-[15px] text-[#666272] leading-relaxed">
                                Smart Child adalah lembaga bimbingan belajar khusus anak usia PAUD, TK, hingga SD yang memadukan pendekatan bermain sambil belajar, sesi kelompok kecil yang hangat, dan komunikasi terbuka bersama orang tua.
                            </p>
                        </ScrollReveal>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                            <ScrollReveal variant="fade-up" delay={200}>
                                <div className="h-full rounded-2xl bg-[#E6F6F5] p-5 border border-[#00A8A2]/15">
                                    <div className="flex items-center gap-2 font-display font-extrabold text-sm text-[#007B77] mb-1.5">
                                        <Eye className="h-4 w-4" />
                                        Visi Kami
                                    </div>
                                    <p className="text-xs text-[#4b5b5a] leading-relaxed">
                                        Menumbuhkan generasi anak Indonesia yang percaya diri, gemar belajar, dan berkarakter positif sejak usia dini.
                                    </p>
                                </div>
                            </ScrollReveal>
                            <ScrollReveal variant="fade-up" delay={300}>
                                <div className="h-full rounded-2xl bg-[#FEF1E4] p-5 border border-[#F28C28]/15">
                                    <div className="flex items-center gap-2 font-display font-extrabold text-sm text-[#B85E08] mb-1.5">
                                        <Flag className="h-4 w-4" />
                                        Misi Kami
                                    </div>
                                    <p className="text-xs text-[#5d4e3e] leading-relaxed">
                                        Menghadirkan sesi belajar kecil yang interaktif, materi sesuai tahap usia, serta pendampingan penuh perhatian bersama pengajar ramah anak.
                                    </p>
                                </div>
                            </ScrollReveal>
                        </div>
                    </div>
                </div>
            </section>

            {/* PROGRAMS SECTION */}
            <section className="py-16 lg:py-22 bg-[#FFFDF8]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <ScrollReveal variant="fade-up" className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
                        <div>
                            <span className="text-xs font-bold uppercase tracking-wider text-[#00A8A2]">
                                Program Belajar
                            </span>
                            <h2 className="mt-1 font-display text-3xl sm:text-4xl font-black text-[#60349B]">
                                Kurikulum Ramah Anak Sesuai Tahap Usia
                            </h2>
                        </div>
                        <p className="text-xs sm:text-sm text-[#777481] max-w-sm">
                            Setiap sesi berlangsung 60 menit dengan maksimal 5 anak per pengajar agar pendampingan lebih optimal.
                        </p>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {programs.map((program, pIdx) => {
                            const lvl = LEVEL_STYLES[program.level] || LEVEL_STYLES.PAUD;
                            const Icon = LEVEL_ICONS[program.level] || BookOpen;
                            const highlights = Array.isArray(program.highlights) ? program.highlights : [];

                            return (
                                <ScrollReveal
                                    key={program.id}
                                    variant="fade-up"
                                    delay={pIdx * 110}
                                    className="h-full"
                                >
                                    <div className="h-full bg-white rounded-3xl border border-[#ece9f2] p-6 shadow-soft flex flex-col justify-between hover:shadow-card hover:-translate-y-1 transition-all duration-300">
                                        <div>
                                        <div className="flex items-center justify-between gap-3 mb-4">
                                            <span
                                                className={`inline-flex items-center rounded-full px-3 py-1 text-[11px] font-bold ${lvl.bg} ${lvl.text}`}
                                            >
                                                {program.level} • {program.target_age}
                                            </span>
                                            <div
                                                className={`h-9 w-9 rounded-xl flex items-center justify-center ${lvl.bg} ${lvl.text}`}
                                            >
                                                <Icon className="h-4.5 w-4.5" />
                                            </div>
                                        </div>

                                        <h3 className="font-display text-xl font-extrabold text-[#292638]">
                                            {program.name}
                                        </h3>
                                        <p className="mt-2 text-xs text-[#6e6a7a] leading-relaxed">
                                            {program.description}
                                        </p>

                                        <ul className="mt-4 space-y-2">
                                            {highlights.slice(0, 4).map((h, idx) => (
                                                <li key={idx} className="flex items-start gap-2 text-xs text-[#474354]">
                                                    <CheckCircle2
                                                        className="h-4 w-4 shrink-0 mt-0.5"
                                                        style={{ color: lvl.accent }}
                                                    />
                                                    <span>{h}</span>
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    <div className="mt-6 pt-4 border-t border-[#f2eef8] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                        <div>
                                            <span className="block text-[10px] uppercase tracking-wider font-semibold text-[#9a96a6]">
                                                Biaya
                                            </span>
                                            <span className="text-xs font-bold text-[#00A8A2]">
                                                {program.fee ? formatRupiah(program.fee) : (program.fee_label || 'Hubungi Admin')}
                                            </span>
                                        </div>
                                        <Link href={route('enroll', { program: program.id })}>
                                            <Button size="sm" className="w-full sm:w-auto rounded-xl">
                                                Daftar Kelas
                                            </Button>
                                        </Link>
                                    </div>
                                    </div>
                                </ScrollReveal>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* KEUNGGULAN */}
            <section className="py-14 bg-white border-y border-[#f2eef8]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <ScrollReveal variant="fade-up" className="text-center max-w-2xl mx-auto mb-10">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#F28C28]">
                            Keunggulan Kami
                        </span>
                        <h2 className="mt-1 font-display text-3xl font-black text-[#60349B]">
                            Mengapa Orang Tua Memilih Smart Child?
                        </h2>
                    </ScrollReveal>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                        {ADVANTAGES.map((item, idx) => {
                            const Icon = item.icon;
                            return (
                                <ScrollReveal
                                    key={item.title}
                                    variant="fade-up"
                                    delay={idx * 90}
                                    className="h-full"
                                >
                                    <div className="h-full rounded-2xl border border-[#f0ecf6] bg-[#FFFDF8] p-5 hover:shadow-soft hover:-translate-y-0.5 transition-all duration-300">
                                        <div
                                            className="h-11 w-11 rounded-2xl flex items-center justify-center mb-4"
                                            style={{ backgroundColor: item.bg, color: item.color }}
                                        >
                                            <Icon className="h-5 w-5" />
                                        </div>
                                        <h3 className="font-display font-extrabold text-base text-[#292638]">
                                            {item.title}
                                        </h3>
                                        <p className="mt-1.5 text-xs text-[#6e6a7a] leading-relaxed">
                                            {item.desc}
                                        </p>
                                    </div>
                                </ScrollReveal>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* TEACHERS & SCHEDULE SECTION */}
            <section className="py-16 lg:py-22 bg-[#F5F2FB]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <ScrollReveal variant="fade-up" className="text-center max-w-2xl mx-auto mb-10">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#00A8A2]">
                            Pengajar & Jadwal Sore
                        </span>
                        <h2 className="mt-1 font-display text-3xl sm:text-4xl font-black text-[#60349B]">
                            {site?.stat_teachers || teachers.length} Pengajar Ramah & Berpengalaman
                        </h2>
                        <p className="mt-2 text-xs sm:text-sm text-[#6e6a7a]">
                            Sesi bimbingan berlangsung 60 menit (16.00–20.00 WIB) dengan kapasitas maksimal 5 anak per pengajar.
                        </p>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
                        {teachers.map((teacher, idx) => (
                            <ScrollReveal
                                key={teacher.id}
                                variant="zoom-in"
                                delay={idx * 80}
                                className="h-full"
                            >
                                <div className="h-full bg-white rounded-3xl border border-[#ece9f2] p-5 text-center shadow-soft hover:-translate-y-1 hover:shadow-card transition-all duration-300 flex flex-col justify-between">
                                    <div>
                                        <TeacherAvatar teacher={teacher} size="lg" />
                                        <h3 className="mt-4 font-display font-extrabold text-sm text-[#292638]">
                                            {teacher.full_name}
                                        </h3>
                                        <p
                                            className="text-[11px] font-bold mt-0.5"
                                            style={{ color: teacher.accent_color || '#00A8A2' }}
                                        >
                                            {teacher.role_title || teacher.specialization}
                                        </p>
                                        <p className="mt-2 text-[11px] text-[#777481] leading-relaxed line-clamp-2">
                                            {teacher.specialization}
                                        </p>
                                    </div>

                                    <div className="mt-4 pt-3 border-t border-[#f0ecf6]">
                                        <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F6F5] px-2.5 py-1 text-[10px] font-bold text-[#008C87]">
                                            <Clock className="h-3 w-3" />
                                            {teacher.teaching_hours}
                                        </span>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>

                    <ScrollReveal variant="fade-up" delay={200} className="text-center mt-8">
                        <Link href={route('teachers')}>
                            <Button variant="secondary" size="sm" className="rounded-xl">
                                Lihat Jadwal Lengkap Pengajar
                                <ArrowRight className="h-3.5 w-3.5" />
                            </Button>
                        </Link>
                    </ScrollReveal>
                </div>
            </section>

            {/* TESTIMONIALS — Auto-Sliding Horizontal Marquee (Mobile & Desktop) */}
            {testimonials.length > 0 && (
                <section className="py-16 bg-white border-t border-[#f2eef8] overflow-hidden">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                        <ScrollReveal variant="fade-up" className="text-center max-w-2xl mx-auto mb-10">
                            <span className="text-xs font-bold uppercase tracking-wider text-[#D91B8B]">
                                Testimoni Orang Tua
                            </span>
                            <h2 className="mt-1 font-display text-3xl font-black text-[#60349B]">
                                Cerita dari Keluarga Smart Child
                            </h2>
                            <p className="mt-2 text-xs sm:text-sm text-[#777481]">
                                Pengalaman dan cerita hangat dari para orang tua yang mempercayakan buah hatinya bersama kami.
                            </p>
                        </ScrollReveal>

                        <ScrollReveal variant="fade-up" delay={120}>
                            <TestimonialMarquee testimonials={testimonials} />
                        </ScrollReveal>
                    </div>
                </section>
            )}

            {/* CTA BANNER */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14">
                <ScrollReveal variant="zoom-in" duration={750}>
                    <div className="rounded-[32px] bg-[#60349B] text-white p-8 sm:p-12 shadow-card flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8 relative overflow-hidden">
                        <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-white/10" />
                        <div className="absolute right-20 -bottom-16 h-40 w-40 rounded-full bg-[#00A8A2]/25" />

                        <div className="relative z-10 max-w-xl">
                            <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#F4C51C] mb-2">
                                Pendaftaran Siswa Baru Tahun Ajaran {site?.academic_year || '2026/2027'}
                            </span>
                            <h2 className="font-display text-3xl sm:text-4xl font-black leading-tight">
                                Siap Daftarkan Buah Hati untuk Kelas Uji Coba Gratis?
                            </h2>
                            <p className="mt-3 text-sm text-white/80 leading-relaxed">
                                Isi formulir pendaftaran online sekarang dan pilih jadwal sore yang tersedia. Tim admin Smart Child akan segera menghubungi Anda.
                            </p>
                        </div>

                        <div className="relative z-10 flex flex-col sm:flex-row lg:flex-col gap-3 w-full lg:w-auto shrink-0">
                            <Link href={route('enroll')}>
                                <Button size="lg" className="w-full rounded-xl px-7">
                                    <CalendarCheck className="h-4 w-4" />
                                    Daftar Sekarang
                                </Button>
                            </Link>
                            <Link href={route('contact')}>
                                <Button
                                    size="lg"
                                    variant="secondary"
                                    className="w-full rounded-xl px-7 text-[#60349B] border-white"
                                >
                                    <MessageCircle className="h-4 w-4" />
                                    Hubungi Admin
                                </Button>
                            </Link>
                        </div>
                    </div>
                </ScrollReveal>
            </section>
        </PublicLayout>
    );
}
