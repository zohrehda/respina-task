// Package handler contains the HTTP layer.
package handler

import (
	"encoding/json"
	"errors"
	"log/slog"
	"net/http"
	"strconv"

	"github.com/example/health-service/internal/store"
)

type Health struct {
	store store.Store
}

func New(s store.Store) *Health { return &Health{store: s} }

// Routes registers all endpoints. "GET /health" makes other methods return 405 automatically.
func (h *Health) Routes() http.Handler {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /health", h.health)
	return mux
}

type healthResponse struct {
	Status        string `json:"status"`
	ServiceID     *int64 `json:"service_id,omitempty"`
	ServiceStatus string `json:"service_status,omitempty"`
}

type errorResponse struct {
	Error string `json:"error"`
}

// GET /health                    -> {"status":"healthy"}
// GET /health?service_id=125     -> {"status":"healthy","service_id":125,"service_status":"active"}
func (h *Health) health(w http.ResponseWriter, r *http.Request) {
	raw := r.URL.Query().Get("service_id")
	if raw == "" {
		writeJSON(w, http.StatusOK, healthResponse{Status: "healthy"})
		return
	}

	id, err := strconv.ParseInt(raw, 10, 64)
	if err != nil || id <= 0 {
		writeJSON(w, http.StatusBadRequest, errorResponse{"service_id must be a positive integer"})
		return
	}

	status, err := h.store.ServiceStatus(r.Context(), id)
	switch {
	case errors.Is(err, store.ErrNotFound):
		writeJSON(w, http.StatusNotFound, errorResponse{"service not found"})
	case err != nil:
		slog.Error("store failure", "service_id", id, "err", err)
		writeJSON(w, http.StatusInternalServerError, errorResponse{"internal server error"})
	default:
		writeJSON(w, http.StatusOK, healthResponse{Status: "healthy", ServiceID: &id, ServiceStatus: status})
	}
}

func writeJSON(w http.ResponseWriter, code int, body any) {
	w.Header().Set("Content-Type", "application/json")
	w.WriteHeader(code)
	if err := json.NewEncoder(w).Encode(body); err != nil {
		slog.Error("write response", "err", err)
	}
}
