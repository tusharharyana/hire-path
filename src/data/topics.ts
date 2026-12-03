import type { Topic } from "@/types";

// --- Subject 1: Data Structures & Algorithms ---

// t1: Programming Language Foundations
export const t1: Topic = {
  id: "t1-programming-language-foundations",
  subjectId: "dsa",
  name: "Programming Language Foundations",
  description:
    "Data types, operators, control flow, functions, recursion, pointers / references, strings, standard library (STL / Collections / Python built-ins).",
  concepts: [
    "Data types and their sizes",
    "Operator precedence and associativity",
    "Control flow statements",
    "Function parameters: pass by value vs reference",
    "Static variables and scope",
    "Recursion and base cases",
    "Pointer/reference semantics",
    "String manipulation functions",
    "Standard library overview",
  ],
  examples: [
    "Output prediction: pre/post increment, static variable scope",
    "Recursive function to compute factorial",
  ],
  difficulty: "Medium",
  questionIds: ["q1", "q2", "q3"],
  resourceIds: ["r1", "r2", "r3"],
};

// t2: Arrays and Strings
export const t2: Topic = {
  id: "t2-arrays-strings",
  subjectId: "dsa",
  name: "Arrays and Strings",
  description:
    "Prefix sums, two pointers, sliding window (fixed and variable size), Kadane's algorithm, string reversal, palindromes, anagrams, frequency counting.",
  concepts: [
    "Prefix sum array",
    "Two-pointer technique",
    "Sliding window (fixed and variable size)",
    "Kadane's algorithm (maximum subarray sum)",
    "String reversal and comparison",
    "Palindrome checking",
    "Anagram detection",
    "Character frequency counting",
  ],
  examples: [
    "Sliding Window Maximum (find max in each window of size k)",
    "Reverse a string and check palindrome",
  ],
  difficulty: "Medium",
  questionIds: ["q1", "q2", "q3", "q4", "q6"],
  resourceIds: ["r1", "r2", "r3", "r4"],
};

// t3: Linked Lists
export const t3: Topic = {
  id: "t3-linked-lists",
  subjectId: "dsa",
  name: "Linked Lists",
  description:
    "Reverse (iterative and recursive), detect and remove a loop, find the middle, merge two sorted lists.",
  concepts: [
    "Iterative linked list reversal",
    "Recursive linked list reversal",
    "Loop detection using Floyd's cycle detection",
    "Finding middle node with slow-fast pointer",
    "Merging two sorted linked lists",
  ],
  examples: [
    "Reverse a linked list (KPMG interview question)",
    "Detect and remove a loop in a linked list",
  ],
  difficulty: "Easy",
  questionIds: ["q2"],
  resourceIds: ["r1", "r5", "r6"],
};

// t4: Stacks and Queues
export const t4: Topic = {
  id: "t4-stacks-queues",
  subjectId: "dsa",
  name: "Stacks and Queues",
  description:
    "Balanced brackets, next greater element, monotonic stack, deque for Sliding Window Maximum, queue using stacks.",
  concepts: [
    "Stack operations (push, pop, peek, isEmpty)",
    "Queue operations (enqueue, dequeue)",
    "Balanced brackets checking",
    "Next greater element",
    "Monotonic stack (increasing / decreasing)",
    "Deque for sliding window maximum",
    "Implement queue using stack",
  ],
  examples: [
    "Sliding Window Maximum using deque (Blue Yonder, GreyB)",
    "Check balanced parentheses in expression",
    "Next greater element for an array",
  ],
  difficulty: "Medium",
  questionIds: ["q1", "q5"],
  resourceIds: ["r1", "r2", "r7", "r8"],
};

// t5: Hashing
export const t5: Topic = {
  id: "t5-hashing",
  subjectId: "dsa",
  name: "Hashing",
  description:
    "HashMap / HashSet, counting pairs, subarray sum equals k, first non-repeating character.",
  concepts: [
    "Hash function and hash table",
    "Collision handling (chaining / open addressing)",
    "HashMap / HashSet operations (put, get, remove)",
    "Counting pairs with given condition",
    "Subarray sum equals k",
    "First non-repeating character in a stream",
  ],
  examples: [
    "Count pairs with given sum / condition",
    "First non-repeating character in a string",
  ],
  difficulty: "Medium",
  questionIds: ["q5"],
  resourceIds: ["r1", "r9", "r10"],
};

// t6: Trees
export const t6: Topic = {
  id: "t6-trees",
  subjectId: "dsa",
  name: "Trees",
  description:
    "Traversals (in/pre/post/level order), height, diameter, left and right view, lowest common ancestor, binary search tree insert / delete / search.",
  concepts: [
    "Tree traversals (inorder, preorder, postorder, level order)",
    "Tree height and diameter",
    "Left view and right view of binary tree",
    "Lowest Common Ancestor (LCA)",
    "BST insert, delete, search operations",
    "Balanced vs unbalanced trees",
  ],
  examples: [
    "Right view of a binary tree (Vehant interview question)",
    "Level order traversal printing",
    "Find height of a binary tree",
  ],
  difficulty: "Medium",
  questionIds: ["q4"],
  resourceIds: ["r1", "r5", "r6", "r11"],
};

// t7: Heaps and Priority Queues
export const t7: Topic = {
  id: "t7-heaps-priority-queues",
  subjectId: "dsa",
  name: "Heaps and Priority Queues",
  description:
    "k largest elements, merge k sorted lists, median of a stream.",
  concepts: [
    "Binary heap (min-heap and max-heap)",
    "Heap operations (insert, extract-min/max)",
    "Merge k sorted lists using heap",
    "Median of a data stream",
    "Priority queue in standard library",
  ],
  examples: [
    "Find k largest elements in an array",
    "Merge k sorted linked lists",
  ],
  difficulty: "Medium",
  questionIds: [],
  resourceIds: ["r1", "r5", "r6"],
};

// t8: Graphs
export const t8: Topic = {
  id: "t8-graphs",
  subjectId: "dsa",
  name: "Graphs",
  description:
    "BFS, DFS, cycle detection, topological sort, shortest path (Dijkstra), connected components, grids as graphs.",
  concepts: [
    "Breadth-First Search (BFS)",
    "Depth-First Search (DFS)",
    "Cycle detection in directed/undirected graphs",
    "Topological sort (Kahn's algorithm / DFS-based)",
    "Dijkstra's shortest path algorithm",
    "Connected components",
    "Grid as graph (neighbors, boundaries)",
  ],
  examples: [
    "BFS and DFS traversal of a graph",
    "Topological sort of a DAG",
    "Detect cycle in a directed graph",
  ],
  difficulty: "Medium",
  questionIds: [],
  resourceIds: ["r1", "r5", "r12", "r13"],
};

// t9: Tries
export const t9: Topic = {
  id: "t9-tries",
  subjectId: "dsa",
  name: "Tries",
  description:
    "Prefix search data structure for efficient retrieval of keys in a dataset of strings.",
  concepts: [
    "Trie node structure (children map, isEnd flag)",
    "Insert, search, and delete operations",
    "Prefix search (startsWith)",
    "Count words with a given prefix",
    "Longest common prefix using Trie",
  ],
  examples: [
    "Insert words into a Trie and search",
    "Find all words with a given prefix",
  ],
  difficulty: "Medium",
  questionIds: [],
  resourceIds: ["r1", "r14"],
};

// t10: Algorithm Design (DAA)
export const t10: Topic = {
  id: "t10-algorithm-design-daa",
  subjectId: "dsa",
  name: "Algorithm Design (DAA)",
  description:
    "Time and space complexity (Big-O), best / average / worst case; sorting (merge sort, quick sort, counting sort), searching (binary search), recursion and backtracking (subsets, permutations, N-Queens), greedy (activity selection, interval scheduling, coin change), DP (1D and 2D DP, knapsack, LCS, LIS, grid paths), number theory (GCD/LCM, primes sieve, modular arithmetic, trailing zeros in factorial, bit manipulation).",
  concepts: [
    "Big-O, Big-Ω, Big-Θ notation",
    "Best / average / worst case analysis",
    "Merge sort, quick sort, counting sort",
    "Binary search and binary search on the answer",
    "Subsets, permutations, N-Queens (backtracking)",
    "Activity selection, interval scheduling",
    "Coin change (greedy vs DP)",
    "1D and 2D DP (knapsack, LCS, LIS)",
    "Longest Increasing Subsequence (LIS)",
    "Grid paths (unique paths, minimum path sum)",
    "GCD / LCM, prime sieve (Eratosthenes)",
    "Modular arithmetic basics",
    "Trailing zeros in factorial",
    "Bit manipulation (rotation, XOR tricks)",
  ],
  examples: [
    "Binary search on a sorted array",
    "LIS using DP",
    "Trailing zeros in n! calculation",
    "GCD-based problem (Vehant)",
    "Bit rotation tricks",
  ],
  difficulty: "Hard",
  questionIds: ["q5", "q6"],
  resourceIds: ["r1", "r15", "r16", "r17"],
};

// t11: Competitive Coding Practice
export const t11: Topic = {
  id: "t11-competitive-coding",
  subjectId: "dsa",
  name: "Competitive Coding Practice",
  description:
    "Timed practice on HackerRank / CodeChef / LeetCode style platforms: 2-3 questions in 60-90 minutes; reading constraints to pick the right approach (brute force vs optimised); explaining the approach and dry-running code in the interview, including writing code on a plain notepad with no IDE.",
  concepts: [
    "Time management in coding rounds",
    "Choosing approach based on constraints",
    "Dry-running code step-by-step",
    "Writing code on paper / notepad",
    "Edge cases (empty input, single element, duplicates, negative numbers)",
  ],
  examples: [
    "Practice 2-3 questions in 60-90 minutes",
    "Explain approach and dry-run on notepad",
    "Handle edge cases in coding interview",
  ],
  difficulty: "Medium",
  questionIds: [],
  resourceIds: ["r18", "r19", "r20"],
};

// --- Subject 2: DBMS ---

// t12: DBMS Concepts
export const t12: Topic = {
  id: "t12-dbms-concepts",
  subjectId: "dbms",
  name: "DBMS Concepts",
  description:
    "DBMS vs file system, data models, 3-schema architecture, data independence; ER model: entities, attributes, relationships, cardinality, converting ER diagram to tables; relational model: keys (primary, candidate, foreign, composite, super), integrity constraints; normalisation: 1NF, 2NF, 3NF, BCNF, functional dependencies, when to denormalise.",
  concepts: [
    "DBMS vs file system advantages",
    "Entity-Relationship (ER) diagram basics",
    "Converting ER diagram to tables",
    "Primary key, candidate key, foreign key",
    "3-schema architecture (external, conceptual, internal)",
    "Data independence (physical / logical)",
    "Normal forms: 1NF, 2NF, 3NF, BCNF",
    "Functional dependencies",
    "When to denormalise for performance",
  ],
  examples: [
    "Convert given ER diagram to relational tables",
    "Identify all candidate keys for a relation",
  ],
  difficulty: "Medium",
  questionIds: ["q7"],
  resourceIds: ["r1", "r21", "r22", "r23"],
};

// t13: SQL (Hands-on)
export const t13: Topic = {
  id: "t13-sql-hands-on",
  subjectId: "dbms",
  name: "SQL (Hands-on)",
  description:
    "DDL, DML, DCL, TCL commands; constraints; data types; SELECT with WHERE, ORDER BY, GROUP BY, HAVING, DISTINCT, LIMIT; Joins (inner, left, right, full, self, cross); Subqueries and correlated subqueries; EXISTS / IN; CTEs (WITH clause); Window functions: ROW_NUMBER, RANK, DENSE_RANK, LAG / LEAD, running totals; Classic interview queries: Nth highest salary, duplicates, employees earning more than their manager, month-wise totals; Views, stored procedures, functions, triggers (basic).",
  concepts: [
    "SELECT with WHERE, ORDER BY, GROUP BY, HAVING, DISTINCT, LIMIT",
    "INNER JOIN, LEFT JOIN, RIGHT JOIN, FULL JOIN, SELF JOIN, CROSS JOIN",
    "Subqueries (correlated and independent)",
    "EXISTS vs IN",
    "CTE (WITH clause)",
    "Window functions: ROW_NUMBER, RANK, DENSE_RANK, LAG, LEAD",
    "Running totals and ranking",
    "Nth highest salary query",
    "Duplicates removal",
    "Employees earning more than their manager",
    "Month-wise totals",
    "Views and stored procedures basics",
  ],
  difficulty: "Medium",
  questionIds: ["q7", "q8", "q9"],
  resourceIds: ["r1", "r24", "r25", "r26"],
};

// t14: Transactions, Indexing and Storage
export const t14: Topic = {
  id: "t14-transactions-indexing",
  subjectId: "dbms",
  name: "Transactions, Indexing and Storage",
  description:
    "ACID properties, transaction states, commit and rollback; concurrency control: locks, deadlocks, isolation levels, dirty / phantom reads; indexing: B-tree / B+ tree, clustered vs non-clustered index, query optimisation basics (EXPLAIN).",
  concepts: [
    "ACID properties (Atomicity, Consistency, Isolation, Durability)",
    "Transaction states (active, partially committed, committed, aborted, failed, terminated)",
    "Commit and rollback operations",
    "Lock-based concurrency control",
    "Deadlock conditions and prevention",
    "Isolation levels (Read Uncommitted, Read Committed, Repeatable Read, Serializable)",
    "Dirty read, Non-repeatable read, Phantom read",
    "B-tree and B+ tree index structures",
    "Clustered vs non-clustered index",
    "Query optimisation with EXPLAIN",
  ],
  difficulty: "Medium",
  questionIds: [],
  resourceIds: ["r1", "r27", "r28"],
};

// t15: Data Analysis with SQL
export const t15: Topic = {
  id: "t15-data-analysis-sql",
  subjectId: "dbms",
  name: "Data Analysis with SQL",
  description:
    "Cleaning raw data, handling NULLs and duplicates, reconciling a reported number from raw tables; writing a short note that explains the approach and assumptions with the query.",
  concepts: [
    "Handling NULL values (IS NULL, COALESCE, IFNULL)",
    "Removing duplicates (DISTINCT, GROUP BY, HAVING)",
    "Data cleaning patterns in SQL",
    "Reconciling reported metric from raw tables",
    "Writing approach and assumptions note",
  ],
  difficulty: "Medium",
  questionIds: ["q9"],
  resourceIds: ["r1", "r24", "r25"],
};

// t16: NoSQL Basics
export const t16: Topic = {
  id: "t16-nosql",
  subjectId: "dbms",
  name: "NoSQL Basics",
  description:
    "SQL vs NoSQL, CAP theorem, types of NoSQL (document, key-value, column, graph); MongoDB: documents, collections, CRUD, simple aggregation; Redis as a cache.",
  concepts: [
    "CAP theorem (Consistency, Availability, Partition tolerance)",
    "NoSQL vs SQL trade-offs",
    "Document model (MongoDB): documents, collections",
    "Key-value store basics (Redis)",
    "Column-family store basics",
    "Graph store basics",
    "MongoDB CRUD operations",
    "Simple MongoDB aggregation",
    "Redis as cache (read-through, write-through)",
  ],
  difficulty: "Easy",
  questionIds: [],
  resourceIds: ["r1", "r29", "r30"],
};

// --- Subject 3: System Design ---

// t17: Object-Oriented Programming and Design
export const t17: Topic = {
  id: "t17-oop-design",
  subjectId: "sd",
  name: "Object-Oriented Programming and Design",
  description:
    "Classes and objects, encapsulation, abstraction, inheritance, polymorphism (compile time and run time), interfaces vs abstract classes; constructors, method overloading and overriding, access modifiers, static vs instance members; SOLID principles, composition vs inheritance; exception handling and basic multithreading concepts.",
  concepts: [
    "Class and object fundamentals",
    "Encapsulation and access modifiers (public, private, protected)",
    "Inheritance and method overriding",
    "Polymorphism: compile-time (overloading) and runtime (overriding)",
    "Interface vs abstract class",
    "Constructor overloading and chaining",
    "SOLID principles (Single responsibility, Open/closed, Liskov substitution, Interface segregation, Dependency inversion)",
    "Composition vs inheritance trade-offs",
    "Static vs instance members",
    "Exception handling basics",
    "Thread basics: creation and synchronization",
  ],
  examples: [
    "Design a simple class hierarchy with inheritance",
    "Implement polymorphism through method overriding",
    "Apply SOLID principles to refactor code",
  ],
  difficulty: "Medium",
  questionIds: [],
  resourceIds: ["r1", "r31", "r32"],
};

// t18: Low-Level Design (LLD)
export const t18: Topic = {
  id: "t18-low-level-design",
  subjectId: "sd",
  name: "Low-Level Design (LLD)",
  description:
    "Design patterns: Singleton, Factory, Builder, Strategy, Observer, Adapter; UML basics: class diagram, sequence diagram; practice problems: parking lot, library management, ATM, elevator, BookMyShow seat booking, splitwise.",
  concepts: [
    "Creational patterns: Singleton, Factory, Builder",
    "Structural patterns: Adapter, Observer",
    "Behavioral patterns: Strategy",
    "UML class diagrams (attributes, methods, relationships)",
    "UML sequence diagrams (objects, lifelines, messages)",
    "Design pattern selection for given scenario",
  ],
  examples: [
    "Design a Singleton pattern for a database connection pool",
    "Implement Factory pattern for creating different shapes",
    "Design a parking lot system with entry/exit",
    "Design an ATM machine with deposit/withdraw",
    "Design BookMyShow seat booking flow",
  ],
  difficulty: "Medium",
  questionIds: [],
  resourceIds: ["r1", "r31", "r33", "r34"],
};

// t19: High-Level Design (HLD)
export const t19: Topic = {
  id: "t19-high-level-design",
  subjectId: "sd",
  name: "High-Level Design (HLD)",
  description:
    "Client-server model, monolith vs microservices, REST APIs; scalability: vertical vs horizontal scaling, load balancers, stateless services; caching (Redis, CDN), database replication, sharding and partitioning; message queues (Kafka / RabbitMQ) and asynchronous processing; consistency, availability, latency and the CAP trade-off; practice problems: URL shortener, chat app, news feed, rate limiter, file storage.",
  concepts: [
    "Client-server architecture",
    "Monolith vs microservices comparison",
    "REST API design (routes, HTTP methods, validation, error handling, pagination)",
    "Vertical vs horizontal scaling",
    "Load balancer types and algorithms",
    "Stateless service design",
    "Caching strategies (Redis, CDN)",
    "Database replication and sharding",
    "Message queues (Kafka, RabbitMQ) for async processing",
    "CAP theorem trade-offs (Consistency vs Availability vs Partition tolerance)",
  ],
  examples: [
    "Design a URL shortener service (bit.ly)",
    "Design a real-time chat application",
    "Design a news feed system (like Twitter)",
    "Design a rate limiter for API endpoints",
    "Design a file storage and retrieval system",
  ],
  difficulty: "Hard",
  questionIds: [],
  resourceIds: ["r1", "r35", "r36", "r37"],
};

// t20: Explaining Your Own Project's Design
export const t20: Topic = {
  id: "t20-project-design",
  subjectId: "sd",
  name: "Explaining Your Own Project's Design",
  description:
    "Draw the architecture of your project: front end, back end, database, external APIs, deployment; explain why each technology was chosen and what you would change to support 10x users.",
  concepts: [
    "Architecture diagram: front-end, back-end, database, external APIs, deployment",
    "Technology justification (why React / Node / PostgreSQL etc.)",
    "Scaling considerations (10x users, traffic, data growth)",
    "Trade-offs made and why",
    "What you would improve given more time",
  ],
  examples: [
    "Explain your final year project architecture",
    "Describe database design choices and ER diagram",
    "Discuss challenges faced and how you overcame them",
    "What scaling improvements you would make",
  ],
  difficulty: "Medium",
  questionIds: [],
  resourceIds: ["r1", "r38"],
};

// --- Subject 4: Full Stack Development ---

// t21: Web Fundamentals and Front End
export const t21: Topic = {
  id: "t21-web-fundamentals-frontend",
  subjectId: "fs",
  name: "Web Fundamentals and Front End",
  description:
    "How the web works: HTTP / HTTPS, request-response, status codes, DNS, cookies, sessions, CORS; HTML5 (semantic tags, forms), CSS3 (box model, flexbox, grid, responsive design), Bootstrap / Tailwind; JavaScript: ES6+, closures, hoisting, promises, async/await, event loop, DOM manipulation, fetch API; TypeScript basics; React: components, props, state, hooks (useState, useEffect, useContext), routing, forms, calling APIs, state management (Redux / Context).",
  concepts: [
    "HTTP / HTTPS request-response cycle",
    "DNS resolution and CORS",
    "Cookies vs sessions",
    "HTML5 semantic tags and forms",
    "CSS box model, flexbox, grid, responsive design",
    "JavaScript ES6+ features (let/const, arrow functions, templates)",
    "Closures and hoisting",
    "Promise, async/await, event loop",
    "DOM manipulation and event handling",
    "fetch API and async data fetching",
    "TypeScript basics and type safety",
    "React components, props, state",
    "React hooks: useState, useEffect, useContext",
    "React routing (React Router)",
    "Form handling in React",
    "State management (Redux / Context API)",
  ],
  examples: [
    "Build a simple login form with validation",
    "Create a todo list app with React state",
    "Fetch data from API and display with useEffect",
    "Implement routing between pages",
    "Handle form submission and error display",
  ],
  difficulty: "Medium",
  questionIds: [],
  resourceIds: ["r1", "r39", "r40", "r41"],
};

// t22: Back End and APIs
export const t22: Topic = {
  id: "t22-back-end-apis",
  subjectId: "fs",
  name: "Back End and APIs",
  description:
    "Node.js with Express, or Java with Spring Boot, or Python with Django / Flask / FastAPI; REST API design: routes, HTTP methods, request validation, error handling, pagination; Authentication and authorisation: sessions, JWT, OAuth basics, password hashing; Connecting to databases with an ORM (Mongoose, Hibernate / JPA, SQLAlchemy); Basic security: SQL injection, XSS, CSRF, input validation; Unit testing basics (JUnit, Jest, PyTest).",
  concepts: [
    "Node.js / Express REST API routes and handlers",
    "HTTP methods: GET, POST, PUT, DELETE, PATCH",
    "Request validation and error handling",
    "Pagination (limit/offset, cursor-based)",
    "Authentication: sessions and JWT",
    "OAuth 2.0 flow basics",
    "Password hashing (bcrypt, argon2)",
    "ORM: Mongoose (Node), Hibernate / JPA (Java), SQLAlchemy (Python)",
    "SQL injection prevention (parameterized queries)",
    "XSS and CSRF protection basics",
    "Input validation and sanitisation",
    "Unit testing frameworks",
  ],
  difficulty: "Medium",
  questionIds: [],
  resourceIds: ["r1", "r42", "r43", "r44"],
};

// t23: Version Control and Project Delivery
export const t23: Topic = {
  id: "t23-version-control",
  subjectId: "fs",
  name: "Version Control and Project Delivery",
  description:
    "Git: clone, branch, commit, merge, rebase, pull requests, resolving conflicts; GitHub profile with clean READMEs; one complete deployed full stack project (login, CRUD, database, deployed on a cloud host) that the student can explain end to end.",
  concepts: [
    "Git basic operations: clone, init, add, commit",
    "Branching and merging (branch, merge, rebase)",
    "Resolving merge conflicts",
    "Pull requests and code review workflow",
    "GitHub profile and README best practices",
    "End-to-end deployed full-stack project",
    "CI/CD basics for deployment",
  ],
  difficulty: "Easy",
  questionIds: [],
  resourceIds: ["r1", "r45", "r46"],
};

// --- Subject 5: Operating Systems & Computer Networks ---

// t24: Operating Systems
export const t24: Topic = {
  id: "t24-operating-systems",
  subjectId: "oscn",
  name: "Operating Systems",
  description:
    "OS types and functions, kernel, system calls, user vs kernel mode; processes and threads (PCB, process states, context switching, multithreading); CPU scheduling (FCFS, SJF, Round Robin, Priority); calculating waiting and turnaround time; synchronisation (critical section, mutex, semaphores, producer-consumer, dining philosophers); deadlocks (conditions, prevention, avoidance with Banker's algorithm, detection); memory management (paging, segmentation, virtual memory, page replacement FIFO / LRU / Optimal, thrashing); file systems and disk scheduling basics.",
  concepts: [
    "OS types (batch, time-sharing, real-time, distributed)",
    "Kernel vs user mode, system calls",
    "Process Control Block (PCB) and process states",
    "Context switching overhead",
    "CPU scheduling algorithms: FCFS, SJF, Round Robin, Priority",
    "Calculate waiting time and turnaround time",
    "Critical section, mutex lock, semaphore",
    "Producer-consumer problem",
    "Dining philosophers problem",
    "Deadlock four conditions: mutual exclusion, hold and wait, no preemption, circular wait",
    "Deadlock prevention and avoidance (Banker's algorithm)",
    "Deadlock detection algorithm",
    "Paging and virtual memory",
    "Page replacement algorithms: FIFO, LRU, Optimal",
    "Thrashing",
    "File systems and disk scheduling (FCFS, SSTF, SCAN, C-SCAN)",
  ],
  examples: [
    "Calculate waiting and turnaround time for given processes under FCFS / SJF / RR",
    "Implement mutex and semaphore for producer-consumer",
    "Detect deadlock in a resource allocation graph",
    "Page replacement: compare FIFO vs LRU for a reference string",
    "Disk scheduling: SSTF vs SCAN average head movement",
  ],
  difficulty: "Hard",
  questionIds: [],
  resourceIds: ["r1", "r47", "r48", "r49"],
};

// t25: Linux and Shell
export const t25: Topic = {
  id: "t25-linux-shell",
  subjectId: "oscn",
  name: "Linux and Shell",
  description:
    "File and directory commands, permissions (chmod, chown), processes (ps, top, kill), grep, find, pipes and redirection; basic shell scripting, cron jobs, package managers, SSH.",
  concepts: [
    "File and directory navigation commands (ls, cd, pwd, mkdir, rmdir)",
    "File permissions (chmod, chown, octal notation)",
    "Process management (ps, top, kill, nice)",
    "grep: searching file content",
    "find: finding files by name, type, permissions",
    "Pipes (|) and redirection (> , >>, < )",
    "Basic shell scripting (variables, conditionals, loops)",
    "Cron jobs (scheduled tasks)",
    "Package managers (apt, yum, brew)",
    "SSH: secure shell connection",
  ],
  difficulty: "Easy",
  questionIds: [],
  resourceIds: ["r1", "r50", "r51"],
};

// t26: Computer Networks
export const t26: Topic = {
  id: "t26-computer-networks",
  subjectId: "oscn",
  name: "Computer Networks",
  description:
    "OSI and TCP/IP models, what happens at each layer; IP addressing, subnetting, CIDR, IPv4 vs IPv6, MAC addresses, ARP; TCP vs UDP, three-way handshake, flow and congestion control; application protocols: HTTP / HTTPS, DNS, DHCP, FTP, SMTP; routing and switching basics, NAT, VLAN, firewalls, proxies; what happens when you type a URL in the browser (end-to-end).",
  concepts: [
    "OSI model layers (Physical, DataLink, Network, Transport, Session, Presentation, Application)",
    "TCP/IP model and layer mapping",
    "IP addressing and subnetting (CIDR notation)",
    "IPv4 vs IPv6 differences",
    "MAC address and ARP protocol",
    "TCP three-way handshake (SYN, SYN-ACK, ACK)",
    "UDP vs TCP (connectionless vs connection-oriented)",
    "Flow control and congestion control",
    "Application protocols: HTTP, HTTPS, DNS, DHCP, FTP, SMTP",
    "Routing and switching basics",
    "NAT (Network Address Translation)",
    "VLAN (Virtual LAN)",
    "Firewalls and proxies",
    "URL resolution: browser to IP (DNS, TCP handshake, etc.)",
  ],
  difficulty: "Hard",
  questionIds: [],
  resourceIds: ["r1", "r52", "r53", "r54"],
};

// t27: Security Basics
export const t27: Topic = {
  id: "t27-security-basics",
  subjectId: "oscn",
  name: "Security Basics",
  description:
    "CIA triad, encryption (symmetric vs asymmetric), hashing, SSL / TLS, digital certificates; common attacks: phishing, DoS / DDoS, man-in-the-middle, SQL injection, XSS; OWASP Top 10.",
  concepts: [
    "CIA triad: Confidentiality, Integrity, Availability",
    "Symmetric encryption (AES, DES) and asymmetric encryption (RSA, ECC)",
    "Hashing (MD5, SHA-256) and its properties",
    "SSL / TLS handshake and certificate chain",
    "Digital certificates and PKI",
    "Phishing attacks and prevention",
    "DoS / DDoS attacks and mitigation",
    "Man-in-the-middle (MITM) attacks",
    "SQL injection and prevention techniques",
    "Cross-site scripting (XSS) and prevention",
    "OWASP Top 10 overview",
  ],
  difficulty: "Medium",
  questionIds: [],
  resourceIds: ["r1", "r55", "r56"],
};

// t28: Digital and Computer Organisation
export const t28: Topic = {
  id: "t28-digital-computer-org",
  subjectId: "oscn",
  name: "Digital and Computer Organisation",
  description:
    "Number systems and conversion (hex to binary), logic gates (XOR), flip-flops; microprocessor vs microcontroller, basics of IoT and sensors.",
  concepts: [
    "Number systems: decimal, binary, octal, hexadecimal conversion",
    "Binary arithmetic basics",
    "Logic gates: AND, OR, NOT, XOR, NAND, NOR",
    "XOR gate properties and tricks",
    "Flip-flop types: SR, D, JK, T flip-flop",
    "Microprocessor vs microcontroller differences",
    "IoT basics: sensors, actuators, connectivity",
    "Embedded systems fundamentals",
  ],
  difficulty: "Easy",
  questionIds: [],
  resourceIds: ["r1", "r57", "r58"],
};

// --- Subject 6: Cloud & DevOps ---

// t29: Cloud Fundamentals
export const t29: Topic = {
  id: "t29-cloud-fundamentals",
  subjectId: "cloud",
  name: "Cloud Fundamentals",
  description:
    "Cloud models: IaaS, PaaS, SaaS; public, private, hybrid cloud; shared responsibility model; virtualisation and hypervisors, regions and availability zones, elasticity and autoscaling; core AWS services: EC2, S3, RDS, Lambda, VPC, IAM, CloudWatch (with Azure / GCP equivalents); serverless and managed services, pricing basics; cloud security: IAM roles and policies, encryption at rest and in transit.",
  concepts: [
    "Cloud service models: IaaS, PaaS, SaaS",
    "Cloud deployment models: public, private, hybrid",
    "Shared responsibility model (cloud provider vs customer)",
    "Virtualisation and hypervisors (KVM, VMware, Hyper-V)",
    "Regions and availability zones",
    "Elasticity and autoscaling basics",
    "Core AWS services: EC2 (compute), S3 (storage), RDS (database), Lambda (serverless), VPC (networking), IAM (access control), CloudWatch (monitoring)",
    "Azure and GCP equivalent services",
    "Serverless computing and managed services",
    "Pricing basics (pay-as-you-go, reserved instances)",
    "IAM roles and policies",
    "Encryption at rest and in transit",
  ],
  examples: [
    "Map AWS service to its Azure/GCP equivalent",
    "Explain shared responsibility model for S3",
    "Describe VPC components (subnets, route tables, security groups)",
    "Set up IAM user with least-privilege policies",
  ],
  difficulty: "Medium",
  questionIds: [],
  resourceIds: ["r1", "r59", "r60", "r61"],
};

// t30: Containers and Orchestration
export const t30: Topic = {
  id: "t30-containers-orchestration",
  subjectId: "cloud",
  name: "Containers and Orchestration",
  description:
    "Docker: images, containers, Dockerfile, volumes, networking, DockerCompose; Kubernetes basics: pods, deployments, services, scaling.",
  concepts: [
    "Docker: image, container, Dockerfile",
    "Docker volumes (named, bind, anonymous)",
    "Docker networking (bridge, host, none)",
    "Docker Compose for multi-container apps",
    "Kubernetes: pod, deployment, service",
    "Kubernetes scaling (horizontal pod autoscaler)",
    "Kubernetes: labels and selectors",
    "Kubernetes: health checks (liveness, readiness probes)",
  ],
  difficulty: "Medium",
  questionIds: [],
  resourceIds: ["r1", "r62", "r63", "r64"],
};

// t31: DevOps Practices
export const t31: Topic = {
  id: "t31-devops-practices",
  subjectId: "cloud",
  name: "DevOps Practices",
  description:
    "DevOps lifecycle, Agile and Scrum basics, SDLC models; CI/CD pipelines with GitHub Actions or Jenkins: build, test, deploy; Infrastructure as Code basics (Terraform); monitoring and logging basics (Prometheus, Grafana, ELK awareness).",
  concepts: [
    "DevOps lifecycle and culture",
    "Agile methodology and Scrum events (sprint, daily standup, retrospective)",
    "SDLC models: Waterfall, Agile, DevOps, Spiral",
    "CI/CD pipeline: build, test, deploy stages",
    "GitHub Actions workflow syntax",
    "Jenkins pipeline as code",
    "Infrastructure as Code with Terraform basics",
    "Infrastructure resources: compute, network, storage",
    "Monitoring with Prometheus and alerting",
    "Grafana dashboards for visualization",
    "ELK stack (Elasticsearch, Logstash, Kibana) for log analysis",
  ],
  difficulty: "Medium",
  questionIds: [],
  resourceIds: ["r1", "r65", "r66"],
};

// t32: Hands-on (Cloud Deployment)
export const t32: Topic = {
  id: "t32-cloud-hands-on",
  subjectId: "cloud",
  name: "Hands-on: Cloud Deployment",
  description:
    "Deploy the student's full stack project on AWS / Azure using Docker and an automated CI/CD pipeline; preparation for an entry-level certification (AWS Cloud Practitioner or Azure AZ-900) is a plus.",
  concepts: [
    "Deploy full stack project using Docker",
    "Set up CI/CD pipeline (GitHub Actions / Jenkins)",
    "Deploy to AWS (ECS / ECS Fargate / Elastic Beanstalk) or Azure (Container Apps / App Service)",
    "Prepare for AWS Cloud Practitioner or Azure AZ-900 certification",
    "Infrastructure as Code for deployment",
  ],
  difficulty: "Medium",
  questionIds: [],
  resourceIds: ["r1", "r67", "r68"],
};

// --- Subject 7: Generative AI / LLM / Machine Learning ---

// t33: Python for Data and ML
export const t33: Topic = {
  id: "t33-python-data-ml",
  subjectId: "ai",
  name: "Python for Data and ML",
  description:
    "Python: lists, dictionaries, comprehensions, functions, OOP in Python, file handling; NumPy, Pandas (cleaning, grouping, merging), Matplotlib / Seaborn for plots; Statistics and probability basics: mean, median, variance, distributions, correlation, hypothesis testing.",
  concepts: [
    "Python basics: variables, data types, control flow",
    "Lists, dictionaries, sets, tuples",
    "List / dict comprehensions",
    "Functions: parameters, return, scope",
    "OOP in Python: classes, inheritance, encapsulation",
    "File handling: read, write, with statement",
    "NumPy: array creation, indexing, slicing, basic ops",
    "Pandas: DataFrame creation, filtering, grouping, merging",
    "Matplotlib / Seaborn: basic plots (line, bar, histogram, scatter)",
    "Statistics: mean, median, mode, variance, standard deviation",
    "Distributions: normal, uniform, binomial",
    "Correlation and Pearson's r",
    "Hypothesis testing basics (null / alternate hypothesis, p-value)",
  ],
  difficulty: "Medium",
  questionIds: [],
  resourceIds: ["r1", "r69", "r70", "r71"],
};

// t34: Machine Learning
export const t34: Topic = {
  id: "t34-machine-learning",
  subjectId: "ai",
  name: "Machine Learning",
  description:
    "Supervised vs unsupervised learning, the ML workflow (data, features, train, validate, test); regression (linear, logistic), decision trees, random forest, SVM, KNN, Naive Bayes, K-means; overfitting vs underfitting, bias-variance, cross-validation, regularisation; metrics: accuracy, precision, recall, F1, confusion matrix, ROC-AUC, RMSE; feature engineering, handling missing and imbalanced data; scikit-learn pipelines.",
  concepts: [
    "Supervised learning vs unsupervised learning",
    "ML workflow: data collection → features → train → validate → test",
    "Linear regression and logistic regression",
    "Decision tree algorithm and rules",
    "Random forest: ensemble of decision trees",
    "Support Vector Machine (SVM) and kernel trick",
    "K-Nearest Neighbors (KNN) and distance metrics",
    "Naive Bayes classifier and Bayes theorem",
    "K-means clustering and choosing k",
    "Overfitting vs underfitting",
    "Bias-variance tradeoff",
    "K-fold cross-validation",
    "Regularisation (L1 / L2)",
    "Feature engineering: creating new features",
    "Handling missing data (imputation, dropping)",
    "Handling imbalanced data (oversampling, undersampling)",
    "scikit-learn Pipeline and ColumnTransformer",
  ],
  difficulty: "Hard",
  questionIds: [],
  resourceIds: ["r1", "r72", "r73", "r74"],
};

// t35: Deep Learning Basics
export const t35: Topic = {
  id: "t35-deep-learning",
  subjectId: "ai",
  name: "Deep Learning Basics",
  description:
    "Neural networks, activation functions, backpropagation, loss functions, optimisers; CNNs for images, RNN / LSTM idea, transfer learning; TensorFlow / PyTorch basics.",
  concepts: [
    "Neural network architecture (layers, weights, biases)",
    "Activation functions: ReLU, sigmoid, tanh, softmax",
    "Forward propagation and backpropagation",
    "Loss / cost functions (MSE, cross-entropy)",
    "Optimisers: SGD, Adam, RMSprop",
    "Convolutional Neural Networks (CNN) for images",
    "Pooling layers and feature maps",
    "Recurrent Neural Networks (RNN) and LSTM",
    "Transfer learning: pre-trained models, fine-tuning",
    "TensorFlow / Keras basics",
    "PyTorch fundamentals: tensors, autograd",
  ],
  difficulty: "Hard",
  questionIds: [],
  resourceIds: ["r1", "r75", "r76"],
};

// t36: Generative AI and LLMs
export const t36: Topic = {
  id: "t36-generative-ai-llm",
  subjectId: "ai",
  name: "Generative AI and LLMs",
  description:
    "Transformers and attention (concept level), tokens, embeddings, context window; prompt engineering: zero-shot, few-shot, chain-of-thought, structured output; Retrieval-Augmented Generation (RAG): chunking, embeddings, vector databases (FAISS, Chroma, Pinecone), retrieval and answer generation; using LLM APIs (OpenAI, Gemini, Claude, Hugging Face models); LangChain / LlamaIndex basics; AI agents and tool calling (awareness); fine-tuning vs RAG; hallucination and evaluation; responsible AI: bias, privacy, safe use of AI tools.",
  concepts: [
    "Transformer architecture (encoder-decoder, attention mechanism)",
    "Tokens, vocabulary, and context window size",
    "Embeddings: dense vector representation of tokens / text",
    "Prompt engineering techniques: zero-shot, few-shot, chain-of-thought",
    "Structured output from LLM calls",
    "Retrieval-Augmented Generation (RAG) pipeline",
    "Chunking: splitting documents into passages",
    "Vector databases: FAISS, Chroma, Pinecone",
    "Retrieval and answer generation in RAG",
    "LLM API usage: OpenAI (GPT-4o, GPT-4), Gemini, Claude, Hugging Face",
    "LangChain basics: chains, agents, tool calling",
    "LlamaIndex basics: document loading, indexing, retrieval",
    "Fine-tuning vs RAG: when to use which",
    "Hallucination: causes and mitigation",
    "Responsible AI: bias, privacy, safe use of AI tools",
    "AI agents and tool calling awareness",
  ],
  difficulty: "Hard",
  questionIds: [],
  resourceIds: ["r1", "r77", "r78", "r79"],
};

// t37: Hands-on (ML / GenAI)
export const t37: Topic = {
  id: "t37-ml-genai-hands-on",
  subjectId: "ai",
  name: "Hands-on: ML / GenAI Projects",
  description:
    "One ML project (prediction or classification on a real dataset) and one GenAI project (for example a RAG chatbot on documents), both on GitHub and explainable in the interview.",
  concepts: [
    "End-to-end ML project: data → features → model → evaluation → deployment",
    "GenAI project: RAG chatbot on documents",
    "Project on GitHub with clear README and explainable code",
    "Present project in interview: problem, architecture, contributions, challenges, improvements",
  ],
  examples: [
    "ML project: prediction/classification on a real dataset (e.g., Titanic, Iris)",
    "GenAI project: RAG chatbot using Pinecone + OpenAI API on resume docs",
    "Deploy ML model with Flask / FastAPI",
    "Present project: problem statement, tech stack, results, learnings",
  ],
  difficulty: "Medium",
  questionIds: [],
  resourceIds: ["r1", "r80", "r81"],
};

import type { Topic as TopicType } from "@/types";

export const topics: TopicType[] = [
  t1, t2, t3, t4, t5, t6, t7, t8, t9, t10, t11, t12, t13, t14, t15, t16,
  t17, t18, t19, t20, t21, t22, t23, t24, t25, t26, t27, t28, t29, t30, t31, t32,
  t33, t34, t35, t36, t37,
];
