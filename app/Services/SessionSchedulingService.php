<?php

namespace App\Services;

use App\Models\Attendance;
use App\Models\Enrollment;
use App\Models\LearningSession;
use App\Models\SessionStudent;
use App\Models\SiteSetting;
use App\Models\Teacher;
use App\Models\TeacherAvailability;
use Carbon\Carbon;
use Illuminate\Support\Facades\DB;
use Illuminate\Validation\ValidationException;

class SessionSchedulingService
{
    public const MAX_CAPACITY = 5;

    public const SLOTS = [
        ['start' => '16:00', 'end' => '17:00', 'label' => '16.00–17.00'],
        ['start' => '17:00', 'end' => '18:00', 'label' => '17.00–18.00'],
        ['start' => '18:00', 'end' => '19:00', 'label' => '18.00–19.00'],
        ['start' => '19:00', 'end' => '20:00', 'label' => '19.00–20.00'],
    ];

    public function getOperationalDays(): array
    {
        $raw = SiteSetting::getValue('operational_days', '[1,2,3,4,5,6]');
        $decoded = json_decode((string) $raw, true);

        if (! is_array($decoded)) {
            return [1, 2, 3, 4, 5, 6];
        }

        return array_values(array_unique(array_filter(array_map('intval', $decoded), fn ($d) => $d >= 1 && $d <= 7)));
    }

    public function isOperationalDate(string $date): bool
    {
        $isoDay = Carbon::parse($date)->dayOfWeekIso;

        return in_array($isoDay, $this->getOperationalDays(), true);
    }

    public function nextOperationalDate(?Carbon $from = null): string
    {
        $days = $this->getOperationalDays();
        $cursor = ($from ?? Carbon::today())->copy();

        if (empty($days)) {
            return $cursor->toDateString();
        }

        for ($i = 0; $i < 14; $i++) {
            if (in_array($cursor->dayOfWeekIso, $days, true)) {
                return $cursor->toDateString();
            }
            $cursor->addDay();
        }

        return $cursor->toDateString();
    }

    public function normalizeTime(string $time): string
    {
        return substr(trim($time), 0, 5);
    }

    public function computeEndTime(string $startTime): string
    {
        $start = Carbon::createFromFormat('H:i', $this->normalizeTime($startTime));

        return $start->addMinutes(60)->format('H:i');
    }

    public function isValidSlot(string $startTime): bool
    {
        $norm = $this->normalizeTime($startTime);

        return collect(self::SLOTS)->contains(fn ($s) => $s['start'] === $norm);
    }

    /**
     * Explicit business rule: Bu Silfi cannot be scheduled before 18:00.
     */
    public function isSilfiBefore18(Teacher $teacher, string $startTime): bool
    {
        return str_contains(strtolower($teacher->full_name), 'silfi')
            && $this->normalizeTime($startTime) < '18:00';
    }

    public function checkTeacherAvailability(Teacher $teacher, string $date, string $startTime, ?string $endTime = null): array
    {
        $start = $this->normalizeTime($startTime);
        $end = $endTime ? $this->normalizeTime($endTime) : $this->computeEndTime($start);

        if (! $teacher->is_active) {
            return [false, "{$teacher->full_name} sedang tidak aktif."];
        }

        if (! $this->isOperationalDate($date)) {
            return [false, 'Tanggal yang dipilih bukan hari operasional Smart Child.'];
        }

        if ($this->isSilfiBefore18($teacher, $start)) {
            return [false, 'Bu Silfi hanya tersedia mulai pukul 18.00 hingga 20.00 WIB.'];
        }

        $dayOfWeek = Carbon::parse($date)->dayOfWeekIso;
        $availability = TeacherAvailability::query()
            ->where('teacher_id', $teacher->id)
            ->where('day_of_week', $dayOfWeek)
            ->where('is_active', true)
            ->first();

        if (! $availability) {
            return [false, "{$teacher->full_name} tidak tersedia pada hari tersebut."];
        }

        $availStart = $this->normalizeTime($availability->start_time);
        $availEnd = $this->normalizeTime($availability->end_time);

        if ($start < $availStart || $end > $availEnd) {
            return [false, "{$teacher->full_name} hanya tersedia pukul {$availStart}–{$availEnd} WIB."];
        }

        return [true, null];
    }

    /**
     * Build full teacher × slot matrix for a given date.
     */
    public function getDailyMatrix(string $date, ?int $filterTeacherId = null): array
    {
        $isOperational = $this->isOperationalDate($date);
        $dayOfWeek = Carbon::parse($date)->dayOfWeekIso;

        $teachersQuery = Teacher::query()
            ->where('is_active', true)
            ->orderBy('sort_order')
            ->with(['availabilities' => fn ($q) => $q->where('day_of_week', $dayOfWeek)]);

        if ($filterTeacherId) {
            $teachersQuery->where('id', $filterTeacherId);
        }

        $teachers = $teachersQuery->get();

        $sessions = LearningSession::query()
            ->whereDate('session_date', $date)
            ->with([
                'program:id,name,level',
                'activeSessionStudents.student:id,full_name,level,student_code',
            ])
            ->get()
            ->keyBy(fn ($s) => $s->teacher_id.'|'.$this->normalizeTime($s->start_time));

        // Count pending enrollment reservations per teacher+slot on that date (info only, not permanent lock)
        $pendingCounts = Enrollment::query()
            ->where('status', 'pending')
            ->whereDate('preferred_date', $date)
            ->select('preferred_teacher_id', 'preferred_start_time', DB::raw('COUNT(*) as total'))
            ->groupBy('preferred_teacher_id', 'preferred_start_time')
            ->get()
            ->mapWithKeys(fn ($row) => [
                $row->preferred_teacher_id.'|'.$this->normalizeTime((string) $row->preferred_start_time) => (int) $row->total,
            ]);

        $rows = [];
        foreach ($teachers as $teacher) {
            $slotsData = [];

            foreach (self::SLOTS as $slot) {
                $key = $teacher->id.'|'.$slot['start'];
                $session = $sessions->get($key);
                [$available, $reason] = $this->checkTeacherAvailability($teacher, $date, $slot['start'], $slot['end']);

                $students = $session
                    ? $session->activeSessionStudents->map(fn ($ss) => [
                        'id' => $ss->student?->id,
                        'full_name' => $ss->student?->full_name,
                        'level' => $ss->student?->level,
                        'student_code' => $ss->student?->student_code,
                        'attendance_status' => $ss->attendance_status,
                        'attendance_notes' => $ss->attendance_notes,
                    ])->values()->all()
                    : [];

                $capacity = $session ? $session->capacity : self::MAX_CAPACITY;
                $bookedCount = count($students);
                $pendingCount = (int) ($pendingCounts->get($key) ?? 0);
                $remaining = max(0, $capacity - $bookedCount);

                if (! $available) {
                    $status = 'unavailable';
                    $statusLabel = 'Tidak Tersedia';
                } elseif ($session && $session->status === 'cancelled') {
                    $status = 'unavailable';
                    $statusLabel = 'Dibatalkan';
                } elseif ($session && $session->status === 'completed') {
                    $status = 'completed';
                    $statusLabel = 'Selesai';
                } elseif ($bookedCount >= $capacity || ($session && $session->status === 'full')) {
                    $status = 'full';
                    $statusLabel = 'Penuh';
                } elseif ($bookedCount >= 3) {
                    $status = 'almost_full';
                    $statusLabel = 'Hampir Penuh';
                } else {
                    $status = 'available';
                    $statusLabel = 'Tersedia';
                }

                $slotsData[] = [
                    'start_time' => $slot['start'],
                    'end_time' => $slot['end'],
                    'label' => $slot['label'],
                    'teacher_id' => $teacher->id,
                    'teacher_name' => $teacher->full_name,
                    'session_id' => $session?->id,
                    'session_status' => $session?->status ?? ($available ? 'open' : 'unavailable'),
                    'program_id' => $session?->program_id,
                    'program_name' => $session?->program?->name,
                    'capacity' => $capacity,
                    'booked_count' => $bookedCount,
                    'pending_count' => $pendingCount,
                    'remaining' => $remaining,
                    'status' => $status,
                    'status_label' => $statusLabel,
                    'is_selectable' => $available && $status !== 'full' && $status !== 'completed' && ($session?->status !== 'cancelled'),
                    'unavailable_reason' => $reason,
                    'students' => $students,
                ];
            }

            $rows[] = [
                'teacher' => [
                    'id' => $teacher->id,
                    'full_name' => $teacher->full_name,
                    'role_title' => $teacher->role_title,
                    'accent_color' => $teacher->accent_color,
                    'photo' => $teacher->photo,
                    'availability' => $teacher->availabilities->first(),
                ],
                'slots' => $slotsData,
            ];
        }

        return [
            'date' => $date,
            'day_of_week' => $dayOfWeek,
            'is_operational' => $isOperational,
            'operational_days' => $this->getOperationalDays(),
            'slots_meta' => self::SLOTS,
            'rows' => $rows,
        ];
    }

    /**
     * Find or create a learning session inside a transaction with strict overlap & availability checks.
     */
    public function findOrCreateSession(
        int $teacherId,
        string $date,
        string $startTime,
        ?int $programId = null,
        int $capacity = self::MAX_CAPACITY
    ): LearningSession {
        $start = $this->normalizeTime($startTime);
        $end = $this->computeEndTime($start);

        if (! $this->isValidSlot($start)) {
            throw ValidationException::withMessages([
                'start_time' => 'Slot waktu tidak valid. Pilih slot 16.00, 17.00, 18.00, atau 19.00.',
            ]);
        }

        if ($capacity < 1 || $capacity > self::MAX_CAPACITY) {
            throw ValidationException::withMessages([
                'capacity' => 'Kapasitas sesi harus antara 1 sampai 5 siswa.',
            ]);
        }

        $teacher = Teacher::findOrFail($teacherId);
        [$available, $reason] = $this->checkTeacherAvailability($teacher, $date, $start, $end);
        if (! $available) {
            throw ValidationException::withMessages([
                'teacher_id' => $reason,
            ]);
        }

        return DB::transaction(function () use ($teacherId, $date, $start, $end, $programId, $capacity) {
            $existing = LearningSession::query()
                ->where('teacher_id', $teacherId)
                ->whereDate('session_date', $date)
                ->where('start_time', $start.':00')
                ->lockForUpdate()
                ->first();

            if ($existing) {
                return $existing;
            }

            // Rule 1: Teacher cannot teach overlapping sessions
            $overlap = LearningSession::query()
                ->where('teacher_id', $teacherId)
                ->whereDate('session_date', $date)
                ->where('status', '!=', 'cancelled')
                ->where('start_time', '<', $end.':00')
                ->where('end_time', '>', $start.':00')
                ->lockForUpdate()
                ->exists();

            if ($overlap) {
                throw ValidationException::withMessages([
                    'start_time' => 'Pengajar sudah memiliki sesi lain yang waktunya bertabrakan.',
                ]);
            }

            return LearningSession::create([
                'teacher_id' => $teacherId,
                'program_id' => $programId,
                'session_date' => $date,
                'start_time' => $start.':00',
                'end_time' => $end.':00',
                'capacity' => $capacity,
                'status' => 'open',
            ]);
        });
    }

    /**
     * Add a student to a session with row-level lock to prevent overbooking (race conditions).
     */
    public function addStudentToSession(int $sessionId, int $studentId): SessionStudent
    {
        return DB::transaction(function () use ($sessionId, $studentId) {
            $session = LearningSession::query()->lockForUpdate()->findOrFail($sessionId);
            $teacher = Teacher::findOrFail($session->teacher_id);

            $date = $session->session_date->toDateString();
            $start = $this->normalizeTime($session->start_time);
            $end = $this->normalizeTime($session->end_time);

            // Rule 4 & 5: Availability & Bu Silfi guard
            [$available, $reason] = $this->checkTeacherAvailability($teacher, $date, $start, $end);
            if (! $available) {
                throw ValidationException::withMessages(['teacher_id' => $reason]);
            }

            // Rule 6: Session must be active/open
            if ($session->status === 'cancelled' || $session->status === 'completed') {
                throw ValidationException::withMessages([
                    'session' => 'Siswa hanya dapat dimasukkan ke sesi yang masih aktif.',
                ]);
            }

            // Check if already in this exact session
            $existingPivot = SessionStudent::query()
                ->where('learning_session_id', $session->id)
                ->where('student_id', $studentId)
                ->first();

            if ($existingPivot && $existingPivot->enrollment_status === 'active') {
                return $existingPivot;
            }

            // Rule 2: Student cannot attend overlapping sessions at the same date/time
            $studentConflict = SessionStudent::query()
                ->where('student_id', $studentId)
                ->where('enrollment_status', 'active')
                ->where('learning_session_id', '!=', $session->id)
                ->whereHas('session', function ($q) use ($date, $start, $end) {
                    $q->whereDate('session_date', $date)
                        ->where('status', '!=', 'cancelled')
                        ->where('start_time', '<', $end.':00')
                        ->where('end_time', '>', $start.':00');
                })
                ->exists();

            if ($studentConflict) {
                throw ValidationException::withMessages([
                    'student_id' => 'Siswa sudah terdaftar di sesi lain pada tanggal dan waktu yang sama.',
                ]);
            }

            // Rule 3 & 7 & 9: Strict capacity check under lock
            $activeCount = SessionStudent::query()
                ->where('learning_session_id', $session->id)
                ->where('enrollment_status', 'active')
                ->lockForUpdate()
                ->count();

            $maxCap = min($session->capacity, self::MAX_CAPACITY);
            if ($activeCount >= $maxCap || $session->status === 'full') {
                $session->update(['status' => 'full']);
                throw ValidationException::withMessages([
                    'session' => 'Sesi ini sudah PENUH (maksimal '.$maxCap.' siswa). Pilih pengajar atau jam lain.',
                ]);
            }

            $pivot = SessionStudent::updateOrCreate(
                ['learning_session_id' => $session->id, 'student_id' => $studentId],
                ['enrollment_status' => 'active']
            );

            $this->refreshSessionStatus($session);

            return $pivot;
        });
    }

    /**
     * Move student from one session to another teacher/date/slot atomically (deadlock-safe locking).
     */
    public function moveStudentToSlot(
        int $fromSessionId,
        int $studentId,
        int $toTeacherId,
        string $toDate,
        string $toStartTime,
        ?int $programId = null
    ): SessionStudent {
        $targetSession = $this->findOrCreateSession($toTeacherId, $toDate, $toStartTime, $programId);

        if ($targetSession->id === $fromSessionId) {
            return SessionStudent::query()
                ->where('learning_session_id', $fromSessionId)
                ->where('student_id', $studentId)
                ->firstOrFail();
        }

        return DB::transaction(function () use ($fromSessionId, $targetSession, $studentId) {
            // Lock both sessions in ascending ID order to avoid deadlocks
            $ids = [$fromSessionId, $targetSession->id];
            sort($ids);
            $locked = LearningSession::query()
                ->whereIn('id', $ids)
                ->orderBy('id')
                ->lockForUpdate()
                ->get()
                ->keyBy('id');

            $from = $locked->get($fromSessionId);
            $to = $locked->get($targetSession->id);

            if (! $from || ! $to) {
                throw ValidationException::withMessages(['session' => 'Sesi asal atau tujuan tidak ditemukan.']);
            }

            if ($to->status === 'cancelled' || $to->status === 'completed') {
                throw ValidationException::withMessages(['session' => 'Sesi tujuan tidak aktif.']);
            }

            $date = $to->session_date->toDateString();
            $start = $this->normalizeTime($to->start_time);
            $end = $this->normalizeTime($to->end_time);

            // Check overlap excluding the source session we're leaving
            $conflict = SessionStudent::query()
                ->where('student_id', $studentId)
                ->where('enrollment_status', 'active')
                ->whereNotIn('learning_session_id', [$from->id, $to->id])
                ->whereHas('session', function ($q) use ($date, $start, $end) {
                    $q->whereDate('session_date', $date)
                        ->where('status', '!=', 'cancelled')
                        ->where('start_time', '<', $end.':00')
                        ->where('end_time', '>', $start.':00');
                })
                ->exists();

            if ($conflict) {
                throw ValidationException::withMessages([
                    'student_id' => 'Siswa sudah memiliki sesi lain yang bertabrakan pada waktu tujuan.',
                ]);
            }

            $destCount = SessionStudent::query()
                ->where('learning_session_id', $to->id)
                ->where('enrollment_status', 'active')
                ->lockForUpdate()
                ->count();

            $maxCap = min($to->capacity, self::MAX_CAPACITY);
            if ($destCount >= $maxCap) {
                throw ValidationException::withMessages([
                    'session' => 'Sesi tujuan sudah PENUH (maksimal '.$maxCap.' siswa).',
                ]);
            }

            SessionStudent::query()
                ->where('learning_session_id', $from->id)
                ->where('student_id', $studentId)
                ->delete();

            $newPivot = SessionStudent::updateOrCreate(
                ['learning_session_id' => $to->id, 'student_id' => $studentId],
                ['enrollment_status' => 'active']
            );

            $this->refreshSessionStatus($from);
            $this->refreshSessionStatus($to);

            return $newPivot;
        });
    }

    public function removeStudentFromSession(int $sessionId, int $studentId): void
    {
        DB::transaction(function () use ($sessionId, $studentId) {
            $session = LearningSession::query()->lockForUpdate()->findOrFail($sessionId);

            SessionStudent::query()
                ->where('learning_session_id', $session->id)
                ->where('student_id', $studentId)
                ->delete();

            $this->refreshSessionStatus($session);
        });
    }

    public function refreshSessionStatus(LearningSession $session): void
    {
        if (in_array($session->status, ['cancelled', 'completed'], true)) {
            return;
        }

        $count = SessionStudent::query()
            ->where('learning_session_id', $session->id)
            ->where('enrollment_status', 'active')
            ->count();

        $newStatus = $count >= min($session->capacity, self::MAX_CAPACITY) ? 'full' : 'open';

        if ($session->status !== $newStatus) {
            $session->update(['status' => $newStatus]);
        }
    }

    public function recordSessionAttendance(LearningSession $session, array $records, int $recordedBy): void
    {
        DB::transaction(function () use ($session, $records, $recordedBy) {
            $dateStr = $session->session_date->toDateString();

            foreach ($records as $record) {
                $studentId = (int) $record['student_id'];
                $pivot = SessionStudent::query()
                    ->where('learning_session_id', $session->id)
                    ->where('student_id', $studentId)
                    ->where('enrollment_status', 'active')
                    ->first();

                if (! $pivot) {
                    continue;
                }

                $pivot->update([
                    'attendance_status' => $record['status'],
                    'attendance_notes' => $record['notes'] ?? null,
                    'attended_by' => $recordedBy,
                    'attended_at' => now(),
                ]);

                // Sync to main attendances table so Admin reports & Parent portal stay unified
                $existingAttendance = Attendance::query()
                    ->where('learning_session_id', $session->id)
                    ->where('student_id', $studentId)
                    ->first();

                if ($existingAttendance) {
                    $existingAttendance->update([
                        'status' => $record['status'],
                        'notes' => $record['notes'] ?? null,
                        'recorded_by' => $recordedBy,
                    ]);
                } else {
                    Attendance::create([
                        'class_id' => null,
                        'schedule_id' => null,
                        'learning_session_id' => $session->id,
                        'student_id' => $studentId,
                        'recorded_by' => $recordedBy,
                        'attendance_date' => $dateStr,
                        'status' => $record['status'],
                        'notes' => $record['notes'] ?? null,
                    ]);
                }
            }
        });
    }
}
