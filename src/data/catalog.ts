export const modules = [
  'Go və yaddaş',
  'Paralel icra',
  'PostgreSQL və SQL',
  'Şəbəkə və əməliyyat sistemi',
  'Paylanmış sistemlər',
  'Sistem dizaynı',
  'Alqoritmlər və strukturlar',
  'Backend praktikası',
];
export const names = `Slice və append
Pointer və yaddaş
Struct və interface
Xətaların emalı
Map və Unicode
GC və profilləmə
Goroutine və planlaşdırma
Kanallar və select
Yarış və kilid
Context və dayandırma
İşçi hovuzu
Sinxronlaşdırma üsulları
Sxem və JOIN
CTE və pəncərələr
B-tree və indeks
MVCC və WAL
İzolyasiya və kilidlər
Sorğu planı
DNS və TCP
HTTP və TLS
Protokol seçimi
Proses və yaddaş
Şəbəkə diaqnostikası
Lokal şəbəkə və CDN
Etibarlılıq və miqyas
B-tree və LSM
Replikasiya
Parçalama
Şəbəkə bölünməsi
Raft və hadisələr
Yükün hesablanması
Keş və Redis
Növbə və çatdırılma
Son bilet
Beş dizayn ssenarisi
Monitorinq sistemi
Dövrlər və rekursiya
Massiv və pəncərə
İkili axtarış
Məlumat strukturları
Qraflar
Dinamik proqramlaşdırma
HTTP xidməti
SQL və Go
Test və CI
Kimlik və icazə
Modul monolit
İstismara buraxılış`.split('\n');
export const ids = names.map((_, i) => 'ABCDEFGH'[Math.floor(i / 6)] + ((i % 6) + 1));
export const priority = (id: string) =>
  ['B6', 'D6'].includes(id)
    ? 2
    : 'A5 A6 C2 D3 D4 D5 E2 E6 F5 F6 G4 G5 G6 H4 H5 H6'.split(' ').includes(id)
      ? 1
      : 0;
export const name = (id: string) => names[ids.indexOf(id)];
export const group = (id: string) => Math.floor(ids.indexOf(id) / 6);
export const labs = ['A1', 'B2', 'B3', 'B5', 'C3', 'C5', 'F4', 'D1', 'E3', 'E4', 'F3', 'G1'];
export function labId(id: string) {
  return ({ C4: 'C5', D2: 'D1' } as Record<string, string>)[id] ?? id;
}
export const subjects = `Array, slice, backing array, len, cap, append, copy, aliasing, full slice
Pointer, value semantics, stack, heap, escape analysis, allocation, closure
Struct, embedding, interface, method sets, typed nil
Error wrapping, errors.Is, errors.As, Unwrap, sentinel error, custom error
Map, nil, string, byte, rune, Unicode, generic
GC, benchmark, allocation, CPU, heap, pprof
Goroutine, concurrency, parallelism, G/M/P, CPU-bound, I/O-bound
Channel, buffered, unbuffered, send, receive, select, close
Data race, race condition, happens-before, mutex, RWMutex, atomic, lock, kilid
Context, deadline, cancellation, WaitGroup, errgroup, deadlock, leak, graceful shutdown
Worker pool, semaphore, pipeline, fan-in, fan-out, backpressure
sync.Once, Cond, Pool, or-channel, tee-channel, bridge-channel
PK, FK, UNIQUE, NULL, JOIN, GROUP BY, HAVING, normalization
CTE, recursive, window functions, EXISTS, LATERAL, UNION ALL, keyset pagination
Index, indeks, heap, page, tuple, TID, B-tree, split, partial, covering, INCLUDE, visibility map
MVCC, snapshot, WAL, checkpoint, buffer cache, VACUUM, autovacuum
ACID, isolation, phantom, write skew, row lock, kilid, deadlock, retry
EXPLAIN, ANALYZE, BUFFERS, cost, rows, loops, scan, N+1, pool
DNS, IP, port, socket, TCP handshake, UDP, timeout, latency, throughput
HTTP/1.1, HTTP/2, HTTP/3, TLS, QUIC, keep-alive, proxy, load balancer
REST, gRPC, Protobuf, SSE, WebSocket
Process, thread, scheduler, syscall, page fault, epoll, blocking
DNS, connection refused, timeout, 502, 504, Linux
Subnet, NAT, ARP, DHCP, CDN, flow control, congestion
Reliability, scalability, maintainability, p50, p95, p99, schema evolution
LSM-tree, MemTable, SSTable, Bloom filter, compaction, amplification
Single-leader, multi-leader, leaderless, quorum, replication lag, failover
Sharding, consistent hashing, range, hot key, rebalancing
CAP, linearizability, serializability, eventual consistency, split-brain, fencing token
Raft, quorum, replicated log, 2PC, batch, stream, CDC
RPS, latency budget
Cache-aside, TTL, invalidation, stampede, Redis, hit rate
Queue, RabbitMQ, Kafka, ack, retry, DLQ, idempotency, outbox
Ticket booking, outbox, saga, compensation, idempotency
URL shortener, rate limiter, file storage, chat
Monitoring, scheduler, cache, circuit breaker, SLO, horizontal scaling
Big O, Ω, Θ, recursion
Prefix sum, two pointers, sliding window, set
Binary search, sorting, stability
Stack, queue, linked list, tree, BST, heap, priority queue
Graph, BFS, DFS, cycle, shortest path
Recursion, backtracking, greedy, dynamic programming, memoization, tabulation
net/http, routing, middleware, validation, io.Reader, JSON, timeout
database/sql, migration, transaction, pool, SQL
Unit, table-driven, httptest, integration, benchmark, race, CI
Authentication, authorization, secret, audit
DDD, ports, adapters, dependency injection, microservices
Docker Compose, readiness, rollback, metrics, tracing, Kubernetes, cloud`.split('\n');
const connections = [
  'A2 A5',
  'A1 A6',
  'A2 A4',
  'A3 H1',
  'A1 G2',
  'A2 H3',
  'B2 B5',
  'B4 B5',
  'B1 H3',
  'B2 H1',
  'B4 H2',
  'B2 B3',
  'C2 H2',
  'C1 C3',
  'C4 C6',
  'C3 C5',
  'H2 F4',
  'C3 H2',
  'D2 D5',
  'D1 H1',
  'D2 F5',
  'B1 D1',
  'D2 H6',
  'D1 D5',
  'F1 F6',
  'C3 C4',
  'E5 E6',
  'E3 F6',
  'E3 E6',
  'E5 F3',
  'E1 F6',
  'E3 F1',
  'F4 E6',
  'C5 F3',
  'F1 F2',
  'B5 H6',
  'G2 G6',
  'A1 G3',
  'C3 G1',
  'B5 G5',
  'G4 G6',
  'G1 G5',
  'A4 B4',
  'C5 H1',
  'A6 B3',
  'H1 H2',
  'A3 H4',
  'D5 F6',
];
export const related = (id: string) => connections[ids.indexOf(id)].split(' ');

const normalize = (word: string) => word.toLowerCase().replaceAll('i̇', 'i').replaceAll('ı', 'i').trim();
export function search(word: string) {
  const query = normalize(word);
  const synonyms: Record<string, string[]> = {
    lock: ['kilid', 'lock'],
    kilid: ['kilid', 'lock'],
    index: ['indeks', 'index'],
    indeks: ['indeks', 'index'],
  };
  return ids.filter((id, i) => {
    const text = normalize([id, names[i], modules[group(id)], subjects[i]].join(' '));
    return Object.hasOwn(synonyms, query)
      ? synonyms[query].some((term) => text.split(/[^a-zəğşöüç]+/).some((w) => w.startsWith(term)))
      : text.includes(query);
  });
}
