// Helper to generate unique IDs
const generateTaskId = (dayNum, taskIndex) => `day-${dayNum}-task-${taskIndex}`;

export const roadmapData = {
    months: [
        {
            id: "month-1",
            title: "Month 1 – DSA Foundations + LLD Basics",
            startDayNumber: 1,
            weeks: [
                {
                    title: "Week 1",
                    days: [
                        {
                            dayNumber: 1,
                            tags: ["Arrays", "LLD"],
                            tasks: [
                                { id: generateTaskId(1, 0), text: "DSA: Arrays (rotate, reverse, two-sum)", type: "DSA" },
                                { id: generateTaskId(1, 1), text: "LLD: OOP pillars overview", type: "LLD" },
                                { id: generateTaskId(1, 2), text: "Review: 10-min recap", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 2,
                            tags: ["Arrays", "LLD", "UML"],
                            tasks: [
                                { id: generateTaskId(2, 0), text: "DSA: Arrays (sliding window min/max, longest subarray sum=k)", type: "DSA" },
                                { id: generateTaskId(2, 1), text: "LLD: UML (class, sequence)", type: "LLD" },
                                { id: generateTaskId(2, 2), text: "Review: error log", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 3,
                            tags: ["Strings", "LLD", "SOLID"],
                            tasks: [
                                { id: generateTaskId(3, 0), text: "DSA: Strings (palindrome, valid anagram, longest substring no repeat)", type: "DSA" },
                                { id: generateTaskId(3, 1), text: "LLD: SOLID—SRP/OCP", type: "LLD" },
                                { id: generateTaskId(3, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 4,
                            tags: ["Strings", "LLD", "SOLID"],
                            tasks: [
                                { id: generateTaskId(4, 0), text: "DSA: Strings (KMP prefix table, substring search, count substrings)", type: "DSA" },
                                { id: generateTaskId(4, 1), text: "LLD: SOLID—LSP/ISP/DIP", type: "LLD" },
                                { id: generateTaskId(4, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 5,
                            tags: ["Linked List", "LLD"],
                            tasks: [
                                { id: generateTaskId(5, 0), text: "DSA: Linked List (reverse, cycle detect, merge two lists)", type: "DSA" },
                                { id: generateTaskId(5, 1), text: "LLD: Parking Lot—requirements + classes", type: "LLD" },
                                { id: generateTaskId(5, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 6,
                            tags: ["Linked List", "LLD"],
                            tasks: [
                                { id: generateTaskId(6, 0), text: "DSA: Linked List (intersection, remove nth from end, LRU concept)", type: "DSA" },
                                { id: generateTaskId(6, 1), text: "LLD: Parking Lot—sequence + edge cases", type: "LLD" },
                                { id: generateTaskId(6, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 7,
                            tags: ["Arrays", "Strings", "Linked List", "LLD"],
                            tasks: [
                                { id: generateTaskId(7, 0), text: "DSA: 5-mix quiz (arrays/strings/LL)", type: "DSA" },
                                { id: generateTaskId(7, 1), text: "LLD: Tic-Tac-Toe—model + win logic", type: "LLD" },
                                { id: generateTaskId(7, 2), text: "Review: weekly notes", type: "Review" }
                            ]
                        }
                    ]
                },
                {
                    title: "Week 2",
                    days: [
                        {
                            dayNumber: 8,
                            tags: ["Stack", "LLD", "Patterns"],
                            tasks: [
                                { id: generateTaskId(8, 0), text: "DSA: Stack (valid parentheses, min stack, next greater)", type: "DSA" },
                                { id: generateTaskId(8, 1), text: "LLD: Patterns—Singleton, Factory", type: "LLD" },
                                { id: generateTaskId(8, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 9,
                            tags: ["Stack", "LLD", "Patterns"],
                            tasks: [
                                { id: generateTaskId(9, 0), text: "DSA: Monotonic stack (stock span, daily temps, trapping rainwater)", type: "DSA" },
                                { id: generateTaskId(9, 1), text: "LLD: Observer pattern", type: "LLD" },
                                { id: generateTaskId(9, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 10,
                            tags: ["Queue", "LLD", "Patterns"],
                            tasks: [
                                { id: generateTaskId(10, 0), text: "DSA: Queue (circular queue, queue via stacks, BFS via queue warmup)", type: "DSA" },
                                { id: generateTaskId(10, 1), text: "LLD: Strategy pattern", type: "LLD" },
                                { id: generateTaskId(10, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 11,
                            tags: ["Hashing", "LLD", "Patterns"],
                            tasks: [
                                { id: generateTaskId(11, 0), text: "DSA: Hashing (subarray sum=K, group anagrams, two-sum variants)", type: "DSA" },
                                { id: generateTaskId(11, 1), text: "LLD: Factory + Strategy in code", type: "LLD" },
                                { id: generateTaskId(11, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 12,
                            tags: ["Hashing", "LLD", "UML"],
                            tasks: [
                                { id: generateTaskId(12, 0), text: "DSA: Hash map set ops (longest consecutive sequence, duplicates, freq maps)", type: "DSA" },
                                { id: generateTaskId(12, 1), text: "LLD: UML refresh", type: "LLD" },
                                { id: generateTaskId(12, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 13,
                            tags: ["Sorting", "Binary Search", "LLD"],
                            tasks: [
                                { id: generateTaskId(13, 0), text: "DSA: Sorting + Binary Search (lower/upper bound, first/last)", type: "DSA" },
                                { id: generateTaskId(13, 1), text: "LLD: Pattern recap", type: "LLD" },
                                { id: generateTaskId(13, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 14,
                            tags: ["DSA", "LLD"],
                            tasks: [
                                { id: generateTaskId(14, 0), text: "DSA: Mock (5 timed)", type: "DSA" },
                                { id: generateTaskId(14, 1), text: "LLD: Tic-Tac-Toe refinements (AI stub)", type: "LLD" },
                                { id: generateTaskId(14, 2), text: "Review: weekly gaps", type: "Review" }
                            ]
                        }
                    ]
                },
                {
                    title: "Week 3",
                    days: [
                        {
                            dayNumber: 15,
                            tags: ["Recursion", "LLD", "Patterns"],
                            tasks: [
                                { id: generateTaskId(15, 0), text: "DSA: Recursion basics (subset sum, factorial, power)", type: "DSA" },
                                { id: generateTaskId(15, 1), text: "LLD: Builder pattern", type: "LLD" },
                                { id: generateTaskId(15, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 16,
                            tags: ["Backtracking", "LLD"],
                            tasks: [
                                { id: generateTaskId(16, 0), text: "DSA: Backtracking (N-queens, permutations, Sudoku outline)", type: "DSA" },
                                { id: generateTaskId(16, 1), text: "LLD: Elevator—reqs + class design", type: "LLD" },
                                { id: generateTaskId(16, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 17,
                            tags: ["Binary Search", "LLD"],
                            tasks: [
                                { id: generateTaskId(17, 0), text: "DSA: Binary Search apps (peak element, rotated array)", type: "DSA" },
                                { id: generateTaskId(17, 1), text: "LLD: Elevator—state + commands", type: "LLD" },
                                { id: generateTaskId(17, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 18,
                            tags: ["Binary Search", "LLD", "OOP"],
                            tasks: [
                                { id: generateTaskId(18, 0), text: "DSA: Binary Search on answer (aggressive cows/ship capacity)", type: "DSA" },
                                { id: generateTaskId(18, 1), text: "LLD: OOP refactor", type: "LLD" },
                                { id: generateTaskId(18, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 19,
                            tags: ["Arrays", "Strings", "Linked List", "LLD"],
                            tasks: [
                                { id: generateTaskId(19, 0), text: "DSA: Mixed arrays/strings/LL (3)", type: "DSA" },
                                { id: generateTaskId(19, 1), text: "LLD: Library Mgmt—domain model", type: "LLD" },
                                { id: generateTaskId(19, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 20,
                            tags: ["DSA", "LLD"],
                            tasks: [
                                { id: generateTaskId(20, 0), text: "DSA: Timed 5", type: "DSA" },
                                { id: generateTaskId(20, 1), text: "LLD: Library—sequence + edge cases", type: "LLD" },
                                { id: generateTaskId(20, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 21,
                            tags: ["DSA", "LLD"],
                            tasks: [
                                { id: generateTaskId(21, 0), text: "DSA: Revisit weak problems", type: "DSA" },
                                { id: generateTaskId(21, 1), text: "LLD: Elevator vs Library trade-offs", type: "LLD" },
                                { id: generateTaskId(21, 2), text: "Review", type: "Review" }
                            ]
                        }
                    ]
                },
                {
                    title: "Week 4",
                    days: [
                        {
                            dayNumber: 22,
                            tags: ["Trees", "LLD"],
                            tasks: [
                                { id: generateTaskId(22, 0), text: "DSA: Trees (traversals: inorder/pre/post, level order)", type: "DSA" },
                                { id: generateTaskId(22, 1), text: "LLD: Cache—reqs (LRU/LFU)", type: "LLD" },
                                { id: generateTaskId(22, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 23,
                            tags: ["Trees", "BST", "LLD"],
                            tasks: [
                                { id: generateTaskId(23, 0), text: "DSA: BST (insert/search/validate)", type: "DSA" },
                                { id: generateTaskId(23, 1), text: "LLD: Cache—class design", type: "LLD" },
                                { id: generateTaskId(23, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 24,
                            tags: ["Trees", "LLD"],
                            tasks: [
                                { id: generateTaskId(24, 0), text: "DSA: Tree LCAs, path sum", type: "DSA" },
                                { id: generateTaskId(24, 1), text: "LLD: Implement LRU skeleton", type: "LLD" },
                                { id: generateTaskId(24, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 25,
                            tags: ["Trees", "LLD", "Patterns"],
                            tasks: [
                                { id: generateTaskId(25, 0), text: "DSA: Tree balance/diameter", type: "DSA" },
                                { id: generateTaskId(25, 1), text: "LLD: Integrate patterns into Parking Lot", type: "LLD" },
                                { id: generateTaskId(25, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 26,
                            tags: ["DSA", "Trees", "LLD"],
                            tasks: [
                                { id: generateTaskId(26, 0), text: "DSA: Mock 5 + Tree Qs", type: "DSA" },
                                { id: generateTaskId(26, 1), text: "LLD: Cache walkthrough", type: "LLD" },
                                { id: generateTaskId(26, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 27,
                            tags: ["DP", "LLD"],
                            tasks: [
                                { id: generateTaskId(27, 0), text: "DSA: DP intro (climb stairs, house robber, Fibonacci tab)", type: "DSA" },
                                { id: generateTaskId(27, 1), text: "LLD: Elevator/Library doc polish", type: "LLD" },
                                { id: generateTaskId(27, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 28,
                            tags: ["DP", "LLD"],
                            tasks: [
                                { id: generateTaskId(28, 0), text: "DSA: DP (unique paths, knapsack 0/1 intro)", type: "DSA" },
                                { id: generateTaskId(28, 1), text: "LLD: Weekly doc publish", type: "LLD" },
                                { id: generateTaskId(28, 2), text: "Review", type: "Review" }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            id: "month-2",
            title: "Month 2 – Advanced DSA + Deeper LLD",
            startDayNumber: 29,
            weeks: [
                {
                    title: "Week 5 (Trees deep dive)",
                    days: [
                        {
                            dayNumber: 29,
                            tags: ["Trees", "LLD"],
                            tasks: [
                                { id: generateTaskId(29, 0), text: "DSA: Binary tree recursion patterns (max depth, mirror, symmetric)", type: "DSA" },
                                { id: generateTaskId(29, 1), text: "LLD: Class design quality checklist", type: "LLD" },
                                { id: generateTaskId(29, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 30,
                            tags: ["Trees", "LLD"],
                            tasks: [
                                { id: generateTaskId(30, 0), text: "DSA: Tree views (left/right/top), boundary traversal", type: "DSA" },
                                { id: generateTaskId(30, 1), text: "LLD: Exceptions & errors strategy", type: "LLD" },
                                { id: generateTaskId(30, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 31,
                            tags: ["Trees", "LLD"],
                            tasks: [
                                { id: generateTaskId(31, 0), text: "DSA: Tree serialization/deserialization, flatten BT", type: "DSA" },
                                { id: generateTaskId(31, 1), text: "LLD: Logging & metrics basics", type: "LLD" },
                                { id: generateTaskId(31, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 32,
                            tags: ["Trees", "Trie", "LLD", "HLD"],
                            tasks: [
                                { id: generateTaskId(32, 0), text: "DSA: Trie (insert/search/prefix, word break assist)", type: "DSA" },
                                { id: generateTaskId(32, 1), text: "LLD: Rate limiter (token bucket) LLD", type: "LLD" },
                                { id: generateTaskId(32, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 33,
                            tags: ["Segment Tree", "Fenwick Tree", "LLD"],
                            tasks: [
                                { id: generateTaskId(33, 0), text: "DSA: Segment tree/Fenwick intro (range sum/min)", type: "DSA" },
                                { id: generateTaskId(33, 1), text: "LLD: Thread-safety basics, mutex", type: "LLD" },
                                { id: generateTaskId(33, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 34,
                            tags: ["Trees", "LLD"],
                            tasks: [
                                { id: generateTaskId(34, 0), text: "DSA: Mixed tree set (3–4)", type: "DSA" },
                                { id: generateTaskId(34, 1), text: "LLD: Producer–Consumer pseudocode", type: "LLD" },
                                { id: generateTaskId(34, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 35,
                            tags: ["DSA", "Trees", "Tries", "LLD"],
                            tasks: [
                                { id: generateTaskId(35, 0), text: "DSA: Timed 5 (trees+tries)", type: "DSA" },
                                { id: generateTaskId(35, 1), text: "LLD: Consolidate notes", type: "LLD" },
                                { id: generateTaskId(35, 2), text: "Review", type: "Review" }
                            ]
                        }
                    ]
                },
                {
                    title: "Week 6 (Heaps & PQ, Concurrency LLD)",
                    days: [
                        {
                            dayNumber: 36,
                            tags: ["Heaps", "PQ", "LLD"],
                            tasks: [
                                { id: generateTaskId(36, 0), text: "DSA: Heaps (k largest, k closest points)", type: "DSA" },
                                { id: generateTaskId(36, 1), text: "LLD: In-memory Message Queue LLD—reqs", type: "LLD" },
                                { id: generateTaskId(36, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 37,
                            tags: ["Heaps", "PQ", "LLD"],
                            tasks: [
                                { id: generateTaskId(37, 0), text: "DSA: Heap merge k lists, top-k frequent", type: "DSA" },
                                { id: generateTaskId(37, 1), text: "LLD: MQ design—classes & sequence", type: "LLD" },
                                { id: generateTaskId(37, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 38,
                            tags: ["PQ", "LLD"],
                            tasks: [
                                { id: generateTaskId(38, 0), text: "DSA: Priority queue schedules (task scheduler, reorg string)", type: "DSA" },
                                { id: generateTaskId(38, 1), text: "LLD: MQ back-pressure & retries", type: "LLD" },
                                { id: generateTaskId(38, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 39,
                            tags: ["Heaps", "Sliding Window", "LLD"],
                            tasks: [
                                { id: generateTaskId(39, 0), text: "DSA: Two-heap median stream, sliding window median", type: "DSA" },
                                { id: generateTaskId(39, 1), text: "LLD: Thread pools basics", type: "LLD" },
                                { id: generateTaskId(39, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 40,
                            tags: ["DSU", "Union-Find", "LLD"],
                            tasks: [
                                { id: generateTaskId(40, 0), text: "DSA: Disjoint Set Union (union-find, components)", type: "DSA" },
                                { id: generateTaskId(40, 1), text: "LLD: Cache concurrency (LRU thread-safe)", type: "LLD" },
                                { id: generateTaskId(40, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 41,
                            tags: ["Heaps", "DSU", "LLD"],
                            tasks: [
                                { id: generateTaskId(41, 0), text: "DSA: Mixed heap/DSU (3–4)", type: "DSA" },
                                { id: generateTaskId(41, 1), text: "LLD: UML updates + tests plan", type: "LLD" },
                                { id: generateTaskId(41, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 42,
                            tags: ["DSA", "LLD"],
                            tasks: [
                                { id: generateTaskId(42, 0), text: "DSA: Timed 5", type: "DSA" },
                                { id: generateTaskId(42, 1), text: "LLD: MQ doc polish", type: "LLD" },
                                { id: generateTaskId(42, 2), text: "Review", type: "Review" }
                            ]
                        }
                    ]
                },
                {
                    title: "Week 7 (Graphs I)",
                    days: [
                        {
                            dayNumber: 43,
                            tags: ["Graphs", "BFS", "DFS", "LLD"],
                            tasks: [
                                { id: generateTaskId(43, 0), text: "DSA: Graph reps + BFS/DFS traversal patterns", type: "DSA" },
                                { id: generateTaskId(43, 1), text: "LLD: Social feed LLD—reqs & data model", type: "LLD" },
                                { id: generateTaskId(43, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 44,
                            tags: ["Graphs", "LLD"],
                            tasks: [
                                { id: generateTaskId(44, 0), text: "DSA: Cycle detection (directed/undirected), topological sort (Kahn/DFS)", type: "DSA" },
                                { id: generateTaskId(44, 1), text: "LLD: Feed ranking strategy", type: "LLD" },
                                { id: generateTaskId(44, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 45,
                            tags: ["Graphs", "Dijkstra", "LLD"],
                            tasks: [
                                { id: generateTaskId(45, 0), text: "DSA: Shortest paths (Dijkstra basics)", type: "DSA" },
                                { id: generateTaskId(45, 1), text: "LLD: Notifications LLD (fanout)", type: "LLD" },
                                { id: generateTaskId(45, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 46,
                            tags: ["Graphs", "BFS", "LLD"],
                            tasks: [
                                { id: generateTaskId(46, 0), text: "DSA: BFS on grid (islands, rotten oranges)", type: "DSA" },
                                { id: generateTaskId(46, 1), text: "LLD: Idempotency & retries", type: "LLD" },
                                { id: generateTaskId(46, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 47,
                            tags: ["Graphs", "MST", "Kruskal", "Prim", "LLD"],
                            tasks: [
                                { id: generateTaskId(47, 0), text: "DSA: MST (Kruskal/Prim)", type: "DSA" },
                                { id: generateTaskId(47, 1), text: "LLD: Pagination & cursors", type: "LLD" },
                                { id: generateTaskId(47, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 48,
                            tags: ["Graphs", "DSA", "LLD"],
                            tasks: [
                                { id: generateTaskId(48, 0), text: "DSA: Graph practice set (3–4)", type: "DSA" },
                                { id: generateTaskId(48, 1), text: "LLD: Document feed tradeoffs", type: "LLD" },
                                { id: generateTaskId(48, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 49,
                            tags: ["DSA", "LLD"],
                            tasks: [
                                { id: generateTaskId(49, 0), text: "DSA: Mock 5", type: "DSA" },
                                { id: generateTaskId(49, 1), text: "LLD: Weekly consolidation", type: "LLD" },
                                { id: generateTaskId(49, 2), text: "Review", type: "Review" }
                            ]
                        }
                    ]
                },
                {
                    title: "Week 8 (DP Advanced)",
                    days: [
                        {
                            dayNumber: 50,
                            tags: ["DP", "Knapsack", "LLD"],
                            tasks: [
                                { id: generateTaskId(50, 0), text: "DSA: DP—knapsack 0/1 patterns (subset sum, partition equal)", type: "DSA" },
                                { id: generateTaskId(50, 1), text: "LLD: Food Delivery LLD—reqs", type: "LLD" },
                                { id: generateTaskId(50, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 51,
                            tags: ["DP", "LLD"],
                            tasks: [
                                { id: generateTaskId(51, 0), text: "DSA: DP—unbounded knapsack/coin change", type: "DSA" },
                                { id: generateTaskId(51, 1), text: "LLD: Food Delivery—entities (Restaurant, Order, Driver)", type: "LLD" },
                                { id: generateTaskId(51, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 52,
                            tags: ["DP", "LIS", "LLD"],
                            tasks: [
                                { id: generateTaskId(52, 0), text: "DSA: DP—LIS/variants (patience method concept)", type: "DSA" },
                                { id: generateTaskId(52, 1), text: "LLD: Matching & ETA basics", type: "LLD" },
                                { id: generateTaskId(52, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 53,
                            tags: ["DP", "LLD"],
                            tasks: [
                                { id: generateTaskId(53, 0), text: "DSA: DP—edit distance, min insertions/deletions", type: "DSA" },
                                { id: generateTaskId(53, 1), text: "LLD: Concurrency points & saga outline", type: "LLD" },
                                { id: generateTaskId(53, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 54,
                            tags: ["DP", "Strings", "LCS", "LLD"],
                            tasks: [
                                { id: generateTaskId(54, 0), text: "DSA: DP on strings (LCS, palindrome partitioning)", type: "DSA" },
                                { id: generateTaskId(54, 1), text: "LLD: Service boundaries", type: "LLD" },
                                { id: generateTaskId(54, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 55,
                            tags: ["DP", "DSA", "LLD"],
                            tasks: [
                                { id: generateTaskId(55, 0), text: "DSA: Mixed DP set (3–4)", type: "DSA" },
                                { id: generateTaskId(55, 1), text: "LLD: Write final LLD doc", type: "LLD" },
                                { id: generateTaskId(55, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 56,
                            tags: ["DP", "DSA", "LLD"],
                            tasks: [
                                { id: generateTaskId(56, 0), text: "DSA: Timed 5 (DP heavy)", type: "DSA" },
                                { id: generateTaskId(56, 1), text: "LLD: Week retro", type: "LLD" },
                                { id: generateTaskId(56, 2), text: "Review", type: "Review" }
                            ]
                        }
                    ]
                }
            ]
        },
        {
            id: "month-3",
            title: "Month 3 – Interview Sims + HLD Foundations",
            startDayNumber: 57,
            weeks: [
                {
                    title: "Week 9 (HLD Core I)",
                    days: [
                        {
                            dayNumber: 57,
                            tags: ["Graphs", "DP", "DSA", "HLD"],
                            tasks: [
                                { id: generateTaskId(57, 0), text: "DSA: Mixed graphs/DP (3)", type: "DSA" },
                                { id: generateTaskId(57, 1), text: "HLD: CAP theorem, consistency models", type: "HLD" },
                                { id: generateTaskId(57, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 58,
                            tags: ["Arrays", "Trees", "DSA", "HLD"],
                            tasks: [
                                { id: generateTaskId(58, 0), text: "DSA: Mixed arrays/trees (3)", type: "DSA" },
                                { id: generateTaskId(58, 1), text: "HLD: Latency/throughput/availability SLOs", type: "HLD" },
                                { id: generateTaskId(58, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 59,
                            tags: ["Strings", "Heap", "DSA", "HLD"],
                            tasks: [
                                { id: generateTaskId(59, 0), text: "DSA: Mixed strings/heap (3)", type: "DSA" },
                                { id: generateTaskId(59, 1), text: "HLD: SQL vs NoSQL, sharding vs replication", type: "HLD" },
                                { id: generateTaskId(59, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 60,
                            tags: ["DSA", "HLD", "Caching"],
                            tasks: [
                                { id: generateTaskId(60, 0), text: "DSA: Timed 5", type: "DSA" },
                                { id: generateTaskId(60, 1), text: "HLD: Caching (TTL, write-through/back; Redis basics)", type: "HLD" },
                                { id: generateTaskId(60, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 61,
                            tags: ["DSA", "HLD", "Load Balancers"],
                            tasks: [
                                { id: generateTaskId(61, 0), text: "DSA: Mixed (weak spots)", type: "DSA" },
                                { id: generateTaskId(61, 1), text: "HLD: Load balancers (L4/L7), sticky sessions, health checks", type: "HLD" },
                                { id: generateTaskId(61, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 62,
                            tags: ["DSA", "Binary Search", "HLD", "Message Queues"],
                            tasks: [
                                { id: generateTaskId(62, 0), text: "DSA: Mixed (binary search on answer)", type: "DSA" },
                                { id: generateTaskId(62, 1), text: "HLD: Message queues (Kafka/SQS), at-least/at-most/exactly once", type: "HLD" },
                                { id: generateTaskId(62, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 63,
                            tags: ["DSA", "HLD", "Mock Interview"],
                            tasks: [
                                { id: generateTaskId(63, 0), text: "DSA: Mock interview #1 (DSA 45–60m)", type: "DSA" },
                                { id: generateTaskId(63, 1), text: "HLD: Quick debrief", type: "HLD" },
                                { id: generateTaskId(63, 2), text: "Review", type: "Review" }
                            ]
                        }
                    ]
                },
                {
                    title: "Week 10 (HLD Core II + Case Studies I)",
                    days: [
                        {
                            dayNumber: 64,
                            tags: ["DSA", "HLD", "URL Shortener"],
                            tasks: [
                                { id: generateTaskId(64, 0), text: "DSA: Mixed (3–4)", type: "DSA" },
                                { id: generateTaskId(64, 1), text: "HLD: URL Shortener—requirements & APIs", type: "HLD" },
                                { id: generateTaskId(64, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 65,
                            tags: ["Graphs", "Tries", "DSA", "HLD", "URL Shortener"],
                            tasks: [
                                { id: generateTaskId(65, 0), text: "DSA: Mixed (graphs/tries)", type: "DSA" },
                                { id: generateTaskId(65, 1), text: "HLD: URL Shortener—db schema, hash/collision, rate limit", type: "HLD" },
                                { id: generateTaskId(65, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 66,
                            tags: ["Trees", "DSA", "HLD", "URL Shortener", "Caching"],
                            tasks: [
                                { id: generateTaskId(66, 0), text: "DSA: Mixed (trees)", type: "DSA" },
                                { id: generateTaskId(66, 1), text: "HLD: URL Shortener—caching, read/write path, HA", type: "HLD" },
                                { id: generateTaskId(66, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 67,
                            tags: ["DSA", "HLD", "Chat App"],
                            tasks: [
                                { id: generateTaskId(67, 0), text: "DSA: Timed 5", type: "DSA" },
                                { id: generateTaskId(67, 1), text: "HLD: Chat App—functional reqs (1:1, typing, delivery)", type: "HLD" },
                                { id: generateTaskId(67, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 68,
                            tags: ["DP", "DSA", "HLD", "Chat App"],
                            tasks: [
                                { id: generateTaskId(68, 0), text: "DSA: Mixed (DP)", type: "DSA" },
                                { id: generateTaskId(68, 1), text: "HLD: Chat App—WebSocket vs long polling, presence, fanout", type: "HLD" },
                                { id: generateTaskId(68, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 69,
                            tags: ["Arrays", "Strings", "DSA", "HLD", "Chat App"],
                            tasks: [
                                { id: generateTaskId(69, 0), text: "DSA: Mixed (arrays/strings)", type: "DSA" },
                                { id: generateTaskId(69, 1), text: "HLD: Chat App—storage (message, index), scale calc", type: "HLD" },
                                { id: generateTaskId(69, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 70,
                            tags: ["DSA", "HLD", "Mock Interview"],
                            tasks: [
                                { id: generateTaskId(70, 0), text: "DSA: Mock interview #2 (DSA)", type: "DSA" },
                                { id: generateTaskId(70, 1), text: "HLD: Debrief", type: "HLD" },
                                { id: generateTaskId(70, 2), text: "Review", type: "Review" }
                            ]
                        }
                    ]
                },
                {
                    title: "Week 11 (Case Studies II + Ops)",
                    days: [
                        {
                            dayNumber: 71,
                            tags: ["DSA", "HLD", "News Feed"],
                            tasks: [
                                { id: generateTaskId(71, 0), text: "DSA: Mixed (3–4)", type: "DSA" },
                                { id: generateTaskId(71, 1), text: "HLD: News Feed—pull vs push, ranking, denorm", type: "HLD" },
                                { id: generateTaskId(71, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 72,
                            tags: ["Graphs", "DSA", "HLD", "File Storage"],
                            tasks: [
                                { id: generateTaskId(72, 0), text: "DSA: Mixed (graphs)", type: "DSA" },
                                { id: generateTaskId(72, 1), text: "HLD: File Storage (Dropbox-like)—chunks, metadata, consistency", type: "HLD" },
                                { id: generateTaskId(72, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 73,
                            tags: ["Heap", "Binary Search", "DSA", "HLD", "Rate Limiter"],
                            tasks: [
                                { id: generateTaskId(73, 0), text: "DSA: Mixed (heap/BS)", type: "DSA" },
                                { id: generateTaskId(73, 1), text: "HLD: Rate Limiter—leaky/token bucket distributed", type: "HLD" },
                                { id: generateTaskId(73, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 74,
                            tags: ["DSA", "HLD", "Search"],
                            tasks: [
                                { id: generateTaskId(74, 0), text: "DSA: Timed 5", type: "DSA" },
                                { id: generateTaskId(74, 1), text: "HLD: Search autosuggest—tries, prefix index, cache", type: "HLD" },
                                { id: generateTaskId(74, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 75,
                            tags: ["Trees", "Trie", "DSA", "HLD", "Analytics"],
                            tasks: [
                                { id: generateTaskId(75, 0), text: "DSA: Mixed (trees/trie)", type: "DSA" },
                                { id: generateTaskId(75, 1), text: "HLD: Analytics pipeline—events, stream→OLAP (batch vs stream)", type: "HLD" },
                                { id: generateTaskId(75, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 76,
                            tags: ["DP", "Graphs", "DSA", "HLD", "Observability"],
                            tasks: [
                                { id: generateTaskId(76, 0), text: "DSA: Mixed (DP/graphs)", type: "DSA" },
                                { id: generateTaskId(76, 1), text: "HLD: Observability (logs/metrics/traces), dashboards", type: "HLD" },
                                { id: generateTaskId(76, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 77,
                            tags: ["DSA", "HLD", "Mock Interview"],
                            tasks: [
                                { id: generateTaskId(77, 0), text: "DSA: Mock interview #3 (Design-focused)", type: "DSA" },
                                { id: generateTaskId(77, 1), text: "HLD: Debrief", type: "HLD" },
                                { id: generateTaskId(77, 2), text: "Review", type: "Review" }
                            ]
                        }
                    ]
                },
                {
                    title: "Week 12 (Polish + Full Simulations)",
                    days: [
                        {
                            dayNumber: 78,
                            tags: ["DSA", "HLD"],
                            tasks: [
                                { id: generateTaskId(78, 0), text: "DSA: “Weakest topics” blitz (3–4)", type: "DSA" },
                                { id: generateTaskId(78, 1), text: "HLD: Pick 1 case & whiteboard in 45m", type: "HLD" },
                                { id: generateTaskId(78, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 79,
                            tags: ["DSA", "HLD"],
                            tasks: [
                                { id: generateTaskId(79, 0), text: "DSA: Contest or timed set (90m)", type: "DSA" },
                                { id: generateTaskId(79, 1), text: "HLD: Review caching/LB/queues cheat-sheet", type: "HLD" },
                                { id: generateTaskId(79, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 80,
                            tags: ["DSA", "Binary Search", "Greedy", "HLD"],
                            tasks: [
                                { id: generateTaskId(80, 0), text: "DSA: Mixed (binary search on answer/greedy)", type: "DSA" },
                                { id: generateTaskId(80, 1), text: "HLD: Pick 2nd case (URL Shortener/chat) in 45m", type: "HLD" },
                                { id: generateTaskId(80, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 81,
                            tags: ["DSA", "HLD", "Mock Interview"],
                            tasks: [
                                { id: generateTaskId(81, 0), text: "DSA: Full mock (DSA 45m) + self-grading", type: "DSA" },
                                { id: generateTaskId(81, 1), text: "HLD: ops/runbook notes", type: "HLD" },
                                { id: generateTaskId(81, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 82,
                            tags: ["DSA", "HLD"],
                            tasks: [
                                { id: generateTaskId(82, 0), text: "DSA: Light practice & spaced repetition", type: "DSA" },
                                { id: generateTaskId(82, 1), text: "HLD: Final case (news feed)", type: "HLD" },
                                { id: generateTaskId(82, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 83,
                            tags: ["DSA", "HLD"],
                            tasks: [
                                { id: generateTaskId(83, 0), text: "DSA: Final timed 5", type: "DSA" },
                                { id: generateTaskId(83, 1), text: "HLD: Consolidate “System Design One-Pager”s (4)", type: "HLD" },
                                { id: generateTaskId(83, 2), text: "Review", type: "Review" }
                            ]
                        },
                        {
                            dayNumber: 84,
                            tags: ["DSA", "HLD", "Mock Interview"],
                            tasks: [
                                { id: generateTaskId(84, 0), text: "DSA: Rest/light review", type: "DSA" },
                                { id: generateTaskId(84, 1), text: "HLD: Mock interview #4 (end-to-end: requirements→capacity→API→data→component→bottlenecks→tradeoffs)", type: "HLD" },
                                { id: generateTaskId(84, 2), text: "Review: final gaps", type: "Review" }
                            ]
                        }
                    ]
                }
            ]
        }
    ]
};
