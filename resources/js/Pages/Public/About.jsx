import { Head, Link, usePage } from '@inertiajs/react';
import { Eye, Flag, Heart, ShieldCheck, ArrowRight } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import { Button } from '@/Components/ui/Button';
import { ScrollReveal } from '@/Components/ui/ScrollReveal';

export default function About({ teachersCount = 5, programsCount = 3 }) {
    const { site } = usePage().props;

    return (
        <PublicLayout>
            <Head title="Tentang Kami" />

            <section className="py-12 lg:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                        <ScrollReveal variant="fade-up" immediate className="lg:col-span-6 space-y-5">
                            <span className="text-xs font-bold uppercase tracking-wider text-[#00A8A2]">
                                Tentang Kami
                            </span>
                            <h1 className="font-display text-3xl sm:text-4xl font-black text-[#60349B] leading-tight">
                                Rumah Belajar Kedua yang Nyaman untuk Buah Hati
                            </h1>
                            <p className="text-sm text-[#666272] leading-relaxed">
                                {site?.name || 'Smart Child'} hadir untuk mendampingi anak usia PAUD, TK, hingga SD kelas 1–6 membangun pondasi akademik dan karakter belajar yang positif dalam suasana ramah, ceria, dan terstruktur.
                            </p>
                            <p className="text-sm text-[#666272] leading-relaxed">
                                Kami percaya setiap anak memiliki kecepatan belajar yang unik. Oleh karena itu, setiap kelas dibatasi agar pengajar dapat memperhatikan perkembangan, kenyamanan, dan kebutuhan tiap siswa secara personal.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-3">
                                <div className="bg-white rounded-2xl border border-[#ece9f2] p-4 text-center shadow-soft">
                                    <div className="font-display font-black text-2xl text-[#00A8A2]">{programsCount}</div>
                                    <div className="text-[11px] text-[#777481]">Jenjang Program</div>
                                </div>
                                <div className="bg-white rounded-2xl border border-[#ece9f2] p-4 text-center shadow-soft">
                                    <div className="font-display font-black text-2xl text-[#60349B]">{teachersCount}</div>
                                    <div className="text-[11px] text-[#777481]">Pengajar Aktif</div>
                                </div>
                                <div className="bg-white rounded-2xl border border-[#ece9f2] p-4 text-center shadow-soft">
                                    <div className="font-display font-black text-2xl text-[#F28C28]">{site?.stat_max_students || '5'}</div>
                                    <div className="text-[11px] text-[#777481]">Maks. per Sesi</div>
                                </div>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal variant="zoom-in" immediate delay={150} className="lg:col-span-6">
                            <div className="rounded-[28px] overflow-hidden bg-[#F1EAF9] p-3 shadow-card">
                                <img
                                    src="/images/about-illustration.jpg"
                                    alt="Suasana ruang belajar Smart Child"
                                    className="w-full h-auto rounded-[22px] object-cover aspect-[4/3]"
                                />
                            </div>
                        </ScrollReveal>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <ScrollReveal variant="fade-right" className="bg-[#E6F6F5] rounded-3xl p-7 border border-[#00A8A2]/15">
                            <div className="flex items-center gap-2 font-display font-extrabold text-lg text-[#007B77] mb-2">
                                <Eye className="h-5 w-5" />
                                Visi Smart Child
                            </div>
                            <p className="text-sm text-[#435655] leading-relaxed">
                                Menumbuhkan generasi anak Indonesia yang percaya diri, gemar belajar, kreatif, dan berkarakter positif sejak usia dini melalui pendampingan penuh kasih.
                            </p>
                        </ScrollReveal>
                        <ScrollReveal variant="fade-left" delay={120} className="bg-[#FEF1E4] rounded-3xl p-7 border border-[#F28C28]/15">
                            <div className="flex items-center gap-2 font-display font-extrabold text-lg text-[#B85E08] mb-2">
                                <Flag className="h-5 w-5" />
                                Misi Smart Child
                            </div>
                            <ul className="space-y-2 text-sm text-[#5e4d3b]">
                                <li className="flex items-start gap-2">
                                    <Heart className="h-4 w-4 text-[#F28C28] shrink-0 mt-1" />
                                    Menghadirkan proses belajar yang menyenangkan, aman, dan sesuai tahap usia.
                                </li>
                                <li className="flex items-start gap-2">
                                    <ShieldCheck className="h-4 w-4 text-[#F28C28] shrink-0 mt-1" />
                                    Menjaga komunikasi transparan antara pengajar dan orang tua melalui portal belajar.
                                </li>
                            </ul>
                        </ScrollReveal>
                    </div>

                    <ScrollReveal variant="fade-up" className="text-center">
                        <Link href={route('enroll')}>
                            <Button size="lg" className="rounded-xl px-8">
                                Daftarkan Buah Hati Sekarang
                                <ArrowRight className="h-4 w-4" />
                            </Button>
                        </Link>
                    </ScrollReveal>
                </div>
            </section>
        </PublicLayout>
    );
}
