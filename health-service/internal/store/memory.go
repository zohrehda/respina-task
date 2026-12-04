package store

import "context"

// Memory is a read-only store backed by sample data.
type Memory struct {
	statuses map[int64]string
}

func NewMemory() *Memory {
	return &Memory{statuses: map[int64]string{
		1:   "active",
		2:   "suspended",
		125: "active",
		126: "suspended",
	}}
}

func (m *Memory) ServiceStatus(_ context.Context, id int64) (string, error) {
	status, ok := m.statuses[id]
	if !ok {
		return "", ErrNotFound
	}
	return status, nil
}
