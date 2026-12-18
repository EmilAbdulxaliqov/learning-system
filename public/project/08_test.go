package monitor

import (
	"context"
	"log/slog"
	"testing"
)

func TestDemo(t *testing.T) {
	s := site()
	defer s.Close()
	a := pool(context.Background(), s, []string{"/fail", "/fail", "/fail", "/ok"}, 2)
	var m incident
	for i, id := range []string{"e1", "e2", "e3", "e4"} {
		m.apply(id, a[i] == "ok")
		slog.Info("check", "id", id, "state", a[i], "active", m.active, "opened_total", m.opened)
	}
	if m.opened != 1 || m.active {
		t.Fatal(m)
	}
}
