<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;

class Enrollment extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'program_id',
        'preferred_date',
        'preferred_start_time',
        'preferred_teacher_id',
        'learning_session_id',
        'reservation_expires_at',
        'student_id',
        'student_name',
        'birth_date',
        'gender',
        'level',
        'school_name',
        'parent_name',
        'whatsapp',
        'email',
        'address',
        'notes',
        'status',
        'reviewed_by',
        'reviewed_at',
        'review_notes',
    ];

    protected function casts(): array
    {
        return [
            'birth_date' => 'date',
            'preferred_date' => 'date',
            'reservation_expires_at' => 'datetime',
            'reviewed_at' => 'datetime',
        ];
    }

    public function program(): BelongsTo
    {
        return $this->belongsTo(Program::class);
    }

    public function student(): BelongsTo
    {
        return $this->belongsTo(Student::class);
    }

    public function reviewer(): BelongsTo
    {
        return $this->belongsTo(User::class, 'reviewed_by');
    }

    public function preferredTeacher(): BelongsTo
    {
        return $this->belongsTo(Teacher::class, 'preferred_teacher_id');
    }

    public function learningSession(): BelongsTo
    {
        return $this->belongsTo(LearningSession::class);
    }
}
