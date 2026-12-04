# Health Service (Go)

Small standalone service that reports its own health and the status of a cloud service by ID.
Uses only the Go standard library (Go 1.22+).

## Run

    go run ./cmd/health-service            # listens on :8080
    PORT=9000 go run ./cmd/health-service  # custom port

Docker:

    docker build -t health-service .
    docker run --rm -p 8080:8080 health-service

## Test

    go test ./...

## API

### `GET /health`
    {"status":"healthy"}

### `GET /health?service_id=125`
    {"status":"healthy","service_id":125,"service_status":"active"}

| Case | Code | Body |
|---|---|---|
| OK | 200 | as above |
| `service_id` not a positive integer | 400 | `{"error":"service_id must be a positive integer"}` |
| Unknown `service_id` | 404 | `{"error":"service not found"}` |
| Method other than GET | 405 | — |
| Store failure | 500 | `{"error":"internal server error"}` |

Sample data (in memory): `1` active, `2` suspended, `125` active, `126` suspended.

Try it:

    curl localhost:8080/health
    curl "localhost:8080/health?service_id=125"
    curl -i "localhost:8080/health?service_id=999"

## Structure

    cmd/health-service/   entry point, graceful shutdown
    internal/config/      env settings (PORT)
    internal/store/       Store interface + in-memory sample data
    internal/handler/     HTTP handlers and tests

To read from a real database, implement `store.Store` (one method) and pass it in `main.go`;
handlers don't change. No secrets live in the code; configuration comes from environment variables.
