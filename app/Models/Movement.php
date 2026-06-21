<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Movement extends Model
{
    protected $fillable = ['item_id', 'quantity', 'type', 'location'];

    public function item(): BelongsTo
    {
        return $this->belongsTo(Item::class);
    }
}
