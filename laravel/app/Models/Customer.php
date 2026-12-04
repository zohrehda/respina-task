<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Foundation\Auth\User as Authenticatable;

class Customer extends Authenticatable
{
    protected  $table = 'customers_customer';

    public function services()
    {
        return $this->hasMany(Service::class, 'customer_id');
    }
}
