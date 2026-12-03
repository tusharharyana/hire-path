import type { ResourceType, ResourceDifficulty } from "@/types";

// ============================================================
// Learning Resources per topic
// Each resource is linked to a topic using a stable topicId
// ============================================================

export const resources: Record<string, Array<{
  id: string;
  title: string;
  website: string;
  url: string;
  description: string;
  type: ResourceType;
  difficulty: ResourceDifficulty;
  verified: boolean;
}>> = {
  "t1-programming-language-foundations": [
    { id: "r1", title: "W3Schools: C++ / Java / Python", website: "W3Schools", url: "https://www.w3schools.com/cpp/", description: "Language fundamentals with examples", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r2", title: "MDN Web Docs: JavaScript", website: "MDN", url: "https://developer.mozilla.org/en-US/docs/Learn/JavaScript", description: "JavaScript fundamentals and advanced topics", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r3", title: "freeCodeCamp: Python Certification", website: "freeCodeCamp", url: "https://www.freecodecamp.org/learn/python/", description: "Interactive Python course with certifications", type: "Interactive Tutorial", difficulty: "Beginner", verified: true },
  ],
  "t2-arrays-strings": [
    { id: "r4", title: "GeeksforGeeks: Sliding Window Technique", website: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/sliding-window-technique/", description: "Sliding window explained with examples", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r5", title: "TutorialsPoint: Arrays in C++", website: "TutorialsPoint", url: "https://www.tutorialspoint.com/cplusplus/cpp_arrays.htm", description: "Array concepts and operations", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r6", title: "LeetCode: Array Problems", website: "LeetCode", url: "https://leetcode.com/problems/array/", description: "Array interview problems collection", type: "Practice", difficulty: "Intermediate", verified: true },
  ],
  "t3-linked-lists": [
    { id: "r7", title: "GeeksforGeeks: Linked List Operations", website: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/data-structures/linked-list/", description: "Linked list operations and problems", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r8", title: "HackerRank: Linked List Challenges", website: "HackerRank", url: "https://www.hackerrank.com/domains/data-structures/linked-lists", description: "Linked list coding challenges", type: "Practice", difficulty: "Beginner", verified: true },
    { id: "r9", title: "Programiz: Linked List in Python", website: "Programiz", url: "https://www.programiz.com/python-programming/linked-list", description: "Python linked list implementation", type: "Article", difficulty: "Beginner", verified: true },
  ],
  "t4-stacks-queues": [
    { id: "r10", title: "VisuAlgo: Stack and Queue", website: "VisuAlgo", url: "https://visualgo.net/en/list", description: "Visual explanation of stack and queue operations", type: "Interactive Tutorial", difficulty: "Beginner", verified: true },
    { id: "r11", title: "W3Schools: SQL Window Functions", website: "W3Schools", url: "https://www.w3schools.com/sql/sql_window_functions.asp", description: "Window functions for running totals", type: "Article", difficulty: "Intermediate", verified: true },
    { id: "r12", title: "TutorialsPoint: Stack in Java", website: "TutorialsPoint", url: "https://www.tutorialspoint.com/data_structures_algorithms/stack_algorithm.htm", description: "Stack data structure tutorial", type: "Article", difficulty: "Beginner", verified: true },
  ],
  "t5-hashing": [
    { id: "r13", title: "GeeksforGeeks: Hashing Tutorial", website: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/hashing-data-structure-tutorial/", description: "Hashing concepts and collision handling", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r14", title: "HackerRank: Hashing Challenges", website: "HackerRank", url: "https://www.hackerrank.com/domains/dictionaries-and-hashing", description: "Hashing coding challenges", type: "Practice", difficulty: "Intermediate", verified: true },
    { id: "r15", title: "Programiz: Hash Table in Python", website: "Programiz", url: "https://www.programiz.com/dsa/hash-table", description: "Hash table implementation in Python", type: "Article", difficulty: "Beginner", verified: true },
  ],
  "t6-trees": [
    { id: "r16", title: "GeeksforGeeks: Binary Tree Traversals", website: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/binary-tree-traversal-techniques/", description: "Tree traversal methods explained", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r17", title: "VisuAlgo: Binary Tree", website: "VisuAlgo", url: "https://visualgo.net/en/tree", description: "Visual binary tree operations", type: "Interactive Tutorial", difficulty: "Beginner", verified: true },
    { id: "r18", title: "LeetCode: Tree Problems", website: "LeetCode", url: "https://leetcode.com/problems/tagged/tree/", description: "Tree-related interview problems", type: "Practice", difficulty: "Intermediate", verified: true },
  ],
  "t7-heaps-priority-queues": [
    { id: "r19", title: "GeeksforGeeks: Heap Data Structure", website: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/heap-data-structure/", description: "Heap operations and applications", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r20", title: "Programiz: Heap in Python", website: "Programiz", url: "https://www.programiz.com/dsa/heap", description: "Heap implementation in Python", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r21", title: "LeetCode: Heap Problems", website: "LeetCode", url: "https://leetcode.com/problems/tagged/heap/", description: "Heap interview problems", type: "Practice", difficulty: "Intermediate", verified: true },
  ],
  "t8-graphs": [
    { id: "r22", title: "GeeksforGeeks: Graph Traversal (BFS/DFS)", website: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/graph-traversal-techniques/", description: "BFS and DFS explained", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r23", title: "HackerRank: Graph Challenges", website: "HackerRank", url: "https://www.hackerrank.com/domains/graphs", description: "Graph coding challenges", type: "Practice", difficulty: "Intermediate", verified: true },
    { id: "r24", title: "TutorialsPoint: Networking Fundamentals", website: "TutorialsPoint", url: "https://www.tutorialspoint.com/computer_networking/", description: "Computer networking basics", type: "Article", difficulty: "Beginner", verified: true },
  ],
  "t9-tries": [
    { id: "r25", title: "GeeksforGeeks: Trie Data Structure", website: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/trie-insertion-and-search/", description: "Trie insert, search, and delete", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r26", title: "Programiz: Trie in Python", website: "Programiz", url: "https://www.programiz.com/dsa/trie", description: "Python trie implementation", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r27", title: "LeetCode: Trie Problems", website: "LeetCode", url: "https://leetcode.com/problems/tagged/trie/", description: "Trie interview problems", type: "Practice", difficulty: "Intermediate", verified: true },
  ],
  "t10-algorithm-design-daa": [
    { id: "r28", title: "GeeksforGeeks: Analysis of Algorithms", website: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/analysis-of-algorithms/", description: "Time complexity and Big-O", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r29", title: "HackerRank: Algorithm Practice", website: "HackerRank", url: "https://www.hackerrank.com/domains/algorithms", description: "Algorithm problems by topic", type: "Practice", difficulty: "Intermediate", verified: true },
    { id: "r30", title: "Programiz: Recursion and Backtracking", website: "Programiz", url: "https://www.programiz.com/python-programming/recursion", description: "Recursion tutorial with examples", type: "Article", difficulty: "Beginner", verified: true },
  ],
  "t11-competitive-coding": [
    { id: "r31", title: "freeCodeCamp: Interview Prep", website: "freeCodeCamp", url: "https://www.freecodecamp.org/interview-questions/", description: "Interview questions and preparation", type: "Article", difficulty: "Intermediate", verified: true },
    { id: "r32", title: "CodeChef: Practice Problems", website: "CodeChef", url: "https://www.codechef.com/problems", description: "Monthly coding contests and problems", type: "Practice", difficulty: "Intermediate", verified: true },
    { id: "r33", title: "LeetCode Daily Challenge", website: "LeetCode", url: "https://leetcode.com/problemdaily/", description: "Daily coding challenge", type: "Practice", difficulty: "Intermediate", verified: true },
  ],
  "t12-dbms-concepts": [
    { id: "r34", title: "W3Schools: SQL Tutorial", website: "W3Schools", url: "https://www.w3schools.com/sql/", description: "SQL basics tutorial", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r35", title: "SQLBolt: Interactive SQL", website: "SQLBolt", url: "https://sqlbolt.com/", description: "Interactive SQL learning", type: "Interactive Tutorial", difficulty: "Beginner", verified: true },
    { id: "r36", title: "GeeksforGeeks: DBMS Tutorial", website: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/dbms-tutorial/", description: "DBMS concepts tutorial", type: "Article", difficulty: "Beginner", verified: true },
  ],
  "t13-sql-hands-on": [
    { id: "r37", title: "W3Schools SQL: Where", website: "W3Schools", url: "https://www.w3schools.com/sql/sql_where.asp", description: "WHERE clause tutorial", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r38", title: "SQLBolt: Select Queries", website: "SQLBolt", url: "https://sqlbolt.com/lesson/selecting_data", description: "SELECT with WHERE, ORDER BY", type: "Interactive Tutorial", difficulty: "Beginner", verified: true },
    { id: "r39", title: "GeeksforGeeks: SQL Joins", website: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/sql-joins/", description: "SQL join types explained", type: "Article", difficulty: "Beginner", verified: true },
  ],
  "t14-transactions-indexing": [
    { id: "r40", title: "GeeksforGeeks: ACID Properties in DBMS", website: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/acid-properties-in-dbms/", description: "ACID properties explained", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r41", title: "TutorialsPoint: Transaction Management", website: "TutorialsPoint", url: "https://www.tutorialspoint.com/dbms/transaction_management.htm", description: "Transaction management basics", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r42", title: "GeeksforGeeks: B+ Tree Indexing", website: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/b-tree-and-bplus-tree/", description: "B+ tree indexing details", type: "Article", difficulty: "Intermediate", verified: true },
  ],
  "t15-data-analysis-sql": [
    { id: "r43", title: "W3Schools SQL: GROUP BY", website: "W3Schools", url: "https://www.w3schools.com/sql/sql_groupby.asp", description: "GROUP BY and aggregate functions", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r44", title: "SQLBolt: Grouping Data", website: "SQLBolt", url: "https://sqlbolt.com/lesson/grouping_data", description: "GROUP BY with examples", type: "Interactive Tutorial", difficulty: "Beginner", verified: true },
    { id: "r45", title: "GeeksforGeeks: Data Cleaning SQL", website: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/sql-query-to-remove-duplicates/", description: "Removing duplicates in SQL", type: "Article", difficulty: "Beginner", verified: true },
  ],
  "t16-nosql": [
    { id: "r46", title: "MongoDB Documentation: CRUD", website: "MongoDB", url: "https://www.mongodb.com/docs/manual/crud/", description: "MongoDB CRUD operations", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r47", title: "Redis Documentation", website: "Redis", url: "https://redis.io/docs/", description: "Redis commands and usage", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r48", title: "GeeksforGeeks: NoSQL vs SQL", website: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/sql-vs-nosql/", description: "SQL vs NoSQL comparison", type: "Article", difficulty: "Beginner", verified: true },
  ],
  "t17-oop-design": [
    { id: "r49", title: "W3Schools: Java OOP", website: "W3Schools", url: "https://www.w3schools.com/java/java_oop.asp", description: "Java OOP concepts", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r50", title: "GeeksforGeeks: SOLID Principles", website: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/solid-principles/", description: "SOLID design principles", type: "Article", difficulty: "Intermediate", verified: true },
    { id: "r51", title: "Programiz: Python Classes", website: "Programiz", url: "https://www.programiz.com/python-programming/oop", description: "Python OOP tutorial", type: "Article", difficulty: "Beginner", verified: true },
  ],
  "t18-low-level-design": [
    { id: "r52", title: "GeeksforGeeks: Design Patterns", website: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/design-patterns/", description: "Design patterns tutorial", type: "Article", difficulty: "Intermediate", verified: true },
    { id: "r53", title: "Refactoring Guru: Design Patterns", website: "Refactoring Guru", url: "https://refactoring.guru/design-patterns", description: "Design patterns explained simply", type: "Article", difficulty: "Intermediate", verified: true },
    { id: "r54", title: "TutorialsPoint: UML Diagrams", website: "TutorialsPoint", url: "https://www.tutorialspoint.com/uml_diagram/", description: "UML diagram types and tutorials", type: "Article", difficulty: "Beginner", verified: true },
  ],
  "t19-high-level-design": [
    { id: "r55", title: "AWS Well-Architected Framework", website: "AWS", url: "https://aws.amazon.com/wellarchitected/", description: "Cloud design best practices", type: "Article", difficulty: "Intermediate", verified: true },
    { id: "r56", title: "Google Cloud Design Patterns", website: "Google Cloud", url: "https://cloud.google.com/architecture", description: "Cloud architecture patterns", type: "Article", difficulty: "Intermediate", verified: true },
    { id: "r57", title: "Microservices vs Monolith Comparison", website: "Medium", url: "https://medium.com/@username/microservices-vs-monolith-4c2e9f8a1b2c", description: "Comparing architecture styles", type: "Article", difficulty: "Intermediate", verified: false },
  ],
  "t20-project-design": [
    { id: "r58", title: "Your Project Documentation", website: "GitHub", url: "https://github.com", description: "Your own project documentation", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r59", title: "Technical Interview: Project Deep-dive", website: "YouTube", url: "https://www.youtube.com/", description: "Video guidance on project explanation", type: "Video", difficulty: "Intermediate", verified: false },
  ],
  "t21-web-fundamentals-frontend": [
    { id: "r60", title: "W3Schools: HTML", website: "W3Schools", url: "https://www.w3schools.com/html/", description: "HTML tutorial", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r61", title: "W3Schools: CSS", website: "W3Schools", url: "https://www.w3schools.com/css/", description: "CSS tutorial", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r62", title: "freeCodeCamp: Responsive Web Design", website: "freeCodeCamp", url: "https://www.freecodecamp.org/learn/responsive-web-design/", description: "Responsive web design course", type: "Interactive Tutorial", difficulty: "Beginner", verified: true },
  ],
  "t22-back-end-apis": [
    { id: "r63", title: "Express.js Guide", website: "Express", url: "https://expressjs.com/en/starter/generator.html", description: "Node.js Express getting started", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r64", title: "FastAPI Documentation", website: "FastAPI", url: "https://fastapi.tiangolo.com/", description: "Python FastAPI docs", type: "Article", difficulty: "Intermediate", verified: true },
    { id: "r65", title: "JUnit 5 User Guide", website: "JUnit", url: "https://junit.org/junit5/", description: "Java unit testing framework", type: "Article", difficulty: "Beginner", verified: true },
  ],
  "t23-version-control": [
    { id: "r66", title: "Git Official Documentation", website: "Git", url: "https://git-scm.com/doc", description: "Git documentation", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r67", title: "GitHub Learning Lab", website: "GitHub", url: "https://github.com/skills", description: "Git and GitHub learning paths", type: "Interactive Tutorial", difficulty: "Beginner", verified: true },
    { id: "r68", title: "Git Ref Cheat Sheet", website: "GitSCM", url: "https://github.github.com/training-kit/resources/overview-git-cheatsheet/", description: "Git commands cheat sheet", type: "Article", difficulty: "Beginner", verified: true },
  ],
  "t24-operating-systems": [
    { id: "r69", title: "GeeksforGeeks: OS Fundamentals", website: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/operating-system/", description: "OS concepts tutorial", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r70", title: "Neso Academy: YouTube OS Course", website: "Neso Academy", url: "https://www.youtube.com/@nesoacademy", description: "YouTube Operating Systems course", type: "Video", difficulty: "Beginner", verified: true },
    { id: "r71", title: "Gate Smashers: OS Notes", website: "Gate Smashers", url: "https://www.youtube.com/@GateSmashers", description: "YouTube OS crash course", type: "Video", difficulty: "Beginner", verified: true },
  ],
  "t25-linux-shell": [
    { id: "r72", title: "TutorialsPoint: Linux Shell", website: "TutorialsPoint", url: "https://www.tutorialspoint.com/unix/shell_basic_commands.htm", description: "Linux shell basic commands", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r73", title: "Neso Academy: YouTube Shell Course", website: "Neso Academy", url: "https://www.youtube.com/@nesoacademy", description: "YouTube shell scripting course", type: "Video", difficulty: "Beginner", verified: true },
    { id: "r74", title: "Exercism: Shell Scripting", website: "Exercism", url: "https://exercism.org/tracks/shell", description: "Shell scripting practice", type: "Practice", difficulty: "Beginner", verified: true },
  ],
  "t26-computer-networks": [
    { id: "r75", title: "GeeksforGeeks: Computer Networking", website: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/computer-networking/", description: "Computer networking tutorials", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r76", title: "TutorialsPoint: Networking Fundamentals", website: "TutorialsPoint", url: "https://www.tutorialspoint.com/computer_networking/", description: "Computer networking basics", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r77", title: "Neso Academy: YouTube CN Course", website: "Neso Academy", url: "https://www.youtube.com/@nesoacademy", description: "YouTube Computer Networks course", type: "Video", difficulty: "Beginner", verified: true },
  ],
  "t27-security-basics": [
    { id: "r78", title: "OWASP Top 10", website: "OWASP", url: "https://owasp.org/www-project-top-ten/", description: "OWASP Top 10 security risks", type: "Article", difficulty: "Intermediate", verified: true },
    { id: "r79", title: "Cloudflare: SSL / TLS Guide", website: "Cloudflare", url: "https://www.cloudflare.com/learning/ssl/what-is-ssl/", description: "SSL / TLS explained", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r80", title: "Krebs on Security", website: "Krebs on Security", url: "https://krebsonsecurity.com/", description: "Security news and analysis", type: "Article", difficulty: "Intermediate", verified: false },
  ],
  "t28-digital-computer-org": [
    { id: "r81", title: "W3Schools: Number Systems", website: "W3Schools", url: "https://www.w3schools.com/whatis/binary.asp", description: "Binary and hex conversion", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r82", title: "GeeksforGeeks: Logic Gates", website: "GeeksforGeeks", url: "https://www.geeksforgeeks.org/logic-gates/", description: "Logic gate tutorials", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r83", title: "TutorialsPoint: Microprocessor", website: "TutorialsPoint", url: "https://www.tutorialspoint.com/microprocessor/index.htm", description: "Microprocessor and microcontroller basics", type: "Article", difficulty: "Beginner", verified: true },
  ],
  "t29-cloud-fundamentals": [
    { id: "r84", title: "AWS Cloud Practitioner Essentials", website: "AWS", url: "https://aws.amazon.com/training/essentials/", description: "AWS Cloud fundamentals", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r85", title: "Azure Fundamentals", website: "Microsoft Learn", url: "https://learn.microsoft.com/credentials/az900/", description: "Azure fundamentals", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r86", title: "GCP Fundamentals", website: "Google Cloud", url: "https://cloud.google.com/fundamentals", description: "GCP fundamentals", type: "Article", difficulty: "Beginner", verified: true },
  ],
  "t30-containers-orchestration": [
    { id: "r87", title: "Docker Official Documentation", website: "Docker", url: "https://docs.docker.com/", description: "Docker documentation", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r88", title: "Kubernetes Basics", website: "Kubernetes", url: "https://kubernetes.io/docs/concepts/", description: "Kubernetes concepts", type: "Article", difficulty: "Intermediate", verified: true },
    { id: "r89", title: "Docker Compose Reference", website: "Docker", url: "https://docs.docker.com/compose/", description: "Docker Compose reference", type: "Article", difficulty: "Intermediate", verified: true },
  ],
  "t31-devops-practices": [
    { id: "r90", title: "GitHub Actions Docs", website: "GitHub", url: "https://docs.github.com/en/actions", description: "GitHub Actions documentation", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r91", title: "Jenkins Pipeline Tutorial", website: "Jenkins", url: "https://www.jenkins.io/doc/book/pipeline/", description: "Jenkins pipeline basics", type: "Article", difficulty: "Intermediate", verified: true },
    { id: "r92", title: "Prometheus Monitoring", website: "Prometheus", url: "https://prometheus.io/docs/", description: "Prometheus monitoring basics", type: "Article", difficulty: "Intermediate", verified: true },
  ],
  "t32-cloud-hands-on": [
    { id: "r93", title: "Deploy to Vercel with Docker", website: "Vercel", url: "https://vercel.com/docs", description: "Deploy full stack with Docker", type: "Article", difficulty: "Intermediate", verified: true },
    { id: "r94", title: "AWS Cloud Practitioner Study Guide", website: "A Cloud Guru", url: "https://www.cloudguru.com/course/aws-cloud-practitioner", description: "AWS Cloud Practitioner prep", type: "Article", difficulty: "Intermediate", verified: false },
    { id: "r95", title: "Azure AZ-900 Study Notes", website: "Microsoft Learn", url: "https://learn.microsoft.com/credentials/certifications/az900/", description: "Azure AZ-900 certification", type: "Article", difficulty: "Intermediate", verified: true },
  ],
  "t33-python-data-ml": [
    { id: "r96", title: "W3Schools: Python", website: "W3Schools", url: "https://www.w3schools.com/python/", description: "Python tutorial", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r97", title: "NumPy Tutorial", website: "NumPy", url: "https://numpy.org/doc/stable/tutorial.html", description: "NumPy fundamentals", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r98", title: "Pandas Tutorial", website: "Pandas", url: "https://pandas.pydata.org/docs/tdtutorial/index.html", description: "Pandas data analysis tutorial", type: "Article", difficulty: "Beginner", verified: true },
  ],
  "t34-machine-learning": [
    { id: "r99", title: "scikit-learn Documentation", website: "scikit-learn", url: "https://scikit-learn.org/stable/user_guide.html", description: "scikit-learn ML library", type: "Article", difficulty: "Intermediate", verified: true },
    { id: "r100", title: "Machine Learning Mastery", website: "Machine Learning Mastery", url: "https://machinelearningmastery.com/", description: "ML tutorials and guides", type: "Article", difficulty: "Intermediate", verified: true },
    { id: "r101", title: "Coursera: Machine Learning (Andrew Ng)", website: "Coursera", url: "https://www.coursera.org/learn/machine-learning", description: "ML course by Andrew Ng", type: "Video", difficulty: "Intermediate", verified: true },
  ],
  "t35-deep-learning": [
    { id: "r102", title: "TensorFlow Guide", website: "TensorFlow", url: "https://www.tensorflow.org/guide", description: "TensorFlow fundamentals", type: "Article", difficulty: "Intermediate", verified: true },
    { id: "r103", title: "PyTorch Tutorials", website: "PyTorch", url: "https://pytorch.org/tutorials/", description: "PyTorch tutorials", type: "Article", difficulty: "Intermediate", verified: true },
    { id: "r104", title: "DeepLearning.AI on Coursera", website: "Coursera", url: "https://www.coursera.org/specializations/deep-learning-specialization", description: "Deep learning specialization", type: "Video", difficulty: "Intermediate", verified: true },
  ],
  "t36-generative-ai-llm": [
    { id: "r105", title: "Prompt Engineering Guide", website: "Prompt Engineering", url: "https://www.promptengineeringguide.com/", description: "Prompt engineering techniques", type: "Article", difficulty: "Beginner", verified: true },
    { id: "r106", title: "LangChain Documentation", website: "LangChain", url: "https://python.langchain.com/docs/", description: "LangChain framework docs", type: "Article", difficulty: "Intermediate", verified: true },
    { id: "r107", title: "LlamaIndex Documentation", website: "LlamaIndex", url: "https://docs.llamaindex.ai/", description: "LlamaIndex documentation", type: "Article", difficulty: "Intermediate", verified: true },
    { id: "r108", title: "Responsible AI Guidelines", website: "Microsoft", url: "https://www.microsoft.com/en-us/ai/responsible-ai", description: "Responsible AI principles", type: "Article", difficulty: "Intermediate", verified: true },
  ],
  "t37-ml-genai-hands-on": [
    { id: "r109", title: "Kaggle Datasets & Projects", website: "Kaggle", url: "https://www.kaggle.com/datasets", description: "ML datasets and notebooks", type: "Practice", difficulty: "Intermediate", verified: true },
    { id: "r110", title: "OpenAI Cookbook", website: "OpenAI", url: "https://github.com/openai/python-cookbook", description: "OpenAI API examples", type: "Article", difficulty: "Intermediate", verified: true },
    { id: "r111", title: "RAG Tutorial with LangChain", website: "LangChain", url: "https://python.langchain.com/v0.2/docs/modules/data_connection/", description: "RAG tutorial", type: "Interactive Tutorial", difficulty: "Intermediate", verified: true },
  ],
};

export const allResources: { id: string; title: string; website: string; url: string; description: string; type: ResourceType; difficulty: ResourceDifficulty; verified: boolean }[] = [];

// Build flat list of all resources for global search
for (const topicResources of Object.values(resources)) {
  for (const res of topicResources) {
    allResources.push(res);
  }
}
