import type { ResourceType, ResourceDifficulty } from "@/types";

// ============================================================
// HackerRank Preparation Syllabus Data
// Source: Faculty Preparation Syllabus – HackerRank Assessment (10 pages)
// Document structure: domain → Unit → Topic → Subtopic → Learning Resources
//
// All resource URLs are extracted directly from the DOCX hyperlinks.
// ============================================================

// HackerRank-specific resource type (no topicId/verified needed since
// resources are directly embedded in their topic, and all are verified
// from the official DOCX source).
export interface HackerRankResource {
  id: string;
  title: string;
  website: string;
  url: string;
  description: string;
  type: ResourceType;
  difficulty: ResourceDifficulty;
}

export interface SyllabusUnit {
  id: string;
  title: string;
  description?: string;
  topics: SyllabusTopic[];
}

export interface SyllabusTopic {
  id: string;
  name: string;
  description?: string;
  subtopics: string[];
  learningResources: HackerRankResource[];
  isOptional?: boolean;
}

export interface SyllabusDomain {
  id: string;
  name: string;
  shortName: string;
  description: string;
  icon: string;
  color: string;
  trainer?: string;
  units: SyllabusUnit[];
}

export interface SyllabusResource {
  id: string;
  domainId: string;
  title: string;
  website: string;
  url: string;
  description: string;
  type: ResourceType;
  difficulty: ResourceDifficulty;
}

// Central registry of all domain-level resources (applicable to entire domain,
// not mapped to a specific topic). These appear under each domain landing page.
export const domainLevelResources: Record<string, SyllabusResource[]> = {
  "dsa-hr": [
    {
      id: "res-dsa-cses",
      domainId: "dsa-hr",
      title: "CSES Problem Set",
      website: "CSES",
      url: "https://cses.fi/problemset/",
      description: "Classic competitive programming problems",
      type: "Practice",
      difficulty: "Intermediate",
    },
    {
      id: "res-dsa-codeforces",
      domainId: "dsa-hr",
      title: "Codeforces Problemset",
      website: "Codeforces",
      url: "https://codeforces.com/problemset",
      description: "Hard problems and live contests",
      type: "Practice",
      difficulty: "Advanced",
    },
    {
      id: "res-dsa-geeksforgeeks",
      domainId: "dsa-hr",
      title: "GeeksforGeeks",
      website: "GeeksforGeeks",
      url: "https://www.geeksforgeeks.org/explore",
      description: "Topic-wise theory and practice questions",
      type: "Article",
      difficulty: "Intermediate",
    },
    {
      id: "res-dsa-nptel",
      domainId: "dsa-hr",
      title: "NPTEL",
      website: "NPTEL",
      url: "https://nptel.ac.in/",
      description: "Full video courses on OS, Networks, DBMS, Cloud",
      type: "Video",
      difficulty: "Beginner",
    },
    {
      id: "res-dsa-leetcode-75",
      domainId: "dsa-hr",
      title: "LeetCode – LeetCode 75",
      website: "LeetCode",
      url: "https://leetcode.com/studyplan/leetcode-75/",
      description: "Short study plan for Category C / B",
      type: "Practice",
      difficulty: "Intermediate",
    },
    {
      id: "res-dsa-leetcode-top-150",
      domainId: "dsa-hr",
      title: "LeetCode – Top Interview 150",
      website: "LeetCode",
      url: "https://leetcode.com/studyplan/top-interview-150/",
      description: "Medium-level interview set for Category B",
      type: "Practice",
      difficulty: "Intermediate",
    },
    {
      id: "res-dsa-hackerrank-cert",
      domainId: "dsa-hr",
      title: "HackerRank Skills Certification",
      website: "HackerRank",
      url: "https://www.hackerrank.com/skills-verification",
      description: "Free certification tests to check your readiness",
      type: "Practice",
      difficulty: "Intermediate",
    },
  ],
  "fs-hr": [
    {
      id: "res-fs-geeksforgeeks",
      domainId: "fs-hr",
      title: "GeeksforGeeks",
      website: "GeeksforGeeks",
      url: "https://www.geeksforgeeks.org/explore",
      description: "Topic-wise theory and practice questions",
      type: "Article",
      difficulty: "Intermediate",
    },
    {
      id: "res-fs-nptel",
      domainId: "fs-hr",
      title: "NPTEL",
      website: "NPTEL",
      url: "https://nptel.ac.in/",
      description: "Full video courses on OS, Networks, DBMS, Cloud",
      type: "Video",
      difficulty: "Beginner",
    },
    {
      id: "res-fs-hackerrank-cert",
      domainId: "fs-hr",
      title: "HackerRank Skills Certification",
      website: "HackerRank",
      url: "https://www.hackerrank.com/skills-verification",
      description: "Free certification tests to check your readiness",
      type: "Practice",
      difficulty: "Intermediate",
    },
  ],
  "oscn-hr": [
    {
      id: "res-oscn-geeksforgeeks",
      domainId: "oscn-hr",
      title: "GeeksforGeeks",
      website: "GeeksforGeeks",
      url: "https://www.geeksforgeeks.org/explore",
      description: "Topic-wise theory and practice questions",
      type: "Article",
      difficulty: "Intermediate",
    },
    {
      id: "res-oscn-nptel",
      domainId: "oscn-hr",
      title: "NPTEL",
      website: "NPTEL",
      url: "https://nptel.ac.in/",
      description: "Full video courses on OS, Networks, DBMS, Cloud",
      type: "Video",
      difficulty: "Beginner",
    },
    {
      id: "res-oscn-hackerrank-cert",
      domainId: "oscn-hr",
      title: "HackerRank Skills Certification",
      website: "HackerRank",
      url: "https://www.hackerrank.com/skills-verification",
      description: "Free certification tests to check your readiness",
      type: "Practice",
      difficulty: "Intermediate",
    },
  ],
  "sd-hr": [
    {
      id: "res-sd-geeksforgeeks",
      domainId: "sd-hr",
      title: "GeeksforGeeks",
      website: "GeeksforGeeks",
      url: "https://www.geeksforgeeks.org/explore",
      description: "Topic-wise theory and practice questions",
      type: "Article",
      difficulty: "Intermediate",
    },
    {
      id: "res-sd-nptel",
      domainId: "sd-hr",
      title: "NPTEL",
      website: "NPTEL",
      url: "https://nptel.ac.in/",
      description: "Full video courses on OS, Networks, DBMS, Cloud",
      type: "Video",
      difficulty: "Beginner",
    },
    {
      id: "res-sd-hackerrank-cert",
      domainId: "sd-hr",
      title: "HackerRank Skills Certification",
      website: "HackerRank",
      url: "https://www.hackerrank.com/skills-verification",
      description: "Free certification tests to check your readiness",
      type: "Practice",
      difficulty: "Intermediate",
    },
  ],
  "ai-hr": [
    {
      id: "res-ai-geeksforgeeks",
      domainId: "ai-hr",
      title: "GeeksforGeeks",
      website: "GeeksforGeeks",
      url: "https://www.geeksforgeeks.org/explore",
      description: "Topic-wise theory and practice questions",
      type: "Article",
      difficulty: "Intermediate",
    },
    {
      id: "res-ai-nptel",
      domainId: "ai-hr",
      title: "NPTEL",
      website: "NPTEL",
      url: "https://nptel.ac.in/",
      description: "Full video courses on OS, Networks, DBMS, Cloud",
      type: "Video",
      difficulty: "Beginner",
    },
    {
      id: "res-ai-hackerrank-ai",
      domainId: "ai-hr",
      title: "HackerRank – Artificial Intelligence",
      website: "HackerRank",
      url: "https://www.hackerrank.com/domains/ai",
      description: "AI / ML problems on HackerRank",
      type: "Practice",
      difficulty: "Intermediate",
    },
    {
      id: "res-ai-hackerrank-cert",
      domainId: "ai-hr",
      title: "HackerRank Skills Certification",
      website: "HackerRank",
      url: "https://www.hackerrank.com/skills-verification",
      description: "Free certification tests to check your readiness",
      type: "Practice",
      difficulty: "Intermediate",
    },
  ],
  "dbms-hr": [
    {
      id: "res-dbms-geeksforgeeks",
      domainId: "dbms-hr",
      title: "GeeksforGeeks",
      website: "GeeksforGeeks",
      url: "https://www.geeksforgeeks.org/explore",
      description: "Topic-wise theory and practice questions",
      type: "Article",
      difficulty: "Intermediate",
    },
    {
      id: "res-dbms-nptel",
      domainId: "dbms-hr",
      title: "NPTEL",
      website: "NPTEL",
      url: "https://nptel.ac.in/",
      description: "Full video courses on OS, Networks, DBMS, Cloud",
      type: "Video",
      difficulty: "Beginner",
    },
    {
      id: "res-dbms-hackerrank-cert",
      domainId: "dbms-hr",
      title: "HackerRank Skills Certification",
      website: "HackerRank",
      url: "https://www.hackerrank.com/skills-verification",
      description: "Free certification tests to check your readiness",
      type: "Practice",
      difficulty: "Intermediate",
    },
  ],
  "devops-hr": [
    {
      id: "res-devops-geeksforgeeks",
      domainId: "devops-hr",
      title: "GeeksforGeeks",
      website: "GeeksforGeeks",
      url: "https://www.geeksforgeeks.org/explore",
      description: "Topic-wise theory and practice questions",
      type: "Article",
      difficulty: "Intermediate",
    },
    {
      id: "res-devops-nptel",
      domainId: "devops-hr",
      title: "NPTEL",
      website: "NPTEL",
      url: "https://nptel.ac.in/",
      description: "Full video courses on OS, Networks, DBMS, Cloud",
      type: "Video",
      difficulty: "Beginner",
    },
    {
      id: "res-devops-roadmap",
      domainId: "devops-hr",
      title: "roadmap.sh – DevOps",
      website: "roadmap.sh",
      url: "https://roadmap.sh/devops",
      description: "Topic checklist for the whole domain",
      type: "Article",
      difficulty: "Beginner",
    },
    {
      id: "res-devops-hackerrank-cert",
      domainId: "devops-hr",
      title: "HackerRank Skills Certification",
      website: "HackerRank",
      url: "https://www.hackerrank.com/skills-verification",
      description: "Free certification tests to check your readiness",
      type: "Practice",
      difficulty: "Intermediate",
    },
  ],
};

// ============================================================
// 1. DSA & Competitive Coding
// ============================================================

export const dsaSyllabusDomain: SyllabusDomain = {
  id: "dsa-hr",
  name: "DSA & Competitive Coding",
  shortName: "DSA",
  description:
    "This is the most heavily tested domain. The paper will have coding questions at three levels, so prepare from the foundation level upwards.",
  icon: "BarChart3",
  color: "bg-blue-500",
  trainer: "Neeraj Sharma (E19761)",
  units: [
    {
      id: "dsa-hr-unit-1",
      title: "Unit 1 – Language and libraries",
      description: "Foundation: syntax, STL, built-in functions, and Big-O analysis.",
      topics: [
        {
          id: "dsa-hr-t1-1",
          name: "Syntax, loops, functions, input / output",
          subtopics: [
            "Variable declarations and scopes",
            "Conditional statements (if/else, switch)",
            "Loops (for, while, do-while)",
            "Function definition and invocation",
            "Input and output operations",
          ],
          learningResources: [
            {
              id: "res-dsa-1-1",
              title: "HackerRank – Interview Preparation Kit",
              website: "HackerRank",
              url: "https://www.hackerrank.com/interview/preparation-kits",
              description: "Topic-wise problems in the same format as the test",
              type: "Practice",
              difficulty: "Intermediate",
            },
            {
              id: "res-dsa-1-2",
              title: "W3Schools: C++ / Java / Python",
              website: "W3Schools",
              url: "https://www.w3schools.com/cpp/",
              description: "Language fundamentals with examples",
              type: "Article",
              difficulty: "Beginner",
            },
          ],
        },
        {
          id: "dsa-hr-t1-2",
          name: "STL / standard library: vector, pair, map, set, stack, queue, unordered_map, unordered_set, iterators",
          subtopics: [
            "vector – dynamic arrays",
            "pair, map, set – key-value and unique-key containers",
            "stack, queue – LIFO and FIFO structures",
            "unordered_map, unordered_set – hash-based containers",
            "Iterators – traversing containers",
          ],
          learningResources: [
            {
              id: "res-dsa-1-3",
              title: "HackerRank – Data Structures",
              website: "HackerRank",
              url: "https://www.hackerrank.com/domains/data-structures",
              description: "Arrays, linked lists, stacks, trees, tries",
              type: "Practice",
              difficulty: "Intermediate",
            },
          ],
        },
        {
          id: "dsa-hr-t1-3",
          name: "Built-in functions for arrays and strings",
          subtopics: [
            "Array built-in functions (sort, reverse, fill, etc.)",
            "String built-in functions (find, substr, length, etc.)",
            "Common utility functions",
          ],
          learningResources: [
            {
              id: "res-dsa-1-4",
              title: "HackerRank – Algorithms",
              website: "HackerRank",
              url: "https://www.hackerrank.com/domains/algorithms",
              description: "Sorting, searching, greedy, DP, graphs",
              type: "Practice",
              difficulty: "Intermediate",
            },
          ],
        },
        {
          id: "dsa-hr-t1-4",
          name: "Time and space complexity (Big-O)",
          subtopics: [
            "Big-O notation",
            "Time complexity analysis of loops and recursion",
            "Space complexity analysis",
            "Best, average, and worst case analysis",
          ],
          learningResources: [
            {
              id: "res-dsa-1-5",
              title: "GeeksforGeeks: Analysis of Algorithms",
              website: "GeeksforGeeks",
              url: "https://www.geeksforgeeks.org/analysis-of-algorithms/",
              description: "Time complexity and Big-O",
              type: "Article",
              difficulty: "Beginner",
            },
          ],
        },
      ],
    },
    {
      id: "dsa-hr-unit-2",
      title: "Unit 2 – Arrays, strings and searching",
      description: "Array traversal, searching, sort, binary search, hashing, prefix sums, two pointers, sliding window.",
      topics: [
        {
          id: "dsa-hr-t2-1",
          name: "Array traversal, searching, built-in sort, binary search",
          subtopics: [
            "Linear traversal of arrays",
            "Linear search vs binary search",
            "Built-in sort algorithms",
            "Binary search implementation",
            "Lower bound and upper bound",
            "Sorting algorithms (bubble, selection, insertion, merge, quick sort)",
          ],
          learningResources: [
            {
              id: "res-dsa-2-1",
              title: "HackerRank – Algorithms",
              website: "HackerRank",
              url: "https://www.hackerrank.com/domains/algorithms",
              description: "Sorting, searching, greedy, DP, graphs",
              type: "Practice",
              difficulty: "Intermediate",
            },
            {
              id: "res-dsa-2-2",
              title: "GeeksforGeeks: Sliding Window Technique",
              website: "GeeksforGeeks",
              url: "https://www.geeksforgeeks.org/dsa/sliding-window-problems-identify-solve-and-interview-questions/",
              description: "Sliding window explained with examples",
              type: "Article",
              difficulty: "Beginner",
            },
            {
              id: "res-dsa-2-3",
              title: "TutorialsPoint: Arrays in C++",
              website: "TutorialsPoint",
              url: "https://www.tutorialspoint.com/cplusplus/cpp_arrays.htm",
              description: "Array concepts and operations",
              type: "Article",
              difficulty: "Beginner",
            },
          ],
        },
        {
          id: "dsa-hr-t2-2",
          name: "String class and common string manipulation",
          subtopics: [
            "String initialization and access",
            "String concatenation and comparison",
            "Substring search",
            "String reversal and palindrome checks",
            "Common string methods",
          ],
          learningResources: [
            {
              id: "res-dsa-2-4",
              title: "HackerRank – Data Structures",
              website: "HackerRank",
              url: "https://www.hackerrank.com/domains/data-structures",
              description: "Arrays, linked lists, stacks, trees, tries",
              type: "Practice",
              difficulty: "Intermediate",
            },
            {
              id: "res-dsa-2-5",
              title: "LeetCode – Array Problems",
              website: "LeetCode",
              url: "https://leetcode.com/problem-list/array/",
              description: "Array interview problems collection",
              type: "Practice",
              difficulty: "Intermediate",
            },
          ],
        },
        {
          id: "dsa-hr-t2-3",
          name: "Hashing – frequency and counting problems",
          subtopics: [
            "Hash function basics",
            "Frequency counting with hash maps",
            "Counting problems (e.g., count occurrences)",
            "Duplicate detection",
          ],
          learningResources: [
            {
              id: "res-dsa-2-6",
              title: "HackerRank – Hashing Challenges",
              website: "HackerRank",
              url: "https://www.hackerrank.com/interview/interview-preparation-kit/dictionaries-hashmaps/challenges",
              description: "Hashing coding challenges",
              type: "Practice",
              difficulty: "Intermediate",
            },
            {
              id: "res-dsa-2-7",
              title: "GeeksforGeeks: Hashing Tutorial",
              website: "GeeksforGeeks",
              url: "https://www.geeksforgeeks.org/dsa/introduction-to-hashing-2/",
              description: "Hashing concepts and collision handling",
              type: "Article",
              difficulty: "Beginner",
            },
          ],
        },
        {
          id: "dsa-hr-t2-4",
          name: "Prefix sums, two pointers, sliding window",
          subtopics: [
            "Prefix sum array construction",
            "Range sum queries using prefix sums",
            "Two pointers technique",
            "Sliding window for subarray problems",
            "Variable vs fixed-size sliding window",
          ],
          learningResources: [
            {
              id: "res-dsa-2-8",
              title: "HackerRank – Algorithms",
              website: "HackerRank",
              url: "https://www.hackerrank.com/domains/algorithms",
              description: "Sorting, searching, greedy, DP, graphs",
              type: "Practice",
              difficulty: "Intermediate",
            },
            {
              id: "res-dsa-2-9",
              title: "Programiz: Hash Table in Python",
              website: "Programiz",
              url: "https://www.programiz.com/dsa/hash-table",
              description: "Hash table implementation in Python",
              type: "Article",
              difficulty: "Beginner",
            },
          ],
        },
      ],
    },
    {
      id: "dsa-hr-unit-3",
      title: "Unit 3 – Linear data structures and recursion",
      description: "Linked list, stack and queue operations; monotonic stack; recursion and backtracking.",
      topics: [
        {
          id: "dsa-hr-t3-1",
          name: "Linked list, stack and queue operations",
          subtopics: [
            "Singly linked list creation and traversal",
            "Doubly linked list operations",
            "Stack operations (push, pop, peek)",
            "Queue operations (enqueue, dequeue)",
            "Linked list vs array comparison",
            "Circular queues",
          ],
          learningResources: [
            {
              id: "res-dsa-3-1",
              title: "HackerRank – Linked List Challenges",
              website: "HackerRank",
              url: "https://www.hackerrank.com/domains/data-structures/linked-lists",
              description: "Linked list coding challenges",
              type: "Practice",
              difficulty: "Beginner",
            },
            {
              id: "res-dsa-3-2",
              title: "GeeksforGeeks: Linked List Operations",
              website: "GeeksforGeeks",
              url: "https://www.geeksforgeeks.org/data-structures/linked-list/",
              description: "Linked list operations and problems",
              type: "Article",
              difficulty: "Beginner",
            },
          ],
        },
        {
          id: "dsa-hr-t3-2",
          name: "Monotonic stack",
          subtopics: [
            "Monotonic increasing stack",
            "Monotonic decreasing stack",
            "Next greater element problems",
            "Applications in array problems",
          ],
          learningResources: [
            {
              id: "res-dsa-3-3",
              title: "Programiz: Linked List in Python",
              website: "Programiz",
              url: "https://www.programiz.com/dsa/linked-list",
              description: "Python linked list implementation",
              type: "Article",
              difficulty: "Beginner",
            },
            {
              id: "res-dsa-3-4",
              title: "VisuAlgo: Stack and Queue",
              website: "VisuAlgo",
              url: "https://visualgo.net/en/list",
              description: "Visual explanation of stack and queue operations",
              type: "Interactive Tutorial",
              difficulty: "Beginner",
            },
          ],
        },
        {
          id: "dsa-hr-t3-3",
          name: "Recursion and backtracking",
          subtopics: [
            "Base case and recursive step",
            "Recursive vs iterative solutions",
            "Backtracking basics",
            "N-Queens and permutation examples",
            "Tower of Hanoi",
          ],
          learningResources: [
            {
              id: "res-dsa-3-5",
              title: "Programiz: Recursion in Python",
              website: "Programiz",
              url: "https://www.programiz.com/python-programming/recursion",
              description: "Recursion tutorial with examples",
              type: "Article",
              difficulty: "Beginner",
            },
            {
              id: "res-dsa-3-6",
              title: "LeetCode: Tree Problems",
              website: "LeetCode",
              url: "https://leetcode.com/problems/tagged/tree/",
              description: "Tree-related interview problems",
              type: "Practice",
              difficulty: "Intermediate",
            },
          ],
        },
      ],
    },
    {
      id: "dsa-hr-unit-4",
      title: "Unit 4 – Trees and graphs",
      description: "Tree traversals, BST, LCA, DFS on trees; Graph BFS, DFS, Dijkstra, DSU, topological sort.",
      topics: [
        {
          id: "dsa-hr-t4-1",
          name: "Tree traversals, BST problems, LCA, DFS on trees",
          subtopics: [
            "Inorder, preorder, postorder traversal",
            "Level order traversal",
            "BST insertion, deletion, search",
            "Lowest Common Ancestor in BST",
            "Depth-first search on trees",
            "Balanced tree concepts",
          ],
          learningResources: [          ],
        },
        {
          id: "dsa-hr-t4-2",
          name: "Graphs – BFS, DFS, Dijkstra, union-find (DSU), topological sort",
          subtopics: [
            "Graph representation (adjacency list, matrix)",
            "Breadth-first search (BFS)",
            "Depth-first search (DFS)",
            "Dijkstra's shortest path algorithm",
            "Union-find / disjoint set union (DSU)",
            "Topological sort of DAG",
            "Cycle detection",
            "Minimum spanning trees (Prim and Kruskal)",
            "Bellman-Ford shortest path algorithm",
          ],
          learningResources: [
            {
              id: "res-dsa-4-3",
              title: "HackerRank – Algorithms",
              website: "HackerRank",
              url: "https://www.hackerrank.com/domains/algorithms",
              description: "Sorting, searching, greedy, DP, graphs",
              type: "Practice",
              difficulty: "Intermediate",
            },          ],
        },
      ],
    },
    {
      id: "dsa-hr-unit-5",
      title: "Unit 5 – Greedy and Dynamic Programming",
      description: "Greedy and interval problems; DP 1D/2D, knapsack, LIS, LCS, grid DP, partition problems; DP on trees, bitmask DP.",
      topics: [
        {
          id: "dsa-hr-t5-1",
          name: "Greedy and interval problems",
          subtopics: [
            "Greedy choice property",
            "Activity selection problem",
            "Interval scheduling",
            "Huffman coding",
            "Fractional knapsack",
            "Divide and conquer",
            "Memoization",
            "Tabulation",
            "Bit manipulation",
          ],
          learningResources: [
            {
              id: "res-dsa-5-1",
              title: "HackerRank – Algorithm Practice",
              website: "HackerRank",
              url: "https://www.hackerrank.com/domains/algorithms",
              description: "Algorithm problems by topic",
              type: "Practice",
              difficulty: "Intermediate",
            },
            {
              id: "res-dsa-5-2",
              title: "GeeksforGeeks: Analysis of Algorithms",
              website: "GeeksforGeeks",
              url: "https://www.geeksforgeeks.org/analysis-of-algorithms/",
              description: "Time complexity and Big-O",
              type: "Article",
              difficulty: "Beginner",
            },
          ],
        },
        {
          id: "dsa-hr-t5-2",
          name: "DP: 1D / 2D, knapsack, LIS, LCS, grid DP, partition problems",
          subtopics: [
            "1D DP (Fibonacci, climbing stairs)",
            "2D DP (grid problems)",
            "0/1 Knapsack and unbounded knapsack",
            "Longest Increasing Subsequence (LIS)",
            "Longest Common Subsequence (LCS)",
            "Grid DP problems",
            "Partition problems",
            "Coin change",
          ],
          learningResources: [
            {
              id: "res-dsa-5-3",
              title: "GeeksforGeeks: DP Tutorial",
              website: "GeeksforGeeks",
              url: "https://www.geeksforgeeks.org/dynamic-programming/",
              description: "Dynamic programming concepts",
              type: "Article",
              difficulty: "Intermediate",
            },
            {
              id: "res-dsa-5-4",
              title: "LeetCode – Dynamic Programming plan",
              website: "LeetCode",
              url: "https://leetcode.com/studyplan/dynamic-programming/",
              description: "DP practice for Category A",
              type: "Practice",
              difficulty: "Intermediate",
            },
          ],
        },
        {
          id: "dsa-hr-t5-3",
          name: "DP on trees, bitmask DP",
          subtopics: [
            "Tree DP problems",
            "Bitmask DP basics",
            "Traveling Salesman with bitmask",
            "Subset sum with bitmask",
          ],
          learningResources: [
            {
              id: "res-dsa-5-5",
              title: "Programiz: Recursion and Backtracking",
              website: "Programiz",
              url: "https://www.programiz.com/python-programming/recursion",
              description: "Recursion tutorial with examples",
              type: "Article",
              difficulty: "Beginner",
            },
            {
              id: "res-dsa-5-6",
              title: "GeeksforGeeks: Greedy Algorithms",
              website: "GeeksforGeeks",
              url: "https://www.geeksforgeeks.org/greedy-algorithms/",
              description: "Greedy algorithm examples and problems",
              type: "Article",
              difficulty: "Intermediate",
            },
          ],
        },
      ],
    },
    {
      id: "dsa-hr-unit-6",
      title: "Unit 6 – Advanced structures and contest practice",
      description: "Trie, segment tree; hard greedy and contest-pattern problems; timed mixed problem sets.",
      topics: [
        {
          id: "dsa-hr-t6-1",
          name: "Trie, segment tree",
          subtopics: [
            "Trie insertion, search, delete",
            "Segment tree construction and queries",
            "Lazy propagation in segment tree",
            "Applications of Trie (prefix matching, autocomplete)",
          ],
          learningResources: [
            {
              id: "res-dsa-6-1",
              title: "HackerRank – Algorithm Practice",
              website: "HackerRank",
              url: "https://www.hackerrank.com/domains/algorithms",
              description: "Algorithm problems by topic",
              type: "Practice",
              difficulty: "Intermediate",
            },          ],
        },
        {
          id: "dsa-hr-t6-2",
          name: "Hard greedy and contest-pattern problems",
          subtopics: [
            "Advanced greedy problems",
            "Contest-style pattern problems",
            "Meet-in-the-middle technique",
          ],
          learningResources: [
            {
              id: "res-dsa-6-3",
              title: "LeetCode: Trie Problems",
              website: "LeetCode",
              url: "https://leetcode.com/problems/tagged/trie/",
              description: "Trie interview problems",
              type: "Practice",
              difficulty: "Intermediate",
            },
            {
              id: "res-dsa-6-4",
              title: "Codeforces Problemset",
              website: "Codeforces",
              url: "https://codeforces.com/problemset",
              description: "Hard problems and live contests",
              type: "Practice",
              difficulty: "Advanced",
            },
          ],
        },
        {
          id: "dsa-hr-t6-3",
          name: "Timed mixed problem sets (easy, medium and hard)",
          subtopics: [
            "Easy problem sets (speed building)",
            "Medium problem sets (interview preparation)",
            "Hard problem sets (competitive programming)",
            "Timed contests and mock tests",
          ],
          learningResources: [            {
              id: "res-dsa-6-6",
              title: "Timed mixed problem sets",
              website: "HackerRank",
              url: "https://www.hackerrank.com/contests",
              description: "Timed mixed problem sets (easy, medium and hard)",
              type: "Practice",
              difficulty: "Intermediate",
            },
          ],
        },
        {
          id: "dsa-hr-t6-4",
          name: "Heaps and priority queues",
          subtopics: [
            "Heap construction (build heap)",
            "Priority queue operations",
            "k largest elements",
          ],
          learningResources: [
            {
              id: "res-dsa-6-7",
              title: "HackerRank – Algorithm Practice",
              website: "HackerRank",
              url: "https://www.hackerrank.com/domains/algorithms",
              description: "Algorithm problems by topic",
              type: "Practice",
              difficulty: "Intermediate",
            },
          ],
        },
      ],
    },
  ],
};

// Practice note for DSA domain
export const dsaPracticeNote =
  "Practice: LeetCode / HackerRank medium sets for Units 2–4; hard sets and timed contests for Units 5–6.";

// ============================================================
// 2. Full Stack Development (MERN)
// ============================================================

export const fsSyllabusDomain: SyllabusDomain = {
  id: "fs-hr",
  name: "Full Stack Development (MERN)",
  shortName: "Full Stack",
  description:
    "SDE, software engineer and web developer JDs ask for one front-end and one back-end stack (usually MERN or Java Spring Boot / Python Django with React).",
  icon: "Code2",
  color: "bg-amber-500",
  trainer: "Venkatesh K (19930)",
  units: [
    {
      id: "fs-hr-unit-1",
      title: "Unit 1 – Front-end basics",
      description: "HTML5 – semantic structure and forms; CSS – box model, Flexbox, Grid, responsive design, Tailwind.",
      topics: [
        {
          id: "fs-hr-t1-1",
          name: "HTML5 – semantic structure and forms",
          subtopics: [
            "Semantic HTML5 elements (header, nav, main, section, article, footer)",
            "Form inputs, labels, validation",
            "Accessibility attributes (aria-label, role)",
            "Selectors and specificity",
            "Array methods (map, filter, reduce)",
          ],
          learningResources: [
            {
              id: "res-fs-1-1",
              title: "W3Schools: HTML",
              website: "W3Schools",
              url: "https://www.w3schools.com/html/",
              description: "HTML tutorial",
              type: "Article",
              difficulty: "Beginner",
            },
            {
              id: "res-fs-1-2",
              title: "MDN – Learn web development",
              website: "MDN",
              url: "https://developer.mozilla.org/en-US/docs/Learn",
              description: "HTML, CSS, JavaScript reference",
              type: "Article",
              difficulty: "Beginner",
            },
          ],
        },
        {
          id: "fs-hr-t1-2",
          name: "CSS – box model, Flexbox, Grid, responsive design, Tailwind",
          subtopics: [
            "CSS box model (margin, border, padding, content)",
            "Flexbox (flex direction, justify-content, align-items)",
            "CSS Grid (grid-template-columns, grid-template-rows)",
            "Responsive design with media queries",
            "Tailwind utility-first CSS",
          ],
          learningResources: [
            {
              id: "res-fs-1-3",
              title: "W3Schools: CSS",
              website: "W3Schools",
              url: "https://www.w3schools.com/css/",
              description: "CSS tutorial",
              type: "Article",
              difficulty: "Beginner",
            },
            {
              id: "res-fs-1-4",
              title: "fullStackOpen",
              website: "Full Stack Open",
              url: "https://fullstackopen.com/en/",
              description: "Complete React + Node + MongoDB course",
              type: "Article",
              difficulty: "Intermediate",
            },
          ],
        },
      ],
    },
    {
      id: "fs-hr-unit-2",
      title: "Unit 2 – JavaScript",
      description: "ES6 features, DOM manipulation, events; Asynchronous JS – callbacks, promises, async / await, fetch.",
      topics: [
        {
          id: "fs-hr-t2-1",
          name: "ES6 features, DOM manipulation, events",
          subtopics: [
            "Arrow functions, destructuring, spread/rest operators",
            "Template literals, default parameters",
            "DOM selection and manipulation",
            "Event handling and bubbling",
            "Custom events",
          ],
          learningResources: [
            {
              id: "res-fs-2-1",
              title: "HackerRank – 10 Days of JavaScript",
              website: "HackerRank",
              url: "https://www.hackerrank.com/domains/tutorials/10-days-of-javascript",
              description: "JavaScript basics in HackerRank's editor",
              type: "Practice",
              difficulty: "Beginner",
            },
            {
              id: "res-fs-2-2",
              title: "MDN: JavaScript basics",
              website: "MDN",
              url: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript",
              description: "JavaScript fundamentals and advanced topics",
              type: "Article",
              difficulty: "Beginner",
            },
          ],
        },
        {
          id: "fs-hr-t2-2",
          name: "Asynchronous JS – callbacks, promises, async / await, fetch",
          subtopics: [
            "Callbacks pattern",
            "Promise constructor, .then(), .catch()",
            "async / await syntax",
            "Fetch API and error handling",
            "Error boundaries and loading states",
          ],
          learningResources: [
            {
              id: "res-fs-2-3",
              title: "LeetCode – 30 Days of JavaScript",
              website: "LeetCode",
              url: "https://leetcode.com/studyplan/30-days-of-javascript/",
              description: "Closures, promises, async JS",
              type: "Practice",
              difficulty: "Intermediate",
            },
            {
              id: "res-fs-2-4",
              title: "MDN: Fetch API",
              website: "MDN",
              url: "https://developer.mozilla.org/en-US/docs/Web/API/Fetch_API",
              description: "Fetch resource request",
              type: "Article",
              difficulty: "Intermediate",
            },
          ],
        },
      ],
    },
    {
      id: "fs-hr-unit-3",
      title: "Unit 3 – React",
      description: "Components, props, state; Hooks – useState, useEffect; Routing and forms; State management and API integration (REST, fetch / axios).",
      topics: [
        {
          id: "fs-hr-t3-1",
          name: "Components, props, state",
          subtopics: [
            "Functional components",
            "Props and prop types",
            "State with useState",
            "Component composition",
            "Conditional rendering and lists",
            "Component lifecycle concepts",
          ],
          learningResources: [
            {
              id: "res-fs-3-1",
              title: "React – official tutorial",
              website: "React",
              url: "https://react.dev/learn",
              description: "Components, props, state, hooks",
              type: "Article",
              difficulty: "Beginner",
            },
          ],
        },
        {
          id: "fs-hr-t3-2",
          name: "Hooks – useState, useEffect",
          subtopics: [
            "useState for local state",
            "useEffect for side effects",
            "Dependency array",
            "Cleanup function",
            "Rules of hooks",
          ],
          learningResources: [
            {
              id: "res-fs-3-2",
              title: "freeCodeCamp",
              website: "freeCodeCamp",
              url: "https://www.freecodecamp.org/learn",
              description: "Hands-on responsive web design and back-end projects",
              type: "Article",
              difficulty: "Beginner",
            },
          ],
        },
        {
          id: "fs-hr-t3-3",
          name: "Routing and forms",
          subtopics: [
            "Client-side routing (React Router)",
            "Route parameters and nested routes",
            "Controlled vs uncontrolled forms",
            "Form validation",
          ],
          learningResources: [],
        },
        {
          id: "fs-hr-t3-4",
          name: "State management and API integration (REST, fetch / axios)",
          subtopics: [
            "Lifting state up",
            "Context API",
            "REST API integration with fetch / axios",
            "Loading and error states in API calls",
          ],
          learningResources: [],
        },
      ],
    },
    {
      id: "fs-hr-unit-4",
      title: "Unit 4 – Back-end",
      description: "Node.js and Express – routing, middleware, REST API design; API testing with Postman.",
      topics: [
        {
          id: "fs-hr-t4-1",
          name: "Node.js and Express – routing, middleware, REST API design",
          subtopics: [
            "Node.js runtime and modules",
            "Express server setup",
            "Routing and route handlers",
            "Middleware functions",
            "REST API design principles",
            "Request and response handling",
            "Error handling",
            "API validation",
            "Pagination and filtering",
            "JSON data exchange",
            "CORS",
          ],
          learningResources: [
            {
              id: "res-fs-4-1",
              title: "fullStackOpen",
              website: "Full Stack Open",
              url: "https://fullstackopen.com/en/",
              description: "Complete React + Node + MongoDB course",
              type: "Article",
              difficulty: "Intermediate",
            },
          ],
        },
        {
          id: "fs-hr-t4-2",
          name: "API testing with Postman",
          subtopics: [
            "Sending requests with Postman",
            "Testing GET, POST, PUT, DELETE endpoints",
            "Collections and environments",
            "Automated testing with Postman",
          ],
          learningResources: [],
        },
      ],
    },
    {
      id: "fs-hr-unit-5",
      title: "Unit 5 – Database and security",
      description: "MongoDB with Mongoose, SQL basics, CRUD, schema design; Authentication – JWT, sessions, protected routes, role-based access.",
      topics: [
        {
          id: "fs-hr-t5-1",
          name: "MongoDB with Mongoose, SQL basics, CRUD, schema design",
          subtopics: [
            "MongoDB document model",
            "Mongoose schemas and models",
            "CRUD operations with Mongoose",
            "SQL basics (SELECT, INSERT, UPDATE, DELETE)",
            "Schema design for relational and document data",
          ],
          learningResources: [
            {
              id: "res-fs-5-1",
              title: "MongoDB University",
              website: "MongoDB University",
              url: "https://learn.mongodb.com/",
              description: "Free MongoDB courses (CRUD, aggregation, indexing)",
              type: "Article",
              difficulty: "Beginner",
            },
          ],
        },
        {
          id: "fs-hr-t5-2",
          name: "Authentication – JWT, sessions, protected routes, role-based access",
          subtopics: [
            "JSON Web Tokens (JWT)",
            "Session-based authentication",
            "Protected routes and middleware",
            "Role-based access control (RBAC)",
            "Password hashing and security",
            "SQL/NoSQL injection",
            "XSS",
            "CSRF",
            "Environment variables and secrets management",
          ],
          learningResources: [],
        },
      ],
    },
    {
      id: "fs-hr-unit-6",
      title: "Unit 6 – Build, test and deploy",
      description: "Building a complete MERN application; unit and integration testing; deployment on Vercel / Render, Docker basics.",
      topics: [
        {
          id: "fs-hr-t6-1",
          name: "Building a complete MERN application",
          subtopics: [
            "Full-stack project structure",
            "Connecting front-end to back-end",
            "Environment variables",
            "Production build",
          ],
          learningResources: [],
        },
        {
          id: "fs-hr-t6-2",
          name: "Unit and integration testing",
          subtopics: [
            "Unit testing with Jest",
            "Integration testing",
            "Testing React components",
            "Testing API endpoints",
            "Git and GitHub integration",
          ],
          learningResources: [],
        },
        {
          id: "fs-hr-t6-3",
          name: "Deployment on Vercel / Render, Docker basics",
          subtopics: [
            "Deploying to Vercel",
            "Deploying to Render",
            "Dockerfile basics",
            "Docker Compose for multi-container apps",
            "Containerizing a MERN app",
          ],
          learningResources: [
            {
              id: "res-fs-6-1",
              title: "Docker – Get started",
              website: "Docker",
              url: "https://docs.docker.com/get-started/",
              description: "Images, containers, Compose",
              type: "Article",
              difficulty: "Beginner",
            },
          ],
        },
      ],
    },
  ],
};

export const fsPracticeNote = "";

// ============================================================
// 3. Operating Systems & Computer Networks
// ============================================================

export const oscnSyllabusDomain: SyllabusDomain = {
  id: "oscn-hr",
  name: "Operating Systems & Computer Networks",
  shortName: "OS & CN",
  description:
    "The first four units cover Operating Systems and the next four cover Computer Networks. Revise the numericals in both – scheduling, page replacement and subnetting questions come up often.",
  icon: "Cpu",
  color: "bg-rose-500",
  trainer: "Tushar (E19866)",
  units: [
    {
      id: "oscn-hr-unit-1",
      title: "Unit 1 – OS basics, processes and threads",
      description: "Types of OS, functions of an OS, system calls; Process states, PCB, process vs thread, IPC basics.",
      topics: [
        {
          id: "oscn-hr-t1-1",
          name: "Types of OS, functions of an OS, system calls",
          subtopics: [
            "Batch, time-sharing, real-time, distributed OS",
            "Functions of an operating system",
            "System calls and API",
            "Kernel vs user mode",
            "OS architecture",
            "Kernel and shell",
            "Inter-process communication (IPC)",
            "Waiting time and turnaround time calculations",
          ],
          learningResources: [
            {
              id: "res-oscn-1-1",
              title: "OSTEP – free OS textbook",
              website: "OSTEP",
              url: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
              description: "Processes, scheduling, memory, concurrency",
              type: "Article",
              difficulty: "Beginner",
            },
            {
              id: "res-oscn-1-2",
              title: "GeeksforGeeks: OS Fundamentals",
              website: "GeeksforGeeks",
              url: "https://www.geeksforgeeks.org/operating-systems/",
              description: "OS concepts tutorial",
              type: "Article",
              difficulty: "Beginner",
            },
          ],
        },
        {
          id: "oscn-hr-t1-2",
          name: "Process states, PCB, process vs thread, IPC basics",
          subtopics: [
            "Process states (new, ready, running, waiting, terminated)",
            "Process Control Block (PCB)",
            "Process vs thread differences",
            "Inter-process communication basics",
          ],
          learningResources: [
            {
              id: "res-oscn-1-3",
              title: "LeetCode – Concurrency problems",
              website: "LeetCode",
              url: "https://leetcode.com/problemset/concurrency/",
              description: "Multithreading, mutex, semaphore coding",
              type: "Practice",
              difficulty: "Intermediate",
            },
          ],
        },
      ],
    },
    {
      id: "oscn-hr-unit-2",
      title: "Unit 2 – CPU scheduling, synchronization and deadlock",
      description: "FCFS, SJF, Round Robin, Priority – numericals; Critical section, mutex, semaphores; Deadlock conditions, prevention, avoidance (Banker's algorithm).",
      topics: [
        {
          id: "oscn-hr-t2-1",
          name: "FCFS, SJF, Round Robin, Priority – numericals on waiting and turnaround time",
          subtopics: [
            "First-Come, First-Served (FCFS)",
            "Shortest Job First (SJF)",
            "Round Robin scheduling",
            "Priority scheduling",
            "Waiting time and turnaround time numericals",
          ],
          learningResources: [],
        },
        {
          id: "oscn-hr-t2-2",
          name: "Critical section, mutex, semaphores; producer–consumer and readers–writers",
          subtopics: [
            "Critical section problem",
            "Mutex locks",
            "Semaphores (binary and counting)",
            "Producer-consumer problem",
            "Readers-writers problem",
            "Process synchronization",
            "Race conditions",
          ],
          learningResources: [
            {
              id: "res-oscn-2-1",
              title: "LeetCode – Concurrency problems",
              website: "LeetCode",
              url: "https://leetcode.com/problemset/concurrency/",
              description: "Multithreading, mutex, semaphore coding",
              type: "Practice",
              difficulty: "Intermediate",
            },
          ],
        },
        {
          id: "oscn-hr-t2-3",
          name: "Deadlock – conditions, prevention, avoidance (Banker's algorithm), detection, recovery",
          subtopics: [
            "Deadlock conditions (mutual exclusion, hold and wait, no preemption, circular wait)",
            "Deadlock prevention strategies",
            "Banker's algorithm (deadlock avoidance)",
            "Deadlock detection",
            "Deadlock recovery",
          ],
          learningResources: [],
        },
      ],
    },
    {
      id: "oscn-hr-unit-3",
      title: "Unit 3 – Memory management",
      description: "Partitioning, paging, segmentation, TLB; Virtual memory, demand paging, page replacement (FIFO, LRU, Optimal), thrashing.",
      topics: [
        {
          id: "oscn-hr-t3-1",
          name: "Partitioning, paging, segmentation, TLB",
          subtopics: [
            "Fixed and dynamic partitioning",
            "Paging and page tables",
            "Segmentation",
            "Translation Lookaside Buffer (TLB)",
            "Logical and physical addresses",
            "Page faults",
            "Fragmentation",
            "File systems",
          ],
          learningResources: [
            {
              id: "res-oscn-3-1",
              title: "OSTEP – free OS textbook",
              website: "OSTEP",
              url: "https://pages.cs.wisc.edu/~remzi/OSTEP/",
              description: "Processes, scheduling, memory, concurrency",
              type: "Article",
              difficulty: "Beginner",
            },
          ],
        },
        {
          id: "oscn-hr-t3-2",
          name: "Virtual memory, demand paging, page replacement (FIFO, LRU, Optimal), thrashing",
          subtopics: [
            "Virtual memory concepts",
            "Demand paging",
            "Page replacement algorithms (FIFO, LRU, Optimal)",
            "Belady's anomaly",
            "Thrashing",
          ],
          learningResources: [],
        },
      ],
    },
    {
      id: "oscn-hr-unit-4",
      title: "Unit 4 – Storage and multithreading",
      description: "File allocation methods, RAID, disk scheduling, I/O; Multithreading code using threads and mutex.",
      topics: [
        {
          id: "oscn-hr-t4-1",
          name: "File allocation methods, RAID, disk scheduling, I/O",
          subtopics: [
            "Contiguous, linked, indexed file allocation",
            "RAID levels (0, 1, 5, 10)",
            "Disk scheduling (FCFS, SSTF, SCAN, C-SCAN, LOOK)",
            "I/O management",
          ],
          learningResources: [],
        },
        {
          id: "oscn-hr-t4-2",
          name: "Multithreading code using threads and mutex",
          subtopics: [
            "Creating and joining threads",
            "Mutex for thread synchronization",
            "Thread safety",
            "Race conditions",
          ],
          learningResources: [
            {
              id: "res-oscn-4-1",
              title: "LeetCode – Concurrency problems",
              website: "LeetCode",
              url: "https://leetcode.com/problemset/concurrency/",
              description: "Multithreading, mutex, semaphore coding",
              type: "Practice",
              difficulty: "Intermediate",
            },
          ],
        },
      ],
    },
    {
      id: "oscn-hr-unit-5",
      title: "Unit 5 – Network models and lower layers",
      description: "Types of networks, circuit vs packet switching; OSI and TCP/IP models, encapsulation; bandwidth, latency, throughput; MAC addressing, switches, Ethernet; error detection (CRC, checksum).",
      topics: [
        {
          id: "oscn-hr-t5-1",
          name: "Types of networks, circuit vs packet switching",
          subtopics: [
            "LAN, MAN, WAN, PAN",
            "Circuit switching vs packet switching",
            "Connection-oriented vs connectionless",
            "Computer network types and topologies",
            "Network devices (hub, switch, router, gateway)",
          ],
          learningResources: [
            {
              id: "res-oscn-5-1",
              title: "Cisco Packet Tracer (NetAcad)",
              website: "Cisco NetAcad",
              url: "https://www.netacad.com/courses/packet-tracer",
              description: "Subnetting and routing labs",
              type: "Interactive Tutorial",
              difficulty: "Beginner",
            },
          ],
        },
        {
          id: "oscn-hr-t5-2",
          name: "OSI and TCP/IP models, encapsulation; bandwidth, latency, throughput",
          subtopics: [
            "OSI 7-layer model",
            "TCP/IP 4-layer model",
            "Encapsulation and decapsulation",
            "Bandwidth, latency, throughput",
            "Jitter and delay",
            "IPv6 fundamentals",
            "Private and public IP addresses",
            "ICMP",
            "Static and dynamic routing",
            "Distance-vector and link-state routing",
          ],
          learningResources: [],
        },
        {
          id: "oscn-hr-t5-3",
          name: "MAC addressing, switches, Ethernet; error detection (CRC, checksum)",
          subtopics: [
            "MAC address format",
            "Ethernet frames",
            "Switches and bridging",
            "Cyclic Redundancy Check (CRC)",
            "Checksum error detection",
          ],
          learningResources: [],
        },
      ],
    },
    {
      id: "oscn-hr-unit-6",
      title: "Unit 6 – Network and Transport layers",
      description: "IPv4 addressing, subnetting (CIDR, VLSM), fragmentation, ARP, NAT; Routing – distance vector, link state, BGP basics; TCP vs UDP, 3-way handshake, sliding window, congestion control, QoS.",
      topics: [
        {
          id: "oscn-hr-t6-1",
          name: "IPv4 addressing, subnetting (CIDR, VLSM), fragmentation, ARP, NAT",
          subtopics: [
            "IPv4 address classes",
            "Subnetting with CIDR and VLSM",
            "IP fragmentation",
            "Address Resolution Protocol (ARP)",
            "Network Address Translation (NAT)",
          ],
          learningResources: [
            {
              id: "res-oscn-6-1",
              title: "Cisco Packet Tracer (NetAcad)",
              website: "Cisco NetAcad",
              url: "https://www.netacad.com/courses/packet-tracer",
              description: "Subnetting and routing labs",
              type: "Interactive Tutorial",
              difficulty: "Beginner",
            },
          ],
        },
        {
          id: "oscn-hr-t6-2",
          name: "Routing – distance vector, link state, BGP basics",
          subtopics: [
            "Distance vector routing (RIP)",
            "Link state routing (OSPF)",
            "BGP basics",
            "Routing tables",
          ],
          learningResources: [],
        },
        {
          id: "oscn-hr-t6-3",
          name: "TCP vs UDP, 3-way handshake, sliding window, congestion control, QoS",
          subtopics: [
            "TCP vs UDP comparison",
            "TCP 3-way handshake",
            "Sliding window protocol",
            "Congestion control algorithms",
            "Quality of Service (QoS)",
          ],
          learningResources: [
            {
              id: "res-oscn-6-2",
              title: "Wireshark sample captures",
              website: "Wireshark",
              url: "https://wiki.wireshark.org/SampleCaptures",
              description: "Packet analysis practice",
              type: "Practice",
              difficulty: "Beginner",
            },
          ],
        },
      ],
    },
    {
      id: "oscn-hr-unit-7",
      title: "Unit 7 – Application layer and security",
      description: "HTTP/1.1 vs HTTP/2, HTTPS, DNS, DHCP, SMTP; Cryptography basics, SSL/TLS, firewalls, VPN, common attacks.",
      topics: [
        {
          id: "oscn-hr-t7-1",
          name: "HTTP/1.1 vs HTTP/2, HTTPS, DNS, DHCP, SMTP",
          subtopics: [
            "HTTP/1.1 vs HTTP/2",
            "HTTPS and SSL/TLS",
            "Domain Name System (DNS)",
            "Dynamic Host Configuration Protocol (DHCP)",
            "Simple Mail Transfer Protocol (SMTP)",
            "Ports and sockets",
            "Flow control",
            "FTP",
            "Network troubleshooting commands",
          ],
          learningResources: [],
        },
        {
          id: "oscn-hr-t7-2",
          name: "Cryptography basics, SSL/TLS, firewalls, VPN, common attacks",
          subtopics: [
            "Symmetric and asymmetric encryption",
            "SSL/TLS handshake",
            "Firewalls and types",
            "Virtual Private Network (VPN)",
            "Common network attacks (DoS, DDoS, MITM, phishing)",
          ],
          learningResources: [
            {
              id: "res-oscn-7-1",
              title: "Beej's Guide to Network Programming",
              website: "Beej's Guide",
              url: "https://beej.us/guide/bgnet/",
              description: "Socket programming (TCP / UDP)",
              type: "Article",
              difficulty: "Intermediate",
            },
          ],
        },
      ],
    },
    {
      id: "oscn-hr-unit-8",
      title: "Unit 8 – Practicals",
      description: "Socket programming (TCP / UDP), packet analysis with Wireshark; Scenario-based interview questions from both OS and CN.",
      topics: [
        {
          id: "oscn-hr-t8-1",
          name: "Socket programming (TCP / UDP)",
          subtopics: [
            "Socket API (socket, bind, listen, accept, connect)",
            "TCP socket programming",
            "UDP socket programming",
            "Client-server communication",
          ],
          learningResources: [
            {
              id: "res-oscn-8-1",
              title: "Beej's Guide to Network Programming",
              website: "Beej's Guide",
              url: "https://beej.us/guide/bgnet/",
              description: "Socket programming (TCP / UDP)",
              type: "Article",
              difficulty: "Intermediate",
            },
          ],
        },
        {
          id: "oscn-hr-t8-2",
          name: "Packet analysis with Wireshark",
          subtopics: [
            "Capturing packets with Wireshark",
            "Analyzing TCP/UDP traffic",
            "Filtering packets",
            "Identifying protocols from captures",
          ],
          learningResources: [
            {
              id: "res-oscn-8-2",
              title: "Wireshark sample captures",
              website: "Wireshark",
              url: "https://wiki.wireshark.org/SampleCaptures",
              description: "Packet analysis practice",
              type: "Practice",
              difficulty: "Beginner",
            },
          ],
        },
        {
          id: "oscn-hr-t8-3",
          name: "Scenario-based interview questions from both OS and CN",
          subtopics: [
            "OS scenario questions",
            "CN scenario questions",
            "Troubleshooting scenarios",
          ],
          learningResources: [],
        },
      ],
    },
  ],
};

export const oscnPracticeNote = "";

// ============================================================
// 4. System Design (LLD & HLD)
// ============================================================

export const sdSyllabusDomain: SyllabusDomain = {
  id: "sd-hr",
  name: "System Design (LLD & HLD)",
  shortName: "System Design",
  description:
    "For freshers, system design is asked at a basic level: OOP and low-level design first, then simple high-level design of a known app.",
  icon: "Network",
  color: "bg-violet-500",
  trainer: "Venkatesh K (19930)",
  units: [
    {
      id: "sd-hr-unit-1",
      title: "Unit 1 – Object-oriented foundations",
      description: "OOP revision, SOLID principles; UML – class, sequence and use case diagrams; Design patterns – creational, structural, behavioural.",
      topics: [
        {
          id: "sd-hr-t1-1",
          name: "OOP revision, SOLID principles",
          subtopics: [
            "Encapsulation, inheritance, polymorphism, abstraction",
            "Single Responsibility Principle (SRP)",
            "Open/Closed Principle (OCP)",
            "Liskov Substitution Principle (LSP)",
            "Interface Segregation Principle (ISP)",
            "Dependency Inversion Principle (DIP)",
            "Functional and non-functional requirements",
            "Modularity",
            "Cohesion and coupling",
            "Association, aggregation, composition",
          ],
          learningResources: [
            {
              id: "res-sd-1-1",
              title: "Refactoring.Guru – Design Patterns",
              website: "Refactoring.Guru",
              url: "https://refactoring.guru/design-patterns",
              description: "Design patterns with code examples",
              type: "Article",
              difficulty: "Intermediate",
            },
          ],
        },
        {
          id: "sd-hr-t1-2",
          name: "UML – class, sequence and use case diagrams",
          subtopics: [
            "Class diagrams",
            "Sequence diagrams",
            "Use case diagrams",
            "Activity diagrams",
          ],
          learningResources: [],
        },
        {
          id: "sd-hr-t1-3",
          name: "Design patterns – creational, structural, behavioural",
          subtopics: [
            "Creational patterns (Singleton, Factory, Abstract Factory, Builder, Prototype)",
            "Structural patterns (Adapter, Decorator, Facade, Proxy, Composite, Bridge, Flyweight)",
            "Behavioural patterns (Observer, Strategy, Command, State, Template Method, Visitor, Iterator, Mediator, Memento, Chain of Responsibility)",
          ],
          learningResources: [],
        },
      ],
    },
    {
      id: "sd-hr-unit-2",
      title: "Unit 2 – Design fundamentals",
      description: "Latency, throughput, scalability; Building blocks – load balancer, cache, database, message queue.",
      topics: [
        {
          id: "sd-hr-t2-1",
          name: "Latency, throughput, scalability",
          subtopics: [
            "Latency vs throughput",
            "Vertical vs horizontal scalability",
            "Availability and reliability",
          ],
          learningResources: [
            {
              id: "res-sd-2-1",
              title: "System Design Primer (GitHub)",
              website: "GitHub",
              url: "https://github.com/donnemartin/system-design-primer",
              description: "HLD concepts and solved case studies",
              type: "Article",
              difficulty: "Intermediate",
            },
          ],
        },
        {
          id: "sd-hr-t2-2",
          name: "Building blocks – load balancer, cache, database, message queue",
          subtopics: [
            "Load balancer types and algorithms",
            "Caching strategies (write-through, write-back, cache-aside)",
            "Database selection (SQL vs NoSQL)",
            "Message queue basics (Kafka, RabbitMQ)",
          ],
          learningResources: [],
        },
      ],
    },
    {
      id: "sd-hr-unit-3",
      title: "Unit 3 – Low-Level Design",
      description: "Parking lot, elevator system; BookMyShow, Splitwise (with UML).",
      topics: [
        {
          id: "sd-hr-t3-1",
          name: "Parking lot, elevator system",
          subtopics: [
            "Parking lot system design (classes, relationships)",
            "Elevator system design (states, requests)",
            "Interface design",
            "Reusable components",
            "Code reusability and maintainability",
            "Basic refactoring",
            "Library management",
            "Vending machine",
          ],
          learningResources: [],
        },
        {
          id: "sd-hr-t3-2",
          name: "BookMyShow, Splitwise (with UML)",
          subtopics: [
            "BookMyShow class design with UML",
            "Splitwise expense-splitting design with UML",
          ],
          learningResources: [],
        },
      ],
    },
    {
      id: "sd-hr-unit-4",
      title: "Unit 4 – High-Level Design concepts",
      description: "Scaling, load balancing, caching, CDN; SQL vs NoSQL; Sharding, replication, indexing, CAP theorem; Message queues – Kafka, pub-sub; Microservices and API gateway.",
      topics: [
        {
          id: "sd-hr-t4-1",
          name: "Scaling, load balancing, caching, CDN",
          subtopics: [
            "Scaling strategies",
            "Load balancing algorithms",
            "Caching layers",
            "Content Delivery Network (CDN)",
            "Layered architecture",
            "Monolithic and microservices architecture",
            "Event-driven architecture",
            "REST API design",
            "HTTP methods and status codes",
            "Synchronous and asynchronous communication",
          ],
          learningResources: [
            {
              id: "res-sd-4-1",
              title: "System Design Primer (GitHub)",
              website: "GitHub",
              url: "https://github.com/donnemartin/system-design-primer",
              description: "HLD concepts and solved case studies",
              type: "Article",
              difficulty: "Intermediate",
            },
          ],
        },
        {
          id: "sd-hr-t4-2",
          name: "SQL vs NoSQL",
          subtopics: [
            "Relational databases (ACID, transactions)",
            "NoSQL databases (BASE, eventual consistency)",
            "When to use SQL vs NoSQL",
          ],
          learningResources: [],
        },
        {
          id: "sd-hr-t4-3",
          name: "Sharding, replication, indexing, CAP theorem",
          subtopics: [
            "Database sharding strategies",
            "Replication (leader-follower, multi-leader)",
            "Indexing types (B-tree, hash)",
            "CAP theorem (Consistency, Availability, Partition tolerance)",
          ],
          learningResources: [],
        },
        {
          id: "sd-hr-t4-4",
          name: "Message queues – Kafka, pub-sub",
          subtopics: [
            "Publish-subscribe pattern",
            "Apache Kafka architecture",
            "Message ordering and delivery guarantees",
          ],
          learningResources: [],
        },
        {
          id: "sd-hr-t4-5",
          name: "Microservices and API gateway",
          subtopics: [
            "Microservices architecture",
            "API gateway pattern",
            "Service discovery",
            "Inter-service communication",
          ],
          learningResources: [],
        },
      ],
    },
    {
      id: "sd-hr-unit-5",
      title: "Unit 5 – HLD case studies",
      description: "URL shortener, rate limiter; Twitter, WhatsApp, Uber; Scenario-based interview questions.",
      topics: [
        {
          id: "sd-hr-t5-1",
          name: "URL shortener, rate limiter",
          subtopics: [
            "URL shortener system design",
            "Rate limiter design (token bucket, leaky bucket)",
            "Capacity estimation fundamentals",
            "Fault tolerance",
            "Redundancy",
            "Retries and timeouts",
            "Circuit breakers",
            "Rate limiting",
            "Logging",
            "Monitoring and observability",
            "Authentication and authorization",
          ],
          learningResources: [],
        },
        {
          id: "sd-hr-t5-2",
          name: "Twitter, WhatsApp, Uber",
          subtopics: [
            "Twitter system design (timeline, tweets, followers)",
            "WhatsApp system design (messaging, end-to-end encryption)",
            "Uber system design (ride matching, surge pricing)",
          ],
          learningResources: [],
        },
        {
          id: "sd-hr-t5-3",
          name: "Scenario-based interview questions",
          subtopics: [
            "Designing systems from scratch",
            "Trade-off analysis",
            "Scaling existing systems",
          ],
          learningResources: [],
        },
        {
          id: "sd-hr-t5-4",
          name: "System design case studies (URL Shortener, Chat Application, E-commerce Platform, Notification System)",
          subtopics: [
            "URL Shortener",
            "Chat Application",
            "E-commerce Platform",
            "Notification System",
          ],
          learningResources: [
            {
              id: "res-sd-4-2",
              title: "System Design Primer (GitHub)",
              website: "GitHub",
              url: "https://github.com/donnemartin/system-design-primer",
              description: "HLD concepts and solved case studies",
              type: "Article",
              difficulty: "Intermediate",
            },
          ],
        },
      ],
    },
  ],
};

export const sdPracticeNote = "";

// ============================================================
// 5. Artificial Intelligence (Agentic AI, RAG & LLMs)
// ============================================================

export const aiSyllabusDomain: SyllabusDomain = {
  id: "ai-hr",
  name: "Artificial Intelligence (Agentic AI, RAG & LLMs)",
  shortName: "AI",
  description:
    "ML, deep learning, LLMs, RAG, agents.",
  icon: "Brain",
  color: "bg-pink-500",
  trainer: "Mohd Maaz Ansari (18864)",
  units: [
    {
      id: "ai-hr-unit-1",
      title: "Unit 1 – Mathematics and Python for AI",
      description: "Linear algebra, probability, statistics; Python essentials – NumPy, Pandas.",
      topics: [
        {
          id: "ai-hr-t1-1",
          name: "Linear algebra, probability, statistics",
          subtopics: [
            "Vectors, matrices, matrix operations",
            "Eigenvalues and eigenvectors",
            "Probability distributions",
            "Descriptive statistics (mean, median, variance, std dev)",
            "Bayes' theorem",
          ],
          learningResources: [
            {
              id: "res-ai-1-1",
              title: "Kaggle Learn",
              website: "Kaggle",
              url: "https://www.kaggle.com/learn",
              description: "Python, Pandas, ML, deep learning mini-courses",
              type: "Interactive Tutorial",
              difficulty: "Beginner",
            },
          ],
        },
        {
          id: "ai-hr-t1-2",
          name: "Python essentials – NumPy, Pandas",
          subtopics: [
            "NumPy arrays and operations",
            "Pandas DataFrames and Series",
            "Data manipulation with Pandas",
            "Vectorized operations",
          ],
          learningResources: [
            {
              id: "res-ai-1-2",
              title: "NumPy Tutorial",
              website: "NumPy",
              url: "https://numpy.org/doc/stable/user/quickstart.html",
              description: "NumPy fundamentals",
              type: "Article",
              difficulty: "Beginner",
            },
            {
              id: "res-ai-1-3",
              title: "Pandas Tutorial",
              website: "Pandas",
              url: "https://pandas.pydata.org/docs/getting_started/intro_tutorials/",
              description: "Pandas data analysis tutorial",
              type: "Article",
              difficulty: "Beginner",
            },
          ],
        },
      ],
    },
    {
      id: "ai-hr-unit-2",
      title: "Unit 2 – Machine Learning",
      description: "Exploratory Data Analysis (EDA), feature engineering; Supervised and unsupervised learning.",
      topics: [
        {
          id: "ai-hr-t2-1",
          name: "Exploratory Data Analysis (EDA), feature engineering",
          subtopics: [
            "Data visualization",
            "Missing value handling",
            "Feature selection",
            "Feature scaling and encoding",
            "Decision trees",
            "Random forests",
            "Support vector machines",
            "K-nearest neighbours",
            "Train-test split",
            "Cross-validation",
            "Overfitting and underfitting",
            "Bias-variance trade-off",
          ],
          learningResources: [
            {
              id: "res-ai-2-1",
              title: "scikit-learn Documentation",
              website: "scikit-learn",
              url: "https://scikit-learn.org/stable/user_guide.html",
              description: "scikit-learn ML library",
              type: "Article",
              difficulty: "Intermediate",
            },
          ],
        },
        {
          id: "ai-hr-t2-2",
          name: "Supervised and unsupervised learning",
          subtopics: [
            "Regression (linear, polynomial)",
            "Classification (logistic regression, decision trees, random forest, SVM)",
            "Clustering (K-means, hierarchical)",
            "Dimensionality reduction (PCA)",
          ],
          learningResources: [
            {
              id: "res-ai-2-2",
              title: "Machine Learning Mastery",
              website: "Machine Learning Mastery",
              url: "https://machinelearningmastery.com/",
              description: "ML tutorials and guides",
              type: "Article",
              difficulty: "Intermediate",
            },
            {
              id: "res-ai-2-3",
              title: "Coursera: Machine Learning (Andrew Ng)",
              website: "Coursera",
              url: "https://www.coursera.org/learn/machine-learning",
              description: "ML course by Andrew Ng",
              type: "Video",
              difficulty: "Intermediate",
            },
          ],
        },
      ],
    },
    {
      id: "ai-hr-unit-3",
      title: "Unit 3 – Deep Learning",
      description: "Neural networks, CNN, RNN; PyTorch practicals.",
      topics: [
        {
          id: "ai-hr-t3-1",
          name: "Neural networks, CNN, RNN",
          subtopics: [
            "Perceptron and multi-layer perceptron",
            "Activation functions (ReLU, sigmoid, tanh)",
            "Backpropagation",
            "Convolutional Neural Networks (CNN)",
            "Recurrent Neural Networks (RNN)",
          ],
          learningResources: [
            {
              id: "res-ai-3-1",
              title: "TensorFlow Guide",
              website: "TensorFlow",
              url: "https://www.tensorflow.org/guide",
              description: "TensorFlow fundamentals",
              type: "Article",
              difficulty: "Intermediate",
            },
            {
              id: "res-ai-3-2",
              title: "PyTorch Tutorials",
              website: "PyTorch",
              url: "https://pytorch.org/tutorials/",
              description: "PyTorch tutorials",
              type: "Article",
              difficulty: "Intermediate",
            },
          ],
        },
        {
          id: "ai-hr-t3-2",
          name: "PyTorch practicals",
          subtopics: [
            "PyTorch tensors",
            "Building models with nn.Module",
            "Training loops",
            "GPU acceleration",
          ],
          learningResources: [],
        },
        {
          id: "ai-hr-t3-3",
          name: "Model training, evaluation and deep learning",
          subtopics: [
            "Gradient descent",
            "Loss functions",
            "Regularization (L1, L2)",
            "Model evaluation metrics (accuracy, precision, recall, F1-score, confusion matrix, MAE, MSE, RMSE)",
            "Class imbalance",
            "ROC-AUC",
            "Forward propagation",
            "Optimizers (SGD, Adam)",
            "Dropout",
          ],
          learningResources: [
            {
              id: "res-ai-3-3",
              title: "TensorFlow Guide",
              website: "TensorFlow",
              url: "https://www.tensorflow.org/guide",
              description: "TensorFlow fundamentals",
              type: "Article",
              difficulty: "Intermediate",
            },
            {
              id: "res-ai-3-4",
              title: "PyTorch Tutorials",
              website: "PyTorch",
              url: "https://pytorch.org/tutorials/",
              description: "PyTorch tutorials",
              type: "Article",
              difficulty: "Intermediate",
            },
          ],
        },
      ],
    },
    {
      id: "ai-hr-unit-4",
      title: "Unit 4 – Transformers and LLMs",
      description: "Transformer architecture, attention mechanism, BERT; LLM basics – tokens, embeddings; NLP essentials, vector databases (FAISS, Pinecone, Chroma).",
      topics: [
        {
          id: "ai-hr-t4-1",
          name: "Transformer architecture, attention mechanism, BERT",
          subtopics: [
            "Transformer architecture (encoder-decoder)",
            "Self-attention and multi-head attention",
            "Positional encoding",
            "BERT and masked language modeling",
            "Generative models (GANs, VAEs and diffusion models)",
            "Natural language processing fundamentals",
            "Encoder and decoder architectures",
            "Causal masking",
            "Temperature and decoding",
            "LLM APIs",
            "Context management and structured outputs",
          ],
          learningResources: [
            {
              id: "res-ai-4-1",
              title: "Hugging Face LLM Course",
              website: "Hugging Face",
              url: "https://huggingface.co/learn/llm-course",
              description: "Transformers, tokens, embeddings, fine-tuning",
              type: "Article",
              difficulty: "Intermediate",
            },
          ],
        },
        {
          id: "ai-hr-t4-2",
          name: "LLM basics – tokens, embeddings",
          subtopics: [
            "Tokenization (BPE, WordPiece)",
            "Embeddings (word, sentence, document)",
            "LLM architecture (decoder-only GPT-style)",
          ],
          learningResources: [],
        },
        {
          id: "ai-hr-t4-3",
          name: "NLP essentials, vector databases (FAISS, Pinecone, Chroma)",
          subtopics: [
            "NLP preprocessing (tokenization, stemming, lemmatization)",
            "Vector embeddings for search",
            "FAISS (Facebook AI Similarity Search)",
            "Pinecone vector database",
            "Chroma vector database",
          ],
          learningResources: [],
        },
      ],
    },
    {
      id: "ai-hr-unit-5",
      title: "Unit 5 – Prompting and RAG",
      description: "Prompt engineering; RAG architecture – chunking, retrieval; Building a RAG application with LangChain.",
      topics: [
        {
          id: "ai-hr-t5-1",
          name: "Prompt engineering",
          subtopics: [
            "Zero-shot and few-shot prompting",
            "Chain-of-thought prompting",
            "Prompt templates",
            "Prompt evaluation",
          ],
          learningResources: [
            {
              id: "res-ai-5-1",
              title: "Prompt Engineering Guide",
              website: "Prompt Engineering",
              url: "https://www.promptengineeringguide.com/",
              description: "Prompt engineering techniques",
              type: "Article",
              difficulty: "Beginner",
            },
          ],
        },
        {
          id: "ai-hr-t5-2",
          name: "RAG architecture – chunking, retrieval",
          subtopics: [
            "Retrieval-Augmented Generation (RAG) architecture",
            "Document chunking strategies",
            "Retrieval with vector search",
            "Re-ranking",
          ],
          learningResources: [
            {
              id: "res-ai-5-2",
              title: "LangChain – RAG tutorial",
              website: "LangChain",
              url: "https://python.langchain.com/docs/tutorials/rag/",
              description: "Building a RAG application",
              type: "Interactive Tutorial",
              difficulty: "Intermediate",
            },
          ],
        },
        {
          id: "ai-hr-t5-3",
          name: "Building a RAG application with LangChain",
          subtopics: [
            "LangChain document loaders",
            "Vector store integration",
            "RAG chains",
            "Building end-to-end RAG app",
          ],
          learningResources: [],
        },
        {
          id: "ai-hr-t5-4",
          name: "RAG, AI agents and responsible AI",
          subtopics: [
            "Semantic search and retrieval",
            "Similarity measures",
            "Retrieval and response evaluation",
            "Hallucination and grounding",
            "Prompt chaining",
            "Task decomposition",
            "Responsible AI",
            "Bias, privacy and security",
            "Model evaluation and fine-tuning",
            "LoRA",
            "Quantization",
            "AI agent architecture",
            "Agent workflows",
          ],
          learningResources: [
            {
              id: "res-ai-5-3",
              title: "LangChain – RAG tutorial",
              website: "LangChain",
              url: "https://python.langchain.com/docs/tutorials/rag/",
              description: "Building a RAG application",
              type: "Interactive Tutorial",
              difficulty: "Intermediate",
            },
          ],
        },
      ],
    },
    {
      id: "ai-hr-unit-6",
      title: "Unit 6 – Agentic AI and LLMOps",
      description: "ReAct, tool / function calling; Building agents with LangGraph / CrewAI, multimodal GenAI; Deployment, monitoring, guardrails, prompt injection.",
      topics: [
        {
          id: "ai-hr-t6-1",
          name: "ReAct, tool / function calling",
          subtopics: [
            "ReAct pattern (Reason + Act)",
            "Tool use and function calling",
            "Agent loops",
          ],
          learningResources: [
            {
              id: "res-ai-6-1",
              title: "LangChain Academy",
              website: "LangChain Academy",
              url: "https://academy.langchain.com/",
              description: "LangGraph and agent building",
              type: "Article",
              difficulty: "Intermediate",
            },
          ],
        },
        {
          id: "ai-hr-t6-2",
          name: "Building agents with LangGraph / CrewAI, multimodal GenAI",
          subtopics: [
            "LangGraph for agent orchestration",
            "CrewAI multi-agent systems",
            "Multimodal generation (image, audio, video)",
          ],
          learningResources: [],
        },
        {
          id: "ai-hr-t6-3",
          name: "Deployment, monitoring, guardrails, prompt injection",
          subtopics: [
            "Deploying LLM applications",
            "Monitoring and observability",
            "Guardrails and safety",
            "Prompt injection prevention",
          ],
          learningResources: [],
        },
      ],
    },
  ],
};

export const aiPracticeNote = "";

// ============================================================
// 6. DBMS (SQL, MongoDB & NoSQL)
// ============================================================

export const dbmsSyllabusDomain: SyllabusDomain = {
  id: "dbms-hr",
  name: "DBMS (SQL, MongoDB & NoSQL)",
  shortName: "DBMS",
  description:
    "SQL, normalization, transactions, MongoDB.",
  icon: "Database",
  color: "bg-emerald-500",
  trainer: "Mohd Maaz Ansari (18864)",
  units: [
    {
      id: "dbms-hr-unit-1",
      title: "Unit 1 – Fundamentals",
      description: "DBMS architecture, ER model; Relational model, keys, constraints.",
      topics: [
        {
          id: "dbms-hr-t1-1",
          name: "DBMS architecture, ER model",
          subtopics: [
            "DBMS architecture (1-tier, 2-tier, 3-tier)",
            "Entity-Relationship (ER) model",
            "Entities, attributes, relationships",
            "ER diagram notation",
            "Rows and attributes",
            "Schema and instances",
            "Relational algebra fundamentals",
          ],
          learningResources: [
            {
              id: "res-dbms-1-1",
              title: "HackerRank – Databases",
              website: "HackerRank",
              url: "https://www.hackerrank.com/domains/databases",
              description: "DBMS theory MCQs",
              type: "Practice",
              difficulty: "Beginner",
            },
          ],
        },
        {
          id: "dbms-hr-t1-2",
          name: "Relational model, keys, constraints",
          subtopics: [
            "Relational model basics",
            "Primary key, foreign key, candidate key",
            "Entity integrity and referential integrity",
            "Constraints (NOT NULL, UNIQUE, CHECK, DEFAULT)",
            "Composite keys",
            "Data types",
          ],
          learningResources: [],
        },
      ],
    },
    {
      id: "dbms-hr-unit-2",
      title: "Unit 2 – SQL queries",
      description: "SELECT, WHERE, ORDER BY, DISTINCT; Joins – INNER, LEFT, RIGHT, FULL; Subqueries; GROUP BY, HAVING, window functions, CTEs.",
      topics: [
        {
          id: "dbms-hr-t2-1",
          name: "SELECT, WHERE, ORDER BY, DISTINCT",
          subtopics: [
            "SELECT statement",
            "WHERE clause filtering",
            "ORDER BY sorting",
            "DISTINCT for unique values",
            "DDL, DML, DQL commands (CREATE, ALTER, DROP, INSERT, UPDATE, DELETE)",
            "Aggregate functions (COUNT, SUM, AVG, MIN, MAX)",
            "NULL handling",
            "CASE statements",
            "String and date functions",
            "Filtering operators",
          ],
          learningResources: [
            {
              id: "res-dbms-2-1",
              title: "HackerRank – SQL",
              website: "HackerRank",
              url: "https://www.hackerrank.com/domains/sql",
              description: "SQL queries, joins, aggregation",
              type: "Practice",
              difficulty: "Beginner",
            },
            {
              id: "res-dbms-2-2",
              title: "SQLZoo",
              website: "SQLZoo",
              url: "https://sqlzoo.net/",
              description: "Interactive SQL practice in the browser",
              type: "Interactive Tutorial",
              difficulty: "Beginner",
            },
          ],
        },
        {
          id: "dbms-hr-t2-2",
          name: "Joins – INNER, LEFT, RIGHT, FULL",
          subtopics: [
            "INNER JOIN",
            "LEFT JOIN / LEFT OUTER JOIN",
            "RIGHT JOIN / RIGHT OUTER JOIN",
            "FULL JOIN / FULL OUTER JOIN",
            "Self join and cross join",
          ],
          learningResources: [          ],
        },
        {
          id: "dbms-hr-t2-3",
          name: "Subqueries",
          subtopics: [
            "Subquery in WHERE clause",
            "Subquery in SELECT clause",
            "Correlated subqueries",
            "EXISTS and NOT EXISTS",
          ],
          learningResources: [],
        },
        {
          id: "dbms-hr-t2-4",
          name: "GROUP BY, HAVING, window functions, CTEs",
          subtopics: [
            "GROUP BY with aggregate functions",
            "HAVING clause for grouped filtering",
            "Window functions (ROW_NUMBER, RANK, DENSE_RANK)",
            "Common Table Expressions (CTEs)",
            "UNION and UNION ALL",
            "Business-oriented SQL queries",
            "Window functions (LAG, LEAD)",
          ],
          learningResources: [
            {
              id: "res-dbms-2-4",
              title: "LeetCode – Top SQL 50",
              website: "LeetCode",
              url: "https://leetcode.com/studyplan/top-sql-50/",
              description: "Interview-level SQL set",
              type: "Practice",
              difficulty: "Intermediate",
            },
          ],
        },
      ],
    },
    {
      id: "dbms-hr-unit-3",
      title: "Unit 3 – Database design",
      description: "Normalization – 1NF, 2NF, 3NF, BCNF; ER-to-table mapping.",
      topics: [
        {
          id: "dbms-hr-t3-1",
          name: "Normalization – 1NF, 2NF, 3NF, BCNF",
          subtopics: [
            "First Normal Form (1NF)",
            "Second Normal Form (2NF)",
            "Third Normal Form (3NF)",
            "Boyce-Codd Normal Form (BCNF)",
            "Functional dependencies",
            "Database anomalies",
          ],
          learningResources: [],
        },
        {
          id: "dbms-hr-t3-2",
          name: "ER-to-table mapping",
          subtopics: [
            "Mapping entities to tables",
            "Mapping relationships (1:1, 1:N, M:N)",
            "Weak entity sets",
          ],
          learningResources: [],
        },
      ],
    },
    {
      id: "dbms-hr-unit-4",
      title: "Unit 4 – Transactions",
      description: "ACID properties, isolation levels; Locking, MVCC, deadlocks.",
      topics: [
        {
          id: "dbms-hr-t4-1",
          name: "ACID properties, isolation levels",
          subtopics: [
            "Atomicity, Consistency, Isolation, Durability",
            "Isolation levels (Read Uncommitted, Read Committed, Repeatable Read, Serializable)",
            "Dirty reads, non-repeatable reads, phantom reads",
            "Transaction states",
          ],
          learningResources: [
            {
              id: "res-dbms-4-1",
              title: "GeeksforGeeks: ACID Properties in DBMS",
              website: "GeeksforGeeks",
              url: "https://www.geeksforgeeks.org/acid-properties-in-dbms/",
              description: "ACID properties explained",
              type: "Article",
              difficulty: "Beginner",
            },
          ],
        },
        {
          id: "dbms-hr-t4-2",
          name: "Locking, MVCC, deadlocks",
          subtopics: [
            "Lock types (shared, exclusive)",
            "Two-phase locking",
            "Multi-Version Concurrency Control (MVCC)",
            "Deadlock detection and prevention",
          ],
          learningResources: [],
        },
      ],
    },
    {
      id: "dbms-hr-unit-5",
      title: "Unit 5 – Indexing and optimization",
      description: "Types of indexes, B-tree internals; Query execution and optimization.",
      topics: [
        {
          id: "dbms-hr-t5-1",
          name: "Types of indexes, B-tree internals",
          subtopics: [
            "Primary and secondary indexes",
            "Clustered vs non-clustered indexes",
            "B-tree and B+ tree internals",
            "Hash indexes",
            "Index trade-offs",
          ],
          learningResources: [
            {
              id: "res-dbms-5-1",
              title: "HackerRank – SQL",
              website: "HackerRank",
              url: "https://www.hackerrank.com/domains/sql",
              description: "SQL queries, joins, aggregation",
              type: "Practice",
              difficulty: "Intermediate",
            },
          ],
        },
        {
          id: "dbms-hr-t5-2",
          name: "Query execution and optimization",
          subtopics: [
            "Query execution plan",
            "EXPLAIN and EXPLAIN ANALYZE",
            "Index usage in queries",
            "Query optimization techniques",
          ],
          learningResources: [],
        },
      ],
    },
    {
      id: "dbms-hr-unit-6",
      title: "Unit 6 – MongoDB and scaling",
      description: "MongoDB CRUD, document and schema design; Aggregation pipeline, indexing in MongoDB; Sharding, replication, CAP theorem.",
      topics: [
        {
          id: "dbms-hr-t6-1",
          name: "MongoDB CRUD, document and schema design",
          subtopics: [
            "MongoDB document model",
            "CRUD operations in MongoDB",
            "Schema design patterns",
            "Embedded vs referenced documents",
          ],
          learningResources: [
            {
              id: "res-dbms-6-1",
              title: "MongoDB University",
              website: "MongoDB University",
              url: "https://learn.mongodb.com/",
              description: "Free MongoDB courses (CRUD, aggregation, indexing)",
              type: "Article",
              difficulty: "Beginner",
            },
          ],
        },
        {
          id: "dbms-hr-t6-2",
          name: "Aggregation pipeline, indexing in MongoDB",
          subtopics: [
            "Aggregation pipeline stages ($match, $group, $sort, etc.)",
            "Indexing in MongoDB",
            "Compound indexes",
            "Geospatial indexes",
          ],
          learningResources: [],
        },
        {
          id: "dbms-hr-t6-3",
          name: "Sharding, replication, CAP theorem",
          subtopics: [
            "MongoDB sharding",
            "Replica sets and replication",
            "CAP theorem in distributed databases",
          ],
          learningResources: [],
        },
      ],
    },
  ],
};

export const dbmsPracticeNote =
  "Practice: write SQL queries by hand daily – HackerRank's SQL track is a good fit for Units 2 and 5.";

// ============================================================
// 7. DevOps & Cloud Computing
// ============================================================

export const devopsSyllabusDomain: SyllabusDomain = {
  id: "devops-hr",
  name: "DevOps & Cloud Computing",
  shortName: "DevOps & Cloud",
  description:
    "Linux, Git, CI/CD, Docker, Kubernetes, AWS / Azure / GCP.",
  icon: "Cloud",
  color: "bg-sky-500",
  trainer: "Tushar (E19866)",
  units: [
    {
      id: "devops-hr-unit-1",
      title: "Unit 1 – Linux and scripting",
      description: "Linux commands, file permissions, processes, package management; Shell scripting basics (Bash).",
      topics: [
        {
          id: "devops-hr-t1-1",
          name: "Linux commands, file permissions, processes, package management",
          subtopics: [
            "Essential Linux commands (ls, cd, cp, mv, rm, cat, grep, find)",
            "File permissions (chmod, chown, umask)",
            "Process management (ps, top, kill, background jobs)",
            "Package management (apt, yum, dnf)",
            "Command-line operations",
            "User and group management",
            "Conditions and loops",
          ],
          learningResources: [
            {
              id: "res-devops-1-1",
              title: "HackerRank – Linux Shell",
              website: "HackerRank",
              url: "https://www.hackerrank.com/domains/shell",
              description: "Bash commands and shell scripting",
              type: "Practice",
              difficulty: "Beginner",
            },
          ],
        },
        {
          id: "devops-hr-t1-2",
          name: "Shell scripting basics (Bash)",
          subtopics: [
            "Bash script structure",
            "Variables and user input",
            "Conditionals and loops",
            "Functions in Bash",
          ],
          learningResources: [
            {
              id: "res-devops-1-2",
              title: "OverTheWire – Bandit",
              website: "OverTheWire",
              url: "https://overthewire.org/wargames/bandit/",
              description: "Linux command-line practice as a game",
              type: "Practice",
              difficulty: "Beginner",
            },
          ],
        },
      ],
    },
    {
      id: "devops-hr-unit-2",
      title: "Unit 2 – Version control and CI/CD",
      description: "Git – branching, merging, pull requests, resolving conflicts; CI/CD pipelines with GitHub Actions / Jenkins.",
      topics: [
        {
          id: "devops-hr-t2-1",
          name: "Git – branching, merging, pull requests, resolving conflicts",
          subtopics: [
            "Git init, clone, add, commit, push, pull",
            "Branching and merging strategies",
            "Pull requests and code review",
            "Resolving merge conflicts",
            "Git rebase vs merge",
          ],
          learningResources: [
            {
              id: "res-devops-2-1",
              title: "GitHub Actions quickstart",
              website: "GitHub",
              url: "https://docs.github.com/en/actions/quickstart",
              description: "Building a first CI/CD pipeline",
              type: "Article",
              difficulty: "Beginner",
            },
          ],
        },
        {
          id: "devops-hr-t2-2",
          name: "CI/CD pipelines with GitHub Actions / Jenkins",
          subtopics: [
            "CI/CD concepts (continuous integration, continuous deployment)",
            "GitHub Actions workflows",
            "Jenkins pipelines",
            "Build, test, deploy automation",
            "Agile and DevOps basics",
            "Build automation",
            "Maven fundamentals",
            "Pipeline stages",
          ],
          learningResources: [],
        },
      ],
    },
    {
      id: "devops-hr-unit-3",
      title: "Unit 3 – Containers and orchestration",
      description: "Docker – images, containers, Dockerfile, Docker Compose; Kubernetes – pods, deployments, services, scaling.",
      topics: [
        {
          id: "devops-hr-t3-1",
          name: "Docker – images, containers, Dockerfile, Docker Compose",
          subtopics: [
            "Docker images and containers",
            "Writing Dockerfiles",
            "Docker Compose for multi-container apps",
            "Docker volumes and networking",
            "ConfigMaps",
            "Secrets",
          ],
          learningResources: [
            {
              id: "res-devops-3-1",
              title: "Docker – Get started",
              website: "Docker",
              url: "https://docs.docker.com/get-started/",
              description: "Images, containers, Compose",
              type: "Article",
              difficulty: "Beginner",
            },
          ],
        },
        {
          id: "devops-hr-t3-2",
          name: "Kubernetes – pods, deployments, services, scaling",
          subtopics: [
            "Kubernetes pods",
            "Deployments and ReplicaSets",
            "Services (ClusterIP, NodePort, LoadBalancer)",
            "Scaling with HPA",
          ],
          learningResources: [
            {
              id: "res-devops-3-2",
              title: "Kubernetes Basics tutorial",
              website: "Kubernetes",
              url: "https://kubernetes.io/docs/tutorials/kubernetes-basics/",
              description: "Pods, deployments, services, scaling",
              type: "Article",
              difficulty: "Intermediate",
            },
          ],
        },
      ],
    },
    {
      id: "devops-hr-unit-4",
      title: "Unit 4 – Cloud fundamentals",
      description: "IaaS, PaaS, SaaS; public, private and hybrid cloud; Virtualization, regions and availability zones; Core services on AWS / Azure / GCP – compute (EC2), storage (S3), networking (VPC), IAM.",
      topics: [
        {
          id: "devops-hr-t4-1",
          name: "IaaS, PaaS, SaaS; public, private and hybrid cloud",
          subtopics: [
            "IaaS, PaaS, SaaS comparison",
            "Public, private, hybrid cloud models",
            "Multi-cloud strategies",
            "Cloud infrastructure fundamentals",
            "Compute, storage and networking services",
          ],
          learningResources: [
            {
              id: "res-devops-4-1",
              title: "AWS Skill Builder",
              website: "AWS",
              url: "https://skillbuilder.aws/",
              description: "Free AWS Cloud Practitioner training",
              type: "Article",
              difficulty: "Beginner",
            },
            {
              id: "res-devops-4-2",
              title: "Microsoft Learn – Azure",
              website: "Microsoft Learn",
              url: "https://learn.microsoft.com/en-us/training/azure/",
              description: "Azure Fundamentals (AZ-900) learning paths",
              type: "Article",
              difficulty: "Beginner",
            },
            {
              id: "res-devops-4-3",
              title: "Google Cloud training",
              website: "Google Cloud",
              url: "https://cloud.google.com/learn/training",
              description: "GCP fundamentals and hands-on labs",
              type: "Article",
              difficulty: "Beginner",
            },
          ],
        },
        {
          id: "devops-hr-t4-2",
          name: "Virtualization, regions and availability zones",
          subtopics: [
            "Virtualization and hypervisors",
            "Regions and availability zones",
            "Edge locations",
          ],
          learningResources: [],
        },
        {
          id: "devops-hr-t4-3",
          name: "Core services on AWS / Azure / GCP – compute (EC2), storage (S3), networking (VPC), IAM",
          subtopics: [
            "Compute services (EC2, Azure VM, GCP Compute Engine)",
            "Storage services (S3, Azure Blob, GCP Cloud Storage)",
            "Networking (VPC, subnets, security groups)",
            "IAM (users, roles, policies)",
          ],
          learningResources: [],
        },
      ],
    },
    {
      id: "devops-hr-unit-5",
      title: "Unit 5 – Cloud architecture",
      description: "Load balancing, auto-scaling, high availability; Serverless computing (AWS Lambda), managed databases; Cloud security and the shared responsibility model.",
      topics: [
        {
          id: "devops-hr-t5-1",
          name: "Load balancing, auto-scaling, high availability",
          subtopics: [
            "Load balancers (ALB, NLB, CLB)",
            "Auto-scaling groups",
            "High availability design",
            "Multi-AZ deployment",
            "Cloud deployment models",
            "Cloud networking and storage",
            "DevSecOps fundamentals",
            "Vulnerability scanning",
          ],
          learningResources: [],
        },
        {
          id: "devops-hr-t5-2",
          name: "Serverless computing (AWS Lambda), managed databases",
          subtopics: [
            "AWS Lambda and serverless functions",
            "Event-driven architecture",
            "Managed databases (RDS, DynamoDB, Aurora)",
          ],
          learningResources: [],
        },
        {
          id: "devops-hr-t5-3",
          name: "Cloud security and the shared responsibility model",
          subtopics: [
            "Shared responsibility model",
            "Cloud security best practices",
            "Encryption at rest and in transit",
            "Security groups and NACLs",
          ],
          learningResources: [],
        },
      ],
    },
    {
      id: "devops-hr-unit-6",
      title: "Unit 6 – Infrastructure as Code and monitoring",
      description: "Terraform basics; Monitoring and logging – Prometheus, Grafana, CloudWatch; Deploying a sample application end to end.",
      topics: [
        {
          id: "devops-hr-t6-1",
          name: "Terraform basics",
          subtopics: [
            "Infrastructure as Code (IaC) concepts",
            "Terraform providers and resources",
            "Terraform state",
            "Terraform plan and apply",
          ],
          learningResources: [
            {
              id: "res-devops-6-1",
              title: "HashiCorp – Terraform tutorials",
              website: "HashiCorp",
              url: "https://developer.hashicorp.com/terraform/tutorials",
              description: "Infrastructure as Code",
              type: "Article",
              difficulty: "Intermediate",
            },
          ],
        },
        {
          id: "devops-hr-t6-2",
          name: "Monitoring and logging – Prometheus, Grafana, CloudWatch",
          subtopics: [
            "Prometheus metrics and scraping",
            "Grafana dashboards",
            "AWS CloudWatch",
            "Logging and alerting",
            "Ansible",
          ],
          learningResources: [
            {
              id: "res-devops-6-2",
              title: "Killercoda",
              website: "Killercoda",
              url: "https://killercoda.com/",
              description: "Free browser-based Linux, Docker and Kubernetes labs",
              type: "Interactive Tutorial",
              difficulty: "Beginner",
            },
          ],
        },
        {
          id: "devops-hr-t6-3",
          name: "Deploying a sample application end to end",
          subtopics: [
            "CI/CD pipeline for a sample app",
            "Containerizing and deploying",
            "Monitoring setup",
          ],
          learningResources: [],
        },
      ],
    },
  ],
};

export const devopsPracticeNote = "";

// ============================================================
// All domains combined
// ============================================================

export const hackerRankDomains: SyllabusDomain[] = [
  dsaSyllabusDomain,
  fsSyllabusDomain,
  oscnSyllabusDomain,
  sdSyllabusDomain,
  aiSyllabusDomain,
  dbmsSyllabusDomain,
  devopsSyllabusDomain,
];

export const hackerRankDomainById: Record<string, SyllabusDomain> =
  hackerRankDomains.reduce(
    (acc, s) => ({ ...acc, [s.id]: s }),
    {} as Record<string, SyllabusDomain>
  );

// ============================================================
// Aggregated stats
// ============================================================

export function computeStats(domains: SyllabusDomain[]) {
  let totalUnits = 0;
  let totalTopics = 0;
  let totalResources = 0;
  domains.forEach((s) => {
    totalUnits += s.units.length;
    s.units.forEach((u) => {
      totalTopics += u.topics.length;
      u.topics.forEach((t) => {
        totalResources += t.learningResources.length;
      });
    });
  });
  return { totalUnits, totalTopics, totalResources };
}

export const hackerRankStats = computeStats(hackerRankDomains);