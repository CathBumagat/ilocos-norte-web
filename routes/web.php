<?php

use Inertia\Inertia;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\BacController;
use App\Http\Controllers\Admin\BidAndAwardController;
use Laravel\WorkOS\Http\Middleware\ValidateSessionWithWorkOS;

Route::get('/', function () {
    return Inertia::render('index');
})->name('home');





// Service Links
Route::get('/job-opportunities', function () {
    return Inertia::render('landing/services/job-opportunities');
})->name('landing.job-opportunities');

Route::get('/scholarship', function () {
    return Inertia::render('landing/services/scholarship');
})->name('landing.scholarship');

Route::get('/agri-ka-dito', function () {
    return Inertia::render('landing/services/agri-ka-dito');
})->name('landing.agri-ka-dito');




// Transparency Links
Route::get('/bac', function () {
    return Inertia::render('landing/transparency/bac');
})->name('landing.bac');
Route::get('/financial-report', function () {
    return Inertia::render('landing/transparency/financial-report');
})->name('landing.financial-report');
Route::get('/downloadable-forms', function () {
    return Inertia::render('landing/transparency/downloadable-forms');
})->name('landing.downloadable-forms');
Route::get('/citizen-charter', function () {
    return Inertia::render('landing/transparency/citizen-charter');
})->name('landing.citizen-charter');
Route::get('/ecological-profile', function () {
    return Inertia::render('landing/transparency/ecological-profile');
})->name('landing.ecological-profile');
Route::get('/aslg-report', function () {
    return Inertia::render('landing/transparency/aslg-report');
})->name('landing.aslg-report');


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
