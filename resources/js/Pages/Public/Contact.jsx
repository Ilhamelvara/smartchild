import { Head, Link, usePage } from '@inertiajs/react';
import { MapPin, Clock, Phone, Mail, MessageCircle, ArrowRight } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import { Button } from '@/Components/ui/Button';
import { ScrollReveal } from '@/Components/ui/ScrollReveal';

export default function Contact() {
    const { site } = usePage().props;
    const waDigits = String(site?.whatsapp || '').replace(/\D/g, '');
    const waUrl = waDigits ? `https://wa.me/${waDigits}?text=${encodeURIComponent('Halo Admin Smart Child, saya ingin bertanya tentang program belajar.')}` : '#';

    return (
        <PublicLayout>
            <Head title="Kontak" />

            <section className="py-12 lg:py-16">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
                    <ScrollReveal variant="fade-up" immediate className="text-center max-w-2xl mx-auto mb-12">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#00A8A2]">
                            Hubungi Kami
                        </span>
                        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-black text-[#60349B]">
                            Ada Pertanyaan Seputar Program Belajar?
                        </h1>
                        <p className="mt-2.5 text-sm text-[#6e6a7a]">
                            Silakan hubungi admin Smart Child untuk konsultasi jenjang, jadwal kelas, maupun informasi pendaftaran.
                        </p>
                    </ScrollReveal>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <ScrollReveal variant="fade-right" delay={100} className="bg-white rounded-3xl border border-[#ece9f2] p-7 shadow-soft space-y-5">
                            <h2 className="font-display font-extrabold text-xl text-[#292638]">
                                Informasi Kontak
                            </h2>
                            <div className="space-y-4 text-sm">
                                <div className="flex items-start gap-3.5">
                                    <div className="h-10 w-10 rounded-xl bg-[#E6F6F5] text-[#00A8A2] flex items-center justify-center shrink-0">
                                        <MapPin className="h-5 w-5" />
                                    </div>
                                    <div className="min-w-0">
                                        <div className="font-semibold text-[#292638]">Alamat</div>
                                        <div className="text-xs text-[#6e6a7a] mt-0.5 break-words">{site?.address}</div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3.5">
                                    <div className="h-10 w-10 rounded-xl bg-[#FEF8DC] text-[#A58200] flex items-center justify-center shrink-0">
                                        <Clock className="h-5 w-5" />
                                    </div>
                                    <div className="min-w-0">
                                        <div className="font-semibold text-[#292638]">Jam Operasional</div>
                                        <div className="text-xs text-[#6e6a7a] mt-0.5">{site?.hours}</div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3.5">
                                    <div className="h-10 w-10 rounded-xl bg-[#FEF1E4] text-[#F28C28] flex items-center justify-center shrink-0">
                                        <Phone className="h-5 w-5" />
                                    </div>
                                    <div className="min-w-0">
                                        <div className="font-semibold text-[#292638]">WhatsApp</div>
                                        <div className="text-xs text-[#6e6a7a] mt-0.5">{site?.whatsapp_display}</div>
                                    </div>
                                </div>
                                <div className="flex items-start gap-3.5">
                                    <div className="h-10 w-10 rounded-xl bg-[#F1EAF9] text-[#60349B] flex items-center justify-center shrink-0">
                                        <Mail className="h-5 w-5" />
                                    </div>
                                    <div className="min-w-0">
                                        <div className="font-semibold text-[#292638]">Email</div>
                                        <div className="text-xs text-[#6e6a7a] mt-0.5 break-all">{site?.email}</div>
                                    </div>
                                </div>
                            </div>
                        </ScrollReveal>

                        <ScrollReveal variant="fade-left" delay={180} className="rounded-3xl bg-[#60349B] text-white p-7 shadow-card flex flex-col justify-between">
                            <div>
                                <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-[#F4C51C] mb-2">
                                    Respon Cepat Admin
                                </span>
                                <h2 className="font-display text-2xl font-black leading-tight">
                                    Konsultasi Penempatan Kelas Gratis
                                </h2>
                                <p className="mt-3 text-sm text-white/80 leading-relaxed">
                                    Kirim pesan melalui WhatsApp atau langsung isi formulir pendaftaran online agar admin kami dapat menghubungi Anda kembali.
                                </p>
                            </div>
                            <div className="mt-8 space-y-3">
                                <a href={waUrl} target="_blank" rel="noreferrer" className="block">
                                    <Button size="lg" variant="success" className="w-full rounded-xl">
                                        <MessageCircle className="h-4 w-4" />
                                        Chat WhatsApp Admin
                                    </Button>
                                </a>
                                <Link href={route('enroll')} className="block">
                                    <Button size="lg" className="w-full rounded-xl">
                                        Isi Formulir Pendaftaran
                                        <ArrowRight className="h-4 w-4" />
                                    </Button>
                                </Link>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>
        </PublicLayout>
    );
}
