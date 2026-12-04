# API Documentation



## Authentication

Authentication is handled through a custom Laravel middleware (`header.auth`).

- **Middleware:** `app/Http/Middleware/AuthenticateByHeader.php`

The middleware identifies the user using the `X-User-ID` request header and makes the authenticated user available throughout the request lifecycle.



Include the customer ID in the request header:

```http
X-User-ID: 1
```

## Authorization

Authorization is handled using Laravel Policies.

Policies define access-control rules for specific resources and actions, ensuring users can only perform operations they are authorized to access.

- **Policies:** `app/Policies/`
- **Usage:** `app/Http/Controllers/CustomerServiceController.php`

```php

 public function update(Request $request, Service $service)
    {
        if ($request->user()->cannot('update', $service))
            abort(403);

        $validated = $request->validate([
            'status' => Rule::enum(ServiceStatus::class)
        ]);
        $service->update($validated);

        return ApiResponse::updated($service);
    }

```

## API Endpoints

### 1. Get Customer Details

Retrieve information about a specific customer.

- **Method:** `GET`
- **Endpoint:** `/api/customers/{customer}`
- **Middleware:** `header.auth`

**Example Request:**

```bash
curl -X GET "http://localhost:8000/api/customers/1" \
  -H "Accept: application/json" \
  -H "X-User-ID: 1"
```

### 2. Get Customer Services

Retrieve all services associated with a specific customer.

- **Method:** `GET`
- **Endpoint:** `/api/customers/{customer}/services`
- **Middleware:** `header.auth`

**Example Request:**

```bash
curl -X GET "http://localhost:8000/api/customers/1/services" \
  -H "Accept: application/json" \
  -H "X-User-ID: 1"
```

### 3. Update Service

Update status of  an existing service.

- **Method:** `PATCH`
- **Endpoint:** `/api/services/{service}`
- **Middleware:** `header.auth`
- **Request Body:**

| Field | Type | Required | Allowed Values |
|---|---|---|---|
| `status` | string | Yes | `active`, `suspended` |

**Example Request:**

```bash
curl -X PATCH "http://localhost:8000/api/services/1" \
  -H "Accept: application/json" \
  -H "Content-Type: application/json" \
  -H "X-User-ID: 1" \
  -d '{
    "status": "active"
  }'
```




### Endpoint Summary

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/customers/{customer}` | Get customer details |
| GET | `/api/customers/{customer}/services` | Get customer services |
| PATCH | `/api/services/{service}` | Update a service |



## API Response Structure

- **File:** `app/Helpers/ApiResponse.php`

A centralized helper for maintaining consistent JSON API responses across the application.  