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
        Schema::create('office_service_steps', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('office_service_id');
              $table->integer('order');
            $table->string('client_step');
            $table->string('fees')->nullable();
            $table->string('processing_time')->nullable();
            $table->string('responsible_person')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('office_service_steps');
    }
};
