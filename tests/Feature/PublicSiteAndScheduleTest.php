<?php

namespace Tests\Feature;

use App\Models\Program;
use App\Models\Student;
use App\Models\Teacher;
use App\Services\SessionSchedulingService;
use Carbon\Carbon;
use Illuminate\Foundation\Testing\DatabaseTransactions;
use Illuminate\Validation\ValidationException;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PublicSiteAndScheduleTest extends TestCase
{
    use DatabaseTransactions;

    private function testDate(): string
    {
        return Carbon::today()->addWeeks(3)->next(Carbon::MONDAY)->toDateString();
    }

    public function test_all_public_pages_render_ok(): void
    {
        $publicUrls = ['/', '/program-belajar', '/pengajar', '/tentang-kami', '/kontak', '/pendaftaran'];
        foreach ($publicUrls as $url) {
            $this->get($url)->assertOk();
        }
    }

    public function test_removed_dashboard_auth_and_gallery_routes_return_404(): void
    {
        $removedUrls = [
            '/admin',
            '/admin/siswa',
            '/admin/manajemen-jadwal',
            '/pengajar-portal',
            '/orang-tua-portal',
            '/login',
            '/galeri',
        ];

        foreach ($removedUrls as $url) {
            $this->get($url)->assertNotFound();
        }
    }

    public function test_public_teachers_page_displays_all_five_teachers_and_hours(): void
    {
        $res = $this->get('/pengajar');
        $res->assertOk();
        $res->assertSee('Bu Deasy');
        $res->assertSee('Bu Ika');
        $res->assertSee('Bu Sindy');
        $res->assertSee('Bu Nisa');
        $res->assertSee('Bu Silfi');
        $res->assertSee('16.00');
        $res->assertSee('18.00');
    }

    public function test_enrollment_page_passes_active_teachers_for_selection(): void
    {
        $this->get('/pendaftaran')
            ->assertInertia(fn (Assert $page) => $page
                ->component('Public/Enroll')
                ->has('teachers', 5)
                ->where('teachers.0.full_name', 'Bu Deasy')
            );
    }

    public function test_bu_silfi_cannot_be_scheduled_before_18_00(): void
    {
        $service = app(SessionSchedulingService::class);
        $silfi = Teacher::where('full_name', 'like', '%Silfi%')->firstOrFail();

        $this->expectException(ValidationException::class);
        $service->findOrCreateSession($silfi->id, $this->testDate(), '16:00');
    }

    public function test_session_capacity_max_5_and_auto_full(): void
    {
        $service = app(SessionSchedulingService::class);
        $nisa = Teacher::where('full_name', 'like', '%Nisa%')->firstOrFail();
        $students = Student::orderBy('id')->take(6)->get();
        $session = $service->findOrCreateSession($nisa->id, $this->testDate(), '19:00');

        for ($i = 0; $i < 5; $i++) {
            $service->addStudentToSession($session->id, $students[$i]->id);
        }

        $this->assertEquals('full', $session->fresh()->status);

        $this->expectException(ValidationException::class);
        $service->addStudentToSession($session->id, $students[5]->id);
    }

    public function test_public_enrollment_saves_pending_and_rejects_silfi_before_18(): void
    {
        $program = Program::firstOrFail();
        $silfi = Teacher::where('full_name', 'like', '%Silfi%')->firstOrFail();
        $deasy = Teacher::where('full_name', 'like', '%Deasy%')->firstOrFail();
        $date = $this->testDate();

        $this->post(route('enroll.store'), [
            'student_name' => 'Reject Silfi',
            'birth_date' => '2020-05-01',
            'gender' => 'female',
            'level' => $program->level,
            'parent_name' => 'Wali Uji',
            'whatsapp' => '081234567891',
            'address' => 'Jl. Test',
            'program_id' => $program->id,
            'preferred_date' => $date,
            'preferred_start_time' => '17:00',
            'preferred_teacher_id' => $silfi->id,
        ])->assertSessionHasErrors('preferred_teacher_id');

        $this->post(route('enroll.store'), [
            'student_name' => 'Valid Pending',
            'birth_date' => '2020-05-01',
            'gender' => 'male',
            'level' => $program->level,
            'parent_name' => 'Wali Uji 2',
            'whatsapp' => '081234567892',
            'address' => 'Jl. Test 2',
            'program_id' => $program->id,
            'preferred_date' => $date,
            'preferred_start_time' => '16:00',
            'preferred_teacher_id' => $deasy->id,
            'status' => 'approved',
        ])->assertRedirect(route('enroll'));

        $this->assertDatabaseHas('enrollments', [
            'student_name' => 'Valid Pending',
            'status' => 'pending',
        ]);
    }
}
