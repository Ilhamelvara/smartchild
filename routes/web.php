<?php

use App\Http\Controllers\PublicController;
use Illuminate\Support\Facades\Route;

// Public Website Routes — Smart Child
Route::get('/', [PublicController::class, 'home'])->name('home');
Route::get('/program-belajar', [PublicController::class, 'programs'])->name('programs');
Route::get('/pengajar', [PublicController::class, 'teachers'])->name('teachers');
Route::get('/tentang-kami', [PublicController::class, 'about'])->name('about');
Route::get('/kontak', [PublicController::class, 'contact'])->name('contact');

// Public Registration & Live Available Session Slots
Route::get('/pendaftaran', [PublicController::class, 'enroll'])->name('enroll');
Route::get('/jadwal-tersedia', [PublicController::class, 'availableSessions'])->name('public.available-sessions');
Route::post('/pendaftaran', [PublicController::class, 'storeEnrollment'])
    ->middleware('throttle:10,1')
    ->name('enroll.store');
