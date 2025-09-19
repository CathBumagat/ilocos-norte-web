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
        Schema::create('official_profiles', function (Blueprint $table) {
            $table->id();
            $table->unsignedBigInteger('official_id');
            $table->string('label');
            $table->text('content');
            $table->foreign('official_id')->references('id')->on('officials')->onDelete('cascade');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('official_profiles');
    }
};
