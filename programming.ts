import type { McqQuestion } from '../../types/nsct';
import { makeQ } from './helpers';

const S = 'programming';

export const programmingQuestions: McqQuestion[] = [
  makeQ({
    id: 'prog-q01',
    subjectId: S,
    topicId: 'prog-09',
    difficulty: 4,
    concept: 'C++ Virtual vs Static Dispatch',
    statement: 'What does the following C++ program print?',
    codeSnippet: `#include <iostream>
using namespace std;
class Base {
public:
    void f() { cout << "B1 "; }
    virtual void g() { cout << "B2"; }
};
class Derived : public Base {
public:
    void f() { cout << "D1 "; }
    void g() override { cout << "D2"; }
};
int main() {
    Base* p = new Derived();
    p->f();
    p->g();
}`,
    codeLanguage: 'cpp',
    options: ['B1 B2', 'B1 D2', 'D1 B2', 'D1 D2'],
    correctIndex: 1,
    explanation: 'In C++, non-virtual methods (`f()`) bind statically using the pointer type (`Base*`), printing `B1`. Virtual methods (`g()`) bind dynamically via the vtable to the runtime object (`Derived`), printing `D2`.',
    wrongOptionExplanations: [
      'Incorrect: `g()` is virtual, so it dispatches to `Derived::g()`.',
      'Correct: Static binding for non-virtual `f()`, dynamic dispatch for virtual `g()`.',
      'Incorrect: Reverses static and virtual binding.',
      'Incorrect: Assumes Java semantics where all non-private instance methods are virtual by default.',
    ],
  }),
  makeQ({
    id: 'prog-q02',
    subjectId: S,
    topicId: 'prog-05',
    difficulty: 3,
    concept: 'Python Mutable Default Argument Trap',
    statement: 'What is the output of this Python snippet?',
    codeSnippet: `def append_tag(tag, tags=[]):
    tags.append(tag)
    return tags

print(append_tag("cs"))
print(append_tag("se"))`,
    codeLanguage: 'python',
    options: [
      "['cs'] then ['se']",
      "['cs'] then ['cs', 'se']",
      "['cs', 'se'] then ['cs', 'se']",
      'TypeError: mutable default argument not allowed',
    ],
    correctIndex: 1,
    explanation: 'Python evaluates default parameter expressions ONCE at function definition time (`def`), not per call. Both calls mutate the same underlying list object.',
    wrongOptionExplanations: [
      'Incorrect: A fresh list is NOT allocated on each invocation.',
      'Correct: First call prints `["cs"]`; second call appends to the same list and prints `["cs", "se"]`.',
      'Incorrect: First print happens before the second call executes.',
      'Incorrect: Python allows mutable defaults syntactically (even though it is a classic trap).',
    ],
  }),
  makeQ({
    id: 'prog-q03',
    subjectId: S,
    topicId: 'prog-05',
    difficulty: 4,
    concept: 'Java Pass-by-Value of Object References',
    statement: 'What does the following Java program print?',
    codeSnippet: `class Box { int v = 10; }
public class Main {
    static void modify(Box b) {
        b.v = 20;
        b = new Box();
        b.v = 99;
    }
    public static void main(String[] args) {
        Box box = new Box();
        modify(box);
        System.out.println(box.v);
    }
}`,
    codeLanguage: 'java',
    options: ['10', '20', '99', 'Compilation error'],
    correctIndex: 1,
    explanation: 'Java passes object references BY VALUE. `b.v = 20` mutates the original Box object on the heap. Reassigning `b = new Box()` only changes the local parameter copy `b`, leaving `box` in `main` pointing to the object with `v = 20`.',
    wrongOptionExplanations: [
      'Incorrect: `b.v = 20` mutates the shared object before `b` is reassigned.',
      'Correct: Heap mutation persists (20), while parameter rebinding stays local.',
      'Incorrect: Would happen only if Java passed variables by reference like C++ `Box*&`.',
      'Incorrect: Code compiles cleanly.',
    ],
  }),
  makeQ({
    id: 'prog-q04',
    subjectId: S,
    topicId: 'prog-03',
    difficulty: 3,
    concept: 'Chained Relational Comparison (C++ vs Python)',
    statement: 'Given `x = 15`, what does `(1 < x < 10)` evaluate to in C++ vs Python?',
    options: [
      'True in both C++ and Python',
      'False in both C++ and Python',
      'True (1) in C++, False in Python',
      'False (0) in C++, True in Python',
    ],
    correctIndex: 2,
    explanation: 'Python supports mathematical chained comparisons (`1 < 15 and 15 < 10` -> `False`). C++ parses left-to-right: `(1 < 15)` evaluates to integer `1`, then `1 < 10` evaluates to `1` (true)!',
    wrongOptionExplanations: [
      'Incorrect: Python checks `15 < 10` which is False.',
      'Incorrect: C++ evaluates `(1 < x)` to `1` and `1 < 10` to `true`.',
      'Correct: Classic C++ vs Python operator semantics distinction.',
      'Incorrect: Reverses the two languages.',
    ],
  }),
  makeQ({
    id: 'prog-q05',
    subjectId: S,
    topicId: 'prog-02',
    difficulty: 2,
    concept: 'Negative Integer Division Across Languages',
    statement: 'What is the result of `-7 / 2` in Java and `-7 // 2` in Python respectively?',
    options: ['-3 in Java, -3 in Python', '-4 in Java, -4 in Python', '-3 in Java, -4 in Python', '-4 in Java, -3 in Python'],
    correctIndex: 2,
    explanation: 'Java/C++ integer division truncates toward zero (`-3.5 -> -3`). Python floor division `//` floors toward negative infinity (`-3.5 -> -4`).',
    wrongOptionExplanations: [
      'Incorrect: Python `//` floors toward -infinity, not 0.',
      'Incorrect: Java truncates toward 0.',
      'Correct: Java gives -3, Python gives -4.',
      'Incorrect: Reverses truncation and flooring.',
    ],
  }),
  makeQ({
    id: 'prog-q06',
    subjectId: S,
    topicId: 'prog-07',
    difficulty: 3,
    concept: 'Java String Pool vs Heap Reference',
    statement: 'What is the output of this Java snippet?',
    codeSnippet: `String a = "NSCT";
String b = "NSCT";
String c = new String("NSCT");
System.out.println((a == b) + " " + (a == c) + " " + a.equals(c));`,
    codeLanguage: 'java',
    options: ['true true true', 'true false true', 'false false true', 'true false false'],
    correctIndex: 1,
    explanation: 'String literals `a` and `b` point to the same interned instance in the String Pool (`a == b` is true). `new String("NSCT")` allocates a distinct heap object (`a == c` is false), while `.equals()` compares characters (`true`).',
    wrongOptionExplanations: [
      'Incorrect: `new String(...)` bypasses literal reference reuse.',
      'Correct: Pool literals match `==`; `new String` differs by `==` but matches `.equals()`.',
      'Incorrect: Compile-time identical string literals share the same pooled reference.',
      'Incorrect: `a.equals(c)` compares content, which is equal.',
    ],
  }),
  makeQ({
    id: 'prog-q07',
    subjectId: S,
    topicId: 'prog-08',
    difficulty: 4,
    concept: 'Python Shallow List Multiplication',
    statement: 'What does the following Python code output?',
    codeSnippet: `m = [[1, 2]] * 3
m[0][0] = 9
print(m)`,
    codeLanguage: 'python',
    options: [
      '[[9, 2], [1, 2], [1, 2]]',
      '[[9, 2], [9, 2], [9, 2]]',
      '[[9, 9], [1, 2], [1, 2]]',
      'TypeError: list multiplication creates immutable tuples',
    ],
    correctIndex: 1,
    explanation: '`[[1, 2]] * 3` replicates the REFERENCE to the same inner list 3 times rather than cloning it. Mutating `m[0][0]` updates all 3 row references.',
    wrongOptionExplanations: [
      'Incorrect: Happens only with `[[1, 2] for _ in range(3)]`.',
      'Correct: All 3 outer slots reference the identical inner list.',
      'Incorrect: Only index 0 inside the inner list is modified.',
      'Incorrect: Lists remain mutable.',
    ],
  }),
  makeQ({
    id: 'prog-q08',
    subjectId: S,
    topicId: 'prog-11',
    difficulty: 4,
    concept: 'Exception Handling try-finally Execution',
    statement: 'What does this Java method print and return?',
    codeSnippet: `static int test() {
    try {
        System.out.print("T");
        return 10;
    } catch (Exception e) {
        System.out.print("C");
        return 20;
    } finally {
        System.out.print("F");
    }
}`,
    codeLanguage: 'java',
    options: [
      'Prints T and returns 10',
      'Prints TF and returns 10',
      'Prints FT and returns 10',
      'Prints TCF and returns 20',
    ],
    correctIndex: 1,
    explanation: '`try` prints "T" and prepares return value 10, then `finally` ALWAYS executes before returning, printing "F", after which 10 is returned.',
    wrongOptionExplanations: [
      'Incorrect: `return` inside `try` does NOT bypass `finally`.',
      'Correct: Prints "TF" and returns 10.',
      'Incorrect: `try` runs before `finally`.',
      'Incorrect: No exception is thrown, so `catch` is skipped.',
    ],
  }),
  makeQ({
    id: 'prog-q09',
    subjectId: S,
    topicId: 'prog-04',
    difficulty: 3,
    concept: 'Python Loop-else Semantics',
    statement: 'What is printed by the Python code below?',
    codeSnippet: `for n in [2, 4, 6]:
    if n == 4:
        continue
    if n == 5:
        break
else:
    print("Done")`,
    codeLanguage: 'python',
    options: [
      'Nothing is printed',
      'Done',
      'Done is printed twice',
      'SyntaxError: else cannot follow for',
    ],
    correctIndex: 1,
    explanation: 'A `for-else` `else` block executes whenever the loop exhausts naturally WITHOUT hitting `break`. Here `continue` skips n=4, and n=5 never occurs, so `break` never fires and `"Done"` prints once.',
    wrongOptionExplanations: [
      'Incorrect: `continue` does NOT suppress the loop `else` clause—only `break` does.',
      'Correct: Loop finishes without `break`, triggering `else`.',
      'Incorrect: `else` executes at most once after the loop.',
      'Incorrect: `for-else` is valid Python syntax.',
    ],
  }),
  makeQ({
    id: 'prog-q10',
    subjectId: S,
    topicId: 'prog-10',
    difficulty: 4,
    concept: 'C++ Pointer Arithmetic & Dereferencing',
    statement: 'Assuming `int` is 4 bytes, what does the following C++ code print?',
    codeSnippet: `int arr[] = {10, 20, 30, 40};
int* p = arr + 1;
cout << *(p + 2) - *p;`,
    codeLanguage: 'cpp',
    options: ['10', '20', '30', '8'],
    correctIndex: 1,
    explanation: '`arr` decays to `&arr[0]`. `p = arr + 1` points to `arr[1]` (20). `p + 2` points to `arr[3]` (40). Thus `*(p + 2) - *p = 40 - 20 = 20`.',
    wrongOptionExplanations: [
      'Incorrect: Off-by-one indexing mistake.',
      'Correct: 40 - 20 = 20.',
      'Incorrect: Subtracted arr[0] instead of arr[1].',
      'Incorrect: Confuses pointer stride bytes (2 * 4 = 8) with dereferenced array values.',
    ],
    isNumerical: true,
  }),
  makeQ({
    id: 'prog-q11',
    subjectId: S,
    topicId: 'prog-13',
    difficulty: 4,
    concept: 'Python Generator Lazy Evaluation',
    statement: 'What is printed by the following Python generator snippet?',
    codeSnippet: `def gen():
    yield 1
    yield 2
    return 3

g = gen()
print(next(g), next(g))`,
    codeLanguage: 'python',
    options: ['1 2', '1 3', '2 3', 'StopIteration before printing'],
    correctIndex: 0,
    explanation: 'The first `next(g)` runs up to `yield 1` (returns 1). The second `next(g)` resumes and runs to `yield 2` (returns 2). `return 3` would only raise `StopIteration(3)` on a third `next(g)`.',
    wrongOptionExplanations: [
      'Correct: Yields 1 and 2 cleanly on the first two `next()` calls.',
      'Incorrect: `yield 2` pauses before `return 3`.',
      'Incorrect: Skips first yield.',
      'Incorrect: `StopIteration` only triggers after the final yield is exhausted.',
    ],
  }),
  makeQ({
    id: 'prog-q12',
    subjectId: S,
    topicId: 'prog-14',
    difficulty: 3,
    concept: 'Python GIL vs Multiprocessing',
    statement: 'A Python script performs heavy numerical prime factorization across 8 CPU cores. Replacing `threading.Thread` with `multiprocessing.Process` speeds it up ~7x, while `threading` gave almost no speedup. Why?',
    options: [
      'Python threads cannot share memory.',
      'CPython’s Global Interpreter Lock (GIL) allows only one thread to execute Python bytecode at a time per process.',
      'Processes automatically use GPU acceleration.',
      '`threading` only works on network sockets.',
    ],
    correctIndex: 1,
    explanation: 'Under CPython, the GIL serializes bytecode execution across threads in the same process, blocking true multi-core CPU parallelism. Separate processes each get their own interpreter and GIL.',
    wrongOptionExplanations: [
      'Incorrect: Threads DO share process memory (that is why the GIL exists to protect CPython refcounts).',
      'Correct: GIL restricts CPU-bound multithreading in CPython.',
      'Incorrect: Processes run on CPU cores unless explicitly coded for GPU.',
      'Incorrect: `threading` works for any I/O-bound concurrency.',
    ],
    isScenario: true,
  }),
  makeQ({
    id: 'prog-q13',
    subjectId: S,
    topicId: 'prog-09',
    difficulty: 4,
    concept: 'C++ Virtual Destructor Requirement',
    statement: 'In C++, what risk arises when deleting a `Derived` object through a `Base*` pointer if `Base`’s destructor is NOT declared `virtual`?',
    options: [
      'Compile-time error refusing `delete basePtr;`.',
      'Undefined Behavior and leaked `Derived` resources because `~Derived()` may never be invoked.',
      'Automatic garbage collection pauses the process.',
      '`Base`’s constructor runs a second time.',
    ],
    correctIndex: 1,
    explanation: 'Without a `virtual` destructor on a polymorphic base class, `delete basePtr` triggers Undefined Behavior (typically calling only `~Base()` and skipping `~Derived()`).',
    wrongOptionExplanations: [
      'Incorrect: C++ compiles it without error, making the bug silent.',
      'Correct: Always declare `virtual ~Base()` on polymorphic base classes.',
      'Incorrect: C++ has no automatic GC.',
      'Incorrect: Constructors are never re-run on delete.',
    ],
  }),
  makeQ({
    id: 'prog-q14',
    subjectId: S,
    topicId: 'prog-16',
    difficulty: 3,
    concept: 'Liskov Substitution Principle (SOLID)',
    statement: 'A `Square` class inherits from `Rectangle`, overriding `setWidth(w)` and `setHeight(h)` to force both dimensions equal. Client code expecting `r.setWidth(5); r.setHeight(4); assert(r.area() == 20)` fails when passed a `Square`. Which SOLID principle is violated?',
    options: [
      'Single Responsibility Principle',
      'Open/Closed Principle',
      'Liskov Substitution Principle',
      'Dependency Inversion Principle',
    ],
    correctIndex: 2,
    explanation: 'Liskov Substitution Principle states that objects of a subtype must be substitutable for supertype objects without breaking behavioral invariants expected by clients.',
    wrongOptionExplanations: [
      'Incorrect: SRP concerns cohesive reasons for a module to change.',
      'Incorrect: OCP concerns extensibility without modifying existing code.',
      'Correct: Classic Square-Rectangle LSP behavioral contract violation.',
      'Incorrect: DIP concerns depending on abstractions over concrete implementations.',
    ],
  }),
  makeQ({
    id: 'prog-q15',
    subjectId: S,
    topicId: 'prog-11',
    difficulty: 2,
    concept: 'Java Checked vs Unchecked Exceptions',
    statement: 'Which Java exception is CHECKED (must be caught or declared in `throws` at compile time)?',
    options: ['NullPointerException', 'ArrayIndexOutOfBoundsException', 'ArithmeticException', 'IOException'],
    correctIndex: 3,
    explanation: '`IOException` inherits directly from `Exception` (not `RuntimeException`), making it a checked exception enforced by `javac`. The other three extend `RuntimeException` (unchecked).',
    wrongOptionExplanations: [
      'Incorrect: RuntimeException subclass (unchecked).',
      'Incorrect: RuntimeException subclass (unchecked).',
      'Incorrect: RuntimeException subclass (unchecked).',
      'Correct: `IOException` is a checked exception in Java.',
    ],
  }),
  makeQ({
    id: 'prog-q16',
    subjectId: S,
    topicId: 'prog-02',
    difficulty: 4,
    concept: 'Java Autoboxing Integer Cache',
    statement: 'What does this Java code print?',
    codeSnippet: `Integer a = 100, b = 100;
Integer x = 200, y = 200;
System.out.println((a == b) + " " + (x == y));`,
    codeLanguage: 'java',
    options: ['true true', 'false false', 'true false', 'false true'],
    correctIndex: 2,
    explanation: 'Java’s `Integer.valueOf()` caches boxed `Integer` objects for values `-128` to `127`. Thus `a` and `b` (100) reference the same cached object (`a == b` is true), while 200 allocates two separate objects (`x == y` is false).',
    wrongOptionExplanations: [
      'Incorrect: Default cache stops at 127.',
      'Incorrect: [-128, 127] are cached.',
      'Correct: 100 hits the Integer cache; 200 creates two distinct objects.',
      'Incorrect: Reverses the cached range.',
    ],
  }),
  makeQ({
    id: 'prog-q17',
    subjectId: S,
    topicId: 'prog-08',
    difficulty: 3,
    concept: 'Python Dictionary Key Hashability',
    statement: 'Which of the following is VALID as a Python dictionary key?',
    options: [
      '[1, 2, 3]',
      '{1, 2, 3}',
      '(1, "NSCT", (2, 3))',
      '([1, 2], 3)',
    ],
    correctIndex: 2,
    explanation: 'Dictionary keys must be immutable and hashable. Lists and sets are mutable (unhashable), and a tuple containing a list `([1, 2], 3)` is also unhashable! Only `(1, "NSCT", (2, 3))` contains purely immutable elements.',
    wrongOptionExplanations: [
      'Incorrect: `list` is mutable and unhashable.',
      'Incorrect: `set` is mutable and unhashable (`frozenset` is hashable).',
      'Correct: Nested tuple of immutable types is hashable.',
      'Incorrect: A tuple is only hashable if ALL of its nested elements are hashable.',
    ],
  }),
  makeQ({
    id: 'prog-q18',
    subjectId: S,
    topicId: 'prog-03',
    difficulty: 3,
    concept: 'Bitwise Power-of-Two Check',
    statement: 'For any positive integer `n > 0`, what does the bitwise expression `(n & (n - 1)) == 0` test?',
    options: [
      'Whether `n` is an even number',
      'Whether `n` is a prime number',
      'Whether `n` is an exact power of 2',
      'Whether all bits of `n` are 1',
    ],
    correctIndex: 2,
    explanation: '`n & (n - 1)` clears the lowest set `1` bit of `n`. A positive integer is an exact power of 2 iff it has exactly one `1` bit, so clearing it leaves `0`.',
    wrongOptionExplanations: [
      'Incorrect: Evenness is tested by `(n & 1) == 0`.',
      'Incorrect: Cannot test primality in O(1) bitwise.',
      'Correct: Powers of 2 have a single set bit.',
      'Incorrect: All-1s is tested by `(n & (n + 1)) == 0`.',
    ],
  }),
  makeQ({
    id: 'prog-q19',
    subjectId: S,
    topicId: 'prog-15',
    difficulty: 3,
    concept: 'Loop-Invariant String Complexity',
    statement: 'What is the time complexity of this C code for a string `s` of length `n`?',
    codeSnippet: `int vowels = 0;
for (int i = 0; i < strlen(s); i++) {
    if (s[i] == 'a' || s[i] == 'e') vowels++;
}`,
    codeLanguage: 'cpp',
    options: ['O(1)', 'O(log n)', 'O(n)', 'O(n^2)'],
    correctIndex: 3,
    explanation: 'In C, `strlen(s)` scans until `\\0` in O(n) time. Placing `strlen(s)` inside the loop termination condition re-scans the string on every single iteration, producing O(n^2) total time!',
    wrongOptionExplanations: [
      'Incorrect: Scans the entire string.',
      'Incorrect: Increments linearly by 1.',
      'Incorrect: O(n) only if `len = strlen(s)` is cached before the loop.',
      'Correct: O(n) iterations × O(n) `strlen` per check = O(n^2).',
    ],
  }),
  makeQ({
    id: 'prog-q20',
    subjectId: S,
    topicId: 'prog-01',
    difficulty: 3,
    concept: 'Python LEGB Scope & UnboundLocalError',
    statement: 'What happens when the following Python code runs?',
    codeSnippet: `x = 10
def f():
    print(x)
    x = 20
f()`,
    codeLanguage: 'python',
    options: [
      'Prints 10',
      'Prints 20',
      'Prints None',
      'Raises UnboundLocalError',
    ],
    correctIndex: 3,
    explanation: 'Because `x = 20` appears inside `f()`, Python treats `x` as a LOCAL variable throughout the entire body of `f()`. Attempting `print(x)` before local assignment raises `UnboundLocalError` unless `global x` is declared.',
    wrongOptionExplanations: [
      'Incorrect: Assignment anywhere in `f()` makes `x` local, hiding the global `x`.',
      'Incorrect: `print(x)` runs before `x = 20`.',
      'Incorrect: Local unbound variables raise an exception rather than defaulting to None.',
      'Correct: Classic Python `UnboundLocalError` scope rule.',
    ],
  }),
  makeQ({
    id: 'prog-q21',
    subjectId: S,
    topicId: 'prog-13',
    difficulty: 5,
    concept: 'Java Generics Type Erasure',
    statement: 'Why does `if (obj instanceof List<String>)` fail to compile in Java?',
    options: [
      'Java does not support the `instanceof` operator on interfaces.',
      'Java generics use Type Erasure, removing `<String>` type arguments at compile time so `List<String>` is indistinguishable from `List<?>` at runtime.',
      '`List` is a primitive type in Java.',
      'Because `String` is final and cannot be used as a generic type parameter.',
    ],
    correctIndex: 1,
    explanation: 'Java preserves backward compatibility via Type Erasure: `List<String>` and `List<Integer>` compile to the identical raw `List` class at runtime, making runtime parameterized type checks impossible.',
    wrongOptionExplanations: [
      'Incorrect: `obj instanceof List<?>` compiles cleanly on interfaces.',
      'Correct: Type Erasure strips generic parameters before bytecode runtime.',
      'Incorrect: `List` is an interface in `java.util`.',
      'Incorrect: Final classes like `String` and `Integer` are routinely used as generic type arguments.',
    ],
  }),
  makeQ({
    id: 'prog-q22',
    subjectId: S,
    topicId: 'prog-12',
    difficulty: 2,
    concept: 'Python __name__ == "__main__"',
    statement: 'If file `utils.py` contains `print(__name__)` at top level and is imported via `import utils` inside `app.py`, what gets printed when running `python app.py`?',
    options: ['__main__', 'utils', 'app', 'Nothing is printed until a function in utils is called'],
    correctIndex: 1,
    explanation: 'When imported as a module, a file’s `__name__` is set to its module name (`"utils"`). Only the directly executed entry script has `__name__ == "__main__"`.',
    wrongOptionExplanations: [
      'Incorrect: `"__main__"` is assigned only to `app.py` (the entry script).',
      'Correct: Imported modules receive their module name.',
      'Incorrect: `app` is the importer, not `utils`.',
      'Incorrect: Top-level statements execute once upon first import.',
    ],
  }),
  makeQ({
    id: 'prog-q23',
    subjectId: S,
    topicId: 'prog-06',
    difficulty: 3,
    concept: 'C++ / Java Newline Stream Buffer Pitfall',
    statement: 'In Java, calling `int age = sc.nextInt(); String name = sc.nextLine();` when the user types `21` and presses Enter causes `name` to become `""` (empty string). Why?',
    options: [
      '`nextInt()` consumes only the digits `21` and leaves the trailing newline `\\n` in the input buffer, which `nextLine()` immediately reads.',
      '`nextLine()` cannot be called on a `Scanner` after numeric methods.',
      'Java strings default to empty unless trimmed.',
      '`nextInt()` clears the entire stream after returning.',
    ],
    correctIndex: 0,
    explanation: 'Token-based readers (`nextInt()`, C++ `cin >>`) leave the delimiter (`\\n`) in the buffer; the subsequent `nextLine()`/`getline()` reads up to that leftover `\\n` and returns empty string.',
    wrongOptionExplanations: [
      'Correct: Always consume the leftover newline before calling `nextLine()`/`getline()`.',
      'Incorrect: It can be called after consuming the leftover newline.',
      'Incorrect: `nextLine()` actually reads the empty slice before `\\n`.',
      'Incorrect: It leaves `\\n` behind rather than clearing it.',
    ],
  }),
  makeQ({
    id: 'prog-q24',
    subjectId: S,
    topicId: 'prog-10',
    difficulty: 4,
    concept: 'Garbage Collection & Cyclic References',
    statement: 'Why does CPython supplement its primary Reference Counting memory manager with a cyclic Garbage Collector?',
    options: [
      'Reference counting cannot allocate memory on the heap.',
      'Two unreachable objects referencing each other keep reference counts >= 1 and would never be freed by reference counting alone.',
      'Reference counting only tracks integer variables.',
      'To convert Python bytecode into native machine code.',
    ],
    correctIndex: 1,
    explanation: 'If object A points to B and B points to A, dropping all external variables leaves both with refcount = 1. Pure reference counting leaks this cycle; CPython’s cyclic GC detects and collects unreachable reference cycles.',
    wrongOptionExplanations: [
      'Incorrect: Allocator handles heap allocation independently.',
      'Correct: Reference cycles defeat pure reference counting.',
      'Incorrect: Refcounting applies to all PyObject instances.',
      'Incorrect: That describes JIT compilation, not GC.',
    ],
  }),
  makeQ({
    id: 'prog-q25',
    subjectId: S,
    topicId: 'prog-09',
    difficulty: 5,
    concept: 'C++ Object Slicing',
    statement: 'In C++, `void printShape(Shape s)` takes a base `Shape` BY VALUE, and the caller passes a `Circle` subclass instance. Why does `s.draw()` invoke `Shape::draw()` even if `draw()` is `virtual`?',
    options: [
      'Pass-by-value copies only the `Shape` subobject into parameter `s` ("object slicing"), changing `s`’s dynamic type to `Shape`.',
      'Virtual functions never work inside standalone functions.',
      'C++ prohibits passing derived classes to base parameters.',
      'Because `Circle` has a private vtable.',
    ],
    correctIndex: 0,
    explanation: 'Passing a derived object by value to a base parameter slices off derived members and copies only the `Shape` base portion, setting the vptr to `Shape`’s vtable. Always pass polymorphically via `const Shape&` or `Shape*`.',
    wrongOptionExplanations: [
      'Correct: Object slicing strips derived state and vtable identity.',
      'Incorrect: Virtual dispatch works normally on references/pointers inside any function.',
      'Incorrect: Derived-to-base conversion is legal, just sliced when by-value.',
      'Incorrect: vtables are compiler internals, not access-controlled.',
    ],
  }),
];
