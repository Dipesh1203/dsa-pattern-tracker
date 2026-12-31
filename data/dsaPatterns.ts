import type { Difficulty, Pattern, Problem } from './types';

const p = (
  id: string,
  title: string,
  difficulty: Difficulty,
  slug: string,
  platform: 'LeetCode' | 'GFG' = 'LeetCode'
): Problem => ({
  id,
  title,
  difficulty,
  platform,
  url:
    platform === 'LeetCode'
      ? `https://leetcode.com/problems/${slug}/`
      : `https://www.geeksforgeeks.org/problems/${slug}/`,
});

const cf = (
  id: string,
  title: string,
  difficulty: Difficulty,
  contest: number,
  index: string
): Problem => ({
  id,
  title,
  difficulty,
  platform: 'Codeforces',
  url: `https://codeforces.com/problemset/problem/${contest}/${index}`,
});

export const dsaPatterns: Pattern[] = [
  { id: 'arrays', name: 'Array & Hashing', group: 'Foundations', description: 'Frequency maps, prefix/suffix logic, in-place array manipulation.', problems: [p('a1', 'Two Sum', 'Easy', 'two-sum'), p('a2', 'Contains Duplicate', 'Easy', 'contains-duplicate'), p('a3', 'Product of Array Except Self', 'Medium', 'product-of-array-except-self'), p('a4', 'Valid Anagram', 'Easy', 'valid-anagram'), p('a5', 'Group Anagrams', 'Medium', 'group-anagrams'), p('a6', 'Top K Frequent Elements', 'Medium', 'top-k-frequent-elements'), p('a7', 'Longest Consecutive Sequence', 'Medium', 'longest-consecutive-sequence'), p('a8', 'Subarray Sum Equals K', 'Medium', 'subarray-sum-equals-k')] },
  { id: 'two-pointers', name: 'Two Pointers', group: 'Foundations', description: 'Converging pointers, partitioning, and in-place scans.', problems: [p('tp1', 'Valid Palindrome', 'Easy', 'valid-palindrome'), p('tp2', 'Two Sum II', 'Medium', 'two-sum-ii-input-array-is-sorted'), p('tp3', '3Sum', 'Medium', '3sum'), p('tp4', 'Container With Most Water', 'Medium', 'container-with-most-water'), p('tp5', 'Trapping Rain Water', 'Hard', 'trapping-rain-water'), p('tp6', 'Sort Colors', 'Medium', 'sort-colors')] },
  { id: 'sliding', name: 'Sliding Window', group: 'Foundations', description: 'Maintain a moving range with fixed or variable window constraints.', problems: [p('sw1', 'Best Time to Buy and Sell Stock', 'Easy', 'best-time-to-buy-and-sell-stock'), p('sw2', 'Longest Substring Without Repeating Characters', 'Medium', 'longest-substring-without-repeating-characters'), p('sw3', 'Longest Repeating Character Replacement', 'Medium', 'longest-repeating-character-replacement'), p('sw4', 'Permutation in String', 'Medium', 'permutation-in-string'), p('sw5', 'Minimum Window Substring', 'Hard', 'minimum-window-substring'), p('sw6', 'Sliding Window Maximum', 'Hard', 'sliding-window-maximum')] },
  { id: 'binary-search', name: 'Binary Search', group: 'Foundations', description: 'Search sorted spaces and binary-search the answer/monotonic predicate.', problems: [p('bs1', 'Binary Search', 'Easy', 'binary-search'), p('bs2', 'Search in Rotated Sorted Array', 'Medium', 'search-in-rotated-sorted-array'), p('bs3', 'Find Minimum in Rotated Sorted Array', 'Medium', 'find-minimum-in-rotated-sorted-array'), p('bs4', 'Search a 2D Matrix', 'Medium', 'search-a-2d-matrix'), p('bs5', 'Koko Eating Bananas', 'Medium', 'koko-eating-bananas'), p('bs6', 'Median of Two Sorted Arrays', 'Hard', 'median-of-two-sorted-arrays')] },
  { id: 'stack', name: 'Stack & Monotonic Stack', group: 'Linear Data Structures', description: 'LIFO processing, next greater/smaller, and expression parsing.', problems: [p('st1', 'Valid Parentheses', 'Easy', 'valid-parentheses'), p('st2', 'Min Stack', 'Medium', 'min-stack'), p('st3', 'Daily Temperatures', 'Medium', 'daily-temperatures'), p('st4', 'Next Greater Element II', 'Medium', 'next-greater-element-ii'), p('st5', 'Largest Rectangle in Histogram', 'Hard', 'largest-rectangle-in-histogram'), p('st6', 'Car Fleet', 'Medium', 'car-fleet')] },
  { id: 'linked-list', name: 'Linked List', group: 'Linear Data Structures', description: 'Pointer rewiring, fast/slow pointers, and list transformations.', problems: [p('ll1', 'Reverse Linked List', 'Easy', 'reverse-linked-list'), p('ll2', 'Merge Two Sorted Lists', 'Easy', 'merge-two-sorted-lists'), p('ll3', 'Linked List Cycle', 'Easy', 'linked-list-cycle'), p('ll4', 'Remove Nth Node From End', 'Medium', 'remove-nth-node-from-end-of-list'), p('ll5', 'Reorder List', 'Medium', 'reorder-list'), p('ll6', 'Merge k Sorted Lists', 'Hard', 'merge-k-sorted-lists')] },
  { id: 'trees', name: 'Trees & BST', group: 'Trees & Graphs', description: 'DFS, BFS, recursion, BST invariants, and tree construction.', problems: [p('tr1', 'Maximum Depth of Binary Tree', 'Easy', 'maximum-depth-of-binary-tree'), p('tr2', 'Invert Binary Tree', 'Easy', 'invert-binary-tree'), p('tr3', 'Binary Tree Level Order Traversal', 'Medium', 'binary-tree-level-order-traversal'), p('tr4', 'Validate Binary Search Tree', 'Medium', 'validate-binary-search-tree'), p('tr5', 'Lowest Common Ancestor of a BST', 'Medium', 'lowest-common-ancestor-of-a-binary-search-tree'), p('tr6', 'Construct Binary Tree from Preorder and Inorder', 'Medium', 'construct-binary-tree-from-preorder-and-inorder-traversal'), p('tr7', 'Binary Tree Maximum Path Sum', 'Hard', 'binary-tree-maximum-path-sum'), p('tr8', 'Serialize and Deserialize Binary Tree', 'Hard', 'serialize-and-deserialize-binary-tree')] },
  { id: 'heap', name: 'Heap & Priority Queue', group: 'Linear Data Structures', description: 'Top-K, streaming order statistics, and greedy scheduling.', problems: [p('h1', 'Kth Largest Element in an Array', 'Medium', 'kth-largest-element-in-an-array'), p('h2', 'Last Stone Weight', 'Easy', 'last-stone-weight'), p('h3', 'K Closest Points to Origin', 'Medium', 'k-closest-points-to-origin'), p('h4', 'Task Scheduler', 'Medium', 'task-scheduler'), p('h5', 'Find Median from Data Stream', 'Hard', 'find-median-from-data-stream')] },
  { id: 'backtracking', name: 'Backtracking', group: 'Recursion & DP', description: 'Choose, explore, undo; permutations, combinations, and constraints.', problems: [p('bt1', 'Subsets', 'Medium', 'subsets'), p('bt2', 'Combination Sum', 'Medium', 'combination-sum'), p('bt3', 'Permutations', 'Medium', 'permutations'), p('bt4', 'Word Search', 'Medium', 'word-search'), p('bt5', 'Palindrome Partitioning', 'Medium', 'palindrome-partitioning'), p('bt6', 'N-Queens', 'Hard', 'n-queens')] },
  { id: 'dp1d', name: '1D Dynamic Programming', group: 'Recursion & DP', description: 'State, transition, base case, and optimized rolling memory.', problems: [p('d1', 'Climbing Stairs', 'Easy', 'climbing-stairs'), p('d2', 'House Robber', 'Medium', 'house-robber'), p('d3', 'House Robber II', 'Medium', 'house-robber-ii'), p('d4', 'Coin Change', 'Medium', 'coin-change'), p('d5', 'Longest Increasing Subsequence', 'Medium', 'longest-increasing-subsequence'), p('d6', 'Word Break', 'Medium', 'word-break'), p('d7', 'Decode Ways', 'Medium', 'decode-ways')] },
  { id: 'dp2d', name: '2D DP & Knapsack', group: 'Recursion & DP', description: 'Grid states, subsequence DP, knapsack and interval transitions.', problems: [p('d21', 'Unique Paths', 'Medium', 'unique-paths'), p('d22', 'Longest Common Subsequence', 'Medium', 'longest-common-subsequence'), p('d23', 'Partition Equal Subset Sum', 'Medium', 'partition-equal-subset-sum'), p('d24', 'Target Sum', 'Medium', 'target-sum'), p('d25', 'Edit Distance', 'Medium', 'edit-distance'), p('d26', 'Burst Balloons', 'Hard', 'burst-balloons')] },
  { id: 'graphs', name: 'Graph Traversal', group: 'Trees & Graphs', description: 'BFS/DFS, components, matrix traversal, and graph modelling.', problems: [p('g1', 'Number of Islands', 'Medium', 'number-of-islands'), p('g2', 'Max Area of Island', 'Medium', 'max-area-of-island'), p('g3', 'Clone Graph', 'Medium', 'clone-graph'), p('g4', 'Rotting Oranges', 'Medium', 'rotting-oranges'), p('g5', 'Pacific Atlantic Water Flow', 'Medium', 'pacific-atlantic-water-flow'), p('g6', 'Surrounded Regions', 'Medium', 'surrounded-regions')] },
  { id: 'graph-advanced', name: 'Topological Sort & DSU', group: 'Trees & Graphs', description: 'Directed dependencies, cycle detection, union-find and MST.', problems: [p('ga1', 'Course Schedule', 'Medium', 'course-schedule'), p('ga2', 'Course Schedule II', 'Medium', 'course-schedule-ii'), p('ga3', 'Redundant Connection', 'Medium', 'redundant-connection'), p('ga4', 'Network Delay Time', 'Medium', 'network-delay-time'), p('ga5', 'Min Cost to Connect All Points', 'Medium', 'min-cost-to-connect-all-points'), p('ga6', 'Cheapest Flights Within K Stops', 'Medium', 'cheapest-flights-within-k-stops')] },
  { id: 'greedy', name: 'Greedy', group: 'Problem Solving', description: 'Local choices, sorting, intervals, and exchange arguments.', problems: [p('gr1', 'Jump Game', 'Medium', 'jump-game'), p('gr2', 'Gas Station', 'Medium', 'gas-station'), p('gr3', 'Hand of Straights', 'Medium', 'hand-of-straights'), p('gr4', 'Merge Intervals', 'Medium', 'merge-intervals'), p('gr5', 'Non-overlapping Intervals', 'Medium', 'non-overlapping-intervals'), p('gr6', 'Minimum Number of Arrows to Burst Balloons', 'Medium', 'minimum-number-of-arrows-to-burst-balloons')] },
  { id: 'intervals', name: 'Intervals', group: 'Problem Solving', description: 'Sort by endpoints, merge, sweep line, and scheduling.', problems: [p('i1', 'Insert Interval', 'Medium', 'insert-interval'), p('i2', 'Merge Intervals', 'Medium', 'merge-intervals'), p('i3', 'Meeting Rooms II', 'Medium', 'meeting-rooms-ii', 'GFG'), p('i4', 'Employee Free Time', 'Hard', 'employee-free-time'), p('i5', 'Minimum Interval to Include Each Query', 'Hard', 'minimum-interval-to-include-each-query')] },
  { id: 'trie', name: 'Trie', group: 'Specialized Structures', description: 'Prefix trees for dictionary lookup and prefix search.', problems: [p('ti1', 'Implement Trie', 'Medium', 'implement-trie-prefix-tree'), p('ti2', 'Design Add and Search Words Data Structure', 'Medium', 'design-add-and-search-words-data-structure'), p('ti3', 'Word Search II', 'Hard', 'word-search-ii')] },
  { id: 'bit', name: 'Bit Manipulation', group: 'Specialized Structures', description: 'XOR properties, masks, shifts, and bit counting.', problems: [p('b1', 'Single Number', 'Easy', 'single-number'), p('b2', 'Number of 1 Bits', 'Easy', 'number-of-1-bits'), p('b3', 'Counting Bits', 'Easy', 'counting-bits'), p('b4', 'Reverse Bits', 'Easy', 'reverse-bits'), p('b5', 'Missing Number', 'Easy', 'missing-number'), p('b6', 'Sum of Two Integers', 'Medium', 'sum-of-two-integers')] },
  { id: 'math', name: 'Math & Geometry', group: 'Specialized Structures', description: 'Number theory, coordinate transforms, and mathematical observations.', problems: [p('m1', 'Rotate Image', 'Medium', 'rotate-image'), p('m2', 'Spiral Matrix', 'Medium', 'spiral-matrix'), p('m3', 'Happy Number', 'Easy', 'happy-number'), p('m4', 'Pow(x, n)', 'Medium', 'powx-n'), p('m5', 'Multiply Strings', 'Medium', 'multiply-strings')] },
  { id: 'advanced', name: 'Advanced Patterns', group: 'Specialized Structures', description: 'Range queries, prefix trees, and less frequent interview techniques.', problems: [p('ad1', 'LRU Cache', 'Medium', 'lru-cache'), p('ad2', 'LFU Cache', 'Hard', 'lfu-cache'), p('ad3', 'Find the Duplicate Number', 'Medium', 'find-the-duplicate-number'), p('ad4', 'Reverse Pairs', 'Hard', 'reverse-pairs'), p('ad5', 'Count of Smaller Numbers After Self', 'Hard', 'count-of-smaller-numbers-after-self')] },
  { id: 'prefix-difference', name: 'Prefix Sums & Difference Arrays', group: 'Competitive Programming', description: 'Answer range-sum queries and apply many range updates efficiently.', problems: [cf('cp1', "Kuriyama Mirai's Stones", 'Easy', 433, 'B'), cf('cp2', 'Greg and Array', 'Medium', 295, 'A')] },
  { id: 'range-queries', name: 'Fenwick & Segment Trees', group: 'Competitive Programming', description: 'Support range queries and point updates with logarithmic data structures.', problems: [p('cp3', 'Range Sum Query - Mutable', 'Medium', 'range-sum-query-mutable'), cf('cp4', 'Xenia and Bit Operations', 'Medium', 339, 'D')] },
  { id: 'tree-ancestors', name: 'LCA & Binary Lifting', group: 'Competitive Programming', description: 'Jump to ancestors and process repeated path or ancestry queries.', problems: [p('cp5', 'Kth Ancestor of a Tree Node', 'Hard', 'kth-ancestor-of-a-tree-node'), cf('cp6', 'Blood Cousins', 'Hard', 208, 'E'), cf('cp7', 'Fools and Roads', 'Hard', 191, 'C')] },
  { id: 'string-matching', name: 'String Matching (KMP)', group: 'Competitive Programming', description: 'Use prefix functions and pattern matching for efficient string searches.', problems: [p('cp8', 'Find the Index of the First Occurrence in a String', 'Easy', 'find-the-index-of-the-first-occurrence-in-a-string'), cf('cp9', 'MUH and Cube Walls', 'Hard', 471, 'D')] },
  { id: 'number-theory', name: 'Number Theory & Prime Sieve', group: 'Competitive Programming', description: 'Practice prime sieves, divisor properties, GCD, and integer constraints.', problems: [cf('cp10', 'T-primes', 'Medium', 230, 'B'), p('cp11', 'Count Primes', 'Medium', 'count-primes')] },
];

export const dsaGroups = [
  'All',
  'Foundations',
  'Linear Data Structures',
  'Trees & Graphs',
  'Recursion & DP',
  'Problem Solving',
  'Specialized Structures',
  'Competitive Programming',
];
