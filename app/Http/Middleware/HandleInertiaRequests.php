<?php

namespace App\Http\Middleware;

use App\Models\SiteSetting;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Schema;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    public function share(Request $request): array
    {
        $siteSettings = [];

        if (Schema::hasTable('site_settings')) {
            $siteSettings = SiteSetting::publicMap();
        }

        return [
            ...parent::share($request),
            'flash' => [
                'success' => fn () => $request->session()->get('success'),
                'error' => fn () => $request->session()->get('error'),
                'info' => fn () => $request->session()->get('info'),
            ],
            'site' => [
                'name' => $siteSettings['brand_name'] ?? 'Smart Child',
                'tagline' => $siteSettings['brand_tagline'] ?? 'Bimbingan Belajar PAUD, TK & SD',
                'stat_levels' => $siteSettings['stat_levels'] ?? '3',
                'stat_teachers' => $siteSettings['stat_teachers'] ?? '5',
                'stat_max_students' => $siteSettings['stat_max_students'] ?? '5',
                'address' => $siteSettings['contact_address'] ?? 'Jl. Mindugading No.38, RT.3/RW.1, Mindu, Mindugading, Kec. Tarik, Kabupaten Sidoarjo, Jawa Timur 61265',
                'hours' => $siteSettings['contact_hours'] ?? 'Senin - Jumat, 16.00 – 20.00 WIB',
                'whatsapp' => $siteSettings['contact_whatsapp'] ?? '6285645336851',
                'whatsapp_display' => $siteSettings['contact_whatsapp_display'] ?? '(+62) 856-4533-6851',
                'email' => $siteSettings['contact_email'] ?? 'admin@smartchild.local',
                'academic_year' => $siteSettings['academic_year'] ?? '2026/2027',
            ],
        ];
    }
}
