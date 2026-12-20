<?php

namespace App\Http\Controllers;

use App\Models\Enrollment;
use App\Models\LearningSession;
use App\Models\Program;
use App\Models\Teacher;
use App\Models\Testimonial;
use App\Services\SessionSchedulingService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PublicController extends Controller
{
    public function __construct(private SessionSchedulingService $scheduling) {}

    public function home(): Response
    {
        $teachers = Teacher::query()
            ->where('is_active', true)
            ->with('availabilities')
            ->orderBy('sort_order')
            ->limit(5)
            ->get(['id', 'full_name', 'slug', 'photo', 'gender', 'role_title', 'specialization', 'bio', 'experience', 'accent_color'])
            ->map(fn ($t) => $this->formatTeacherForPublic($t));

        return Inertia::render('Public/Home', [
            'programs' => Program::query()
                ->where('is_active', true)
                ->orderBy('sort_order')
                ->get(),
            'teachers' => $teachers,
            'testimonials' => Testimonial::query()
                ->where('is_published', true)
                ->orderBy('sort_order')
                ->limit(12)
                ->get(['id', 'parent_name', 'relation_label', 'quote', 'rating']),
            'slotsMeta' => SessionSchedulingService::SLOTS,
        ]);
    }

    public function programs(): Response
    {
        return Inertia::render('Public/Programs', [
            'programs' => Program::query()
                ->where('is_active', true)
                ->orderBy('sort_order')
                ->get(),
        ]);
    }

    public function teachers(): Response
    {
        $teachers = Teacher::query()
            ->where('is_active', true)
            ->with('availabilities')
            ->orderBy('sort_order')
            ->get(['id', 'full_name', 'slug', 'photo', 'gender', 'role_title', 'specialization', 'bio', 'experience', 'accent_color'])
            ->map(fn ($t) => $this->formatTeacherForPublic($t));

        return Inertia::render('Public/Teachers', [
            'teachers' => $teachers,
            'slotsMeta' => SessionSchedulingService::SLOTS,
            'operationalDays' => $this->scheduling->getOperationalDays(),
            'maxCapacity' => SessionSchedulingService::MAX_CAPACITY,
        ]);
    }

    public function about(): Response
    {
        return Inertia::render('Public/About', [
            'teachersCount' => Teacher::query()->where('is_active', true)->count(),
            'programsCount' => Program::query()->where('is_active', true)->count(),
        ]);
    }

    public function contact(): Response
    {
        return Inertia::render('Public/Contact');
    }

    public function enroll(Request $request): Response
    {
        $defaultDate = $this->scheduling->nextOperationalDate();
        $matrix = $this->scheduling->getDailyMatrix($defaultDate);
        $matrix = $this->stripPrivateStudentData($matrix);

        return Inertia::render('Public/Enroll', [
            'programs' => Program::query()
                ->where('is_active', true)
                ->orderBy('sort_order')
                ->get(['id', 'name', 'level', 'target_age', 'fee_label']),
            'selectedProgramId' => $request->integer('program') ?: null,
            'operationalDays' => $this->scheduling->getOperationalDays(),
            'defaultDate' => $defaultDate,
            'initialMatrix' => $matrix,
        ]);
    }

    public function availableSessions(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'date' => ['required', 'date'],
            'teacher_id' => ['nullable', 'exists:teachers,id'],
        ]);

        $matrix = $this->scheduling->getDailyMatrix(
            $validated['date'],
            isset($validated['teacher_id']) ? (int) $validated['teacher_id'] : null
        );

        return response()->json($this->stripPrivateStudentData($matrix));
    }

    public function storeEnrollment(Request $request): RedirectResponse
    {
        $validated = $request->validate([
            'student_name' => ['required', 'string', 'max:120'],
            'birth_date' => ['required', 'date', 'before:today'],
            'gender' => ['required', 'in:male,female'],
            'level' => ['required', 'in:PAUD,TK,SD'],
            'school_name' => ['nullable', 'string', 'max:150'],
            'parent_name' => ['required', 'string', 'max:120'],
            'whatsapp' => ['required', 'string', 'max:30', 'regex:/^[0-9+\-\s()]{8,25}$/'],
            'email' => ['nullable', 'email', 'max:150'],
            'address' => ['required', 'string', 'max:500'],
            'program_id' => ['required', 'exists:programs,id'],
            'preferred_date' => ['required', 'date', 'after_or_equal:today'],
            'preferred_start_time' => ['required', 'string'],
            'preferred_teacher_id' => ['required', 'exists:teachers,id'],
            'notes' => ['nullable', 'string', 'max:1000'],
        ], [
            'whatsapp.regex' => 'Nomor WhatsApp hanya boleh berisi angka dan simbol +, -, spasi.',
            'birth_date.before' => 'Tanggal lahir harus sebelum hari ini.',
            'preferred_date.required' => 'Silakan pilih tanggal belajar.',
            'preferred_start_time.required' => 'Silakan pilih jam sesi belajar.',
            'preferred_teacher_id.required' => 'Silakan pilih pengajar yang tersedia.',
        ]);

        $teacher = Teacher::findOrFail($validated['preferred_teacher_id']);
        $startTime = $this->scheduling->normalizeTime($validated['preferred_start_time']);

        if (! $this->scheduling->isValidSlot($startTime)) {
            return back()->withErrors(['preferred_start_time' => 'Slot waktu tidak valid.'])->withInput();
        }

        [$available, $reason] = $this->scheduling->checkTeacherAvailability(
            $teacher,
            $validated['preferred_date'],
            $startTime
        );

        if (! $available) {
            return back()->withErrors(['preferred_teacher_id' => $reason])->withInput();
        }

        $existingSession = LearningSession::query()
            ->where('teacher_id', $teacher->id)
            ->whereDate('session_date', $validated['preferred_date'])
            ->where('start_time', $startTime.':00')
            ->first();

        if ($existingSession) {
            $activeCount = $existingSession->activeSessionStudents()->count();
            if ($existingSession->status === 'cancelled' || $existingSession->status === 'completed') {
                return back()->withErrors(['preferred_start_time' => 'Sesi yang dipilih sedang tidak aktif.'])->withInput();
            }
            if ($activeCount >= min($existingSession->capacity, SessionSchedulingService::MAX_CAPACITY) || $existingSession->status === 'full') {
                return back()->withErrors(['preferred_start_time' => 'Maaf, sesi ini sudah PENUH (5/5 siswa). Silakan pilih jam atau pengajar lain.'])->withInput();
            }
        }

        $validated['preferred_start_time'] = $startTime.':00';
        $validated['learning_session_id'] = $existingSession?->id;
        $validated['reservation_expires_at'] = now()->addHours(24);
        $validated['status'] = 'pending';

        Enrollment::create($validated);

        return redirect()->route('enroll')
            ->with('success', 'Terima kasih! Pendaftaran ananda berhasil dikirim dengan status PENDING untuk slot '.$teacher->full_name.' pukul '.str_replace(':', '.', $startTime).' WIB. Admin Smart Child akan segera menghubungi Anda.');
    }

    private function formatTeacherForPublic(Teacher $teacher): array
    {
        $activeAvail = $teacher->availabilities->firstWhere('is_active', true);
        $isSilfi = str_contains(strtolower($teacher->full_name), 'silfi');
        $startTime = $activeAvail ? substr($activeAvail->start_time, 0, 5) : ($isSilfi ? '18:00' : '16:00');
        $endTime = $activeAvail ? substr($activeAvail->end_time, 0, 5) : '20:00';

        // Defensive rule: Bu Silfi never shown before 18:00
        if ($isSilfi && $startTime < '18:00') {
            $startTime = '18:00';
        }

        $slots = collect(SessionSchedulingService::SLOTS)->map(function ($slot) use ($startTime, $endTime, $isSilfi) {
            $available = $slot['start'] >= $startTime && $slot['end'] <= $endTime;
            if ($isSilfi && $slot['start'] < '18:00') {
                $available = false;
            }

            return [
                ...$slot,
                'available' => $available,
            ];
        })->values()->all();

        return [
            'id' => $teacher->id,
            'full_name' => $teacher->full_name,
            'slug' => $teacher->slug,
            'photo' => $teacher->photo,
            'gender' => $teacher->gender,
            'role_title' => $teacher->role_title,
            'specialization' => $teacher->specialization,
            'bio' => $teacher->bio,
            'experience' => $teacher->experience,
            'accent_color' => $teacher->accent_color,
            'teaching_hours' => str_replace(':', '.', $startTime).'–'.str_replace(':', '.', $endTime).' WIB',
            'start_time' => $startTime,
            'end_time' => $endTime,
            'slots' => $slots,
        ];
    }

    private function stripPrivateStudentData(array $matrix): array
    {
        $matrix['rows'] = collect($matrix['rows'])->map(function ($row) {
            $row['slots'] = collect($row['slots'])->map(function ($slot) {
                unset($slot['students']);

                return $slot;
            })->values()->all();

            return $row;
        })->values()->all();

        return $matrix;
    }
}
