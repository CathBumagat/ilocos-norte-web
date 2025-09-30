<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class OfficeService extends Model
{
    function office(): BelongsTo
    {
        return $this->belongsTo(Office::class);
    }
}
