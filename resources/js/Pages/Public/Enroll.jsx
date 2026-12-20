import { useEffect, useState } from 'react';
import { Head, usePage } from '@inertiajs/react';
import { ShieldCheck, MessageCircle } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import { Button } from '@/Components/ui/Button';
import { Input, Label, Select, Textarea } from '@/Components/ui/FormControls';
import { ScrollReveal } from '@/Components/ui/ScrollReveal';

export default function Enroll({
    programs = [],
    selectedProgramId = null,
    teachers = [],
}) {
    const { site } = usePage().props;
    const selectedProgram = programs.find((program) => String(program.id) === String(selectedProgramId));
    const latestBirthDate = new Date();
    latestBirthDate.setHours(0, 0, 0, 0);
    latestBirthDate.setDate(latestBirthDate.getDate() - 1);
    const maxBirthDate = [
        latestBirthDate.getFullYear(),
        String(latestBirthDate.getMonth() + 1).padStart(2, '0'),
        String(latestBirthDate.getDate()).padStart(2, '0'),
    ].join('-');
    const [data, setData] = useState({
        student_name: '',
        birth_date: '',
        gender: 'male',
        level: selectedProgram?.level || 'PAUD',
        school_name: '',
        parent_name: '',
        address: '',
        program_id: selectedProgram?.id || programs[0]?.id || '',
        preferred_teacher_id: '',
        notes: '',
    });
    const [submitError, setSubmitError] = useState('');

    const filteredPrograms = programs.filter((p) => p.level === data.level);

    const updateData = (key, value) => {
        setData((current) => ({ ...current, [key]: value }));
    };

    useEffect(() => {
        if (filteredPrograms.length > 0 && !filteredPrograms.some((p) => String(p.id) === String(data.program_id))) {
            updateData('program_id', filteredPrograms[0].id);
        }
    }, [data.level]);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitError('');

        const teacher = teachers.find((item) => String(item.id) === String(data.preferred_teacher_id));
        if (!teacher) {
            setSubmitError('Silakan pilih pengajar terlebih dahulu.');
            return;
        }

        const digits = String(site?.whatsapp || '').replace(/\D/g, '');
        const adminNumber = digits.startsWith('0') ? `62${digits.slice(1)}` : digits.startsWith('8') ? `62${digits}` : digits;
        if (!adminNumber) {
            setSubmitError('Nomor WhatsApp admin belum tersedia. Silakan hubungi Smart Child melalui halaman Kontak.');
            return;
        }

        const program = programs.find((item) => String(item.id) === String(data.program_id));
        const message = [
            'Assalamu’alaikum Smart Child, saya ingin mendaftarkan anak saya.',
            '',
            'DATA CALON SISWA',
            `Nama: ${data.student_name}`,
            `Tanggal lahir: ${data.birth_date}`,
            `Jenis kelamin: ${data.gender === 'male' ? 'Laki-laki' : 'Perempuan'}`,
            `Asal sekolah: ${data.school_name || '-'}`,
            `Jenjang: ${data.level}`,
            `Program belajar: ${program?.name || '-'}`,
            '',
            'PILIHAN PENGAJAR',
            teacher.full_name,
            '',
            'DATA ORANG TUA / WALI',
            `Nama: ${data.parent_name}`,
            `Alamat: ${data.address}`,
            `Catatan tambahan: ${data.notes || '-'}`,
        ].join('\n');

        window.location.assign(`https://wa.me/${adminNumber}?text=${encodeURIComponent(message)}`);
    };

    return (
        <PublicLayout>
            <Head title="Pendaftaran Siswa" />

            <section className="py-12 lg:py-16">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <ScrollReveal variant="fade-up" immediate className="text-center max-w-2xl mx-auto mb-10">
                        <span className="text-xs font-bold uppercase tracking-wider text-[#00A8A2]">
                            Formulir Pendaftaran
                        </span>
                        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-black text-[#60349B]">
                            Daftarkan Buah Hati
                        </h1>
                        <p className="mt-2.5 text-sm text-[#6e6a7a]">
                            Isi data calon siswa, pilih pengajar, lalu kirim detail pendaftaran langsung ke WhatsApp admin Smart Child.
                        </p>
                    </ScrollReveal>

                    <ScrollReveal variant="fade-up" immediate delay={120}>
                        <form
                            onSubmit={handleSubmit}
                            className="bg-white rounded-3xl border border-[#ece9f2] p-6 sm:p-8 shadow-soft space-y-7"
                        >
                        {/* 1. Data Siswa & Program */}
                        <div>
                            <h2 className="font-display font-extrabold text-lg text-[#292638] pb-3 border-b border-[#f0ecf6]">
                                1. Data Calon Siswa & Program
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                                <div>
                                    <Label htmlFor="student_name" required>Nama Lengkap Siswa</Label>
                                    <Input id="student_name" value={data.student_name} onChange={(e) => updateData('student_name', e.target.value)} placeholder="Contoh: Aisyah Azzahra" required />
                                </div>
                                <div>
                                    <Label htmlFor="birth_date" required>Tanggal Lahir</Label>
                                    <Input id="birth_date" type="date" max={maxBirthDate} value={data.birth_date} onChange={(e) => updateData('birth_date', e.target.value)} required />
                                </div>
                                <div>
                                    <Label htmlFor="gender" required>Jenis Kelamin</Label>
                                    <Select id="gender" value={data.gender} onChange={(e) => updateData('gender', e.target.value)}>
                                        <option value="male">Laki-laki</option>
                                        <option value="female">Perempuan</option>
                                    </Select>
                                </div>
                                <div>
                                    <Label htmlFor="school_name">Asal Sekolah (opsional)</Label>
                                    <Input id="school_name" value={data.school_name} onChange={(e) => updateData('school_name', e.target.value)} placeholder="Nama PAUD / TK / SD" />
                                </div>
                                <div>
                                    <Label htmlFor="level" required>Jenjang Pendidikan</Label>
                                    <Select id="level" value={data.level} onChange={(e) => updateData('level', e.target.value)}>
                                        <option value="PAUD">PAUD</option>
                                        <option value="TK">TK</option>
                                        <option value="SD">SD Kelas 1–6</option>
                                    </Select>
                                </div>
                                <div>
                                    <Label htmlFor="program_id" required>Program Belajar</Label>
                                    <Select id="program_id" value={data.program_id} onChange={(e) => updateData('program_id', e.target.value)} required>
                                        {(filteredPrograms.length > 0 ? filteredPrograms : programs).map((p) => (
                                            <option key={p.id} value={p.id}>
                                                {p.name} ({p.target_age})
                                            </option>
                                        ))}
                                    </Select>
                                </div>
                            </div>
                        </div>

                        {/* 2. Pilih Pengajar */}
                        <div>
                            <h2 className="font-display font-extrabold text-lg text-[#292638] pb-3 border-b border-[#f0ecf6]">
                                2. Pilih Pengajar
                            </h2>
                            <p className="text-[11px] text-[#777481] mt-2">
                                Pilih pengajar yang diinginkan. Jadwal belajar dapat dikonfirmasi langsung bersama admin.
                            </p>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-4">
                                {teachers.map((teacher) => {
                                    const selected = String(data.preferred_teacher_id) === String(teacher.id);
                                    return (
                                        <button
                                            key={teacher.id}
                                            type="button"
                                            aria-pressed={selected}
                                            onClick={() => updateData('preferred_teacher_id', teacher.id)}
                                            className={`text-left rounded-2xl border p-4 transition-all ${
                                                selected
                                                    ? 'bg-[#F1EAF9] border-[#60349B] ring-2 ring-[#60349B]/25'
                                                    : 'bg-white border-[#ece9f2] hover:border-[#00A8A2]'
                                            }`}
                                        >
                                            <span className="font-display font-extrabold text-sm text-[#292638]">
                                                {teacher.full_name}
                                            </span>
                                            <span className="block text-[11px] font-semibold mt-0.5" style={{ color: teacher.accent_color || '#00A8A2' }}>
                                                {teacher.role_title || teacher.specialization}
                                            </span>
                                            {teacher.bio && (
                                                <span className="block text-xs text-[#666272] leading-relaxed mt-2">
                                                    {teacher.bio}
                                                </span>
                                            )}
                                        </button>
                                    );
                                })}
                                {teachers.length === 0 && (
                                    <p className="sm:col-span-2 text-sm text-[#777481]">
                                        Belum ada pengajar aktif. Silakan hubungi admin Smart Child.
                                    </p>
                                )}
                            </div>
                            {!data.preferred_teacher_id && teachers.length > 0 && (
                                <p className="mt-2 text-xs text-[#B85E08]">Pilih salah satu pengajar untuk melanjutkan.</p>
                            )}
                        </div>

                        {/* 3. Data Orang Tua */}
                        <div>
                            <h2 className="font-display font-extrabold text-lg text-[#292638] pb-3 border-b border-[#f0ecf6]">
                                3. Data Orang Tua / Wali
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                                <div>
                                    <Label htmlFor="parent_name" required>Nama Orang Tua / Wali</Label>
                                    <Input id="parent_name" value={data.parent_name} onChange={(e) => updateData('parent_name', e.target.value)} placeholder="Contoh: Ibu Rina Marlina" required />
                                </div>
                                <div className="sm:col-span-2">
                                    <Label htmlFor="address" required>Alamat Lengkap</Label>
                                    <Textarea id="address" rows={2} value={data.address} onChange={(e) => updateData('address', e.target.value)} required />
                                </div>
                                <div className="sm:col-span-2">
                                    <Label htmlFor="notes">Catatan Tambahan (opsional)</Label>
                                    <Textarea id="notes" rows={2} value={data.notes} onChange={(e) => updateData('notes', e.target.value)} placeholder="Catatan khusus untuk admin (opsional)" />
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-3 border-t border-[#f0ecf6]">
                            <p className="flex items-center gap-2 text-xs text-[#777481]">
                                <ShieldCheck className="h-4 w-4 text-[#00A8A2] shrink-0" />
                                Pesan akan dikirim ke WhatsApp admin untuk konfirmasi pendaftaran.
                            </p>
                            {submitError && (
                                <p role="alert" className="text-xs text-[#B51672]">{submitError}</p>
                            )}
                            <Button
                                type="submit"
                                size="lg"
                                disabled={!data.preferred_teacher_id || teachers.length === 0}
                                className="w-full md:w-auto rounded-xl px-8"
                            >
                                <MessageCircle className="h-4 w-4" />
                                Kirim Pendaftaran via WhatsApp
                            </Button>
                        </div>
                        </form>
                    </ScrollReveal>
                </div>
            </section>
        </PublicLayout>
    );
}
