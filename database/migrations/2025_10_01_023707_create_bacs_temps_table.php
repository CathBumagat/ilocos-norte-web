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
        Schema::create('bacs_temps', function (Blueprint $table) {
            $table->id();
            $table->text('title');
            $table->string('bac_number')->nullable();
            $table->string('supplier');
            $table->string('classification');
            $table->string('attachment')->nullable();
            $table->string('link')->nullable();
            $table->integer('user_id')->nullable();
            $table->date('date_posted')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bacs_temps');
    }
};
