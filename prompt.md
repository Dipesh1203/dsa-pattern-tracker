# LLD Sheet and Java Stream Section: Prompt and Content Pack

Attach this whole file to your coding assistant, inside your app's repository.

## Part 1: Improved prompt

```text
I have an existing interview-preparation app. Add the features below as an
extension. Do not rebuild or restyle the app.

FIRST: read the codebase. Tell me the stack, how existing practice sheets are
stored and rendered, and how progress is tracked. Propose a short plan and the
files you will change. Wait for my approval before coding.

TASK 1: New "LLD Practice" sheet
- Three tabs: Concepts, Learning Material, Practice Problems.
- Concepts: grouped by topic, each with a short explanation, a small Java
  example, common interview questions and a "when NOT to use it" note.
- Practice problems: title, difficulty, patterns involved, requirements,
  follow-up questions, hints hidden by default, solution hidden by default.
- Use the syllabus and problem list in the attached content pack.

TASK 2: Rework the "Java Stream API" practice section
- Replace the Oracle document as the main content with a question list.
  Keep official docs as a reference link.
- Each question: title, difficulty (Easy/Medium/Hard), source and link,
  stream operations used, sample input/output, hint, hidden solution, time and
  space complexity.
- Mark a question "hybrid" when a pure stream solution is not the best one,
  and explain why.

FOR BOTH
- Reuse existing components, data format and progress tracking.
- Filters: difficulty, topic, status (todo / solved / revise).
- Store content as data files, not hardcoded in UI components.
- Write problem statements in our own words and link to the original.
  Do not copy text from LeetCode or GeeksforGeeks.
- Do not invent links or problem numbers. Mark anything unverified.
- Compile and test every Java solution against the sample inputs.

DONE WHEN: both sections work on mobile and desktop, existing sheets behave as
before, and you list what you could not verify.
```

## Part 2: LLD content

### Concepts, in study order
1. OOP: encapsulation, abstraction, inheritance, polymorphism, interface vs abstract class
2. Relationships: association, aggregation, composition, composition over inheritance
3. Principles: SOLID, DRY, KISS, YAGNI
4. UML: class and sequence diagrams
5. Creational patterns: Singleton, Factory, Abstract Factory, Builder
6. Structural patterns: Adapter, Decorator, Facade, Proxy, Composite
7. Behavioral patterns: Strategy, Observer, State, Command, Chain of Responsibility, Template Method
8. Concurrency: synchronized, locks, atomics, thread-safe collections, producer-consumer, deadlock
9. Clean code: exception design, enums, immutability, testability, dependency injection

### Learning material
- [awesome-low-level-design](https://github.com/ashishps1/awesome-low-level-design): concepts and practice problems
- [Refactoring.Guru design patterns](https://refactoring.guru/design-patterns)
- [Java streams tutorial on dev.java](https://dev.java/learn/api/streams/)

### Practice problems

| Level | Problem | Main ideas | Follow-up to ask |
|---|---|---|---|
| Easy | Parking Lot | Strategy, Factory | Two cars want the last spot |
| Easy | Vending Machine | State | Payment fails midway |
| Easy | Tic Tac Toe | OO modelling | N x N board, O(1) win check |
| Easy | Snake and Ladder | Composition | Multiple dice rules |
| Easy | LRU Cache | HashMap, linked list | Make it thread-safe |
| Easy | Logger | Chain of Responsibility | Add a new output target |
| Medium | Elevator System | State, Strategy | Change the scheduling rule |
| Medium | Splitwise | Strategy | Simplify debts |
| Medium | ATM | State, Chain of Responsibility | Cash runs out |
| Medium | Movie Ticket Booking | Locking | Prevent double booking |
| Medium | Rate Limiter | Strategy, concurrency | Token bucket vs sliding window |
| Medium | Notification Service | Observer, Factory | Retries and new channels |
| Medium | Library Management | Entity modelling | Reservations and fines |
| Hard | Chess | Polymorphism, Command | Undo a move |
| Hard | In-memory Key-Value Store | Command, concurrency | Nested transactions |
| Hard | Job Scheduler | Priority queue, threads | Recurring jobs and retries |
| Hard | Pub-Sub Queue | Observer, concurrency | Ordering and replay |
| Hard | Ride Sharing | Strategy, State | Concurrent driver matching |

### Answer template for each problem
Clarify requirements, list entities, define relationships and interfaces, choose patterns with a reason, code the main flow, then handle concurrency and extensions.

## Part 3: Java Stream questions

### LeetCode

| Level | Problem | Stream idea |
|---|---|---|
| Easy | 412 Fizz Buzz | IntStream.rangeClosed, mapToObj |
| Easy | 1672 Richest Customer Wealth | map, sum, max |
| Easy | 771 Jewels and Stones | chars, filter, count |
| Easy | 1295 Find Numbers with Even Number of Digits | filter, count |
| Easy | 977 Squares of a Sorted Array | map, sorted |
| Easy | 217 Contains Duplicate | distinct, count |
| Easy | 136 Single Number | reduce with XOR |
| Easy | 268 Missing Number | range sum minus array sum |
| Easy | 349 Intersection of Two Arrays | filter, distinct |
| Easy | 242 Valid Anagram | chars, sorted |
| Easy | 387 First Unique Character | frequency map, IntStream |
| Easy | 1636 Sort Array by Increasing Frequency | groupingBy, comparator |
| Easy | 819 Most Common Word | groupingBy, max |
| Medium | 49 Group Anagrams | groupingBy |
| Medium | 347 Top K Frequent Elements | counting, sorted, limit |
| Medium | 692 Top K Frequent Words | thenComparing |
| Medium | 451 Sort Characters By Frequency | counting, joining |
| Medium | 973 K Closest Points to Origin | sorted, limit (hybrid: a heap scales better) |
| Medium | 179 Largest Number | custom comparator, joining |
| Medium | 17 Letter Combinations | reduce, flatMap |
| Medium | 78 Subsets | reduce, concat |
| Medium | 56 Merge Intervals | sorted (hybrid: merge with a loop) |

### GeeksforGeeks-style classics (find and verify links by title)
- Easy: even/odd partition, sum of digits, join strings, longest string, remove duplicates
- Medium: character frequency, first non-repeated character, second highest number, reverse each word, flatten nested lists, primes in a range, Fibonacci with iterate

### Hard: business-data problems
LeetCode Hard problems mostly test algorithms that streams do not suit, so build this tier from custom questions on Employee, Order and Transaction data.

1. Second-highest distinct salary in each department
2. Top 3 earners per department, including ties
3. Department with the highest average salary
4. Total revenue per customer per month from nested orders (flatMap, nested groupingBy)
5. Build a map with duplicate keys using a toMap merge function
6. Min and max in one pass using teeing (Java 12+)
7. Write a custom Collector for running statistics
8. Find why a parallel stream with shared mutable state gives wrong results

### Concepts to quiz alongside
Lazy evaluation, intermediate vs terminal operations, map vs flatMap, reduce vs collect, stateful operations, stream reuse, Optional, findFirst vs findAny, when parallel streams hurt.