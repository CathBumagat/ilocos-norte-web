<?php

use Inertia\Inertia;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\BacController;
use App\Http\Controllers\Admin\BidAndAwardController;
use Laravel\WorkOS\Http\Middleware\ValidateSessionWithWorkOS;

Route::get('/', function () {
    return Inertia::render('landing/index');
})->name('home');

Route::get('/bac', function () {
    return Inertia::render('landing/bac');
})->name('landing.bac');

Route::middleware([
    'auth',
    ValidateSessionWithWorkOS::class,
])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');


    Route::resource('admin/bid-and-award', BidAndAwardController::class)->only([
        'index',
        'show',
        'create',
        'store',
        'edit',
        'update'
    ])->names([
        'index' => 'bid-and-award.index',
        'show' => 'bid-and-award.show',
        'create' => 'bid-and-award.create',
        'store' => 'bid-and-award.store',
        'edit' => 'bid-and-award.edit',
        'update' => 'bid-and-award.update',
    ]);
});

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
