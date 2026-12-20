<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;

class Student extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'parent_id',
        'student_code',
        'full_name',
        'birth_date',
        'gender',
        'level',
        'school_name',
        'grade',
        'photo',
        'notes',
        'photo_consent',
        'status',
    ];

    protected function casts(): array
    {
        return [
            'birth_date' => 'date',
            'photo_consent' => 'boolean',
        ];
    }

    public function parent(): BelongsTo
    {
        return $this->belongsTo(ParentProfile::class, 'parent_id');
    }

    public function classes(): BelongsToMany
    {
        return $this->belongsToMany(Classroom::class, 'class_students', 'student_id', 'class_id')
            ->withPivot(['joined_at', 'status'])
            ->withTimestamps();
    }

    public function attendances(): HasMany
    {
        return $this->hasMany(Attendance::class);
    }

    public function progressReports(): HasMany
    {
        return $this->hasMany(ProgressReport::class);
    }

    public function payments(): HasMany
    {
        return $this->hasMany(Payment::class);
    }

    public function enrollments(): HasMany
    {
        return $this->hasMany(Enrollment::class);
    }

    public function learningSessions(): BelongsToMany
    {
        return $this->belongsToMany(LearningSession::class, 'session_students', 'student_id', 'learning_session_id')
            ->withPivot(['enrollment_status', 'attendance_status', 'attendance_notes', 'attended_by', 'attended_at'])
            ->withTimestamps();
    }

    public function sessionStudents(): HasMany
    {
        return $this->hasMany(SessionStudent::class);
    }
}
