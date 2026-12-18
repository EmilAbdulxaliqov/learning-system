# Lokal monitorinq məşqi

Go 1.23 və ya daha yeni versiya ilə bu qovluqda go test -v ./..., go test -race ./... və go test -run TestCapacity -bench BenchmarkLocal -benchmem işlət. Server yalnız httptest üzərində açılır. Xarici hədəf daxil etmək olmur.

    Sintetik saat → iş növbəsi → HTTP işçiləri → httptest
    Cavablar → ardıcıl hadisələr → insident → outbox → süni qəbul edən
    PostgreSQL məşqi → monitors → checks, incidents

Go nümunələri yaddaşda işləyən testlərdir. 04.sql ayrı verilənlər bazası məşqidir. Onu yalnız yeni, birdəfəlik practice bazasında icra et. Docker Compose bu iki işi şəbəkədən təcrid edilmiş konteynerlərdə göstərir. Lokal etibar rejimi şəbəkəsi açıq mühit üçün uyğun deyil.

    docker compose up --abort-on-container-exit --exit-code-from exercise
    docker compose down

## Beş dəqiqəlik demo

1. I check a local service. It can be healthy, slow or unavailable.
2. Two workers run the checks. Each request has a deadline.
3. I keep the results in order. Three failures open one incident.
4. I replay a missed message. Its ID prevents a second notification.
5. I compare measured throughput with a target of 1,667 checks per second.
