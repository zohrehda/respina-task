# Django

## Endpoints
| Method | Path | Notes |
|---|---|---|
| GET | /api/customers/?page= | paginated |
| POST | /api/customers/ | first_name, last_name, email (unique), mobile(unique) |
| GET | /api/customers/{id}/ | |
| GET | /api/customers/{id}/services/ | paginated |
| POST | /api/customers/{id}/services/ | name, type, status. customer comes from the URL |
| PATCH | /api/services/{id}/ | only `status` (active / suspended) |

## Database Schema

### Entity Relationship Diagram

```mermaid
erDiagram
    CUSTOMER ||--o{ SERVICE : has

    CUSTOMER {
        bigint id PK
        varchar first_name
        varchar last_name
        varchar email UK
        varchar mobile UK
        datetime created_at
        datetime updated_at
    }

    SERVICE {
        bigint id PK
        bigint customer_id FK
        varchar name
        varchar type
        varchar status
        datetime created_at
        datetime updated_at
    }
```

### Customer

| Column | Type | Constraint |
|---|---|---|
| id | BIGINT | PK |
| first_name | VARCHAR(255) | NOT NULL |
| last_name | VARCHAR(255) | NOT NULL |
| email | VARCHAR(254) | UNIQUE |
| mobile | VARCHAR(11) | UNIQUE |
| created_at | DATETIME | |
| updated_at | DATETIME | |

### Service

| Column | Type | Constraint |
|---|---|---|
| id | BIGINT | PK |
| customer_id | BIGINT | FK → Customer.id |
| name | VARCHAR(255) | NOT NULL |
| type | VARCHAR(50) | NOT NULL |
| status | VARCHAR(20) | NOT NULL |
| created_at | DATETIME | |
| updated_at | DATETIME | |

**Service Types:** `vps`, `cloud_server`

**Service Statuses:** `active`, `suspended`

### Constraints

- Customer email must be unique.
- Customer mobile must be unique.
- Service name must be unique per customer (`customer_id`, `name`).
- Customer deletion is prevented while associated services exist (`PROTECT`).
- One customer can have multiple services.