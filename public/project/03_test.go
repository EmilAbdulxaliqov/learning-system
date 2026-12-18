package monitor

import (
	"context"
	"net/http/httptest"
	"sync"
	"testing"
	"time"
)

func pool(ctx context.Context, s *httptest.Server, paths []string, n int) []string {
	jobs := make(chan int)
	result := make([]string, len(paths))
	var w sync.WaitGroup
	if n <= 0 {
		return result
	}
	for i := 0; i < n; i++ {
		w.Add(1)
		go func() {
			defer w.Done()
			for j := range jobs {
				sub, cancel := context.WithTimeout(ctx, time.Second)
				result[j] = probe(sub, s, paths[j])
				cancel()
			}
		}()
	}
feed:
	for i := range paths {
		select {
		case <-ctx.Done():
			break feed
		case jobs <- i:
		}
	}
	close(jobs)
	w.Wait()
	return result
}
func TestPool(t *testing.T) {
	s := site()
	defer s.Close()
	ctx, cancel := context.WithCancel(context.Background())
	defer cancel()
	r := pool(ctx, s, []string{"/ok", "/fail"}, 2)
	if r[0] != "ok" || r[1] != "server" {
		t.Fatal(r)
	}
	cancel()
	if a := pool(ctx, s, []string{"/slow"}, 2); a[0] != "" && a[0] != "cancelled" {
		t.Fatal(a)
	}
}
