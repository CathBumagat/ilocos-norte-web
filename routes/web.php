<?php

use Inertia\Inertia;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Admin\BacSupplierController;
use App\Http\Controllers\Admin\BidAndAwardController;
use App\Models\Article;
use App\Models\Office;
use App\Models\Official;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Laravel\WorkOS\Http\Middleware\ValidateSessionWithWorkOS;

Route::get('/', function () {
    $articles = Article::latest()->limit(5)->get();
    return Inertia::render('index', ['articles' => $articles]);
})->name('home');



// Government Links
Route::get('/history', function () {
    return Inertia::render('landing/government/history');
})->name('landing.history');

Route::get('/mission-vision', function () {
    return Inertia::render('landing/government/mission-vision');
})->name('landing.mission-vision');

Route::get('/department-offices', function (Request $request) {
    $search = $request->input('search');
    $offices = Office::when($search, function ($query, $search) {
        $query->where('name', 'like', "%{$search}%");
    })->get();

    return Inertia::render('landing/government/department-offices', ['offices' => $offices, 'search' => $search]);
})->name('landing.department-office');

Route::get('/cities-municipalities', function () {
    return Inertia::render('landing/government/cities-municipalities');
})->name('landing.cities-municipalities');

Route::get('/governor', function () {
    $official = Official::where('position', 'Provincial Governor')->first();
    return Inertia::render('landing/government/governor', ['official' => $official]);
})->name('landing.governor');

Route::get('/vice-governor', function () {
    $official = Official::where('position', 'Provincial Vice Governor')->first();
    return Inertia::render('landing/government/vice-governor', ['official' => $official]);
})->name('landing.vice-governor');

Route::get('/sp-members', function () {
    $officials = DB::table('officials')->whereLike('position', '%Board Member%')->get();
    return Inertia::render('landing/government/sp-members', ['officials' => $officials]);
})->name('landing.sp-members');

Route::get('/sp-members/{slug}', function (string $slug) {
    $official = Official::where('slug', $slug)->first();
    return Inertia::render('landing/government/sp-members-page', ['official' => $official]);
})->name('landing.sp-members-page');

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

// News Links
Route::get('/news', function () {
    $articles = Article::published()->latest()->paginate(12);
    return Inertia::render('landing/news/news', ['articles' => $articles]);
})->name('landing.news');
Route::get('/news/{slug}', function (string $slug) {
    $article = Article::published()->where('slug', $slug)->first();
    return Inertia::render('landing/news/news-page', ['article' => $article]);
})->name('landing.news-page');

Route::middleware([
    'auth',
    ValidateSessionWithWorkOS::class,
])->group(function () {
    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');


    Route::resource('admin/bid-and-award', BidAndAwardController::class);
    Route::resource('admin/bac-suppliers', BacSupplierController::class);
});

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
