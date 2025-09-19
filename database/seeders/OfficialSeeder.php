<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class OfficialSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('officials')->insert(
            [
                'office_id' => '1',
                'name' => 'Cecilia Araneta Marcos',
                'position' => 'Provincial Governor',
            ],
            [
                'office_id' => '2',
                'name' => 'Matthew Joseph Marcos Manotoc',
                'position' => 'Provincial Vice Governor',
            ],
            [
                'office_id' => '3',
                'name' => 'RJ Fariñas',
                'position' => 'Board Member. 1st District',
            ],
            [
                'office_id' => '3',
                'name' => 'Hanson Chua',
                'position' => 'Board Member, 1st District',
            ],
            [
                'office_id' => '3',
                'name' => 'Junior Fariñas',
                'position' => 'Board Member, 1st District',
            ],
            [
                'office_id' => '3',
                'name' => 'Marlon Sales',
                'position' => 'Board Member, 1st District',
            ],
            [
                'office_id' => '3',
                'name' => 'Saul Lazo',
                'position' => 'Board Member, 1st District',
            ],
            [
                'office_id' => '3',
                'name' => 'Rafael Medina',
                'position' => 'Board Member, 2nd District',
            ],
            [
                'office_id' => '3',
                'name' => 'Joefrey Saguid',
                'position' => 'Board Member, 2nd District',
            ],
            [
                'office_id' => '3',
                'name' => 'Medeldorf Gaoat',
                'position' => 'Board Member, 2nd District',
            ],
            [
                'office_id' => '3',
                'name' => 'Gian Crisostomo',
                'position' => 'Board Member, 2nd District',
            ],

            [
                'office_id' => '3',
                'name' => 'Aladine Santos',
                'position' => 'Board Member, 2nd District',
            ],

            [
                'office_id' => '3',
                'name' => 'Cheryll B. Tanbangay',
                'position' => 'Board Member, Indigenous Peoples Mandatory Representative (IPMR)',
            ],
            [
                'office_id' => '3',
                'name' => 'Eldritze C. Viernes',
                'position' => 'Board Member, Sangguniang Kabataan (SK) Federation President',
            ],
            [
                'office_id' => '3',
                'name' => 'Ryan John A. Pascua',
                'position' => 'Board Member, Liga ng mga Barangay (LnB) President',
            ],
            [
                'office_id' => '3',
                'name' => 'Jaybee G. Baquiran',
                'position' => 'Board Member, Philippine Councilors League (PCL) President',
            ]
        );
    }
}
