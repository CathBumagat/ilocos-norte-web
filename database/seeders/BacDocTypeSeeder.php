<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class BacDocTypeSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $bac_doc_types = [
            [
                'name' => 'Invitation to Bid',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Notice of Award',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Notice to Proceed',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Request for Quotation',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Supplemental Bid Bulletin',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Direct Contracting',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'NP - Agency to Agency',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'NP - Emenrgency Cases',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'addendum',
                'created_at' => now(),
                'updated_at' => now(),
            ]
        ];

        DB::table('bac_doc_types')->insert($bac_doc_types);
    }
}
