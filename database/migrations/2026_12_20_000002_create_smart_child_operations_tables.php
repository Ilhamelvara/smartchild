<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('enrollments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('program_id')->constrained('programs')->restrictOnDelete();
            $table->foreignId('student_id')->nullable()->constrained('students')->nullOnDelete();
            $table->string('student_name');
            $table->date('birth_date');
            $table->enum('gender', ['male', 'female']);
            $table->enum('level', ['PAUD', 'TK', 'SD'])->index();
            $table->string('school_name')->nullable();
            $table->string('parent_name');
            $table->string('whatsapp', 30);
            $table->string('email')->nullable();
            $table->text('address');
            $table->text('notes')->nullable();
            $table->enum('status', ['pending', 'approved', 'rejected'])->default('pending')->index();
            $table->foreignId('reviewed_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamp('reviewed_at')->nullable();
            $table->text('review_notes')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('schedules', function (Blueprint $table) {
            $table->id();
            $table->foreignId('class_id')->constrained('classes')->cascadeOnDelete();
            $table->foreignId('teacher_id')->nullable()->constrained('teachers')->nullOnDelete();
            $table->unsignedTinyInteger('day_of_week')->comment('1=Senin ... 7=Minggu')->index();
            $table->date('specific_date')->nullable()->index();
            $table->time('start_time');
            $table->time('end_time');
            $table->string('topic')->nullable();
            $table->string('room', 80)->nullable();
            $table->boolean('is_recurring')->default(true);
            $table->enum('status', ['scheduled', 'completed', 'cancelled'])->default('scheduled')->index();
            $table->timestamps();
        });

        Schema::create('attendances', function (Blueprint $table) {
            $table->id();
            $table->foreignId('class_id')->constrained('classes')->cascadeOnDelete();
            $table->foreignId('schedule_id')->nullable()->constrained('schedules')->nullOnDelete();
            $table->foreignId('student_id')->constrained('students')->cascadeOnDelete();
            $table->foreignId('recorded_by')->nullable()->constrained('users')->nullOnDelete();
            $table->date('attendance_date')->index();
            $table->enum('status', ['present', 'late', 'excused', 'sick', 'absent'])->default('present')->index();
            $table->text('notes')->nullable();
            $table->timestamps();
            $table->unique(['class_id', 'student_id', 'attendance_date'], 'attendances_unique_session');
        });

        Schema::create('progress_reports', function (Blueprint $table) {
            $table->id();
            $table->foreignId('student_id')->constrained('students')->cascadeOnDelete();
            $table->foreignId('class_id')->nullable()->constrained('classes')->nullOnDelete();
            $table->foreignId('teacher_id')->nullable()->constrained('teachers')->nullOnDelete();
            $table->date('report_date')->index();
            $table->string('period_label', 60);
            $table->string('aspect_title', 120);
            $table->unsignedTinyInteger('score')->nullable();
            $table->string('grade_label', 40)->nullable();
            $table->text('summary');
            $table->text('teacher_notes')->nullable();
            $table->text('recommendations')->nullable();
            $table->boolean('shared_with_parent')->default(true)->index();
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('payments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('student_id')->constrained('students')->cascadeOnDelete();
            $table->foreignId('program_id')->nullable()->constrained('programs')->nullOnDelete();
            $table->string('invoice_number', 50)->unique();
            $table->string('period_label', 60);
            $table->decimal('amount', 12, 2);
            $table->date('due_date')->index();
            $table->date('paid_at')->nullable();
            $table->enum('status', ['unpaid', 'partial', 'paid', 'overdue'])->default('unpaid')->index();
            $table->string('payment_method', 60)->nullable();
            $table->string('proof_path')->nullable();
            $table->text('notes')->nullable();
            $table->foreignId('recorded_by')->nullable()->constrained('users')->nullOnDelete();
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('payments');
        Schema::dropIfExists('progress_reports');
        Schema::dropIfExists('attendances');
        Schema::dropIfExists('schedules');
        Schema::dropIfExists('enrollments');
    }
};
