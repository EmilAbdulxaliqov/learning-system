package monitor

import (
	"net/http"
	"net/http/httptest"
	"testing"
	"time"
)

func site() *httptest.Server {
	mux := http.NewServeMux()
	mux.HandleFunc("GET /ok", func(w http.ResponseWriter, r *http.Request) { w.WriteHeader(200) })
	mux.HandleFunc("GET /fail", func(w http.ResponseWriter, r *http.Request) { w.WriteHeader(500) })
	mux.HandleFunc("GET /slow", func(w http.ResponseWriter, r *http.Request) {
		select {
		case <-time.After(200 * time.Millisecond):
			w.WriteHeader(200)
		case <-r.Context().Done():
			return
		}
	})
	return httptest.NewServer(mux)
}
func TestServer(t *testing.T) {
	s := site()
	defer s.Close()
	for path, want := range map[string]int{"/ok": 200, "/fail": 500, "/slow": 200} {
		r, e := s.Client().Get(s.URL + path)
		if e != nil {
			t.Fatal(e)
		}
		r.Body.Close()
		if r.StatusCode != want {
			t.Fatal(path, r.StatusCode)
		}
	}
}
