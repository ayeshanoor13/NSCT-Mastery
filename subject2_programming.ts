import type { SyllabusSubject } from '../../types/nsct';
import { docLink, ytSearch } from './helpers';

const SID = 'programming';

export const programmingSubject: SyllabusSubject = {
  id: SID,
  code: 'NSCT-02',
  name: 'Programming (C++ / Java / Python)',
  shortName: 'Programming',
  weightage: 10,
  mockQuestionCount: 10,
  description:
    'Multi-language programming mastery across C++, Java, and Python—testing memory models, OOP polymorphism, type semantics, exception propagation, collections, and output prediction.',
  focusNote:
    'Accounts for 10% of the NSCT blueprint. Questions actively compare C++ (manual pointers/RAII), Java (JVM references/checked exceptions), and Python (dynamic typing/mutable defaults).',
  topics: [
    {
      id: 'prog-01',
      subjectId: SID,
      order: 1,
      title: 'Programming Fundamentals',
      subtopics: ['Compiled vs Interpreted vs Hybrid Execution', 'Compilation Pipeline', 'Static vs Dynamic Typing', 'Scope & Lifetime'],
      studyContent: {
        summary:
          'Programming paradigms and execution pipelines explain how C++ (native machine code), Java (bytecode + JVM/JIT), and Python (bytecode + PVM interpreter) translate and execute source code.',
        definitions: [
          { term: 'Static Typing', definition: 'Variable types are checked at compile time (C++, Java), catching type mismatches before execution.' },
          { term: 'Dynamic Typing', definition: 'Type tags belong to runtime objects rather than variable names (Python); checked during execution.' },
        ],
        coreConcepts: [
          'C++ pipeline: Preprocessor -> Compiler -> Assembler -> Linker -> Native executable.',
          'Java pipeline: javac compiles .java to platform-independent .class bytecode; JVM executes via interpreter + JIT.',
          'Python pipeline: source compiles to .pyc bytecode executed by CPython VM; variables are object references.',
        ],
        advancedConcepts: [
          'Lexical (static) scoping vs lifetime: local stack variables vanish on function return; Python LEGB rule (Local, Enclosing, Global, Built-in).',
        ],
        practicalExample: {
          title: 'Comparing Type Binding Across Languages',
          description: 'Python rebinds names to objects of any type; C++ and Java fix variable types at declaration.',
          code: `# Python: x = 10; x = "NSCT" (valid)\n// Java/C++: int x = 10; x = "NSCT"; // Compile-time error`,
          language: 'python',
        },
        formulasAndDetails: [
          'Python name resolution order: L -> E -> G -> B (Local, Enclosing, Global, Built-in)',
        ],
        comparisonTable: {
          title: 'Execution & Typing Comparison: C++ vs Java vs Python',
          headers: ['Feature', 'C++', 'Java', 'Python'],
          rows: [
            ['Execution', 'Compiled to native binary', 'Bytecode on JVM + JIT', 'Bytecode on PVM'],
            ['Typing', 'Static, manifest', 'Static, manifest', 'Dynamic, strong'],
            ['Memory', 'Manual / RAII smart ptrs', 'Automatic GC', 'Ref count + cyclic GC'],
          ],
        },
        commonMisconceptions: [
          'Thinking Python is "untyped" (weakly typed); Python is dynamically AND strongly typed ("5" + 2 raises TypeError).',
        ],
        examKeyPoints: [
          'Distinguish compile-time errors (C++/Java) from runtime TypeError (Python).',
        ],
        studyOrder: {
          studyFirst: 'Compilation vs JVM vs PVM execution models',
          dependencies: 'Foundation for all Programming topics',
          memorize: 'Python LEGB scope hierarchy and C++ build stages',
          understandPractically: 'Spotting static vs dynamic type errors',
          frequentlyConfused: 'Strongly typed vs Statically typed',
          numericalPractice: 'Tracing variable shadowing across scopes',
        },
      },
      resources: [
        ytSearch('prog01-v1', SID, 'prog-01', 'C++, Java & Python Execution Models', 'CS50 (Harvard)', 'Beginner', 'compiled vs interpreted bytecode JVM C++ Python'),
        docLink('prog01-d1', SID, 'prog-01', 'Python Official Tutorial', 'Python Docs', 'Beginner', 'https://docs.python.org/3/tutorial/'),
      ],
    },
    {
      id: 'prog-02',
      subjectId: SID,
      order: 2,
      title: 'Data Types and Variables',
      subtopics: ['Primitives vs Reference Types', 'Integer Sizes & Overflow', 'Value vs Reference Semantics', 'Type Casting & Promotion'],
      studyContent: {
        summary:
          'Data types determine memory footprint, arithmetic precision, and assignment semantics (copying values vs aliasing references) in C++, Java, and Python.',
        definitions: [
          { term: 'Implicit Type Promotion', definition: 'Automatic widening conversion (e.g., int to double) without data loss risk.' },
          { term: 'Arbitrary-Precision Integer', definition: 'Python int grows dynamically beyond 64 bits until memory is exhausted, preventing integer overflow.' },
        ],
        coreConcepts: [
          'Java primitive sizes are strictly standardized (int=32-bit, long=64-bit, char=16-bit UTF-16); C++ sizes are platform-minimum guarantees.',
          'Python integers are arbitrary-precision immutable objects; Java/C++ fixed-width ints wrap or exhibit UB on signed overflow.',
          'Immutable types in Python (int, float, str, tuple) vs mutable types (list, dict, set).',
        ],
        advancedConcepts: [
          'Java Integer caching (-128 to 127): Integer a = 100, b = 100 -> a == b is true, whereas 200 == 200 on boxed Integer objects is false!',
          'C++ signed integer overflow is Undefined Behavior (UB); unsigned overflow wraps modulo 2^k.',
        ],
        practicalExample: {
          title: 'Integer Division Differences',
          description: 'C++/Java 5 / 2 yields 2; Python 5 / 2 yields 2.5 while 5 // 2 yields 2 (floor division toward -infinity!).',
          code: `// C++ & Java: 5 / 2 == 2, -5 / 2 == -2 (truncates toward 0)\n# Python:     5 / 2 == 2.5, -5 // 2 == -3 (floors toward -inf)`,
          language: 'python',
        },
        formulasAndDetails: [
          'Java int range: -2,147,483,648 to +2,147,483,647 (-2^31 to 2^31 - 1)',
          'Java byte range: -128 to +127',
        ],
        commonMisconceptions: [
          'Assuming -5 // 2 in Python equals -2; Python floor division gives -3.',
        ],
        examKeyPoints: [
          'Compare / and % on negative operands between C++/Java and Python.',
        ],
        studyOrder: {
          studyFirst: 'Primitive sizes and value vs reference semantics',
          dependencies: 'Feeds into Operators, Arrays, and Memory Management',
          memorize: 'Java primitive bit widths and Python negative floor division rule',
          understandPractically: 'Tracing mutable vs immutable assignments',
          frequentlyConfused: 'Java == (reference equality on objects) vs .equals() (value equality)',
          numericalPractice: 'Overflow wrap-around and mixed-type promotion results',
        },
      },
      resources: [
        ytSearch('prog02-v1', SID, 'prog-02', 'Data Types & Type Casting in C++/Java/Python', 'Corey Schafer', 'Beginner', 'C++ Java Python data types casting integer division'),
        docLink('prog02-d1', SID, 'prog-02', 'Java Primitive Data Types', 'Oracle Java Docs', 'Beginner', 'https://docs.oracle.com/javase/tutorial/java/nutsandbolts/datatypes.html'),
      ],
    },
    {
      id: 'prog-03',
      subjectId: SID,
      order: 3,
      title: 'Operators and Expressions',
      subtopics: ['Precedence & Associativity', 'Short-Circuit Logic', 'Bitwise Operators', 'Chained Comparisons'],
      studyContent: {
        summary:
          'Operator precedence, associativity, and short-circuit evaluation determine the exact order and side effects of complex expressions.',
        definitions: [
          { term: 'Short-Circuit Evaluation', definition: 'In A && B (or A and B), if A is false, B is never evaluated; in A || B, if A is true, B is skipped.' },
          { term: 'Associativity', definition: 'Direction (left-to-right or right-to-left) in which operators of equal precedence bind.' },
        ],
        coreConcepts: [
          'Assignment operators (=, +=) are right-associative; arithmetic (+, *, /) and relational (<, ==) are left-associative.',
          'Python supports chained comparisons: 1 < x < 5 means (1 < x) and (x < 5), whereas in C++/Java (1 < x < 5) evaluates (1 < x) -> 0 or 1, then compares 0/1 < 5!',
          'Bitwise operators (&, |, ^, ~, <<, >>) operate bit-by-bit; logical operators (&&, ||, !) operate on boolean truth.',
        ],
        advancedConcepts: [
          'C++ sequence points / unsequenced modifications: i = i++ + ++i is Undefined Behavior in C++, whereas Java evaluates operands strictly left-to-right.',
          'Python "and"/"or" return the last evaluated operand value rather than strictly True/False.',
        ],
        practicalExample: {
          title: 'Chained Comparison Trap (C++ vs Python)',
          description: 'For x = 10: Python (1 < 10 < 5) is False; C++ (1 < 10 < 5) evaluates (1 < 10)=1, then (1 < 5)=1 (true)!',
          code: `int x = 10;\ncout << (1 < x < 5); // C++ prints 1 (true) because (1 < 10) is 1, and 1 < 5 is 1!`,
          language: 'cpp',
        },
        formulasAndDetails: [
          'XOR swap / toggle: x ^ x = 0, x ^ 0 = x',
          'Even/odd check: (n & 1) == 1 means odd',
          'Power of 2 check (n > 0): (n & (n - 1)) == 0',
        ],
        commonMisconceptions: [
          'Confusing bitwise & with logical && (bitwise & does NOT short-circuit!).',
        ],
        examKeyPoints: [
          'Remember Python returns operand values from `and`/`or`: `"" or "fallback"` evaluates to `"fallback"`.',
        ],
        studyOrder: {
          studyFirst: 'Precedence hierarchy and short-circuit side effects',
          dependencies: 'Used in Control Structures and Bit Manipulation',
          memorize: 'Bitwise tricks: (n & (n-1)) == 0, precedence: ! > arithmetic > relational > == > & > ^ > | > && > || > =',
          understandPractically: 'Evaluating side effects like ++i inside && / ||',
          frequentlyConfused: 'C++ chained relational bugs vs Python chained relational semantics',
          numericalPractice: 'Bitwise shift & mask output questions',
        },
      },
      resources: [
        ytSearch('prog03-v1', SID, 'prog-03', 'Operator Precedence & Bitwise Operators', 'Neso Academy', 'Intermediate', 'C++ operator precedence associativity bitwise'),
        docLink('prog03-d1', SID, 'prog-03', 'C++ Operator Precedence Table', 'cppreference', 'Intermediate', 'https://en.cppreference.com/w/cpp/language/operator_precedence'),
      ],
    },
    {
      id: 'prog-04',
      subjectId: SID,
      order: 4,
      title: 'Control Structures',
      subtopics: ['if-else & Dangling Else', 'switch-case Fallthrough', 'for / while / do-while / for-else', 'break & continue'],
      studyContent: {
        summary:
          'Control structures manage conditional branching and iteration, with subtle cross-language nuances such as C++/Java switch fallthrough, Python for-else, and dangling else binding.',
        definitions: [
          { term: 'Switch Fallthrough', definition: 'In C++ and Java switch blocks, omitting break causes execution to continue into subsequent case bodies.' },
          { term: 'Python Loop-else', definition: 'An optional else block after for/while that executes ONLY if the loop terminated normally without hitting break.' },
        ],
        coreConcepts: [
          'Dangling else rule: an else always binds to the nearest unmatched preceding if.',
          'Java switch requires int/char/String/enum (no float/double); Python 3.10+ uses structural match-case without implicit fallthrough.',
          'continue in a for-loop jumps to the update step (i++), whereas in a while-loop if the update is at the bottom, continue can cause an infinite loop!',
        ],
        advancedConcepts: [
          'Modifying a collection while iterating over it triggers ConcurrentModificationException in Java or skipped elements in Python.',
        ],
        practicalExample: {
          title: 'Python for-else Search Idiom',
          description: 'The else clause runs only when no break occurred during search.',
          code: `for x in [2, 4, 6]:\n    if x == 5:\n        print("Found")\n        break\nelse:\n    print("Not found")  # Prints "Not found"`,
          language: 'python',
        },
        formulasAndDetails: [
          'do-while executes body >= 1 time; while executes body >= 0 times',
        ],
        commonMisconceptions: [
          'Thinking Python’s for-else runs when the loop body fails to execute or when break is triggered.',
        ],
        examKeyPoints: [
          'Always trace switch cases until a break or closing brace is encountered.',
        ],
        studyOrder: {
          studyFirst: 'if-else binding, switch fallthrough, loop variants',
          dependencies: 'Connects Flow Control to Functions & Loops',
          memorize: 'Python loop-else trigger condition (no break)',
          understandPractically: 'Tracing continue inside while vs for loops',
          frequentlyConfused: 'Python for-else vs if-else',
          numericalPractice: 'Tracing nested loops with labeled breaks/continues',
        },
      },
      resources: [
        ytSearch('prog04-v1', SID, 'prog-04', 'Control Structures in C++, Java & Python', 'Programming with Mosh', 'Beginner', 'control flow switch fallthrough python for else'),
        docLink('prog04-d1', SID, 'prog-04', 'Python More Control Flow Tools', 'Python Docs', 'Beginner', 'https://docs.python.org/3/tutorial/controlflow.html'),
      ],
    },
    {
      id: 'prog-05',
      subjectId: SID,
      order: 5,
      title: 'Functions and Methods',
      subtopics: ['Pass-by-Value vs Pass-by-Reference vs Pass-by-Object-Reference', 'Overloading vs Default Arguments', 'Mutable Default Argument Trap', 'Lambda & Higher-Order Functions'],
      studyContent: {
        summary:
          'Parameter passing semantics and function dispatch rules are among the most frequently tested NSCT programming questions across C++, Java, and Python.',
        definitions: [
          { term: 'Pass-by-Value (Java)', definition: 'Java ALWAYS passes copies of values—for objects, it copies the reference value, so reassigning the parameter does not rebind the caller’s variable.' },
          { term: 'Pass-by-Reference (C++ &)', definition: 'C++ reference parameters (int& x) alias the caller’s exact memory variable, allowing direct rebinding.' },
        ],
        coreConcepts: [
          'C++ supports both pass-by-value and pass-by-reference (&) as well as function overloading by parameter signature.',
          'Java is strictly pass-by-value (even for object references) and supports method overloading.',
          'Python uses pass-by-object-reference (call-by-sharing): mutating a passed list affects caller, rebinding parameter does not.',
        ],
        advancedConcepts: [
          'Python mutable default argument trap: `def f(a, lst=[]):` creates ONE shared list at function definition time, not per call! Always use `lst=None`.',
          'Static variables inside C++ functions retain state across calls.',
        ],
        practicalExample: {
          title: 'Python Mutable Default Argument Trap',
          description: 'Calling add_item(1) then add_item(2) returns [1] then [1, 2] because the default list is shared across invocations.',
          code: `def add_item(val, box=[]):\n    box.append(val)\n    return box\nprint(add_item(1)) # [1]\nprint(add_item(2)) # [1, 2]`,
          language: 'python',
        },
        formulasAndDetails: [
          'Function overloading differentiates by parameter types/arity, NEVER by return type alone.',
        ],
        commonMisconceptions: [
          'Saying Java passes objects by reference (false: Java passes object references by value!).',
        ],
        examKeyPoints: [
          'Check whether a function mutates an object’s internal field/elements vs reassigns the parameter variable itself.',
        ],
        studyOrder: {
          studyFirst: 'Parameter passing across C++, Java, and Python',
          dependencies: 'Essential for Recursion, OOP Methods, and Memory Concepts',
          memorize: 'Java is strictly pass-by-value; Python mutable default pitfall',
          understandPractically: 'Tracing swap(a, b) functions in C++, Java, and Python',
          frequentlyConfused: 'Mutating object state vs Rebinding parameter reference',
          numericalPractice: 'Tracing static locals and recursive return values',
        },
      },
      resources: [
        ytSearch('prog05-v1', SID, 'prog-05', 'Pass by Value vs Reference in C++/Java/Python', 'Corey Schafer', 'Intermediate', 'pass by value vs reference Java C++ Python'),
        docLink('prog05-d1', SID, 'prog-05', 'Passing Information to a Method in Java', 'Oracle Java Docs', 'Beginner', 'https://docs.oracle.com/javase/tutorial/java/javaOO/arguments.html'),
      ],
    },
    {
      id: 'prog-06',
      subjectId: SID,
      order: 6,
      title: 'Input and Output Handling',
      subtopics: ['Standard Streams (cin/cout, Scanner, input)', 'Buffered I/O & Fast I/O', 'File Streams & Context Managers', 'Formatting & Parsing'],
      studyContent: {
        summary:
          'I/O handling involves stream buffering, token vs line parsing pitfalls, and deterministic file resource closure.',
        definitions: [
          { term: 'Buffered I/O', definition: 'Batching characters in memory before system calls to reduce expensive OS kernel context switches.' },
          { term: 'Context Manager (with)', definition: 'Python construct guaranteeing deterministic resource cleanup (__exit__) even when exceptions occur.' },
        ],
        coreConcepts: [
          'C++ cin >> vs getline() newline trap: cin >> leaves trailing "\\n" in buffer, causing immediate empty getline() unless cin.ignore() is used.',
          'Java Scanner.nextInt() followed by nextLine() exhibits the exact same trailing newline pitfall.',
          'Python input() always returns a string (str); explicit int() or float() conversion is required.',
        ],
        advancedConcepts: [
          'Java try-with-resources (AutoCloseable) and C++ RAII fstream automatically close file handles on scope exit.',
        ],
        practicalExample: {
          title: 'Safe Resource Cleanup in Python & Java',
          description: 'Using context managers prevents file descriptor leaks.',
          code: `with open("data.txt", "r", encoding="utf-8") as f:\n    lines = f.read().splitlines()`,
          language: 'python',
        },
        formulasAndDetails: [
          'C++ fast I/O: ios::sync_with_stdio(false); cin.tie(nullptr);',
        ],
        commonMisconceptions: [
          'Expecting Python input() to automatically return integers when numeric digits are entered.',
        ],
        examKeyPoints: [
          'Spot trailing newline bugs between token reads (>> / nextInt) and line reads (getline / nextLine).',
        ],
        studyOrder: {
          studyFirst: 'Stream buffering and token vs line input',
          dependencies: 'Used in Strings and Exception Handling',
          memorize: 'Python input() returns str; RAII / try-with-resources / with',
          understandPractically: 'Fixing newline buffer residue bugs',
          frequentlyConfused: 'BufferedReader vs Scanner in Java',
          numericalPractice: 'File pointer seek offsets and read counts',
        },
      },
      resources: [
        ytSearch('prog06-v1', SID, 'prog-06', 'File I/O & Streams in Python, Java & C++', 'Corey Schafer', 'Beginner', 'Corey Schafer python file objects context manager'),
        docLink('prog06-d1', SID, 'prog-06', 'Python Input and Output', 'Python Docs', 'Beginner', 'https://docs.python.org/3/tutorial/inputoutput.html'),
      ],
    },
    {
      id: 'prog-07',
      subjectId: SID,
      order: 7,
      title: 'Strings and Text Processing',
      subtopics: ['Immutability & String Pools', 'Slicing & Indexing', 'C-Strings vs std::string', 'StringBuilder Complexity'],
      studyContent: {
        summary:
          'String representation differs fundamentally across C++ (mutable std::string / null-terminated char[]), Java (immutable UTF-16 String + pool), and Python (immutable Unicode str).',
        definitions: [
          { term: 'String Interning / Pool', definition: 'Storing only one copy of each distinct literal string value in a pool for memory sharing.' },
          { term: 'Null Terminator (\\0)', definition: 'Zero byte marking the end of a C-style character array.' },
        ],
        coreConcepts: [
          'Java String and Python str are immutable: s.replace() returns a NEW string without modifying s in place.',
          'Repeated concatenation `s += ch` in a loop takes O(n^2) in Java/Python unless StringBuilder or "".join() (O(n)) is used.',
          'Python slicing s[start:stop:step] supports negative indices (s[::-1] reverses a string).',
        ],
        advancedConcepts: [
          'Java literal `String a = "abc"; String b = "abc";` shares the pool (a == b true), whereas `new String("abc")` allocates a distinct heap object (a == b false; a.equals(b) true).',
        ],
        practicalExample: {
          title: 'Java String Pool vs Heap Allocation',
          description: 'Comparing == vs .equals() on Java Strings.',
          code: `String s1 = "NSCT";\nString s2 = "NSCT";\nString s3 = new String("NSCT");\n// s1 == s2 is true; s1 == s3 is false; s1.equals(s3) is true`,
          language: 'java',
        },
        formulasAndDetails: [
          'C-string of length L requires at least L + 1 bytes (for \\0)',
          'Python slice s[a:b] includes index a and excludes index b',
        ],
        commonMisconceptions: [
          'Thinking `s.toUpperCase()` mutates `s` in Java or Python.',
        ],
        examKeyPoints: [
          'In C++, std::string IS mutable (s[0] = \'A\' works); in Java and Python, strings are immutable.',
        ],
        studyOrder: {
          studyFirst: 'String immutability and indexing/slicing',
          dependencies: 'Feeds into DSA String Algorithms & Web Text Processing',
          memorize: 'Java == vs .equals(); O(n^2) loop concatenation vs StringBuilder/join',
          understandPractically: 'Tracing negative Python slices and Java pool checks',
          frequentlyConfused: 'C++ mutable std::string vs Java/Python immutable strings',
          numericalPractice: 'Slice index ranges and substring lengths',
        },
      },
      resources: [
        ytSearch('prog07-v1', SID, 'prog-07', 'Strings, Immutability & StringBuilder', 'Abdul Bari', 'Intermediate', 'Java String pool vs StringBuilder Python string slicing'),
        docLink('prog07-d1', SID, 'prog-07', 'Java String Documentation', 'Oracle Java Docs', 'Beginner', 'https://docs.oracle.com/javase/8/docs/api/java/lang/String.html'),
      ],
    },
    {
      id: 'prog-08',
      subjectId: SID,
      order: 8,
      title: 'Arrays and Collections',
      subtopics: ['Fixed Arrays vs Dynamic Lists/Vectors', 'Hash Maps & Sets', 'Shallow vs Deep Copy', 'Iterators & Hashing Rules'],
      studyContent: {
        summary:
          'Arrays and standard collections (C++ STL vector/map/unordered_map, Java ArrayList/HashMap/HashSet, Python list/tuple/dict/set) underpin efficient data handling.',
        definitions: [
          { term: 'Shallow Copy', definition: 'Copies the outer container references so nested mutable elements remain shared between original and copy.' },
          { term: 'Hashable Key', definition: 'An immutable object with consistent __hash__/hashCode and __eq__/equals so dictionary/set lookups remain valid.' },
        ],
        coreConcepts: [
          'Contiguous arrays support O(1) random access via base + i * sizeof(T), but O(n) mid-insertion.',
          'Dynamic arrays (vector, ArrayList, Python list) double capacity on overflow, achieving O(1) amortized append.',
          'Python list aliasing: `b = a` binds the same list; `b = a[:]` makes a shallow copy; `copy.deepcopy(a)` copies nested lists.',
        ],
        advancedConcepts: [
          'In Python, lists and dicts cannot be dict keys or set elements (unhashable); tuples of immutables CAN be dict keys.',
          'Java generics are invariant (`List<Dog>` is NOT a subtype of `List<Animal>`), whereas Java arrays are covariant.',
        ],
        practicalExample: {
          title: 'Shallow Copy Aliasing Bug in Python',
          description: '[[0]*3]*3 creates 3 references to the SAME inner list!',
          code: `grid = [[0] * 3] * 3\ngrid[0][1] = 9\nprint(grid) # [[0, 9, 0], [0, 9, 0], [0, 9, 0]]!`,
          language: 'python',
        },
        formulasAndDetails: [
          '2D row-major address: Base + ((r * numCols) + c) * elemSize',
        ],
        commonMisconceptions: [
          'Using `[[0]*n]*m` in Python instead of `[[0]*n for _ in range(m)]`.',
        ],
        examKeyPoints: [
          'Trace shallow-copy nested mutations carefully in Python and Java.',
        ],
        studyOrder: {
          studyFirst: 'Static arrays vs dynamic lists and hash maps',
          dependencies: 'Directly connects to DSA Linear Structures & Hashing',
          memorize: 'Row-major indexing formula and amortized O(1) dynamic array push',
          understandPractically: 'Spotting aliasing bugs in 2D arrays and copies',
          frequentlyConfused: 'Shallow copy vs Deep copy; Python tuple vs list mutability',
          numericalPractice: 'Memory address offset calculations for 2D arrays',
        },
      },
      resources: [
        ytSearch('prog08-v1', SID, 'prog-08', 'Arrays, Vectors, ArrayLists & Dictionaries', 'freeCodeCamp', 'Intermediate', 'C++ STL vector map Java ArrayList HashMap Python dict'),
        docLink('prog08-d1', SID, 'prog-08', 'Python Data Structures Docs', 'Python Docs', 'Beginner', 'https://docs.python.org/3/tutorial/datastructures.html'),
      ],
    },
    {
      id: 'prog-09',
      subjectId: SID,
      order: 9,
      title: 'Object-Oriented Programming',
      subtopics: ['Encapsulation & Access Modifiers', 'Inheritance & Constructors', 'Runtime Polymorphism (virtual / override)', 'Abstraction & Interfaces'],
      studyContent: {
        summary:
          'Object-Oriented Programming models systems using encapsulated state, inheritance hierarchies, interfaces, and dynamic dispatch—with key syntactic differences across C++, Java, and Python.',
        definitions: [
          { term: 'Runtime Polymorphism (Dynamic Dispatch)', definition: 'Resolving an overridden method call at runtime based on the actual object type rather than the reference/pointer type.' },
          { term: 'Abstract Class vs Interface', definition: 'Abstract classes can hold state and partial implementation; interfaces define pure behavioral contracts (supporting multiple inheritance of type).' },
        ],
        coreConcepts: [
          'Four pillars: Encapsulation, Abstraction, Inheritance, Polymorphism.',
          'Compile-time polymorphism (method overloading, operator overloading in C++/Python) vs Runtime polymorphism (method overriding).',
          'CRITICAL C++ vs Java difference: In Java, non-static non-private methods are virtual by default. In C++, methods are non-virtual unless marked `virtual`!',
          'Diamond problem: C++ uses `virtual` inheritance; Java solves it via interfaces; Python uses C3 Linearization Method Resolution Order (MRO).',
        ],
        advancedConcepts: [
          'Virtual destructors in C++: deleting a derived object through a base pointer without a `virtual ~Base()` causes Undefined Behavior / resource leak.',
          'Object slicing in C++ when passing derived objects by value to a base parameter.',
        ],
        practicalExample: {
          title: 'C++ Non-Virtual vs Virtual Dispatch',
          description: 'Without `virtual`, Base* ptr = new Derived() calls Base::show()!',
          code: `class Base { public: void show() { cout << "B"; } virtual void vshow() { cout << "B"; } };\nclass Derived : public Base { public: void show() { cout << "D"; } void vshow() override { cout << "D"; } };\nBase* p = new Derived();\np->show();  // Prints B (static binding)\np->vshow(); // Prints D (dynamic dispatch)`,
          language: 'cpp',
        },
        formulasAndDetails: [
          'Constructor order: Base constructor runs BEFORE Derived constructor; Destructor order is reverse (Derived -> Base).',
        ],
        comparisonTable: {
          title: 'OOP Semantics Across C++, Java, and Python',
          headers: ['Concept', 'C++', 'Java', 'Python'],
          rows: [
            ['Default method dispatch', 'Static (needs virtual)', 'Dynamic (virtual by default)', 'Dynamic'],
            ['Multiple class inheritance', 'Yes (virtual base resolves diamond)', 'No (single class + multiple interfaces)', 'Yes (C3 MRO)'],
            ['Access control', 'public/protected/private', 'public/protected/package/private', 'Convention (_ / __ name mangling)'],
          ],
        },
        commonMisconceptions: [
          'Assuming C++ methods automatically override dynamically without the `virtual` keyword.',
          'Thinking private methods can be overridden polymorphically.',
        ],
        examKeyPoints: [
          'Always check whether `virtual` is present in C++ polymorphism output questions, and remember Base constructor executes first!',
        ],
        studyOrder: {
          studyFirst: 'Four OOP pillars and constructor/destructor chaining',
          dependencies: 'Supports Software Design Patterns & Frameworks',
          memorize: 'C++ virtual vs non-virtual dispatch; constructor/destructor order; MRO',
          understandPractically: 'Tracing Base ref = new Derived() output in C++ vs Java',
          frequentlyConfused: 'Overloading (compile-time, different params) vs Overriding (runtime, same signature)',
          numericalPractice: 'Tracing multi-level inheritance output order',
        },
      },
      resources: [
        ytSearch('prog09-v1', SID, 'prog-09', 'OOP Polymorphism & Virtual Functions', 'Jenny\'s Lectures CS IT', 'Intermediate', 'C++ virtual function polymorphism Java OOP'),
        docLink('prog09-d1', SID, 'prog-09', 'Object-Oriented Concepts in Java', 'Oracle Java Docs', 'Beginner', 'https://docs.oracle.com/javase/tutorial/java/concepts/'),
      ],
    },
    {
      id: 'prog-10',
      subjectId: SID,
      order: 10,
      title: 'Memory Management Concepts',
      subtopics: ['Stack vs Heap Allocation', 'Pointers & References', 'Memory Leaks & Dangling Pointers', 'Garbage Collection & Smart Pointers'],
      studyContent: {
        summary:
          'Understanding stack frames, heap allocation, pointers, RAII smart pointers, and garbage collection prevents leaks, dangling references, and stack overflows.',
        definitions: [
          { term: 'Stack Frame', definition: 'LIFO memory region storing local variables, parameters, and return address for an active function call.' },
          { term: 'Dangling Pointer', definition: 'A pointer still referencing heap/stack memory that has already been freed or gone out of scope.' },
          { term: 'RAII', definition: 'Resource Acquisition Is Initialization: tying resource lifetime (memory, locks, files) to stack-allocated object scope (unique_ptr, shared_ptr).' },
        ],
        coreConcepts: [
          'Stack allocation is fast (pointer bump) and deterministic on function exit, but size-limited (risk of StackOverflow on deep recursion).',
          'Heap allocation supports dynamic lifetimes across scopes, managed manually in C++ (new/delete or smart pointers) or by GC in Java/Python.',
          'Pointer vs Reference (C++): pointers can be null and reassigned; references must be initialized and cannot be rebound.',
        ],
        advancedConcepts: [
          'Reference counting (CPython) cannot reclaim cyclic references alone—Python pairs refcounting with a cyclic garbage collector.',
          'std::unique_ptr enforces exclusive ownership; std::shared_ptr uses atomic reference counting (use weak_ptr to break cycles).',
        ],
        practicalExample: {
          title: 'Dangling Pointer from Returning Local Address',
          description: 'Returning &x where x is a local variable causes Undefined Behavior once the stack frame pops.',
          code: `int* badFunc() {\n  int x = 42; // Stack-allocated\n  return &x;  // Dangling pointer after return!\n}`,
          language: 'cpp',
        },
        formulasAndDetails: [
          'Pointer arithmetic: ptr + k advances by k * sizeof(*ptr) bytes',
        ],
        commonMisconceptions: [
          'Thinking Java cannot have memory leaks; holding unused references in static collections still leaks heap memory!',
        ],
        examKeyPoints: [
          'Know pointer arithmetic scaling by sizeof(type) and why reference counting alone fails on reference cycles.',
        ],
        studyOrder: {
          studyFirst: 'Stack vs Heap memory layout and pointer basics',
          dependencies: 'Supports OS Memory Management & DSA Linked Structures',
          memorize: 'Pointer arithmetic scaling; unique_ptr vs shared_ptr vs weak_ptr',
          understandPractically: 'Tracing pointer dereferencing (*p) and address-of (&x)',
          frequentlyConfused: 'Memory leak (lost pointer, unfreed) vs Dangling pointer (freed memory, retained pointer)',
          numericalPractice: 'Pointer address arithmetic and sizeof(struct) padding',
        },
      },
      resources: [
        ytSearch('prog10-v1', SID, 'prog-10', 'Stack vs Heap, Pointers & Smart Pointers', 'Neso Academy', 'Intermediate', 'stack vs heap memory pointers C++ smart pointers'),
        docLink('prog10-d1', SID, 'prog-10', 'C++ Smart Pointers Reference', 'cppreference', 'Intermediate', 'https://en.cppreference.com/w/cpp/memory'),
      ],
    },
    {
      id: 'prog-11',
      subjectId: SID,
      order: 11,
      title: 'Exception and Error Handling',
      subtopics: ['try-catch-finally / try-except-else-finally', 'Checked vs Unchecked Exceptions', 'Stack Unwinding & RAII', 'Exception Hierarchy'],
      studyContent: {
        summary:
          'Structured exception handling separates normal logic from error recovery, guaranteeing cleanup via finally blocks or RAII destructors as the call stack unwinds.',
        definitions: [
          { term: 'Checked Exception (Java)', definition: 'Compile-time enforced exceptions (e.g., IOException, SQLException) that must be caught or declared in `throws`.' },
          { term: 'Unchecked Exception', definition: 'Runtime exceptions/errors (NullPointerException, ArithmeticException) not forced to be declared by the compiler.' },
        ],
        coreConcepts: [
          'Catch blocks must be ordered from MOST specific subclass to MOST general superclass (catching Exception before IOException causes a compile error in Java).',
          'finally executes whether an exception was thrown, caught, or even when try/catch executes a `return` statement!',
          'Python try-except-else-finally: `else` executes only when NO exception occurred in `try`; `finally` always executes.',
        ],
        advancedConcepts: [
          'If a `finally` block itself executes a `return`, it overrides any pending return value or exception from `try`/`catch` (an anti-pattern tested in tricky output questions).',
          'C++ stack unwinding destroys local stack objects in reverse order; throwing from a destructor during unwinding calls std::terminate().',
        ],
        practicalExample: {
          title: 'Execution Order of try-catch-finally with Return',
          description: 'finally runs BEFORE the method actually returns to the caller.',
          code: `try { return 1; }\nfinally { System.out.print("F"); }\n// Prints "F" before returning 1`,
          language: 'java',
        },
        formulasAndDetails: [
          'Exception match order: Specific Subclass -> General Base Class -> finally',
        ],
        commonMisconceptions: [
          'Believing a `return` inside `try` skips the `finally` block.',
        ],
        examKeyPoints: [
          'Trace try-except-else-finally carefully and watch for specific-before-general catch ordering.',
        ],
        studyOrder: {
          studyFirst: 'try-catch-finally flow and exception inheritance',
          dependencies: 'Used in File I/O and Web Backend error handling',
          memorize: 'Java checked vs unchecked; Python try-except-else-finally sequence',
          understandPractically: 'Tracing exact print output when return sits inside try',
          frequentlyConfused: 'throw vs throws in Java; Python else vs finally',
          numericalPractice: 'Tracing nested try-catch stack unwinding',
        },
      },
      resources: [
        ytSearch('prog11-v1', SID, 'prog-11', 'Exception Handling in Java & Python', 'Corey Schafer', 'Intermediate', 'Java checked unchecked exceptions finally Python try except else'),
        docLink('prog11-d1', SID, 'prog-11', 'Python Errors and Exceptions', 'Python Docs', 'Beginner', 'https://docs.python.org/3/tutorial/errors.html'),
      ],
    },
    {
      id: 'prog-12',
      subjectId: SID,
      order: 12,
      title: 'Modules, Packages and Libraries',
      subtopics: ['Namespaces & Encapsulation', 'Header Files vs Packages', 'Dependency Management', '__name__ == "__main__"'],
      studyContent: {
        summary:
          'Modularization organizes large codebases into reusable namespaces, packages, and compiled units while preventing symbol collisions.',
        definitions: [
          { term: 'Namespace', definition: 'A declarative region providing scope to identifiers to prevent naming collisions across libraries.' },
          { term: 'Include Guard', definition: 'Preprocessor directives (#ifndef / #pragma once) preventing multiple inclusion of a C++ header in one translation unit.' },
        ],
        coreConcepts: [
          'C++ headers (.h/.hpp) declare interfaces while .cpp files define implementations; header guards prevent redefinition errors.',
          'Java packages map directly to directory hierarchies and control package-private visibility.',
          'Python modules execute top-level statements once on first import; `if __name__ == "__main__":` guards script entry points from running on import.',
        ],
        advancedConcepts: [
          'Circular imports fail when two modules require top-level symbols from each other before initialization finishes.',
        ],
        practicalExample: {
          title: 'Python Module Entry Guard',
          description: 'Allows a module to be both imported safely and run standalone.',
          code: `def solve(): return 42\nif __name__ == "__main__":\n    print(solve())`,
          language: 'python',
        },
        formulasAndDetails: [
          'C++ ODR (One Definition Rule): declarations can repeat across files, definitions must appear once.',
        ],
        commonMisconceptions: [
          'Using `using namespace std;` in C++ header files, which pollutes the global namespace of every file including that header.',
        ],
        examKeyPoints: [
          'Know what `__name__` evaluates to when a Python file is run directly (`"__main__"`) vs imported (`module_name`).',
        ],
        studyOrder: {
          studyFirst: 'Namespaces, packages, and import execution semantics',
          dependencies: 'Supports Software Architecture & Web Frameworks',
          memorize: 'Python __name__ == "__main__" behavior; C++ include guards',
          understandPractically: 'Resolving symbol visibility across packages',
          frequentlyConfused: 'Declaration vs Definition in C++; Package vs Module in Python',
          numericalPractice: 'Tracing import side-effect execution counts',
        },
      },
      resources: [
        ytSearch('prog12-v1', SID, 'prog-12', 'Modules, Packages & Namespaces', 'Corey Schafer', 'Beginner', 'Python modules packages __name__ __main__ C++ headers'),
        docLink('prog12-d1', SID, 'prog-12', 'Python Modules Documentation', 'Python Docs', 'Beginner', 'https://docs.python.org/3/tutorial/modules.html'),
      ],
    },
    {
      id: 'prog-13',
      subjectId: SID,
      order: 13,
      title: 'Advanced Programming Concepts',
      subtopics: ['Generics & Templates', 'Closures & Lambdas', 'Generators & Iterators', 'Decorators & Reflection Basics'],
      studyContent: {
        summary:
          'Modern programming languages provide type-safe generic abstraction, lazy iteration via generators, and lexical closures for functional composition.',
        definitions: [
          { term: 'Closure', definition: 'A nested function that captures and retains access to variables from its enclosing lexical scope even after the outer function returns.' },
          { term: 'Generator (yield)', definition: 'A lazy iterator function that suspends execution on `yield` and resumes state on next(), using O(1) memory.' },
        ],
        coreConcepts: [
          'C++ templates generate specialized machine code per type at compile time (zero-overhead abstraction); Java generics use Type Erasure at runtime.',
          'Python generators produce values lazily rather than materializing entire lists in memory.',
          'Late-binding closure trap in loops: lambdas inside a loop capture the loop variable by reference unless bound via default arg.',
        ],
        advancedConcepts: [
          'Java Streams and Python comprehensions/generators chain map/filter/reduce pipelines lazily.',
        ],
        practicalExample: {
          title: 'Python Generator vs List Memory',
          description: 'Generator expression `(x*x for x in range(10**7))` uses O(1) memory; list comprehension allocates millions of ints.',
          code: `def countdown(n):\n    while n > 0:\n        yield n\n        n -= 1`,
          language: 'python',
        },
        formulasAndDetails: [
          'Java Type Erasure: List<Integer> and List<String> share the exact same raw runtime class List.',
        ],
        commonMisconceptions: [
          'Assuming Java `instanceof List<String>` works at runtime (disallowed due to type erasure).',
        ],
        examKeyPoints: [
          'Contrast C++ compile-time template instantiation with Java type erasure, and trace generator `next()` calls.',
        ],
        studyOrder: {
          studyFirst: 'Closures, lambdas, and lazy generators',
          dependencies: 'Connects to Advanced JavaScript Closures & Python AI Pipelines',
          memorize: 'Java type erasure vs C++ template instantiation',
          understandPractically: 'Tracing closure variable capture and yield suspension',
          frequentlyConfused: 'Iterator vs Generator; C++ Template vs Java Generic',
          numericalPractice: 'Tracing generator state across consecutive next() calls',
        },
      },
      resources: [
        ytSearch('prog13-v1', SID, 'prog-13', 'Closures, Generators & Generics', 'Corey Schafer', 'Advanced', 'Corey Schafer generators closures decorators Python'),
        docLink('prog13-d1', SID, 'prog-13', 'Java Generics & Type Erasure', 'Oracle Java Docs', 'Advanced', 'https://docs.oracle.com/javase/tutorial/java/generics/erasure.html'),
      ],
    },
    {
      id: 'prog-14',
      subjectId: SID,
      order: 14,
      title: 'Concurrency and Parallelism (Introductory)',
      subtopics: ['Concurrency vs Parallelism', 'Threads & Race Conditions', 'Locks & Thread Safety', 'Python GIL & Async Tasks'],
      studyContent: {
        summary:
          'Concurrent programs structure multiple overlapping tasks, while parallel programs execute multiple computations simultaneously on multi-core hardware.',
        definitions: [
          { term: 'Concurrency', definition: 'Composing and interleaving multiple tasks over overlapping time periods (possible even on 1 core).' },
          { term: 'Parallelism', definition: 'Simultaneous physical execution of multiple computations across multiple CPU cores.' },
          { term: 'Race Condition', definition: 'Correctness depends on unpredictable thread scheduling order when accessing shared mutable state without synchronization.' },
        ],
        coreConcepts: [
          'Operations like `count++` are NOT atomic—they decompose into Load -> Increment -> Store, risking lost updates under concurrent threads.',
          'Synchronization primitives: Java `synchronized` / ReentrantLock, C++ `std::mutex` + `std::lock_guard`, Python `threading.Lock`.',
          'CPython Global Interpreter Lock (GIL): serializes Python bytecode execution across threads in one process (use `multiprocessing` for CPU-bound parallelism, `threading`/`asyncio` for I/O-bound concurrency).',
        ],
        advancedConcepts: [
          'Deadlock risk when two threads acquire two locks in opposite orders (Lock A then B vs Lock B then A).',
        ],
        practicalExample: {
          title: 'Why count++ Needs Synchronization',
          description: 'Two threads each running count++ 1000 times can yield < 2000 due to interleaved Load-Add-Store.',
          code: `// Thread 1 reads 5 -> adds 1 -> writes 6\n// Thread 2 reads 5 (before T1 writes!) -> adds 1 -> writes 6 (lost update!)`,
          language: 'pseudocode',
        },
        formulasAndDetails: [
          'CPU-bound Python -> multiprocessing; I/O-bound Python -> asyncio / threading',
        ],
        commonMisconceptions: [
          'Thinking multithreading in standard Python speeds up CPU-bound loops (blocked by the GIL).',
        ],
        examKeyPoints: [
          'Clearly distinguish concurrency vs parallelism and know why CPython threads cannot parallelize CPU-bound work.',
        ],
        studyOrder: {
          studyFirst: 'Concurrency vs Parallelism and non-atomic read-modify-write',
          dependencies: 'Directly connects to OS Threads, Synchronization & Deadlocks',
          memorize: 'CPython GIL implication (I/O vs CPU bound)',
          understandPractically: 'Interleaving two threads on a shared counter',
          frequentlyConfused: 'Concurrency (structure) vs Parallelism (execution); Process vs Thread',
          numericalPractice: 'Min/Max possible final counter values under thread interleavings',
        },
      },
      resources: [
        ytSearch('prog14-v1', SID, 'prog-14', 'Concurrency vs Parallelism & GIL', 'Corey Schafer', 'Intermediate', 'concurrency vs parallelism Python threading multiprocessing GIL'),
        docLink('prog14-d1', SID, 'prog-14', 'Java Concurrency Lesson', 'Oracle Java Docs', 'Intermediate', 'https://docs.oracle.com/javase/tutorial/essential/concurrency/'),
      ],
    },
    {
      id: 'prog-15',
      subjectId: SID,
      order: 15,
      title: 'Debugging, Testing and Optimization',
      subtopics: ['Unit Testing & Assertions', 'Edge-Case Coverage', 'Profiling Before Optimizing', 'Algorithmic vs Micro-Optimization'],
      studyContent: {
        summary:
          'Disciplined testing verifies behavior with unit assertions and boundary inputs, while profiling identifies genuine performance hotspots before optimization.',
        definitions: [
          { term: 'Unit Test', definition: 'Automated test verifying an isolated function or module against expected outputs and exception cases.' },
          { term: 'Profiling', definition: 'Measuring runtime CPU/memory distribution across functions to locate real bottlenecks.' },
        ],
        coreConcepts: [
          'Arrange-Act-Assert (AAA) unit testing pattern covering normal, boundary, and error inputs.',
          'Knuth’s principle: premature micro-optimization harms clarity; algorithmic improvement (O(n^2) -> O(n log n)) yields orders-of-magnitude gains.',
          'Avoiding redundant work: hoisting invariant computations out of loops, caching repeated pure calls.',
        ],
        advancedConcepts: [
          'Compiler optimizations (inlining, dead-code elimination, loop unrolling) and why benchmark harnesses must consume outputs.',
        ],
        practicalExample: {
          title: 'Hoisting Loop-Invariant Work',
          description: 'Calling strlen(s) inside a C loop condition re-scans the entire string every iteration (O(n^2)) instead of caching length once (O(n)).',
          code: `// Slow O(n^2): for (int i = 0; i < strlen(s); i++)\n// Fast O(n):   for (int i = 0, len = strlen(s); i < len; i++)`,
          language: 'cpp',
        },
        formulasAndDetails: [
          'Test coverage categories: Statement, Branch, Boundary Value Analysis',
        ],
        commonMisconceptions: [
          'Assuming 100% line coverage guarantees zero logic bugs (branch & boundary combinations can still fail).',
        ],
        examKeyPoints: [
          'Spot hidden O(n^2) loop conditions like `strlen(s)` in C/C++.',
        ],
        studyOrder: {
          studyFirst: 'Unit test structure and boundary test design',
          dependencies: 'Connects to Software Testing & Complexity',
          memorize: 'Arrange-Act-Assert; C strlen() in loop trap',
          understandPractically: 'Writing edge-case tests for sorting/searching functions',
          frequentlyConfused: 'Debugging (finding/fixing a known fault) vs Testing (detecting failures)',
          numericalPractice: 'Operation reduction from loop-invariant hoisting',
        },
      },
      resources: [
        ytSearch('prog15-v1', SID, 'prog-15', 'Unit Testing & Profiling Best Practices', 'Corey Schafer', 'Intermediate', 'Corey Schafer Python unit testing unittest'),
        docLink('prog15-d1', SID, 'prog-15', 'Python unittest Documentation', 'Python Docs', 'Intermediate', 'https://docs.python.org/3/library/unittest.html'),
      ],
    },
    {
      id: 'prog-16',
      subjectId: SID,
      order: 16,
      title: 'Software Development Practices',
      subtopics: ['Clean Code & SOLID Principles', 'DRY / KISS / YAGNI', 'Code Reviews & Version Control', 'Refactoring Safely'],
      studyContent: {
        summary:
          'Maintainable production code relies on modularity, SOLID object-oriented design principles, version control discipline, and incremental refactoring protected by tests.',
        definitions: [
          { term: 'SOLID Principles', definition: 'Single Responsibility, Open/Closed, Liskov Substitution, Interface Segregation, Dependency Inversion.' },
          { term: 'Refactoring', definition: 'Restructuring internal code design to improve clarity and maintainability without altering external observable behavior.' },
        ],
        coreConcepts: [
          'Single Responsibility Principle (SRP): a class/module should have one cohesive reason to change.',
          'Open/Closed Principle: open for extension (via interfaces/polymorphism), closed for modifying existing tested code.',
          'Dependency Inversion: high-level business logic depends on abstractions, not concrete low-level drivers.',
          'DRY (Don’t Repeat Yourself), KISS (Keep It Simple), YAGNI (You Aren’t Gonna Need It).',
        ],
        advancedConcepts: [
          'Liskov Substitution Principle (LSP): subclasses must uphold superclass behavioral contracts (classic violation: Square inheriting Rectangle and breaking independent setWidth/setHeight).',
        ],
        practicalExample: {
          title: 'Dependency Inversion Example',
          description: 'OrderService accepts a `PaymentGateway` interface rather than hardcoding `StripeClient` internally.',
        },
        formulasAndDetails: [
          'S - Single Responsibility | O - Open/Closed | L - Liskov Substitution | I - Interface Segregation | D - Dependency Inversion',
        ],
        commonMisconceptions: [
          'Confusing refactoring with rewriting or adding new features.',
        ],
        examKeyPoints: [
          'Identify which SOLID principle is violated in a short class design snippet (especially SRP, LSP, and DIP).',
        ],
        studyOrder: {
          studyFirst: 'DRY, KISS, and all 5 SOLID principles',
          dependencies: 'Connects OOP directly to Software Engineering Design & Architecture',
          memorize: 'SOLID acronym definitions and the Rectangle/Square LSP violation',
          understandPractically: 'Refactoring tightly coupled classes into interface-driven designs',
          frequentlyConfused: 'Open/Closed Principle vs Interface Segregation Principle',
          numericalPractice: 'Evaluating coupling/cohesion trade-offs in class diagrams',
        },
      },
      resources: [
        ytSearch('prog16-v1', SID, 'prog-16', 'SOLID Principles Explained Clearly', 'freeCodeCamp', 'Intermediate', 'SOLID principles object oriented design explained'),
        docLink('prog16-d1', SID, 'prog-16', 'SOLID Design Principles', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/solid-principle-in-programming-understand-with-real-life-examples/'),
      ],
    },
  ],
};
