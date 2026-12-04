<?php

namespace App\Enums;

enum ServiceStatus: string
{
    case ACTIVE = 'active';
    case SUSPENDED = 'suspended';
}