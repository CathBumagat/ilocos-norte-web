<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Bac extends Model
{
    protected $fillable = [
        'id',
        'title varchar',
        'details text',
        'series varchar',
        'bac_supplier_id',
        'user_idr',
    ];

    public function supplier(): BelongsTo
    {
        return $this->belongsTo(BacSupplier::class, 'bac_supplier_id');
    }

    public function documents(): HasMany
    {
        return $this->hasMany(BacDoc::class, 'bac_id');
    }
}
