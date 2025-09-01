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
        Schema::table('bacs', function (Blueprint $table) {
            $table->foreign('bac_supplier_id')->references('id')->on('bac_suppliers')->onDelete('set null');
            $table->foreign('user_id')->references('id')->on('users')->onDelete('set null');
        });

        Schema::table('bac_docs', function (Blueprint $table) {
            $table->foreign('bac_id')->references('id')->on('bacs')->onDelete('set null');
            $table->foreign('user_id')->references('id')->on('users')->onDelete('set null');
        });

        Schema::table('office_services', function (Blueprint $table) {
            $table->foreign('office_id')->references('id')->on('offices')->onDelete('cascade');
        });

        Schema::table('office_service_requirements', function (Blueprint $table) {
            $table->foreign('office_service_id')->references('id')->on('office_services')->onDelete('cascade');
        });

        Schema::table('office_service_steps', function (Blueprint $table) {
            $table->foreign('office_service_id')->references('id')->on('office_services')->onDelete('cascade');
        });

        Schema::table('office_service_step_actions', function (Blueprint $table) {
            $table->foreign('office_service_step_id')->references('id')->on('office_service_steps')->onDelete('cascade');
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        //
    }
};
