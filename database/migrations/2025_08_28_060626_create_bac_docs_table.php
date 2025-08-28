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
        Schema::create('bac_docs', function (Blueprint $table) {
            $table->id();
            $table->integer('bac_id')->nullable();
            $table->foreignId('bac_id')->nullable()->constrained('bacs')->onDelete('set null');
            $table->string('type');
            $table->date('date_added');
            $table->string('drive_link');
            $table->text('content')->nullable();
            $table->integer('user_id')->nullable();
            $table->foreignId('user_id')->nullable()->constrained('users')->onDelete('set null');
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('bac_docs');
    }
};
