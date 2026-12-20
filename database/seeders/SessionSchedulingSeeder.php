<?php

namespace Database\Seeders;

use App\Models\LearningSession;
use App\Models\ParentProfile;
use App\Models\Program;
use App\Models\SessionStudent;
use App\Models\SiteSetting;
use App\Models\Student;
use App\Models\Teacher;
use App\Models\TeacherAvailability;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class SessionSchedulingSeeder extends Seeder
{
    public function run(): void
    {
        // 1. Update site settings for session-based system (max 5 students/session, configurable operational days)
        SiteSetting::updateOrCreate(
            ['key' => 'stat_max_students'],
            ['value' => '5', 'group' => 'stats', 'label' => 'Maksimal Siswa per Sesi']
        );
        SiteSetting::updateOrCreate(
            ['key' => 'operational_days'],
            ['value' => json_encode([1, 2, 3, 4, 5]), 'group' => 'schedule', 'label' => 'Hari Operasional (1=Senin..7=Minggu)']
        );

        // Update programs capacity to 5
        Program::query()->update(['capacity' => 5]);

        // 2. Align the 5 teachers to Bu Deasy, Bu Ika, Bu Sindy, Bu Nisa, Bu Silfi
        $teacherSpecs = [
            [
                'sort_order' => 1,
                'name' => 'Bu Deasy',
                'email' => 'deasy@smartchild.local',
                'old_email' => 'nadia@smartchild.local',
                'role_title' => 'Pengajar PAUD & TK',
                'specialization' => 'Stimulasi Motorik & Calistung',
                'accent_color' => '#00A8A2',
                'start' => '16:00',
                'end' => '20:00',
                'bio' => 'Mengajar sesi sore 16.00–20.00 WIB dengan pendekatan ramah anak, sabar, dan interaktif.',
            ],
            [
                'sort_order' => 2,
                'name' => 'Bu Ika',
                'email' => 'ika@smartchild.local',
                'old_email' => 'ratna@smartchild.local',
                'role_title' => 'Pengajar TK & Calistung',
                'specialization' => 'Membaca, Menulis & Berhitung',
                'accent_color' => '#60349B',
                'start' => '16:00',
                'end' => '20:00',
                'bio' => 'Mengajar sesi sore 16.00–20.00 WIB berfokus pada literasi awal dan kesiapan masuk SD.',
            ],
            [
                'sort_order' => 3,
                'name' => 'Bu Sindy',
                'email' => 'sindy@smartchild.local',
                'old_email' => 'bima@smartchild.local',
                'role_title' => 'Pengajar Matematika SD',
                'specialization' => 'Matematika & Logika SD',
                'accent_color' => '#25A65A',
                'start' => '16:00',
                'end' => '20:00',
                'bio' => 'Mengajar sesi sore 16.00–20.00 WIB membantu siswa SD memahami konsep berhitung secara visual.',
            ],
            [
                'sort_order' => 4,
                'name' => 'Bu Nisa',
                'email' => 'nisa@smartchild.local',
                'old_email' => 'siti@smartchild.local',
                'role_title' => 'Pengajar Bahasa & PR SD',
                'specialization' => 'Bahasa Indonesia, Inggris & PR',
                'accent_color' => '#F28C28',
                'start' => '16:00',
                'end' => '20:00',
                'bio' => 'Mengajar sesi sore 16.00–20.00 WIB untuk pendampingan PR harian dan pelajaran sekolah.',
            ],
            [
                'sort_order' => 5,
                'name' => 'Bu Silfi',
                'email' => 'silfi@smartchild.local',
                'old_email' => 'clara@smartchild.local',
                'role_title' => 'Pengajar Sesi Malam',
                'specialization' => 'Calistung & Pendampingan SD',
                'accent_color' => '#D91B8B',
                'start' => '18:00',
                'end' => '20:00',
                'bio' => 'Tersedia pada dua slot terakhir: 18.00–19.00 dan 19.00–20.00 WIB.',
            ],
        ];

        $teachersByName = [];
        foreach ($teacherSpecs as $spec) {
            $user = User::query()->where('email', $spec['email'])->first()
                ?? User::query()->where('email', $spec['old_email'])->first();

            if ($user) {
                $user->update([
                    'name' => $spec['name'],
                    'email' => $spec['email'],
                    'role' => 'teacher',
                    'is_active' => true,
                ]);
            } else {
                $user = User::create([
                    'name' => $spec['name'],
                    'email' => $spec['email'],
                    'password' => Hash::make('password123'),
                    'role' => 'teacher',
                    'phone' => '08120000001'.$spec['sort_order'],
                    'is_active' => true,
                ]);
            }

            $teacher = Teacher::query()->where('user_id', $user->id)->first();
            $slug = str($spec['name'])->slug()->toString();

            if ($teacher) {
                $teacher->update([
                    'full_name' => $spec['name'],
                    'slug' => $slug,
                    'gender' => 'female',
                    'role_title' => $spec['role_title'],
                    'specialization' => $spec['specialization'],
                    'bio' => $spec['bio'],
                    'accent_color' => $spec['accent_color'],
                    'is_active' => true,
                    'sort_order' => $spec['sort_order'],
                ]);
            } else {
                $teacher = Teacher::create([
                    'user_id' => $user->id,
                    'full_name' => $spec['name'],
                    'slug' => $slug,
                    'gender' => 'female',
                    'role_title' => $spec['role_title'],
                    'specialization' => $spec['specialization'],
                    'bio' => $spec['bio'],
                    'experience' => 'Contoh — Konfirmasi Admin',
                    'accent_color' => $spec['accent_color'],
                    'is_active' => true,
                    'sort_order' => $spec['sort_order'],
                ]);
            }

            $teachersByName[$spec['name']] = $teacher;

            // 3. Seed teacher_availabilities (Mon-Fri active, Sat-Sun inactive; Bu Silfi 18:00-20:00)
            for ($day = 1; $day <= 7; $day++) {
                TeacherAvailability::updateOrCreate(
                    ['teacher_id' => $teacher->id, 'day_of_week' => $day],
                    [
                        'start_time' => $spec['start'].':00',
                        'end_time' => $spec['end'].':00',
                        'is_active' => $day <= 5, // Senin–Jumat aktif, Sabtu–Minggu libur
                    ]
                );
            }
        }

        // 4. Ensure enough example students exist to demonstrate 5/5 (PENUH) and 3/5 (HAMPIR PENUH)
        $parent = ParentProfile::first();
        $extraStudents = [
            ['code' => 'SC-2026-004', 'name' => 'Kenzo Mahendra (Contoh)', 'birth' => '2020-02-11', 'gender' => 'male', 'level' => 'TK', 'grade' => 'TK B'],
            ['code' => 'SC-2026-005', 'name' => 'Salma Kirana (Contoh)', 'birth' => '2019-07-18', 'gender' => 'female', 'level' => 'SD', 'grade' => 'Kelas 1'],
            ['code' => 'SC-2026-006', 'name' => 'Daffa Alvaro (Contoh)', 'birth' => '2018-11-24', 'gender' => 'male', 'level' => 'SD', 'grade' => 'Kelas 2'],
            ['code' => 'SC-2026-007', 'name' => 'Nadine Larasati (Contoh)', 'birth' => '2021-01-30', 'gender' => 'female', 'level' => 'PAUD', 'grade' => 'PAUD'],
            ['code' => 'SC-2026-008', 'name' => 'Arkan Putra (Contoh)', 'birth' => '2017-06-12', 'gender' => 'male', 'level' => 'SD', 'grade' => 'Kelas 3'],
        ];

        foreach ($extraStudents as $st) {
            Student::updateOrCreate(
                ['student_code' => $st['code']],
                [
                    'parent_id' => $parent?->id,
                    'full_name' => $st['name'],
                    'birth_date' => $st['birth'],
                    'gender' => $st['gender'],
                    'level' => $st['level'],
                    'school_name' => 'Sekolah Contoh',
                    'grade' => $st['grade'],
                    'photo_consent' => false,
                    'status' => 'active',
                ]
            );
        }

        $allStudents = Student::query()->orderBy('student_code')->get();
        $tkProgram = Program::where('level', 'TK')->first();
        $sdProgram = Program::where('level', 'SD')->first();
        $paudProgram = Program::where('level', 'PAUD')->first();

        // Next operational day (today if Mon-Sat, else Monday)
        $targetDate = Carbon::today();
        if ($targetDate->dayOfWeekIso === 7) {
            $targetDate->addDay();
        }
        $dateStr = $targetDate->toDateString();

        $deasy = $teachersByName['Bu Deasy'];
        $ika = $teachersByName['Bu Ika'];
        $silfi = $teachersByName['Bu Silfi'];

        // Demo Session 1: Bu Deasy 16:00-17:00 -> 5/5 PENUH
        $s1 = LearningSession::updateOrCreate(
            ['teacher_id' => $deasy->id, 'session_date' => $dateStr, 'start_time' => '16:00:00'],
            ['program_id' => $tkProgram?->id, 'end_time' => '17:00:00', 'capacity' => 5, 'status' => 'full']
        );
        foreach ($allStudents->slice(0, 5) as $stu) {
            SessionStudent::firstOrCreate(
                ['learning_session_id' => $s1->id, 'student_id' => $stu->id],
                ['enrollment_status' => 'active']
            );
        }

        // Demo Session 2: Bu Deasy 17:00-18:00 -> 3/5 HAMPIR PENUH
        $s2 = LearningSession::updateOrCreate(
            ['teacher_id' => $deasy->id, 'session_date' => $dateStr, 'start_time' => '17:00:00'],
            ['program_id' => $sdProgram?->id, 'end_time' => '18:00:00', 'capacity' => 5, 'status' => 'open']
        );
        foreach ($allStudents->slice(5, 3) as $stu) {
            SessionStudent::firstOrCreate(
                ['learning_session_id' => $s2->id, 'student_id' => $stu->id],
                ['enrollment_status' => 'active']
            );
        }

        // Demo Session 3: Bu Ika 16:00-17:00 -> 2/5 TERSEDIA (note: using students 6-7 only if no time conflict!
        // To avoid student conflict with s1 (0..4) at 16:00, use students 5..6!)
        $s3 = LearningSession::updateOrCreate(
            ['teacher_id' => $ika->id, 'session_date' => $dateStr, 'start_time' => '16:00:00'],
            ['program_id' => $paudProgram?->id, 'end_time' => '17:00:00', 'capacity' => 5, 'status' => 'open']
        );
        foreach ($allStudents->slice(5, 2) as $stu) {
            SessionStudent::firstOrCreate(
                ['learning_session_id' => $s3->id, 'student_id' => $stu->id],
                ['enrollment_status' => 'active']
            );
        }

        // Demo Session 4: Bu Silfi 18:00-19:00 -> 1/5 TERSEDIA
        $s4 = LearningSession::updateOrCreate(
            ['teacher_id' => $silfi->id, 'session_date' => $dateStr, 'start_time' => '18:00:00'],
            ['program_id' => $sdProgram?->id, 'end_time' => '19:00:00', 'capacity' => 5, 'status' => 'open']
        );
        if (isset($allStudents[0])) {
            SessionStudent::firstOrCreate(
                ['learning_session_id' => $s4->id, 'student_id' => $allStudents[0]->id],
                ['enrollment_status' => 'active']
            );
        }
    }
}
