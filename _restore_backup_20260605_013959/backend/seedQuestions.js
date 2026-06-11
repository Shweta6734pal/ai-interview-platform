const mongoose = require("mongoose");
require("dotenv").config();
const Question = require("./models/Question");

const coding = (difficulty, title, description, expectedComplexity = "") => ({
  topic: "DSA",
  difficulty,
  type: "coding",
  title,
  description,
  examples: [],
  constraints: [],
  expectedComplexity,
});

const theory = (topic, difficulty, title, description) => ({
  topic,
  difficulty,
  type: "theory",
  title,
  description,
});

const dsaQuestions = [
  coding("easy", "Two Sum", "Given an array and a target, return indices of two numbers whose sum equals the target.", "O(n) time, O(n) space"),
  coding("easy", "Valid Parentheses", "Determine whether a string of brackets is valid using a stack.", "O(n) time, O(n) space"),
  coding("easy", "Binary Search", "Search a sorted array and return the target index or -1.", "O(log n) time, O(1) space"),
  coding("easy", "Best Time to Buy and Sell Stock", "Return the maximum profit from one buy and one sell.", "O(n) time, O(1) space"),
  coding("easy", "Move Zeroes", "Move all zeroes to the end while preserving non-zero order.", "O(n) time, O(1) space"),
  coding("easy", "Valid Anagram", "Check whether two strings contain the same character frequencies.", "O(n) time, O(1) space"),
  coding("easy", "Palindrome String", "Check whether a string is a palindrome after ignoring non-alphanumeric characters and case.", "O(n) time, O(1) space"),
  coding("easy", "First Non-Repeating Character", "Return the first character that appears exactly once.", "O(n) time, O(1) space"),
  coding("easy", "Merge Two Sorted Arrays", "Merge two sorted arrays into one sorted array.", "O(n + m) time, O(n + m) space"),
  coding("easy", "Remove Duplicates from Sorted Array", "Remove duplicates in-place and return the new logical length.", "O(n) time, O(1) space"),
  coding("easy", "Maximum Depth of Binary Tree", "Return the maximum depth of a binary tree.", "O(n) time, O(h) space"),
  coding("easy", "Invert Binary Tree", "Invert a binary tree by swapping left and right children.", "O(n) time, O(h) space"),
  coding("easy", "Merge Two Sorted Lists", "Merge two sorted linked lists into one sorted linked list.", "O(n + m) time, O(1) space"),
  coding("easy", "Reverse Linked List", "Reverse a singly linked list iteratively.", "O(n) time, O(1) space"),
  coding("easy", "Linked List Cycle", "Detect whether a linked list contains a cycle.", "O(n) time, O(1) space"),
  coding("easy", "Climbing Stairs", "Return the number of ways to climb n stairs using one or two steps.", "O(n) time, O(1) space"),
  coding("easy", "Contains Duplicate", "Check whether an array contains duplicate values.", "O(n) time, O(n) space"),
  coding("easy", "Intersection of Two Arrays", "Return the unique common elements between two arrays.", "O(n + m) time, O(n) space"),
  coding("easy", "Missing Number", "Find the missing number from the range 0 to n.", "O(n) time, O(1) space"),

  coding("medium", "Maximum Subarray", "Find the largest sum of any contiguous subarray.", "O(n) time, O(1) space"),
  coding("medium", "Product of Array Except Self", "Return product of all elements except self without division.", "O(n) time, O(1) extra space"),
  coding("medium", "Longest Substring Without Repeating Characters", "Find the length of the longest substring without repeated characters.", "O(n) time, O(k) space"),
  coding("medium", "Group Anagrams", "Group strings that are anagrams of each other.", "O(n * k log k) time"),
  coding("medium", "Top K Frequent Elements", "Return the k most frequent elements from an array.", "O(n log k) or O(n) time"),
  coding("medium", "Subarray Sum Equals K", "Count continuous subarrays whose sum equals k.", "O(n) time, O(n) space"),
  coding("medium", "3Sum", "Return all unique triplets whose sum is zero.", "O(n^2) time"),
  coding("medium", "Container With Most Water", "Find two lines that form the container with maximum water.", "O(n) time, O(1) space"),
  coding("medium", "Search in Rotated Sorted Array", "Search a target in a rotated sorted array.", "O(log n) time"),
  coding("medium", "Find Minimum in Rotated Sorted Array", "Find the minimum element in a rotated sorted array.", "O(log n) time"),
  coding("medium", "Kth Largest Element", "Find the kth largest element in an unsorted array.", "O(n) average or O(n log k) time"),
  coding("medium", "Coin Change", "Find the minimum number of coins needed to make an amount.", "O(amount * coins) time"),
  coding("medium", "Longest Increasing Subsequence", "Return the length of the longest strictly increasing subsequence.", "O(n log n) time"),
  coding("medium", "Number of Islands", "Count connected groups of land cells in a grid.", "O(rows * cols) time"),
  coding("medium", "Rotting Oranges", "Find minutes needed for all oranges to rot using BFS.", "O(rows * cols) time"),
  coding("medium", "Course Schedule", "Determine whether all courses can be completed given prerequisites.", "O(V + E) time"),
  coding("medium", "Lowest Common Ancestor", "Find the lowest common ancestor of two nodes in a binary tree.", "O(n) time"),
  coding("medium", "Decode Ways", "Count the number of ways to decode a digit string into letters.", "O(n) time, O(1) space"),

  coding("hard", "Median of Two Sorted Arrays", "Find the median of two sorted arrays with logarithmic complexity.", "O(log(min(n,m))) time"),
  coding("hard", "Trapping Rain Water", "Compute how much water can be trapped after raining.", "O(n) time, O(1) space"),
  coding("hard", "Merge K Sorted Lists", "Merge k sorted linked lists efficiently.", "O(n log k) time"),
  coding("hard", "Largest Rectangle in Histogram", "Find the largest rectangular area in a histogram.", "O(n) time"),
  coding("hard", "Sliding Window Maximum", "Return the maximum value in every window of size k.", "O(n) time"),
  coding("hard", "Serialize and Deserialize Binary Tree", "Design methods to serialize and deserialize a binary tree.", "O(n) time"),
  coding("hard", "Word Ladder", "Find the shortest transformation sequence between two words.", "O(V + E) style BFS"),
  coding("hard", "N Queens", "Return all valid placements of n queens on an n by n chessboard.", "Backtracking"),
  coding("hard", "Regular Expression Matching", "Implement matching for dot and star pattern characters.", "O(n * m) time"),
  coding("hard", "Minimum Window Substring", "Find the smallest substring containing all required characters.", "O(n) time"),
  coding("hard", "Longest Valid Parentheses", "Find the length of the longest valid parentheses substring.", "O(n) time"),
  coding("hard", "Edit Distance", "Return minimum operations to convert one string into another.", "O(n * m) time"),
  coding("hard", "Burst Balloons", "Find the maximum coins from bursting balloons optimally.", "O(n^3) time"),
];

const cnQuestions = [
  theory("CN", "easy", "What is the OSI model?", "Explain each OSI layer and why layered network design is useful."),
  theory("CN", "easy", "What is the difference between TCP and UDP?", "Compare reliability, ordering, latency, and common use cases."),
  theory("CN", "easy", "What is an IP address?", "Explain IP addresses, network identification, and host identification."),
  theory("CN", "easy", "What is a MAC address?", "Explain hardware addressing and how it differs from IP addressing."),
  theory("CN", "easy", "What is HTTP?", "Explain HTTP request-response behavior and common methods."),
  theory("CN", "easy", "What is HTTPS?", "Explain how HTTPS uses TLS to secure HTTP communication."),
  theory("CN", "easy", "What is a port number?", "Explain how ports identify services on a machine."),
  theory("CN", "easy", "What is DNS?", "Explain how domain names are resolved to IP addresses."),
  theory("CN", "easy", "What is bandwidth vs latency?", "Compare capacity and delay with practical examples."),
  theory("CN", "easy", "What is packet switching?", "Explain how data is broken into packets and routed."),
  theory("CN", "medium", "What happens when you enter a URL in a browser?", "Connect DNS, TCP, TLS, HTTP, and browser rendering."),
  theory("CN", "medium", "How does the TCP three-way handshake work?", "Explain SYN, SYN-ACK, ACK, and connection setup."),
  theory("CN", "medium", "How does DNS caching improve performance?", "Explain TTL, recursive resolvers, and cache tradeoffs."),
  theory("CN", "medium", "What is subnetting?", "Explain dividing networks, subnet masks, and address planning."),
  theory("CN", "medium", "What is NAT?", "Explain private/public address translation and port mapping."),
  theory("CN", "medium", "What is CORS?", "Explain browser same-origin policy, preflight requests, and allowed origins."),
  theory("CN", "medium", "How does a load balancer work?", "Explain traffic distribution, health checks, and availability."),
  theory("CN", "medium", "What is HTTP/2 multiplexing?", "Explain how multiplexing improves request performance."),
  theory("CN", "medium", "What are common HTTP status codes?", "Explain 200, 301, 400, 401, 403, 404, and 500."),
  theory("CN", "medium", "How do cookies, sessions, and tokens differ?", "Compare authentication storage and statelessness."),
  theory("CN", "hard", "How would you debug intermittent network failures?", "Describe a systematic approach using logs, DNS, routing, firewalls, and timeouts."),
  theory("CN", "hard", "How does TLS protect data in transit?", "Explain encryption, authentication, certificates, and integrity."),
  theory("CN", "hard", "How would you investigate high p99 latency?", "Discuss tracing, retries, DNS, congestion, and load balancers."),
  theory("CN", "hard", "How do CDNs improve performance?", "Explain edge caching, TTLs, invalidation, and stale content risks."),
  theory("CN", "hard", "How would you design network behavior for real-time chat?", "Discuss WebSockets, heartbeats, retries, ordering, and presence."),
  theory("CN", "hard", "How should retry policies and timeouts be designed?", "Explain backoff, idempotency, overload, and circuit breakers."),
  theory("CN", "hard", "What is packet fragmentation?", "Explain MTU, reassembly, dropped fragments, and path MTU discovery."),
  theory("CN", "hard", "How would you secure public APIs at the network layer?", "Discuss TLS, rate limits, firewalls, auth boundaries, and monitoring."),
  theory("CN", "hard", "What problems can load balancers introduce?", "Explain sticky sessions, uneven load, health-check failures, and failover."),
  theory("CN", "hard", "How would you diagnose DNS resolution issues?", "Discuss recursive lookup, records, TTLs, propagation, and tooling."),
];

const oopsQuestions = [
  theory("OOPS", "easy", "What is encapsulation?", "Explain hiding internal state and exposing behavior through methods."),
  theory("OOPS", "easy", "What is abstraction?", "Explain exposing essential behavior while hiding implementation details."),
  theory("OOPS", "easy", "What is inheritance?", "Explain parent-child reuse and when inheritance is appropriate."),
  theory("OOPS", "easy", "What is polymorphism?", "Explain compile-time and runtime polymorphism with examples."),
  theory("OOPS", "easy", "What is method overloading?", "Explain same method name with different parameter lists."),
  theory("OOPS", "easy", "What is method overriding?", "Explain subclass-specific behavior and dynamic dispatch."),
  theory("OOPS", "easy", "What is a constructor?", "Explain object initialization and constructor overloading."),
  theory("OOPS", "easy", "What is the difference between class and object?", "Explain blueprint vs instance."),
  theory("OOPS", "easy", "What is an interface?", "Explain contracts and implementation by classes."),
  theory("OOPS", "easy", "What is shallow copy vs deep copy?", "Explain reference copying and nested object duplication."),
  theory("OOPS", "medium", "Explain the Single Responsibility Principle.", "Discuss cohesion and why classes should have one reason to change."),
  theory("OOPS", "medium", "Explain the Open-Closed Principle.", "Describe extension without modifying stable code."),
  theory("OOPS", "medium", "Explain the Liskov Substitution Principle.", "Discuss substitutability and inheritance correctness."),
  theory("OOPS", "medium", "Explain Dependency Inversion.", "Discuss depending on abstractions instead of concrete implementations."),
  theory("OOPS", "medium", "How would you design a notification system?", "Use interfaces and polymorphism for email, SMS, and push."),
  theory("OOPS", "medium", "Association vs aggregation vs composition", "Compare ownership strength and object lifecycles."),
  theory("OOPS", "medium", "When should composition be preferred over inheritance?", "Discuss flexibility, coupling, and behavior reuse."),
  theory("OOPS", "medium", "What is dependency injection?", "Explain injecting dependencies for loose coupling and testing."),
  theory("OOPS", "medium", "What is a design pattern?", "Explain reusable design solutions and context-aware use."),
  theory("OOPS", "medium", "How do access modifiers support encapsulation?", "Explain public, private, protected, and package access."),
  theory("OOPS", "hard", "Refactor a large payment processing class.", "Split validation, pricing, persistence, and external API responsibilities."),
  theory("OOPS", "hard", "Apply Strategy pattern to business rules.", "Replace large conditional logic with interchangeable strategies."),
  theory("OOPS", "hard", "Design an extensible interview evaluator.", "Use evaluator interfaces, rubrics, and topic-specific strategies."),
  theory("OOPS", "hard", "How can design patterns be overused?", "Discuss accidental complexity and premature abstraction."),
  theory("OOPS", "hard", "Design a parking lot system.", "Discuss entities, responsibilities, pricing, tickets, and extensibility."),
  theory("OOPS", "hard", "Design a library management system.", "Discuss books, copies, users, loans, reservations, and fines."),
  theory("OOPS", "hard", "Design a chess game using OOP.", "Discuss pieces, board, moves, rules, and extensibility."),
  theory("OOPS", "hard", "How would you identify low cohesion?", "Explain symptoms of classes doing too many unrelated things."),
  theory("OOPS", "hard", "How do you balance abstraction and simplicity?", "Discuss when abstraction helps and when it hurts."),
  theory("OOPS", "hard", "Design a plugin-based architecture.", "Discuss interfaces, lifecycle hooks, configuration, and isolation."),
];

const systemDesignQuestions = [
  theory("System Design", "easy", "What is scalability?", "Explain vertical and horizontal scaling with tradeoffs."),
  theory("System Design", "easy", "What is availability?", "Explain uptime, redundancy, and failure handling."),
  theory("System Design", "easy", "What is latency vs throughput?", "Compare response delay and system capacity."),
  theory("System Design", "easy", "What is caching?", "Explain cache hits, misses, TTL, and invalidation."),
  theory("System Design", "easy", "What is a database index?", "Explain read performance benefits and write overhead."),
  theory("System Design", "easy", "What is load balancing?", "Explain distributing traffic across servers."),
  theory("System Design", "easy", "What is a CDN?", "Explain edge caching and faster content delivery."),
  theory("System Design", "easy", "What is a message queue?", "Explain asynchronous processing and decoupling."),
  theory("System Design", "easy", "What is rate limiting?", "Explain protecting services from abuse and overload."),
  theory("System Design", "easy", "What is a single point of failure?", "Explain why redundancy matters."),
  theory("System Design", "medium", "Design a URL shortener.", "Cover APIs, storage, key generation, redirects, and analytics."),
  theory("System Design", "medium", "Design a chat application.", "Cover WebSockets, message storage, delivery, and presence."),
  theory("System Design", "medium", "Design a file upload service.", "Cover object storage, metadata, limits, and security."),
  theory("System Design", "medium", "Design a notification service.", "Cover channels, queues, retries, templates, and preferences."),
  theory("System Design", "medium", "Design a news feed.", "Cover fanout, ranking, caching, and pagination."),
  theory("System Design", "medium", "Design an API rate limiter.", "Compare token bucket, leaky bucket, and distributed counters."),
  theory("System Design", "medium", "Design a search autocomplete system.", "Cover tries, indexing, ranking, and caching."),
  theory("System Design", "medium", "Design a metrics dashboard.", "Cover ingestion, aggregation, storage, and querying."),
  theory("System Design", "medium", "Design a ride matching service.", "Cover location updates, matching, dispatch, and consistency."),
  theory("System Design", "medium", "Design an e-commerce order flow.", "Cover inventory, payments, orders, and transactional boundaries."),
  theory("System Design", "hard", "Design YouTube at a high level.", "Cover upload, transcoding, storage, CDN, recommendations, and scale."),
  theory("System Design", "hard", "Design Twitter/X timeline.", "Cover fanout, ranking, caching, writes, and celebrity users."),
  theory("System Design", "hard", "Design distributed logging.", "Cover ingestion, partitioning, retention, indexing, and querying."),
  theory("System Design", "hard", "Design a payment system.", "Cover idempotency, consistency, reconciliation, and failure recovery."),
  theory("System Design", "hard", "Design a distributed cache.", "Cover sharding, eviction, replication, and consistency."),
  theory("System Design", "hard", "Design a food delivery platform.", "Cover ordering, dispatch, tracking, payments, and notifications."),
  theory("System Design", "hard", "Design a collaborative document editor.", "Cover conflict resolution, real-time sync, persistence, and permissions."),
  theory("System Design", "hard", "Design a multi-region service.", "Cover replication, failover, latency, and consistency tradeoffs."),
  theory("System Design", "hard", "Design a fraud detection pipeline.", "Cover streaming ingestion, feature computation, scoring, and alerts."),
  theory("System Design", "hard", "Design a stock price alerting system.", "Cover ingestion, subscriptions, matching, scaling, and delivery guarantees."),
];

const dbmsQuestions = [
  theory("DBMS", "easy", "What is normalization?", "Explain reducing redundancy and improving consistency through normal forms."),
  theory("DBMS", "easy", "Primary key vs foreign key", "Compare uniqueness, identity, and referential integrity."),
  theory("DBMS", "easy", "What is a SQL JOIN?", "Explain combining related rows from multiple tables."),
  theory("DBMS", "easy", "DELETE vs TRUNCATE vs DROP", "Compare data removal, structure removal, and rollback behavior."),
  theory("DBMS", "easy", "WHERE vs HAVING", "Explain filtering rows before grouping vs groups after aggregation."),
  theory("DBMS", "easy", "What is a unique constraint?", "Explain uniqueness and how it differs from primary keys."),
  theory("DBMS", "easy", "What is a view?", "Explain virtual tables, abstraction, and security use cases."),
  theory("DBMS", "easy", "SQL vs NoSQL", "Compare schema, relationships, scaling, and use cases."),
  theory("DBMS", "easy", "What is a transaction?", "Explain grouping operations into an atomic unit of work."),
  theory("DBMS", "easy", "What are rows and columns?", "Explain relational table structure and records."),
  theory("DBMS", "medium", "What are ACID properties?", "Explain atomicity, consistency, isolation, and durability."),
  theory("DBMS", "medium", "How do indexes speed up queries?", "Discuss lookup performance, storage, and write overhead."),
  theory("DBMS", "medium", "Clustered vs non-clustered index", "Compare physical ordering and lookup behavior."),
  theory("DBMS", "medium", "What is transaction isolation?", "Explain dirty reads, non-repeatable reads, and phantom reads."),
  theory("DBMS", "medium", "What is the N+1 query problem?", "Explain repeated queries and how to solve them."),
  theory("DBMS", "medium", "How would you design an order schema?", "Discuss users, products, orders, order items, and payments."),
  theory("DBMS", "medium", "What is denormalization?", "Explain read performance benefits and consistency tradeoffs."),
  theory("DBMS", "medium", "Optimistic vs pessimistic locking", "Compare version checks and blocking locks."),
  theory("DBMS", "medium", "How would you paginate millions of rows?", "Compare offset and cursor pagination."),
  theory("DBMS", "medium", "What is a query execution plan?", "Explain scans, seeks, joins, and cost analysis."),
  theory("DBMS", "hard", "How would you debug a slow SQL query?", "Use query plans, indexes, joins, filters, and measurements."),
  theory("DBMS", "hard", "How would you design indexes for a dashboard?", "Discuss compound indexes, selectivity, and write overhead."),
  theory("DBMS", "hard", "What is database sharding?", "Explain shard keys, rebalancing, cross-shard queries, and tradeoffs."),
  theory("DBMS", "hard", "How do database deadlocks happen?", "Explain lock cycles, prevention, detection, and retries."),
  theory("DBMS", "hard", "Embedding vs referencing in MongoDB", "Compare access patterns, update frequency, and document limits."),
  theory("DBMS", "hard", "What are materialized views?", "Explain precomputed results, refresh strategies, and stale data."),
  theory("DBMS", "hard", "How would you handle high write throughput?", "Discuss batching, indexing, partitioning, and queues."),
  theory("DBMS", "hard", "How would you investigate sudden database latency?", "Check deployments, slow logs, locks, pools, and query plans."),
  theory("DBMS", "hard", "How do replication and consistency interact?", "Explain primary/replica reads, lag, and consistency expectations."),
  theory("DBMS", "hard", "How would you design audit logging in a database?", "Discuss immutable history, timestamps, actors, and querying."),
];

const allQuestions = [
  ...dsaQuestions,
  ...cnQuestions,
  ...oopsQuestions,
  ...systemDesignQuestions,
  ...dbmsQuestions,
];

const expectedCounts = {
  DSA: 50,
  CN: 30,
  OOPS: 30,
  "System Design": 30,
  DBMS: 30,
};

function assertQuestionCounts() {
  const counts = allQuestions.reduce((acc, question) => {
    acc[question.topic] = (acc[question.topic] || 0) + 1;
    return acc;
  }, {});

  Object.entries(expectedCounts).forEach(([topic, expected]) => {
    if (counts[topic] !== expected) {
      throw new Error(
        `Expected ${expected} ${topic} questions, found ${counts[topic] || 0}`
      );
    }
  });
}

async function seedQuestions() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error("MONGO_URI is not configured");
    }

    assertQuestionCounts();

    await mongoose.connect(process.env.MONGO_URI);

    await Question.deleteMany({
      topic: ["DSA", "CN", "OOPS", "System Design", "DBMS", "OS"],
    });
    await Question.insertMany(allQuestions);

    console.log(`Seeded ${allQuestions.length} questions successfully.`);
    process.exit(0);
  } catch (error) {
    console.error("Error seeding questions:", error.message);
    process.exit(1);
  }
}

seedQuestions();
