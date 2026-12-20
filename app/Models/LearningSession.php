<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;

class LearningSession extends Model
{
    use HasFactory;

    protected $fillable = [
        'teacher_id',
        'program_id',
        'session_date',
        'start_time',
        'end_time',
        'capacity',
        'status',
        'notes',
    ];

    protected function casts(): array
    {
        return [
            'session_date' => 'date',
            'capacity' => 'integer',
        ];
    }

    public function teacher(): BelongsTo
    {
        return $this->belongsTo(Teacher::class);
    }

    public function program(): BelongsTo
    {
        return $this->belongsTo(Program::class);
    }

    public function sessionStudents(): HasMany
    {
        return $this->hasMany(SessionStudent::class);
    }

    public function activeSessionStudents(): HasMany
    {
        return $this->hasMany(SessionStudent::class)->where('enrollment_status', 'active');
    }

    public function students(): BelongsToMany
    {
        return $this->belongsToMany(Student::class, 'session_students', 'learning_session_id', 'student_id')
            ->withPivot(['enrollment_status', 'attendance_status', 'attendance_notes', 'attended_by', 'attended_at'])
            ->withTimestamps();
    }

    public function enrollments(): HasMany
    {
        return $this->hasMany(Enrollment::class);
    }

    public function attendances(): HasMany
    {
        return $this->hasMany(Attendance::class);
    }
}
