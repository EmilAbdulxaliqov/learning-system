package monitor

import (
	"context"
	"fmt"
	"math"
	"testing"
)

func TestCapacity(t *testing.T) {
	rate := 100000.0 / 60
	n := math.Ceil(rate * 0.12)
	fmt.Printf("RPS=%.2f active=%.0f\n", rate, n)
	if n != 200 {
		t.Fatal(n)
	}
}
func BenchmarkLocal(b *testing.B) {
	s := site()
	defer s.Close()
	paths := make([]string, 32)
	for i := range paths {
		paths[i] = "/ok"
	}
	for _, workers := range []int{4, 8} {
		b.Run(fmt.Sprintf("workers-%d", workers), func(b *testing.B) {
			b.ResetTimer()
			for i := 0; i < b.N; i++ {
				pool(context.Background(), s, paths, workers)
			}
			b.ReportMetric(float64(b.N*len(paths))/b.Elapsed().Seconds(), "checks/s")
		})
	}
}
