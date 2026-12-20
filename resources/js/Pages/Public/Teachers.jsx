import { Head, Link } from '@inertiajs/react';
import { Award, ArrowRight, Clock, Users, CheckCircle2, XCircle, CalendarDays } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import { TeacherAvatar } from '@/Components/ui/Shared';
import { Button } from '@/Components/ui/Button';
import { ScrollReveal } from '@/Components/ui/ScrollReveal';
import { DAY_NAMES } from '@/lib/formatters';

export default function Teachers({ teachers = [], slotsMeta = [], operationalDays = [], maxCapacity = 5 }) {
    const dayLabel = operationalDays.length > 0
        ? operationalDays.map((d) => DAY_NAMES[d]).join(', ')
        : 'Senin – Jumat';

    return (
        <PublicLayout>
            <Head title="Pengajar dan Jadwal" />

            <section className="py-12 lg:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                    {/* Header */}
                    <ScrollReveal variant="fade-up" immediate className="text-center max-w-2xl mx-auto">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#00A8A2]">
                            Tim Pengajar & Jadwal Sore
                        </span>
                        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-black text-[#60349B]">
                            Pengajar Ramah & Jadwal Sesi Smart Child
                        </h1>
                        <p className="mt-2.5 text-sm text-[#6e6a7a] leading-relaxed">
                            Seluruh sesi bimbingan belajar berlangsung pada sore hari selama <strong>60 menit</strong> dengan kapasitas maksimal <strong>{maxCapacity} anak per pengajar</strong>.
                        </p>
                    </ScrollReveal>

                    {/* Key Session Info Strip */}
                    <ScrollReveal variant="fade-up" immediate delay={120} className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-4xl mx-auto">
                        <div className="bg-white rounded-2xl border border-[#ece9f2] p-4 shadow-soft flex items-center gap-3.5">
                            <div className="h-11 w-11 rounded-xl bg-[#E6F6F5] text-[#00A8A2] flex items-center justify-center shrink-0">
                                <Clock className="h-5 w-5" />
                            </div>
                            <div>
                                <div className="font-display font-extrabold text-sm text-[#292638]">4 Sesi Sore (60 Menit)</div>
                                <div className="text-[11px] text-[#777481]">16.00 – 20.00 WIB</div>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl border border-[#ece9f2] p-4 shadow-soft flex items-center gap-3.5">
                            <div className="h-11 w-11 rounded-xl bg-[#F1EAF9] text-[#60349B] flex items-center justify-center shrink-0">
                                <Users className="h-5 w-5" />
                            </div>
                            <div>
                                <div className="font-display font-extrabold text-sm text-[#292638]">Maks. {maxCapacity} Anak / Sesi</div>
                                <div className="text-[11px] text-[#777481]">Pendampingan lebih fokus</div>
                            </div>
                        </div>
                        <div className="bg-white rounded-2xl border border-[#ece9f2] p-4 shadow-soft flex items-center gap-3.5">
                            <div className="h-11 w-11 rounded-xl bg-[#FEF1E4] text-[#F28C28] flex items-center justify-center shrink-0">
                                <CalendarDays className="h-5 w-5" />
                            </div>
                            <div>
                                <div className="font-display font-extrabold text-sm text-[#292638]">Hari Operasional</div>
                                <div className="text-[11px] text-[#777481] line-clamp-1">{dayLabel}</div>
                            </div>
                        </div>
                    </ScrollReveal>

                    {/* Visual Afternoon Schedule Table */}
                    <ScrollReveal variant="fade-up" delay={180} className="bg-white rounded-3xl border border-[#ece9f2] p-6 sm:p-8 shadow-soft">
                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
                            <div>
                                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#292638]">
                                    Matriks Jadwal Mengajar Sore
                                </h2>
                                <p className="text-xs text-[#777481] mt-0.5">
                                    Pembagian 4 sesi per jam • Kapasitas setiap sesi maksimal {maxCapacity} anak per pengajar
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-3 text-[11px] font-semibold">
                                <span className="inline-flex items-center gap-1.5 text-[#008C87]">
                                    <CheckCircle2 className="h-3.5 w-3.5" /> Tersedia
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-[#9a96a6]">
                                    <XCircle className="h-3.5 w-3.5" /> Tidak Tersedia
                                </span>
                            </div>
                        </div>

                        <div className="sm:hidden space-y-3">
                            {teachers.map((teacher) => (
                                <article key={teacher.id} className="rounded-2xl border border-[#ece9f2] bg-[#faf9fc] p-4">
                                    <div className="flex items-center gap-3">
                                        <TeacherAvatar teacher={teacher} size="sm" />
                                        <div className="min-w-0">
                                            <h3 className="font-display font-extrabold text-sm text-[#292638] break-words">
                                                {teacher.full_name}
                                            </h3>
                                            <p className="text-[11px] font-semibold text-[#00A8A2]">
                                                {teacher.teaching_hours}
                                            </p>
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2 mt-3">
                                        {(teacher.slots || []).map((slot) => (
                                            <div
                                                key={slot.start}
                                                className={`min-w-0 rounded-xl border px-3 py-2 ${
                                                    slot.available
                                                        ? 'bg-[#E6F6F5] border-[#00A8A2]/25'
                                                        : 'bg-white border-[#e6e2ee]'
                                                }`}
                                            >
                                                <span className="block text-[11px] font-bold text-[#292638]">
                                                    {slot.label}
                                                </span>
                                                <span className={`block text-[10px] font-semibold ${
                                                    slot.available ? 'text-[#008C87]' : 'text-[#777481]'
                                                }`}>
                                                    {slot.available ? 'Tersedia' : 'Tidak tersedia'}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </article>
                            ))}
                        </div>

                        <div className="hidden sm:block overflow-x-auto overscroll-x-contain">
                            <table className="w-full min-w-[720px] border-separate border-spacing-2 text-xs">
                                <thead>
                                    <tr>
                                        <th className="text-left px-3 py-2.5 text-[#777481] font-semibold w-52">
                                            Pengajar & Jam Mengajar
                                        </th>
                                        {slotsMeta.map((slot) => (
                                            <th
                                                key={slot.start}
                                                className="text-center px-3 py-2.5 rounded-xl bg-[#F1EAF9] text-[#60349B] font-display font-extrabold text-sm"
                                            >
                                                {slot.label}
                                                <span className="block text-[10px] font-medium text-[#777481]">
                                                    WIB • 60 Menit
                                                </span>
                                            </th>
                                        ))}
                                    </tr>
                                </thead>
                                <tbody>
                                    {teachers.map((teacher) => (
                                        <tr key={teacher.id}>
                                            <td className="px-3 py-3 rounded-xl bg-[#faf9fc] border border-[#ece9f2]">
                                                <div className="flex items-center gap-2.5">
                                                    <TeacherAvatar teacher={teacher} size="sm" />
                                                    <div className="min-w-0">
                                                        <div className="font-display font-extrabold text-sm text-[#292638] truncate">
                                                            {teacher.full_name}
                                                        </div>
                                                        <div className="text-[11px] font-semibold text-[#00A8A2]">
                                                            {teacher.teaching_hours}
                                                        </div>
                                                    </div>
                                                </div>
                                            </td>
                                            {(teacher.slots || []).map((slot) => (
                                                <td key={slot.start} className="p-0">
                                                    {slot.available ? (
                                                        <Link
                                                            href={route('enroll')}
                                                            className="h-full min-h-[64px] rounded-xl bg-[#E6F6F5] border border-[#00A8A2]/25 hover:border-[#00A8A2] hover:bg-[#d6f1ef] transition-colors flex flex-col items-center justify-center p-2 text-center"
                                                        >
                                                            <span className="inline-flex items-center gap-1 font-bold text-[#008C87]">
                                                                <CheckCircle2 className="h-3.5 w-3.5" />
                                                                Tersedia
                                                            </span>
                                                            <span className="text-[10px] text-[#4b6867] mt-0.5">
                                                                Maks. {maxCapacity} anak
                                                            </span>
                                                        </Link>
                                                    ) : (
                                                        <div className="h-full min-h-[64px] rounded-xl bg-[#f4f3f7] border border-[#e6e2ee] flex flex-col items-center justify-center p-2 text-center opacity-70">
                                                            <span className="inline-flex items-center gap-1 font-semibold text-[#777481]">
                                                                <XCircle className="h-3.5 w-3.5" />
                                                                Tidak Tersedia
                                                            </span>
                                                            <span className="text-[10px] text-[#9a96a6] mt-0.5">
                                                                Di luar jam ajar
                                                            </span>
                                                        </div>
                                                    )}
                                                </td>
                                            ))}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </ScrollReveal>

                    {/* Teacher Profile Cards */}
                    <div>
                        <ScrollReveal variant="fade-up">
                            <h2 className="font-display text-2xl font-extrabold text-[#292638] text-center mb-8">
                                Profil {teachers.length} Pengajar Smart Child
                            </h2>
                        </ScrollReveal>
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                            {teachers.map((teacher, idx) => (
                                <ScrollReveal
                                    key={teacher.id}
                                    variant="fade-up"
                                    delay={idx * 90}
                                    className="h-full"
                                >
                                    <div className="h-full bg-white rounded-3xl border border-[#ece9f2] p-6 shadow-soft text-center flex flex-col justify-between hover:-translate-y-1 hover:shadow-card transition-all duration-300">
                                    <div>
                                        <TeacherAvatar teacher={teacher} size="lg" />
                                        <h3 className="mt-4 font-display text-xl font-extrabold text-[#292638]">
                                            {teacher.full_name}
                                        </h3>
                                        <p
                                            className="text-xs font-bold mt-1"
                                            style={{ color: teacher.accent_color || '#00A8A2' }}
                                        >
                                            {teacher.role_title || teacher.specialization}
                                        </p>
                                        <div className="mt-3 flex flex-wrap justify-center gap-2">
                                            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#f7f4fb] px-3 py-1 text-[11px] font-medium text-[#60349B]">
                                                <Award className="h-3.5 w-3.5" />
                                                {teacher.specialization}
                                            </span>
                                            <span className="inline-flex items-center gap-1 rounded-full bg-[#E6F6F5] px-3 py-1 text-[11px] font-bold text-[#008C87]">
                                                <Clock className="h-3 w-3" />
                                                {teacher.teaching_hours}
                                            </span>
                                        </div>
                                        <p className="mt-4 text-xs text-[#666272] leading-relaxed">
                                            {teacher.bio || 'Pengajar ramah anak yang mendampingi sesi belajar sore secara interaktif.'}
                                        </p>
                                    </div>

                                    <div className="mt-5 pt-4 border-t border-[#f0ecf6]">
                                        <Link href={route('enroll')}>
                                            <Button size="sm" variant="outline" className="w-full rounded-xl">
                                                Pilih Jadwal dengan {teacher.full_name}
                                            </Button>
                                        </Link>
                                    </div>
                                    </div>
                                </ScrollReveal>
                            ))}
                        </div>
                    </div>

                    <ScrollReveal variant="fade-up" className="text-center">
                        <Link href={route('enroll')}>
                            <Button size="lg" className="rounded-xl px-8">
                                Daftar & Pilih Sesi Sekarang
                                <ArrowRight className="h-4 w-4" />
                            </Button>
                        </Link>
                    </ScrollReveal>
                </div>
            </section>
        </PublicLayout>
    );
}
