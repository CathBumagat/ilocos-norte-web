<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\BacSupplier;

class BacSupplierController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        //
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {   

        $validated = $request->validate([
            'name' => 'required|string|max:255|unique:bac_suppliers,name',
            'address' => 'nullable|string|max:255',
            'email' => 'nullable|email|max:255',
        ]);

    
        try{        
            $supplier = BacSupplier::create($validated);
            return redirect()->back()->with([
                'success' => 'Supplier created successfully',
                'newSupplierId' => $supplier->id,
            ]);
        }catch(\Exception $e){
          
            return redirect()->back()->with('failed', $e->getMessage());
            // return response()->json(['message' => 'Error creating supplier', 'error' => $e->getMessage()], 500);
        }

       
        // return redirect()->back()->with('success', 'Supplier created successfully');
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
        //
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        //
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        //
    }
}
