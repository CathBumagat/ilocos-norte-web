<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class BacSupplier extends Model
{
    protected $fillable = [
        'id',
        'name',
        'address',
        'email',
    ];

    public function bacs(): HasMany
    {
        return $this->hasMany(Bac::class, 'bac_supplier_id');
    }
}
