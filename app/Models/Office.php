<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Office extends Model
{
    function officeServices(): HasMany
    {
        return $this->hasMany(OfficeService::class);
    }
}
