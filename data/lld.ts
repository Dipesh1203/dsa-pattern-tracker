import type { LldConcept, LldProblem, ReferenceLink } from './types';

export const lldResources: ReferenceLink[] = [
  {
    id: 'lld-res-awesome',
    title: 'awesome-low-level-design (GitHub)',
    url: 'https://github.com/ashishps1/awesome-low-level-design',
    description: 'Curated LLD concepts, design-pattern breakdowns, and worked practice problems across common interview prompts.',
    tag: 'Problems & Concepts',
  },
  {
    id: 'lld-res-refactoring-guru',
    title: 'Design Patterns (Refactoring.Guru)',
    url: 'https://refactoring.guru/design-patterns',
    description: 'Visual catalog of creational, structural, and behavioral patterns with clear intent, trade-offs, and diagrams.',
    tag: 'Patterns',
  },
  {
    id: 'lld-res-devjava-streams',
    title: 'Java Streams Tutorial (dev.java)',
    url: 'https://dev.java/learn/api/streams/',
    description: 'Official guide to writing clean, functional data-transformation pipelines in Java.',
    tag: 'Java',
  },
];

export const lldAnswerTemplate: { step: number; title: string; detail: string }[] = [
  { step: 1, title: 'Clarify requirements', detail: 'Confirm scope, actors, happy path, edge cases, and non-functional constraints (scale, concurrency, latency).' },
  { step: 2, title: 'List entities', detail: 'Extract core nouns and responsibilities while avoiding premature god classes or over-fragmentation.' },
  { step: 3, title: 'Define relationships & interfaces', detail: 'Separate stable contracts (interfaces) from concrete implementations; prefer composition over deep inheritance.' },
  { step: 4, title: 'Choose patterns with a reason', detail: 'Name the exact variation point each pattern addresses (e.g. Strategy for swappable pricing, State for lifecycle rules).' },
  { step: 5, title: 'Code the main flow', detail: 'Write readable, type-safe Java for the core methods using enums, value objects, and clear error handling.' },
  { step: 6, title: 'Handle concurrency & extensions', detail: 'Identify shared mutable state, locking granularity, idempotency, retries, and how new requirements plug in cleanly.' },
];

export const lldConcepts: LldConcept[] = [
  {
    id: 'lld-c-oop',
    order: 1,
    topic: 'OOP',
    title: 'OOP Fundamentals & Interface vs Abstract Class',
    summary: 'Encapsulation hides mutable state behind invariants; abstraction exposes intent without mechanics; inheritance shares is-a behavior; polymorphism lets callers depend on contracts rather than concrete types. Use interfaces for capabilities and multiple inheritance of type; use abstract classes to share state or partial template logic across closely related subclasses.',
    exampleTitle: 'Interface capability vs abstract base',
    javaExample: `interface Chargeable {
    boolean charge(long amountCents);
}

abstract class PaymentMethod implements Chargeable {
    private final String currency;

    protected PaymentMethod(String currency) {
        this.currency = currency;
    }

    public String currency() { return currency; }

    protected void ensurePositive(long amountCents) {
        if (amountCents <= 0) throw new IllegalArgumentException("Amount must be > 0");
    }
}

class CardPayment extends PaymentMethod {
    CardPayment(String currency) { super(currency); }

    @Override
    public boolean charge(long amountCents) {
        ensurePositive(amountCents);
        return true;
    }
}`,
    interviewQuestions: [
      'When do you pick an interface with default methods over an abstract class?',
      'How can poorly designed inheritance violate encapsulation?',
      'Explain compile-time (overloading) vs runtime (overriding) polymorphism.',
    ],
    whenNotToUse: 'Do not force an inheritance hierarchy just to reuse 5 lines of helper code, or build interfaces with only one trivial implementation and no planned variation.',
  },
  {
    id: 'lld-c-rel',
    order: 2,
    topic: 'Relationships',
    title: 'Association, Aggregation & Composition',
    summary: 'Association is a general "uses/knows" link (Driver -> Car). Aggregation is a weak "has-a" where the child survives independently (Department -> Professor). Composition is a strong "owns-a" where the part\'s lifecycle is tied to the whole (Order -> LineItems). Prefer composition over inheritance so behaviors can be swapped at runtime without combinatorial subclass explosion.',
    exampleTitle: 'Composition over subclass explosion',
    javaExample: `interface DiscountPolicy {
    long apply(long totalCents);
}

class Order {
    private final List<String> items = new ArrayList<>(); // composition
    private final DiscountPolicy discountPolicy;          // injected strategy

    Order(DiscountPolicy discountPolicy) {
        this.discountPolicy = discountPolicy;
    }

    void addItem(String sku) { items.add(sku); }
    long finalTotal(long subtotalCents) { return discountPolicy.apply(subtotalCents); }
}`,
    interviewQuestions: [
      'Give a concrete difference between aggregation and composition in code.',
      'Why does composition over inheritance prevent fragile base classes?',
      'How does dependency ownership affect garbage collection and testability?',
    ],
    whenNotToUse: 'Do not wrap a stable, pure is-a relationship (or Java standard library types) in pointless forwarding methods that add indirection without flexibility.',
  },
  {
    id: 'lld-c-principles',
    order: 3,
    topic: 'Principles',
    title: 'SOLID, DRY, KISS & YAGNI',
    summary: 'SOLID guides maintainable boundaries: Single Responsibility (one reason to change), Open/Closed (extend without rewriting), Liskov Substitution (subtypes preserve parent contracts), Interface Segregation (lean role interfaces), Dependency Inversion (depend on abstractions). DRY removes duplicated knowledge, KISS favors the simplest clear design, and YAGNI avoids speculative abstractions.',
    exampleTitle: 'Interface Segregation (ISP) in practice',
    javaExample: `interface Printable { void print(); }
interface Scannable { String scan(); }

class BasicPrinter implements Printable {
    @Override public void print() { System.out.println("Printing..."); }
}

class OfficeMfp implements Printable, Scannable {
    @Override public void print() { System.out.println("Printing..."); }
    @Override public String scan() { return "scanned-doc"; }
}`,
    interviewQuestions: [
      'Spot an LSP violation (classic Square extends Rectangle example).',
      'When does chasing DRY create harmful coupling between unrelated domains?',
      'How do you balance Open/Closed against YAGNI during a 45-minute LLD interview?',
    ],
    whenNotToUse: 'Do not invent five abstraction layers "in case requirements change someday" — wait for a real second variation before extracting an interface.',
  },
  {
    id: 'lld-c-uml',
    order: 4,
    topic: 'UML',
    title: 'Class & Sequence Diagrams',
    summary: 'Class diagrams capture static structure: fields, methods, visibility (+ public, - private), inheritance (--|>), interface realization (..|>), aggregation (o--), and composition (*--) with cardinalities (1, 0..*, 1..*). Sequence diagrams capture time-ordered interactions between actors and objects, highlighting synchronous calls, async events, loops, and failure branches.',
    exampleTitle: 'Minimal ASCII class & sequence sketch',
    javaExample: `// Class diagram sketch (conceptual comment)
// ParkingLot *-- "1..*" Floor
// Floor *-- "1..*" Spot
// ParkingLot o-- PricingStrategy
//
// Sequence sketch: parkVehicle(vehicle)
// Driver -> ParkingLot : park(vehicle)
// ParkingLot -> Floor  : reserveSpot(vehicle.type)
// Floor --> ParkingLot : Spot (or empty)
// ParkingLot -> Ticket : create(vehicle, spot, now)
// ParkingLot --> Driver: Ticket`,
    interviewQuestions: [
      'Which diagram should you draw first in an interview: class or sequence?',
      'How do you represent cardinality and optionality in a class diagram?',
      'How do you show retry logic or timeout handling in a sequence diagram?',
    ],
    whenNotToUse: 'Do not spend 15 minutes perfecting UML arrowheads or drawing trivial getters/setters — keep diagrams focused on ownership and key runtime flows.',
  },
  {
    id: 'lld-c-creational',
    order: 5,
    topic: 'Creational Patterns',
    title: 'Singleton, Factory, Abstract Factory & Builder',
    summary: 'Singleton ensures one controlled instance (prefer enum or DI container scope). Factory encapsulates choosing a concrete subclass from input. Abstract Factory produces families of compatible objects (e.g. cloud storage + queue adapters). Builder constructs complex or immutable objects step-by-step with readable optional parameters.',
    exampleTitle: 'Immutable Builder with validation',
    javaExample: `final class HttpRequest {
    final String url;
    final String method;
    final int timeoutMs;

    private HttpRequest(Builder b) {
        this.url = b.url;
        this.method = b.method;
        this.timeoutMs = b.timeoutMs;
    }

    static final class Builder {
        private final String url;
        private String method = "GET";
        private int timeoutMs = 3000;

        Builder(String url) { this.url = Objects.requireNonNull(url); }
        Builder method(String method) { this.method = method; return this; }
        Builder timeoutMs(int ms) { this.timeoutMs = ms; return this; }

        HttpRequest build() {
            if (timeoutMs <= 0) throw new IllegalArgumentException("timeoutMs must be > 0");
            return new HttpRequest(this);
        }
    }
}`,
    interviewQuestions: [
      'Why is double-checked locking fragile without volatile in Java?',
      'Factory Method vs Abstract Factory — what is the core difference?',
      'When is a Builder better than telescoping constructors or Java records?',
    ],
    whenNotToUse: 'Avoid hand-rolled Singletons that hide global state and break unit tests — prefer dependency injection. Do not add a Builder for a 2-field class.',
  },
  {
    id: 'lld-c-structural',
    order: 6,
    topic: 'Structural Patterns',
    title: 'Adapter, Decorator, Facade, Proxy & Composite',
    summary: 'Adapter translates an incompatible interface into the one callers expect. Decorator layers behavior dynamically around an interface without subclassing. Facade offers a clean high-level entry point over a noisy subsystem. Proxy controls access (caching, auth, lazy load, rate limit) behind the same interface. Composite treats leaf objects and recursive trees uniformly.',
    exampleTitle: 'Decorator stacking behavior dynamically',
    javaExample: `interface Notifier {
    void send(String message);
}

class EmailNotifier implements Notifier {
    @Override public void send(String message) { System.out.println("Email: " + message); }
}

class RetryDecorator implements Notifier {
    private final Notifier inner;
    private final int maxAttempts;

    RetryDecorator(Notifier inner, int maxAttempts) {
        this.inner = inner;
        this.maxAttempts = maxAttempts;
    }

    @Override
    public void send(String message) {
        RuntimeException last = null;
        for (int i = 0; i < maxAttempts; i++) {
            try { inner.send(message); return; }
            catch (RuntimeException ex) { last = ex; }
        }
        throw last;
    }
}`,
    interviewQuestions: [
      'Decorator vs Proxy — both wrap the same interface, so how do their intents differ?',
      'How does Adapter differ from Facade?',
      'Give a real Java JDK example of Decorator (BufferedInputStream) and Composite (Swing/File trees).',
    ],
    whenNotToUse: 'Avoid stacking 5+ decorators when execution order is subtle and hard to debug, and do not hide important errors inside an overly broad Facade.',
  },
  {
    id: 'lld-c-behavioral',
    order: 7,
    topic: 'Behavioral Patterns',
    title: 'Strategy, Observer, State, Command, Chain & Template Method',
    summary: 'Strategy swaps algorithms cleanly. Observer broadcasts state changes to decoupled subscribers. State moves lifecycle transitions out of giant switch/if blocks. Command encapsulates requests as objects (enabling undo/redo and queues). Chain of Responsibility passes requests through handlers (loggers, ATM dispensers, HTTP filters). Template Method fixes an algorithm skeleton while letting subclasses override steps.',
    exampleTitle: 'Strategy replacing conditional pricing',
    javaExample: `interface PricingStrategy {
    long priceCents(long durationMinutes);
}

class HourlyPricing implements PricingStrategy {
    private final long ratePerHour;
    HourlyPricing(long ratePerHour) { this.ratePerHour = ratePerHour; }

    @Override
    public long priceCents(long durationMinutes) {
        long hours = (durationMinutes + 59) / 60;
        return Math.max(1, hours) * ratePerHour;
    }
}

class FlatPricing implements PricingStrategy {
    private final long flatCents;
    FlatPricing(long flatCents) { this.flatCents = flatCents; }

    @Override
    public long priceCents(long durationMinutes) { return flatCents; }
}`,
    interviewQuestions: [
      'Strategy vs State — identical UML, different runtime control. Explain.',
      'How do you avoid memory leaks and slow listeners in Observer?',
      'How would you implement undo/redo using Command?',
    ],
    whenNotToUse: 'Do not introduce State or Command classes for two simple boolean checks or workflows with no undo, queueing, or runtime switching.',
  },
  {
    id: 'lld-c-concurrency',
    order: 8,
    topic: 'Concurrency',
    title: 'Locks, Atomics, Thread-Safe Collections & Deadlock',
    summary: 'Protect compound invariants with synchronized or ReentrantLock; use AtomicInteger/AtomicReference for lock-free single-variable updates; use ConcurrentHashMap and BlockingQueue for shared collections and producer-consumer pipelines. Prevent deadlocks by acquiring locks in a consistent global order, using tryLock with timeouts, and keeping critical sections tiny.',
    exampleTitle: 'Deadlock-free ordered lock acquisition',
    javaExample: `class Account {
    final long id;
    long balance;
    final Object lock = new Object();

    Account(long id, long balance) { this.id = id; this.balance = balance; }
}

static void transfer(Account from, Account to, long amount) {
    Account first = from.id < to.id ? from : to;
    Account second = from.id < to.id ? to : from;
    synchronized (first.lock) {
        synchronized (second.lock) {
            if (from.balance < amount) throw new IllegalStateException("Insufficient funds");
            from.balance -= amount;
            to.balance += amount;
        }
    }
}`,
    interviewQuestions: [
      'Why is ConcurrentHashMap.get() followed by put() NOT atomic, and how does compute() fix it?',
      'Explain volatile visibility vs atomicity.',
      'List Coffman\'s 4 deadlock conditions and the easiest one to break in practice.',
    ],
    whenNotToUse: 'Do not slap synchronized on every method (causes contention and still misses cross-method invariants), and never hold locks during network or disk I/O.',
  },
  {
    id: 'lld-c-clean',
    order: 9,
    topic: 'Clean Code',
    title: 'Exceptions, Enums, Immutability, Testability & DI',
    summary: 'Throw meaningful domain exceptions instead of returning magic nulls; model closed sets with enums (with fields/behavior where useful); make DTOs and value objects immutable (Java records) so they are naturally thread-safe; inject clocks, ID generators, and gateways through constructors so unit tests stay deterministic and fast.',
    exampleTitle: 'Constructor DI with Clock for testability',
    javaExample: `enum TicketStatus { ACTIVE, PAID, EXPIRED }

record ParkingTicket(String id, String plate, Instant entryTime, TicketStatus status) {}

class FeeService {
    private final Clock clock;

    FeeService(Clock clock) {
        this.clock = Objects.requireNonNull(clock);
    }

    long minutesParked(ParkingTicket ticket) {
        return Duration.between(ticket.entryTime(), Instant.now(clock)).toMinutes();
    }
}`,
    interviewQuestions: [
      'Checked vs unchecked exceptions in modern Java service layers?',
      'Why does injecting java.time.Clock dramatically simplify tests?',
      'How do enums help prevent invalid string states across a codebase?',
    ],
    whenNotToUse: 'Do not use exceptions for expected branching (e.g. normal cache miss), and avoid making entities immutable when they represent high-frequency in-place state.',
  },
];

export const lldProblems: LldProblem[] = [
  // ================= EASY (6) =================
  {
    id: 'lld-p-parking-lot',
    title: 'Parking Lot',
    difficulty: 'Easy',
    topic: 'Design Patterns',
    patterns: ['Strategy', 'Factory'],
    requirements: [
      'Support multiple floors and spot sizes (Bike, Car, Truck).',
      'Assign an available compatible spot on vehicle entry and issue a ticket.',
      'Compute fee on exit using swappable pricing strategies (hourly, flat, weekend).',
      'Release the spot cleanly when payment succeeds and expose free-spot counts per floor.',
    ],
    followUps: [
      'Two cars arrive simultaneously and compete for the last spot — how do you prevent double assignment?',
      'How would you support EV charging spots or reserved monthly passes?',
    ],
    hint: 'Separate ParkingLot (orchestrator), Floor/Spot (inventory), Ticket (immutable entry record), SpotAssignmentStrategy, and PricingStrategy.',
    solution: `enum VehicleType { BIKE, CAR, TRUCK }

record Spot(String id, VehicleType supportedType, AtomicBoolean occupied) {
    boolean tryOccupy() { return occupied.compareAndSet(false, true); }
    void release() { occupied.set(false); }
}

interface PricingStrategy {
    long calculateFeeCents(Duration parked, VehicleType type);
}

interface SpotFactory {
    Spot create(String id, VehicleType type);
}`,
  },
  {
    id: 'lld-p-vending-machine',
    title: 'Vending Machine',
    difficulty: 'Easy',
    topic: 'State & Lifecycle',
    patterns: ['State'],
    requirements: [
      'Display products with codes, prices, and stock quantities.',
      'Accept coin/note insertion, item selection, dispensing, and change calculation.',
      'Reject invalid actions (e.g., dispensing before enough money is inserted).',
      'Support cancelling a transaction and refunding inserted funds.',
    ],
    followUps: [
      'Payment or dispense motor fails midway — how do you avoid taking money without delivering the item?',
      'How do you guarantee the machine can return exact change?',
    ],
    hint: 'Model IdleState, HasMoneyState, DispensingState, and OutOfStockState behind a common VendingState interface.',
    solution: `interface VendingState {
    void insertMoney(VendingMachine m, int cents);
    void selectItem(VendingMachine m, String code);
    void dispense(VendingMachine m);
    int cancel(VendingMachine m);
}

class VendingMachine {
    private VendingState state;
    private int balanceCents;
    // delegate actions to current state and transition explicitly via setState(...)
}`,
  },
  {
    id: 'lld-p-tic-tac-toe',
    title: 'Tic Tac Toe',
    difficulty: 'Easy',
    topic: 'OO Modelling',
    patterns: ['OO Modelling'],
    requirements: [
      'Support two players alternating turns on a grid board.',
      'Validate move bounds and reject writes to already occupied cells.',
      'Detect win, draw, and in-progress states after every move.',
      'Expose a clean API decoupled from console or UI I/O.',
    ],
    followUps: [
      'Generalize to an N x N board with O(1) win checking per move.',
      'How would you add undo or an AI player strategy?',
    ],
    hint: 'Maintain running counts per row, per column, main diagonal, and anti-diagonal (+1 for X, -1 for O).',
    solution: `class Board {
    private final int n;
    private final int[] rows, cols;
    private int diag, antiDiag, moves;
    private final int[][] grid;

    Board(int n) {
        this.n = n;
        this.rows = new int[n];
        this.cols = new int[n];
        this.grid = new int[n][n];
    }

    // player is +1 or -1; returns true if this move wins in O(1)
    boolean place(int r, int c, int player) {
        if (grid[r][c] != 0) throw new IllegalArgumentException("Cell occupied");
        grid[r][c] = player;
        moves++;
        rows[r] += player;
        cols[c] += player;
        if (r == c) diag += player;
        if (r + c == n - 1) antiDiag += player;
        return Math.abs(rows[r]) == n || Math.abs(cols[c]) == n
            || Math.abs(diag) == n || Math.abs(antiDiag) == n;
    }
}`,
  },
  {
    id: 'lld-p-snake-ladder',
    title: 'Snake and Ladder',
    difficulty: 'Easy',
    topic: 'OO Modelling',
    patterns: ['Composition'],
    requirements: [
      'Configure board size, snakes, ladders, and 2+ players.',
      'Prevent invalid board setup (loops, jump target out of bounds, snake/ladder sharing a start cell).',
      'Roll dice, advance player position, apply jumps, and announce winner on exact landing.',
      'Support restarting cleanly without leaking old game state.',
    ],
    followUps: [
      'Support multiple dice rules (e.g. roll again on 6, three consecutive 6s forfeit turn).',
      'Allow chained jumps (ladder landing on a snake head) safely with cycle detection.',
    ],
    hint: 'Represent both snakes and ladders uniformly as a Map<Integer, Integer> jump table inside Board, and compose Dice + TurnPolicy into Game.',
    solution: `interface Dice { int roll(); }

class Board {
    private final int size;
    private final Map<Integer, Integer> jumps; // start -> end (snakes & ladders)

    Board(int size, Map<Integer, Integer> jumps) {
        this.size = size;
        this.jumps = Map.copyOf(jumps);
    }

    int nextPosition(int current, int roll) {
        int target = current + roll;
        if (target > size) return current; // exact landing rule
        return jumps.getOrDefault(target, target);
    }
}`,
  },
  {
    id: 'lld-p-lru-cache',
    title: 'LRU Cache',
    difficulty: 'Easy',
    topic: 'Data Structures',
    patterns: ['HashMap', 'Doubly Linked List'],
    requirements: [
      'Support get(key) and put(key, value) in O(1) average time.',
      'Evict the least-recently-used entry when capacity is exceeded.',
      'Accessing or updating an existing key refreshes its recency.',
      'Reject non-positive capacity at construction time.',
    ],
    followUps: [
      'Make it thread-safe without sacrificing read throughput (single lock vs segmented locks vs ConcurrentHashMap trade-offs).',
      'Add per-entry TTL expiration or switch eviction policy to LFU.',
    ],
    hint: 'Use a HashMap<K, Node<K, V>> pointing into a sentinel-headed/tailed doubly linked list so moveToFront and removeTail are both O(1).',
    solution: `class LruCache<K, V> extends LinkedHashMap<K, V> {
    private final int capacity;

    LruCache(int capacity) {
        super(capacity, 0.75f, true); // access-ordered
        if (capacity <= 0) throw new IllegalArgumentException("capacity must be > 0");
        this.capacity = capacity;
    }

    @Override
    protected boolean removeEldestEntry(Map.Entry<K, V> eldest) {
        return size() > capacity;
    }
}
// In interviews, also be ready to write the manual HashMap + Doubly Linked List version.`,
  },
  {
    id: 'lld-p-logger',
    title: 'Logger Framework',
    difficulty: 'Easy',
    topic: 'Design Patterns',
    patterns: ['Chain of Responsibility'],
    requirements: [
      'Support severity levels (DEBUG, INFO, WARN, ERROR).',
      'Route messages to configurable destinations (console, file, remote sink).',
      'Filter messages below a configured minimum level.',
      'Allow custom formatting (timestamp, level, thread, message).',
    ],
    followUps: [
      'Add a new output target (e.g. Slack/HTTP) without touching existing loggers.',
      'Make logging asynchronous with a bounded queue so slow disk I/O never stalls app threads.',
    ],
    hint: 'Chain LogHandler nodes by severity (each holds a reference to next) and delegate actual writing to a LogAppender interface.',
    solution: `enum LogLevel { DEBUG(1), INFO(2), WARN(3), ERROR(4); final int rank; LogLevel(int r) { rank = r; } }

interface LogAppender { void write(String formatted); }

abstract class LogHandler {
    private final LogLevel level;
    private LogHandler next;

    LogHandler(LogLevel level) { this.level = level; }
    LogHandler setNext(LogHandler next) { this.next = next; return next; }

    void handle(LogLevel incoming, String msg) {
        if (incoming.rank >= level.rank) emit(incoming, msg);
        if (next != null) next.handle(incoming, msg);
    }

    protected abstract void emit(LogLevel level, String msg);
}`,
  },

  // ================= MEDIUM (7) =================
  {
    id: 'lld-p-elevator',
    title: 'Elevator System',
    difficulty: 'Medium',
    topic: 'State & Lifecycle',
    patterns: ['State', 'Strategy'],
    requirements: [
      'Manage multiple elevator cars serving floors 0..N.',
      'Handle external hall requests (floor + direction) and internal destination buttons.',
      'Move cars door-open/close/idle/moving cleanly while respecting capacity.',
      'Dispatch requests using a pluggable scheduling rule (nearest, SCAN/LOOK).',
    ],
    followUps: [
      'Swap the scheduling algorithm at runtime (e.g., peak morning up-traffic mode).',
      'Handle emergency stop, maintenance mode, and out-of-service cars.',
    ],
    hint: 'Each ElevatorCar tracks currentFloor, Direction, State, and sorted target queues; ElevatorController delegates selection to ElevatorScheduler.',
    solution: `enum Direction { UP, DOWN, IDLE }
record HallRequest(int floor, Direction direction) {}

interface ElevatorScheduler {
    Optional<ElevatorCar> pickCar(List<ElevatorCar> cars, HallRequest request);
}

class ElevatorCar {
    int currentFloor;
    Direction direction = Direction.IDLE;
    final TreeSet<Integer> upStops = new TreeSet<>();
    final TreeSet<Integer> downStops = new TreeSet<>(Comparator.reverseOrder());
}`,
  },
  {
    id: 'lld-p-splitwise',
    title: 'Splitwise (Expense Sharing)',
    difficulty: 'Medium',
    topic: 'Design Patterns',
    patterns: ['Strategy'],
    requirements: [
      'Support users, groups, and adding expenses paid by one user.',
      'Support equal, exact-amount, and percentage split types with validation.',
      'Track net balances between every pair of users.',
      'Let users settle up and view who owes whom.',
    ],
    followUps: [
      'Implement debt simplification to minimize the number of settlement transactions.',
      'Handle rounding remainders (e.g. $100 split 3 ways) without losing or creating cents.',
    ],
    hint: 'Store all money as integer cents (long), use SplitStrategy to validate and emit shares, and simplify debts greedily with max-creditor / max-debtor heaps.',
    solution: `enum SplitType { EQUAL, EXACT, PERCENT }

interface SplitStrategy {
    Map<String, Long> computeSharesCents(long totalCents, List<String> userIds, Map<String, Double> params);
}

// Simplify debts idea:
// Build net balance per user -> split into positive (creditors) & negative (debtors) PriorityQueues
// Repeatedly settle min(credit, -debt) until both heaps are empty.`,
  },
  {
    id: 'lld-p-atm',
    title: 'ATM System',
    difficulty: 'Medium',
    topic: 'State & Lifecycle',
    patterns: ['State', 'Chain of Responsibility'],
    requirements: [
      'Authenticate card + PIN against an external bank service.',
      'Support balance inquiry, cash withdrawal, and PIN change.',
      'Dispense notes across denominations (e.g. 2000, 500, 100) using available inventory.',
      'Eject card cleanly on cancel, timeout, or repeated bad PINs.',
    ],
    followUps: [
      'ATM runs out of exact denominations mid-calculation — roll back cleanly without debiting the account.',
      'Network call to bank times out after debit — how do you reconcile idempotently?',
    ],
    hint: 'Combine State (Idle, CardInserted, Authenticated, Dispensing) with a Chain of Responsibility for note dispensers that validates feasibility before mutating counts.',
    solution: `abstract class CashDispenser {
    private final int denomination;
    private int count;
    private CashDispenser next;

    CashDispenser(int denomination, int count) {
        this.denomination = denomination;
        this.count = count;
    }

    boolean canPlan(int remaining, Map<Integer, Integer> plan) {
        int take = Math.min(remaining / denomination, count);
        plan.put(denomination, take);
        int left = remaining - take * denomination;
        if (left == 0) return true;
        return next != null && next.canPlan(left, plan);
    }
}`,
  },
  {
    id: 'lld-p-movie-booking',
    title: 'Movie Ticket Booking',
    difficulty: 'Medium',
    topic: 'Concurrency',
    patterns: ['Locking', 'State'],
    requirements: [
      'Model cities, theatres, screens, movies, shows, and seat layouts.',
      'Allow browsing shows and viewing live seat availability.',
      'Hold selected seats temporarily with a TTL before payment completes.',
      'Confirm booking on payment success and auto-release seats on timeout/failure.',
    ],
    followUps: [
      'Prevent double booking when two users click the exact same seats simultaneously.',
      'How do you avoid deadlocks when User A locks [S1, S2] and User B locks [S2, S1]?',
    ],
    hint: 'Sort seat IDs before locking (or use conditional atomic update with holdExpiry) and track SeatStatus: AVAILABLE, HELD, BOOKED.',
    solution: `enum SeatStatus { AVAILABLE, HELD, BOOKED }

class SeatLockManager {
    // Always sort seatIds before acquiring locks or mutating in-memory map
    boolean holdSeats(String showId, List<String> seatIds, String userId, Duration ttl) {
        List<String> ordered = seatIds.stream().sorted().toList();
        Instant now = Instant.now();
        synchronized (this) { // replace with per-show lock for higher throughput
            // verify every seat in ordered is AVAILABLE or expired HELD, then mark HELD until now+ttl
            return !ordered.isEmpty() && now.isBefore(now.plus(ttl));
        }
    }
}`,
  },
  {
    id: 'lld-p-rate-limiter',
    title: 'Rate Limiter',
    difficulty: 'Medium',
    topic: 'Concurrency',
    patterns: ['Strategy', 'Concurrency'],
    requirements: [
      'Expose boolean allowRequest(String clientId) returning fast allow/deny decisions.',
      'Support per-client configurable limits (requests per window).',
      'Allow plugging different algorithms behind one interface.',
      'Remain safe under high concurrent traffic from many threads.',
    ],
    followUps: [
      'Compare Token Bucket vs Sliding Window Log vs Sliding Window Counter on burstiness and memory.',
      'How would you clean up stale client buckets to avoid unbounded memory growth?',
    ],
    hint: 'Store per-client state in a ConcurrentHashMap and mutate buckets atomically via compute() or per-bucket synchronization using a monotonic clock.',
    solution: `interface RateLimiter {
    boolean allowRequest(String clientId);
}

class TokenBucket {
    private final double capacity, refillPerSec;
    private double tokens;
    private long lastRefillNanos;

    TokenBucket(double capacity, double refillPerSec) {
        this.capacity = capacity;
        this.refillPerSec = refillPerSec;
        this.tokens = capacity;
        this.lastRefillNanos = System.nanoTime();
    }

    synchronized boolean tryConsume() {
        long now = System.nanoTime();
        tokens = Math.min(capacity, tokens + (now - lastRefillNanos) / 1e9 * refillPerSec);
        lastRefillNanos = now;
        if (tokens < 1.0) return false;
        tokens -= 1.0;
        return true;
    }
}`,
  },
  {
    id: 'lld-p-notification',
    title: 'Notification Service',
    difficulty: 'Medium',
    topic: 'Design Patterns',
    patterns: ['Observer', 'Factory'],
    requirements: [
      'Dispatch notifications across multiple channels (Email, SMS, Push).',
      'Let users subscribe/unsubscribe to event types and preferred channels.',
      'Render reusable message templates safely.',
      'Track delivery status (QUEUED, SENT, FAILED) per notification.',
    ],
    followUps: [
      'How do you handle transient failures with exponential backoff retries and dead-letter queues?',
      'Add a new channel (e.g. WhatsApp) with zero changes to the dispatcher core.',
    ],
    hint: 'Register ChannelSender implementations in a Factory/registry keyed by Channel enum, and decouple domain events from sending via an Observer/event bus.',
    solution: `enum Channel { EMAIL, SMS, PUSH }
record Notification(String recipient, Channel channel, String subject, String body) {}

interface ChannelSender {
    Channel channel();
    void send(Notification notification);
}

class NotificationDispatcher {
    private final Map<Channel, ChannelSender> senders;
    NotificationDispatcher(List<ChannelSender> list) {
        this.senders = list.stream().collect(Collectors.toMap(ChannelSender::channel, Function.identity()));
    }
    void dispatch(Notification n) { senders.get(n.channel()).send(n); }
}`,
  },
  {
    id: 'lld-p-library',
    title: 'Library Management System',
    difficulty: 'Medium',
    topic: 'OO Modelling',
    patterns: ['OO Modelling'],
    requirements: [
      'Distinguish Book (catalog metadata) from BookItem (physical copy with barcode and status).',
      'Support search by title, author, ISBN, and subject.',
      'Allow borrowing up to a member quota, returning, and renewing items.',
      'Calculate overdue fines cleanly using a configurable policy.',
    ],
    followUps: [
      'Add waitlist reservations so returned items notify the next queued member and hold for 48 hours.',
      'Handle lost/damaged items and concurrent checkouts of the last copy.',
    ],
    hint: 'Keep Loan records immutable for start/due dates (set returnedAt on return) and index BookItems separately from Book metadata.',
    solution: `enum CopyStatus { AVAILABLE, LOANED, RESERVED, LOST }

record Book(String isbn, String title, List<String> authors) {}
class BookItem {
    final String barcode;
    final String isbn;
    CopyStatus status = CopyStatus.AVAILABLE;
    BookItem(String barcode, String isbn) { this.barcode = barcode; this.isbn = isbn; }
}
interface FinePolicy { long calculateFineCents(LocalDate dueDate, LocalDate returnDate); }`,
  },

  // ================= HARD (5) =================
  {
    id: 'lld-p-chess',
    title: 'Chess',
    difficulty: 'Hard',
    topic: 'Design Patterns',
    patterns: ['Polymorphism', 'Command'],
    requirements: [
      'Model an 8x8 board, two players, turns, and all 6 piece types.',
      'Validate legal moves including blocking, captures, and self-check prevention.',
      'Detect check, checkmate, stalemate, and castling/en passant/promotion hooks.',
      'Keep move history structured cleanly.',
    ],
    followUps: [
      'Implement undo/redo of any move (including captures, castling, and promotions).',
      'How would you support move timeouts (chess clock) and draw by threefold repetition?',
    ],
    hint: 'Encapsulate each turn as a MoveCommand storing from, to, movedPiece, and capturedPiece so execute() and undo() stay exact and reversible.',
    solution: `interface Piece {
    Color color();
    boolean canMoveShape(Board board, Position from, Position to);
}

final class MoveCommand {
    final Position from, to;
    final Piece moved;
    Piece captured;

    MoveCommand(Position from, Position to, Piece moved) {
        this.from = from; this.to = to; this.moved = moved;
    }
    void execute(Board board) { captured = board.move(from, to); }
    void undo(Board board) { board.restore(from, to, moved, captured); }
}`,
  },
  {
    id: 'lld-p-kv-store',
    title: 'In-Memory Key-Value Store',
    difficulty: 'Hard',
    topic: 'Concurrency',
    patterns: ['Command', 'Concurrency'],
    requirements: [
      'Support GET, SET, DELETE, and optional TTL expiration per key.',
      'Support BEGIN, COMMIT, and ROLLBACK transactions.',
      'Ensure isolated reads inside an uncommitted transaction see its own writes.',
      'Guarantee thread safety across concurrent clients.',
    ],
    followUps: [
      'Support nested transactions (savepoints where inner ROLLBACK preserves outer writes).',
      'Compare optimistic locking vs ReadWriteLock vs snapshot isolation under heavy contention.',
    ],
    hint: 'Maintain a Deque<Map<String, Optional<String>>> overlay stack per transaction where Optional.empty() acts as a tombstone for DELETE.',
    solution: `class TransactionalStore {
    private final Map<String, String> committed = new ConcurrentHashMap<>();
    private final Deque<Map<String, Optional<String>>> txStack = new ArrayDeque<>();

    void begin() { txStack.push(new HashMap<>()); }

    void set(String k, String v) {
        if (txStack.isEmpty()) committed.put(k, v);
        else txStack.peek().put(k, Optional.of(v));
    }

    void delete(String k) {
        if (txStack.isEmpty()) committed.remove(k);
        else txStack.peek().put(k, Optional.empty()); // tombstone
    }

    void rollback() { if (!txStack.isEmpty()) txStack.pop(); }
}`,
  },
  {
    id: 'lld-p-job-scheduler',
    title: 'In-Memory Job Scheduler',
    difficulty: 'Hard',
    topic: 'Concurrency',
    patterns: ['Priority Queue', 'Concurrency'],
    requirements: [
      'Schedule one-off tasks at an absolute runAt timestamp.',
      'Execute ready tasks concurrently using a bounded worker thread pool.',
      'Avoid busy-waiting when no task is due yet.',
      'Support task cancellation and graceful shutdown.',
    ],
    followUps: [
      'Add recurring cron/interval jobs and exponential-backoff retries on failure.',
      'Handle clock skew and tasks that run longer than their recurrence interval.',
    ],
    hint: 'Use a DelayQueue or PriorityQueue guarded by ReentrantLock + Condition.awaitNanos(delay) to sleep until the earliest job is due (or a sooner job arrives).',
    solution: `record ScheduledJob(String id, Instant runAt, Runnable task, long periodMs)
    implements Comparable<ScheduledJob> {
    @Override
    public int compareTo(ScheduledJob other) {
        return this.runAt.compareTo(other.runAt);
    }
}
// Dispatcher waits on lock Condition until queue.peek().runAt <= now, then submits to ExecutorService.`,
  },
  {
    id: 'lld-p-pubsub',
    title: 'In-Memory Pub-Sub Queue',
    difficulty: 'Hard',
    topic: 'Concurrency',
    patterns: ['Observer', 'Concurrency'],
    requirements: [
      'Support named topics with multiple publishers and multiple subscribers.',
      'Broadcast every published message to all subscribed consumers independently.',
      'Ensure slow subscribers do not block publishers or fast subscribers.',
      'Support dynamic subscribe and unsubscribe safely.',
    ],
    followUps: [
      'Guarantee per-topic ordering and allow offset-based message replay.',
      'Support consumer groups (load-balanced processing across workers in the same group).',
    ],
    hint: 'Store an append-only message log per topic and maintain each subscriber\'s own atomic offset pointer + worker signal.',
    solution: `record Message(long offset, String payload, Instant createdAt) {}

class Topic {
    final String name;
    private final List<Message> log = new ArrayList<>();

    synchronized Message append(String payload) {
        Message msg = new Message(log.size(), payload, Instant.now());
        log.add(msg);
        notifyAll(); // wake sleeping subscriber workers waiting on their offset
        return msg;
    }
}`,
  },
  {
    id: 'lld-p-ride-sharing',
    title: 'Ride Sharing Platform',
    difficulty: 'Hard',
    topic: 'State & Lifecycle',
    patterns: ['Strategy', 'State'],
    requirements: [
      'Register riders and drivers with live geolocation updates.',
      'Allow riders to request rides, receive fare estimates, and get matched to nearby drivers.',
      'Drive ride lifecycle transitions: REQUESTED -> ACCEPTED -> IN_PROGRESS -> COMPLETED / CANCELLED.',
      'Plug in swappable matching and surge-pricing strategies.',
    ],
    followUps: [
      'Prevent a single driver from accepting two concurrent ride requests.',
      'How do you reassign seamlessly when an assigned driver cancels or drops offline?',
    ],
    hint: 'Use AtomicReference<DriverStatus> CAS transitions when locking a driver during match, and isolate matching/pricing behind interfaces.',
    solution: `enum RideStatus { REQUESTED, ACCEPTED, IN_PROGRESS, COMPLETED, CANCELLED }
enum DriverStatus { AVAILABLE, BUSY, OFFLINE }

interface MatchingStrategy {
    Optional<Driver> match(Location pickup, List<Driver> candidates);
}

interface FareStrategy {
    long estimateCents(double distanceKm, double durationMin, double surgeMultiplier);
}`,
  },
];

export const lldTopics = [
  'All',
  'OO Modelling',
  'Design Patterns',
  'State & Lifecycle',
  'Data Structures',
  'Concurrency',
];
