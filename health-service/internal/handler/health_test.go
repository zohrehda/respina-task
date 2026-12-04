package handler_test

import (
	"net/http"
	"net/http/httptest"
	"strings"
	"testing"

	"github.com/example/health-service/internal/handler"
	"github.com/example/health-service/internal/store"
)

func TestHealth(t *testing.T) {
	srv := handler.New(store.NewMemory()).Routes()

	tests := []struct {
		name, method, url string
		wantCode          int
		wantBody          string
	}{
		{"plain health", "GET", "/health", 200, `"status":"healthy"`},
		{"active service", "GET", "/health?service_id=125", 200, `"service_status":"active"`},
		{"suspended service", "GET", "/health?service_id=2", 200, `"service_status":"suspended"`},
		{"unknown id", "GET", "/health?service_id=999", 404, `"service not found"`},
		{"not a number", "GET", "/health?service_id=abc", 400, `positive integer`},
		{"negative id", "GET", "/health?service_id=-5", 400, `positive integer`},
		{"wrong method", "POST", "/health", 405, ``},
	}

	for _, tt := range tests {
		t.Run(tt.name, func(t *testing.T) {
			rec := httptest.NewRecorder()
			srv.ServeHTTP(rec, httptest.NewRequest(tt.method, tt.url, nil))

			if rec.Code != tt.wantCode {
				t.Fatalf("status = %d, want %d", rec.Code, tt.wantCode)
			}
			if !strings.Contains(rec.Body.String(), tt.wantBody) {
				t.Fatalf("body = %q, want it to contain %q", rec.Body.String(), tt.wantBody)
			}
		})
	}
}
