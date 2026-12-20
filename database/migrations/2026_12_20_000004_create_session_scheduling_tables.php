<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('teacher_availabilities', function (Blueprint $table) {
            $table->id();
            $table->foreignId('teacher_id')->constrained('teachers')->cascadeOnDelete();
            $table->unsignedTinyInteger('day_of_week')->comment('1=Senin ... 7=Minggu')->index();
            $table->time('start_time');
            $table->time('end_time');
            $table->boolean('is_active')->default(true)->index();
            $table->timestamps();
            $table->unique(['teacher_id', 'day_of_week'], 'teacher_availability_unique_day');
        });

        Schema::create('learning_sessions', function (Blueprint $table) {
            $table->id();
            $table->foreignId('teacher_id')->constrained('teachers')->cascadeOnDelete();
            $table->foreignId('program_id')->nullable()->constrained('programs')->nullOnDelete();
            $table->date('session_date')->index();
            $table->time('start_time');
            $table->time('end_time');
            $table->unsignedSmallInteger('capacity')->default(5);
            $table->enum('status', ['open', 'full', 'cancelled', 'completed'])->default('open')->index();
            $table->text('notes')->nullable();
            $table->timestamps();
            $table->unique(['teacher_id', 'session_date', 'start_time'], 'learning_session_unique_slot');
        });

        Schema::create('session_students', function (Blueprint $table) {
            $table->id();
            $table->foreignId('learning_session_id')->constrained('learning_sessions')->cascadeOnDelete();
            $table->foreignId('student_id')->constrained('students')->cascadeOnDelete();
            $table->enum('enrollment_status', ['active', 'cancelled', 'completed'])->default('active')->index();
            $table->enum('attendance_status', ['present', 'late', 'excused', 'sick', 'absent'])->nullable();
            $table->text('attendance_notes')->nullable();
            $table->foreignId('attended_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('attended_at')->nullable();
            $table->timestamps();
            $table->unique(['learning_session_id', 'student_id'], 'session_student_unique');
        });

        Schema::table('enrollments', function (Blueprint $table) {
            $table->date('preferred_date')->nullable()->after('program_id')->index();
            $table->time('preferred_start_time')->nullable()->after('preferred_date');
            $table->foreignId('preferred_teacher_id')->nullable()->after('preferred_start_time')->constrained('teachers')->nullOnDelete();
            $table->foreignId('learning_session_id')->nullable()->after('preferred_teacher_id')->constrained('learning_sessions')->nullOnDelete();
            $table->timestamp('reservation_expires_at')->nullable()->after('learning_session_id');
        });

        Schema::table('attendances', function (Blueprint $table) {
            $table->foreignId('class_id')->nullable()->change();
            $table->foreignId('learning_session_id')->nullable()->after('schedule_id')->constrained('learning_sessions')->nullOnDelete();
        });
    }

    public function down(): void
    {
        Schema::table('attendances', function (Blueprint $table) {
            $table->dropConstrainedForeignId('learning_session_id');
        });

        Schema::table('enrollments', function (Blueprint $table) {
            $table->dropConstrainedForeignId('learning_session_id');
            $table->dropConstrainedForeignId('preferred_teacher_id');
            $table->dropColumn(['preferred_date', 'preferred_start_time', 'reservation_expires_at']);
        });

        Schema::dropIfExists('session_students');
        Schema::dropIfExists('learning_sessions');
        Schema::dropIfExists('teacher_availabilities');
    }
};
