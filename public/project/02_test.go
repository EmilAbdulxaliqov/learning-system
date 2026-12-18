package monitor

import (
	"context"
	"errors"
	"net/http"
	"net/http/httptest"
	"testing"
	"time"
)

func probe(ctx context.Context, s *httptest.Server, path string) string {
	if path != "/ok" && path != "/slow" && path != "/fail" {
		return "invalid"
	}
	req, err := http.NewRequestWithContext(ctx, "GET", s.URL+path, nil)
	if err != nil {
		return "invalid"
	}
	resp, err := s.Client().Do(req)
	if errors.Is(err, context.DeadlineExceeded) {
		return "timeout"
	}
	if errors.Is(err, context.Canceled) {
		return "cancelled"
	}
	if err != nil {
		return "network"
	}
	defer resp.Body.Close()
	if resp.StatusCode >= 500 {
		return "server"
	}
	return "ok"
}
func TestClient(t *testing.T) {
	s := site()
	defer s.Close()
	for path, want := range map[string]string{"/ok": "ok", "/fail": "server", "/slow": "timeout", "/other": "invalid"} {
		limit := time.Second
		if path == "/slow" {
			limit = 30 * time.Millisecond
		}
		ctx, cancel := context.WithTimeout(context.Background(), limit)
		got := probe(ctx, s, path)
		cancel()
		if got != want {
			t.Fatal(path, got)
		}
	}
}
