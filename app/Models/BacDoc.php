<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class BacDoc extends Model
{
    protected $fillable = [
        'id',
        'bac_id',
        'type',
        'date_added',
        'drive_link',
        'contents',
        'user_id',
    ];

    public function bac(): BelongsTo
    {
        return $this->belongsTo(Bac::class, 'bac_id');
    }
}
