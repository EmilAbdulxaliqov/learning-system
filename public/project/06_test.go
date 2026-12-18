package monitor

import (
	"encoding/json"
	"testing"
)

type entry struct {
	ID            string
	Due, Attempts int
	Sent          bool
}
type store struct {
	Incident bool
	Outbox   entry
}

func (s *store) tick(now int, send func(string) bool) {
	e := &s.Outbox
	if !s.Incident || e.Sent || e.Due > now || e.Attempts >= 4 {
		return
	}
	e.Sent = send(e.ID)
	e.Due = now + (1 << e.Attempts)
	e.Attempts++
}
func TestRetry(t *testing.T) {
	// Sintetik saat. Hər tick bir saniyəyə uyğundur.
	s := store{true, entry{ID: "inc-1"}}
	received := map[string]bool{}
	send := func(id string) bool { ack := received[id]; received[id] = true; return ack }
	s.tick(0, send)
	saved, err := json.Marshal(s)
	if err != nil {
		t.Fatal(err)
	}
	var recovered store
	if err = json.Unmarshal(saved, &recovered); err != nil {
		t.Fatal(err)
	}
	recovered.tick(0, send)
	if recovered.Outbox.Attempts != 1 {
		t.Fatal("early")
	}
	for sec := 1; sec <= 8; sec++ {
		recovered.tick(sec, send)
	}
	if len(received) != 1 || !recovered.Outbox.Sent || recovered.Outbox.Attempts != 2 {
		t.Fatal(recovered)
	}
}
