package monitor

import "testing"

type incident struct {
	seen             map[string]bool
	failures, opened int
	active           bool
}

func (m *incident) apply(id string, ok bool) {
	if m.seen == nil {
		m.seen = map[string]bool{}
	}
	if m.seen[id] {
		return
	}
	m.seen[id] = true
	if ok {
		m.failures = 0
		m.active = false
		return
	}
	m.failures++
	if m.failures == 3 && !m.active {
		m.opened++
		m.active = true
	}
}
func TestIncident(t *testing.T) {
	var m incident
	for _, id := range []string{"a", "b", "b"} {
		m.apply(id, false)
	}
	if m.active {
		t.Fatal(m)
	}
	for _, id := range []string{"c", "d", "c"} {
		m.apply(id, false)
	}
	if !m.active || m.opened != 1 {
		t.Fatal(m)
	}
	m.apply("e", true)
	m.apply("c", false)
	if m.active || m.failures != 0 {
		t.Fatal(m)
	}
}
