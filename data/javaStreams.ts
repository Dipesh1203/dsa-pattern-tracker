import type { ReferenceLink, StreamConcept, StreamQuestion } from './types';

export const streamReferences: ReferenceLink[] = [
  {
    id: 'ref-devjava',
    title: 'Java Streams Tutorial (dev.java)',
    url: 'https://dev.java/learn/api/streams/',
    description: 'Official modern guide covering pipelines, intermediate/terminal operations, collectors, and reduction.',
    tag: 'Guide',
  },
  {
    id: 'ref-oracle-stream',
    title: 'java.util.stream API Docs (JDK 21)',
    url: 'https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/util/stream/package-summary.html',
    description: 'Complete Javadoc reference for Stream, Collectors, IntStream, and parallel execution rules.',
    tag: 'Reference',
  },
];

export const streamQuestions: StreamQuestion[] = [
  // ================= LEETCODE EASY (13) =================
  {
    id: 'jstream-lc-412',
    number: 412,
    title: 'Fizz Buzz',
    difficulty: 'Easy',
    topic: 'Mapping & Ranges',
    source: 'LeetCode',
    url: 'https://leetcode.com/problems/fizz-buzz/',
    statement: 'Given an integer n, produce a list of strings for 1 through n: multiples of 15 become "FizzBuzz", multiples of 3 become "Fizz", multiples of 5 become "Buzz", and all other numbers become their decimal string.',
    operations: ['IntStream.rangeClosed', 'mapToObj', 'toList'],
    sampleInput: 'n = 5',
    sampleOutput: '["1", "2", "Fizz", "4", "Buzz"]',
    hint: 'Generate the inclusive range 1..n with IntStream.rangeClosed, then map each int to its label checking divisibility by 15 first.',
    solution: `public static List<String> fizzBuzz(int n) {
    return IntStream.rangeClosed(1, n)
        .mapToObj(i -> i % 15 == 0 ? "FizzBuzz"
            : i % 3 == 0 ? "Fizz"
            : i % 5 == 0 ? "Buzz"
            : String.valueOf(i))
        .toList();
}`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
  },
  {
    id: 'jstream-lc-1672',
    number: 1672,
    title: 'Richest Customer Wealth',
    difficulty: 'Easy',
    topic: 'Aggregation',
    source: 'LeetCode',
    url: 'https://leetcode.com/problems/richest-customer-wealth/',
    statement: 'Given a 2D array where each row holds one customer\'s balances across bank accounts, return the largest total balance held by any single customer.',
    operations: ['Arrays.stream', 'mapToInt', 'sum', 'max'],
    sampleInput: 'accounts = [[1, 2, 3], [3, 2, 1], [4, 1, 2]]',
    sampleOutput: '7',
    hint: 'Turn each row into its summed int with mapToInt(row -> Arrays.stream(row).sum()), then take max().orElse(0).',
    solution: `public static int maximumWealth(int[][] accounts) {
    return Arrays.stream(accounts)
        .mapToInt(row -> Arrays.stream(row).sum())
        .max()
        .orElse(0);
}`,
    timeComplexity: 'O(m * n)',
    spaceComplexity: 'O(1)',
  },
  {
    id: 'jstream-lc-771',
    number: 771,
    title: 'Jewels and Stones',
    difficulty: 'Easy',
    topic: 'Filtering & Strings',
    source: 'LeetCode',
    url: 'https://leetcode.com/problems/jewels-and-stones/',
    statement: 'Given two strings representing distinct jewel characters and the stones you own, count how many characters in stones also appear in jewels (case-sensitive).',
    operations: ['chars', 'filter', 'count', 'Collectors.toSet'],
    sampleInput: 'jewels = "aA", stones = "aAAbbbb"',
    sampleOutput: '3',
    hint: 'Collect jewels into a Set<Integer> of code units first so each stone lookup is O(1), then filter stones.chars() and count().',
    solution: `public static int numJewelsInStones(String jewels, String stones) {
    Set<Integer> jewelSet = jewels.chars().boxed().collect(Collectors.toSet());
    return (int) stones.chars()
        .filter(jewelSet::contains)
        .count();
}`,
    timeComplexity: 'O(|jewels| + |stones|)',
    spaceComplexity: 'O(|jewels|)',
  },
  {
    id: 'jstream-lc-1295',
    number: 1295,
    title: 'Find Numbers with Even Number of Digits',
    difficulty: 'Easy',
    topic: 'Filtering & Strings',
    source: 'LeetCode',
    url: 'https://leetcode.com/problems/find-numbers-with-even-number-of-digits/',
    statement: 'Given an integer array of positive numbers, count how many elements have an even number of decimal digits.',
    operations: ['Arrays.stream', 'filter', 'count'],
    sampleInput: 'nums = [12, 345, 2, 6, 7896]',
    sampleOutput: '2',
    hint: 'Convert each integer to a string (or count digits mathematically) and filter those whose digit count is divisible by 2.',
    solution: `public static int findNumbers(int[] nums) {
    return (int) Arrays.stream(nums)
        .filter(n -> String.valueOf(Math.abs(n)).length() % 2 == 0)
        .count();
}`,
    timeComplexity: 'O(n * d)',
    spaceComplexity: 'O(d)',
  },
  {
    id: 'jstream-lc-977',
    number: 977,
    title: 'Squares of a Sorted Array',
    difficulty: 'Easy',
    topic: 'Mapping & Sorting',
    source: 'LeetCode',
    url: 'https://leetcode.com/problems/squares-of-a-sorted-array/',
    statement: 'Given an integer array sorted in non-decreasing order (which may include negatives), return a new array containing the squares of every element in non-decreasing order.',
    operations: ['Arrays.stream', 'map', 'sorted', 'toArray'],
    sampleInput: 'nums = [-4, -1, 0, 3, 10]',
    sampleOutput: '[0, 1, 9, 16, 100]',
    hint: 'Square each element with map(x -> x * x), sort the IntStream, and collect with toArray().',
    solution: `public static int[] sortedSquares(int[] nums) {
    return Arrays.stream(nums)
        .map(x -> x * x)
        .sorted()
        .toArray();
}`,
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    hybrid: true,
    hybridReason: 'A pure stream sorts all squared values in O(n log n). Because the input is already sorted, a two-pointer loop fills the result from the ends in O(n) time.',
  },
  {
    id: 'jstream-lc-217',
    number: 217,
    title: 'Contains Duplicate',
    difficulty: 'Easy',
    topic: 'Distinct & Sets',
    source: 'LeetCode',
    url: 'https://leetcode.com/problems/contains-duplicate/',
    statement: 'Return true if any integer appears at least twice in the given array, or false if all elements are unique.',
    operations: ['Arrays.stream', 'distinct', 'count'],
    sampleInput: 'nums = [1, 2, 3, 1]',
    sampleOutput: 'true',
    hint: 'Compare the count of distinct elements against nums.length. For early exit on large inputs, a HashSet::add with anyMatch stops at the first duplicate.',
    solution: `public static boolean containsDuplicate(int[] nums) {
    return Arrays.stream(nums).distinct().count() != nums.length;
}`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    hybrid: true,
    hybridReason: 'distinct().count() always scans the entire array before returning. An imperative loop with HashSet.add short-circuits on the very first duplicate.',
  },
  {
    id: 'jstream-lc-136',
    number: 136,
    title: 'Single Number',
    difficulty: 'Easy',
    topic: 'Reduction & Math',
    source: 'LeetCode',
    url: 'https://leetcode.com/problems/single-number/',
    statement: 'Every value in a non-empty integer array appears twice except for one unique value. Find and return that single value.',
    operations: ['Arrays.stream', 'reduce'],
    sampleInput: 'nums = [4, 1, 2, 1, 2]',
    sampleOutput: '4',
    hint: 'XOR cancels out identical pairs (a ^ a == 0) and leaves 0 ^ unique == unique.',
    solution: `public static int singleNumber(int[] nums) {
    return Arrays.stream(nums).reduce(0, (a, b) -> a ^ b);
}`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
  },
  {
    id: 'jstream-lc-268',
    number: 268,
    title: 'Missing Number',
    difficulty: 'Easy',
    topic: 'Reduction & Math',
    source: 'LeetCode',
    url: 'https://leetcode.com/problems/missing-number/',
    statement: 'Given n distinct integers drawn from the range [0, n], return the single integer from that range that is absent from the array.',
    operations: ['IntStream.rangeClosed', 'Arrays.stream', 'sum'],
    sampleInput: 'nums = [3, 0, 1]',
    sampleOutput: '2',
    hint: 'Subtract the sum of the array from the sum of 0..n (or use the closed-form formula n * (n + 1) / 2 with long to avoid overflow).',
    solution: `public static int missingNumber(int[] nums) {
    int expected = IntStream.rangeClosed(0, nums.length).sum();
    int actual = Arrays.stream(nums).sum();
    return expected - actual;
}`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
  },
  {
    id: 'jstream-lc-349',
    number: 349,
    title: 'Intersection of Two Arrays',
    difficulty: 'Easy',
    topic: 'Distinct & Sets',
    source: 'LeetCode',
    url: 'https://leetcode.com/problems/intersection-of-two-arrays/',
    statement: 'Given two integer arrays, return an array containing the distinct integers that appear in both arrays (in any order).',
    operations: ['Arrays.stream', 'filter', 'distinct', 'toArray'],
    sampleInput: 'nums1 = [4, 9, 5], nums2 = [9, 4, 9, 8, 4]',
    sampleOutput: '[9, 4]',
    hint: 'Put nums1 into a HashSet for O(1) membership tests, then stream nums2, filter by set membership, deduplicate, and call toArray().',
    solution: `public static int[] intersection(int[] nums1, int[] nums2) {
    Set<Integer> seen = Arrays.stream(nums1).boxed().collect(Collectors.toSet());
    return Arrays.stream(nums2)
        .filter(seen::contains)
        .distinct()
        .toArray();
}`,
    timeComplexity: 'O(n + m)',
    spaceComplexity: 'O(n + m)',
  },
  {
    id: 'jstream-lc-242',
    number: 242,
    title: 'Valid Anagram',
    difficulty: 'Easy',
    topic: 'Filtering & Strings',
    source: 'LeetCode',
    url: 'https://leetcode.com/problems/valid-anagram/',
    statement: 'Determine whether two strings contain the exact same characters with the exact same multiplicities.',
    operations: ['chars', 'sorted', 'toArray', 'Arrays.equals'],
    sampleInput: 's = "anagram", t = "nagaram"',
    sampleOutput: 'true',
    hint: 'Check equal length first, then compare the sorted int[] of code units from both strings with Arrays.equals.',
    solution: `public static boolean isAnagram(String s, String t) {
    if (s.length() != t.length()) {
        return false;
    }
    return Arrays.equals(
        s.chars().sorted().toArray(),
        t.chars().sorted().toArray()
    );
}`,
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    hybrid: true,
    hybridReason: 'Sorting characters takes O(n log n). A fixed int[26] frequency count loop runs in O(n) time and O(1) space for lowercase ASCII inputs.',
  },
  {
    id: 'jstream-lc-387',
    number: 387,
    title: 'First Unique Character in a String',
    difficulty: 'Easy',
    topic: 'Grouping & Frequency',
    source: 'LeetCode',
    url: 'https://leetcode.com/problems/first-unique-character-in-a-string/',
    statement: 'Find the zero-based index of the earliest character in a string that appears only once. Return -1 if every character repeats.',
    operations: ['chars', 'Collectors.groupingBy', 'Collectors.counting', 'IntStream.range', 'findFirst'],
    sampleInput: 's = "leetcode"',
    sampleOutput: '0',
    hint: 'Build a frequency map of characters, then stream indices 0..s.length()-1 and return the first index whose character has count 1.',
    solution: `public static int firstUniqChar(String s) {
    Map<Character, Long> freq = s.chars()
        .mapToObj(c -> (char) c)
        .collect(Collectors.groupingBy(Function.identity(), Collectors.counting()));
    return IntStream.range(0, s.length())
        .filter(i -> freq.get(s.charAt(i)) == 1L)
        .findFirst()
        .orElse(-1);
}`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(k) where k is distinct chars',
  },
  {
    id: 'jstream-lc-1636',
    number: 1636,
    title: 'Sort Array by Increasing Frequency',
    difficulty: 'Easy',
    topic: 'Grouping & Frequency',
    source: 'LeetCode',
    url: 'https://leetcode.com/problems/sort-array-by-increasing-frequency/',
    statement: 'Reorder an integer array so less-frequent values come first. When two values share the same frequency, place the larger value first.',
    operations: ['Collectors.groupingBy', 'Collectors.counting', 'sorted', 'Comparator.comparingLong'],
    sampleInput: 'nums = [1, 1, 2, 2, 2, 3]',
    sampleOutput: '[3, 1, 1, 2, 2, 2]',
    hint: 'Count occurrences in a Map<Integer, Long>, then sort the boxed elements by frequency ascending and value descending.',
    solution: `public static int[] frequencySort(int[] nums) {
    Map<Integer, Long> freq = Arrays.stream(nums)
        .boxed()
        .collect(Collectors.groupingBy(Function.identity(), Collectors.counting()));
    return Arrays.stream(nums)
        .boxed()
        .sorted(Comparator.<Integer>comparingLong(freq::get)
            .thenComparing((a, b) -> Integer.compare(b, a)))
        .mapToInt(Integer::intValue)
        .toArray();
}`,
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
  },
  {
    id: 'jstream-lc-819',
    number: 819,
    title: 'Most Common Word',
    difficulty: 'Easy',
    topic: 'Grouping & Frequency',
    source: 'LeetCode',
    url: 'https://leetcode.com/problems/most-common-word/',
    statement: 'Given a paragraph of text and a list of banned words, normalize words to lowercase (ignoring punctuation) and return the non-banned word that appears most often.',
    operations: ['Arrays.stream', 'map', 'filter', 'Collectors.groupingBy', 'max'],
    sampleInput: 'paragraph = "Bob hit a ball, the hit BALL flew far after it was hit.", banned = ["hit"]',
    sampleOutput: '"ball"',
    hint: 'Split on non-letter characters ([^a-zA-Z]+), lowercase each token, drop empty strings and banned words, group and count, then pick max by value.',
    solution: `public static String mostCommonWord(String paragraph, String[] banned) {
    Set<String> bannedSet = Arrays.stream(banned)
        .map(w -> w.toLowerCase(Locale.ROOT))
        .collect(Collectors.toSet());
    return Arrays.stream(paragraph.toLowerCase(Locale.ROOT).split("[^a-z]+"))
        .filter(w -> !w.isEmpty() && !bannedSet.contains(w))
        .collect(Collectors.groupingBy(Function.identity(), Collectors.counting()))
        .entrySet().stream()
        .max(Map.Entry.comparingByValue())
        .map(Map.Entry::getKey)
        .orElse("");
}`,
    timeComplexity: 'O(n + b)',
    spaceComplexity: 'O(n + b)',
  },

  // ================= LEETCODE MEDIUM (9) =================
  {
    id: 'jstream-lc-49',
    number: 49,
    title: 'Group Anagrams',
    difficulty: 'Medium',
    topic: 'Grouping & Frequency',
    source: 'LeetCode',
    url: 'https://leetcode.com/problems/group-anagrams/',
    statement: 'Partition an array of strings into groups where every string inside a group is an anagram of the others.',
    operations: ['Arrays.stream', 'Collectors.groupingBy', 'chars', 'sorted'],
    sampleInput: 'strs = ["eat", "tea", "tan", "ate", "nat", "bat"]',
    sampleOutput: '[["eat", "tea", "ate"], ["bat"], ["tan", "nat"]]',
    hint: 'Compute a canonical key for each word by sorting its characters, then group words with Collectors.groupingBy(keyFn).',
    solution: `public static List<List<String>> groupAnagrams(String[] strs) {
    return new ArrayList<>(Arrays.stream(strs)
        .collect(Collectors.groupingBy(s -> {
            char[] chars = s.toCharArray();
            Arrays.sort(chars);
            return new String(chars);
        }))
        .values());
}`,
    timeComplexity: 'O(n * k log k)',
    spaceComplexity: 'O(n * k)',
  },
  {
    id: 'jstream-lc-347',
    number: 347,
    title: 'Top K Frequent Elements',
    difficulty: 'Medium',
    topic: 'Grouping & Frequency',
    source: 'LeetCode',
    url: 'https://leetcode.com/problems/top-k-frequent-elements/',
    statement: 'Return the k integers that occur most frequently in the input array (in any order).',
    operations: ['Collectors.groupingBy', 'Collectors.counting', 'sorted', 'limit'],
    sampleInput: 'nums = [1, 1, 1, 2, 2, 3], k = 2',
    sampleOutput: '[1, 2]',
    hint: 'Count frequencies into a map, sort its entries by descending count, take the first k keys, and unbox to int[].',
    solution: `public static int[] topKFrequent(int[] nums, int k) {
    return Arrays.stream(nums)
        .boxed()
        .collect(Collectors.groupingBy(Function.identity(), Collectors.counting()))
        .entrySet().stream()
        .sorted(Map.Entry.<Integer, Long>comparingByValue().reversed())
        .limit(k)
        .mapToInt(Map.Entry::getKey)
        .toArray();
}`,
    timeComplexity: 'O(n + u log u)',
    spaceComplexity: 'O(n)',
  },
  {
    id: 'jstream-lc-692',
    number: 692,
    title: 'Top K Frequent Words',
    difficulty: 'Medium',
    topic: 'Grouping & Frequency',
    source: 'LeetCode',
    url: 'https://leetcode.com/problems/top-k-frequent-words/',
    statement: 'Given an array of words and an integer k, return the k most frequent words ordered by highest frequency first, breaking ties alphabetically.',
    operations: ['Collectors.groupingBy', 'Collectors.counting', 'thenComparing', 'limit'],
    sampleInput: 'words = ["i", "love", "leetcode", "i", "love", "coding"], k = 2',
    sampleOutput: '["i", "love"]',
    hint: 'Chain Map.Entry.comparingByValue(Comparator.reverseOrder()) with thenComparing(Map.Entry::getKey) before limit(k).',
    solution: `public static List<String> topKFrequentWords(String[] words, int k) {
    return Arrays.stream(words)
        .collect(Collectors.groupingBy(Function.identity(), Collectors.counting()))
        .entrySet().stream()
        .sorted(Map.Entry.<String, Long>comparingByValue(Comparator.reverseOrder())
            .thenComparing(Map.Entry::getKey))
        .limit(k)
        .map(Map.Entry::getKey)
        .toList();
}`,
    timeComplexity: 'O(n + u log u)',
    spaceComplexity: 'O(n)',
  },
  {
    id: 'jstream-lc-451',
    number: 451,
    title: 'Sort Characters By Frequency',
    difficulty: 'Medium',
    topic: 'Grouping & Frequency',
    source: 'LeetCode',
    url: 'https://leetcode.com/problems/sort-characters-by-frequency/',
    statement: 'Return a string containing the characters of s ordered from most frequent to least frequent, keeping identical characters grouped together.',
    operations: ['chars', 'Collectors.groupingBy', 'Collectors.counting', 'String.repeat', 'Collectors.joining'],
    sampleInput: 's = "tree"',
    sampleOutput: '"eetr" (or "eert")',
    hint: 'Group characters by count, sort entries descending by count, expand each entry with String.valueOf(ch).repeat(count), and join.',
    solution: `public static String frequencySortChars(String s) {
    return s.chars()
        .mapToObj(c -> (char) c)
        .collect(Collectors.groupingBy(Function.identity(), Collectors.counting()))
        .entrySet().stream()
        .sorted(Map.Entry.<Character, Long>comparingByValue().reversed())
        .map(e -> String.valueOf(e.getKey()).repeat(e.getValue().intValue()))
        .collect(Collectors.joining());
}`,
    timeComplexity: 'O(n + k log k)',
    spaceComplexity: 'O(n)',
  },
  {
    id: 'jstream-lc-973',
    number: 973,
    title: 'K Closest Points to Origin',
    difficulty: 'Medium',
    topic: 'Mapping & Sorting',
    source: 'LeetCode',
    url: 'https://leetcode.com/problems/k-closest-points-to-origin/',
    statement: 'Given an array of 2D integer points and an integer k, return the k points with the smallest Euclidean distance to (0, 0).',
    operations: ['Arrays.stream', 'sorted', 'Comparator.comparingLong', 'limit'],
    sampleInput: 'points = [[3, 3], [5, -1], [-2, 4]], k = 2',
    sampleOutput: '[[3, 3], [-2, 4]]',
    hint: 'Compare squared distance x*x + y*y (using long to avoid overflow) so you never need Math.sqrt, then limit(k).',
    solution: `public static int[][] kClosest(int[][] points, int k) {
    return Arrays.stream(points)
        .sorted(Comparator.<int[]>comparingLong(p -> (long) p[0] * p[0] + (long) p[1] * p[1]))
        .limit(k)
        .toArray(int[][]::new);
}`,
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    hybrid: true,
    hybridReason: 'Sorting the full stream takes O(n log n) even when k is tiny. A bounded max-heap of size k achieves O(n log k), and Quickselect achieves O(n) average time.',
  },
  {
    id: 'jstream-lc-179',
    number: 179,
    title: 'Largest Number',
    difficulty: 'Medium',
    topic: 'Mapping & Sorting',
    source: 'LeetCode',
    url: 'https://leetcode.com/problems/largest-number/',
    statement: 'Arrange a list of non-negative integers so that concatenating them produces the largest possible integer string.',
    operations: ['Arrays.stream', 'mapToObj', 'sorted', 'Collectors.joining'],
    sampleInput: 'nums = [3, 30, 34, 5, 9]',
    sampleOutput: '"9534330"',
    hint: 'Convert numbers to strings, sort with (a, b) -> (b + a).compareTo(a + b), join, and handle the all-zero edge case ("00" -> "0").',
    solution: `public static String largestNumber(int[] nums) {
    String result = Arrays.stream(nums)
        .mapToObj(String::valueOf)
        .sorted((a, b) -> (b + a).compareTo(a + b))
        .collect(Collectors.joining());
    return result.startsWith("0") ? "0" : result;
}`,
    timeComplexity: 'O(n log n * d)',
    spaceComplexity: 'O(n * d)',
  },
  {
    id: 'jstream-lc-17',
    number: 17,
    title: 'Letter Combinations of a Phone Number',
    difficulty: 'Medium',
    topic: 'FlatMap & Reduction',
    source: 'LeetCode',
    url: 'https://leetcode.com/problems/letter-combinations-of-a-phone-number/',
    statement: 'Given a string containing digits 2 through 9, return every possible letter string the digits can represent on a classic phone keypad.',
    operations: ['chars', 'reduce', 'flatMap', 'Stream.concat'],
    sampleInput: 'digits = "23"',
    sampleOutput: '["ad", "ae", "af", "bd", "be", "bf", "cd", "ce", "cf"]',
    hint: 'Seed reduce with List.of("") and for each digit flatMap every existing prefix across that digit\'s letters. Return List.of() for an empty input string.',
    solution: `public static List<String> letterCombinations(String digits) {
    if (digits.isEmpty()) {
        return List.of();
    }
    Map<Character, String> keypad = Map.of(
        '2', "abc", '3', "def", '4', "ghi", '5', "jkl",
        '6', "mno", '7', "pqrs", '8', "tuv", '9', "wxyz"
    );
    return digits.chars()
        .mapToObj(c -> keypad.get((char) c))
        .reduce(
            List.of(""),
            (acc, letters) -> acc.stream()
                .flatMap(prefix -> letters.chars().mapToObj(ch -> prefix + (char) ch))
                .toList(),
            (a, b) -> Stream.concat(a.stream(), b.stream()).toList()
        );
}`,
    timeComplexity: 'O(4^n * n)',
    spaceComplexity: 'O(4^n * n)',
  },
  {
    id: 'jstream-lc-78',
    number: 78,
    title: 'Subsets',
    difficulty: 'Medium',
    topic: 'FlatMap & Reduction',
    source: 'LeetCode',
    url: 'https://leetcode.com/problems/subsets/',
    statement: 'Given an array of unique integers, return its complete power set (all possible subsets) without duplicates.',
    operations: ['Arrays.stream', 'boxed', 'reduce', 'Stream.concat'],
    sampleInput: 'nums = [1, 2, 3]',
    sampleOutput: '[[], [1], [2], [1, 2], [3], [1, 3], [2, 3], [1, 2, 3]]',
    hint: 'Start reduce with a list containing the empty list. For each number, concatenate the current subsets with copies that append the number.',
    solution: `public static List<List<Integer>> subsets(int[] nums) {
    return Arrays.stream(nums)
        .boxed()
        .reduce(
            List.<List<Integer>>of(List.of()),
            (acc, num) -> Stream.concat(
                acc.stream(),
                acc.stream().map(subset -> Stream.concat(subset.stream(), Stream.of(num)).toList())
            ).toList(),
            (a, b) -> Stream.concat(a.stream(), b.stream()).toList()
        );
}`,
    timeComplexity: 'O(n * 2^n)',
    spaceComplexity: 'O(n * 2^n)',
  },
  {
    id: 'jstream-lc-56',
    number: 56,
    title: 'Merge Intervals',
    difficulty: 'Medium',
    topic: 'Mapping & Sorting',
    source: 'LeetCode',
    url: 'https://leetcode.com/problems/merge-intervals/',
    statement: 'Given a collection of [start, end] intervals, merge every pair that overlaps and return the non-overlapping intervals covering the same ranges.',
    operations: ['Arrays.stream', 'sorted', 'Comparator.comparingInt'],
    sampleInput: 'intervals = [[1, 3], [2, 6], [8, 10], [15, 18]]',
    sampleOutput: '[[1, 6], [8, 10], [15, 18]]',
    hint: 'Use a stream to sort copies by start time, then sweep left-to-right with a simple loop merging any interval whose start <= previous end.',
    solution: `public static int[][] mergeIntervals(int[][] intervals) {
    List<int[]> sorted = Arrays.stream(intervals)
        .sorted(Comparator.<int[]>comparingInt(a -> a[0]))
        .map(a -> new int[]{a[0], a[1]})
        .toList();
    List<int[]> merged = new ArrayList<>();
    for (int[] cur : sorted) {
        if (merged.isEmpty() || merged.get(merged.size() - 1)[1] < cur[0]) {
            merged.add(cur);
        } else {
            merged.get(merged.size() - 1)[1] = Math.max(merged.get(merged.size() - 1)[1], cur[1]);
        }
    }
    return merged.toArray(int[][]::new);
}`,
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    hybrid: true,
    hybridReason: 'Merging depends on the last emitted interval. Encoding that mutable accumulator inside reduce breaks associativity and parallel safety; sorting with a stream and merging with a loop is clearer and safer.',
  },

  // ================= GFG-STYLE CLASSICS (12) =================
  {
    id: 'jstream-gfg-even-odd',
    title: 'Even / Odd Partition',
    difficulty: 'Easy',
    topic: 'Partitioning & Collectors',
    source: 'GFG Classic',
    unverified: true,
    urlNote: 'No standalone GeeksforGeeks stream URL verified for this classic.',
    statement: 'Split a list of integers into two lists in a single pass: one containing even values (key true) and one containing odd values (key false).',
    operations: ['Collectors.partitioningBy'],
    sampleInput: 'nums = [1, 2, 3, 4, 5, 6]',
    sampleOutput: '{false=[1, 3, 5], true=[2, 4, 6]}',
    hint: 'Collectors.partitioningBy always produces both true and false keys in the returned Map.',
    solution: `public static Map<Boolean, List<Integer>> partitionEvenOdd(List<Integer> nums) {
    return nums.stream()
        .collect(Collectors.partitioningBy(n -> n % 2 == 0));
}`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
  },
  {
    id: 'jstream-gfg-sum-digits',
    title: 'Sum of Digits',
    difficulty: 'Easy',
    topic: 'Reduction & Math',
    source: 'GFG Classic',
    unverified: true,
    urlNote: 'No standalone GeeksforGeeks stream URL verified for this classic.',
    statement: 'Calculate the sum of all decimal digits in an integer (ignore a leading minus sign for negative numbers).',
    operations: ['String.valueOf', 'chars', 'map', 'sum'],
    sampleInput: 'n = -687',
    sampleOutput: '21',
    hint: 'Convert Math.abs(n) to a string, stream its chars, map each character via Character::getNumericValue, and sum().',
    solution: `public static int sumOfDigits(int n) {
    return String.valueOf(Math.abs((long) n)).chars()
        .map(Character::getNumericValue)
        .sum();
}`,
    timeComplexity: 'O(d)',
    spaceComplexity: 'O(d)',
  },
  {
    id: 'jstream-gfg-join-strings',
    title: 'Join Strings with Delimiter',
    difficulty: 'Easy',
    topic: 'Partitioning & Collectors',
    source: 'GFG Classic',
    url: 'https://www.geeksforgeeks.org/java-8-streams-collectors-joining-method-with-examples/',
    urlNote: 'Reference guide for Collectors.joining',
    statement: 'Combine a list of strings into one string separated by ", " and wrapped in square brackets "[" and "]".',
    operations: ['Collectors.joining'],
    sampleInput: 'items = ["Java", "Streams", "API"]',
    sampleOutput: '"[Java, Streams, API]"',
    hint: 'Use the three-argument overload Collectors.joining(delimiter, prefix, suffix).',
    solution: `public static String joinStrings(List<String> items) {
    return items.stream()
        .collect(Collectors.joining(", ", "[", "]"));
}`,
    timeComplexity: 'O(total chars)',
    spaceComplexity: 'O(total chars)',
  },
  {
    id: 'jstream-gfg-longest-string',
    title: 'Longest String',
    difficulty: 'Easy',
    topic: 'Aggregation',
    source: 'GFG Classic',
    url: 'https://www.geeksforgeeks.org/stream-reduce-java-with-examples/',
    urlNote: 'Reference guide covering Stream.reduce',
    statement: 'Return the longest string from a list of strings, or an empty string if the list is empty.',
    operations: ['max', 'Comparator.comparingInt'],
    sampleInput: 'words = ["api", "streams", "java", "collector"]',
    sampleOutput: '"collector"',
    hint: 'Use max(Comparator.comparingInt(String::length)) and unwrap the Optional with orElse("").',
    solution: `public static String longestString(List<String> words) {
    return words.stream()
        .max(Comparator.comparingInt(String::length))
        .orElse("");
}`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
  },
  {
    id: 'jstream-gfg-remove-duplicates',
    title: 'Remove Duplicates Preserving Order',
    difficulty: 'Easy',
    topic: 'Distinct & Sets',
    source: 'GFG Classic',
    url: 'https://www.geeksforgeeks.org/stream-distinct-in-java/',
    urlNote: 'Reference guide for Stream.distinct',
    statement: 'Return a new list containing only the first occurrence of each element while preserving the original encounter order.',
    operations: ['distinct', 'toList'],
    sampleInput: 'items = ["a", "b", "a", "c", "b", "d"]',
    sampleOutput: '["a", "b", "c", "d"]',
    hint: 'For ordered sequential streams, distinct() guarantees stability (first occurrence wins).',
    solution: `public static <T> List<T> removeDuplicates(List<T> items) {
    return items.stream().distinct().toList();
}`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
  },
  {
    id: 'jstream-gfg-char-freq',
    title: 'Character Frequency Map',
    difficulty: 'Medium',
    topic: 'Grouping & Frequency',
    source: 'GFG Classic',
    url: 'https://www.geeksforgeeks.org/java-program-to-count-the-occurrences-of-each-character/',
    urlNote: 'Related GeeksforGeeks character counting article',
    statement: 'Count how many times each character appears in a string, preserving first-seen character order in the resulting map.',
    operations: ['chars', 'mapToObj', 'Collectors.groupingBy', 'LinkedHashMap::new', 'Collectors.counting'],
    sampleInput: 'input = "banana"',
    sampleOutput: '{b=1, a=3, n=2}',
    hint: 'Pass LinkedHashMap::new as the map factory argument to Collectors.groupingBy.',
    solution: `public static Map<Character, Long> charFrequency(String input) {
    return input.chars()
        .mapToObj(c -> (char) c)
        .collect(Collectors.groupingBy(
            Function.identity(),
            LinkedHashMap::new,
            Collectors.counting()
        ));
}`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(k)',
  },
  {
    id: 'jstream-gfg-first-non-repeated',
    title: 'First Non-Repeated Character',
    difficulty: 'Medium',
    topic: 'Grouping & Frequency',
    source: 'GFG Classic',
    url: 'https://practice.geeksforgeeks.org/problems/non-repeating-character-015889/1',
    urlNote: 'Related GeeksforGeeks practice problem (non-repeating character)',
    statement: 'Return the first character in a string whose frequency is exactly 1, wrapped in an Optional<Character>.',
    operations: ['chars', 'Collectors.groupingBy', 'LinkedHashMap::new', 'filter', 'findFirst'],
    sampleInput: 'input = "swiss"',
    sampleOutput: 'Optional[w]',
    hint: 'Build a LinkedHashMap frequency table so entry order matches string order, then findFirst() with count == 1.',
    solution: `public static Optional<Character> firstNonRepeated(String input) {
    return input.chars()
        .mapToObj(c -> (char) c)
        .collect(Collectors.groupingBy(
            Function.identity(),
            LinkedHashMap::new,
            Collectors.counting()
        ))
        .entrySet().stream()
        .filter(e -> e.getValue() == 1L)
        .map(Map.Entry::getKey)
        .findFirst();
}`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(k)',
  },
  {
    id: 'jstream-gfg-second-highest',
    title: 'Second Highest Distinct Number',
    difficulty: 'Medium',
    topic: 'Aggregation',
    source: 'GFG Classic',
    url: 'https://www.geeksforgeeks.org/find-nth-highest-salary-using-stream-api/',
    urlNote: 'Related GeeksforGeeks tutorial (Nth highest via streams)',
    statement: 'Given a list of integers that may contain duplicates, return the second largest distinct integer, or Optional.empty() if fewer than two distinct values exist.',
    operations: ['distinct', 'sorted', 'Comparator.reverseOrder', 'skip', 'findFirst'],
    sampleInput: 'nums = [45, 93, 20, 93, 78, 12]',
    sampleOutput: 'Optional[78]',
    hint: 'Deduplicate BEFORE sorting and skipping so tied maximums do not fool skip(1).',
    solution: `public static Optional<Integer> secondHighest(List<Integer> nums) {
    return nums.stream()
        .distinct()
        .sorted(Comparator.reverseOrder())
        .skip(1)
        .findFirst();
}`,
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
    hybrid: true,
    hybridReason: 'Finding just the top two distinct values only needs two variables in a single O(n) loop with O(1) extra space; sorting the entire stream wastes O(n log n) time.',
  },
  {
    id: 'jstream-gfg-reverse-words',
    title: 'Reverse Each Word',
    difficulty: 'Medium',
    topic: 'Filtering & Strings',
    source: 'GFG Classic',
    unverified: true,
    urlNote: 'No standalone GeeksforGeeks stream URL verified for this classic.',
    statement: 'Given a sentence, reverse the characters inside each word while keeping the original order of words separated by a single space.',
    operations: ['Pattern.splitAsStream', 'map', 'Collectors.joining'],
    sampleInput: 'sentence = "Java Stream API"',
    sampleOutput: '"avaJ maertS IPA"',
    hint: 'Use Pattern.compile("\\\\s+").splitAsStream(sentence.trim()) to skip extra whitespace cleanly, reverse each token, and join with " ".',
    solution: `public static String reverseEachWord(String sentence) {
    String trimmed = sentence.trim();
    if (trimmed.isEmpty()) {
        return "";
    }
    return Pattern.compile("\\\\s+")
        .splitAsStream(trimmed)
        .map(w -> new StringBuilder(w).reverse().toString())
        .collect(Collectors.joining(" "));
}`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
  },
  {
    id: 'jstream-gfg-flatten-nested',
    title: 'Flatten Nested Lists',
    difficulty: 'Medium',
    topic: 'FlatMap & Reduction',
    source: 'GFG Classic',
    url: 'https://www.geeksforgeeks.org/flattening-nested-collections-in-java/',
    urlNote: 'GeeksforGeeks guide to flattening nested collections',
    statement: 'Collapse a two-dimensional list of values into a single flat list preserving outer and inner order.',
    operations: ['flatMap', 'Collection::stream', 'toList'],
    sampleInput: 'nested = [[1, 2], [3, 4, 5], [], [6]]',
    sampleOutput: '[1, 2, 3, 4, 5, 6]',
    hint: 'Map each inner list to its stream inside flatMap(Collection::stream).',
    solution: `public static <T> List<T> flattenLists(List<List<T>> nested) {
    return nested.stream()
        .flatMap(Collection::stream)
        .toList();
}`,
    timeComplexity: 'O(total elements)',
    spaceComplexity: 'O(total elements)',
  },
  {
    id: 'jstream-gfg-primes-range',
    title: 'Primes in a Range',
    difficulty: 'Medium',
    topic: 'Mapping & Ranges',
    source: 'GFG Classic',
    unverified: true,
    urlNote: 'No standalone GeeksforGeeks IntStream primes URL verified for this classic.',
    statement: 'Given inclusive bounds start and end, return a sorted list of all prime integers in [start, end].',
    operations: ['IntStream.rangeClosed', 'filter', 'noneMatch', 'boxed'],
    sampleInput: 'start = 10, end = 25',
    sampleOutput: '[11, 13, 17, 19, 23]',
    hint: 'A number n >= 2 is prime when IntStream.rangeClosed(2, (int) Math.sqrt(n)).noneMatch(d -> n % d == 0).',
    solution: `public static List<Integer> primesInRange(int start, int end) {
    return IntStream.rangeClosed(Math.max(2, start), end)
        .filter(n -> IntStream.rangeClosed(2, (int) Math.sqrt(n)).noneMatch(d -> n % d == 0))
        .boxed()
        .toList();
}`,
    timeComplexity: 'O((end - start) * sqrt(end))',
    spaceComplexity: 'O(number of primes)',
    hybrid: true,
    hybridReason: 'Trial division per number works nicely for small ranges, whereas a Sieve of Eratosthenes loop computes all primes up to end in O(end log log end).',
  },
  {
    id: 'jstream-gfg-fibonacci',
    title: 'Fibonacci with Stream.iterate',
    difficulty: 'Medium',
    topic: 'Mapping & Ranges',
    source: 'GFG Classic',
    url: 'https://www.geeksforgeeks.org/stream-iteratet-predicate-unaryoperator-method-in-java-with-examples/',
    urlNote: 'GeeksforGeeks guide for Stream.iterate',
    statement: 'Generate the first n Fibonacci numbers starting from 0, 1 using an infinite Stream.iterate pipeline.',
    operations: ['Stream.iterate', 'limit', 'map', 'toList'],
    sampleInput: 'n = 8',
    sampleOutput: '[0, 1, 1, 2, 3, 5, 8, 13]',
    hint: 'Carry the pair (current, next) in a long[2] array: seed new long[]{0, 1} and step to new long[]{p[1], p[0] + p[1]}.',
    solution: `public static List<Long> fibonacci(int n) {
    if (n <= 0) {
        return List.of();
    }
    return Stream.iterate(new long[]{0L, 1L}, p -> new long[]{p[1], p[0] + p[1]})
        .limit(n)
        .map(p -> p[0])
        .toList();
}`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
  },

  // ================= HARD: CUSTOM BUSINESS-DATA PROBLEMS (8) =================
  {
    id: 'jstream-biz-second-salary',
    title: 'Second-Highest Distinct Salary per Department',
    difficulty: 'Hard',
    topic: 'Business Data & Collectors',
    source: 'Custom Business',
    statement: 'Given a list of Employee(name, dept, salary), return a map from department name to its second-highest distinct salary (Optional.empty() when a department has fewer than two distinct salaries).',
    operations: ['Collectors.groupingBy', 'Collectors.collectingAndThen', 'distinct', 'sorted', 'skip'],
    sampleInput: '[(A, Eng, 100), (B, Eng, 120), (C, Eng, 120), (D, Eng, 90), (E, HR, 80)]',
    sampleOutput: '{Eng=Optional[100], HR=Optional.empty}',
    hint: 'Group by Employee::dept, then wrap Collectors.toList() inside collectingAndThen to compute the second distinct descending salary per group.',
    solution: `// record Employee(String name, String dept, int salary) {}
public static Map<String, Optional<Integer>> secondHighestSalaryByDept(List<Employee> employees) {
    return employees.stream()
        .collect(Collectors.groupingBy(
            Employee::dept,
            Collectors.collectingAndThen(
                Collectors.mapping(Employee::salary, Collectors.toSet()),
                salaries -> salaries.stream()
                    .sorted(Comparator.reverseOrder())
                    .skip(1)
                    .findFirst()
            )
        ));
}`,
    timeComplexity: 'O(n + sum(d_i log d_i))',
    spaceComplexity: 'O(n)',
  },
  {
    id: 'jstream-biz-top3-ties',
    title: 'Top 3 Earners per Department (Including Ties)',
    difficulty: 'Hard',
    topic: 'Business Data & Collectors',
    source: 'Custom Business',
    statement: 'Given employees, return for every department all employees whose salary ranks among the top 3 distinct salary levels in that department, ordered from highest salary to lowest (then name).',
    operations: ['Collectors.groupingBy', 'Collectors.collectingAndThen', 'distinct', 'limit', 'sorted'],
    sampleInput: 'Eng: [A:150, B:150, C:120, D:100, E:90, F:100]',
    sampleOutput: '{Eng=[A:150, B:150, C:120, D:100, F:100]}',
    hint: 'First extract the top 3 distinct salaries per department into a Set<Integer>, then filter the department\'s employees belonging to that cutoff set.',
    solution: `// record Employee(String name, String dept, int salary) {}
public static Map<String, List<Employee>> top3EarnersIncludingTies(List<Employee> employees) {
    return employees.stream()
        .collect(Collectors.groupingBy(
            Employee::dept,
            Collectors.collectingAndThen(Collectors.toList(), list -> {
                Set<Integer> top3Salaries = list.stream()
                    .map(Employee::salary)
                    .distinct()
                    .sorted(Comparator.reverseOrder())
                    .limit(3)
                    .collect(Collectors.toSet());
                return list.stream()
                    .filter(e -> top3Salaries.contains(e.salary()))
                    .sorted(Comparator.<Employee>comparingInt(Employee::salary).reversed()
                        .thenComparing(Employee::name))
                    .toList();
            })
        ));
}`,
    timeComplexity: 'O(n log n)',
    spaceComplexity: 'O(n)',
  },
  {
    id: 'jstream-biz-highest-avg-dept',
    title: 'Department with Highest Average Salary',
    difficulty: 'Hard',
    topic: 'Business Data & Collectors',
    source: 'Custom Business',
    statement: 'Given a list of employees, determine the department whose mean salary is highest. Return Optional.empty() when the employee list is empty.',
    operations: ['Collectors.groupingBy', 'Collectors.averagingDouble', 'max', 'Map.Entry.comparingByValue'],
    sampleInput: '[(A, Eng, 120), (B, Eng, 140), (C, HR, 90), (D, Sales, 110)]',
    sampleOutput: 'Optional[Eng=130.0]',
    hint: 'Group by department using Collectors.averagingDouble(Employee::salary), stream the entrySet, and pick max by value.',
    solution: `// record Employee(String name, String dept, int salary) {}
public static Optional<Map.Entry<String, Double>> highestAvgSalaryDept(List<Employee> employees) {
    return employees.stream()
        .collect(Collectors.groupingBy(
            Employee::dept,
            Collectors.averagingDouble(Employee::salary)
        ))
        .entrySet().stream()
        .max(Map.Entry.comparingByValue());
}`,
    timeComplexity: 'O(n + d)',
    spaceComplexity: 'O(d)',
  },
  {
    id: 'jstream-biz-revenue-nested',
    title: 'Revenue per Customer per Month (Nested Orders)',
    difficulty: 'Hard',
    topic: 'Business Data & Collectors',
    source: 'Custom Business',
    statement: 'Given Order(customerId, yearMonth, items) where each LineItem(sku, qty, unitPrice) contributes qty * unitPrice, produce Map<customerId, Map<yearMonth, totalRevenue>>.',
    operations: ['flatMap', 'Collectors.groupingBy', 'Collectors.summingDouble'],
    sampleInput: 'Orders: [(c1, 2026-01, [(A,2,10),(B,1,5)]), (c1, 2026-01, [(C,1,15)]), (c1, 2026-02, [(A,3,10)])]',
    sampleOutput: '{c1={2026-01=40.0, 2026-02=30.0}}',
    hint: 'Use flatMap to turn each Order into (customerId, month, lineTotal) entries, then nest two groupingBy collectors with summingDouble at the leaf.',
    solution: `// record LineItem(String sku, int qty, double unitPrice) {}
// record Order(String customerId, String yearMonth, List<LineItem> items) {}
public static Map<String, Map<String, Double>> revenueByCustomerAndMonth(List<Order> orders) {
    record Entry(String customerId, String yearMonth, double total) {}
    return orders.stream()
        .flatMap(o -> o.items().stream()
            .map(i -> new Entry(o.customerId(), o.yearMonth(), i.qty() * i.unitPrice())))
        .collect(Collectors.groupingBy(
            Entry::customerId,
            Collectors.groupingBy(
                Entry::yearMonth,
                Collectors.summingDouble(Entry::total)
            )
        ));
}`,
    timeComplexity: 'O(total line items)',
    spaceComplexity: 'O(customers * months)',
  },
  {
    id: 'jstream-biz-tomap-merge',
    title: 'Aggregate Duplicate Keys with Collectors.toMap',
    difficulty: 'Hard',
    topic: 'Business Data & Collectors',
    source: 'Custom Business',
    statement: 'Given Transaction(accountId, amount), build a net balance map per account using Collectors.toMap without throwing IllegalStateException on duplicate accountIds, preserving insertion order via LinkedHashMap.',
    operations: ['Collectors.toMap', 'Double::sum', 'LinkedHashMap::new'],
    sampleInput: '[(acc1, 100.0), (acc2, 50.0), (acc1, -30.0), (acc2, 25.0)]',
    sampleOutput: '{acc1=70.0, acc2=75.0}',
    hint: 'Pass all four arguments to Collectors.toMap(keyMapper, valueMapper, mergeFunction, mapSupplier).',
    solution: `// record Transaction(String accountId, double amount) {}
public static Map<String, Double> netBalanceByAccount(List<Transaction> txs) {
    return txs.stream()
        .collect(Collectors.toMap(
            Transaction::accountId,
            Transaction::amount,
            Double::sum,
            LinkedHashMap::new
        ));
}`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(a) where a is unique accounts',
  },
  {
    id: 'jstream-biz-teeing-minmax',
    title: 'Min and Max in One Pass with Collectors.teeing',
    difficulty: 'Hard',
    topic: 'Business Data & Collectors',
    source: 'Custom Business',
    statement: 'Using Java 12+ Collectors.teeing, compute both the minimum and maximum transaction amount in a single traversal and return them as a MinMax(min, max) record.',
    operations: ['Collectors.teeing', 'Collectors.minBy', 'Collectors.maxBy'],
    sampleInput: 'amounts = [42, 7, 19, 88, 3, 55]',
    sampleOutput: 'MinMax[min=3, max=88]',
    hint: 'Combine Collectors.minBy(Integer::compareTo) and Collectors.maxBy(Integer::compareTo) with a merger lambda.',
    solution: `// record MinMax(Integer min, Integer max) {}
public static MinMax minAndMax(List<Integer> amounts) {
    return amounts.stream()
        .collect(Collectors.teeing(
            Collectors.minBy(Integer::compareTo),
            Collectors.maxBy(Integer::compareTo),
            (minOpt, maxOpt) -> new MinMax(minOpt.orElse(null), maxOpt.orElse(null))
        ));
}`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1)',
  },
  {
    id: 'jstream-biz-custom-collector',
    title: 'Custom Collector for Running Statistics',
    difficulty: 'Hard',
    topic: 'Business Data & Collectors',
    source: 'Custom Business',
    statement: 'Implement a thread-safe-combinable custom Collector<Double, ?, RunningStats> that tracks count, sum, min, max, and average in a single pass.',
    operations: ['Collector.of', 'supplier', 'accumulator', 'combiner', 'finisher'],
    sampleInput: 'values = [10.0, 20.0, 30.0, 40.0]',
    sampleOutput: 'RunningStats[count=4, sum=100.0, min=10.0, max=40.0, avg=25.0]',
    hint: 'Keep a mutable accumulator class (for sequential and parallel merging) and convert it into an immutable RunningStats record inside the finisher.',
    solution: `// record RunningStats(long count, double sum, double min, double max, double avg) {}
public static RunningStats collectRunningStats(List<Double> values) {
    class Acc {
        long count = 0;
        double sum = 0.0;
        double min = Double.POSITIVE_INFINITY;
        double max = Double.NEGATIVE_INFINITY;
        void add(double v) {
            count++;
            sum += v;
            min = Math.min(min, v);
            max = Math.max(max, v);
        }
        Acc merge(Acc other) {
            count += other.count;
            sum += other.sum;
            min = Math.min(min, other.min);
            max = Math.max(max, other.max);
            return this;
        }
        RunningStats finish() {
            return count == 0
                ? new RunningStats(0, 0.0, 0.0, 0.0, 0.0)
                : new RunningStats(count, sum, min, max, sum / count);
        }
    }
    Collector<Double, Acc, RunningStats> statsCollector = Collector.of(
        Acc::new,
        Acc::add,
        Acc::merge,
        Acc::finish
    );
    return values.stream().collect(statsCollector);
}`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(1) per thread',
  },
  {
    id: 'jstream-biz-parallel-bug',
    title: 'Fix Parallel Stream Shared Mutable State Bug',
    difficulty: 'Hard',
    topic: 'Parallel & Concurrency',
    source: 'Custom Business',
    statement: 'Given code that calls parallelStream().forEach(x -> sharedList.add(x)) and loses elements or throws ArrayIndexOutOfBoundsException, fix it so every matching element is safely collected in deterministic order.',
    operations: ['parallelStream', 'filter', 'map', 'toList'],
    sampleInput: 'nums = [1..10000] filtered for even numbers',
    sampleOutput: '5000 elements (exact count, zero race conditions)',
    hint: 'Never mutate an external ArrayList inside forEach. Use a terminal collector (toList() or Collectors.toList()) so the ForkJoinPool merges thread-local results safely.',
    solution: `// BUGGY (do NOT do this):
// List<Integer> bad = new ArrayList<>();
// nums.parallelStream().filter(n -> n % 2 == 0).forEach(bad::add);

// FIXED:
public static List<Integer> safeParallelFilter(List<Integer> nums) {
    return nums.parallelStream()
        .filter(n -> n % 2 == 0)
        .toList();
}`,
    timeComplexity: 'O(n)',
    spaceComplexity: 'O(n)',
    hybrid: true,
    hybridReason: 'Parallel streams only help when the workload is CPU-heavy and large (typically tens of thousands+ of items with splittable sources like arrays/ArrayLists). For tiny collections or I/O-bound tasks, sequential streams or a plain loop are faster.',
  },
];

export const streamConcepts: StreamConcept[] = [
  {
    id: 'sc-lazy',
    title: 'Lazy evaluation',
    summary: 'Intermediate operations build a pipeline description without executing until a terminal operation runs.',
    quizQuestion: 'What does list.stream().filter(x -> { System.out.println(x); return true; }); print?',
    quizAnswer: 'Nothing — without a terminal operation like count(), forEach(), or toList(), the pipeline never executes.',
  },
  {
    id: 'sc-inter-term',
    title: 'Intermediate vs terminal ops',
    summary: 'Intermediate ops (map, filter, sorted) return a Stream; terminal ops (collect, reduce, count, findFirst) trigger processing and close the stream.',
    quizQuestion: 'Can you chain another filter() after calling forEach()?',
    quizAnswer: 'No. forEach() is terminal and returns void, ending the pipeline.',
  },
  {
    id: 'sc-map-flatmap',
    title: 'map vs flatMap',
    summary: 'map transforms 1 element to 1 result; flatMap transforms 1 element to 0..N elements and flattens the resulting streams into one.',
    quizQuestion: 'Given List<Order> where each Order has List<LineItem>, which op yields Stream<LineItem>?',
    quizAnswer: 'flatMap(order -> order.items().stream()). Using map() would give Stream<List<LineItem>>.',
  },
  {
    id: 'sc-reduce-collect',
    title: 'reduce vs collect',
    summary: 'reduce performs immutable folding into a single value (sum, max, XOR); collect performs mutable reduction into containers (List, Map, StringBuilder).',
    quizQuestion: 'Why is collect(Collectors.toList()) preferred over reduce() for building a List?',
    quizAnswer: 'reduce() should not mutate an accumulator container; copying a list on each step becomes O(n^2) and breaks parallel efficiency.',
  },
  {
    id: 'sc-stateful',
    title: 'Stateful operations',
    summary: 'Operations like distinct(), sorted(), skip(), and limit() must remember previously seen elements or buffer items before emitting downstream.',
    quizQuestion: 'Why can sorted() hurt short-circuiting like findFirst()?',
    quizAnswer: 'sorted() must consume the entire upstream before it knows which element comes first, defeating laziness.',
  },
  {
    id: 'sc-reuse',
    title: 'Stream reuse',
    summary: 'A Stream can only be consumed once. Calling a second terminal operation on the same reference throws IllegalStateException.',
    quizQuestion: 'How do you run two different aggregations on the same source?',
    quizAnswer: 'Keep the Collection (or a Supplier<Stream<T>>) and open a fresh stream — or use Collectors.teeing to compute both in one pass.',
  },
  {
    id: 'sc-optional',
    title: 'Optional',
    summary: 'Terminal ops like max(), min(), findFirst(), and reduce(op) without identity return Optional<T> to make empty inputs explicit.',
    quizQuestion: 'What should you prefer over calling optional.get() directly?',
    quizAnswer: 'Use orElse(), orElseGet(), orElseThrow(), ifPresent(), or map() so empty results cannot trigger NoSuchElementException.',
  },
  {
    id: 'sc-first-any',
    title: 'findFirst vs findAny',
    summary: 'findFirst() respects encounter order even on parallel streams; findAny() may return any matching element faster when parallelized.',
    quizQuestion: 'When should you pick findAny() over findFirst()?',
    quizAnswer: 'When working on a parallel stream where any matching element is acceptable and encounter order does not matter.',
  },
  {
    id: 'sc-parallel',
    title: 'When parallel streams hurt',
    summary: 'Parallel streams share the common ForkJoinPool and add splitting/merging overhead.',
    quizQuestion: 'Name three situations where parallelStream() is usually slower or buggy.',
    quizAnswer: 'Small datasets, poor-splitting sources (LinkedList, Stream.iterate), blocking I/O (starves common pool), or lambdas mutating shared state.',
  },
];

export const streamTopics = [
  'All',
  'Mapping & Ranges',
  'Filtering & Strings',
  'Aggregation',
  'Distinct & Sets',
  'Reduction & Math',
  'Mapping & Sorting',
  'Grouping & Frequency',
  'FlatMap & Reduction',
  'Partitioning & Collectors',
  'Business Data & Collectors',
  'Parallel & Concurrency',
];
