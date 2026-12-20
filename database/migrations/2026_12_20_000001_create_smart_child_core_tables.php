<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('parents', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('full_name');
            $table->string('whatsapp', 30);
            $table->string('email')->nullable();
            $table->text('address')->nullable();
            $table->string('occupation')->nullable();
            $table->string('emergency_contact', 50)->nullable();
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('teachers', function (Blueprint $table) {
            $table->id();
            $table->foreignId('user_id')->nullable()->constrained('users')->nullOnDelete();
            $table->string('full_name');
            $table->string('slug')->unique();
            $table->string('photo')->nullable();
            $table->enum('gender', ['male', 'female'])->nullable();
            $table->string('role_title')->nullable();
            $table->string('specialization');
            $table->text('bio')->nullable();
            $table->string('experience')->nullable();
            $table->string('accent_color', 20)->default('#00A8A2');
            $table->boolean('is_active')->default(true)->index();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('programs', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->enum('level', ['PAUD', 'TK', 'SD'])->index();
            $table->text('description');
            $table->string('target_age');
            $table->string('schedule_info')->nullable();
            $table->string('duration_info')->nullable();
            $table->unsignedSmallInteger('capacity')->default(8);
            $table->decimal('fee', 12, 2)->nullable();
            $table->string('fee_label')->nullable();
            $table->json('highlights')->nullable();
            $table->string('accent_color', 20)->default('#00A8A2');
            $table->boolean('is_active')->default(true)->index();
            $table->unsignedInteger('sort_order')->default(0);
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('classes', function (Blueprint $table) {
            $table->id();
            $table->foreignId('program_id')->constrained('programs')->cascadeOnDelete();
            $table->foreignId('teacher_id')->nullable()->constrained('teachers')->nullOnDelete();
            $table->string('name');
            $table->string('code', 40)->unique();
            $table->string('academic_year', 20)->default('2026/2027');
            $table->unsignedSmallInteger('max_students')->default(8);
            $table->string('room', 80)->nullable();
            $table->enum('status', ['active', 'inactive', 'completed'])->default('active')->index();
            $table->text('notes')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('students', function (Blueprint $table) {
            $table->id();
            $table->foreignId('parent_id')->nullable()->constrained('parents')->nullOnDelete();
            $table->string('student_code', 40)->unique();
            $table->string('full_name');
            $table->date('birth_date');
            $table->enum('gender', ['male', 'female']);
            $table->enum('level', ['PAUD', 'TK', 'SD'])->index();
            $table->string('school_name')->nullable();
            $table->string('grade', 40)->nullable();
            $table->string('photo')->nullable();
            $table->text('notes')->nullable();
            $table->boolean('photo_consent')->default(false);
            $table->enum('status', ['active', 'inactive', 'graduated'])->default('active')->index();
            $table->timestamps();
            $table->softDeletes();
        });

        Schema::create('class_students', function (Blueprint $table) {
            $table->id();
            $table->foreignId('class_id')->constrained('classes')->cascadeOnDelete();
            $table->foreignId('student_id')->constrained('students')->cascadeOnDelete();
            $table->date('joined_at')->nullable();
            $table->enum('status', ['active', 'withdrawn', 'graduated'])->default('active');
            $table->timestamps();
            $table->unique(['class_id', 'student_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('class_students');
        Schema::dropIfExists('students');
        Schema::dropIfExists('classes');
        Schema::dropIfExists('programs');
        Schema::dropIfExists('teachers');
        Schema::dropIfExists('parents');
    }
};
