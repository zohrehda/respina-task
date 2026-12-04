<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Service extends Model
{
    protected  $table = 'customers_service';
    protected $fillable = [
        'status'
    ];
}
