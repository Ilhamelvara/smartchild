import { useEffect, useState } from 'react';
import { Head, useForm } from '@inertiajs/react';
import { Send, ShieldCheck, CheckCircle2, Clock, Users, AlertCircle } from 'lucide-react';
import PublicLayout from '@/Layouts/PublicLayout';
import { Button } from '@/Components/ui/Button';
import { FieldError, Input, Label, Select, Textarea } from '@/Components/ui/FormControls';
import { ScrollReveal } from '@/Components/ui/ScrollReveal';
import { DAY_NAMES, formatDate } from '@/lib/formatters';

const SLOT_BADGE = {
    available: { label: 'Tersedia', bg: 'bg-[#E6F6F5]', text: 'text-[#008C87]', border: 'border-[#00A8A2]/35' },
    almost_full: { label: 'Hampir Penuh', bg: 'bg-[#FEF8DC]', text: 'text-[#9A7A00]', border: 'border-[#F28C28]/45' },
    full: { label: 'Penuh', bg: 'bg-[#FCE8F3]', text: 'text-[#B51672]', border: 'border-[#D91B8B]/35' },
    unavailable: { label: 'Tidak Tersedia', bg: 'bg-[#f4f3f7]', text: 'text-[#777481]', border: 'border-[#e2dfea]' },
    completed: { label: 'Selesai', bg: 'bg-[#E6F6EC]', text: 'text-[#1D8448]', border: 'border-[#25A65A]/30' },
};

export default function Enroll({
    programs = [],
    selectedProgramId = null,
    operationalDays = [],
    defaultDate,
    initialMatrix,
}) {
    const [matrix, setMatrix] = useState(initialMatrix || { rows: [], slots_meta: [], is_operational: true });
    const [loadingSlots, setLoadingSlots] = useState(false);

    const { data, setData, post, processing, errors, reset, wasSuccessful } = useForm({
        student_name: '',
        birth_date: '',
        gender: 'male',
        level: 'PAUD',
        school_name: '',
        parent_name: '',
        whatsapp: '',
        email: '',
        address: '',
        program_id: selectedProgramId || (programs[0]?.id ?? ''),
        preferred_date: defaultDate || '',
        preferred_start_time: '',
        preferred_teacher_id: '',
        notes: '',
    });

    const filteredPrograms = programs.filter((p) => p.level === data.level);

    const loadSlotsForDate = async (dateStr) => {
        if (!dateStr) return;
        setLoadingSlots(true);
        try {
            const res = await fetch(`${route('public.available-sessions')}?date=${encodeURIComponent(dateStr)}`);
            if (res.ok) {
                const json = await res.json();
                setMatrix(json);
            }
        } finally {
            setLoadingSlots(false);
        }
    };

    useEffect(() => {
        if (filteredPrograms.length > 0 && !filteredPrograms.some((p) => String(p.id) === String(data.program_id))) {
            setData('program_id', filteredPrograms[0].id);
        }
    }, [data.level]);

    const handleDateChange = (newDate) => {
        setData((prev) => ({
            ...prev,
            preferred_date: newDate,
            preferred_start_time: '',
            preferred_teacher_id: '',
        }));
        loadSlotsForDate(newDate);
    };

    const handleTimeChange = (newTime) => {
        setData((prev) => ({
            ...prev,
            preferred_start_time: newTime,
            preferred_teacher_id: '',
        }));
    };

    // Flatten available teacher options for the chosen hour slot
    const teacherOptionsForTime = data.preferred_start_time
        ? (matrix?.rows || []).map((row) => {
              const slot = row.slots.find((s) => s.start_time === data.preferred_start_time);
              return slot ? { teacher: row.teacher, slot } : null;
          }).filter(Boolean)
        : [];

    const handleSubmit = (e) => {
        e.preventDefault();
        post(route('enroll.store'), {
            onSuccess: () => {
                reset('student_name', 'birth_date', 'school_name', 'parent_name', 'whatsapp', 'email', 'address', 'preferred_start_time', 'preferred_teacher_id', 'notes');
                loadSlotsForDate(data.preferred_date);
            },
        });
    };

    const operationalDayNames = operationalDays.map((d) => DAY_NAMES[d]).join(', ');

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
                            Daftarkan Buah Hati & Pilih Jadwal Sesi
                        </h1>
                        <p className="mt-2.5 text-sm text-[#6e6a7a]">
                            Sesi belajar berlangsung <strong>60 menit</strong> (maks. 5 siswa/sesi). Pendaftaran awal berstatus <strong>PENDING</strong> dan dikonfirmasi admin sebelum kursi terkunci permanen.
                        </p>
                    </ScrollReveal>

                    {wasSuccessful && (
                        <div className="mb-6 rounded-3xl bg-[#E6F6EC] border border-[#25A65A]/30 p-6 flex items-start gap-4">
                            <div className="h-10 w-10 rounded-xl bg-[#25A65A] text-white flex items-center justify-center shrink-0">
                                <CheckCircle2 className="h-5 w-5" />
                            </div>
                            <div>
                                <h2 className="font-display font-extrabold text-base text-[#166534]">
                                    Pendaftaran Berhasil Dikirim!
                                </h2>
                                <p className="mt-1 text-xs text-[#1D8448] leading-relaxed">
                                    Permintaan jadwal ananda telah tersimpan dengan status <strong>PENDING</strong>. Admin Smart Child akan segera memverifikasi dan menghubungi WhatsApp Anda.
                                </p>
                            </div>
                        </div>
                    )}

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
                                    <Input id="student_name" value={data.student_name} onChange={(e) => setData('student_name', e.target.value)} placeholder="Contoh: Aisyah Azzahra" error={errors.student_name} required />
                                    <FieldError message={errors.student_name} />
                                </div>
                                <div>
                                    <Label htmlFor="birth_date" required>Tanggal Lahir</Label>
                                    <Input id="birth_date" type="date" value={data.birth_date} onChange={(e) => setData('birth_date', e.target.value)} error={errors.birth_date} required />
                                    <FieldError message={errors.birth_date} />
                                </div>
                                <div>
                                    <Label htmlFor="gender" required>Jenis Kelamin</Label>
                                    <Select id="gender" value={data.gender} onChange={(e) => setData('gender', e.target.value)}>
                                        <option value="male">Laki-laki</option>
                                        <option value="female">Perempuan</option>
                                    </Select>
                                </div>
                                <div>
                                    <Label htmlFor="school_name">Asal Sekolah (opsional)</Label>
                                    <Input id="school_name" value={data.school_name} onChange={(e) => setData('school_name', e.target.value)} placeholder="Nama PAUD / TK / SD" />
                                </div>
                                <div>
                                    <Label htmlFor="level" required>Jenjang Pendidikan</Label>
                                    <Select id="level" value={data.level} onChange={(e) => setData('level', e.target.value)}>
                                        <option value="PAUD">PAUD</option>
                                        <option value="TK">TK</option>
                                        <option value="SD">SD Kelas 1–6</option>
                                    </Select>
                                    <FieldError message={errors.level} />
                                </div>
                                <div>
                                    <Label htmlFor="program_id" required>Program Belajar</Label>
                                    <Select id="program_id" value={data.program_id} onChange={(e) => setData('program_id', e.target.value)} required>
                                        {(filteredPrograms.length > 0 ? filteredPrograms : programs).map((p) => (
                                            <option key={p.id} value={p.id}>
                                                {p.name} ({p.target_age})
                                            </option>
                                        ))}
                                    </Select>
                                    <FieldError message={errors.program_id} />
                                </div>
                            </div>
                        </div>

                        {/* 2. Pilih Jadwal Sesi & Pengajar */}
                        <div>
                            <h2 className="font-display font-extrabold text-lg text-[#292638] pb-3 border-b border-[#f0ecf6]">
                                2. Pilih Hari, Jam Sesi (60 Menit) & Pengajar
                            </h2>
                            <p className="text-[11px] text-[#777481] mt-2">
                                Hari operasional aktif: <strong className="text-[#292638]">{operationalDayNames || '-'}</strong>. Slot yang sudah penuh otomatis dinonaktifkan.
                            </p>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                                <div>
                                    <Label htmlFor="preferred_date" required>Tanggal / Hari Belajar</Label>
                                    <Input
                                        id="preferred_date"
                                        type="date"
                                        min={new Date().toISOString().slice(0, 10)}
                                        value={data.preferred_date}
                                        onChange={(e) => handleDateChange(e.target.value)}
                                        error={errors.preferred_date}
                                        required
                                    />
                                    <FieldError message={errors.preferred_date} />
                                </div>

                                <div>
                                    <Label required>Pilih Jam Belajar (Sore)</Label>
                                    <div className="grid grid-cols-2 gap-2">
                                        {(matrix?.slots_meta || []).map((slot) => {
                                            const active = data.preferred_start_time === slot.start;
                                            return (
                                                <button
                                                    key={slot.start}
                                                    type="button"
                                                    disabled={!matrix?.is_operational}
                                                    onClick={() => handleTimeChange(slot.start)}
                                                    className={`h-10 rounded-xl border text-xs font-bold flex items-center justify-center gap-1.5 transition-all cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed ${
                                                        active
                                                            ? 'bg-[#60349B] text-white border-[#60349B]'
                                                            : 'bg-white text-[#292638] border-[#e2dde9] hover:border-[#60349B]'
                                                    }`}
                                                >
                                                    <Clock className="h-3.5 w-3.5" />
                                                    {slot.label}
                                                </button>
                                            );
                                        })}
                                    </div>
                                    <FieldError message={errors.preferred_start_time} />
                                </div>
                            </div>

                            {!matrix?.is_operational && (
                                <div className="mt-4 rounded-xl bg-[#FCE8F3] border border-[#D91B8B]/30 px-4 py-3 flex items-center gap-2 text-xs font-semibold text-[#B51672]">
                                    <AlertCircle className="h-4 w-4 shrink-0" />
                                    Tanggal {formatDate(data.preferred_date)} bukan hari operasional. Silakan pilih tanggal lain ({operationalDayNames}).
                                </div>
                            )}

                            {loadingSlots && (
                                <p className="mt-4 text-xs text-[#00A8A2] font-medium">Memuat ketersediaan pengajar...</p>
                            )}

                            {matrix?.is_operational && data.preferred_start_time && !loadingSlots && (
                                <div className="mt-5">
                                    <Label required>
                                        Pilih Pengajar Tersedia — {data.preferred_start_time.replace(':', '.')} WIB
                                    </Label>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-2">
                                        {teacherOptionsForTime.map(({ teacher, slot }) => {
                                            const badge = SLOT_BADGE[slot.status] || SLOT_BADGE.unavailable;
                                            const selected = String(data.preferred_teacher_id) === String(teacher.id);
                                            const disabled = !slot.is_selectable;

                                            return (
                                                <button
                                                    key={teacher.id}
                                                    type="button"
                                                    disabled={disabled}
                                                    onClick={() => setData('preferred_teacher_id', teacher.id)}
                                                    className={`text-left rounded-2xl border p-4 transition-all ${
                                                        disabled
                                                            ? 'bg-[#f6f5f9] border-[#e6e2ee] opacity-60 cursor-not-allowed'
                                                            : selected
                                                              ? 'bg-[#F1EAF9] border-[#60349B] ring-2 ring-[#60349B]/25 cursor-pointer'
                                                              : 'bg-white border-[#ece9f2] hover:border-[#00A8A2] cursor-pointer'
                                                    }`}
                                                >
                                                    <div className="flex items-start justify-between gap-2">
                                                        <div>
                                                            <div className="font-display font-extrabold text-sm text-[#292638]">
                                                                {teacher.full_name}
                                                            </div>
                                                            <div className="text-[11px] text-[#777481] mt-0.5">
                                                                {slot.label} WIB • 60 menit
                                                            </div>
                                                        </div>
                                                        <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${badge.bg} ${badge.text} ${badge.border}`}>
                                                            {badge.label}
                                                        </span>
                                                    </div>

                                                    <div className="mt-2.5 flex items-center justify-between text-xs">
                                                        <span className="flex items-center gap-1 font-semibold text-[#292638]">
                                                            <Users className="h-3.5 w-3.5 text-[#00A8A2]" />
                                                            {slot.booked_count}/{slot.capacity} siswa
                                                        </span>
                                                        <span className="text-[11px] font-semibold" style={{ color: disabled ? '#9a96a6' : '#008C87' }}>
                                                            {slot.status === 'unavailable'
                                                                ? 'Di luar jam mengajar'
                                                                : slot.remaining === 0
                                                                  ? 'Sesi penuh'
                                                                  : `Tersedia ${slot.remaining} tempat`}
                                                        </span>
                                                    </div>
                                                    {slot.pending_count > 0 && !disabled && (
                                                        <div className="mt-1 text-[10px] text-[#B85E08]">
                                                            ({slot.pending_count} reservasi menunggu konfirmasi admin)
                                                        </div>
                                                    )}
                                                </button>
                                            );
                                        })}
                                    </div>
                                    <FieldError message={errors.preferred_teacher_id} />
                                </div>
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
                                    <Input id="parent_name" value={data.parent_name} onChange={(e) => setData('parent_name', e.target.value)} placeholder="Contoh: Ibu Rina Marlina" error={errors.parent_name} required />
                                    <FieldError message={errors.parent_name} />
                                </div>
                                <div>
                                    <Label htmlFor="whatsapp" required>Nomor WhatsApp Aktif</Label>
                                    <Input id="whatsapp" value={data.whatsapp} onChange={(e) => setData('whatsapp', e.target.value)} placeholder="0812xxxxxxxx" error={errors.whatsapp} required />
                                    <FieldError message={errors.whatsapp} />
                                </div>
                                <div className="sm:col-span-2">
                                    <Label htmlFor="email">Email Orang Tua (opsional, untuk akses portal)</Label>
                                    <Input id="email" type="email" value={data.email} onChange={(e) => setData('email', e.target.value)} placeholder="nama@email.com" />
                                </div>
                                <div className="sm:col-span-2">
                                    <Label htmlFor="address" required>Alamat Lengkap</Label>
                                    <Textarea id="address" rows={2} value={data.address} onChange={(e) => setData('address', e.target.value)} required />
                                    <FieldError message={errors.address} />
                                </div>
                                <div className="sm:col-span-2">
                                    <Label htmlFor="notes">Catatan Tambahan (opsional)</Label>
                                    <Textarea id="notes" rows={2} value={data.notes} onChange={(e) => setData('notes', e.target.value)} placeholder="Preferensi belajar atau catatan khusus" />
                                </div>
                            </div>
                        </div>

                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-3 border-t border-[#f0ecf6]">
                            <p className="flex items-center gap-2 text-xs text-[#777481]">
                                <ShieldCheck className="h-4 w-4 text-[#00A8A2] shrink-0" />
                                Data pribadi anak dilindungi & slot diverifikasi server saat pengiriman.
                            </p>
                            <Button
                                type="submit"
                                size="lg"
                                disabled={processing || !data.preferred_teacher_id || !data.preferred_start_time}
                                className="rounded-xl px-8"
                            >
                                <Send className="h-4 w-4" />
                                {processing ? 'Mengirim...' : 'Kirim Pendaftaran (Pending)'}
                            </Button>
                        </div>
                        </form>
                    </ScrollReveal>
                </div>
            </section>
        </PublicLayout>
    );
}
