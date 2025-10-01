<?php

use Inertia\Inertia;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Admin\BacSupplierController;
use App\Http\Controllers\Admin\BidAndAwardController;
use App\Models\Article;
use App\Models\BacsTemp;
use App\Models\ExecutiveOrder;
use App\Models\FinancialReport;
use App\Models\Office;
use App\Models\OfficeService;
use App\Models\Official;
use App\Models\Ordinance;
use App\Models\Resolution;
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
Route::get('/job-opportunities', function (Request $request) {
    $search = $request->input('search');

    $services = OfficeService::where(function ($query) {
        $query->where('title', 'LIKE', '%Job%')
            ->orWhere('description', 'LIKE', '%Job%');
    })
        ->when($search, function ($query, $search) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'LIKE', "%{$search}%")
                    ->orWhere('description', 'LIKE', "%{$search}%");
            });
        })
        ->get();
    return Inertia::render('landing/services/job-opportunities', ['services' => $services, 'search' => $search]);
})->name('landing.job-opportunities');

Route::get('/scholarship', function (Request $request) {
    $search = $request->input('search');

    $services = OfficeService::where(function ($query) {
        $query->where('title', 'LIKE', '%Scholarship%')
            ->orWhere('description', 'LIKE', '%Scholarships%');
    })
        ->when($search, function ($query, $search) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'LIKE', "%{$search}%")
                    ->orWhere('description', 'LIKE', "%{$search}%");
            });
        })
        ->get();

    return Inertia::render('landing/services/scholarship', ['services' => $services, 'search' => $search]);
})->name('landing.scholarship');

Route::get('/agri-ka-dito', function (Request $request) {
    $search = $request->input('search');

    $services = OfficeService::where(function ($query) {
        $query->where('title', 'LIKE', '%Agrika%')
            ->orWhere('description', 'LIKE', '%Agrika%');
    })
        ->when($search, function ($query, $search) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'LIKE', "%{$search}%")
                    ->orWhere('description', 'LIKE', "%{$search}%");
            });
        })
        ->get();
    return Inertia::render('landing/services/agri-ka-dito', ['services' => $services, 'search' => $search]);
})->name('landing.agri-ka-dito');

Route::get('/medical-services', function (Request $request) {
    $search = $request->input('search');

    $services = OfficeService::where(function ($query) {
        $query->where('title', 'LIKE', '%Medical%')
            ->orWhere('description', 'LIKE', '%Medical%');
    })
        ->when($search, function ($query, $search) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'LIKE', "%{$search}%")
                    ->orWhere('description', 'LIKE', "%{$search}%");
            });
        })
        ->get();
    return Inertia::render('landing/services/medical-services', ['services' => $services, 'search' => $search]);
})->name('landing.medical-services');

Route::get('/all-services', function (Request $request) {
    $search = $request->input('search');

    $services = OfficeService::query()
        ->when($search, function ($query, $search) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'LIKE', "%{$search}%")
                    ->orWhere('description', 'LIKE', "%{$search}%");
            });
        })
        ->latest()
        ->paginate(20)
        ->withQueryString();

    return Inertia::render('landing/services/all-services', [
        'services' => $services,
        'search'   => $search,
    ]);
})->name('landing.all-services');




// Transparency Links
Route::get('/bac', function (Request $request) {
    $search = $request->input('search');

    $bacs = BacsTemp::query()
        ->when($search, function ($query, $search) {
            $query->where(function ($q) use ($search) {
                $q->where('title', 'LIKE', "%{$search}%")
                    ->orWhere('supplier', 'LIKE', "%{$search}%");
            });
        })
        ->latest()
        ->paginate(20)
        ->withQueryString();

    return Inertia::render('landing/transparency/bac', [
        'bacs' => $bacs,
        'search'   => $search,
    ]);
})->name('landing.bac');
Route::get('/financial-report', function () {
    $financialReport = FinancialReport::orderByDesc('title')->get();
    return Inertia::render('landing/transparency/financial-report', [
        'financialReport' => $financialReport,

    ]);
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

// Legislative Links
// Executive Orders
Route::get('/executive-orders', function (Request $request) {
    $search = $request->input('search');

    $executiveOrders = ExecutiveOrder::query()
        ->when($search, function ($query, $search) {
            $query->where(function ($q) use ($search) {
                $q->where('eonum', 'LIKE', "%{$search}%")
                    ->orWhere('title', 'LIKE', "%{$search}%");
            });
        })
        ->latest()
        ->paginate(20)
        ->withQueryString();

    return Inertia::render('landing/legislative/executive-order', [
        'executiveOrders' => $executiveOrders,
        'search' => $search,
    ]);
})->name('landing.executive-order');

Route::get('/ordinances', function (Request $request) {
    $search = $request->input('search');

    $ordinances = Ordinance::query()
        ->when($search, function ($query, $search) {
            $query->where(function ($q) use ($search) {
                $q->where('ordno', 'LIKE', "%{$search}%")
                    ->orWhere('title', 'LIKE', "%{$search}%");
            });
        })
        ->latest()
        ->paginate(20)
        ->withQueryString();

    return Inertia::render('landing/legislative/ordinance', [
        'ordinances' => $ordinances,
        'search'   => $search,
    ]);
})->name('landing.ordinance');
Route::get('/resolutions', function (Request $request) {
    $search = $request->input('search');

    $resolutions = Resolution::query()
        ->when($search, function ($query, $search) {
            $query->where(function ($q) use ($search) {
                $q->where('resno', 'LIKE', "%{$search}%")
                    ->orWhere('title', 'LIKE', "%{$search}%");
            });
        })
        ->latest()
        ->paginate(20)
        ->withQueryString();

    return Inertia::render('landing/legislative/resolution', [
        'resolutions' => $resolutions,
        'search'   => $search,
    ]);
})->name('landing.resolution');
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
