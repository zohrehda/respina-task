// Package store holds service data. The Store interface lets you swap
// the in-memory sample data for a real database without touching handlers.
package store

import (
	"context"
	"errors"
)

var ErrNotFound = errors.New("service not found")

type Store interface {
	// ServiceStatus returns "active" or "suspended", or ErrNotFound.
	ServiceStatus(ctx context.Context, id int64) (string, error)
}
