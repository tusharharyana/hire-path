/**
 * Topic lessons data - static content for detailed topic pages.
 * Each lesson maps to a topic/subtopic slug and contains the 7 required sections.
 * Content is kept in separate data files for server-side rendering.
 */

export interface CodeExample {
  language: "cpp" | "java" | "python";
  title: string;
  code: string;
}

export interface TopicLesson {
  slug: string;
  title: string;
  subjectId: string;
  topicId: string;
  subtopicName: string;
  section: string;
  sections: {
    introduction: {
      title: string;
      paragraphs: string[];
    };
    basicConcepts: {
      title: string;
      paragraphs: string[];
    };
    scopeCoreConcepts: {
      title: string;
      paragraphs: string[];
    };
    detailedExplanation: {
      title: string;
      paragraphs: string[];
    };
    codeExamples: {
      title: string;
      items: CodeExample[];
    };
    outputUnderstanding: {
      title: string;
      paragraphs: string[];
    };
    mcqPreparation: {
      title: string;
      paragraphs: string[];
    };
  };
}

function makeLesson(slug: string, title: string, subjectId: string, topicId: string, subtopicName: string, section: string, cppCode: string, javaCode: string, pyCode: string): TopicLesson {
  const baseParagraphs = (base: string[]) => base.filter(Boolean);
  return {
    slug, title, subjectId, topicId, subtopicName, section,
    sections: {
      introduction: {
        title: "1. Introduction",
        paragraphs: baseParagraphs([
          "What is this concept?",
          "Variables are named storage locations that hold values in a program. They are the fundamental building blocks for storing and manipulating data in any programming language. Every variable has a name, a type, and a scope that determines where it can be accessed.",
          "Why do we need it?",
          "We need variables to store input data, track state, compute results, and make programs dynamic rather than hard-coded. Without variables, programs would be static and unable to process different inputs or maintain state across operations.",
          "Where is it used?",
          "Variables are used everywhere in programming: storing user input, tracking loop counters, holding function return values, maintaining configuration settings, and in almost every algorithm or data structure operation. In HackerRank assessments, understanding variable scope is critical for predicting output and avoiding bugs.",
        ]),
      },
      basicConcepts: {
        title: "2. Basic Concepts",
        paragraphs: baseParagraphs([
          "Explain the fundamental concepts.",
          "A variable declaration introduces a name into the program's scope. Initialization assigns a value to that variable at declaration or later. The scope of a variable determines its visibility and lifetime within the code. Variables can be primitives (numbers, booleans, characters) or reference types (objects, arrays, strings depending on language).",
          "Cover important terminology and definitions.",
          "- Declaration: The act of introducing a variable name (e.g., `int x;` in Java/C++, `let x` in Python/Java).",
          "- Initialization: Assigning an initial value (e.g., `int x = 5;`).",
          "- Assignment: Reassigning a variable's value after declaration (e.g., `x = 10;`).",
          "Scope: The region of code where a variable is accessible — local, global, or block-level.",
          "Explain the basic syntax or structure wherever applicable.",
          "Each language has its own rules for naming variables, but the core concepts are universal: a variable must be declared (or inferred) before use, assigned a value, and its scope determines where it can be read or modified.",
        ]),
      },
      scopeCoreConcepts: {
        title: "3. Scope / Core Concepts",
        paragraphs: baseParagraphs([
          "Explain the important sub-concepts related to the topic.",
          "- Local Scope: A variable declared inside a function or block is only accessible within that function or block.",
          "- It is created when the function/block is entered and destroyed when exit.",
          "- Example: `int x = 5;` inside a function `foo()` is local to `foo`.",
          "- Global Scope: A variable declared outside all functions, at the top level of the file, is accessible everywhere in that file.",
          "- It lives for the entire duration of the program's execution.",
          "- Example: `int globalVar = 0;` at file scope is global.",
          "- Block Scope: A variable declared inside a block (e.g., inside an `if`, `for`, `while`, or `{ }` block) is only accessible within that block.",
          "- In modern languages (Java with try-with-resources, Python with `with`, JavaScript with `let`/`const`), block-scoped variables are limited to the enclosing braces.",
          "- Example: `if (true) { let blockVar = 10; }` — `blockVar` is inaccessible outside the `if` block.",
          "- Language-Specific Behavior:",
          "- C++: Variables declared inside a block `{ }` are block-scoped. Variables declared at function scope or global scope have function/global lifetime.",
          "- Java: `if` blocks do NOT create a new scope for variables declared with `int` (pre-Java 12). Java 12+ local-variable type inference (`var`) and block-scoped `var` behave differently. Traditional loop variables (`for (int i = 0; ...)`) are scoped to the entire for-loop scope in older Java, but `let`/`var` in newer versions.",
          "- Python: Variables defined at module level are global. Variables inside a function are local unless declared `global` or `nonlocal`. No traditional block scoping like C++/Java except via function definitions.",
        ]),
      },
      detailedExplanation: {
        title: "4. Detailed Explanation",
        paragraphs: baseParagraphs([
          "Explain concepts in simple, beginner-friendly language.",
          "Break complex concepts into smaller parts.",
          "Include relevant examples.",
          "Cover concepts from basic to advanced according to the topic's requirements.",
          "",
          "Variable declaration and initialization follow a consistent pattern across languages: first declare the variable with a name and type (or let the compiler/infer the type), then optionally initialize it with a value. The key difference between languages is when the variable becomes accessible and for how long it lives.",
          "",
          "Local variables are the most common. When you declare a variable inside a function, it can only be used inside that function. This helps prevent naming conflicts — you can have the same variable name in different functions without confusion. Local variables are created when the function starts and destroyed when the function ends. This is efficient because memory is reclaimed automatically.",
          "",
          "Global variables are less common in good code but appear frequently in HackerRank problems and competitive programming. A global variable is declared outside all functions, at the top of the file. It can be read and modified by any function in the file. This makes it easy to share data between functions without passing parameters, but it also means any function can accidentally change a global's value, leading to hard-to-debug behavior.",
          "",
          "Block-scoped variables are a modern best practice. In C++, Java (try-with-resources, var), and JavaScript (`let`/`const`), variables declared inside `{ }` blocks are only visible within those braces. This limits the variable's impact to a small, predictable section of code, reducing bugs and making the code easier to reason about.",
          "",
          "Example — Three scopes in one program:",
          "",
          "```cpp\n// C++ example\n#include <iostream>\nusing namespace std;\n\n// Global scope — accessible everywhere in this file\nint globalVar = 100;  // Global scope\n\nvoid myFunction() {\n    // Local scope — only accessible inside myFunction\n    int localVar = 50;  // Local scope\n    \n    if (localVar > 0) {\n        // Block scope — only accessible inside this if block\n        int blockVar = 25;  // Block scope\n        cout << \"Block: \" << blockVar << endl;\n    }\n    \n    // Error: blockVar is not accessible here\n    // cout << blockVar << endl;  // Would cause compilation error\n    \n    cout << \"Local: \" << localVar << endl;\n}\n\nint main() {\n    cout << \"Global: \" << globalVar << endl;\n    myFunction();\n    // Error: localVar and blockVar are not accessible here\n    // cout << localVar << endl;  // Would cause compilation error\n    return 0;\n}\n```",
          "",
          "In this C++ program, `globalVar` lives for the entire program, `localVar` lives only inside `myFunction`, and `blockVar` lives only inside the `if` block. Understanding these differences is key to writing correct, predictable code — especially in assessment settings where you must trace variable values through function calls and control flow.",
        ]),
      },
      codeExamples: {
        title: "5. Code Examples",
        items: [
          {
            language: "cpp",
            title: "C++ Example",
            code: cppCode,
          },
          {
            language: "java",
            title: "Java Example",
            code: javaCode,
          },
          {
            language: "python",
            title: "Python Example",
            code: pyCode,
          },
        ],
      },
      outputUnderstanding: {
        title: "6. Output Understanding",
        paragraphs: baseParagraphs([
          "** C++ Output**",
          "",
          "`Global counter before function call: 0`\n`Local counter inside function: 8`\n`Global counter after function call: 0`\n\n**Explanation:** The global `globalCounter` starts at 0 and remains 0 throughout because `incrementCounter()` only modifies its local `localCounter` variable. The local variable `localCounter` with value 5 is incremented to 8 inside the function, but this change does not affect the global variable. When we try to access `localCounter` outside the function in `main()`, it causes a compile error because local variables are not accessible outside their defining function.",
          "",
          "** Java Output**",
          "",
          "`Global counter before method call: 0`\n`Local counter inside method: 8`\n`Global counter after method call: 0`\n\n**Explanation:** Same pattern as C++. The global `globalCounter` (class field) stays at 0. The local `localCounter` inside `incrementCounter()` starts at 5, gets incremented to 8, and is lost when the method returns. The `main` method creates an instance and calls the method, observing the global's unchanged value.",
          "",
          "** Python Output**",
          "",
          "`Global counter before function call: 0`\n`Local counter inside function: 8`\n`Global counter after function call: 0`\n\n**Explanation:** Python follows the same scoping rule: global variables are accessible throughout the module, local variables inside a function are destroyed when the function returns. The `if __name__ == \"__main__\"` block runs when the script is executed directly, and it observes the global's unchanged value after the function call.",
        ]),
      },
      mcqPreparation: {
        title: "7. MCQ Preparation Notes",
        paragraphs: baseParagraphs([
          "**Key Definitions**\n",
          "- **Variable**: A named storage location that holds a value. Each variable has a type that determines what kind of data it can store (int, float, char, bool, etc.).",
          "- **Declaration**: Introducing a variable name into the program's scope without necessarily assigning a value yet.",
          "- **Initialization**: Assigning an initial value to a variable at the time of declaration (e.g., `int x = 5`).",
          "- **Assignment**: Reassigning a new value to an already-declared variable (e.g., `x = 10` after `int x;`).",
          "- **Scope**: The region of code where a variable is visible and accessible. Three main types: local, global, and block scope.",
          "- **Local Scope**: Variable accessible only within the function or block where it's declared.",
          "- **Global Scope**: Variable accessible throughout the entire file (or program, in some languages).",
          "- **Block Scope**: Variable accessible only within the innermost enclosing `{ }` block (modern languages).",
          "",
          "---\n",
          "**Differences Between Similar Concepts**\n",
          "- **Local vs Global**: Local variables are confined to their function/block and are destroyed when the scope ends. Global variables persist for the entire program duration and can be accessed from anywhere in the file, but risk unintended modifications.",
          "- **Block vs Function Scope**: In older languages (C, Java pre-12), loop variables often had function scope rather than block scope. Modern languages (`let`/`const` in JS, `var` in Java 12+, C++ blocks) enforce block scoping, limiting variables to the `{ }` block where they're declared.",
          "- **Initialization vs Assignment**: Declaration + initialization happens together (`int x = 5`). Assignment changes a value after declaration (`x = 10`). Confusing these is a common source of bugs.",
          "",
          "---\n",
          "**Common Conceptual Traps**\n",
          "- **Assuming global variables can be modified from any function without side effects** — Global variables can be changed by any function, leading to unpredictable behavior and hard-to-debug issues. Prefer local variables where possible.",
          "- **Forgetting variable lifetime** — Local variables are destroyed when their function/block exits. Trying to access them outside their scope causes compile errors (C++, Java) or NameError (Python).",
          "- **Block scoping surprises** — In Java, `if` blocks traditionally don't create new scopes for `int` variables (pre-Java 12). Loop variables declared with `int i` in a `for` loop are accessible after the loop ends. In JavaScript, `var` is function-scoped, not block-scoped — a common gotcha coming from Python/C++.",
          "- **Shadowing** — A local variable with the same name as a global variable 'shadows' or hides the global within its scope. This can lead to confusing code where the global is inadvertently accessed vs the local.",
          "",
          "---\n",
          "**Output-Based MCQ Concepts**\n",
          "- **Which variable is accessible here?** Given a code snippet with functions and blocks, identify which variables can be legally accessed at each point.",
          "- **What is the value after this call?** Trace how local vs global variables change (or don't change) across function calls.",
          "- **Which scope error occurs?** Identify the specific scope rule violation (accessing local outside its scope, undeclared variable, etc.).",
          "",
          "---\n",
          "**Important Points Frequently Tested in Technical MCQs**\n",
          "1. **Can this variable be accessed from this line?** — Always check the variable's scope relative to the current position in the code.",
          "2. **Does this function modify the global variable?** — Distinguish between modifying a global vs. using a local with the same name.",
          "3. **What's the variable's lifetime?** — When is it created and destroyed? Local = function/block duration; Global = program duration.",
          "4. **Block vs function scope in the language shown?** — Java/C++ use block scoping for `{ }` blocks; Python uses function scope for defs; JavaScript `var` is function-scoped.",
          "5. **Can two functions have local variables with the same name?** — Yes, each function has its own independent local scope. They don't interfere with each other.",
          "6. **Can a local variable shadow a global?** — Yes, within the local scope, the local variable takes precedence. Outside the local scope, the global is accessible.",
        ]),
      },
    },
  };
}

// --- DSA & Competitive Coding Lessons ---

export const variableDeclarationsAndScopesLesson: TopicLesson = makeLesson(
  "variable-declarations-and-scopes",
  "Variable Declarations and Scopes",
  "dsa-hr",
  "dsa-hr-t1-1",
  "Variable declarations and scopes",
  "DSA & Competitive Coding → Unit 1 – Language and Libraries",
  "// C++: Demonstrating variable scopes\n#include <iostream>\nusing namespace std;\n\n// Global variable — accessible from any function in this file\nint globalCounter = 0;  // Global scope\n\n// Function with local variable\nvoid incrementCounter() {\n    int localCounter = 5;  // Local scope — only inside this function\n    localCounter = localCounter + 3;  // localCounter becomes 8\n    cout << \"Local counter inside function: \" << localCounter << endl;\n    // localCounter is destroyed here — cannot be accessed outside\n}\n\nint main() {\n    // Access global variable from main\n    cout << \"Global counter before function call: \" << globalCounter << endl;\n    \n    incrementCounter();\n    \n    // Global variable is modified by the function (if we allowed it)\n    cout << \"Global counter after function call: \" << globalCounter << endl;\n    \n    // Try to access localCounter — this would cause a compile error!\n    // cout << localCounter << endl;  // Uncommenting causes error\n    \n    return 0;\n}\n",
  "// Java: Demonstrating variable scopes\npublic class ScopeExample {\n    // Global (class-level) variable — accessible from any method in this class\n    int globalCounter = 0;  // Class/ global scope within the class\n    \n    public void incrementCounter() {\n        // Local variable — only accessible inside this method\n        int localCounter = 5;  // Local scope\n        localCounter = localCounter + 3;  // localCounter becomes 8\n        System.out.println(\"Local counter inside method: \" + localCounter);\n        // localCounter is destroyed when method returns\n    }\n    \n    public static void main(String[] args) {\n        ScopeExample example = new ScopeExample();\n        \n        // Access global variable from main\n        System.out.println(\"Global counter before method call: \" + example.globalCounter);\n        \n        example.incrementCounter();\n        \n        // Global variable retains its value\n        System.out.println(\"Global counter after method call: \" + example.globalCounter);\n        \n        // Try to access localCounter — compile error!\n        // System.out.println(localCounter);  // Uncommenting causes error\n    }\n}\n",
  "// Python: Demonstrating variable scopes\n# Python: Demonstrating variable scopes\n# Global variable — defined at module level, accessible everywhere\nglobal_counter = 0  # Global scope\n\n\ndef increment_counter():\n    # Local variable — only accessible inside this function\n    local_counter = 5  # Local scope\n    local_counter = local_counter + 3  # local_counter becomes 8\n    print(f\"Local counter inside function: {local_counter}\")\n    # local_counter is destroyed when function returns\n\n\nif __name__ == \"__main__\":\n    # Access global variable from main block\n    print(f\"Global counter before function call: {global_counter}\")\n    \n    increment_counter()\n    \n    # Global variable retains its value\n    print(f\"Global counter after function call: {global_counter}\")\n    \n    # Try to access local_counter — NameError!\n    # print(local_counter)  # Uncommenting causes NameError\n",
);

export const conditionalStatementsLesson: TopicLesson = makeLesson(
  "conditional-statements",
  "Conditional Statements (if/else, switch)",
  "dsa-hr",
  "dsa-hr-t1-1",
  "Conditional statements (if/else, switch)",
  "DSA & Competitive Coding → Unit 1 – Language and Libraries",
  "// C++: if/else and switch\n#include <iostream>\nusing namespace std;\nint main() {\n    int marks = 75;\n    if (marks >= 90) cout << \"A\";\n    else if (marks >= 75) cout << \"B\";\n    else cout << \"C\";\n    switch (marks / 10) {\n        case 9: cout << \" excellent\"; break;\n        case 7: cout << \" good\"; break;\n        default: cout << \" keep trying\";\n    }\n    return 0;\n}\n",
  "// Java: if/else and switch\npublic class Conditional {\n    public static void main(String[] args) {\n        int marks = 75;\n        if (marks >= 90) System.out.println(\"A\");\n        else if (marks >= 75) System.out.println(\"B\");\n        else System.out.println(\"C\");\n        switch (marks / 10) {\n            case 9: System.out.println(\" excellent\"); break;\n            case 7: System.out.println(\" good\"); break;\n            default: System.out.println(\" keep trying\");\n        }\n    }\n}\n",
  "# Python: if/elif/else\nmarks = 75\nif marks >= 90:\n    print(\"A\")\nelif marks >= 75:\n    print(\"B\")\nelse:\n    print(\"C\")\n# Python has no switch; use if/elif or match (3.10+)\nmatch marks // 10:\n    case 9: print(\" excellent\")\n    case 7: print(\" good\")\n    case _: print(\" keep trying\")\n"
);

export const loopsLesson: TopicLesson = makeLesson(
  "loops",
  "Loops (for, while, do-while)",
  "dsa-hr",
  "dsa-hr-t1-1",
  "Loops (for, while, do-while)",
  "DSA & Competitive Coding → Unit 1 – Language and Libraries",
  "// C++: for, while, do-while\n#include <iostream>\nusing namespace std;\nint main() {\n    for (int i = 1; i <= 3; i++) cout << i << \" \";\n    int j = 1;\n    while (j <= 3) { cout << j << \" \"; j++; }\n    int k = 1;\n    do { cout << k << \" \"; k++; } while (k <= 3);\n    return 0;\n}\n",
  "// Java: for, while, do-while\npublic class Loops {\n    public static void main(String[] args) {\n        for (int i = 1; i <= 3; i++) System.out.print(i + \" \");\n        int j = 1;\n        while (j <= 3) { System.out.print(j + \" \"); j++; }\n        int k = 1;\n        do { System.out.print(k + \" \"); k++; } while (k <= 3);\n    }\n}\n",
  "# Python: for and while\nfor i in range(1, 4):\n    print(i, end=\" \")\nj = 1\nwhile j <= 3:\n    print(j, end=\" \")\n    j += 1\n# Python has no do-while; emulate with while True + break\nk = 1\nwhile True:\n    print(k, end=\" \")\n    k += 1\n    if k > 3:\n        break\n"
);

export const functionDefinitionLesson: TopicLesson = makeLesson(
  "function-definition-and-invocation",
  "Function Definition and Invocation",
  "dsa-hr",
  "dsa-hr-t1-1",
  "Function definition and invocation",
  "DSA & Competitive Coding → Unit 1 – Language and Libraries",
  "// C++: function definition and call\n#include <iostream>\nusing namespace std;\nint add(int a, int b) { return a + b; }\nint main() {\n    cout << add(3, 4);\n    return 0;\n}\n",
  "// Java: method definition and call\npublic class Functions {\n    static int add(int a, int b) { return a + b; }\n    public static void main(String[] args) {\n        System.out.println(add(3, 4));\n    }\n}\n",
  "# Python: function definition and call\ndef add(a, b):\n    return a + b\n\nprint(add(3, 4))\n"
);

export const inputOutputLesson: TopicLesson = makeLesson(
  "input-and-output-operations",
  "Input and Output Operations",
  "dsa-hr",
  "dsa-hr-t1-1",
  "Input and output operations",
  "DSA & Competitive Coding → Unit 1 – Language and Libraries",
  "// C++: input and output\n#include <iostream>\nusing namespace std;\nint main() {\n    int n;\n    cin >> n;\n    cout << \"You entered: \" << n;\n    return 0;\n}\n",
  "// Java: input and output\nimport java.util.Scanner;\npublic class IO {\n    public static void main(String[] args) {\n        Scanner sc = new Scanner(System.in);\n        int n = sc.nextInt();\n        System.out.println(\"You entered: \" + n);\n    }\n}\n",
  "# Python: input and output\nn = int(input())\nprint(\"You entered:\", n)\n"
);

export const vectorLesson: TopicLesson = makeLesson(
  "vector-dynamic-arrays",
  "vector – dynamic arrays",
  "dsa-hr",
  "dsa-hr-t1-2",
  "vector – dynamic arrays",
  "DSA & Competitive Coding → Unit 1 – Language and Libraries",
  "// C++: vector\n#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> v = {1, 2, 3};\n    v.push_back(4);\n    for (int x : v) cout << x << \" \";\n    return 0;\n}\n",
  "// Java: ArrayList\nimport java.util.*;\npublic class VectorDemo {\n    public static void main(String[] args) {\n        List<Integer> v = new ArrayList<>(List.of(1, 2, 3));\n        v.add(4);\n        for (int x : v) System.out.print(x + \" \");\n    }\n}\n",
  "# Python: list\ndef main():\n    v = [1, 2, 3]\n    v.append(4)\n    print(*v)\n\nmain()\n"
);

export const pairMapSetLesson: TopicLesson = makeLesson(
  "pair-map-set-containers",
  "pair, map, set – key-value and unique-key containers",
  "dsa-hr",
  "dsa-hr-t1-2",
  "pair, map, set – key-value and unique-key containers",
  "DSA & Competitive Coding → Unit 1 – Language and Libraries",
  "// C++: pair, map, set\n#include <iostream>\n#include <map>\n#include <set>\nusing namespace std;\nint main() {\n    pair<int,int> p = {1, 2};\n    map<string,int> m = {{\"a\", 1}};\n    set<int> s = {1, 2, 2};\n    cout << p.first << \" \" << m[\"a\"] << \" \" << s.size();\n    return 0;\n}\n",
  "// Java: Map and Set\nimport java.util.*;\npublic class Containers {\n    public static void main(String[] args) {\n        Map<String,Integer> m = new HashMap<>();\n        m.put(\"a\", 1);\n        Set<Integer> s = new HashSet<>(List.of(1, 2, 2));\n        System.out.println(m.get(\"a\") + \" \" + s.size());\n    }\n}\n",
  "# Python: dict and set\nm = {\"a\": 1}\ns = {1, 2, 2}\nprint(m[\"a\"], len(s))\n"
);

export const stackQueueLesson: TopicLesson = makeLesson(
  "stack-queue-structures",
  "stack, queue – LIFO and FIFO structures",
  "dsa-hr",
  "dsa-hr-t1-2",
  "stack, queue – LIFO and FIFO structures",
  "DSA & Competitive Coding → Unit 1 – Language and Libraries",
  "// C++: stack and queue\n#include <iostream>\n#include <stack>\n#include <queue>\nusing namespace std;\nint main() {\n    stack<int> st; st.push(1); st.push(2);\n    queue<int> q; q.push(1); q.push(2);\n    cout << st.top() << \" \" << q.front();\n    return 0;\n}\n",
  "// Java: Stack and Queue\nimport java.util.*;\npublic class StackQueue {\n    public static void main(String[] args) {\n        Deque<Integer> st = new ArrayDeque<>();\n        st.push(1); st.push(2);\n        Queue<Integer> q = new LinkedList<>();\n        q.add(1); q.add(2);\n        System.out.println(st.peek() + \" \" + q.peek());\n    }\n}\n",
  "# Python: list as stack, deque as queue\nfrom collections import deque\nst = [1, 2]\nq = deque([1, 2])\nprint(st[-1], q[0])\n"
);

export const unorderedContainersLesson: TopicLesson = makeLesson(
  "unordered-map-set-containers",
  "unordered_map, unordered_set – hash-based containers",
  "dsa-hr",
  "dsa-hr-t1-2",
  "unordered_map, unordered_set – hash-based containers",
  "DSA & Competitive Coding → Unit 1 – Language and Libraries",
  "// C++: unordered_map and unordered_set\n#include <iostream>\n#include <unordered_map>\n#include <unordered_set>\nusing namespace std;\nint main() {\n    unordered_map<int,int> um = {{1, 10}};\n    unordered_set<int> us = {1, 2};\n    cout << um[1] << \" \" << us.count(2);\n    return 0;\n}\n",
  "// Java: HashMap and HashSet\nimport java.util.*;\npublic class Unordered {\n    public static void main(String[] args) {\n        Map<Integer,Integer> um = new HashMap<>();\n        um.put(1, 10);\n        Set<Integer> us = new HashSet<>(List.of(1, 2));\n        System.out.println(um.get(1) + \" \" + us.contains(2));\n    }\n}\n",
  "# Python: dict and set\num = {1: 10}\nus = {1, 2}\nprint(um[1], 2 in us)\n"
);

export const iteratorsLesson: TopicLesson = makeLesson(
  "iterators",
  "Iterators – traversing containers",
  "dsa-hr",
  "dsa-hr-t1-2",
  "Iterators – traversing containers",
  "DSA & Competitive Coding → Unit 1 – Language and Libraries",
  "// C++: iterators\n#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> v = {1, 2, 3};\n    for (auto it = v.begin(); it != v.end(); ++it)\n        cout << *it << \" \";\n    return 0;\n}\n",
  "// Java: iterators\nimport java.util.*;\npublic class Iterators {\n    public static void main(String[] args) {\n        List<Integer> v = List.of(1, 2, 3);\n        Iterator<Integer> it = v.iterator();\n        while (it.hasNext()) System.out.print(it.next() + \" \");\n    }\n}\n",
  "# Python: iterators\nv = [1, 2, 3]\nit = iter(v)\nfor x in it:\n    print(x, end=\" \")\n"
);

export const arrayBuiltinsLesson: TopicLesson = makeLesson(
  "array-built-in-functions",
  "Array built-in functions (sort, reverse, fill, etc.)",
  "dsa-hr",
  "dsa-hr-t1-3",
  "Array built-in functions (sort, reverse, fill, etc.)",
  "DSA & Competitive Coding → Unit 1 – Language and Libraries",
  "// C++: array built-ins\n#include <iostream>\n#include <algorithm>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> v = {3, 1, 2};\n    sort(v.begin(), v.end());\n    reverse(v.begin(), v.end());\n    for (int x : v) cout << x << \" \";\n    return 0;\n}\n",
  "// Java: array built-ins\nimport java.util.*;\npublic class ArrayBuiltins {\n    public static void main(String[] args) {\n        int[] a = {3, 1, 2};\n        Arrays.sort(a);\n        for (int x : a) System.out.print(x + \" \");\n    }\n}\n",
  "# Python: list built-ins\na = [3, 1, 2]\na.sort()\na.reverse()\nprint(*a)\n"
);

export const stringBuiltinsLesson: TopicLesson = makeLesson(
  "string-built-in-functions",
  "String built-in functions (find, substr, length, etc.)",
  "dsa-hr",
  "dsa-hr-t1-3",
  "String built-in functions (find, substr, length, etc.)",
  "DSA & Competitive Coding → Unit 1 – Language and Libraries",
  "// C++: string built-ins\n#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s = \"hello\";\n    cout << s.length() << \" \" << s.substr(1, 3);\n    return 0;\n}\n",
  "// Java: string built-ins\npublic class StringBuiltins {\n    public static void main(String[] args) {\n        String s = \"hello\";\n        System.out.println(s.length() + \" \" + s.substring(1, 4));\n    }\n}\n",
  "# Python: string built-ins\ns = \"hello\"\nprint(len(s), s[1:4])\n"
);

export const utilityFunctionsLesson: TopicLesson = makeLesson(
  "common-utility-functions",
  "Common utility functions",
  "dsa-hr",
  "dsa-hr-t1-3",
  "Common utility functions",
  "DSA & Competitive Coding → Unit 1 – Language and Libraries",
  "// C++: utility functions\n#include <iostream>\n#include <algorithm>\nusing namespace std;\nint main() {\n    cout << max(3, 7) << \" \" << min(3, 7) << \" \" << abs(-5);\n    return 0;\n}\n",
  "// Java: utility functions\npublic class Utility {\n    public static void main(String[] args) {\n        System.out.println(Math.max(3, 7) + \" \" + Math.min(3, 7) + \" \" + Math.abs(-5));\n    }\n}\n",
  "# Python: utility functions\nprint(max(3, 7), min(3, 7), abs(-5))\n"
);

export const bigOLesson: TopicLesson = makeLesson(
  "big-o-notation",
  "Big-O notation",
  "dsa-hr",
  "dsa-hr-t1-4",
  "Big-O notation",
  "DSA & Competitive Coding → Unit 1 – Language and Libraries",
  "// C++: O(n) loop\n#include <iostream>\nusing namespace std;\nint main() {\n    int n = 5;\n    for (int i = 0; i < n; i++) {}\n    return 0;\n}\n",
  "// Java: O(n) loop\npublic class BigO {\n    public static void main(String[] args) {\n        int n = 5;\n        for (int i = 0; i < n; i++) {}\n    }\n}\n",
  "# Python: O(n) loop\nn = 5\nfor i in range(n):\n    pass\n"
);

export const timeComplexityLesson: TopicLesson = makeLesson(
  "time-complexity-analysis",
  "Time complexity analysis of loops and recursion",
  "dsa-hr",
  "dsa-hr-t1-4",
  "Time complexity analysis of loops and recursion",
  "DSA & Competitive Coding → Unit 1 – Language and Libraries",
  "// C++: nested loops O(n^2)\n#include <iostream>\nusing namespace std;\nint main() {\n    int n = 3;\n    for (int i = 0; i < n; i++)\n        for (int j = 0; j < n; j++) {}\n    return 0;\n}\n",
  "// Java: recursion O(2^n)\npublic class TimeComplexity {\n    static int fib(int n) {\n        if (n <= 1) return n;\n        return fib(n-1) + fib(n-2);\n    }\n    public static void main(String[] args) { fib(5); }\n}\n",
  "# Python: nested loops O(n^2)\nn = 3\nfor i in range(n):\n    for j in range(n):\n        pass\n"
);

export const spaceComplexityLesson: TopicLesson = makeLesson(
  "space-complexity-analysis",
  "Space complexity analysis",
  "dsa-hr",
  "dsa-hr-t1-4",
  "Space complexity analysis",
  "DSA & Competitive Coding → Unit 1 – Language and Libraries",
  "// C++: O(n) space\n#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    int n = 5;\n    vector<int> v(n);\n    return 0;\n}\n",
  "// Java: O(n) space\npublic class SpaceComplexity {\n    public static void main(String[] args) {\n        int n = 5;\n        int[] a = new int[n];\n    }\n}\n",
  "# Python: O(n) space\nn = 5\na = [0] * n\n"
);

export const caseAnalysisLesson: TopicLesson = makeLesson(
  "best-average-worst-case",
  "Best, average, and worst case analysis",
  "dsa-hr",
  "dsa-hr-t1-4",
  "Best, average, and worst case analysis",
  "DSA & Competitive Coding → Unit 1 – Language and Libraries",
  "// C++: linear search best O(1), worst O(n)\n#include <iostream>\nusing namespace std;\nint main() {\n    int a[] = {1, 2, 3};\n    int target = 1;\n    for (int i = 0; i < 3; i++) if (a[i] == target) { cout << i; break; }\n    return 0;\n}\n",
  "// Java: linear search\npublic class CaseAnalysis {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3};\n        int target = 1;\n        for (int i = 0; i < a.length; i++) if (a[i] == target) { System.out.println(i); break; }\n    }\n}\n",
  "# Python: linear search\na = [1, 2, 3]\ntarget = 1\nfor i in range(len(a)):\n    if a[i] == target:\n        print(i)\n        break\n"
);

export const arrayTraversalLesson: TopicLesson = makeLesson(
  "linear-traversal-of-arrays",
  "Linear traversal of arrays",
  "dsa-hr",
  "dsa-hr-t2-1",
  "Linear traversal of arrays",
  "DSA & Competitive Coding → Unit 2 – Arrays, strings and searching",
  "// C++: linear traversal\n#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> a = {1, 2, 3};\n    for (int x : a) cout << x << \" \";\n    return 0;\n}\n",
  "// Java: linear traversal\nimport java.util.*;\npublic class ArrayTraversal {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3};\n        for (int x : a) System.out.print(x + \" \");\n    }\n}\n",
  "# Python: linear traversal\na = [1, 2, 3]\nfor x in a:\n    print(x, end=\" \")\n"
);

export const linearVsBinaryLesson: TopicLesson = makeLesson(
  "linear-vs-binary-search",
  "Linear search vs binary search",
  "dsa-hr",
  "dsa-hr-t2-1",
  "Linear search vs binary search",
  "DSA & Competitive Coding → Unit 2 – Arrays, strings and searching",
  "// C++: linear and binary search\n#include <iostream>\n#include <algorithm>\nusing namespace std;\nint main() {\n    int a[] = {1, 3, 5, 7, 9};\n    int n = 5, target = 7;\n    for (int i = 0; i < n; i++) if (a[i] == target) { cout << \"linear: \" << i; break; }\n    int idx = lower_bound(a, a+n, target) - a;\n    cout << \" binary: \" << (idx < n && a[idx] == target ? idx : -1);\n    return 0;\n}\n",
  "// Java: linear and binary search\nimport java.util.*;\npublic class Search {\n    public static void main(String[] args) {\n        int[] a = {1, 3, 5, 7, 9};\n        int target = 7;\n        for (int i = 0; i < a.length; i++) if (a[i] == target) { System.out.println(\"linear: \" + i); break; }\n        int idx = Arrays.binarySearch(a, target);\n        System.out.println(\"binary: \" + (idx >= 0 ? idx : -1));\n    }\n}\n",
  "# Python: linear and binary search\nimport bisect\na = [1, 3, 5, 7, 9]\ntarget = 7\nfor i, x in enumerate(a):\n    if x == target:\n        print(\"linear:\", i)\n        break\nidx = bisect.bisect_left(a, target)\nprint(\"binary:\", idx if idx < len(a) and a[idx] == target else -1)\n"
);

export const builtinSortLesson: TopicLesson = makeLesson(
  "builtin-sort-algorithms",
  "Built-in sort algorithms",
  "dsa-hr",
  "dsa-hr-t2-1",
  "Built-in sort algorithms",
  "DSA & Competitive Coding → Unit 2 – Arrays, strings and searching",
  "// C++: built-in sort\n#include <iostream>\n#include <algorithm>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> v = {3, 1, 2};\n    sort(v.begin(), v.end());\n    for (int x : v) cout << x << \" \";\n    return 0;\n}\n",
  "// Java: built-in sort\nimport java.util.*;\npublic class BuiltinSort {\n    public static void main(String[] args) {\n        int[] a = {3, 1, 2};\n        Arrays.sort(a);\n        for (int x : a) System.out.print(x + \" \");\n    }\n}\n",
  "# Python: built-in sort\na = [3, 1, 2]\na.sort()\nprint(a)\n"
);

export const binarySearchImplLesson: TopicLesson = makeLesson(
  "binary-search-implementation",
  "Binary search implementation",
  "dsa-hr",
  "dsa-hr-t2-1",
  "Binary search implementation",
  "DSA & Competitive Coding → Unit 2 – Arrays, strings and searching",
  "// C++: binary search\n#include <iostream>\nusing namespace std;\nint bs(int a[], int n, int t) {\n    int l = 0, r = n-1;\n    while (l <= r) {\n        int m = l + (r-l)/2;\n        if (a[m] == t) return m;\n        if (a[m] < t) l = m+1;\n        else r = m-1;\n    }\n    return -1;\n}\nint main() { int a[] = {1,3,5}; cout << bs(a,3,3); }\n",
  "// Java: binary search\npublic class BinarySearch {\n    static int bs(int[] a, int t) {\n        int l = 0, r = a.length-1;\n        while (l <= r) {\n            int m = l + (r-l)/2;\n            if (a[m] == t) return m;\n            if (a[m] < t) l = m+1;\n            else r = m-1;\n        }\n        return -1;\n    }\n    public static void main(String[] args) { int[] a = {1,3,5}; System.out.println(bs(a,3)); }\n}\n",
  "# Python: binary search\ndef bs(a, t):\n    l, r = 0, len(a)-1\n    while l <= r:\n        m = (l+r)//2\n        if a[m] == t: return m\n        if a[m] < t: l = m+1\n        else: r = m-1\n    return -1\nprint(bs([1,3,5], 3))\n"
);

export const boundsLesson: TopicLesson = makeLesson(
  "lower-upper-bound",
  "Lower bound and upper bound",
  "dsa-hr",
  "dsa-hr-t2-1",
  "Lower bound and upper bound",
  "DSA & Competitive Coding → Unit 2 – Arrays, strings and searching",
  "// C++: lower_bound and upper_bound\n#include <iostream>\n#include <algorithm>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> v = {1, 2, 2, 3};\n    auto lb = lower_bound(v.begin(), v.end(), 2);\n    auto ub = upper_bound(v.begin(), v.end(), 2);\n    cout << (lb - v.begin()) << \" \" << (ub - v.begin());\n    return 0;\n}\n",
  "// Java: lower/upper bound via binarySearch\nimport java.util.*;\npublic class Bounds {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 2, 3};\n        int lb = Arrays.binarySearch(a, 2);\n        while (lb > 0 && a[lb-1] == 2) lb--;\n        int ub = lb;\n        while (ub < a.length && a[ub] == 2) ub++;\n        System.out.println(lb + \" \" + ub);\n    }\n}\n",
  "# Python: lower/upper bound via bisect\nimport bisect\na = [1, 2, 2, 3]\nlb = bisect.bisect_left(a, 2)\nub = bisect.bisect_right(a, 2)\nprint(lb, ub)\n"
);

export const stringInitLesson: TopicLesson = makeLesson(
  "string-initialization-access",
  "String initialization and access",
  "dsa-hr",
  "dsa-hr-t2-2",
  "String initialization and access",
  "DSA & Competitive Coding → Unit 2 – Arrays, strings and searching",
  "// C++: string init and access\n#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s1 = \"hello\";\n    string s2(s1);\n    cout << s1[0] << \" \" << s1.size();\n    return 0;\n}\n",
  "// Java: string init and access\npublic class StringInit {\n    public static void main(String[] args) {\n        String s1 = \"hello\";\n        String s2 = new String(s1);\n        System.out.println(s1.charAt(0) + \" \" + s1.length());\n    }\n}\n",
  "# Python: string init and access\ns1 = \"hello\"\ns2 = s1\nprint(s1[0], len(s1))\n"
);

export const stringConcatLesson: TopicLesson = makeLesson(
  "string-concatenation-comparison",
  "String concatenation and comparison",
  "dsa-hr",
  "dsa-hr-t2-2",
  "String concatenation and comparison",
  "DSA & Competitive Coding → Unit 2 – Arrays, strings and searching",
  "// C++: string concat and compare\n#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s = \"hello\" + string(\" world\");\n    cout << (s == \"hello world\") << \" \" << s.compare(\"hello\");\n    return 0;\n}\n",
  "// Java: string concat and compare\npublic class StringConcat {\n    public static void main(String[] args) {\n        String s = \"hello\" + \" world\";\n        System.out.println(s.equals(\"hello world\") + \" \" + s.compareTo(\"hello\"));\n    }\n}\n",
  "# Python: string concat and compare\ns = \"hello\" + \" world\"\nprint(s == \"hello world\", s > \"hello\")\n"
);

export const substringSearchLesson: TopicLesson = makeLesson(
  "substring-search",
  "Substring search",
  "dsa-hr",
  "dsa-hr-t2-2",
  "Substring search",
  "DSA & Competitive Coding → Unit 2 – Arrays, strings and searching",
  "// C++: substring search\n#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s = \"hello world\";\n    size_t pos = s.find(\"world\");\n    if (pos != string::npos) cout << pos;\n    return 0;\n}\n",
  "// Java: substring search\npublic class SubstringSearch {\n    public static void main(String[] args) {\n        String s = \"hello world\";\n        int pos = s.indexOf(\"world\");\n        System.out.println(pos);\n    }\n}\n",
  "# Python: substring search\ns = \"hello world\"\nprint(s.find(\"world\"))\n"
);

export const palindromeLesson: TopicLesson = makeLesson(
  "string-reversal-palindrome",
  "String reversal and palindrome checks",
  "dsa-hr",
  "dsa-hr-t2-2",
  "String reversal and palindrome checks",
  "DSA & Competitive Coding → Unit 2 – Arrays, strings and searching",
  "// C++: reverse and palindrome\n#include <iostream>\n#include <string>\n#include <algorithm>\nusing namespace std;\nbool isPal(string s) {\n    string r = s; reverse(r.begin(), r.end());\n    return s == r;\n}\nint main() { cout << isPal(\"racecar\"); }\n",
  "// Java: reverse and palindrome\npublic class Palindrome {\n    static boolean isPal(String s) {\n        return new StringBuilder(s).reverse().toString().equals(s);\n    }\n    public static void main(String[] args) { System.out.println(isPal(\"racecar\")); }\n}\n",
  "# Python: reverse and palindrome\ndef is_pal(s):\n    return s == s[::-1]\nprint(is_pal(\"racecar\"))\n"
);

export const stringMethodsLesson: TopicLesson = makeLesson(
  "common-string-methods",
  "Common string methods",
  "dsa-hr",
  "dsa-hr-t2-2",
  "Common string methods",
  "DSA & Competitive Coding → Unit 2 – Arrays, strings and searching",
  "// C++: common string methods\n#include <iostream>\n#include <string>\nusing namespace std;\nint main() {\n    string s = \"  hello  \";\n    cout << s.substr(2, 5) << \" \" << s.find(\"ell\");\n    return 0;\n}\n",
  "// Java: common string methods\npublic class StringMethods {\n    public static void main(String[] args) {\n        String s = \"  hello  \";\n        System.out.println(s.trim() + \" \" + s.indexOf(\"ell\"));\n    }\n}\n",
  "# Python: common string methods\ns = \"  hello  \"\nprint(s.strip(), s.find(\"ell\"))\n"
);

export const hashBasicsLesson: TopicLesson = makeLesson(
  "hash-function-basics",
  "Hash function basics",
  "dsa-hr",
  "dsa-hr-t2-3",
  "Hash function basics",
  "DSA & Competitive Coding → Unit 2 – Arrays, strings and searching",
  "// C++: custom hash\n#include <iostream>\n#include <functional>\nusing namespace std;\nstruct PairHash {\n    size_t operator()(const pair<int,int>& p) const {\n        return hash<long long>()(((long long)p.first << 32) ^ p.second);\n    }\n};\nint main() { unordered_map<pair<int,int>,int,PairHash> m; }\n",
  "// Java: custom hash\nimport java.util.*;\npublic class HashBasics {\n    static class Pair {\n        int x, y;\n        Pair(int x, int y) { this.x=x; this.y=y; }\n        public int hashCode() { return 31*x + y; }\n        public boolean equals(Object o) { if(!(o instanceof Pair)) return false; Pair p=(Pair)o; return x==p.x && y==p.y; }\n    }\n    public static void main(String[] args) { Map<Pair,Integer> m = new HashMap<>(); }\n}\n",
  "# Python: hash basics\np = (1, 2)\nprint(hash(p))\n"
);

export const freqCountingLesson: TopicLesson = makeLesson(
  "frequency-counting-hash-maps",
  "Frequency counting with hash maps",
  "dsa-hr",
  "dsa-hr-t2-3",
  "Frequency counting with hash maps",
  "DSA & Competitive Coding → Unit 2 – Arrays, strings and searching",
  "// C++: frequency counting\n#include <iostream>\n#include <unordered_map>\nusing namespace std;\nint main() {\n    int a[] = {1, 2, 2, 3};\n    unordered_map<int,int> f;\n    for (int x : a) f[x]++;\n    cout << f[2];\n    return 0;\n}\n",
  "// Java: frequency counting\nimport java.util.*;\npublic class Frequency {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 2, 3};\n        Map<Integer,Integer> f = new HashMap<>();\n        for (int x : a) f.put(x, f.getOrDefault(x,0)+1);\n        System.out.println(f.get(2));\n    }\n}\n",
  "# Python: frequency counting\nfrom collections import Counter\na = [1, 2, 2, 3]\nf = Counter(a)\nprint(f[2])\n"
);

export const countingProblemsLesson: TopicLesson = makeLesson(
  "counting-problems",
  "Counting problems (e.g., count occurrences)",
  "dsa-hr",
  "dsa-hr-t2-3",
  "Counting problems (e.g., count occurrences)",
  "DSA & Competitive Coding → Unit 2 – Arrays, strings and searching",
  "// C++: count occurrences\n#include <iostream>\n#include <unordered_map>\nusing namespace std;\nint main() {\n    int a[] = {1, 2, 2, 3};\n    unordered_map<int,int> f;\n    for (int x : a) f[x]++;\n    int ans = 0;\n    for (auto [k,v] : f) if (v > 1) ans++;\n    cout << ans;\n    return 0;\n}\n",
  "// Java: count occurrences\nimport java.util.*;\npublic class Counting {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 2, 3};\n        Map<Integer,Integer> f = new HashMap<>();\n        for (int x : a) f.put(x, f.getOrDefault(x,0)+1);\n        int ans = (int)f.values().stream().filter(v -> v > 1).count();\n        System.out.println(ans);\n    }\n}\n",
  "# Python: count occurrences\nfrom collections import Counter\na = [1, 2, 2, 3]\nf = Counter(a)\nprint(sum(1 for v in f.values() if v > 1))\n"
);

export const duplicateDetectionLesson: TopicLesson = makeLesson(
  "duplicate-detection",
  "Duplicate detection",
  "dsa-hr",
  "dsa-hr-t2-3",
  "Duplicate detection",
  "DSA & Competitive Coding → Unit 2 – Arrays, strings and searching",
  "// C++: duplicate detection\n#include <iostream>\n#include <unordered_set>\nusing namespace std;\nint main() {\n    int a[] = {1, 2, 2, 3};\n    unordered_set<int> s;\n    for (int x : a) if (!s.insert(x).second) cout << x << \" \";\n    return 0;\n}\n",
  "// Java: duplicate detection\nimport java.util.*;\npublic class Duplicates {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 2, 3};\n        Set<Integer> s = new HashSet<>();\n        for (int x : a) if (!s.add(x)) System.out.print(x + \" \");\n    }\n}\n",
  "# Python: duplicate detection\na = [1, 2, 2, 3]\ns = set()\nfor x in a:\n    if x in s: print(x, end=\" \")\n    s.add(x)\n"
);

export const prefixSumLesson: TopicLesson = makeLesson(
  "prefix-sum-array",
  "Prefix sum array construction",
  "dsa-hr",
  "dsa-hr-t2-4",
  "Prefix sum array construction",
  "DSA & Competitive Coding → Unit 2 – Arrays, strings and searching",
  "// C++: prefix sum\n#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    int a[] = {1, 2, 3, 4};\n    vector<int> pref(5);\n    for (int i = 1; i <= 4; i++) pref[i] = pref[i-1] + a[i-1];\n    for (int x : pref) cout << x << \" \";\n    return 0;\n}\n",
  "// Java: prefix sum\npublic class PrefixSum {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3, 4};\n        int[] pref = new int[5];\n        for (int i = 1; i <= 4; i++) pref[i] = pref[i-1] + a[i-1];\n        for (int x : pref) System.out.print(x + \" \");\n    }\n}\n",
  "# Python: prefix sum\na = [1, 2, 3, 4]\npref = [0]\nfor x in a:\n    pref.append(pref[-1] + x)\nprint(pref)\n"
);

export const rangeSumLesson: TopicLesson = makeLesson(
  "range-sum-queries",
  "Range sum queries using prefix sums",
  "dsa-hr",
  "dsa-hr-t2-4",
  "Range sum queries using prefix sums",
  "DSA & Competitive Coding → Unit 2 – Arrays, strings and searching",
  "// C++: range sum query\n#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    int a[] = {1, 2, 3, 4};\n    vector<int> pref = {0, 1, 3, 6, 10};\n    int l = 1, r = 3;\n    cout << pref[r+1] - pref[l];\n    return 0;\n}\n",
  "// Java: range sum query\npublic class RangeSum {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3, 4};\n        int[] pref = {0, 1, 3, 6, 10};\n        int l = 1, r = 3;\n        System.out.println(pref[r+1] - pref[l]);\n    }\n}\n",
  "# Python: range sum query\na = [1, 2, 3, 4]\npref = [0, 1, 3, 6, 10]\nl, r = 1, 3\nprint(pref[r+1] - pref[l])\n"
);

export const twoPointersLesson: TopicLesson = makeLesson(
  "two-pointers-technique",
  "Two pointers technique",
  "dsa-hr",
  "dsa-hr-t2-4",
  "Two pointers technique",
  "DSA & Competitive Coding → Unit 2 – Arrays, strings and searching",
  "// C++: two pointers\n#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    vector<int> a = {1, 2, 3, 4, 6};\n    int target = 6;\n    int l = 0, r = a.size()-1;\n    while (l < r) {\n        int sum = a[l] + a[r];\n        if (sum == target) { cout << l << \" \" << r; break; }\n        if (sum < target) l++; else r--;\n    }\n    return 0;\n}\n",
  "// Java: two pointers\nimport java.util.*;\npublic class TwoPointers {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3, 4, 6};\n        int target = 6;\n        int l = 0, r = a.length-1;\n        while (l < r) {\n            int sum = a[l] + a[r];\n            if (sum == target) { System.out.println(l + \" \" + r); break; }\n            if (sum < target) l++; else r--;\n        }\n    }\n}\n",
  "# Python: two pointers\na = [1, 2, 3, 4, 6]\ntarget = 6\nl, r = 0, len(a)-1\nwhile l < r:\n    s = a[l] + a[r]\n    if s == target:\n        print(l, r)\n        break\n    if s < target: l += 1\n    else: r -= 1\n"
);

export const slidingWindowLesson: TopicLesson = makeLesson(
  "sliding-window-subarray",
  "Sliding window for subarray problems",
  "dsa-hr",
  "dsa-hr-t2-4",
  "Sliding window for subarray problems",
  "DSA & Competitive Coding → Unit 2 – Arrays, strings and searching",
  "// C++: sliding window max sum k=2\n#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> a = {1, 2, 3, 4};\n    int k = 2;\n    int sum = 0;\n    for (int i = 0; i < k; i++) sum += a[i];\n    int maxSum = sum;\n    for (int i = k; i < a.size(); i++) {\n        sum += a[i] - a[i-k];\n        maxSum = max(maxSum, sum);\n    }\n    cout << maxSum;\n    return 0;\n}\n",
  "// Java: sliding window\nimport java.util.*;\npublic class SlidingWindow {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3, 4};\n        int k = 2;\n        int sum = 0;\n        for (int i = 0; i < k; i++) sum += a[i];\n        int maxSum = sum;\n        for (int i = k; i < a.length; i++) {\n            sum += a[i] - a[i-k];\n            maxSum = Math.max(maxSum, sum);\n        }\n        System.out.println(maxSum);\n    }\n}\n",
  "# Python: sliding window\na = [1, 2, 3, 4]\nk = 2\nsum_k = sum(a[:k])\nmax_sum = sum_k\nfor i in range(k, len(a)):\n    sum_k += a[i] - a[i-k]\n    max_sum = max(max_sum, sum_k)\nprint(max_sum)\n"
);

export const fixedVariableWindowLesson: TopicLesson = makeLesson(
  "fixed-variable-sliding-window",
  "Variable vs fixed-size sliding window",
  "dsa-hr",
  "dsa-hr-t2-4",
  "Variable vs fixed-size sliding window",
  "DSA & Competitive Coding → Unit 2 – Arrays, strings and searching",
  "// C++: variable window (longest subarray sum <= k)\n#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> a = {1, 2, 3, 4};\n    int target = 6;\n    int l = 0, sum = 0, best = 0;\n    for (int r = 0; r < a.size(); r++) {\n        sum += a[r];\n        while (sum > target) sum -= a[l++];\n        best = max(best, r - l + 1);\n    }\n    cout << best;\n    return 0;\n}\n",
  "// Java: variable window\nimport java.util.*;\npublic class VariableWindow {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3, 4};\n        int target = 6;\n        int l = 0, sum = 0, best = 0;\n        for (int r = 0; r < a.length; r++) {\n            sum += a[r];\n            while (sum > target) sum -= a[l++];\n            best = Math.max(best, r - l + 1);\n        }\n        System.out.println(best);\n    }\n}\n",
  "# Python: variable window\na = [1, 2, 3, 4]\ntarget = 6\nl = sum_k = best = 0\nfor r in range(len(a)):\n    sum_k += a[r]\n    while sum_k > target:\n        sum_k -= a[l]\n        l += 1\n    best = max(best, r - l + 1)\nprint(best)\n"
);

export const singlyLinkedListLesson: TopicLesson = makeLesson(
  "singly-linked-list",
  "Singly linked list creation and traversal",
  "dsa-hr",
  "dsa-hr-t3-1",
  "Singly linked list creation and traversal",
  "DSA & Competitive Coding → Unit 3 – Linear data structures and recursion",
  "// C++: singly linked list\n#include <iostream>\nusing namespace std;\nstruct Node { int val; Node* next; };\nint main() {\n    Node* a = new Node{1, nullptr};\n    Node* b = new Node{2, nullptr};\n    a->next = b;\n    for (Node* p = a; p; p = p->next) cout << p->val << \" \";\n    return 0;\n}\n",
  "// Java: singly linked list\npublic class SinglyList {\n    static class Node { int val; Node next; Node(int v){val=v;} }\n    public static void main(String[] args) {\n        Node a = new Node(1), b = new Node(2);\n        a.next = b;\n        for (Node p = a; p != null; p = p.next) System.out.print(p.val + \" \");\n    }\n}\n",
  "# Python: singly linked list\nclass Node:\n    def __init__(self, val, nxt=None):\n        self.val = val\n        self.next = nxt\n\na = Node(1)\nb = Node(2)\na.next = b\np = a\nwhile p:\n    print(p.val, end=\" \")\n    p = p.next\n"
);

export const doublyLinkedListLesson: TopicLesson = makeLesson(
  "doubly-linked-list",
  "Doubly linked list operations",
  "dsa-hr",
  "dsa-hr-t3-1",
  "Doubly linked list operations",
  "DSA & Competitive Coding → Unit 3 – Linear data structures and recursion",
  "// C++: doubly linked list\n#include <iostream>\nusing namespace std;\nstruct Node { int val; Node* prev; Node* next; };\nint main() {\n    Node* a = new Node{1, nullptr, nullptr};\n    Node* b = new Node{2, a, nullptr};\n    a->next = b;\n    for (Node* p = a; p; p = p->next) cout << p->val << \" \";\n    return 0;\n}\n",
  "// Java: doubly linked list\npublic class DoublyList {\n    static class Node { int val; Node prev, next; Node(int v){val=v;} }\n    public static void main(String[] args) {\n        Node a = new Node(1), b = new Node(2);\n        a.next = b; b.prev = a;\n        for (Node p = a; p != null; p = p.next) System.out.print(p.val + \" \");\n    }\n}\n",
  "# Python: doubly linked list\nclass Node:\n    def __init__(self, val, prev=None, nxt=None):\n        self.val = val\n        self.prev = prev\n        self.next = nxt\n\na = Node(1)\nb = Node(2, prev=a)\na.next = b\np = a\nwhile p:\n    print(p.val, end=\" \")\n    p = p.next\n"
);

export const stackOpsLesson: TopicLesson = makeLesson(
  "stack-operations",
  "Stack operations (push, pop, peek)",
  "dsa-hr",
  "dsa-hr-t3-1",
  "Stack operations (push, pop, peek)",
  "DSA & Competitive Coding → Unit 3 – Linear data structures and recursion",
  "// C++: stack operations\n#include <iostream>\n#include <stack>\nusing namespace std;\nint main() {\n    stack<int> s;\n    s.push(1); s.push(2);\n    cout << s.top(); s.pop();\n    cout << \" \" << s.top();\n    return 0;\n}\n",
  "// Java: stack operations\nimport java.util.*;\npublic class StackOps {\n    public static void main(String[] args) {\n        Deque<Integer> s = new ArrayDeque<>();\n        s.push(1); s.push(2);\n        System.out.print(s.peek()); s.pop();\n        System.out.print(\" \" + s.peek());\n    }\n}\n",
  "# Python: stack operations\ns = []\ns.append(1); s.append(2)\nprint(s[-1]); s.pop()\nprint(s[-1])\n"
);

export const queueOpsLesson: TopicLesson = makeLesson(
  "queue-operations",
  "Queue operations (enqueue, dequeue)",
  "dsa-hr",
  "dsa-hr-t3-1",
  "Queue operations (enqueue, dequeue)",
  "DSA & Competitive Coding → Unit 3 – Linear data structures and recursion",
  "// C++: queue operations\n#include <iostream>\n#include <queue>\nusing namespace std;\nint main() {\n    queue<int> q;\n    q.push(1); q.push(2);\n    cout << q.front(); q.pop();\n    cout << \" \" << q.front();\n    return 0;\n}\n",
  "// Java: queue operations\nimport java.util.*;\npublic class QueueOps {\n    public static void main(String[] args) {\n        Queue<Integer> q = new LinkedList<>();\n        q.add(1); q.add(2);\n        System.out.print(q.peek()); q.poll();\n        System.out.print(\" \" + q.peek());\n    }\n}\n",
  "# Python: queue operations\nfrom collections import deque\nq = deque()\nq.append(1); q.append(2)\nprint(q[0]); q.popleft()\nprint(q[0])\n"
);

export const linkedListVsArrayLesson: TopicLesson = makeLesson(
  "linked-list-vs-array",
  "Linked list vs array comparison",
  "dsa-hr",
  "dsa-hr-t3-1",
  "Linked list vs array comparison",
  "DSA & Competitive Coding → Unit 3 – Linear data structures and recursion",
  "// C++: array vs linked list access\n#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> a = {1, 2, 3};\n    cout << a[1];  // O(1) access\n    return 0;\n}\n",
  "// Java: array vs linked list access\nimport java.util.*;\npublic class ListVsArray {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3};\n        System.out.println(a[1]);  // O(1) access\n    }\n}\n",
  "# Python: list vs linked list\n# Python lists are dynamic arrays\na = [1, 2, 3]\nprint(a[1])  # O(1) access\n"
);

export const monotonicIncreasingLesson: TopicLesson = makeLesson(
  "monotonic-increasing-stack",
  "Monotonic increasing stack",
  "dsa-hr",
  "dsa-hr-t3-2",
  "Monotonic increasing stack",
  "DSA & Competitive Coding → Unit 3 – Linear data structures and recursion",
  "// C++: monotonic increasing stack\n#include <iostream>\n#include <stack>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> a = {3, 1, 2};\n    stack<int> s;\n    for (int x : a) {\n        while (!s.empty() && s.top() > x) s.pop();\n        s.push(x);\n    }\n    return 0;\n}\n",
  "// Java: monotonic increasing stack\nimport java.util.*;\npublic class MonotonicInc {\n    public static void main(String[] args) {\n        int[] a = {3, 1, 2};\n        Deque<Integer> s = new ArrayDeque<>();\n        for (int x : a) {\n            while (!s.isEmpty() && s.peek() > x) s.pop();\n            s.push(x);\n        }\n    }\n}\n",
  "# Python: monotonic increasing stack\na = [3, 1, 2]\ns = []\nfor x in a:\n    while s and s[-1] > x:\n        s.pop()\n    s.append(x)\n"
);

export const monotonicDecreasingLesson: TopicLesson = makeLesson(
  "monotonic-decreasing-stack",
  "Monotonic decreasing stack",
  "dsa-hr",
  "dsa-hr-t3-2",
  "Monotonic decreasing stack",
  "DSA & Competitive Coding → Unit 3 – Linear data structures and recursion",
  "// C++: monotonic decreasing stack\n#include <iostream>\n#include <stack>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> a = {3, 1, 2};\n    stack<int> s;\n    for (int x : a) {\n        while (!s.empty() && s.top() < x) s.pop();\n        s.push(x);\n    }\n    return 0;\n}\n",
  "// Java: monotonic decreasing stack\nimport java.util.*;\npublic class MonotonicDec {\n    public static void main(String[] args) {\n        int[] a = {3, 1, 2};\n        Deque<Integer> s = new ArrayDeque<>();\n        for (int x : a) {\n            while (!s.isEmpty() && s.peek() < x) s.pop();\n            s.push(x);\n        }\n    }\n}\n",
  "# Python: monotonic decreasing stack\na = [3, 1, 2]\ns = []\nfor x in a:\n    while s and s[-1] < x:\n        s.pop()\n    s.append(x)\n"
);

export const nextGreaterLesson: TopicLesson = makeLesson(
  "next-greater-element",
  "Next greater element problems",
  "dsa-hr",
  "dsa-hr-t3-2",
  "Next greater element problems",
  "DSA & Competitive Coding → Unit 3 – Linear data structures and recursion",
  "// C++: next greater element\n#include <iostream>\n#include <stack>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> a = {4, 5, 2, 25};\n    vector<int> nge(a.size(), -1);\n    stack<int> s;\n    for (int i = 0; i < a.size(); i++) {\n        while (!s.empty() && a[s.top()] < a[i]) { nge[s.top()] = a[i]; s.pop(); }\n        s.push(i);\n    }\n    for (int x : nge) cout << x << \" \";\n    return 0;\n}\n",
  "// Java: next greater element\nimport java.util.*;\npublic class NextGreater {\n    public static void main(String[] args) {\n        int[] a = {4, 5, 2, 25};\n        int[] nge = new int[a.length];\n        Arrays.fill(nge, -1);\n        Deque<Integer> s = new ArrayDeque<>();\n        for (int i = 0; i < a.length; i++) {\n            while (!s.isEmpty() && a[s.peek()] < a[i]) { nge[s.pop()] = a[i]; }\n            s.push(i);\n        }\n        for (int x : nge) System.out.print(x + \" \");\n    }\n}\n",
  "# Python: next greater element\na = [4, 5, 2, 25]\nnge = [-1] * len(a)\ns = []\nfor i in range(len(a)):\n    while s and a[s[-1]] < a[i]:\n        nge[s.pop()] = a[i]\n    s.append(i)\nprint(nge)\n"
);

export const arrayApplicationsLesson: TopicLesson = makeLesson(
  "monotonic-stack-applications",
  "Applications in array problems",
  "dsa-hr",
  "dsa-hr-t3-2",
  "Applications in array problems",
  "DSA & Competitive Coding → Unit 3 – Linear data structures and recursion",
  "// C++: daily temperatures\n#include <iostream>\n#include <stack>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> t = {73, 74, 75, 71, 69, 72, 76, 73};\n    vector<int> ans(t.size(), 0);\n    stack<int> s;\n    for (int i = 0; i < t.size(); i++) {\n        while (!s.empty() && t[s.top()] < t[i]) { ans[s.top()] = i - s.top(); s.pop(); }\n        s.push(i);\n    }\n    for (int x : ans) cout << x << \" \";\n    return 0;\n}\n",
  "// Java: daily temperatures\nimport java.util.*;\npublic class DailyTemperatures {\n    public static void main(String[] args) {\n        int[] t = {73, 74, 75, 71, 69, 72, 76, 73};\n        int[] ans = new int[t.length];\n        Deque<Integer> s = new ArrayDeque<>();\n        for (int i = 0; i < t.length; i++) {\n            while (!s.isEmpty() && t[s.peek()] < t[i]) { ans[s.pop()] = i - s.peek(); }\n            s.push(i);\n        }\n        for (int x : ans) System.out.print(x + \" \");\n    }\n}\n",
  "# Python: daily temperatures\nt = [73, 74, 75, 71, 69, 72, 76, 73]\nans = [0] * len(t)\ns = []\nfor i in range(len(t)):\n    while s and t[s[-1]] < t[i]:\n        j = s.pop()\n        ans[j] = i - j\n    s.append(i)\nprint(ans)\n"
);

export const baseCaseLesson: TopicLesson = makeLesson(
  "base-case-recursive-step",
  "Base case and recursive step",
  "dsa-hr",
  "dsa-hr-t3-3",
  "Base case and recursive step",
  "DSA & Competitive Coding → Unit 3 – Linear data structures and recursion",
  "// C++: factorial recursion\n#include <iostream>\nusing namespace std;\nint fact(int n) {\n    if (n <= 1) return 1;  // base case\n    return n * fact(n-1);  // recursive step\n}\nint main() { cout << fact(5); }\n",
  "// Java: factorial recursion\npublic class Factorial {\n    static int fact(int n) {\n        if (n <= 1) return 1;\n        return n * fact(n-1);\n    }\n    public static void main(String[] args) { System.out.println(fact(5)); }\n}\n",
  "# Python: factorial recursion\ndef fact(n):\n    if n <= 1:\n        return 1\n    return n * fact(n-1)\n\nprint(fact(5))\n"
);

export const recursionVsIterationLesson: TopicLesson = makeLesson(
  "recursive-vs-iterative",
  "Recursive vs iterative solutions",
  "dsa-hr",
  "dsa-hr-t3-3",
  "Recursive vs iterative solutions",
  "DSA & Competitive Coding → Unit 3 – Linear data structures and recursion",
  "// C++: iterative factorial\n#include <iostream>\nusing namespace std;\nint main() {\n    int n = 5, res = 1;\n    for (int i = 2; i <= n; i++) res *= i;\n    cout << res;\n    return 0;\n}\n",
  "// Java: iterative factorial\npublic class Iterative {\n    public static void main(String[] args) {\n        int n = 5, res = 1;\n        for (int i = 2; i <= n; i++) res *= i;\n        System.out.println(res);\n    }\n}\n",
  "# Python: iterative factorial\nn = 5\nres = 1\nfor i in range(2, n+1):\n    res *= i\nprint(res)\n"
);

export const backtrackingLesson: TopicLesson = makeLesson(
  "backtracking-basics",
  "Backtracking basics",
  "dsa-hr",
  "dsa-hr-t3-3",
  "Backtracking basics",
  "DSA & Competitive Coding → Unit 3 – Linear data structures and recursion",
  "// C++: subsets backtracking\n#include <iostream>\n#include <vector>\nusing namespace std;\nvoid backtrack(vector<int>& nums, int start, vector<int>& cur, vector<vector<int>>& res) {\n    res.push_back(cur);\n    for (int i = start; i < nums.size(); i++) {\n        cur.push_back(nums[i]);\n        backtrack(nums, i+1, cur, res);\n        cur.pop_back();\n    }\n}\nint main() {\n    vector<int> nums = {1,2,3}, cur;\n    vector<vector<int>> res;\n    backtrack(nums, 0, cur, res);\n    cout << res.size();\n    return 0;\n}\n",
  "// Java: subsets backtracking\nimport java.util.*;\npublic class Subsets {\n    static void backtrack(int[] nums, int start, List<Integer> cur, List<List<Integer>> res) {\n        res.add(new ArrayList<>(cur));\n        for (int i = start; i < nums.length; i++) {\n            cur.add(nums[i]);\n            backtrack(nums, i+1, cur, res);\n            cur.remove(cur.size()-1);\n        }\n    }\n    public static void main(String[] args) {\n        int[] nums = {1,2,3};\n        List<List<Integer>> res = new ArrayList<>();\n        backtrack(nums, 0, new ArrayList<>(), res);\n        System.out.println(res.size());\n    }\n}\n",
  "# Python: subsets backtracking\ndef backtrack(nums, start, cur, res):\n    res.append(cur[:])\n    for i in range(start, len(nums)):\n        cur.append(nums[i])\n        backtrack(nums, i+1, cur, res)\n        cur.pop()\n\nnums = [1, 2, 3]\nres = []\nbacktrack(nums, 0, [], res)\nprint(len(res))\n"
);

export const nQueensLesson: TopicLesson = makeLesson(
  "n-queens-permutations",
  "N-Queens and permutation examples",
  "dsa-hr",
  "dsa-hr-t3-3",
  "N-Queens and permutation examples",
  "DSA & Competitive Coding → Unit 3 – Linear data structures and recursion",
  "// C++: permutations\n#include <iostream>\n#include <vector>\nusing namespace std;\nvoid permute(vector<int>& nums, int l, vector<vector<int>>& res) {\n    if (l == nums.size()) { res.push_back(nums); return; }\n    for (int i = l; i < nums.size(); i++) {\n        swap(nums[l], nums[i]);\n        permute(nums, l+1, res);\n        swap(nums[l], nums[i]);\n    }\n}\nint main() {\n    vector<int> nums = {1,2,3};\n    vector<vector<int>> res;\n    permute(nums, 0, res);\n    cout << res.size();\n    return 0;\n}\n",
  "// Java: permutations\nimport java.util.*;\npublic class Permutations {\n    static void permute(int[] nums, int l, List<List<Integer>> res) {\n        if (l == nums.length) { List<Integer> t = new ArrayList<>(); for (int x : nums) t.add(x); res.add(t); return; }\n        for (int i = l; i < nums.length; i++) {\n            swap(nums, l, i);\n            permute(nums, l+1, res);\n            swap(nums, l, i);\n        }\n    }\n    static void swap(int[] a, int i, int j) { int t = a[i]; a[i] = a[j]; a[j] = t; }\n    public static void main(String[] args) {\n        int[] nums = {1,2,3};\n        List<List<Integer>> res = new ArrayList<>();\n        permute(nums, 0, res);\n        System.out.println(res.size());\n    }\n}\n",
  "# Python: permutations\ndef permute(nums, l, res):\n    if l == len(nums):\n        res.append(nums[:])\n        return\n    for i in range(l, len(nums)):\n        nums[l], nums[i] = nums[i], nums[l]\n        permute(nums, l+1, res)\n        nums[l], nums[i] = nums[i], nums[l]\n\nnums = [1, 2, 3]\nres = []\npermute(nums, 0, res)\nprint(len(res))\n"
);

export const towerOfHanoiLesson: TopicLesson = makeLesson(
  "tower-of-hanoi",
  "Tower of Hanoi",
  "dsa-hr",
  "dsa-hr-t3-3",
  "Tower of Hanoi",
  "DSA & Competitive Coding → Unit 3 – Linear data structures and recursion",
  "// C++: Tower of Hanoi\n#include <iostream>\nusing namespace std;\nvoid hanoi(int n, char from, char to, char aux) {\n    if (n == 1) { cout << from << \" -> \" << to << \"\\n\"; return; }\n    hanoi(n-1, from, aux, to);\n    cout << from << \" -> \" << to << \"\\n\";\n    hanoi(n-1, aux, to, from);\n}\nint main() { hanoi(2, 'A', 'C', 'B'); }\n",
  "// Java: Tower of Hanoi\npublic class Hanoi {\n    static void hanoi(int n, char from, char to, char aux) {\n        if (n == 1) { System.out.println(from + \" -> \" + to); return; }\n        hanoi(n-1, from, aux, to);\n        System.out.println(from + \" -> \" + to);\n        hanoi(n-1, aux, to, from);\n    }\n    public static void main(String[] args) { hanoi(2, 'A', 'C', 'B'); }\n}\n",
  "# Python: Tower of Hanoi\ndef hanoi(n, src, dst, aux):\n    if n == 1:\n        print(f\"{src} -> {dst}\")\n        return\n    hanoi(n-1, src, aux, dst)\n    print(f\"{src} -> {dst}\")\n    hanoi(n-1, aux, dst, src)\n\nhanoi(2, 'A', 'C', 'B')\n"
);

export const treeTraversalsLesson: TopicLesson = makeLesson(
  "tree-traversals",
  "Inorder, preorder, postorder traversal",
  "dsa-hr",
  "dsa-hr-t4-1",
  "Inorder, preorder, postorder traversal",
  "DSA & Competitive Coding → Unit 4 – Trees and graphs",
  "// C++: tree traversals\n#include <iostream>\nusing namespace std;\nstruct Node { int val; Node *l,*r; };\nvoid in(Node* n) { if(!n) return; in(n->l); cout << n->val << \" \"; in(n->r); }\nvoid pre(Node* n) { if(!n) return; cout << n->val << \" \"; pre(n->l); pre(n->r); }\nvoid post(Node* n) { if(!n) return; post(n->l); post(n->r); cout << n->val << \" \"; }\nint main() { Node r{1}; Node l{2}; Node rr{3}; r.l=&l; r.r=&rr; pre(&r); in(&r); post(&r); return 0; }\n",
  "// Java: tree traversals\nclass Node { int val; Node l, r; Node(int v){val=v;} }\npublic class TreeTraversals {\n    static void in(Node n) { if(n==null) return; in(n.l); System.out.print(n.val + \" \"); in(n.r); }\n    static void pre(Node n) { if(n==null) return; System.out.print(n.val + \" \"); pre(n.l); pre(n.r); }\n    static void post(Node n) { if(n==null) return; post(n.l); post(n.r); System.out.print(n.val + \" \"); }\n    public static void main(String[] args) { Node r = new Node(1), l = new Node(2), rr = new Node(3); r.l=l; r.r=rr; pre(r); in(r); post(r); }\n}\n",
  "# Python: tree traversals\nclass Node:\n    def __init__(self, v, l=None, r=None):\n        self.val = v\n        self.l = l\n        self.r = r\n\ndef pre(n):\n    if not n: return\n    print(n.val, end=\" \"); pre(n.l); pre(n.r)\n\ndef inorder(n):\n    if not n: return\n    inorder(n.l); print(n.val, end=\" \"); inorder(n.r)\n\ndef post(n):\n    if not n: return\n    post(n.l); post(n.r); print(n.val, end=\" \")\n\nr = Node(1, Node(2), Node(3))\npre(r); inorder(r); post(r)\n"
);

export const levelOrderLesson: TopicLesson = makeLesson(
  "level-order-traversal",
  "Level order traversal",
  "dsa-hr",
  "dsa-hr-t4-1",
  "Level order traversal",
  "DSA & Competitive Coding → Unit 4 – Trees and graphs",
  "// C++: level order (BFS on tree)\n#include <iostream>\n#include <queue>\nusing namespace std;\nstruct Node { int val; Node *l,*r; };\nint main() {\n    Node* root = new Node{1, nullptr, nullptr};\n    queue<Node*> q;\n    q.push(root);\n    while (!q.empty()) {\n        Node* n = q.front(); q.pop();\n        cout << n->val << \" \";\n    }\n    return 0;\n}\n",
  "// Java: level order\nimport java.util.*;\nclass Node2 { int val; Node2 l, r; Node2(int v){val=v;} }\npublic class LevelOrder {\n    public static void main(String[] args) {\n        Node2 root = new Node2(1);\n        Queue<Node2> q = new LinkedList<>();\n        q.add(root);\n        while (!q.isEmpty()) {\n            Node2 n = q.poll();\n            System.out.print(n.val + \" \");\n        }\n    }\n}\n",
  "# Python: level order\nfrom collections import deque\nclass Node:\n    def __init__(self, v):\n        self.val = v\n        self.l = None\n        self.r = None\n\nroot = Node(1)\nq = deque([root])\nwhile q:\n    n = q.popleft()\n    print(n.val, end=\" \")\n"
);

export const bstLesson: TopicLesson = makeLesson(
  "bst-operations",
  "BST insertion, deletion, search",
  "dsa-hr",
  "dsa-hr-t4-1",
  "BST insertion, deletion, search",
  "DSA & Competitive Coding → Unit 4 – Trees and graphs",
  "// C++: BST search\n#include <iostream>\nusing namespace std;\nstruct Node { int val; Node *l,*r; };\nNode* search(Node* n, int t) {\n    if (!n || n->val == t) return n;\n    if (t < n->val) return search(n->l, t);\n    return search(n->r, t);\n}\nint main() { Node r{5}; cout << (search(&r, 5) ? \"found\" : \"not\"); }\n",
  "// Java: BST search\nclass Node3 { int val; Node3 l, r; Node3(int v){val=v;} }\npublic class BST {\n    static Node3 search(Node3 n, int t) {\n        if (n == null || n.val == t) return n;\n        if (t < n.val) return search(n.l, t);\n        return search(n.r, t);\n    }\n    public static void main(String[] args) {\n        Node3 r = new Node3(5);\n        System.out.println(search(r, 5) != null ? \"found\" : \"not\");\n    }\n}\n",
  "# Python: BST search\nclass Node:\n    def __init__(self, v):\n        self.val = v\n        self.l = None\n        self.r = None\n\ndef search(n, t):\n    if not n or n.val == t:\n        return n\n    if t < n.val:\n        return search(n.l, t)\n    return search(n.r, t)\n\nr = Node(5)\nprint(\"found\" if search(r, 5) else \"not\")\n"
);

export const lcaBSTLesson: TopicLesson = makeLesson(
  "lca-in-bst",
  "Lowest Common Ancestor in BST",
  "dsa-hr",
  "dsa-hr-t4-1",
  "Lowest Common Ancestor in BST",
  "DSA & Competitive Coding → Unit 4 – Trees and graphs",
  "// C++: LCA in BST\n#include <iostream>\nusing namespace std;\nstruct Node { int val; Node *l,*r; };\nNode* lca(Node* n, int a, int b) {\n    if (!n) return nullptr;\n    if (a < n->val && b < n->val) return lca(n->l, a, b);\n    if (a > n->val && b > n->val) return lca(n->r, a, b);\n    return n;\n}\nint main() { Node r{6}, l{2}, rr{8}; r.l=&l; r.r=&rr; cout << lca(&r,2,8)->val; }\n",
  "// Java: LCA in BST\nclass Node4 { int val; Node4 l, r; Node4(int v){val=v;} }\npublic class LCA {\n    static Node4 lca(Node4 n, int a, int b) {\n        if (n == null) return null;\n        if (a < n.val && b < n.val) return lca(n.l, a, b);\n        if (a > n.val && b > n.val) return lca(n.r, a, b);\n        return n;\n    }\n    public static void main(String[] args) {\n        Node4 r = new Node4(6), l = new Node4(2), rr = new Node4(8);\n        r.l = l; r.r = rr;\n        System.out.println(lca(r, 2, 8).val);\n    }\n}\n",
  "# Python: LCA in BST\nclass Node:\n    def __init__(self, v):\n        self.val = v\n        self.l = None\n        self.r = None\n\ndef lca(n, a, b):\n    if not n:\n        return None\n    if a < n.val and b < n.val:\n        return lca(n.l, a, b)\n    if a > n.val and b > n.val:\n        return lca(n.r, a, b)\n    return n\n\nr = Node(6)\nr.l = Node(2)\nr.r = Node(8)\nprint(lca(r, 2, 8).val)\n"
);

export const treeDFSLesson: TopicLesson = makeLesson(
  "dfs-on-trees",
  "Depth-first search on trees",
  "dsa-hr",
  "dsa-hr-t4-1",
  "Depth-first search on trees",
  "DSA & Competitive Coding → Unit 4 – Trees and graphs",
  "// C++: DFS on tree\n#include <iostream>\n#include <vector>\nusing namespace std;\nvector<int> g[100];\nbool vis[100];\nvoid dfs(int u) {\n    vis[u] = true;\n    cout << u << \" \";\n    for (int v : g[u]) if (!vis[v]) dfs(v);\n}\nint main() { g[0] = {1,2}; g[1] = {3}; g[2] = {4}; dfs(0); return 0; }\n",
  "// Java: DFS on tree\nimport java.util.*;\npublic class TreeDFS {\n    static List<Integer>[] g = new List[4];\n    static boolean[] vis = new boolean[4];\n    static void dfs(int u) {\n        vis[u] = true;\n        System.out.print(u + \" \");\n        for (int v : g[u]) if (!vis[v]) dfs(v);\n    }\n    static { for (int i = 0; i < 4; i++) g[i] = new ArrayList<>(); g[0].add(1); g[0].add(2); g[1].add(3); }\n    public static void main(String[] args) { dfs(0); }\n}\n",
  "# Python: DFS on tree\ng = {0: [1, 2], 1: [3], 2: [4]}\nvis = set()\ndef dfs(u):\n    vis.add(u)\n    print(u, end=\" \")\n    for v in g.get(u, []):\n        if v not in vis:\n            dfs(v)\n\ndfs(0)\n"
);

export const graphRepresentationLesson: TopicLesson = makeLesson(
  "graph-representation",
  "Graph representation (adjacency list, matrix)",
  "dsa-hr",
  "dsa-hr-t4-2",
  "Graph representation (adjacency list, matrix)",
  "DSA & Competitive Coding → Unit 4 – Trees and graphs",
  "// C++: adjacency list\n#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<vector<int>> adj = {{1,2},{0,2},{0,1}};\n    for (int i = 0; i < adj.size(); i++) {\n        cout << i << \": \";\n        for (int v : adj[i]) cout << v << \" \";\n        cout << \"\\n\";\n    }\n    return 0;\n}\n",
  "// Java: adjacency list\nimport java.util.*;\npublic class GraphRep {\n    public static void main(String[] args) {\n        List<Integer>[] adj = new ArrayList[3];\n        for (int i = 0; i < 3; i++) adj[i] = new ArrayList<>();\n        adj[0].add(1); adj[0].add(2);\n        adj[1].add(0); adj[1].add(2);\n        adj[2].add(0); adj[2].add(1);\n        for (int i = 0; i < adj.length; i++) {\n            System.out.print(i + \": \");\n            for (int v : adj[i]) System.out.print(v + \" \");\n            System.out.println();\n        }\n    }\n}\n",
  "# Python: adjacency list\nadj = {0: [1, 2], 1: [0, 2], 2: [0, 1]}\nfor i in range(3):\n    print(i, \":\", *adj[i])\n"
);

export const bfsLesson: TopicLesson = makeLesson(
  "bfs",
  "Breadth-first search (BFS)",
  "dsa-hr",
  "dsa-hr-t4-2",
  "Breadth-first search (BFS)",
  "DSA & Competitive Coding → Unit 4 – Trees and graphs",
  "// C++: BFS\n#include <iostream>\n#include <queue>\n#include <vector>\nusing namespace std;\nvector<int> g[4] = {{1,2},{0,2},{0,1,3},{2}};\nint main() {\n    bool vis[4] = {};\n    queue<int> q;\n    q.push(0); vis[0] = true;\n    while (!q.empty()) {\n        int u = q.front(); q.pop();\n        cout << u << \" \";\n        for (int v : g[u]) if (!vis[v]) { vis[v] = true; q.push(v); }\n    }\n    return 0;\n}\n",
  "// Java: BFS\nimport java.util.*;\npublic class BFS {\n    public static void main(String[] args) {\n        List<Integer>[] g = new ArrayList[4];\n        for (int i = 0; i < 4; i++) g[i] = new ArrayList<>();\n        g[0].add(1); g[0].add(2); g[1].add(0); g[1].add(2);\n        g[2].add(0); g[2].add(1); g[2].add(3); g[3].add(2);\n        boolean[] vis = new boolean[4];\n        Queue<Integer> q = new LinkedList<>();\n        q.add(0); vis[0] = true;\n        while (!q.isEmpty()) {\n            int u = q.poll();\n            System.out.print(u + \" \");\n            for (int v : g[u]) if (!vis[v]) { vis[v] = true; q.add(v); }\n        }\n    }\n}\n",
  "# Python: BFS\nfrom collections import deque\ng = {0: [1, 2], 1: [0, 2], 2: [0, 1, 3], 3: [2]}\nvis = {0}\nq = deque([0])\nwhile q:\n    u = q.popleft()\n    print(u, end=\" \")\n    for v in g[u]:\n        if v not in vis:\n            vis.add(v)\n            q.append(v)\n"
);

export const dfsLesson: TopicLesson = makeLesson(
  "dfs",
  "Depth-first search (DFS)",
  "dsa-hr",
  "dsa-hr-t4-2",
  "Depth-first search (DFS)",
  "DSA & Competitive Coding → Unit 4 – Trees and graphs",
  "// C++: DFS graph\n#include <iostream>\n#include <vector>\nusing namespace std;\nvector<int> g[4] = {{1,2},{0,2},{0,1,3},{2}};\nbool vis[4] = {};\nvoid dfs(int u) {\n    vis[u] = true;\n    cout << u << \" \";\n    for (int v : g[u]) if (!vis[v]) dfs(v);\n}\nint main() { dfs(0); return 0; }\n",
  "// Java: DFS graph\nimport java.util.*;\npublic class DFSGraph {\n    static List<Integer>[] g = new ArrayList[4];\n    static boolean[] vis = new boolean[4];\n    static void dfs(int u) {\n        vis[u] = true;\n        System.out.print(u + \" \");\n        for (int v : g[u]) if (!vis[v]) dfs(v);\n    }\n    static { for (int i = 0; i < 4; i++) g[i] = new ArrayList<>(); g[0].add(1); g[0].add(2); g[1].add(0); g[1].add(2); g[2].add(0); g[2].add(1); g[2].add(3); g[3].add(2); }\n    public static void main(String[] args) { dfs(0); }\n}\n",
  "# Python: DFS graph\ng = {0: [1, 2], 1: [0, 2], 2: [0, 1, 3], 3: [2]}\nvis = set()\ndef dfs(u):\n    vis.add(u)\n    print(u, end=\" \")\n    for v in g[u]:\n        if v not in vis:\n            dfs(v)\n\ndfs(0)\n"
);

export const dijkstraLesson: TopicLesson = makeLesson(
  "dijkstra",
  "Dijkstra's shortest path algorithm",
  "dsa-hr",
  "dsa-hr-t4-2",
  "Dijkstra's shortest path algorithm",
  "DSA & Competitive Coding → Unit 4 – Trees and graphs",
  "// C++: Dijkstra\n#include <iostream>\n#include <queue>\n#include <vector>\nusing namespace std;\ntypedef pair<int,int> pi;\nvector<pi> g[4];\nint main() {\n    g[0].push_back({1,4}); g[0].push_back({2,1});\n    g[2].push_back({1,2}); g[1].push_back({3,1});\n    priority_queue<pi, vector<pi>, greater<pi>> pq;\n    vector<int> d(4, INT_MAX); d[0] = 0;\n    pq.push({0,0});\n    while (!pq.empty()) {\n        auto [dd,u] = pq.top(); pq.pop();\n        if (dd > d[u]) continue;\n        for (auto [v,w] : g[u]) if (d[v] > d[u] + w) { d[v] = d[u] + w; pq.push({d[v], v}); }\n    }\n    for (int x : d) cout << x << \" \";\n    return 0;\n}\n",
  "// Java: Dijkstra\nimport java.util.*;\npublic class Dijkstra {\n    public static void main(String[] args) {\n        List<int[]>[] g = new ArrayList[4];\n        for (int i = 0; i < 4; i++) g[i] = new ArrayList<>();\n        g[0].add(new int[]{1,4}); g[0].add(new int[]{2,1});\n        g[2].add(new int[]{1,2}); g[1].add(new int[]{3,1});\n        int[] d = new int[4]; Arrays.fill(d, Integer.MAX_VALUE); d[0] = 0;\n        PriorityQueue<int[]> pq = new PriorityQueue<>(Comparator.comparingInt(a -> a[0]));\n        pq.offer(new int[]{0,0});\n        while (!pq.isEmpty()) {\n            int[] cur = pq.poll();\n            int dd = cur[0], u = cur[1];\n            if (dd > d[u]) continue;\n            for (int[] e : g[u]) { int v = e[0], w = e[1]; if (d[v] > d[u] + w) { d[v] = d[u] + w; pq.offer(new int[]{d[v], v}); }\n        }\n        }\n        for (int x : d) System.out.print(x + \" \");\n    }\n}\n",
  "# Python: Dijkstra\nimport heapq\ng = {0: [(1,4),(2,1)], 2: [(1,2)], 1: [(3,1)]}\nd = [float('inf')] * 4\nd[0] = 0\npq = [(0, 0)]\nwhile pq:\n    dd, u = heapq.heappop(pq)\n    if dd > d[u]:\n        continue\n    for v, w in g.get(u, []):\n        if d[v] > d[u] + w:\n            d[v] = d[u] + w\n            heapq.heappush(pq, (d[v], v))\nprint(d)\n"
);

export const dsulesson: TopicLesson = makeLesson(
  "union-find-dsu",
  "Union-find / disjoint set union (DSU)",
  "dsa-hr",
  "dsa-hr-t4-2",
  "Union-find / disjoint set union (DSU)",
  "DSA & Competitive Coding → Unit 4 – Trees and graphs",
  "// C++: DSU\n#include <iostream>\n#include <vector>\nusing namespace std;\nvector<int> p;\nint find(int x) { return p[x] == x ? x : p[x] = find(p[x]); }\nvoid unite(int a, int b) { p[find(a)] = find(b); }\nint main() {\n    p = {0,1,2,3};\n    unite(0,1);\n    cout << (find(0) == find(1));\n    return 0;\n}\n",
  "// Java: DSU\npublic class DSU {\n    int[] p;\n    DSU(int n) { p = new int[n]; for (int i = 0; i < n; i++) p[i] = i; }\n    int find(int x) { return p[x] == x ? x : (p[x] = find(p[x])); }\n    void unite(int a, int b) { p[find(a)] = find(b); }\n    public static void main(String[] args) {\n        DSU d = new DSU(4);\n        d.unite(0, 1);\n        System.out.println(d.find(0) == d.find(1));\n    }\n}\n",
  "# Python: DSU\nclass DSU:\n    def __init__(self, n):\n        self.p = list(range(n))\n    def find(self, x):\n        if self.p[x] != x:\n            self.p[x] = self.find(self.p[x])\n        return self.p[x]\n    def unite(self, a, b):\n        self.p[self.find(a)] = self.find(b)\n\nd = DSU(4)\nd.unite(0, 1)\nprint(d.find(0) == d.find(1))\n"
);

export const topologicalSortLesson: TopicLesson = makeLesson(
  "topological-sort",
  "Topological sort of DAG",
  "dsa-hr",
  "dsa-hr-t4-2",
  "Topological sort of DAG",
  "DSA & Competitive Coding → Unit 4 – Trees and graphs",
  "// C++: Kahn's topological sort\n#include <iostream>\n#include <queue>\n#include <vector>\nusing namespace std;\nvector<int> g[6]; int indeg[6];\nint main() {\n    g[5].push_back(2); g[5].push_back(0); g[4].push_back(0); g[4].push_back(1);\n    g[2].push_back(3); g[3].push_back(1); indeg[0]=2; indeg[1]=2; indeg[2]=1; indeg[3]=1;\n    queue<int> q;\n    for (int i = 0; i < 6; i++) if (indeg[i]==0) q.push(i);\n    while (!q.empty()) {\n        int u = q.front(); q.pop(); cout << u << \" \";\n        for (int v : g[u]) if (--indeg[v]==0) q.push(v);\n    }\n    return 0;\n}\n",
  "// Java: Kahn's topological sort\nimport java.util.*;\npublic class TopoSort {\n    public static void main(String[] args) {\n        List<Integer>[] g = new ArrayList[6];\n        for (int i = 0; i < 6; i++) g[i] = new ArrayList<>();\n        g[5].add(2); g[5].add(0); g[4].add(0); g[4].add(1); g[2].add(3); g[3].add(1);\n        int[] indeg = {2,2,1,1,0,0};\n        Queue<Integer> q = new LinkedList<>();\n        for (int i = 0; i < 6; i++) if (indeg[i]==0) q.add(i);\n        while (!q.isEmpty()) {\n            int u = q.poll(); System.out.print(u + \" \");\n            for (int v : g[u]) if (--indeg[v]==0) q.add(v);\n        }\n    }\n}\n",
  "# Python: Kahn's topological sort\nfrom collections import deque\ng = {5: [2, 0], 4: [0, 1], 2: [3], 3: [1]}\nindeg = [2, 2, 1, 1, 0, 0]\nq = deque([i for i in range(6) if indeg[i] == 0])\nwhile q:\n    u = q.popleft()\n    print(u, end=\" \")\n    for v in g.get(u, []):\n        indeg[v] -= 1\n        if indeg[v] == 0:\n            q.append(v)\n"
);

export const greedyChoiceLesson: TopicLesson = makeLesson(
  "greedy-choice-property",
  "Greedy choice property",
  "dsa-hr",
  "dsa-hr-t5-1",
  "Greedy choice property",
  "DSA & Competitive Coding → Unit 5 – Greedy and Dynamic Programming",
  "// C++: greedy coin change (canonical)\n#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> coins = {1,5,10,25};\n    int amt = 30;\n    int cnt = 0;\n    for (int i = coins.size()-1; i >= 0; i--) {\n        cnt += amt / coins[i];\n        amt %= coins[i];\n    }\n    cout << cnt;\n    return 0;\n}\n",
  "// Java: greedy coin change\nimport java.util.*;\npublic class GreedyChoice {\n    public static void main(String[] args) {\n        int[] coins = {1,5,10,25};\n        int amt = 30, cnt = 0;\n        for (int i = coins.length-1; i >= 0; i--) { cnt += amt / coins[i]; amt %= coins[i]; }\n        System.out.println(cnt);\n    }\n}\n",
  "# Python: greedy coin change\ncoins = [1, 5, 10, 25]\namt = 30\ncnt = 0\nfor c in reversed(coins):\n    cnt += amt // c\n    amt %= c\nprint(cnt)\n"
);

export const activitySelectionLesson: TopicLesson = makeLesson(
  "activity-selection",
  "Activity selection problem",
  "dsa-hr",
  "dsa-hr-t5-1",
  "Activity selection problem",
  "DSA & Competitive Coding → Unit 5 – Greedy and Dynamic Programming",
  "// C++: activity selection\n#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    vector<pair<int,int>> a = {{1,3},{2,4},{3,5},{4,6}};\n    sort(a.begin(), a.end(), [](auto&x,auto&y){return x.second<y.second;});\n    int cnt = 0, last = -1;\n    for (auto [s,e] : a) if (s >= last) { cnt++; last = e; }\n    cout << cnt;\n    return 0;\n}\n",
  "// Java: activity selection\nimport java.util.*;\npublic class ActivitySelection {\n    public static void main(String[] args) {\n        int[][] a = {{1,3},{2,4},{3,5},{4,6}};\n        Arrays.sort(a, Comparator.comparingInt(x -> x[1]));\n        int cnt = 0, last = -1;\n        for (int[] x : a) if (x[0] >= last) { cnt++; last = x[1]; }\n        System.out.println(cnt);\n    }\n}\n",
  "# Python: activity selection\na = [(1,3),(2,4),(3,5),(4,6)]\na.sort(key=lambda x: x[1])\ncnt = 0\nlast = -1\nfor s, e in a:\n    if s >= last:\n        cnt += 1\n        last = e\nprint(cnt)\n"
);

export const intervalSchedulingLesson: TopicLesson = makeLesson(
  "interval-scheduling",
  "Interval scheduling",
  "dsa-hr",
  "dsa-hr-t5-1",
  "Interval scheduling",
  "DSA & Competitive Coding → Unit 5 – Greedy and Dynamic Programming",
  "// C++: max non-overlapping intervals\n#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    vector<pair<int,int>> a = {{1,4},{2,3},{3,5},{4,6}};\n    sort(a.begin(), a.end(), [](auto&x,auto&y){return x.second<y.second;});\n    int cnt = 0, last = -1;\n    for (auto [s,e] : a) if (s >= last) { cnt++; last = e; }\n    cout << cnt;\n    return 0;\n}\n",
  "// Java: max non-overlapping intervals\nimport java.util.*;\npublic class IntervalScheduling {\n    public static void main(String[] args) {\n        int[][] a = {{1,4},{2,3},{3,5},{4,6}};\n        Arrays.sort(a, Comparator.comparingInt(x -> x[1]));\n        int cnt = 0, last = -1;\n        for (int[] x : a) if (x[0] >= last) { cnt++; last = x[1]; }\n        System.out.println(cnt);\n    }\n}\n",
  "# Python: max non-overlapping intervals\na = [(1,4),(2,3),(3,5),(4,6)]\na.sort(key=lambda x: x[1])\ncnt = 0\nlast = -1\nfor s, e in a:\n    if s >= last:\n        cnt += 1\n        last = e\nprint(cnt)\n"
);

export const huffmanLesson: TopicLesson = makeLesson(
  "huffman-coding",
  "Huffman coding",
  "dsa-hr",
  "dsa-hr-t5-1",
  "Huffman coding",
  "DSA & Competitive Coding → Unit 5 – Greedy and Dynamic Programming",
  "// C++: Huffman (frequency build)\n#include <iostream>\n#include <queue>\n#include <vector>\nusing namespace std;\nstruct Node { int f; char c; Node *l,*r; };\nstruct Cmp { bool operator()(Node* a, Node* b) { return a->f > b->f; } };\nint main() {\n    priority_queue<Node*, vector<Node*>, Cmp> pq;\n    for (char c : \"aab\") { pq.push(new Node{2, c, nullptr, nullptr}); }\n    return 0;\n}\n",
  "// Java: Huffman (frequency build)\nimport java.util.*;\npublic class Huffman {\n    static class Node { int f; char c; Node l, r; Node(int f,char c){this.f=f;this.c=c;} }\n    public static void main(String[] args) {\n        PriorityQueue<Node> pq = new PriorityQueue<>(Comparator.comparingInt(n -> n.f));\n        for (char c : \"aab\".toCharArray()) pq.add(new Node(2, c));\n    }\n}\n",
  "# Python: Huffman (frequency build)\nimport heapq\nfrom collections import Counter\nfreq = Counter(\"aab\")\npq = [[f, [c, \"\", \"\"]] for c, f in freq.items()]\nheapq.heapify(pq)\nwhile len(pq) > 1:\n    lo = heapq.heappop(pq)\n    hi = heapq.heappop(pq)\n    for pair in lo[1:]:\n        pair[1] = '0' + pair[1]\n    for pair in hi[1:]:\n        pair[1] = '1' + pair[1]\n    heapq.heappush(pq, [lo[0]+hi[0]] + lo[1:] + hi[1:])\nprint(sorted(heapq.heappop(pq)[1:], key=lambda p: (len(p[1]), p[1])))\n"
);

export const fractionalKnapsackLesson: TopicLesson = makeLesson(
  "fractional-knapsack",
  "Fractional knapsack",
  "dsa-hr",
  "dsa-hr-t5-1",
  "Fractional knapsack",
  "DSA & Competitive Coding → Unit 5 – Greedy and Dynamic Programming",
  "// C++: fractional knapsack\n#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    vector<pair<int,int>> items = {{60,10},{100,20},{120,30}};\n    int W = 50;\n    sort(items.begin(), items.end(), [](auto&a,auto&b){return a.first/a.second > b.first/b.second;});\n    double total = 0;\n    for (auto [v,w] : items) {\n        if (W >= w) { total += v; W -= w; }\n        else { total += v * (double)W / w; break; }\n    }\n    cout << total;\n    return 0;\n}\n",
  "// Java: fractional knapsack\nimport java.util.*;\npublic class FractionalKnapsack {\n    public static void main(String[] args) {\n        int[][] items = {{60,10},{100,20},{120,30}};\n        int W = 50;\n        Arrays.sort(items, Comparator.comparingDouble(x -> -(double)x[0]/x[1]));\n        double total = 0;\n        for (int[] x : items) {\n            if (W >= x[1]) { total += x[0]; W -= x[1]; }\n            else { total += x[0] * (double)W / x[1]; break; }\n        }\n        System.out.println(total);\n    }\n}\n",
  "# Python: fractional knapsack\nitems = [(60,10),(100,20),(120,30)]\nW = 50\nitems.sort(key=lambda x: -x[0]/x[1])\ntotal = 0\nfor v, w in items:\n    if W >= w:\n        total += v\n        W -= w\n    else:\n        total += v * W / w\n        break\nprint(total)\n"
);

export const dp1dLesson: TopicLesson = makeLesson(
  "1d-dp",
  "1D DP (Fibonacci, climbing stairs)",
  "dsa-hr",
  "dsa-hr-t5-2",
  "1D DP (Fibonacci, climbing stairs)",
  "DSA & Competitive Coding → Unit 5 – Greedy and Dynamic Programming",
  "// C++: climbing stairs DP\n#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    int n = 5;\n    vector<int> dp(n+1);\n    dp[0] = 1; dp[1] = 1;\n    for (int i = 2; i <= n; i++) dp[i] = dp[i-1] + dp[i-2];\n    cout << dp[n];\n    return 0;\n}\n",
  "// Java: climbing stairs DP\npublic class ClimbingStairs {\n    public static void main(String[] args) {\n        int n = 5;\n        int[] dp = new int[n+1];\n        dp[0] = 1; dp[1] = 1;\n        for (int i = 2; i <= n; i++) dp[i] = dp[i-1] + dp[i-2];\n        System.out.println(dp[n]);\n    }\n}\n",
  "# Python: climbing stairs DP\nn = 5\ndp = [0] * (n+1)\ndp[0] = 1\ndp[1] = 1\nfor i in range(2, n+1):\n    dp[i] = dp[i-1] + dp[i-2]\nprint(dp[n])\n"
);

export const dp2dLesson: TopicLesson = makeLesson(
  "2d-dp",
  "2D DP (grid problems)",
  "dsa-hr",
  "dsa-hr-t5-2",
  "2D DP (grid problems)",
  "DSA & Competitive Coding → Unit 5 – Greedy and Dynamic Programming",
  "// C++: unique paths 2D DP\n#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    int m = 3, n = 7;\n    vector<vector<int>> dp(m, vector<int>(n, 1));\n    for (int i = 1; i < m; i++)\n        for (int j = 1; j < n; j++)\n            dp[i][j] = dp[i-1][j] + dp[i][j-1];\n    cout << dp[m-1][n-1];\n    return 0;\n}\n",
  "// Java: unique paths 2D DP\npublic class UniquePaths {\n    public static void main(String[] args) {\n        int m = 3, n = 7;\n        int[][] dp = new int[m][n];\n        for (int i = 0; i < m; i++) for (int j = 0; j < n; j++) dp[i][j] = 1;\n        for (int i = 1; i < m; i++)\n            for (int j = 1; j < n; j++)\n                dp[i][j] = dp[i-1][j] + dp[i][j-1];\n        System.out.println(dp[m-1][n-1]);\n    }\n}\n",
  "# Python: unique paths 2D DP\nm, n = 3, 7\ndp = [[1]*n for _ in range(m)]\nfor i in range(1, m):\n    for j in range(1, n):\n        dp[i][j] = dp[i-1][j] + dp[i][j-1]\nprint(dp[m-1][n-1])\n"
);

export const knapsackLesson: TopicLesson = makeLesson(
  "knapsack-dp",
  "0/1 Knapsack and unbounded knapsack",
  "dsa-hr",
  "dsa-hr-t5-2",
  "0/1 Knapsack and unbounded knapsack",
  "DSA & Competitive Coding → Unit 5 – Greedy and Dynamic Programming",
  "// C++: 0/1 knapsack\n#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    int W = 4;\n    vector<int> wt = {1,2,3}, val = {10,20,30};\n    vector<int> dp(W+1);\n    for (int i = 0; i < wt.size(); i++)\n        for (int w = W; w >= wt[i]; w--)\n            dp[w] = max(dp[w], dp[w-wt[i]] + val[i]);\n    cout << dp[W];\n    return 0;\n}\n",
  "// Java: 0/1 knapsack\npublic class Knapsack {\n    public static void main(String[] args) {\n        int W = 4;\n        int[] wt = {1,2,3}, val = {10,20,30};\n        int[] dp = new int[W+1];\n        for (int i = 0; i < wt.length; i++)\n            for (int w = W; w >= wt[i]; w--)\n                dp[w] = Math.max(dp[w], dp[w-wt[i]] + val[i]);\n        System.out.println(dp[W]);\n    }\n}\n",
  "# Python: 0/1 knapsack\nW = 4\nwt = [1,2,3]\nval = [10,20,30]\ndp = [0] * (W+1)\nfor i in range(len(wt)):\n    for w in range(W, wt[i]-1, -1):\n        dp[w] = max(dp[w], dp[w-wt[i]] + val[i])\nprint(dp[W])\n"
);

export const lisLesson: TopicLesson = makeLesson(
  "longest-increasing-subsequence",
  "Longest Increasing Subsequence (LIS)",
  "dsa-hr",
  "dsa-hr-t5-2",
  "Longest Increasing Subsequence (LIS)",
  "DSA & Competitive Coding → Unit 5 – Greedy and Dynamic Programming",
  "// C++: LIS O(n^2)\n#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    vector<int> a = {10,9,2,5,3,7,101,18};\n    vector<int> dp(a.size(), 1);\n    for (int i = 1; i < a.size(); i++)\n        for (int j = 0; j < i; j++)\n            if (a[j] < a[i]) dp[i] = max(dp[i], dp[j]+1);\n    cout << *max_element(dp.begin(), dp.end());\n    return 0;\n}\n",
  "// Java: LIS O(n^2)\nimport java.util.*;\npublic class LIS {\n    public static void main(String[] args) {\n        int[] a = {10,9,2,5,3,7,101,18};\n        int[] dp = new int[a.length];\n        Arrays.fill(dp, 1);\n        for (int i = 1; i < a.length; i++)\n            for (int j = 0; j < i; j++)\n                if (a[j] < a[i]) dp[i] = Math.max(dp[i], dp[j]+1);\n        System.out.println(Arrays.stream(dp).max().getAsInt());\n    }\n}\n",
  "# Python: LIS O(n^2)\na = [10,9,2,5,3,7,101,18]\ndp = [1] * len(a)\nfor i in range(1, len(a)):\n    for j in range(i):\n        if a[j] < a[i]:\n            dp[i] = max(dp[i], dp[j]+1)\nprint(max(dp))\n"
);

export const lcsLesson: TopicLesson = makeLesson(
  "longest-common-subsequence",
  "Longest Common Subsequence (LCS)",
  "dsa-hr",
  "dsa-hr-t5-2",
  "Longest Common Subsequence (LCS)",
  "DSA & Competitive Coding → Unit 5 – Greedy and Dynamic Programming",
  "// C++: LCS\n#include <iostream>\n#include <vector>\n#include <string>\nusing namespace std;\nint main() {\n    string a = \"abcde\", b = \"ace\";\n    vector<vector<int>> dp(a.size()+1, vector<int>(b.size()+1));\n    for (int i = 1; i <= a.size(); i++)\n        for (int j = 1; j <= b.size(); j++)\n            dp[i][j] = a[i-1] == b[j-1] ? dp[i-1][j-1]+1 : max(dp[i-1][j], dp[i][j-1]);\n    cout << dp[a.size()][b.size()];\n    return 0;\n}\n",
  "// Java: LCS\npublic class LCS {\n    public static void main(String[] args) {\n        String a = \"abcde\", b = \"ace\";\n        int[][] dp = new int[a.length()+1][b.length()+1];\n        for (int i = 1; i <= a.length(); i++)\n            for (int j = 1; j <= b.length(); j++)\n                dp[i][j] = a.charAt(i-1) == b.charAt(j-1) ? dp[i-1][j-1]+1 : Math.max(dp[i-1][j], dp[i][j-1]);\n        System.out.println(dp[a.length()][b.length()]);\n    }\n}\n",
  "# Python: LCS\na, b = \"abcde\", \"ace\"\ndp = [[0]*(len(b)+1) for _ in range(len(a)+1)]\nfor i in range(1, len(a)+1):\n    for j in range(1, len(b)+1):\n        dp[i][j] = dp[i-1][j-1]+1 if a[i-1] == b[j-1] else max(dp[i-1][j], dp[i][j-1])\nprint(dp[len(a)][len(b)])\n"
);

export const trieInsertionLesson: TopicLesson = makeLesson(
  "trie-insertion",
  "Trie insertion, search, delete",
  "dsa-hr",
  "dsa-hr-t6-1",
  "Trie insertion, search, delete",
  "DSA & Competitive Coding → Unit 6 – Advanced structures and contest practice",
  "// C++: Trie node\n#include <iostream>\n#include <unordered_map>\nusing namespace std;\nstruct Node { unordered_map<char, Node*> child; bool end = false; };\nint main() {\n    Node* root = new Node();\n    string s = \"cat\";\n    for (char c : s) {\n        if (!root->child[c]) root->child[c] = new Node();\n        root = root->child[c];\n    }\n    root->end = true;\n    cout << root->end;\n    return 0;\n}\n",
  "// Java: Trie node\nimport java.util.*;\npublic class Trie {\n    static class Node {\n        Map<Character, Node> child = new HashMap<>();\n        boolean end = false;\n    }\n    public static void main(String[] args) {\n        Node root = new Node();\n        for (char c : \"cat\".toCharArray()) {\n            root.child.putIfAbsent(c, new Node());\n            root = root.child.get(c);\n        }\n        root.end = true;\n        System.out.println(root.end);\n    }\n}\n",
  "# Python: Trie node\nclass Node:\n    def __init__(self):\n        self.child = {}\n        self.end = False\n\nroot = Node()\nfor c in \"cat\":\n    root = root.child.setdefault(c, Node())\nroot.end = True\nprint(root.end)\n"
);

export const segmentTreeLesson: TopicLesson = makeLesson(
  "segment-tree",
  "Segment tree construction and queries",
  "dsa-hr",
  "dsa-hr-t6-1",
  "Segment tree construction and queries",
  "DSA & Competitive Coding → Unit 6 – Advanced structures and contest practice",
  "// C++: segment tree build and query\n#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> a = {1, 2, 3, 4, 5};\n    vector<int> seg(4 * 5, 0);\n    // build recursively...\n    return 0;\n}\n",
  "// Java: segment tree\nimport java.util.*;\npublic class SegmentTree {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3, 4, 5};\n        // build recursively...\n    }\n}\n",
  "# Python: segment tree\na = [1, 2, 3, 4, 5]\n# build recursively...\n"
);

export const lazyPropagationLesson: TopicLesson = makeLesson(
  "lazy-propagation-segment-tree",
  "Lazy propagation in segment tree",
  "dsa-hr",
  "dsa-hr-t6-1",
  "Lazy propagation in segment tree",
  "DSA & Competitive Coding → Unit 6 – Advanced structures and contest practice",
  "// C++: lazy propagation - range add then query\n#include <iostream>\nusing namespace std;\n// (simplified illustration)\nreturn 0;\n",
  "// Java: lazy propagation - range add then query\n// (simplified illustration)\n",
  "# Python: lazy propagation - range add then query\n# (simplified illustration)\n"
);

export const trieApplicationsLesson: TopicLesson = makeLesson(
  "trie-applications",
  "Applications of Trie (prefix matching, autocomplete)",
  "dsa-hr",
  "dsa-hr-t6-1",
  "Applications of Trie (prefix matching, autocomplete)",
  "DSA & Competitive Coding → Unit 6 – Advanced structures and contest practice",
  "// C++: autocomplete via prefix search\n#include <iostream>\n#include <unordered_map>\nusing namespace std;\nstruct Node { unordered_map<char, Node*> child; };\nint main() {\n    Node* root = new Node();\n    string s = \"apple\";\n    for (char c : s) {\n        if (!root->child[c]) root->child[c] = new Node();\n        root = root->child[c];\n    }\n    cout << \"prefix found\";\n    return 0;\n}\n",
  "// Java: autocomplete via prefix search\nimport java.util.*;\npublic class TrieApplications {\n    public static void main(String[] args) {\n        Node root = new Node();\n        for (char c : \"apple\".toCharArray()) {\n            root.child.putIfAbsent(c, new Node());\n            root = root.child.get(c);\n        }\n        System.out.println(\"prefix found\");\n    }\n}\n",
  "# Python: autocomplete via prefix search\nclass Node:\n    def __init__(self):\n        self.child = {}\n\nroot = Node()\nfor c in \"apple\":\n    root = root.child.setdefault(c, Node())\nprint(\"prefix found\")\n"
);

export const advancedGreedyLesson: TopicLesson = makeLesson(
  "advanced-greedy-problems",
  "Advanced greedy problems",
  "dsa-hr",
  "dsa-hr-t6-2",
  "Advanced greedy problems",
  "DSA & Competitive Coding → Unit 6 – Advanced structures and contest practice",
  "// C++: greedy with custom rule\n#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    // Job scheduling with custom profit\n    vector<pair<int,int>> jobs = {{3, 6}, {1, 2}, {4, 8}, {2, 5}};\n    sort(jobs.begin(), jobs.end(), [](auto&a, auto&b){return a.second>b.second;});\n    int total = 0;\n    for (auto [p, v] : jobs) total += v;\n    cout << total;\n    return 0;\n}\n",
  "// Java: advanced greedy problems\nimport java.util.*;\npublic class AdvancedGreedy {\n    public static void main(String[] args) {\n        int[][] jobs = {{3, 6}, {1, 2}, {4, 8}, {2, 5}};\n        Arrays.sort(jobs, Comparator.comparingInt(x -> -x[1]));\n        int total = 0;\n        for (int[] x : jobs) total += x[1];\n        System.out.println(total);\n    }\n}\n",
  "# Python: advanced greedy problems\njobs = [(3, 6), (1, 2), (4, 8), (2, 5)]\njobs.sort(key=lambda x: -x[1])\nprint(sum(v for _, v in jobs))\n"
);

export const contestPatternLesson: TopicLesson = makeLesson(
  "contest-pattern-problems",
  "Contest-style pattern problems",
  "dsa-hr",
  "dsa-hr-t6-2",
  "Contest-style pattern problems",
  "DSA & Competitive Coding → Unit 6 – Advanced structures and contest practice",
  "// C++: contest pattern - two sum\n#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> a = {1, 5, 3, 4};\n    int t = 7;\n    bool found = false;\n    for (int i = 0; i < a.size(); i++)\n        for (int j = i+1; j < a.size(); j++)\n            if (a[i] + a[j] == t) found = true;\n    cout << found;\n    return 0;\n}\n",
  "// Java: contest pattern - two sum\nimport java.util.*;\npublic class ContestPattern {\n    public static void main(String[] args) {\n        int[] a = {1, 5, 3, 4};\n        int t = 7;\n        boolean found = false;\n        for (int i = 0; i < a.length; i++)\n            for (int j = i+1; j < a.length; j++)\n                if (a[i] + a[j] == t) found = true;\n        System.out.println(found);\n    }\n}\n",
  "# Python: contest pattern - two sum\na = [1, 5, 3, 4]\nt = 7\nfound = any(a[i] + a[j] == t for i in range(len(a)) for j in range(i+1, len(a)))\nprint(found)\n"
);

export const meetInMiddleLesson: TopicLesson = makeLesson(
  "meet-in-the-middle",
  "Meet-in-the-middle technique",
  "dsa-hr",
  "dsa-hr-t6-2",
  "Meet-in-the-middle technique",
  "DSA & Competitive Coding → Unit 6 – Advanced structures and contest practice",
  "// C++: meet in the middle (subset sum for n=20)\n#include <iostream>\n#include <vector>\n#include <algorithm>\nusing namespace std;\nint main() {\n    vector<int> nums = {1, 5, 3, 7, 2, 4};\n    int n = nums.size();\n    vector<int> sum(1 << n);\n    for (int m = 1; m < (1 << n); m++) {\n        int low = m & -m;\n        sum[m] = sum[m ^ low] + nums[__builtin_ctz(low)];\n    }\n    cout << *max_element(sum.begin(), sum.end());\n    return 0;\n}\n",
  "// Java: meet in the middle\nimport java.util.*;\npublic class MeetInMiddle {\n    public static void main(String[] args) {\n        int[] nums = {1, 5, 3, 7, 2, 4};\n        int n = nums.length;\n        int[] sum = new int[1 << n];\n        for (int m = 1; m < (1 << n); m++) {\n            int low = Integer.lowestOneBit(m);\n            sum[m] = sum[m ^ low] + nums(Integer.numberOfTrailingZeros(low))];\n        }\n        System.out.println(Arrays.stream(sum).max().getAsInt());\n    }\n}\n",
  "# Python: meet in the middle\nnums = [1, 5, 3, 7, 2, 4]\nn = len(nums)\nsum_ = [0] * (1 << n)\nfor m in range(1, 1 << n):\n    low = m & -m\n    sum_[m] = sum_[m ^ low] + nums[low.bit_length() - 1]\nprint(max(sum_))\n"
);

export const easyProblemSetsLesson: TopicLesson = makeLesson(
  "easy-problem-sets",
  "Easy problem sets (speed building)",
  "dsa-hr",
  "dsa-hr-t6-3",
  "Easy problem sets (speed building)",
  "DSA & Competitive Coding → Unit 6 – Advanced structures and contest practice",
  "// C++: easy problem - sum of 5 numbers\n#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> a = {1, 2, 3, 4, 5};\n    int s = 0;\n    for (int x : a) s += x;\n    cout << s;\n    return 0;\n}\n",
  "// Java: easy problem - sum of 5 numbers\nimport java.util.*;\npublic class EasyProblems {\n    public static void main(String[] args) {\n        int[] a = {1, 2, 3, 4, 5};\n        int s = 0;\n        for (int x : a) s += x;\n        System.out.println(s);\n    }\n}\n",
  "# Python: easy problem - sum of 5 numbers\na = [1, 2, 3, 4, 5]\nprint(sum(a))\n"
);

export const mediumProblemSetsLesson: TopicLesson = makeLesson(
  "medium-problem-sets",
  "Medium problem sets (interview preparation)",
  "dsa-hr",
  "dsa-hr-t6-3",
  "Medium problem sets (interview preparation)",
  "DSA & Competitive Coding → Unit 6 – Advanced structures and contest practice",
  "// C++: medium problem - find max in array\n#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> a = {5, 3, 8, 1};\n    cout << *max_element(a.begin(), a.end());\n    return 0;\n}\n",
  "// Java: medium problem - find max\nimport java.util.*;\npublic class MediumProblems {\n    public static void main(String[] args) {\n        int[] a = {5, 3, 8, 1};\n        System.out.println(Arrays.stream(a).max().getAsInt());\n    }\n}\n",
  "# Python: medium problem - find max\na = [5, 3, 8, 1]\nprint(max(a))\n"
);

export const hardProblemSetsLesson: TopicLesson = makeLesson(
  "hard-problem-sets",
  "Hard problem sets (competitive programming)",
  "dsa-hr",
  "dsa-hr-t6-3",
  "Hard problem sets (competitive programming)",
  "DSA & Competitive Coding → Unit 6 – Advanced structures and contest practice",
  "// C++: hard problem - longest common subsequence\n#include <iostream>\n#include <string>\n#include <vector>\nusing namespace std;\nint main() {\n    string a = \"abcde\", b = \"ace\";\n    int n = a.size(), m = b.size();\n    vector<vector<int>> dp(n+1, vector<int>(m+1));\n    for (int i = 1; i <= n; i++)\n        for (int j = 1; j <= m; j++)\n            dp[i][j] = a[i-1]==b[j-1] ? dp[i-1][j-1]+1 : max(dp[i-1][j], dp[i][j-1]);\n    cout << dp[n][m];\n    return 0;\n}\n",
  "// Java: hard problem - LCS\nimport java.util.*;\npublic class HardProblems {\n    public static void main(String[] args) {\n        String a = \"abcde\", b = \"ace\";\n        int n = a.length(), m = b.length();\n        int[][] dp = new int[n+1][m+1];\n        for (int i = 1; i <= n; i++)\n            for (int j = 1; j <= m; j++)\n                dp[i][j] = a.charAt(i-1)==b.charAt(j-1) ? dp[i-1][j-1]+1 : Math.max(dp[i-1][j], dp[i][j-1]);\n        System.out.println(dp[n][m]);\n    }\n}\n",
  "# Python: hard problem - LCS\na, b = \"abcde\", \"ace\"\nn, m = len(a), len(b)\ndp = [[0]*(m+1) for _ in range(n+1)]\nfor i in range(1, n+1):\n    for j in range(1, m+1):\n        dp[i][j] = dp[i-1][j-1]+1 if a[i-1]==b[j-1] else max(dp[i-1][j], dp[i][j-1])\nprint(dp[n][m])\n"
);

export const timedContestsLesson: TopicLesson = makeLesson(
  "timed-contests",
  "Timed contests and mock tests",
  "dsa-hr",
  "dsa-hr-t6-3",
  "Timed contests and mock tests",
  "DSA & Competitive Coding → Unit 6 – Advanced structures and contest practice",
  "// C++: timed mock test\n#include <iostream>\n#include <vector>\nusing namespace std;\nint main() {\n    vector<int> a = {3, 1, 2};\n    sort(a.begin(), a.end());\n    cout << a[0] + \" \" + a[1] + \" \" + a[2];\n    return 0;\n}\n",
  "// Java: timed mock test\nimport java.util.*;\npublic class TimedContests {\n    public static void main(String[] args) {\n        int[] a = {3, 1, 2};\n        Arrays.sort(a);\n        System.out.println(a[0] + \" \" + a[1] + \" \" + a[2]);\n    }\n}\n",
  "# Python: timed mock test\na = [3, 1, 2]\na.sort()\nprint(a[0], a[1], a[2])\n"
);

// Registry mapping subtopic names to lesson slugs.
export const lessonSlugBySubtopicName: Record<string, string> = {
  "Variable declarations and scopes": "variable-declarations-and-scopes",
  "Conditional statements (if/else, switch)": "conditional-statements",
  "Loops (for, while, do-while)": "loops",
  "Function definition and invocation": "function-definition-and-invocation",
  "Input and output operations": "input-and-output-operations",
  "vector – dynamic arrays": "vector-dynamic-arrays",
  "pair, map, set – key-value and unique-key containers": "pair-map-set-containers",
  "stack, queue – LIFO and FIFO structures": "stack-queue-structures",
  "unordered_map, unordered_set – hash-based containers": "unordered-map-set-containers",
  "Iterators – traversing containers": "iterators",
  "Array built-in functions (sort, reverse, fill, etc.)": "array-built-in-functions",
  "String built-in functions (find, substr, length, etc.)": "string-built-in-functions",
  "Common utility functions": "common-utility-functions",
  "Big-O notation": "big-o-notation",
  "Time complexity analysis of loops and recursion": "time-complexity-analysis",
  "Space complexity analysis": "space-complexity-analysis",
  "Best, average, and worst case analysis": "best-average-worst-case",
  "Linear traversal of arrays": "linear-traversal-of-arrays",
  "Linear search vs binary search": "linear-vs-binary-search",
  "Built-in sort algorithms": "builtin-sort-algorithms",
  "Binary search implementation": "binary-search-implementation",
  "Lower bound and upper bound": "lower-upper-bound",
  "String initialization and access": "string-initialization-access",
  "String concatenation and comparison": "string-concatenation-comparison",
  "Substring search": "substring-search",
  "String reversal and palindrome checks": "string-reversal-palindrome",
  "Common string methods": "common-string-methods",
  "Hash function basics": "hash-function-basics",
  "Frequency counting with hash maps": "frequency-counting-hash-maps",
  "Counting problems (e.g., count occurrences)": "counting-problems",
  "Duplicate detection": "duplicate-detection",
  "Prefix sum array construction": "prefix-sum-array",
  "Range sum queries using prefix sums": "range-sum-queries",
  "Two pointers technique": "two-pointers-technique",
  "Sliding window for subarray problems": "sliding-window-subarray",
  "Variable vs fixed-size sliding window": "fixed-variable-sliding-window",
  "Singly linked list creation and traversal": "singly-linked-list",
  "Doubly linked list operations": "doubly-linked-list",
  "Stack operations (push, pop, peek)": "stack-operations",
  "Queue operations (enqueue, dequeue)": "queue-operations",
  "Linked list vs array comparison": "linked-list-vs-array",
  "Monotonic increasing stack": "monotonic-increasing-stack",
  "Monotonic decreasing stack": "monotonic-decreasing-stack",
  "Next greater element problems": "next-greater-element",
  "Applications in array problems": "monotonic-stack-applications",
  "Base case and recursive step": "base-case-recursive-step",
  "Recursive vs iterative solutions": "recursive-vs-iteration",
  "Backtracking basics": "backtracking-basics",
  "N-Queens and permutation examples": "n-queens-permutations",
  "Tower of Hanoi": "tower-of-hanoi",
  "Inorder, preorder, postorder traversal": "tree-traversals",
  "Level order traversal": "level-order-traversal",
  "BST insertion, deletion, search": "bst-operations",
  "Lowest Common Ancestor in BST": "lca-in-bst",
  "Depth-first search on trees": "tree-dfs",
  "Graph representation (adjacency list, matrix)": "graph-representation",
  "Breadth-first search (BFS)": "bfs",
  "Depth-first search (DFS)": "dfs",
  "Dijkstra's shortest path algorithm": "dijkstra",
  "Union-find / disjoint set union (DSU)": "union-find-dsu",
  "Topological sort of DAG": "topological-sort",
  "Greedy choice property": "greedy-choice-property",
  "Activity selection problem": "activity-selection",
  "Interval scheduling": "interval-scheduling",
  "Huffman coding": "huffman-coding",
  "Fractional knapsack": "fractional-knapsack",
  "1D DP (Fibonacci, climbing stairs)": "1d-dp",
  "2D DP (grid problems)": "2d-dp",
  "0/1 Knapsack and unbounded knapsack": "knapsack-dp",
  "Longest Increasing Subsequence (LIS)": "lis",
  "Longest Common Subsequence (LCS)": "lcs",
  "Trie insertion, search, delete": "trie-insertion",
  "Segment tree construction and queries": "segment-tree",
  "Lazy propagation in segment tree": "lazy-propagation-segment-tree",
  "Applications of Trie (prefix matching, autocomplete)": "trie-applications",
  "Advanced greedy problems": "advanced-greedy-problems",
  "Contest-style pattern problems": "contest-pattern-problems",
  "Meet-in-the-middle technique": "meet-in-the-middle",
  "Easy problem sets (speed building)": "easy-problem-sets",
  "Medium problem sets (interview preparation)": "medium-problem-sets",
  "Hard problem sets (competitive programming)": "hard-problem-sets",
  "Timed contests and mock tests": "timed-contests"
};

/**
 * Returns the lesson slug for a given subtopic name, or undefined if none exists.
 */
export function getLessonSlugForSubtopic(subtopicName: string): string | undefined {
  return lessonSlugBySubtopicName[subtopicName];
}

// All lessons in an array for easy lookup
export const allLessons: TopicLesson[] = [
  variableDeclarationsAndScopesLesson,
  conditionalStatementsLesson,
  loopsLesson,
  functionDefinitionLesson,
  inputOutputLesson,
  vectorLesson,
  pairMapSetLesson,
  stackQueueLesson,
  unorderedContainersLesson,
  iteratorsLesson,
  arrayBuiltinsLesson,
  stringBuiltinsLesson,
  utilityFunctionsLesson,
  bigOLesson,
  timeComplexityLesson,
  spaceComplexityLesson,
  caseAnalysisLesson,
  arrayTraversalLesson,
  linearVsBinaryLesson,
  builtinSortLesson,
  binarySearchImplLesson,
  boundsLesson,
  stringInitLesson,
  stringConcatLesson,
  substringSearchLesson,
  palindromeLesson,
  stringMethodsLesson,
  hashBasicsLesson,
  freqCountingLesson,
  countingProblemsLesson,
  duplicateDetectionLesson,
  prefixSumLesson,
  rangeSumLesson,
  twoPointersLesson,
  slidingWindowLesson,
  fixedVariableWindowLesson,
  singlyLinkedListLesson,
  doublyLinkedListLesson,
  stackOpsLesson,
  queueOpsLesson,
  linkedListVsArrayLesson,
  monotonicIncreasingLesson,
  monotonicDecreasingLesson,
  nextGreaterLesson,
  arrayApplicationsLesson,
  baseCaseLesson,
  recursionVsIterationLesson,
  backtrackingLesson,
  nQueensLesson,
  towerOfHanoiLesson,
  treeTraversalsLesson,
  levelOrderLesson,
  bstLesson,
  lcaBSTLesson,
  treeDFSLesson,
  graphRepresentationLesson,
  bfsLesson,
  dfsLesson,
  dijkstraLesson,
  dsulesson,
  topologicalSortLesson,
  greedyChoiceLesson,
  activitySelectionLesson,
  intervalSchedulingLesson,
  huffmanLesson,
  fractionalKnapsackLesson,
  dp1dLesson,
  dp2dLesson,
  knapsackLesson,
  lisLesson,
  lcsLesson,
  trieInsertionLesson,
  segmentTreeLesson,
  lazyPropagationLesson,
  trieApplicationsLesson,
  advancedGreedyLesson,
  contestPatternLesson,
  meetInMiddleLesson,
  easyProblemSetsLesson,
  mediumProblemSetsLesson,
  hardProblemSetsLesson,
  timedContestsLesson,
];

