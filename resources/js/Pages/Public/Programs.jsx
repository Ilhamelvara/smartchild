import { Head, Link } from '@inertiajs/react';
import { CheckCircle2, Clock, Users, CalendarDays, Info } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import { Button } from '@/Components/ui/Button';
import { ScrollReveal } from '@/Components/ui/ScrollReveal';
import { LEVEL_STYLES, formatRupiah } from '@/lib/formatters';

export default function Programs({ programs = [] }) {
    return (
        <PublicLayout>
            <Head title="Program Belajar" />

            <section className="py-12 lg:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <ScrollReveal variant="fade-up" immediate className="max-w-2xl mb-10">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#00A8A2]">
                            Program Belajar
                        </span>
                        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-black text-[#60349B]">
                            Kurikulum PAUD, TK & SD yang Hangat dan Terarah
                        </h1>
                        <p className="mt-2.5 text-sm text-[#6e6a7a] leading-relaxed">
                            Pilih jenjang pembelajaran yang sesuai dengan usia dan kebutuhan belajar buah hati. Jadwal serta biaya resmi dapat dikonfirmasi langsung bersama admin Smart Child.
                        </p>
                    </ScrollReveal>

                    <ScrollReveal variant="fade-up" immediate delay={100} className="mb-8 rounded-2xl bg-[#FEF8DC]/70 border border-[#F4C51C]/40 p-4 flex items-start gap-3 text-xs text-[#7a6100]">
                        <Info className="h-4 w-4 shrink-0 mt-0.5 text-[#F28C28]" />
                        <span>
                            Informasi biaya dan jadwal yang berlabel placeholder dapat dikonfirmasi langsung bersama tim admin Smart Child.
                        </span>
                    </ScrollReveal>

                    <div className="space-y-6">
                        {programs.map((program, idx) => {
                            const lvl = LEVEL_STYLES[program.level] || LEVEL_STYLES.PAUD;
                            const highlights = Array.isArray(program.highlights) ? program.highlights : [];

                            return (
                                <ScrollReveal
                                    key={program.id}
                                    variant="fade-up"
                                    delay={idx * 100}
                                >
                                    <div className="bg-white rounded-3xl border border-[#ece9f2] p-6 sm:p-8 shadow-soft grid grid-cols-1 lg:grid-cols-12 gap-6 items-start hover:shadow-card transition-shadow duration-300">
                                    <div className="lg:col-span-7 space-y-4">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className={`px-3 py-1 rounded-full text-xs font-bold ${lvl.bg} ${lvl.text}`}>
                                                {program.level}
                                            </span>
                                            <span className="text-xs font-medium text-[#777481]">
                                                Sasaran: {program.target_age}
                                            </span>
                                        </div>

                                        <h2 className="font-display text-2xl font-extrabold text-[#292638]">
                                            {program.name}
                                        </h2>
                                        <p className="text-sm text-[#666272] leading-relaxed">
                                            {program.description}
                                        </p>

                                        <div>
                                            <h3 className="text-xs font-bold uppercase tracking-wider text-[#292638] mb-2.5">
                                                Fokus Pembelajaran
                                            </h3>
                                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                                {highlights.map((h, i) => (
                                                    <li key={i} className="flex items-start gap-2 text-xs text-[#474354]">
                                                        <CheckCircle2
                                                            className="h-4 w-4 shrink-0 mt-0.5"
                                                            style={{ color: lvl.accent }}
                                                        />
                                                        <span>{h}</span>
                                                    </li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>

                                    <div className="lg:col-span-5 rounded-2xl bg-[#f9f8fc] border border-[#ece9f2] p-5 space-y-3.5">
                                        <div className="flex items-center gap-3 text-xs">
                                            <CalendarDays className="h-4 w-4 text-[#60349B] shrink-0" />
                                            <div>
                                                <span className="block text-[#777481]">Jadwal</span>
                                                <span className="font-semibold text-[#292638]">
                                                    {program.schedule_info || 'Hubungi admin untuk jadwal tersedia'}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3 text-xs">
                                            <Clock className="h-4 w-4 text-[#00A8A2] shrink-0" />
                                            <div>
                                                <span className="block text-[#777481]">Durasi</span>
                                                <span className="font-semibold text-[#292638]">
                                                    {program.duration_info || 'Konfirmasi admin'}
                                                </span>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-3 text-xs">
                                            <Users className="h-4 w-4 text-[#F28C28] shrink-0" />
                                            <div>
                                                <span className="block text-[#777481]">Kapasitas Kelas</span>
                                                <span className="font-semibold text-[#292638]">
                                                    Maksimal {program.capacity} siswa per sesi
                                                </span>
                                            </div>
                                        </div>

                                        <div className="pt-3 border-t border-[#e8e4f0] flex items-center justify-between gap-3">
                                            <div>
                                                <span className="block text-[10px] font-bold uppercase tracking-wider text-[#928e9e]">
                                                    Estimasi Biaya
                                                </span>
                                                <span className="font-display font-extrabold text-base text-[#00A8A2]">
                                                    {program.fee ? formatRupiah(program.fee) : (program.fee_label || 'Konfirmasi Admin')}
                                                </span>
                                            </div>
                                            <Link href={route('enroll', { program: program.id })}>
                                                <Button size="sm" className="rounded-xl">
                                                    Daftar Program
                                                </Button>
                                            </Link>
                                        </div>
                                    </div>
                                    </div>
                                </ScrollReveal>
                            );
                        })}
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
