<?php

namespace App\Http\Controllers\Admin;

use App\Models\Bac;
use Inertia\Inertia;
use App\Models\BacSupplier;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Models\BacDocType;

class BidAndAwardController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $bac = Bac::with('supplier', 'documents')->get();
        return Inertia::render('admin/bid-and-award/bid-and-award', [
            'BidsAndAwards' => $bac,
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create(Request $request)
    {
        $inputtedSeries = $request->input('series');

        $suggestions = Bac::
        when($inputtedSeries, function ($query, $series) {
           
            // dd('here');
            $query->where('series', 'like', "%{$series}%");
            
        })
        ->get();

        // dd($bacs->toArray());

        $suppliers = BacSupplier::orderby('name')->get();
        $documentTypes = BacDocType::orderby('name')->get();



        return Inertia::render('admin/bid-and-award/create', [
            'Suppliers' => $suppliers,
            'DocumentTypes' => $documentTypes,
            'suggestions' => $suggestions,
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'details' => 'required|string',
            'series' => 'required|string|unique:bacs,series|max:255',
            'bac_supplier_id' => 'nullable|exists:bac_suppliers,id',
        ], [], [
            'bac_supplier_id' => 'supplier',
        ]);

        Bac::create($validated);

        // return redirect()->route('admin.bid-and-award.create');
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        //
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $bidAndAward = Bac::findOrFail($id);
        $suppliers = BacSupplier::orderby('name')->get();
        $documentTypes = BacDocType::orderby('name')->get();
        return Inertia::render('admin/bid-and-award/edit', [
            'BidAndAward' => $bidAndAward,
            'Suppliers' => $suppliers,
            'DocumentTypes' => $documentTypes,
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $validated = $request->validate([
            'title' => 'required|string|max:255',
            'details' => 'required|string',
            'series' => 'required|string|unique:bacs,series|max:255',
            'bac_supplier_id' => 'nullable|exists:bac_suppliers,id',
        ], [], [
            'bac_supplier_id' => 'supplier',
        ]);

        dd($validated);
        $bidAndAward = Bac::findOrFail($id);
        $bidAndAward->update($validated);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
