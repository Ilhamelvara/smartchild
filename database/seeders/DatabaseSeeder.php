<?php

namespace Database\Seeders;

use App\Models\Announcement;
use App\Models\Attendance;
use App\Models\Classroom;
use App\Models\Enrollment;
use App\Models\Gallery;
use App\Models\LearningMaterial;
use App\Models\ParentProfile;
use App\Models\Payment;
use App\Models\Program;
use App\Models\ProgressReport;
use App\Models\Schedule;
use App\Models\SiteSetting;
use App\Models\Student;
use App\Models\Teacher;
use App\Models\Testimonial;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Site Settings (Placeholder — wajib dikonfirmasi admin sebelum produksi)
        $settings = [
            ['key' => 'brand_name', 'value' => 'Smart Child', 'group' => 'branding', 'label' => 'Nama Lembaga'],
            ['key' => 'brand_tagline', 'value' => 'Bimbingan Belajar PAUD, TK & SD', 'group' => 'branding', 'label' => 'Tagline Lembaga'],
            ['key' => 'academic_year', 'value' => '2026/2027', 'group' => 'branding', 'label' => 'Tahun Ajaran Aktif'],
            ['key' => 'stat_levels', 'value' => '3', 'group' => 'stats', 'label' => 'Jumlah Jenjang Pendidikan'],
            ['key' => 'stat_teachers', 'value' => '5', 'group' => 'stats', 'label' => 'Jumlah Pengajar'],
            ['key' => 'stat_max_students', 'value' => '8', 'group' => 'stats', 'label' => 'Maksimal Siswa per Kelas'],
            ['key' => 'stat_confirmed', 'value' => 'false', 'group' => 'stats', 'label' => 'Statistik Telah Dikonfirmasi Admin'],
            ['key' => 'contact_address', 'value' => 'Jl. Mindugading No.38, RT.3/RW.1, Mindu, Mindugading, Kec. Tarik, Kabupaten Sidoarjo, Jawa Timur 61265', 'group' => 'contact', 'label' => 'Alamat Lembaga'],
            ['key' => 'contact_hours', 'value' => 'Senin - Jumat, 16.00 – 20.00 WIB', 'group' => 'contact', 'label' => 'Jam Operasional'],
            ['key' => 'contact_whatsapp', 'value' => '6285645336851', 'group' => 'contact', 'label' => 'Nomor WhatsApp (Format 62...)'],
            ['key' => 'contact_whatsapp_display', 'value' => '(+62) 856-4533-6851', 'group' => 'contact', 'label' => 'Tampilan Nomor WhatsApp'],
            ['key' => 'contact_email', 'value' => 'admin@smartchild.local', 'group' => 'contact', 'label' => 'Email Resmi'],
        ];

        foreach ($settings as $setting) {
            SiteSetting::updateOrCreate(['key' => $setting['key']], $setting);
        }

        // 2. Development Accounts (Ganti seluruh password sebelum produksi!)
        $admin = User::updateOrCreate(
            ['email' => 'admin@smartchild.local'],
            [
                'name' => 'Admin Smart Child',
                'password' => Hash::make('password123'),
                'role' => 'admin',
                'phone' => '081200000001',
                'is_active' => true,
            ]
        );

        // 3. Five Teachers (Placeholder profiles matching Smart Child brand reference)
        $teacherSeed = [
            [
                'name' => 'Kak Nadia Putri',
                'email' => 'nadia@smartchild.local',
                'gender' => 'female',
                'role_title' => 'Koordinator PAUD',
                'specialization' => 'Stimulasi Motorik & PAUD',
                'bio' => 'Profil pengajar contoh. Berfokus pada stimulasi motorik halus, pengenalan warna, bentuk, dan sosialisasi anak usia dini. (Perbarui di Dashboard Admin)',
                'experience' => 'Contoh — Konfirmasi Admin',
                'accent_color' => '#00A8A2',
                'sort_order' => 1,
            ],
            [
                'name' => 'Kak Ratna Dewi',
                'email' => 'ratna@smartchild.local',
                'gender' => 'female',
                'role_title' => 'Pengajar TK & Calistung',
                'specialization' => 'Membaca, Menulis & Berhitung',
                'bio' => 'Profil pengajar contoh. Mendampingi anak TK belajar membaca, menulis, berhitung dengan metode fonik yang menyenangkan. (Perbarui di Dashboard Admin)',
                'experience' => 'Contoh — Konfirmasi Admin',
                'accent_color' => '#60349B',
                'sort_order' => 2,
            ],
            [
                'name' => 'Kak Bima Pratama',
                'email' => 'bima@smartchild.local',
                'gender' => 'male',
                'role_title' => 'Pengajar Matematika SD',
                'specialization' => 'Matematika & Logika SD',
                'bio' => 'Profil pengajar contoh. Membantu siswa SD memahami konsep matematika dengan alat peraga visual yang mudah dipahami. (Perbarui di Dashboard Admin)',
                'experience' => 'Contoh — Konfirmasi Admin',
                'accent_color' => '#00A8A2',
                'sort_order' => 3,
            ],
            [
                'name' => 'Kak Siti Aminah',
                'email' => 'siti@smartchild.local',
                'gender' => 'female',
                'role_title' => 'Pengajar Bahasa & PR SD',
                'specialization' => 'Bahasa Indonesia & Inggris',
                'bio' => 'Profil pengajar contoh. Mendampingi pelajaran sekolah, PR harian, literasi Bahasa Indonesia, dan kosakata Bahasa Inggris dasar. (Perbarui di Dashboard Admin)',
                'experience' => 'Contoh — Konfirmasi Admin',
                'accent_color' => '#F28C28',
                'sort_order' => 4,
            ],
            [
                'name' => 'Kak Clara Wijaya',
                'email' => 'clara@smartchild.local',
                'gender' => 'female',
                'role_title' => 'Pengajar Kreativitas',
                'specialization' => 'Seni, Cerita & Proyek Anak',
                'bio' => 'Profil pengajar contoh. Menghadirkan kelas bercerita, seni rupa, dan proyek kreatif untuk menumbuhkan rasa percaya diri anak. (Perbarui di Dashboard Admin)',
                'experience' => 'Contoh — Konfirmasi Admin',
                'accent_color' => '#D91B8B',
                'sort_order' => 5,
            ],
        ];

        $teachers = [];
        foreach ($teacherSeed as $data) {
            $user = User::updateOrCreate(
                ['email' => $data['email']],
                [
                    'name' => $data['name'],
                    'password' => Hash::make('password123'),
                    'role' => 'teacher',
                    'phone' => '08120000001'.$data['sort_order'],
                    'is_active' => true,
                ]
            );

            $teachers[] = Teacher::updateOrCreate(
                ['slug' => str($data['name'])->slug()->toString()],
                [
                    'user_id' => $user->id,
                    'full_name' => $data['name'],
                    'gender' => $data['gender'],
                    'role_title' => $data['role_title'],
                    'specialization' => $data['specialization'],
                    'bio' => $data['bio'],
                    'experience' => $data['experience'],
                    'accent_color' => $data['accent_color'],
                    'is_active' => true,
                    'sort_order' => $data['sort_order'],
                ]
            );
        }

        // 4. Three Core Programs (Tanpa mengarang biaya/jadwal resmi — gunakan placeholder)
        $paud = Program::updateOrCreate(
            ['slug' => 'kelas-paud-ceria'],
            [
                'name' => 'Kelas PAUD Ceria',
                'level' => 'PAUD',
                'description' => 'Program pendampingan usia dini berbasis bermain sambil belajar untuk menumbuhkan motorik, rasa ingin tahu, dan kepercayaan diri anak.',
                'target_age' => 'Usia 3–4 Tahun',
                'schedule_info' => '[Jadwal belum dikonfirmasi — hubungi admin]',
                'duration_info' => '[Durasi sesi — konfirmasi admin]',
                'capacity' => 8,
                'fee' => null,
                'fee_label' => 'Biaya akan dikonfirmasi admin',
                'highlights' => [
                    'Stimulasi motorik halus dan kasar',
                    'Pengenalan warna',
                    'Pengenalan angka',
                    'Pengenalan bentuk',
                    'Sosialisasi dan kreativitas',
                ],
                'accent_color' => '#00A8A2',
                'is_active' => true,
                'sort_order' => 1,
            ]
        );

        $tk = Program::updateOrCreate(
            ['slug' => 'calistung-dan-persiapan-sd'],
            [
                'name' => 'Calistung & Persiapan SD',
                'level' => 'TK',
                'description' => 'Belajar membaca, menulis, dan berhitung dasar dengan suasana ceria tanpa tekanan agar anak siap melangkah ke jenjang SD.',
                'target_age' => 'TK A & B (4–6 Tahun)',
                'schedule_info' => '[Jadwal belum dikonfirmasi — hubungi admin]',
                'duration_info' => '[Durasi sesi — konfirmasi admin]',
                'capacity' => 8,
                'fee' => null,
                'fee_label' => 'Biaya akan dikonfirmasi admin',
                'highlights' => [
                    'Membaca dengan metode menyenangkan',
                    'Menulis rapi dan terarah',
                    'Berhitung dasar logis',
                    'Persiapan masuk SD',
                    'Aktivitas kreatif',
                ],
                'accent_color' => '#D91B8B',
                'is_active' => true,
                'sort_order' => 2,
            ]
        );

        $sd = Program::updateOrCreate(
            ['slug' => 'bimbel-tematik-dan-pr-sd'],
            [
                'name' => 'Bimbel Tematik & PR SD',
                'level' => 'SD',
                'description' => 'Pendampingan pelajaran sekolah dan pengerjaan PR dengan pemahaman konsep yang kuat, hangat, dan terpantau orang tua.',
                'target_age' => 'SD Kelas 1–6',
                'schedule_info' => '[Jadwal belum dikonfirmasi — hubungi admin]',
                'duration_info' => '[Durasi sesi — konfirmasi admin]',
                'capacity' => 8,
                'fee' => null,
                'fee_label' => 'Biaya akan dikonfirmasi admin',
                'highlights' => [
                    'Matematika dasar & terapan',
                    'Bahasa Indonesia & literasi',
                    'Bahasa Inggris dasar',
                    'Pendampingan PR harian',
                    'Pendampingan pelajaran sekolah',
                ],
                'accent_color' => '#25A65A',
                'is_active' => true,
                'sort_order' => 3,
            ]
        );

        // 5. Classes (Max 8 students per class)
        $classPaud = Classroom::updateOrCreate(
            ['code' => 'PAUD-A'],
            [
                'program_id' => $paud->id,
                'teacher_id' => $teachers[0]->id,
                'name' => 'PAUD Ceria A',
                'academic_year' => '2026/2027',
                'max_students' => 8,
                'room' => 'Ruang Pelangi',
                'status' => 'active',
                'notes' => 'Kelas contoh untuk pengujian sistem.',
            ]
        );

        $classTk = Classroom::updateOrCreate(
            ['code' => 'TK-B1'],
            [
                'program_id' => $tk->id,
                'teacher_id' => $teachers[1]->id,
                'name' => 'TK Bintang Ceria',
                'academic_year' => '2026/2027',
                'max_students' => 8,
                'room' => 'Ruang Bintang',
                'status' => 'active',
                'notes' => 'Kelas contoh untuk pengujian sistem.',
            ]
        );

        $classSd = Classroom::updateOrCreate(
            ['code' => 'SD-3A'],
            [
                'program_id' => $sd->id,
                'teacher_id' => $teachers[2]->id,
                'name' => 'SD Prestasi 3A',
                'academic_year' => '2026/2027',
                'max_students' => 8,
                'room' => 'Ruang Cendekia',
                'status' => 'active',
                'notes' => 'Kelas contoh untuk pengujian sistem.',
            ]
        );

        // 6. Parent & Students (Parent 1 has 2 children to demonstrate multi-child switcher!)
        $parentUser1 = User::updateOrCreate(
            ['email' => 'ortu@smartchild.local'],
            [
                'name' => 'Bunda Rina Marlina',
                'password' => Hash::make('password123'),
                'role' => 'parent',
                'phone' => '081200000099',
                'is_active' => true,
            ]
        );

        $parent1 = ParentProfile::updateOrCreate(
            ['user_id' => $parentUser1->id],
            [
                'full_name' => 'Bunda Rina Marlina',
                'whatsapp' => '081200000099',
                'email' => 'ortu@smartchild.local',
                'address' => '[Alamat contoh — bukan data produksi]',
                'occupation' => 'Orang Tua / Wali (Contoh)',
                'emergency_contact' => '081200000098',
            ]
        );

        $parentUser2 = User::updateOrCreate(
            ['email' => 'ayah.hendra@smartchild.local'],
            [
                'name' => 'Ayah Hendra Saputra',
                'password' => Hash::make('password123'),
                'role' => 'parent',
                'phone' => '081200000097',
                'is_active' => true,
            ]
        );

        $parent2 = ParentProfile::updateOrCreate(
            ['user_id' => $parentUser2->id],
            [
                'full_name' => 'Ayah Hendra Saputra',
                'whatsapp' => '081200000097',
                'email' => 'ayah.hendra@smartchild.local',
                'address' => '[Alamat contoh — bukan data produksi]',
                'occupation' => 'Orang Tua / Wali (Contoh)',
                'emergency_contact' => '081200000096',
            ]
        );

        $student1 = Student::updateOrCreate(
            ['student_code' => 'SC-2026-001'],
            [
                'parent_id' => $parent1->id,
                'full_name' => 'Aisyah Azzahra (Contoh)',
                'birth_date' => '2021-05-12',
                'gender' => 'female',
                'level' => 'TK',
                'school_name' => 'TK Contoh Nusantara',
                'grade' => 'TK B',
                'photo_consent' => false,
                'status' => 'active',
                'notes' => 'Suka menggambar dan cerita bergambar.',
            ]
        );

        $student2 = Student::updateOrCreate(
            ['student_code' => 'SC-2026-002'],
            [
                'parent_id' => $parent1->id,
                'full_name' => 'Raka Pratama (Contoh)',
                'birth_date' => '2018-09-03',
                'gender' => 'male',
                'level' => 'SD',
                'school_name' => 'SDN Contoh Harapan',
                'grade' => 'Kelas 3',
                'photo_consent' => false,
                'status' => 'active',
                'notes' => 'Semangat saat praktik matematika visual.',
            ]
        );

        $student3 = Student::updateOrCreate(
            ['student_code' => 'SC-2026-003'],
            [
                'parent_id' => $parent2->id,
                'full_name' => 'Mikael Arjuna (Contoh)',
                'birth_date' => '2022-08-20',
                'gender' => 'male',
                'level' => 'PAUD',
                'school_name' => 'PAUD Contoh Mentari',
                'grade' => 'PAUD',
                'photo_consent' => false,
                'status' => 'active',
                'notes' => 'Ceria saat bermain balok dan mengenal warna.',
            ]
        );

        $classTk->students()->syncWithoutDetaching([$student1->id => ['joined_at' => now()->subMonths(2)->toDateString(), 'status' => 'active']]);
        $classSd->students()->syncWithoutDetaching([$student2->id => ['joined_at' => now()->subMonths(3)->toDateString(), 'status' => 'active']]);
        $classPaud->students()->syncWithoutDetaching([$student3->id => ['joined_at' => now()->subMonth()->toDateString(), 'status' => 'active']]);

        // 7. Sample Schedules (Recurring weekly)
        $scheduleData = [
            ['class_id' => $classPaud->id, 'teacher_id' => $teachers[0]->id, 'day_of_week' => 1, 'start_time' => '09:00', 'end_time' => '10:00', 'topic' => 'Motorik Halus & Warna', 'room' => 'Ruang Pelangi'],
            ['class_id' => $classPaud->id, 'teacher_id' => $teachers[0]->id, 'day_of_week' => 3, 'start_time' => '09:00', 'end_time' => '10:00', 'topic' => 'Angka, Bentuk & Kreativitas', 'room' => 'Ruang Pelangi'],
            ['class_id' => $classTk->id, 'teacher_id' => $teachers[1]->id, 'day_of_week' => 2, 'start_time' => '14:00', 'end_time' => '15:15', 'topic' => 'Membaca Fonik & Menulis', 'room' => 'Ruang Bintang'],
            ['class_id' => $classTk->id, 'teacher_id' => $teachers[1]->id, 'day_of_week' => 4, 'start_time' => '14:00', 'end_time' => '15:15', 'topic' => 'Berhitung Dasar & Kreativitas', 'room' => 'Ruang Bintang'],
            ['class_id' => $classSd->id, 'teacher_id' => $teachers[2]->id, 'day_of_week' => 1, 'start_time' => '15:30', 'end_time' => '17:00', 'topic' => 'Matematika & Logika Visual', 'room' => 'Ruang Cendekia'],
            ['class_id' => $classSd->id, 'teacher_id' => $teachers[3]->id, 'day_of_week' => 3, 'start_time' => '15:30', 'end_time' => '17:00', 'topic' => 'Bahasa Indonesia, Inggris & PR', 'room' => 'Ruang Cendekia'],
            ['class_id' => $classSd->id, 'teacher_id' => $teachers[2]->id, 'day_of_week' => 5, 'start_time' => '15:30', 'end_time' => '17:00', 'topic' => 'Latihan Soal & Review Mingguan', 'room' => 'Ruang Cendekia'],
        ];

        $schedules = [];
        foreach ($scheduleData as $s) {
            $schedules[] = Schedule::firstOrCreate(
                [
                    'class_id' => $s['class_id'],
                    'day_of_week' => $s['day_of_week'],
                    'start_time' => $s['start_time'],
                ],
                array_merge($s, ['is_recurring' => true, 'status' => 'scheduled'])
            );
        }

        // 8. Sample Attendances (recent sessions)
        $dates = [Carbon::today()->subDays(6), Carbon::today()->subDays(4), Carbon::today()->subDays(2), Carbon::today()];
        foreach ($dates as $i => $d) {
            Attendance::firstOrCreate(
                ['class_id' => $classTk->id, 'student_id' => $student1->id, 'attendance_date' => $d->toDateString()],
                ['schedule_id' => $schedules[2]->id, 'recorded_by' => $teachers[1]->user_id, 'status' => $i === 1 ? 'excused' : 'present', 'notes' => $i === 1 ? 'Izin acara keluarga' : 'Aktif mengikuti sesi']
            );
            Attendance::firstOrCreate(
                ['class_id' => $classSd->id, 'student_id' => $student2->id, 'attendance_date' => $d->toDateString()],
                ['schedule_id' => $schedules[4]->id, 'recorded_by' => $teachers[2]->user_id, 'status' => 'present', 'notes' => 'Fokus menyelesaikan latihan']
            );
            Attendance::firstOrCreate(
                ['class_id' => $classPaud->id, 'student_id' => $student3->id, 'attendance_date' => $d->toDateString()],
                ['schedule_id' => $schedules[0]->id, 'recorded_by' => $teachers[0]->user_id, 'status' => $i === 2 ? 'late' : 'present', 'notes' => 'Ceria saat bermain bentuk']
            );
        }

        // 9. Sample Progress Reports
        ProgressReport::firstOrCreate(
            ['student_id' => $student1->id, 'period_label' => 'Minggu 2 Desember 2026', 'aspect_title' => 'Membaca & Pengenalan Huruf'],
            [
                'class_id' => $classTk->id,
                'teacher_id' => $teachers[1]->id,
                'report_date' => Carbon::today()->subDays(3)->toDateString(),
                'score' => 88,
                'grade_label' => 'Berkembang Sangat Baik',
                'summary' => 'Aisyah sudah lancar membaca suku kata terbuka dan antusias menebak kata dari kartu gambar.',
                'teacher_notes' => 'Pertahankan rutinitas membaca 10 menit sebelum tidur bersama orang tua.',
                'recommendations' => 'Lanjutkan ke latihan kalimat pendek 2–3 kata.',
                'shared_with_parent' => true,
            ]
        );

        ProgressReport::firstOrCreate(
            ['student_id' => $student2->id, 'period_label' => 'Minggu 2 Desember 2026', 'aspect_title' => 'Matematika — Perkalian Dasar'],
            [
                'class_id' => $classSd->id,
                'teacher_id' => $teachers[2]->id,
                'report_date' => Carbon::today()->subDays(2)->toDateString(),
                'score' => 85,
                'grade_label' => 'Baik',
                'summary' => 'Raka memahami konsep perkalian sebagai penjumlahan berulang menggunakan balok satuan.',
                'teacher_notes' => 'Perlu latihan ketelitian saat membaca soal cerita dua langkah.',
                'recommendations' => 'Latihan 3 soal cerita ringan di rumah.',
                'shared_with_parent' => true,
            ]
        );

        // 10. Sample Payments (clearly labeled as contoh sistem)
        Payment::firstOrCreate(
            ['invoice_number' => 'INV-SC-202611-001'],
            [
                'student_id' => $student1->id,
                'program_id' => $tk->id,
                'period_label' => 'November 2026 (Contoh)',
                'amount' => 350000,
                'due_date' => '2026-11-10',
                'paid_at' => '2026-11-08',
                'status' => 'paid',
                'payment_method' => 'Transfer Bank',
                'notes' => 'Nominal contoh — sesuaikan dengan tarif resmi Smart Child.',
                'recorded_by' => $admin->id,
            ]
        );
        Payment::firstOrCreate(
            ['invoice_number' => 'INV-SC-202612-001'],
            [
                'student_id' => $student1->id,
                'program_id' => $tk->id,
                'period_label' => 'Desember 2026 (Contoh)',
                'amount' => 350000,
                'due_date' => '2026-12-10',
                'paid_at' => null,
                'status' => 'overdue',
                'payment_method' => null,
                'notes' => 'Tagihan contoh untuk pengujian status tertunggak.',
                'recorded_by' => $admin->id,
            ]
        );
        Payment::firstOrCreate(
            ['invoice_number' => 'INV-SC-202612-002'],
            [
                'student_id' => $student2->id,
                'program_id' => $sd->id,
                'period_label' => 'Desember 2026 (Contoh)',
                'amount' => 450000,
                'due_date' => '2026-12-25',
                'paid_at' => null,
                'status' => 'unpaid',
                'payment_method' => null,
                'notes' => 'Tagihan contoh — sesuaikan tarif resmi.',
                'recorded_by' => $admin->id,
            ]
        );
        Payment::firstOrCreate(
            ['invoice_number' => 'INV-SC-202612-003'],
            [
                'student_id' => $student3->id,
                'program_id' => $paud->id,
                'period_label' => 'Desember 2026 (Contoh)',
                'amount' => 300000,
                'due_date' => '2026-12-10',
                'paid_at' => '2026-12-07',
                'status' => 'paid',
                'payment_method' => 'Tunai',
                'notes' => 'Pembayaran contoh.',
                'recorded_by' => $admin->id,
            ]
        );

        // 11. Sample Enrollment (Pending)
        Enrollment::firstOrCreate(
            ['student_name' => 'Nayla Putri (Contoh)', 'whatsapp' => '081300000111'],
            [
                'program_id' => $tk->id,
                'birth_date' => '2021-03-14',
                'gender' => 'female',
                'level' => 'TK',
                'school_name' => 'TK Harapan (Contoh)',
                'parent_name' => 'Ibu Sari (Contoh)',
                'email' => 'sari.contoh@example.test',
                'address' => '[Alamat contoh pendaftar]',
                'notes' => 'Ingin mencoba kelas pengenalan membaca dan berhitung.',
                'status' => 'pending',
            ]
        );

        // 12. Announcements
        Announcement::firstOrCreate(
            ['title' => 'Selamat Datang di Portal Smart Child'],
            [
                'created_by' => $admin->id,
                'content' => 'Portal ini memudahkan orang tua dan pengajar memantau jadwal belajar, kehadiran, catatan perkembangan anak, serta administrasi secara terpadu.',
                'target_role' => 'all',
                'is_pinned' => true,
                'published_at' => now(),
            ]
        );
        Announcement::firstOrCreate(
            ['title' => 'Pengingat Pengisian Absensi & Catatan Harian'],
            [
                'created_by' => $admin->id,
                'content' => 'Mohon seluruh pengajar mengisi kehadiran siswa dan ringkasan aktivitas belajar pada hari yang sama setelah kelas selesai.',
                'target_role' => 'teacher',
                'is_pinned' => false,
                'published_at' => now()->subDay(),
            ]
        );
        Announcement::firstOrCreate(
            ['title' => 'Informasi Jadwal Libur & Evaluasi (Placeholder)'],
            [
                'created_by' => $admin->id,
                'content' => 'Jadwal libur semester dan evaluasi belajar akan diperbarui oleh admin segera setelah kalender resmi dikonfirmasi.',
                'target_role' => 'parent',
                'is_pinned' => false,
                'published_at' => now()->subDays(2),
            ]
        );

        // 13. Galleries (using generated placeholder illustrations; consent verified flag explained to admin)
        $galleries = [
            [
                'title' => 'Eksplorasi Sensorik PAUD',
                'description' => 'Melatih koordinasi tangan dan pengenalan warna melalui balok kayu dan permainan bentuk edukatif.',
                'category' => 'PAUD',
                'image_path' => '/images/gallery-paud.jpg',
                'activity_date' => Carbon::today()->subDays(10)->toDateString(),
            ],
            [
                'title' => 'Pojok Baca Ceria TK',
                'description' => 'Menumbuhkan minat baca sejak dini melalui cerita bergambar yang hangat dan interaktif.',
                'category' => 'TK',
                'image_path' => '/images/gallery-tk.jpg',
                'activity_date' => Carbon::today()->subDays(7)->toDateString(),
            ],
            [
                'title' => 'Praktik Matematika & Sains SD',
                'description' => 'Memahami konsep berhitung dan sains sederhana dengan alat peraga nyata yang mudah diingat.',
                'category' => 'SD',
                'image_path' => '/images/gallery-sd.jpg',
                'activity_date' => Carbon::today()->subDays(3)->toDateString(),
            ],
        ];
        foreach ($galleries as $g) {
            Gallery::firstOrCreate(
                ['title' => $g['title']],
                array_merge($g, [
                    'uploaded_by' => $admin->id,
                    'parent_consent_verified' => true,
                    'is_published' => true,
                ])
            );
        }

        // 14. Sample Learning Material (external safe link example)
        LearningMaterial::firstOrCreate(
            ['title' => 'Panduan Latihan Suku Kata Dasar (Contoh)'],
            [
                'class_id' => $classTk->id,
                'teacher_id' => $teachers[1]->id,
                'description' => 'Lembar latihan membaca suku kata terbuka untuk didampingi orang tua di rumah.',
                'external_url' => 'https://bintang.smartchild.example/materi-suku-kata',
                'visible_to_parents' => true,
            ]
        );

        // 15. Testimonials (Placeholder — non-published by default? Show tasteful clearly labeled placeholder or publish with note)
        $testimonials = [
            [
                'parent_name' => 'Testimoni Orang Tua #1 (Placeholder)',
                'relation_label' => 'Wali Murid Kelas TK',
                'quote' => 'Kolom testimoni ini siap diganti dengan ulasan asli orang tua/wali Smart Child melalui Dashboard Admin.',
                'rating' => 5,
                'is_published' => true,
                'sort_order' => 1,
            ],
            [
                'parent_name' => 'Testimoni Orang Tua #2 (Placeholder)',
                'relation_label' => 'Wali Murid Kelas SD',
                'quote' => 'Tampilkan pengalaman nyata orang tua mengenai perkembangan belajar dan kenyamanan suasana kelas anak.',
                'rating' => 5,
                'is_published' => true,
                'sort_order' => 2,
            ],
            [
                'parent_name' => 'Testimoni Orang Tua #3 (Placeholder)',
                'relation_label' => 'Wali Murid Kelas PAUD',
                'quote' => 'Setiap ulasan baru dapat dikelola, diterbitkan, atau disembunyikan kapan saja oleh admin.',
                'rating' => 5,
                'is_published' => true,
                'sort_order' => 3,
            ],
        ];
        foreach ($testimonials as $t) {
            Testimonial::firstOrCreate(['parent_name' => $t['parent_name']], $t);
        }

        $this->call(SessionSchedulingSeeder::class);
    }
}
