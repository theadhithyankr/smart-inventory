<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;

class Item extends Model
{
    protected $fillable = ['name', 'sku', 'stock', 'location'];

    public function movements(): HasMany
    {
        return $this->hasMany(Movement::class);
    }
}
