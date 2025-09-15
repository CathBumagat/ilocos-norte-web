<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::table('bac_docs', function (Blueprint $table) {
            $table->dropColumn('type');
            $table->foreignId('bac_doc_type_id')->after('id')->constrained('bac_doc_types')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('bac_docs', function (Blueprint $table) {
            $table->string('type')->after('id');
            $table->dropForeign(['bac_doc_type_id']);
            $table->dropColumn('bac_doc_type_id');
        });
    }
};
