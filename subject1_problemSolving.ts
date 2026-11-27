import type { SyllabusSubject } from '../../types/nsct';
import { docLink, ytSearch } from './helpers';

const SID = 'problem-solving';

export const problemSolvingSubject: SyllabusSubject = {
  id: SID,
  code: 'NSCT-01',
  name: 'Problem Solving and Analytical Skills',
  shortName: 'Problem Solving',
  weightage: 20,
  mockQuestionCount: 20,
  description:
    'Highest-weighted NSCT competency area evaluating structured analytical thinking, formal logic, pseudocode tracing, algorithmic efficiency, quantitative reasoning, and debugging accuracy.',
  focusNote:
    'Accounts for 20% of the NSCT blueprint. Expect multi-step logic puzzles, flowchart/pseudocode execution traces, sequence deduction, and time-complexity trade-offs.',
  topics: [
    {
      id: 'ps-01',
      subjectId: SID,
      order: 1,
      title: 'Introduction to Problem Solving',
      subtopics: ['Polya Four-Step Method', 'Well-Defined vs Ill-Defined Problems', 'Computational Problem Framing', 'Input-Process-Output (IPO) Model'],
      studyContent: {
        summary:
          'Systematic problem solving transforms an ambiguous real-world requirement into a precise computational specification with unambiguous inputs, deterministic state transitions, and verifiable outputs.',
        definitions: [
          { term: 'Problem Space', definition: 'The set of all possible states, valid operators, initial state, and goal states that define a computational problem.' },
          { term: 'Invariant', definition: 'A logical condition or property that remains true before and after every valid step of a solution process.' },
          { term: 'Heuristic', definition: 'A practical rule-of-thumb strategy that guides search toward a satisfactory solution without guaranteeing optimality.' },
        ],
        coreConcepts: [
          'Polya’s four stages: (1) Understand the problem, (2) Devise a plan, (3) Carry out the plan, (4) Look back and verify edge cases.',
          'Separating functional requirements (what the system must compute) from constraints (memory, time, integer overflow, precision bounds).',
          'Converting informal word problems into formal Input-Process-Output (IPO) tables before writing code.',
        ],
        advancedConcepts: [
          'Identifying hidden state assumptions and boundary conditions (empty inputs, negative numbers, single-element sets, duplicates).',
          'Distinguishing decidable deterministic tasks from optimization problems requiring trade-offs.',
        ],
        practicalExample: {
          title: 'Framing a Rate-Limiting Check via IPO',
          description: 'Define inputs (timestamps[], limit, windowSize), invariant (sorted sliding window), and output (boolean allow/reject).',
          code: `// Input: sorted timestamps, window W, max requests K\nfunction allowRequest(timestamps, now, W, K):\n  valid = filter(t in timestamps where now - W < t <= now)\n  return length(valid) < K`,
          language: 'pseudocode',
        },
        formulasAndDetails: [
          'IPO Specification: Output = f(Input) subject to Constraint Set C',
          'Edge-case checklist: n = 0, n = 1, max(n), negative values, already sorted, reverse sorted',
        ],
        commonMisconceptions: [
          'Jumping directly to coding before confirming input constraints and boundary conditions.',
          'Assuming a heuristic that works on sample inputs guarantees correctness on all adversarial inputs.',
        ],
        examKeyPoints: [
          'Always verify whether constraints allow O(n^2) or require O(n log n) / O(n).',
          'Check off-by-one boundaries (< vs <=) in range definitions.',
        ],
        studyOrder: {
          studyFirst: 'Polya’s 4-step framework and IPO tables',
          dependencies: 'Prerequisite for Problem Analysis, Algorithms, and Complexity Awareness',
          memorize: 'Standard edge-case categories (null, zero, single element, boundary max)',
          understandPractically: 'Translating word statements into formal constraints',
          frequentlyConfused: 'Heuristics (fast, approximate) vs Algorithms (guaranteed termination & correctness)',
          numericalPractice: 'Constraint-based operation budget estimation (10^8 ops/sec rule)',
        },
      },
      resources: [
        ytSearch('ps01-v1', SID, 'ps-01', 'CS50 Problem Solving & Computational Thinking', 'CS50 (Harvard)', 'Beginner', 'CS50 computational thinking problem solving'),
        docLink('ps01-d1', SID, 'ps-01', 'Problem Solving Strategies in Computing', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/how-to-approach-a-coding-problem/'),
      ],
    },
    {
      id: 'ps-02',
      subjectId: SID,
      order: 2,
      title: 'Problem Understanding and Analysis',
      subtopics: ['Requirement Decomposition', 'Constraint Extraction', 'Assumption Identification', 'Problem Reduction'],
      studyContent: {
        summary:
          'Problem analysis breaks a complex statement into atomic sub-problems, uncovers implicit assumptions, and reduces unfamiliar tasks to well-known canonical models (graphs, intervals, grids, or recurrence relations).',
        definitions: [
          { term: 'Problem Decomposition', definition: 'Partitioning a composite problem into smaller, independent or weakly coupled sub-problems whose solutions combine cleanly.' },
          { term: 'Problem Reduction', definition: 'Transforming Problem A into an instance of already-solved Problem B in polynomial or linear time.' },
        ],
        coreConcepts: [
          'Identifying decision variables, objective functions, and hard vs soft constraints.',
          'Mapping narrative scenarios to formal structures: dependencies → DAG, pairings → bipartite matching, shortest paths → weighted graph.',
          'Checking feasibility before optimizing: verify whether a valid solution exists at all.',
        ],
        advancedConcepts: [
          'Detecting contradictory constraints in analytical word problems using contradiction tables.',
          'Sensitivity analysis: checking how changing one constraint shifts the feasible solution set.',
        ],
        practicalExample: {
          title: 'Reducing Task Scheduling to Graph Topological Ordering',
          description: 'When courses have prerequisites, validity reduces to checking whether the directed prerequisite graph contains a cycle.',
          code: `// Course B requires Course A -> Directed edge A -> B\n// Valid schedule exists iff graph has no directed cycle (DAG)`,
          language: 'pseudocode',
        },
        formulasAndDetails: [
          'Minimum operations check: Verify lower bound Omega(n) when every input element must be inspected at least once.',
        ],
        commonMisconceptions: [
          'Confusing necessary conditions with sufficient conditions when analyzing constraints.',
        ],
        examKeyPoints: [
          'In NSCT scenario questions, eliminate options that violate even one stated constraint.',
          'Read quantifiers carefully: "for all" vs "there exists at least one".',
        ],
        studyOrder: {
          studyFirst: 'Constraint extraction and necessary vs sufficient conditions',
          dependencies: 'Depends on Introduction to Problem Solving; feeds into Critical Thinking and Algorithms',
          memorize: 'Common problem-to-model mappings (dependencies -> DAG)',
          understandPractically: 'Building constraint truth tables from word problems',
          frequentlyConfused: 'Necessary condition (must hold if true) vs Sufficient condition (guarantees truth)',
          numericalPractice: 'Pigeonhole principle and feasibility counting',
        },
      },
      resources: [
        ytSearch('ps02-v1', SID, 'ps-02', 'Problem Analysis & Decomposition', 'MIT OpenCourseWare', 'Intermediate', 'MIT OpenCourseWare computational thinking problem decomposition'),
        docLink('ps02-d1', SID, 'ps-02', 'Top-Down vs Bottom-Up Problem Decomposition', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/difference-between-top-down-and-bottom-up-approach/'),
      ],
    },
    {
      id: 'ps-03',
      subjectId: SID,
      order: 3,
      title: 'Logical Reasoning Fundamentals',
      subtopics: ['Propositional Logic', 'Truth Tables & Equivalences', 'Quantifiers & Negation', 'Deductive vs Inductive Syllogisms'],
      studyContent: {
        summary:
          'Propositional and predicate logic form the bedrock of conditional branching, analytical puzzles, circuit reasoning, and formal verification in NSCT.',
        definitions: [
          { term: 'Implication (P -> Q)', definition: 'False ONLY when P is true and Q is false; vacuously true whenever P is false.' },
          { term: 'Contrapositive (~Q -> ~P)', definition: 'Logically equivalent to P -> Q. Always shares the exact same truth table.' },
          { term: 'Converse (Q -> P) & Inverse (~P -> ~Q)', definition: 'Equivalent to each other, but NOT logically equivalent to P -> Q.' },
        ],
        coreConcepts: [
          'De Morgan’s Laws: ~(P && Q) === (~P || ~Q) and ~(P || Q) === (~P && ~Q).',
          'Negating quantifiers: ~(forall x, P(x)) === exists x, ~P(x); ~(exists x, P(x)) === forall x, ~P(x).',
          'Valid inference rules: Modus Ponens (P, P->Q |- Q) and Modus Tollens (~Q, P->Q |- ~P).',
          'Logical fallacies to avoid: Affirming the Consequent (Q, P->Q |/- P) and Denying the Antecedent (~P, P->Q |/- ~Q).',
        ],
        advancedConcepts: [
          'Biconditional equivalence (P <-> Q === (P -> Q) && (Q -> P)) and XOR equivalence ((P && ~Q) || (~P && Q)).',
          'Solving multi-person truth-teller / liar puzzles by case-splitting on contradiction.',
        ],
        practicalExample: {
          title: 'Simplifying Guard Clauses with De Morgan’s Law',
          description: 'Rewriting complex negated boolean conditions cleanly prevents subtle branching bugs.',
          code: `// Original: if (!(isLoggedIn && hasVerifiedEmail))\n// Equivalent: if (!isLoggedIn || !hasVerifiedEmail)`,
          language: 'pseudocode',
        },
        formulasAndDetails: [
          'P -> Q === ~P || Q',
          '~(P -> Q) === P && ~Q',
          'Contrapositive: (P -> Q) === (~Q -> ~P)',
          'Distributive: P && (Q || R) === (P && Q) || (P && R)',
        ],
        comparisonTable: {
          title: 'Conditional Statements & Equivalence',
          headers: ['Form', 'Expression', 'Equivalent To'],
          rows: [
            ['Implication', 'P -> Q', 'Contrapositive (~Q -> ~P)'],
            ['Contrapositive', '~Q -> ~P', 'Implication (P -> Q)'],
            ['Converse', 'Q -> P', 'Inverse (~P -> ~Q)'],
            ['Inverse', '~P -> ~Q', 'Converse (Q -> P)'],
          ],
        },
        commonMisconceptions: [
          'Assuming P -> Q implies Q -> P (the Converse fallacy).',
          'Negating P -> Q as P -> ~Q instead of P && ~Q.',
        ],
        examKeyPoints: [
          'Whenever an NSCT question asks "Which statement MUST be true if P -> Q holds?", check the contrapositive (~Q -> ~P) first.',
          'Remember ~(forall x: A -> B) means there exists an x where A is true AND B is false.',
        ],
        studyOrder: {
          studyFirst: 'Truth tables for AND, OR, XOR, Implication, Biconditional',
          dependencies: 'Essential for Conditional Reasoning, Control Flow, and Database/SQL predicates',
          memorize: 'De Morgan’s laws, Implication equivalence (~P || Q), Contrapositive rule',
          understandPractically: 'Refuting statements using counterexamples',
          frequentlyConfused: 'Converse vs Contrapositive; Inclusive OR vs Exclusive OR (XOR)',
          numericalPractice: 'Counting satisfying truth assignments across n variables (2^n rows)',
        },
      },
      resources: [
        ytSearch('ps03-v1', SID, 'ps-03', 'Propositional Logic & Rules of Inference', 'Neso Academy', 'Beginner', 'Neso Academy propositional logic rules of inference'),
        docLink('ps03-d1', SID, 'ps-03', 'Propositional Logic & Equivalences', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/propositional-logic-in-discrete-mathematics/'),
      ],
    },
    {
      id: 'ps-04',
      subjectId: SID,
      order: 4,
      title: 'Algorithms and Flow Control',
      subtopics: ['Flowchart Symbols', 'Sequence, Selection, Iteration', 'Loop Invariants', 'Trace Tables & Dry Runs'],
      studyContent: {
        summary:
          'Flow control structures govern how execution progresses through sequential statements, conditional branches, and iterative loops. NSCT heavily tests manual dry-running via trace tables and flowchart interpretation.',
        definitions: [
          { term: 'Entry-Controlled Loop', definition: 'Checks loop condition BEFORE executing the body (while, for); body may execute 0 times.' },
          { term: 'Exit-Controlled Loop', definition: 'Executes loop body first and checks condition AFTER (do-while); body executes at least 1 time.' },
          { term: 'Loop Invariant', definition: 'A predicate true before the loop begins and preserved after each iteration, proving algorithm correctness.' },
        ],
        coreConcepts: [
          'Standard ISO flowchart symbols: Oval (Start/Stop), Parallelogram (Input/Output), Rectangle (Process), Diamond (Decision), Arrow (Flow).',
          'Constructing manual trace tables tracking every variable column step-by-step.',
          'Nested loop iteration counts: dependent inner bounds (j = 1 to i) yield triangular sum n(n+1)/2, not n^2/2 exact.',
        ],
        advancedConcepts: [
          'Short-circuit evaluation in compound boolean guards (e.g., i < n && arr[i] == key prevents out-of-bounds access).',
          'Detecting infinite loops caused by missing state updates, floating-point equality checks, or unsigned integer underflow.',
        ],
        diagramType: 'flowchart',
        practicalExample: {
          title: 'Dry-Running Euclidean GCD Trace',
          description: 'Trace a=48, b=18: (48,18) -> (18,12) -> (12,6) -> (6,0) => returns 6.',
          code: `while (b != 0):\n  temp = a % b\n  a = b\n  b = temp\nreturn a`,
          language: 'pseudocode',
        },
        formulasAndDetails: [
          'Sum of 1..n = n(n + 1) / 2',
          'Halving loop (i = n; i >= 1; i = i / 2) executes floor(log2(n)) + 1 iterations',
        ],
        commonMisconceptions: [
          'Assuming a do-while loop skips its body if the initial condition is false.',
          'Forgetting that break exits only the innermost enclosing loop.',
        ],
        examKeyPoints: [
          'Always draw a column-by-column trace table for pseudocode questions rather than guessing mentally.',
          'Watch carefully for pre-increment (++i) vs post-increment (i++) inside loop conditions.',
        ],
        studyOrder: {
          studyFirst: 'Flowchart notation and while vs do-while semantics',
          dependencies: 'Directly supports Programming Control Structures and DSA tracing',
          memorize: 'Flowchart shapes and triangular series sum',
          understandPractically: 'Executing trace tables on paper for nested loops',
          frequentlyConfused: 'break (exits loop) vs continue (skips to next iteration condition/increment)',
          numericalPractice: 'Counting exact print/comparison operations in nested loops',
        },
      },
      resources: [
        ytSearch('ps04-v1', SID, 'ps-04', 'Flowcharts & Pseudocode Tracing', 'Jenny\'s Lectures CS IT', 'Beginner', 'Jenny Lectures flowchart pseudocode algorithms'),
        docLink('ps04-d1', SID, 'ps-04', 'Flowchart Basics & Symbols', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/an-introduction-to-flowcharts/'),
      ],
    },
    {
      id: 'ps-05',
      subjectId: SID,
      order: 5,
      title: 'Data Representation and Abstraction',
      subtopics: ['Binary, Octal, Hexadecimal', 'Two’s Complement & Overflow', 'IEEE 754 Floating-Point Precision', 'Abstract Data Types (ADT)'],
      studyContent: {
        summary:
          'Digital computers encode numbers, text, and structured domain objects into binary representations. Abstraction hides storage representation behind clean operations.',
        definitions: [
          { term: 'Two’s Complement', definition: 'Signed integer encoding where -x = (~x) + 1; range for k bits is [-2^(k-1), 2^(k-1) - 1] with a single zero.' },
          { term: 'Data Abstraction', definition: 'Separating an interface (what operations are permitted) from its concrete memory representation.' },
        ],
        coreConcepts: [
          'Base conversions: Binary (base 2), Octal (base 8, 3 bits/digit), Hexadecimal (base 16, 4 bits/digit).',
          'ASCII (7-bit, 128 chars; A=65, a=97, 0=48) vs UTF-8 (variable 1–4 bytes, backward-compatible with ASCII).',
          'Signed overflow occurs when adding two same-sign numbers produces the opposite sign bit.',
        ],
        advancedConcepts: [
          'IEEE 754 single precision (32-bit: 1 sign, 8 exponent bias 127, 23 mantissa) explains why 0.1 + 0.2 != 0.3 in binary floating point.',
          'Bitmask abstraction for compact set representation (checking bit k: (mask >> k) & 1).',
        ],
        practicalExample: {
          title: '8-Bit Two’s Complement of -25',
          description: '25 = 00011001. Invert bits -> 11100110. Add 1 -> 11100111.',
          code: `+25 = 0001 1001\n~25 = 1110 0110\n+ 1 = 1110 0111 (-25 in 8-bit two's complement)`,
          language: 'pseudocode',
        },
        formulasAndDetails: [
          'Unsigned k-bit range: 0 to 2^k - 1',
          'Two’s complement k-bit range: -2^(k-1) to 2^(k-1) - 1',
          '8-bit signed range: -128 to +127',
        ],
        commonMisconceptions: [
          'Thinking floating-point numbers represent all base-10 decimals exactly.',
          'Confusing arithmetic right shift (preserves sign bit) with logical right shift (fills 0).',
        ],
        examKeyPoints: [
          'Memorize ASCII offsets: "0"=48, "A"=65, "a"=97 (difference between upper and lower case is 32 = 2^5).',
          'For k-bit two’s complement, the most negative number (-2^(k-1)) has no positive counterpart.',
        ],
        studyOrder: {
          studyFirst: 'Base conversions and unsigned/signed ranges',
          dependencies: 'Feeds into Programming Data Types, Memory Management, and Subnetting',
          memorize: 'Powers of 2 up to 2^16, ASCII codes 48/65/97, IEEE 754 bit split (1/8/23)',
          understandPractically: 'Bitwise shifts, masks, and two’s complement negation',
          frequentlyConfused: 'Sign-magnitude vs One’s complement vs Two’s complement',
          numericalPractice: 'Hex-to-binary-to-decimal conversions and overflow checks',
        },
      },
      resources: [
        ytSearch('ps05-v1', SID, 'ps-05', 'Number Systems & Two’s Complement', 'Neso Academy', 'Beginner', 'Neso Academy number systems twos complement'),
        docLink('ps05-d1', SID, 'ps-05', 'Number System and Base Conversions', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/number-system-in-digital-electronics/'),
      ],
    },
    {
      id: 'ps-06',
      subjectId: SID,
      order: 6,
      title: 'Pattern Recognition and Generalization',
      subtopics: ['Arithmetic & Geometric Sequences', 'Second-Order Differences', 'Recurrence Formulas', 'Inductive Generalization'],
      studyContent: {
        summary:
          'Pattern recognition extracts mathematical rules from finite observations—essential for number series questions, nested loop formulas, and recursive relations.',
        definitions: [
          { term: 'Method of Finite Differences', definition: 'Taking successive differences between consecutive terms until a constant row appears; constant k-th differences indicate a degree-k polynomial.' },
          { term: 'Recurrence Relation', definition: 'An equation defining term a_n as a function of preceding terms (e.g., a_n = a_{n-1} + a_{n-2}).' },
        ],
        coreConcepts: [
          'Arithmetic progression: a_n = a_1 + (n - 1)d; Sum = n/2 * (a_1 + a_n).',
          'Geometric progression: a_n = a_1 * r^(n-1); Sum = a_1 * (r^n - 1) / (r - 1).',
          'Alternating / interleaved sequences: split odd-indexed and even-indexed terms when single-step differences look irregular.',
        ],
        advancedConcepts: [
          'Prime-offset, factorial-offset, square/cube-offset sequences (e.g., n^2 + n, n^3 - 1).',
          'Generalizing visual/matrix patterns into closed-form index equations.',
        ],
        practicalExample: {
          title: 'Finding Next Term via Second Differences',
          description: 'Sequence: 3, 7, 13, 21, 31, ? -> First diffs: 4, 6, 8, 10 -> Second diffs: 2, 2, 2 -> Next diff = 12 -> 31 + 12 = 43.',
        },
        formulasAndDetails: [
          'Sum of first n odds = n^2',
          'Sum of first n squares = n(n + 1)(2n + 1) / 6',
          'Sum of geometric series (|r| < 1) = a / (1 - r)',
        ],
        commonMisconceptions: [
          'Checking only first differences and giving up before testing second differences or alternating subsequences.',
        ],
        examKeyPoints: [
          'Test ratios, first/second differences, alternating series, and n^2 +/- k in that exact order.',
        ],
        studyOrder: {
          studyFirst: 'AP, GP, and finite difference tables',
          dependencies: 'Supports Mathematical Reasoning and Algorithm Complexity',
          memorize: 'AP/GP nth term & sum formulas, squares 1–25, cubes 1–12',
          understandPractically: 'Decomposing hybrid and interleaved sequences',
          frequentlyConfused: 'Index starting at n=0 vs n=1 in closed-form formulas',
          numericalPractice: 'Missing term and wrong-term-in-series drills',
        },
      },
      resources: [
        ytSearch('ps06-v1', SID, 'ps-06', 'Number Series & Pattern Generalization', '3Blue1Brown', 'Intermediate', 'finite differences polynomial sequences pattern recognition'),
        docLink('ps06-d1', SID, 'ps-06', 'Sequences and Series Formulas', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/sequences-and-series/'),
      ],
    },
    {
      id: 'ps-07',
      subjectId: SID,
      order: 7,
      title: 'Mathematical and Quantitative Reasoning',
      subtopics: ['Permutations & Combinations', 'Probability & Bayes Basics', 'Modular Arithmetic', 'Ratios, Rates & Work Problems'],
      studyContent: {
        summary:
          'Quantitative reasoning evaluates discrete counting, conditional probability, modular arithmetic (critical for hashing and cryptography), and algebraic modeling.',
        definitions: [
          { term: 'Permutation P(n, r)', definition: 'Ordered selection of r items from n distinct items: n! / (n - r)!.' },
          { term: 'Combination C(n, r)', definition: 'Unordered selection of r items from n distinct items: n! / (r! (n - r)!).' },
          { term: 'Conditional Probability P(A|B)', definition: 'Probability of A given B has occurred: P(A intersect B) / P(B).' },
        ],
        coreConcepts: [
          'Modular arithmetic: (a + b) mod m = ((a mod m) + (b mod m)) mod m; (a * b) mod m = ((a mod m) * (b mod m)) mod m.',
          'Pigeonhole Principle: placing n+1 items into n containers guarantees at least one container holds >= 2 items.',
          'Inclusion-Exclusion Principle: |A U B| = |A| + |B| - |A intersect B|.',
        ],
        advancedConcepts: [
          'Bayes’ Theorem: P(A|B) = P(B|A) * P(A) / P(B) — directly tested in both analytical reasoning and Naive Bayes ML.',
          'Expected value linearity: E[X + Y] = E[X] + E[Y] even when X and Y are dependent.',
        ],
        practicalExample: {
          title: 'Pigeonhole Application to Birthdays / Hash Collisions',
          description: 'With 366 possible hash buckets, you need 367 keys to guarantee at least one collision in the worst case.',
        },
        formulasAndDetails: [
          'P(n, r) = n! / (n - r)!',
          'C(n, r) = n! / (r!(n - r)!)',
          'P(at least one) = 1 - P(none)',
          'Bayes: P(H|E) = P(E|H)P(H) / [P(E|H)P(H) + P(E|~H)P(~H)]',
        ],
        commonMisconceptions: [
          'Applying P(n, r) when order does not matter (overcounting by r!).',
          'Confusing P(A|B) with P(B|A) in medical/spam classification scenarios.',
        ],
        examKeyPoints: [
          'For "at least one" probability questions, almost always compute 1 - P(none).',
          'Modular exponentiation repeats periodically (check small powers for pattern cycles).',
        ],
        studyOrder: {
          studyFirst: 'Counting rules (product vs sum), P(n,r), C(n,r), Inclusion-Exclusion',
          dependencies: 'Foundational for DSA Hashing, Cyber Cryptography, and AI/ML Probability',
          memorize: 'Bayes formula, Inclusion-Exclusion, Pigeonhole bound',
          understandPractically: 'Deciding whether order matters and whether replacement occurs',
          frequentlyConfused: 'Mutually exclusive (P(A intersect B)=0) vs Independent (P(A intersect B)=P(A)P(B))',
          numericalPractice: 'Probability trees, Bayes confusion calculations, modular remainders',
        },
      },
      resources: [
        ytSearch('ps07-v1', SID, 'ps-07', 'Bayes Theorem & Discrete Probability', '3Blue1Brown', 'Intermediate', '3Blue1Brown Bayes theorem probability'),
        docLink('ps07-d1', SID, 'ps-07', 'Permutations, Combinations & Modular Arithmetic', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/modular-arithmetic/'),
      ],
    },
    {
      id: 'ps-08',
      subjectId: SID,
      order: 8,
      title: 'Algorithmic Thinking',
      subtopics: ['Greedy Choice vs Exhaustive Search', 'Divide and Conquer', 'Recursion & Base Cases', 'Backtracking & State Pruning'],
      studyContent: {
        summary:
          'Algorithmic thinking selects the right computational paradigm—brute force, greedy, divide-and-conquer, recursion, or dynamic programming—for a problem’s structure.',
        definitions: [
          { term: 'Base Case', definition: 'Termination condition in recursion that returns directly without further self-calls, preventing infinite recursion.' },
          { term: 'Greedy Choice Property', definition: 'A locally optimal decision at each step leads to a globally optimal solution without reconsidering past choices.' },
        ],
        coreConcepts: [
          'Recursion stack frames: every recursive call consumes stack space proportional to maximum recursion depth.',
          'Divide and Conquer: split into independent subproblems, solve recursively, merge results (e.g., Merge Sort, Binary Search).',
          'Recognizing when greedy fails (e.g., 0/1 Knapsack or arbitrary coin denominations {1, 3, 4} for target 6).',
        ],
        advancedConcepts: [
          'Memoization vs tabulation when recursive subproblems overlap.',
          'Pruning impossible branches early in backtracking search.',
        ],
        practicalExample: {
          title: 'Counterexample Where Greedy Coin Change Fails',
          description: 'Coins {1, 3, 4}, target = 6. Greedy picks 4 + 1 + 1 (3 coins). Optimal picks 3 + 3 (2 coins).',
        },
        formulasAndDetails: [
          'Binary Search recurrence: T(n) = T(n/2) + O(1) -> O(log n)',
          'Merge Sort recurrence: T(n) = 2T(n/2) + O(n) -> O(n log n)',
        ],
        commonMisconceptions: [
          'Assuming greedy always produces the optimal answer whenever sorting is possible.',
          'Confusing tail recursion with general non-tail recursion stack growth.',
        ],
        examKeyPoints: [
          'Trace recursion trees bottom-up or via call stack frames to avoid skipping pending post-call statements.',
        ],
        studyOrder: {
          studyFirst: 'Recursion call stack tracing and base-case verification',
          dependencies: 'Bridge between Problem Solving and DSA Algorithm Design Techniques',
          memorize: 'Counterexample for greedy coin change & 0/1 knapsack',
          understandPractically: 'Drawing recursion trees with input parameters at each node',
          frequentlyConfused: 'Divide & Conquer (independent subproblems) vs Dynamic Programming (overlapping subproblems)',
          numericalPractice: 'Counting total recursive calls and max stack depth',
        },
      },
      resources: [
        ytSearch('ps08-v1', SID, 'ps-08', 'Recursion Tree & Algorithmic Thinking', 'Abdul Bari', 'Intermediate', 'Abdul Bari recursion recurrence relation'),
        docLink('ps08-d1', SID, 'ps-08', 'Introduction to Algorithmic Paradigms', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/introduction-to-recursion-2/'),
      ],
    },
    {
      id: 'ps-09',
      subjectId: SID,
      order: 9,
      title: 'Critical Thinking and Decision Making',
      subtopics: ['Analytical Puzzles & Seating/Ordering', 'Constraint Satisfaction', 'Trade-off Matrices', 'Evaluating Arguments & Evidence'],
      studyContent: {
        summary:
          'Critical thinking tests your ability to resolve multi-constraint analytical puzzles, spot hidden assumptions in arguments, and choose optimal system trade-offs under competing criteria.',
        definitions: [
          { term: 'Constraint Satisfaction', definition: 'Assigning values to variables such that every relational rule (before, adjacent, not-with) holds simultaneously.' },
          { term: 'Pareto Optimal Decision', definition: 'A choice where no objective criterion can be improved without worsening at least one other criterion.' },
        ],
        coreConcepts: [
          'Representing ordering/seating/scheduling puzzles with slot diagrams and explicit negative constraints (X != slot 2).',
          'Anchoring on the tightest constraint first (e.g., fixed positions or linked pairs) to minimize branching cases.',
          'Distinguishing correlation from causation in empirical metrics.',
        ],
        advancedConcepts: [
          'Multi-criteria decision analysis: weighting latency, consistency, cost, and fault tolerance.',
          'Detecting Simpson’s paradox and survivorship bias in data-driven arguments.',
        ],
        practicalExample: {
          title: 'Ordering Puzzle Strategy',
          description: 'If A sits immediately left of B, treat [AB] as a single super-block of length 2 before placing remaining elements.',
        },
        formulasAndDetails: [
          'Constraint branching rule: Always branch on the variable with the fewest remaining valid options (MRV heuristic).',
        ],
        commonMisconceptions: [
          'Assuming "A is to the left of B" always means "immediately adjacent" unless stated explicitly.',
        ],
        examKeyPoints: [
          'Watch wording precision: "immediately next to" vs "somewhere before/left of".',
        ],
        studyOrder: {
          studyFirst: 'Slot-grid diagramming for ordering and grouping puzzles',
          dependencies: 'Applies Logical Reasoning to multi-entity scenarios',
          memorize: 'Correlation != causation; survivorship bias definition',
          understandPractically: 'Super-block grouping and case-elimination tables',
          frequentlyConfused: '"Only if" vs "If"; "Adjacent" vs "Before"',
          numericalPractice: 'Multi-constraint scheduling feasibility',
        },
      },
      resources: [
        ytSearch('ps09-v1', SID, 'ps-09', 'Analytical Reasoning & Constraint Puzzles', 'Gate Smashers', 'Intermediate', 'analytical reasoning seating arrangement constraint puzzles'),
        docLink('ps09-d1', SID, 'ps-09', 'Critical Thinking & Logical Deduction', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/aptitude-for-placements/'),
      ],
    },
    {
      id: 'ps-10',
      subjectId: SID,
      order: 10,
      title: 'Debugging and Error Analysis',
      subtopics: ['Syntax vs Semantic vs Runtime Errors', 'Off-by-One & Boundary Bugs', 'Binary Search Debugging', 'Assertion & Invariant Checks'],
      studyContent: {
        summary:
          'Debugging systematically isolates faults by comparing expected invariant state against actual runtime state, rather than randomly editing code.',
        definitions: [
          { term: 'Syntax Error', definition: 'Violation of language grammar detected at compile/parse time before execution begins.' },
          { term: 'Runtime Error', definition: 'Execution failure during run time (division by zero, null dereference, out-of-bounds, stack overflow).' },
          { term: 'Logic (Semantic) Error', definition: 'Program runs to completion without crashing but produces incorrect results due to flawed algorithm or operator.' },
        ],
        coreConcepts: [
          'Common bug classes: off-by-one (< vs <=), uninitialized accumulators, integer division truncation (5/2 == 2), assignment (=) vs equality (==).',
          'Floating-point comparison bug: use abs(a - b) < epsilon instead of a == b.',
          'Overflow in midpoint calculation: mid = low + (high - low) / 2 prevents (low + high) integer overflow.',
        ],
        advancedConcepts: [
          'Delta debugging / binary search over commits or pipeline stages to isolate minimal failing input.',
          'Dangling references and aliasing mutations when passing mutable collections by reference.',
        ],
        practicalExample: {
          title: 'Fixing Integer Overflow & Infinite Loop in Binary Search',
          description: 'Using mid = low + floor((high - low) / 2) and strict progress updates low = mid + 1 / high = mid - 1.',
          code: `while (low <= high):\n  mid = low + (high - low) // 2\n  if arr[mid] == target: return mid\n  elif arr[mid] < target: low = mid + 1\n  else: high = mid - 1`,
          language: 'pseudocode',
        },
        formulasAndDetails: [
          'Safe midpoint: low + Math.floor((high - low) / 2)',
        ],
        commonMisconceptions: [
          'Thinking a program that compiles cleanly and exits with code 0 is free of defects.',
        ],
        examKeyPoints: [
          'In "find the error" MCQs, check loop termination, integer division, initialization, and array index bounds (0 to n-1).',
        ],
        studyOrder: {
          studyFirst: 'Error taxonomy (compile-time, runtime, logic) and boundary inspection',
          dependencies: 'Supports Programming Debugging & Software Testing',
          memorize: 'Safe midpoint formula and common off-by-one patterns',
          understandPractically: 'Tracing minimal failing test cases (n=0, n=1, duplicates)',
          frequentlyConfused: 'Compile-time type error vs Runtime exception vs Silent logic bug',
          numericalPractice: 'Identifying exact input values that trigger division-by-zero or overflow',
        },
      },
      resources: [
        ytSearch('ps10-v1', SID, 'ps-10', 'Systematic Debugging Techniques', 'CS50 (Harvard)', 'Intermediate', 'CS50 debugging rubber duck gdb'),
        docLink('ps10-d1', SID, 'ps-10', 'Types of Errors in Programming', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/errors-in-cc/'),
      ],
    },
    {
      id: 'ps-11',
      subjectId: SID,
      order: 11,
      title: 'Complexity and Efficiency Awareness',
      subtopics: ['Asymptotic Growth Rates', 'Time vs Space Trade-offs', 'Best, Average, Worst Case', 'Amortized Cost Intuition'],
      studyContent: {
        summary:
          'Efficiency awareness quantifies how runtime and memory scale as input size n grows, enabling engineers to discard infeasible quadratic or exponential designs before implementation.',
        definitions: [
          { term: 'Time Complexity', definition: 'Asymptotic count of elementary operations performed as a function of input size n.' },
          { term: 'Space-Time Trade-off', definition: 'Using auxiliary memory (hash tables, prefix sums, memo tables) to dramatically reduce execution time.' },
        ],
        coreConcepts: [
          'Standard growth hierarchy: O(1) < O(log log n) < O(log n) < O(sqrt(n)) < O(n) < O(n log n) < O(n^2) < O(n^3) < O(2^n) < O(n!).',
          'Dropping constant factors and lower-order terms: 5n^2 + 30n + 100 = O(n^2).',
          'Practical input limits: ~10^8 simple operations per second (n <= 10^6 allows O(n log n); n <= 10^4 allows O(n^2); n <= 20 allows O(2^n)).',
        ],
        advancedConcepts: [
          'Prefix sums and hash maps turn O(n^2) range-sum or two-sum queries into O(n).',
          'Distinguishing auxiliary space (extra memory used) from total space (including input storage).',
        ],
        practicalExample: {
          title: 'Two-Sum Optimization Trade-off',
          description: 'Brute force nested loops take O(n^2) time and O(1) space; hash set lookup achieves O(n) average time and O(n) space.',
        },
        formulasAndDetails: [
          'Growth ranking: 1 < log n < n^(1/2) < n < n log n < n^2 < 2^n < n!',
          'Rule of thumb: log2(10^6) ≈ 20; 2^10 = 1024',
        ],
        comparisonTable: {
          title: 'Complexity Class vs Practical Input Limit (1 sec budget)',
          headers: ['Complexity', 'Max Practical n', 'Typical Algorithm'],
          rows: [
            ['O(log n)', '10^18', 'Binary Search'],
            ['O(n)', '10^7 – 10^8', 'Linear Scan / Two Pointers'],
            ['O(n log n)', '10^5 – 10^6', 'Merge Sort / Heap Sort'],
            ['O(n^2)', '10^3 – 10^4', 'Insertion Sort / All Pairs'],
            ['O(2^n)', '20 – 25', 'Subset Enumeration'],
          ],
        },
        commonMisconceptions: [
          'Assuming O(n) is always faster than O(n log n) for tiny n (hidden constant factors matter when n is small).',
          'Ignoring string concatenation inside loops (repeated copying can turn O(n) into O(n^2)).',
        ],
        examKeyPoints: [
          'Always check whether a loop multiplies/divides its counter (log n) vs adds/subtracts a constant (n).',
        ],
        studyOrder: {
          studyFirst: 'Asymptotic growth hierarchy and loop-counting rules',
          dependencies: 'Directly feeds into DSA Complexity & Optimization',
          memorize: 'Growth rate ordering from O(1) to O(n!)',
          understandPractically: 'Spotting hidden O(n^2) costs (e.g. list.insert(0) or string += in loops)',
          frequentlyConfused: 'Worst-case O() vs Average-case vs Auxiliary space',
          numericalPractice: 'Comparing exact operation counts for n = 1000 across complexities',
        },
      },
      resources: [
        ytSearch('ps11-v1', SID, 'ps-11', 'Time Complexity & Asymptotic Growth', 'Abdul Bari', 'Beginner', 'Abdul Bari time complexity analysis'),
        docLink('ps11-d1', SID, 'ps-11', 'Analysis of Algorithms & Big-O', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/analysis-of-algorithms-set-1-asymptotic-analysis/'),
      ],
    },
    {
      id: 'ps-12',
      subjectId: SID,
      order: 12,
      title: 'Problem Solving Using Programming',
      subtopics: ['Translating Pseudocode to Code', 'Two-Pointer & Sliding Window', 'Frequency Counting', 'Modular Functions'],
      studyContent: {
        summary:
          'Bridges abstract problem design and concrete implementation patterns such as frequency maps, two pointers, sliding windows, and state accumulators.',
        definitions: [
          { term: 'Sliding Window', definition: 'Maintaining a dynamic contiguous subarray/substring [L..R] by incrementally updating state instead of recomputing from scratch.' },
          { term: 'Two Pointers', definition: 'Using two indices moving monotonically across sorted or linear structures to eliminate nested scans.' },
        ],
        coreConcepts: [
          'Prefix sum array allows any range sum [L..R] in O(1) after O(n) preprocessing.',
          'Hash maps / frequency arrays track character counts, duplicates, and complements in O(1) expected time.',
          'Separating pure helper functions from I/O side effects improves testability.',
        ],
        advancedConcepts: [
          'Variable-size sliding window invariant: expand R to satisfy condition, shrink L while condition holds.',
          'Kadane’s algorithm for maximum subarray sum in O(n) time and O(1) space.',
        ],
        practicalExample: {
          title: 'Fixed-Window Maximum Sum in O(n)',
          description: 'Add arr[i] and subtract arr[i - k] at each step rather than summing k elements repeatedly.',
          code: `windowSum = sum(arr[0..k-1])\nbest = windowSum\nfor i from k to n - 1:\n  windowSum += arr[i] - arr[i - k]\n  best = max(best, windowSum)`,
          language: 'pseudocode',
        },
        formulasAndDetails: [
          'Prefix sum query: sum(L..R) = P[R + 1] - P[L]',
        ],
        commonMisconceptions: [
          'Using sliding window on arrays containing negative numbers when shrinking relies on monotonicity.',
        ],
        examKeyPoints: [
          'Recognize O(n) sliding window / prefix sum opportunities whenever a problem asks about "contiguous subarrays".',
        ],
        studyOrder: {
          studyFirst: 'Frequency maps, prefix sums, and fixed sliding windows',
          dependencies: 'Connects Algorithms to Programming & DSA',
          memorize: 'Prefix sum range formula P[R+1] - P[L]',
          understandPractically: 'Tracing pointer movement (L, R) on sample arrays',
          frequentlyConfused: 'Subarray (contiguous) vs Subsequence (order-preserving, non-contiguous)',
          numericalPractice: 'Tracing Kadane’s algorithm and sliding window sums',
        },
      },
      resources: [
        ytSearch('ps12-v1', SID, 'ps-12', 'Sliding Window & Two Pointer Patterns', 'freeCodeCamp', 'Intermediate', 'freeCodeCamp sliding window two pointers algorithms'),
        docLink('ps12-d1', SID, 'ps-12', 'Window Sliding Technique', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/window-sliding-technique/'),
      ],
    },
    {
      id: 'ps-13',
      subjectId: SID,
      order: 13,
      title: 'Data-Driven Problem Solving',
      subtopics: ['Interpreting Tables & Charts', 'Descriptive Statistics (Mean, Median, Mode)', 'Outliers & Skewness', 'Data Quality Checks'],
      studyContent: {
        summary:
          'Data-driven reasoning evaluates empirical tables, summary metrics, distributions, and anomaly detection to draw valid conclusions without statistical distortion.',
        definitions: [
          { term: 'Median', definition: 'The middle value in sorted order; resistant to extreme outliers unlike the arithmetic mean.' },
          { term: 'Standard Deviation', definition: 'Square root of average squared deviation from the mean, measuring spread in original units.' },
        ],
        coreConcepts: [
          'Mean vs Median: right-skewed data (e.g., incomes, response latencies) pulls Mean > Median.',
          'Weighted averages cannot be computed by simply averaging group averages unless group sizes are equal.',
          'Checking data completeness, duplicates, unit consistency, and missing-value impact before modeling.',
        ],
        advancedConcepts: [
          'Interquartile Range (IQR = Q3 - Q1) outlier rule: values below Q1 - 1.5*IQR or above Q3 + 1.5*IQR.',
          'Base-rate fallacy in interpreting percentage changes on small denominators.',
        ],
        practicalExample: {
          title: 'Why Median Beats Mean for Server Latency',
          description: 'Latencies [10ms, 12ms, 11ms, 13ms, 954ms]: Mean = 200ms (misleading), Median = 12ms (typical experience).',
        },
        formulasAndDetails: [
          'Weighted Mean = sum(w_i * x_i) / sum(w_i)',
          'IQR = Q3 - Q1',
          'Percentage change = ((New - Old) / Old) * 100%',
        ],
        commonMisconceptions: [
          'Taking the unweighted mean of two subgroup percentages of unequal sizes.',
        ],
        examKeyPoints: [
          'In NSCT table-interpretation questions, always check denominators before comparing percentages.',
        ],
        studyOrder: {
          studyFirst: 'Central tendency (mean/median/mode) and weighted averages',
          dependencies: 'Prerequisite for AI/ML EDA & Model Evaluation',
          memorize: 'Weighted mean formula and IQR outlier thresholds',
          understandPractically: 'Spotting skewed distributions and misleading chart axes',
          frequentlyConfused: 'Percentage points change vs Relative percentage change',
          numericalPractice: 'Weighted average and variance calculations',
        },
      },
      resources: [
        ytSearch('ps13-v1', SID, 'ps-13', 'Descriptive Statistics & Distributions', 'StatQuest with Josh Starmer', 'Beginner', 'StatQuest mean median standard deviation'),
        docLink('ps13-d1', SID, 'ps-13', 'Descriptive Statistics Overview', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/descriptive-statistics/'),
      ],
    },
    {
      id: 'ps-14',
      subjectId: SID,
      order: 14,
      title: 'Creative and Innovative Thinking',
      subtopics: ['Lateral & Divergent Thinking', 'Reframing Constraints', 'Analogical Problem Solving', 'Iterative Prototyping'],
      studyContent: {
        summary:
          'Creative computational thinking reframes rigid problem assumptions—often discovering invariant shortcuts (such as symmetry, parity, or reverse-time simulation) that bypass brute-force complexity.',
        definitions: [
          { term: 'Divergent Thinking', definition: 'Generating multiple distinct solution approaches before converging on the most effective design.' },
          { term: 'Working Backward', definition: 'Starting from the desired goal state and applying inverse operations toward the initial state.' },
        ],
        coreConcepts: [
          'Parity and coloring invariants: proving impossibility quickly (e.g., chessboard domino tiling with opposite corners removed).',
          'Symmetry exploitation: cutting search space in half or matching opposing moves.',
          'Reframing: transforming "find minimum removals" into "find maximum elements to keep".',
        ],
        advancedConcepts: [
          'Complementary counting and inversion of perspective (e.g., computing collisions from outside-in).',
        ],
        practicalExample: {
          title: 'Ants on a Stick Reframing',
          description: 'When two identical ants collide and bounce, swapping identities shows they simply pass through each other—maximum exit time becomes trivial O(n).',
        },
        formulasAndDetails: [
          'Complement framing: minRemovals = totalLength - maxValidKeptSubstructure',
        ],
        commonMisconceptions: [
          'Believing creative solutions ignore rigor; in computing, creative reframing must still be backed by an invariant proof.',
        ],
        examKeyPoints: [
          'When forward simulation explodes combinatorially, test working backward or using a parity invariant.',
        ],
        studyOrder: {
          studyFirst: 'Parity invariants and working backward',
          dependencies: 'Reinforces Algorithmic Thinking and Mathematical Reasoning',
          memorize: 'Complement framing principle',
          understandPractically: 'Reframing collision and removal problems',
          frequentlyConfused: 'Brainstorming (divergent) vs Validation/Selection (convergent)',
          numericalPractice: 'Parity & symmetry puzzle drills',
        },
      },
      resources: [
        ytSearch('ps14-v1', SID, 'ps-14', 'Creative Problem Solving & Invariants', '3Blue1Brown', 'Intermediate', '3Blue1Brown problem solving invariant perspective'),
        docLink('ps14-d1', SID, 'ps-14', 'Creative Thinking in Problem Solving', 'MIT OpenCourseWare', 'Beginner', 'https://ocw.mit.edu/'),
      ],
    },
    {
      id: 'ps-15',
      subjectId: SID,
      order: 15,
      title: 'Real-World Problem Solving',
      subtopics: ['System Bottleneck Identification', 'Capacity & Throughput Estimation', 'Fault Tolerance & Edge Scenarios', 'End-to-End Engineering Scenarios'],
      studyContent: {
        summary:
          'Applies analytical reasoning to realistic software engineering, database, networking, and operational bottlenecks where multiple constraints interact.',
        definitions: [
          { term: 'Bottleneck', definition: 'The stage in a multi-step pipeline with the lowest throughput capacity, bounding overall system rate.' },
          { term: 'Amdahl’s Law', definition: 'Limits speedup of parallelizing a program based on the strictly sequential fraction (1 - p).' },
        ],
        coreConcepts: [
          'Pipeline throughput equals min(stage_1_rate, stage_2_rate, ..., stage_k_rate); optimizing non-bottleneck stages yields zero overall throughput gain.',
          'Back-of-the-envelope capacity estimation: QPS, peak-to-average multipliers, storage growth per day/year.',
          'Graceful degradation, idempotency on network retries, and rate limiting.',
        ],
        advancedConcepts: [
          'Little’s Law: L = lambda * W (average items in system = arrival rate * average wait time).',
        ],
        practicalExample: {
          title: 'Applying Amdahl’s Law',
          description: 'If 20% of a task is strictly sequential and 80% is parallelized across infinite cores, maximum speedup = 1 / 0.20 = 5x.',
        },
        formulasAndDetails: [
          'Amdahl’s Law: Speedup(s) = 1 / ((1 - p) + p / s)',
          'Little’s Law: L = lambda * W',
          '1 day = 86,400 seconds',
        ],
        commonMisconceptions: [
          'Expecting linear 10x speedup from 10 threads when sequential I/O or lock contention remains high.',
        ],
        examKeyPoints: [
          'Use 1 day = 86,400s (~10^5s) and Amdahl’s Law for capacity/speedup numericals.',
        ],
        studyOrder: {
          studyFirst: 'Bottleneck analysis and Amdahl’s Law',
          dependencies: 'Integrates OS, Networks, Databases, and SE concepts',
          memorize: 'Amdahl’s Law, Little’s Law, 86,400 sec/day',
          understandPractically: 'Calculating end-to-end throughput and storage budgets',
          frequentlyConfused: 'Latency (time per request) vs Throughput (requests per second)',
          numericalPractice: 'Amdahl speedup and QPS/bandwidth estimation',
        },
      },
      resources: [
        ytSearch('ps15-v1', SID, 'ps-15', 'System Bottlenecks, Latency & Throughput', 'ByteByteGo', 'Intermediate', 'latency throughput Amdahl law system design'),
        docLink('ps15-d1', SID, 'ps-15', 'Amdahl’s Law & Parallel Speedup', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/amdahls-law-and-its-proof/'),
      ],
    },
    {
      id: 'ps-16',
      subjectId: SID,
      order: 16,
      title: 'Communication and Documentation of Solutions',
      subtopics: ['Pseudocode Standards', 'Complexity & Contract Documentation', 'Architecture & Sequence Explanations', 'Traceable Justification'],
      studyContent: {
        summary:
          'Clear technical communication documents preconditions, postconditions, invariants, complexity bounds, and edge-case behavior so solutions can be audited and maintained.',
        definitions: [
          { term: 'Precondition', definition: 'Condition guaranteed to be true by the caller before invoking a function or algorithm.' },
          { term: 'Postcondition', definition: 'Condition guaranteed by the implementation upon completion if preconditions held.' },
        ],
        coreConcepts: [
          'Writing language-agnostic pseudocode with clear indentation, explicit base cases, and 0-based or 1-based indexing declared upfront.',
          'Documenting API contracts: inputs, error states, idempotency, and time/space Big-O bounds.',
          'Using decision records (ADRs) to capture why an engineering option was chosen over alternatives.',
        ],
        advancedConcepts: [
          'Formalizing invariants inside code comments to prevent regressions during future refactoring.',
        ],
        practicalExample: {
          title: 'Documenting a Binary Search Contract',
          description: 'Precondition: arr is sorted non-decreasingly. Postcondition: returns index i with arr[i]==target, or -1 if absent. Complexity: O(log n) time, O(1) space.',
        },
        formulasAndDetails: [
          'Contract Triple: {Precondition P} Algorithm C {Postcondition Q}',
        ],
        commonMisconceptions: [
          'Restating obvious syntax in comments ("increment i by 1") instead of explaining invariants and why.',
        ],
        examKeyPoints: [
          'Identify missing preconditions (e.g., "array must be sorted") in algorithm specification questions.',
        ],
        studyOrder: {
          studyFirst: 'Preconditions, postconditions, and clean pseudocode conventions',
          dependencies: 'Supports Software Engineering & Collaborative Development',
          memorize: 'Contract triple (Precondition -> Execution -> Postcondition)',
          understandPractically: 'Reviewing pseudocode for hidden precondition assumptions',
          frequentlyConfused: 'Precondition (caller responsibility) vs Postcondition (callee guarantee)',
          numericalPractice: 'Auditing API specifications for boundary failures',
        },
      },
      resources: [
        ytSearch('ps16-v1', SID, 'ps-16', 'Writing Clear Pseudocode & Technical Specs', 'freeCodeCamp', 'Beginner', 'how to write pseudocode preconditions postconditions'),
        docLink('ps16-d1', SID, 'ps-16', 'How to Write Pseudocode Effectively', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/how-to-write-a-pseudo-code/'),
      ],
    },
  ],
};
