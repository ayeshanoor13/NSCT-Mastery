import type { SyllabusSubject } from '../../types/nsct';
import { docLink, ytSearch } from './helpers';

const SID = 'dsa';

export const dsaSubject: SyllabusSubject = {
  id: SID,
  code: 'NSCT-03',
  name: 'Data Structures and Algorithms',
  shortName: 'DSA',
  weightage: 10,
  mockQuestionCount: 10,
  description:
    'Core algorithmic foundations covering linear and non-linear structures, sorting, searching, hashing, trees, graphs, dynamic programming, greedy design, and asymptotic proofs.',
  focusNote:
    'Accounts for 10% of the NSCT blueprint. High concentration on manual algorithm dry-runs, tree traversals, BFS/DFS/Dijkstra traces, recurrence solving, and Big-O/Omega/Theta bounds.',
  topics: [
    {
      id: 'dsa-01',
      subjectId: SID,
      order: 1,
      title: 'Foundations of Data Structures and Algorithms',
      subtopics: ['ADT vs Concrete Implementation', 'Big-O, Big-Omega, Big-Theta', 'Recurrence Relations & Master Theorem', 'Space Complexity'],
      studyContent: {
        summary:
          'Algorithm analysis formalizes upper bounds (Big-O), lower bounds (Big-Omega), and tight bounds (Big-Theta), while Master Theorem solves divide-and-conquer recurrences.',
        definitions: [
          { term: 'Big-O O(g(n))', definition: 'Asymptotic upper bound: f(n) <= c*g(n) for all n >= n0 (c > 0).' },
          { term: 'Big-Omega Omega(g(n))', definition: 'Asymptotic lower bound: f(n) >= c*g(n) for all n >= n0.' },
          { term: 'Big-Theta Theta(g(n))', definition: 'Tight asymptotic bound: f(n) is both O(g(n)) and Omega(g(n)).' },
        ],
        coreConcepts: [
          'Big-O is NOT "worst case" by definition—it is an upper bound; you can state Big-O for best, average, or worst cases separately.',
          'Master Theorem for T(n) = aT(n/b) + Theta(n^d): compare log_b(a) vs d.',
          'Recursion stack depth contributes to auxiliary space complexity (e.g., Merge Sort uses O(n) temp array + O(log n) stack = O(n)).',
        ],
        advancedConcepts: [
          'Master Theorem 3 cases: if d < log_b(a) -> Theta(n^(log_b(a))); if d == log_b(a) -> Theta(n^d log n); if d > log_b(a) -> Theta(n^d).',
        ],
        practicalExample: {
          title: 'Solving T(n) = 2T(n/2) + n',
          description: 'a = 2, b = 2, d = 1. log_2(2) = 1 == d -> Case 2 yields Theta(n log n).',
        },
        formulasAndDetails: [
          'T(n) = aT(n/b) + f(n): compare n^(log_b(a)) vs f(n)',
          'T(n) = T(n-1) + O(1) -> O(n); T(n) = T(n-1) + O(n) -> O(n^2)',
          'T(n) = 2T(n-1) + O(1) -> O(2^n)',
        ],
        commonMisconceptions: [
          'Equating Big-O with worst case and Big-Omega with best case (a misconception—both can describe any case).',
        ],
        examKeyPoints: [
          'Master Theorem covers 90% of NSCT recurrence questions; memorize T(n) = 2T(n/2)+1 = O(n), T(n)=T(n/2)+1 = O(log n), T(n)=2T(n/2)+n = O(n log n).',
        ],
        studyOrder: {
          studyFirst: 'Formal Big-O / Omega / Theta definitions and Master Theorem',
          dependencies: 'Used across every remaining DSA topic',
          memorize: 'Master Theorem 3 cases and common recurrence solutions',
          understandPractically: 'Drawing recursion trees to verify recurrence sums',
          frequentlyConfused: 'Worst-case complexity vs Big-O upper bound notation',
          numericalPractice: 'Applying Master Theorem to T(n) = 4T(n/2) + n^2, etc.',
        },
      },
      resources: [
        ytSearch('dsa01-v1', SID, 'dsa-01', 'Asymptotic Notations & Master Theorem', 'Abdul Bari', 'Beginner', 'Abdul Bari asymptotic notation Master theorem'),
        docLink('dsa01-d1', SID, 'dsa-01', 'Asymptotic Analysis & Master Theorem', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/master-theorem-for-divide-and-conquer-recurrences/'),
      ],
    },
    {
      id: 'dsa-02',
      subjectId: SID,
      order: 2,
      title: 'Linear Data Structures',
      subtopics: ['Arrays & Dynamic Arrays', 'Singly/Doubly/Circular Linked Lists', 'Stacks & Expression Evaluation', 'Queues, Circular Queues & Deques'],
      studyContent: {
        summary:
          'Linear structures organize elements sequentially with distinct access and mutation guarantees—arrays favor O(1) indexing, linked lists favor O(1) known-node splicing, stacks enforce LIFO, and queues enforce FIFO.',
        definitions: [
          { term: 'Stack (LIFO)', definition: 'Last-In First-Out ADT supporting push, pop, and peek in O(1).' },
          { term: 'Circular Queue', definition: 'Fixed-capacity array queue wrapping rear = (rear + 1) % N to eliminate wasted front space.' },
        ],
        coreConcepts: [
          'Array vs Linked List: Arrays give O(1) random access and superior CPU cache locality; singly linked lists give O(1) head insert/delete without shifting.',
          'Stack applications: function call stack, balanced parentheses, infix-to-postfix conversion, postfix evaluation, DFS.',
          'Queue applications: BFS, CPU/print scheduling, producer-consumer buffers.',
          'In a circular array of size N using one empty slot to distinguish full vs empty: full when (rear + 1) % N == front.',
        ],
        advancedConcepts: [
          'Implementing a Queue using 2 Stacks achieves O(1) amortized enqueue/dequeue.',
          'Shunting-yard / stack-based infix-to-postfix respects operator precedence (^ right-associative > */ > +-).',
        ],
        practicalExample: {
          title: 'Evaluating Postfix Expression: 5 3 2 * + 9 -',
          description: 'Push 5, 3, 2 -> * pops 3,2 pushes 6 -> + pops 5,6 pushes 11 -> push 9 -> - pops 11,9 pushes 2.',
        },
        formulasAndDetails: [
          'Circular queue advance: idx = (idx + 1) % capacity',
          'Full condition (1-slot empty convention): (rear + 1) % N == front',
          'Length of circular queue: (rear - front + N) % N',
        ],
        comparisonTable: {
          title: 'Array vs Singly Linked List Operations',
          headers: ['Operation', 'Dynamic Array', 'Singly Linked List'],
          rows: [
            ['Index access [i]', 'O(1)', 'O(n)'],
            ['Insert/Delete at Front', 'O(n)', 'O(1)'],
            ['Insert at End', 'O(1) amortized', 'O(1) with tail ptr / O(n) without'],
            ['Extra pointer memory', 'None', '1 pointer per node'],
          ],
        },
        commonMisconceptions: [
          'Assuming insertion in the middle of a linked list is O(1) total (finding the position takes O(n)!).',
        ],
        examKeyPoints: [
          'Practice infix -> postfix -> evaluation by hand, and circular queue modular index wrap formulas.',
        ],
        studyOrder: {
          studyFirst: 'Arrays, Linked Lists, Stacks, Queues, Circular Queues',
          dependencies: 'Used in Tree/Graph traversals and OS Scheduling',
          memorize: 'Circular queue modulo formulas; infix-postfix precedence',
          understandPractically: 'Tracing pointer updates when reversing a linked list',
          frequentlyConfused: 'Prefix vs Postfix evaluation stack order (operand1 op operand2!)',
          numericalPractice: 'Postfix evaluation and circular queue front/rear states',
        },
      },
      resources: [
        ytSearch('dsa02-v1', SID, 'dsa-02', 'Stacks, Queues & Linked Lists', 'Jenny\'s Lectures CS IT', 'Beginner', 'Jenny Lectures linked list stack queue circular queue'),
        docLink('dsa02-d1', SID, 'dsa-02', 'Stack, Queue & Linked List Guide', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/data-structures/'),
      ],
    },
    {
      id: 'dsa-03',
      subjectId: SID,
      order: 3,
      title: 'Non-Linear Data Structures',
      subtopics: ['Binary Trees & Properties', 'Binary Search Trees (BST)', 'AVL Self-Balancing Trees', 'Binary Heaps & Priority Queues'],
      studyContent: {
        summary:
          'Trees and heaps organize hierarchical and priority-ordered data, enabling O(log n) search/insert/delete when balanced.',
        definitions: [
          { term: 'Binary Search Tree (BST)', definition: 'Binary tree where for every node, all left-subtree keys < node.key < all right-subtree keys.' },
          { term: 'AVL Tree', definition: 'Height-balanced BST where |height(left) - height(right)| <= 1 for every node, maintained via LL, RR, LR, RL rotations.' },
          { term: 'Binary Heap', definition: 'Complete binary tree stored in an array satisfying heap-order property (max-heap: parent >= children).' },
        ],
        coreConcepts: [
          'Binary tree facts: max nodes at level L (0-indexed) = 2^L; max nodes in tree of height h (edges) = 2^(h+1) - 1.',
          'BST inorder traversal ALWAYS yields keys in sorted ascending order.',
          'Degenerate (skewed) BST degrades search/insert/delete to O(n); AVL/Red-Black trees guarantee O(log n).',
          'Array-backed binary heap (0-indexed): parent = (i-1)//2, left = 2i+1, right = 2i+2; building a heap bottom-up takes O(n), NOT O(n log n)!',
        ],
        advancedConcepts: [
          'BST deletion with 2 children: replace node with its inorder successor (min of right subtree) or inorder predecessor (max of left subtree).',
          'AVL rotations: LL -> single right rotation; RR -> single left rotation; LR -> left on child then right on root; RL -> right on child then left on root.',
        ],
        diagramType: 'tree',
        practicalExample: {
          title: 'Reconstructing Unique Binary Tree from Traversals',
          description: 'Inorder + Preorder (or Inorder + Postorder) uniquely determines a binary tree; Preorder + Postorder alone does NOT unless the tree is full.',
        },
        formulasAndDetails: [
          'Full binary tree with L leaves has L - 1 internal nodes (total = 2L - 1)',
          '0-indexed heap: left = 2i+1, right = 2i+2, parent = floor((i-1)/2)',
          'Heapify / Build-Heap time complexity: O(n); Extract-Max: O(log n)',
        ],
        commonMisconceptions: [
          'Thinking building a binary heap from n elements takes O(n log n) (bottom-up Floyd heapify takes O(n)!).',
          'Thinking Preorder + Postorder uniquely defines any binary tree.',
        ],
        examKeyPoints: [
          'Memorize Build-Heap = O(n), BST inorder = sorted, AVL balance factor = {-1, 0, +1}, and unique tree reconstruction pairs.',
        ],
        studyOrder: {
          studyFirst: 'Binary tree properties, traversals, and BST operations',
          dependencies: 'Feeds into Tree Algorithms, Heapsort, and Database B-Trees',
          memorize: 'Heap index math, AVL 4 rotation cases, Build-Heap O(n)',
          understandPractically: 'Performing AVL rotations and BST 2-child deletions by hand',
          frequentlyConfused: 'BST (left < root < right) vs Heap (parent >= children, no left-right order)',
          numericalPractice: 'Array-to-heapify traces and AVL insertion rotations',
        },
      },
      resources: [
        ytSearch('dsa03-v1', SID, 'dsa-03', 'BST, AVL Rotations & Binary Heaps', 'Abdul Bari', 'Intermediate', 'Abdul Bari AVL tree heap heapify'),
        docLink('dsa03-d1', SID, 'dsa-03', 'Binary Trees, BST, AVL & Heaps', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/binary-search-tree-data-structure/'),
      ],
    },
    {
      id: 'dsa-04',
      subjectId: SID,
      order: 4,
      title: 'Searching Algorithms',
      subtopics: ['Linear & Sentinel Search', 'Binary Search Variants', 'Lower Bound & Upper Bound', 'Ternary & Interpolation Search'],
      studyContent: {
        summary:
          'Searching locates targets or decision thresholds. Binary search applies not only to sorted arrays, but also to any monotonic predicate ("binary search on the answer").',
        definitions: [
          { term: 'Binary Search', definition: 'Halves a sorted search interval each step, running in O(log n) worst-case time and O(1) iterative space.' },
          { term: 'Interpolation Search', definition: 'Estimates probe index proportionally for uniformly distributed sorted data: O(log log n) average, O(n) worst case.' },
        ],
        coreConcepts: [
          'Linear search works on unsorted data and linked lists in O(n).',
          'Binary search REQUIRES random access (arrays) AND sorted/monotonic ordering—linked-list binary search still takes O(n) due to traversal.',
          'Lower bound finds the first index where arr[i] >= target; upper bound finds the first index where arr[i] > target.',
        ],
        advancedConcepts: [
          'Binary search on rotated sorted arrays and monotonic feasibility functions (e.g., minimum capacity to ship within D days).',
        ],
        practicalExample: {
          title: 'First Occurrence Binary Search',
          description: 'When arr[mid] == target, record ans = mid and keep searching left (high = mid - 1) instead of returning immediately.',
        },
        formulasAndDetails: [
          'Max comparisons in binary search on n elements: floor(log2(n)) + 1',
          'For n = 1024, max comparisons = 11',
        ],
        commonMisconceptions: [
          'Thinking binary search achieves O(log n) on a sorted singly linked list.',
        ],
        examKeyPoints: [
          'Count exact binary search probes on a sample array and know Interpolation Search’s O(log log n) avg / O(n) worst.',
        ],
        studyOrder: {
          studyFirst: 'Linear vs Binary Search preconditions and midpoint math',
          dependencies: 'Used in BSTs, B-Trees, and Optimization problems',
          memorize: 'Max comparisons formula floor(log2(n)) + 1',
          understandPractically: 'Tracing low/mid/high on duplicate or missing targets',
          frequentlyConfused: 'Lower bound (>=) vs Upper bound (>)',
          numericalPractice: 'Counting exact probe sequence for a target key',
        },
      },
      resources: [
        ytSearch('dsa04-v1', SID, 'dsa-04', 'Binary Search & Variants', 'Abdul Bari', 'Beginner', 'Abdul Bari binary search algorithm'),
        docLink('dsa04-d1', SID, 'dsa-04', 'Searching Algorithms Overview', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/searching-algorithms/'),
      ],
    },
    {
      id: 'dsa-05',
      subjectId: SID,
      order: 5,
      title: 'Sorting Algorithms',
      subtopics: ['Bubble, Selection, Insertion Sort', 'Merge Sort & Quick Sort', 'Heap Sort & Counting/Radix Sort', 'Stability, In-Place & Comparison Lower Bound'],
      studyContent: {
        summary:
          'Sorting algorithms trade off time complexity (best/average/worst), auxiliary space, stability, and adaptivity on nearly sorted input.',
        definitions: [
          { term: 'Stable Sort', definition: 'Preserves the relative order of records that share equal sort keys.' },
          { term: 'In-Place Sort', definition: 'Uses O(1) (or O(log n) recursion stack) auxiliary space beyond the input array.' },
        ],
        coreConcepts: [
          'Comparison sorting lower bound: ANY comparison-based sort requires Omega(n log n) comparisons in the worst case (decision tree has n! leaves).',
          'Insertion Sort: O(n^2) worst/avg, O(n) best on nearly sorted arrays, stable, in-place.',
          'Selection Sort: ALWAYS O(n^2) comparisons, at most n - 1 swaps (minimizes writes), NOT stable in standard array form.',
          'Merge Sort: Theta(n log n) guaranteed all cases, stable, requires O(n) auxiliary space.',
          'Quick Sort: O(n log n) avg, O(n^2) worst (already sorted with naive first/last pivot), in-place O(log n) stack, NOT stable.',
          'Counting / Radix Sort: Non-comparison linear-time sorts O(n + k) / O(d(n + b)) when key range/digits are bounded.',
        ],
        advancedConcepts: [
          'Timsort (hybrid Merge + Insertion Sort used in Python and Java Objects) exploits natural sorted runs in real-world data.',
        ],
        practicalExample: {
          title: 'Tracing One Partition Pass of Quick Sort',
          description: 'With Lomuto partition on [10, 80, 30, 90, 40, 50, 70] (pivot=70): elements <= 70 move left -> [10, 30, 40, 50, 70, 90, 80], pivot settles at index 4.',
        },
        formulasAndDetails: [
          'Decision tree height lower bound: log2(n!) = Omega(n log n)',
          'Selection sort swaps: <= n - 1',
        ],
        comparisonTable: {
          title: 'Master Comparison of Sorting Algorithms',
          headers: ['Algorithm', 'Best', 'Average', 'Worst', 'Space', 'Stable'],
          rows: [
            ['Bubble Sort', 'O(n)', 'O(n^2)', 'O(n^2)', 'O(1)', 'Yes'],
            ['Selection Sort', 'O(n^2)', 'O(n^2)', 'O(n^2)', 'O(1)', 'No'],
            ['Insertion Sort', 'O(n)', 'O(n^2)', 'O(n^2)', 'O(1)', 'Yes'],
            ['Merge Sort', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(n)', 'Yes'],
            ['Quick Sort', 'O(n log n)', 'O(n log n)', 'O(n^2)', 'O(log n)', 'No'],
            ['Heap Sort', 'O(n log n)', 'O(n log n)', 'O(n log n)', 'O(1)', 'No'],
            ['Counting Sort', 'O(n+k)', 'O(n+k)', 'O(n+k)', 'O(n+k)', 'Yes'],
          ],
        },
        commonMisconceptions: [
          'Thinking Quick Sort is O(n log n) in the worst case or that it is stable.',
          'Thinking Heap Sort is stable (heapify swaps break relative order).',
        ],
        examKeyPoints: [
          'Memorize the full sorting comparison table (especially stability, best/worst cases, and Quick Sort pivot vulnerability).',
        ],
        studyOrder: {
          studyFirst: 'Quadratic sorts (adaptivity & swap count) then Merge/Quick/Heap',
          dependencies: 'Uses Recursion, Master Theorem, and Binary Heaps',
          memorize: 'Complete complexity/stability table & Omega(n log n) comparison bound',
          understandPractically: 'Dry-running Partition and Merge on 6–8 element arrays',
          frequentlyConfused: 'Merge Sort vs Quick Sort vs Heap Sort space and stability',
          numericalPractice: 'Counting inversions via Merge Sort and pass-by-pass traces',
        },
      },
      resources: [
        ytSearch('dsa05-v1', SID, 'dsa-05', 'Merge Sort, Quick Sort & Heap Sort', 'Abdul Bari', 'Intermediate', 'Abdul Bari merge sort quick sort heap sort'),
        docLink('dsa05-d1', SID, 'dsa-05', 'Sorting Algorithms Comparison', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/sorting-algorithms/'),
      ],
    },
    {
      id: 'dsa-06',
      subjectId: SID,
      order: 6,
      title: 'Hashing',
      subtopics: ['Hash Functions & Load Factor', 'Separate Chaining', 'Open Addressing (Linear, Quadratic, Double Hashing)', 'Clustering & Rehashing'],
      studyContent: {
        summary:
          'Hash tables achieve O(1) expected insert/search/delete by mapping keys via a hash function and resolving collisions via chaining or open addressing.',
        definitions: [
          { term: 'Load Factor (alpha)', definition: 'Ratio of stored elements n to table capacity m: alpha = n / m.' },
          { term: 'Primary Clustering', definition: 'Long contiguous runs of occupied slots formed under Linear Probing, degrading probe times.' },
        ],
        coreConcepts: [
          'Separate Chaining: each bucket holds a linked list/tree; alpha can exceed 1; expected lookup O(1 + alpha).',
          'Open Addressing (Linear Probing h(k, i) = (h(k) + i) % m): suffers from primary clustering; requires tombstone markers on deletion!',
          'Quadratic Probing h(k, i) = (h(k) + c1*i + c2*i^2) % m eliminates primary clustering but can have secondary clustering.',
          'Double Hashing h(k, i) = (h1(k) + i * h2(k)) % m avoids both primary and secondary clustering (h2(k) must never be 0 and must be coprime to m).',
        ],
        advancedConcepts: [
          'Cryptographic hashes (SHA-256) vs hash-table hashes (MurmurHash/SipHash): hash tables prioritize speed and uniform distribution rather than preimage resistance.',
        ],
        practicalExample: {
          title: 'Linear Probing Trace (m = 7, h(k) = k mod 7)',
          description: 'Insert 50(1), 700(0), 76(6), 85(1->collides->2), 92(1->collides 1,2->3).',
        },
        formulasAndDetails: [
          'Load factor alpha = n / m',
          'Linear probe: (h(k) + i) mod m',
          'Double hash: (h1(k) + i * h2(k)) mod m',
        ],
        commonMisconceptions: [
          'Deleting from an open-addressed table by simply setting the slot to EMPTY (breaks search chains for later keys; must mark DELETED/tombstone).',
        ],
        examKeyPoints: [
          'Practice exact slot placement for linear, quadratic, and double hashing tables by hand.',
        ],
        studyOrder: {
          studyFirst: 'Modulo hashing, load factor, and chaining vs open addressing',
          dependencies: 'Connects Programming HashMaps to Database Hash Indexing',
          memorize: 'Probing formulas, primary vs secondary clustering, tombstone rule',
          understandPractically: 'Inserting and deleting keys in a size-7/size-11 table',
          frequentlyConfused: 'Primary clustering (linear) vs Secondary clustering (quadratic)',
          numericalPractice: 'Computing exact slot indices and probe counts',
        },
      },
      resources: [
        ytSearch('dsa06-v1', SID, 'dsa-06', 'Hashing & Collision Resolution', 'Gate Smashers', 'Intermediate', 'Gate Smashers hashing collision resolution linear probing'),
        docLink('dsa06-d1', SID, 'dsa-06', 'Hashing Data Structure', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/hashing-data-structure/'),
      ],
    },
    {
      id: 'dsa-07',
      subjectId: SID,
      order: 7,
      title: 'Tree Algorithms',
      subtopics: ['Preorder, Inorder, Postorder, Level-Order', 'Height, Diameter & LCA', 'Expression Trees', 'Tree Serialization'],
      studyContent: {
        summary:
          'Tree algorithms traverse hierarchical nodes using DFS orders (Pre/In/Post) or BFS level-order and compute structural metrics like height, diameter, and Lowest Common Ancestor (LCA).',
        definitions: [
          { term: 'Tree Diameter', definition: 'Number of edges (or nodes) on the longest path between any two nodes in the tree (not necessarily passing through the root!).' },
          { term: 'Lowest Common Ancestor (LCA)', definition: 'Deepest node that is an ancestor of both target nodes u and v.' },
        ],
        coreConcepts: [
          'DFS Traversals: Preorder (Root-Left-Right), Inorder (Left-Root-Right), Postorder (Left-Right-Root) — all O(n) time, O(h) stack space.',
          'Level-Order Traversal uses a Queue in O(n) time and O(w) space (max width <= n/2).',
          'Postorder traversal is ideal for bottom-up computations (deleting a tree, computing subtree sizes/heights, evaluating expression trees).',
        ],
        advancedConcepts: [
          'Computing tree diameter in single O(n) postorder pass by updating `maxDiam = max(maxDiam, leftH + rightH)`.',
        ],
        practicalExample: {
          title: 'Expression Tree Traversal Mapping',
          description: 'Preorder gives Prefix notation; Inorder (with parentheses) gives Infix; Postorder gives Postfix notation.',
        },
        formulasAndDetails: [
          'Height of empty tree = -1 (edge convention) or 0 (node convention); single node = 0 edges / 1 node',
          'BST LCA(u, v): walk down while both u, v < root (go left) or both > root (go right)',
        ],
        commonMisconceptions: [
          'Assuming the diameter of a tree always passes through the root node.',
        ],
        examKeyPoints: [
          'Be fluent in converting between Preorder, Inorder, and Postorder outputs for any given binary tree.',
        ],
        studyOrder: {
          studyFirst: 'Recursive and iterative DFS traversals + Level-order BFS',
          dependencies: 'Builds directly on Non-Linear Data Structures',
          memorize: 'Pre/In/Post visit orders and expression-tree correspondence',
          understandPractically: 'Tracing postorder deletion and BST LCA queries',
          frequentlyConfused: 'Height vs Depth of a node (Height counts down to deepest leaf; Depth counts down from root)',
          numericalPractice: 'Deriving Postorder given Preorder + Inorder',
        },
      },
      resources: [
        ytSearch('dsa07-v1', SID, 'dsa-07', 'Tree Traversals & Tree Reconstruction', 'Jenny\'s Lectures CS IT', 'Intermediate', 'Jenny Lectures binary tree traversal preorder inorder postorder'),
        docLink('dsa07-d1', SID, 'dsa-07', 'Tree Traversals Guide', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/tree-traversals-inorder-preorder-and-postorder/'),
      ],
    },
    {
      id: 'dsa-08',
      subjectId: SID,
      order: 8,
      title: 'Graph Algorithms',
      subtopics: ['Adjacency Matrix vs Adjacency List', 'BFS & DFS', 'Topological Sort & Cycle Detection', 'Shortest Paths (Dijkstra, Bellman-Ford) & MST (Kruskal, Prim)'],
      studyContent: {
        summary:
          'Graph algorithms model networks, dependencies, and routing—spanning traversal (BFS/DFS), topological ordering, minimum spanning trees, and shortest paths.',
        definitions: [
          { term: 'BFS (Breadth-First Search)', definition: 'Queue-driven level-by-level traversal finding shortest paths in unweighted graphs in O(V + E).' },
          { term: 'Dijkstra’s Algorithm', definition: 'Greedy priority-queue shortest-path algorithm from a single source for graphs with NON-NEGATIVE edge weights.' },
          { term: 'Minimum Spanning Tree (MST)', definition: 'Acyclic subset of V - 1 edges connecting all V vertices of a weighted undirected graph with minimum total weight.' },
        ],
        coreConcepts: [
          'Adjacency Matrix: O(V^2) space, O(1) edge check. Adjacency List: O(V + E) space, optimal for sparse graphs.',
          'DFS detects cycles (back-edge in directed graphs) and computes topological sort on DAGs (Kahn’s BFS in-degree=0 or DFS finish reverse order).',
          'Dijkstra FAILS on negative-weight edges; Bellman-Ford handles negative weights in O(VE) and detects negative cycles.',
          'MST: Kruskal sorts edges O(E log E) using Union-Find (DSU); Prim grows a tree using a min-heap O(E log V).',
        ],
        advancedConcepts: [
          'Cut property of MSTs and Disjoint Set Union (Union by Rank + Path Compression achieving near-O(1) amortized alpha(V)).',
        ],
        practicalExample: {
          title: 'Why Dijkstra Fails on Negative Edges',
          description: 'Once Dijkstra pops a settled vertex u from the min-heap, it assumes d[u] is final; a later negative edge from a higher-distance node can invalidate d[u].',
        },
        formulasAndDetails: [
          'BFS / DFS with adjacency list: O(V + E); with adjacency matrix: O(V^2)',
          'Dijkstra with binary min-heap: O((V + E) log V)',
          'MST always has exactly V - 1 edges (if graph is connected)',
        ],
        comparisonTable: {
          title: 'Shortest Path & MST Algorithms',
          headers: ['Algorithm', 'Problem', 'Negative Weights?', 'Complexity (Adj List)'],
          rows: [
            ['BFS', 'Unweighted Shortest Path', 'N/A (unit)', 'O(V + E)'],
            ['Dijkstra', 'Single-Source Shortest Path', 'No', 'O((V + E) log V)'],
            ['Bellman-Ford', 'Single-Source Shortest Path', 'Yes (detects neg cycle)', 'O(V * E)'],
            ['Floyd-Warshall', 'All-Pairs Shortest Path', 'Yes (no neg cycle)', 'O(V^3)'],
            ['Kruskal / Prim', 'Minimum Spanning Tree', 'Yes (undirected)', 'O(E log E) / O(E log V)'],
          ],
        },
        commonMisconceptions: [
          'Thinking shortest-path tree and Minimum Spanning Tree are the same thing.',
          'Running Dijkstra on graphs with negative edges.',
        ],
        examKeyPoints: [
          'Be ready to trace BFS queue order, DFS discovery/finish order, Dijkstra distance updates, and Kruskal edge selection step-by-step.',
        ],
        studyOrder: {
          studyFirst: 'Graph representations, BFS, DFS',
          dependencies: 'Applies Queues, Stacks, Heaps, and Greedy Choice',
          memorize: 'Algorithm complexities and Dijkstra negative-weight limitation',
          understandPractically: 'Dry-running Dijkstra and Kruskal on 5–6 node weighted graphs',
          frequentlyConfused: 'Dijkstra (shortest path from source) vs Prim (minimum total spanning tree)',
          numericalPractice: 'Edge relaxation tables and MST total cost calculations',
        },
      },
      resources: [
        ytSearch('dsa08-v1', SID, 'dsa-08', 'BFS, DFS, Dijkstra, Kruskal & Prim', 'Abdul Bari', 'Intermediate', 'Abdul Bari Dijkstra Kruskal Prim BFS DFS'),
        docLink('dsa08-d1', SID, 'dsa-08', 'Graph Algorithms Overview', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/graph-data-structure-and-algorithms/'),
      ],
    },
    {
      id: 'dsa-09',
      subjectId: SID,
      order: 9,
      title: 'Algorithm Design Techniques',
      subtopics: ['Divide and Conquer', 'Greedy Algorithms', 'Dynamic Programming (Memoization & Tabulation)', 'Backtracking & Branch-and-Bound'],
      studyContent: {
        summary:
          'Algorithm design paradigms solve distinct structural classes: Divide & Conquer for independent splits, Greedy for locally optimal matroid/interval structures, and DP for overlapping subproblems.',
        definitions: [
          { term: 'Optimal Substructure', definition: 'Optimal solution to a problem contains optimal solutions to its subproblems.' },
          { term: 'Overlapping Subproblems', definition: 'Recursive decomposition visits the exact same subproblem states repeatedly, enabling DP caching.' },
        ],
        coreConcepts: [
          'Fractional Knapsack -> Greedy (sort by value/weight ratio) in O(n log n).',
          '0/1 Knapsack -> Dynamic Programming O(n * W) pseudo-polynomial (Greedy fails!).',
          'Classic DP problems: Fibonacci, LCS O(mn), Edit Distance O(mn), Matrix Chain Multiplication O(n^3), Coin Change.',
          'Activity Selection / Interval Scheduling -> Greedy by earliest finish time.',
        ],
        advancedConcepts: [
          'Top-down Memoization vs Bottom-up Tabulation (tabulation enables space optimization from O(nW) to O(W)).',
        ],
        practicalExample: {
          title: '0/1 Knapsack DP Transition',
          description: 'If weight[i] <= w: dp[i][w] = max(dp[i-1][w], val[i] + dp[i-1][w - weight[i]]).',
        },
        formulasAndDetails: [
          'LCS recurrence: match -> 1 + dp[i-1][j-1]; mismatch -> max(dp[i-1][j], dp[i][j-1])',
          'MCM recurrence: dp[i][j] = min_k (dp[i][k] + dp[k+1][j] + p[i-1]*p[k]*p[j])',
        ],
        commonMisconceptions: [
          'Thinking 0/1 Knapsack complexity O(nW) is strictly polynomial (it is pseudo-polynomial because W is a numeric value, exponential in bit length log W).',
        ],
        examKeyPoints: [
          'Know which classic problems use Greedy (Huffman, Fractional Knapsack, Activity Selection, Kruskal, Prim) vs DP (0/1 Knapsack, LCS, Bellman-Ford, Floyd-Warshall).',
        ],
        studyOrder: {
          studyFirst: 'Identifying Optimal Substructure and Overlapping Subproblems',
          dependencies: 'Builds on Algorithmic Thinking and Recursion',
          memorize: 'Greedy vs DP problem classification list and DP recurrences',
          understandPractically: 'Filling a small 2D DP table for LCS or 0/1 Knapsack',
          frequentlyConfused: 'Fractional Knapsack (Greedy) vs 0/1 Knapsack (DP)',
          numericalPractice: 'Computing 4x4 DP table cells by hand',
        },
      },
      resources: [
        ytSearch('dsa09-v1', SID, 'dsa-09', 'Dynamic Programming & Greedy Algorithms', 'Abdul Bari', 'Advanced', 'Abdul Bari dynamic programming greedy knapsack LCS'),
        docLink('dsa09-d1', SID, 'dsa-09', 'Dynamic Programming Patterns', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/dynamic-programming/'),
      ],
    },
    {
      id: 'dsa-10',
      subjectId: SID,
      order: 10,
      title: 'Advanced Data Structures',
      subtopics: ['Trie (Prefix Tree)', 'Disjoint Set Union (Union-Find)', 'Segment Tree & Fenwick Tree (BIT)', 'B-Trees & Red-Black Trees Overview'],
      studyContent: {
        summary:
          'Specialized structures handle prefix matching (Tries), dynamic connectivity (DSU), fast range queries/updates (Segment/Fenwick trees), and disk-friendly indexing (B/B+ trees).',
        definitions: [
          { term: 'Trie', definition: 'Multi-way prefix tree storing strings character-by-character along edges, enabling O(L) lookup independent of dictionary size.' },
          { term: 'Segment Tree', definition: 'Binary tree over array intervals supporting O(log n) range queries (sum/min/max) and point/range updates.' },
        ],
        coreConcepts: [
          'Trie lookup/insert takes O(L) where L is word length—superior to hash tables for prefix autocomplete.',
          'DSU with Path Compression + Union by Rank supports nearly O(1) connectivity queries for Kruskal’s MST.',
          'Fenwick Tree (Binary Indexed Tree) uses `idx & -idx` lowbit isolation for compact O(log n) prefix sums in O(n) space.',
          'Red-Black Trees relax AVL height slightly (max height 2*log2(n+1)) for fewer rotations on insert/delete.',
        ],
        advancedConcepts: [
          'Lazy propagation on Segment Trees achieves O(log n) range-update + range-query.',
        ],
        practicalExample: {
          title: 'Trie Node Space vs Lookup Speed',
          description: 'Checking if 1,000,000 words contain prefix "comp" takes only 4 pointer hops in a Trie.',
        },
        formulasAndDetails: [
          'Segment Tree array size: 4 * n safe bound',
          'BIT parent/next step: idx += idx & (-idx) / idx -= idx & (-idx)',
        ],
        commonMisconceptions: [
          'Thinking Tries always save memory over hash tables (Tries can consume substantial pointer overhead for sparse alphabets).',
        ],
        examKeyPoints: [
          'Match use cases to structures: Prefix autocomplete -> Trie; Dynamic components -> DSU; Range sum + updates -> Segment/Fenwick Tree; Disk pages -> B+ Tree.',
        ],
        studyOrder: {
          studyFirst: 'Tries and Disjoint Set Union (DSU)',
          dependencies: 'Connects Trees & Graphs to Database Indexing',
          memorize: 'Use-case mapping and 4n Segment Tree bound',
          understandPractically: 'Tracing Union-Find parent array with path compression',
          frequentlyConfused: 'Trie vs BST for strings; Segment Tree vs Prefix Sum (static vs mutable)',
          numericalPractice: 'Tracing DSU find/union operations',
        },
      },
      resources: [
        ytSearch('dsa10-v1', SID, 'dsa-10', 'Tries, Disjoint Set & Segment Trees', 'Abdul Bari', 'Advanced', 'disjoint set union trie segment tree'),
        docLink('dsa10-d1', SID, 'dsa-10', 'Trie & Disjoint Set Data Structures', 'GeeksforGeeks', 'Advanced', 'https://www.geeksforgeeks.org/trie-insert-and-search/'),
      ],
    },
    {
      id: 'dsa-11',
      subjectId: SID,
      order: 11,
      title: 'String Algorithms',
      subtopics: ['Naive Pattern Matching', 'KMP (Knuth-Morris-Pratt) & LPS Array', 'Rabin-Karp Rolling Hash', 'Z-Algorithm & Palindrome Basics'],
      studyContent: {
        summary:
          'Exact string matching optimizes worst-case O(nm) naive comparison down to O(n + m) linear time using failure/prefix tables (KMP) or O(n + m) expected time using rolling hashes (Rabin-Karp).',
        definitions: [
          { term: 'LPS Array (Longest Proper Prefix which is also Suffix)', definition: 'Precomputed O(m) failure table in KMP allowing the pattern pointer to resume without backtracking text pointer i.' },
          { term: 'Rolling Hash', definition: 'Hash computed over a sliding text window in O(1) per shift by subtracting the outgoing character and adding the incoming character.' },
        ],
        coreConcepts: [
          'Naive matching takes O(n * m) worst case (e.g., text "AAAA...AB", pattern "AAAB").',
          'KMP guarantees O(n + m) worst-case time and O(m) space, never moving the text index backward.',
          'Rabin-Karp is ideal for multi-pattern / plagiarism detection in O(n + m) average, though spurious hash collisions yield O(nm) worst case.',
        ],
        advancedConcepts: [
          'Two-pointer palindrome check takes O(n) time and O(1) space; Longest Palindromic Substring DP takes O(n^2) (or O(n) via Manacher).',
        ],
        practicalExample: {
          title: 'Computing KMP LPS Array for "ABABC"',
          description: 'Pattern "ABABC" -> LPS = [0, 0, 1, 2, 0]. Notice index 3 ("ABAB") has longest proper prefix-suffix "AB" of length 2.',
        },
        formulasAndDetails: [
          'Naive: O(n * m) worst | KMP: Theta(n + m) worst | Rabin-Karp: O(n + m) avg, O(n * m) worst',
        ],
        commonMisconceptions: [
          'Allowing the whole string itself as a "proper" prefix in LPS (proper prefix must be strictly shorter than the substring).',
        ],
        examKeyPoints: [
          'Be able to construct an LPS array for a 5–7 character pattern and compare KMP vs Rabin-Karp worst cases.',
        ],
        studyOrder: {
          studyFirst: 'Naive failure case, then KMP LPS construction and Rabin-Karp concept',
          dependencies: 'Builds on Strings & Hashing',
          memorize: 'KMP Theta(n + m) worst vs Rabin-Karp O(nm) worst',
          understandPractically: 'Computing LPS arrays for patterns like "AABAACAABAA"',
          frequentlyConfused: 'Substring (contiguous) vs Subsequence (LCS)',
          numericalPractice: 'LPS array values for given patterns',
        },
      },
      resources: [
        ytSearch('dsa11-v1', SID, 'dsa-11', 'KMP & Rabin-Karp Pattern Matching', 'Abdul Bari', 'Advanced', 'Abdul Bari KMP Rabin Karp string matching'),
        docLink('dsa11-d1', SID, 'dsa-11', 'KMP Algorithm for Pattern Searching', 'GeeksforGeeks', 'Advanced', 'https://www.geeksforgeeks.org/kmp-algorithm-for-pattern-searching/'),
      ],
    },
    {
      id: 'dsa-12',
      subjectId: SID,
      order: 12,
      title: 'Complexity and Optimization',
      subtopics: ['Amortized Analysis (Aggregate, Accounting, Potential)', 'P vs NP & NP-Completeness Basics', 'Space Optimization in DP', 'Cache Locality & Practical Speed'],
      studyContent: {
        summary:
          'Advanced complexity analysis explains amortized bounds (like dynamic array resizing), classifies intractable NP-complete problems, and optimizes space and cache performance.',
        definitions: [
          { term: 'Amortized Time', definition: 'Worst-case average cost per operation over any sequence of m operations (e.g., O(1) dynamic vector push_back).' },
          { term: 'NP-Complete', definition: 'Problems in NP (verifiable in polynomial time) to which every other problem in NP can be polynomial-time reduced.' },
        ],
        coreConcepts: [
          'Aggregate analysis of dynamic array doubling: n insertions cost n + (1 + 2 + 4 + ... + n) < 3n -> O(1) amortized per push.',
          'Class P (solvable in polynomial time) subset of NP (solution verifiable in polynomial time). Canonical NP-complete: SAT, 3-SAT, TSP (decision), Vertex Cover, Clique, 0/1 Knapsack (weakly NP-complete).',
          'NP-hard problems are at least as hard as NP-complete, but might not even lie in NP (e.g., Halting Problem is undecidable & NP-hard).',
        ],
        advancedConcepts: [
          'Rolling 1D DP array compression reduces O(nW) space in 0/1 Knapsack to O(W) by iterating capacity backward.',
        ],
        practicalExample: {
          title: 'Why 0/1 Knapsack 1D Array Iterates Capacity Backward',
          description: 'Iterating w from W down to weight[i] ensures dp[w - weight[i]] holds values from row i - 1 rather than already-updated row i.',
        },
        formulasAndDetails: [
          'Geometric resize cost: sum_{k=0}^{log n} 2^k < 2n',
          'P subseteq NP; NP-Complete = NP intersect NP-Hard',
        ],
        commonMisconceptions: [
          'Thinking NP stands for "Non-Polynomial" (false! NP stands for Nondeterministic Polynomial time).',
          'Assuming every NP-hard problem is in NP.',
        ],
        examKeyPoints: [
          'Remember NP = Nondeterministic Polynomial, and know canonical P vs NP-Complete examples.',
        ],
        studyOrder: {
          studyFirst: 'Amortized dynamic array proof and P / NP / NP-Complete / NP-Hard Venn relationships',
          dependencies: 'Synthesizes all DSA algorithm design and complexity topics',
          memorize: 'NP = Nondeterministic Polynomial; canonical NP-complete list',
          understandPractically: 'Why backward loop order preserves 0/1 vs unbounded knapsack semantics',
          frequentlyConfused: 'NP-Complete vs NP-Hard; Average-case vs Amortized analysis',
          numericalPractice: 'Aggregate cost across resize operations',
        },
      },
      resources: [
        ytSearch('dsa12-v1', SID, 'dsa-12', 'P vs NP, NP-Complete & Amortized Analysis', 'Abdul Bari', 'Advanced', 'Abdul Bari NP hard NP complete P NP'),
        docLink('dsa12-d1', SID, 'dsa-12', 'NP-Completeness & Complexity Classes', 'GeeksforGeeks', 'Advanced', 'https://www.geeksforgeeks.org/types-of-complexity-classes-p-np-conp-np-hard-and-np-complete/'),
      ],
    },
  ],
};
