import type { SyllabusSubject } from '../../types/nsct';
import { docLink, ytSearch } from './helpers';

const SID = 'operating-systems';

export const osSubject: SyllabusSubject = {
  id: SID,
  code: 'NSCT-04',
  name: 'Operating Systems',
  shortName: 'Operating Systems',
  weightage: 5,
  mockQuestionCount: 5,
  description:
    'Core systems principles covering processes, threads, CPU scheduling calculations, concurrency synchronization, deadlocks, virtual memory, page replacement, and disk/file management.',
  focusNote:
    'Accounts for 5% of the NSCT blueprint. Frequently tests numerical CPU scheduling (turnaround & waiting times), Banker’s safety sequences, and FIFO/LRU page fault counts.',
  topics: [
    {
      id: 'os-01',
      subjectId: SID,
      order: 1,
      title: 'Introduction to Operating Systems',
      subtopics: ['OS Roles & Resource Management', 'Batch, Time-Sharing, Real-Time OS', 'Dual-Mode Operation (User vs Kernel)', 'System Calls'],
      studyContent: {
        summary:
          'An Operating System acts as a resource allocator and control program mediating between user applications and physical hardware using hardware-enforced privilege separation.',
        definitions: [
          { term: 'Dual-Mode Operation', definition: 'Hardware mode bit separating User Mode (restricted instructions) from Kernel Mode (privileged hardware/I/O access).' },
          { term: 'System Call', definition: 'Programmatic interface (via software interrupt/trap) allowing user-space programs to request privileged kernel services.' },
        ],
        coreConcepts: [
          'Multiprogramming maximizes CPU utilization by keeping multiple jobs in memory; Time-sharing (multitasking) switches rapidly for interactive response time.',
          'Hard Real-Time OS guarantees strict deterministic deadlines; Soft Real-Time prioritizes critical tasks without absolute hardware deadlines.',
          'Privileged instructions (halting CPU, modifying page tables, disabling interrupts) trap if attempted in User Mode.',
        ],
        advancedConcepts: [
          'Hardware interrupts (asynchronous I/O/timer) vs Traps/Exceptions (synchronous divide-by-zero, page fault, syscall).',
        ],
        practicalExample: {
          title: 'User-to-Kernel Transition on read()',
          description: 'Calling read() triggers a trap instruction, flips mode bit to Kernel (0), executes disk driver, then returns to User Mode (1).',
        },
        formulasAndDetails: [
          'Mode bit: 0 = Kernel Mode, 1 = User Mode',
        ],
        commonMisconceptions: [
          'Confusing multiprogramming (CPU kept busy when one job waits for I/O) with multiprocessing (multiple physical CPUs/cores).',
        ],
        examKeyPoints: [
          'Know examples of privileged instructions and the distinction between interrupts (hardware/async) and traps (software/sync).',
        ],
        studyOrder: {
          studyFirst: 'OS generations and User/Kernel mode transitions',
          dependencies: 'Prerequisite for OS Structures and Process Management',
          memorize: 'Interrupt vs Trap; Multiprogramming vs Time-sharing',
          understandPractically: 'Tracing a syscall lifecycle across user/kernel boundary',
          frequentlyConfused: 'Multiprogramming vs Multiprocessing vs Multitasking',
          numericalPractice: 'CPU utilization = 1 - p^n (n processes each waiting p fraction on I/O)',
        },
      },
      resources: [
        ytSearch('os01-v1', SID, 'os-01', 'Operating System Basics & Dual Mode', 'Neso Academy', 'Beginner', 'Neso Academy operating system dual mode system calls'),
        docLink('os01-d1', SID, 'os-01', 'Introduction to Operating Systems', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/introduction-of-operating-system-set-1/'),
      ],
    },
    {
      id: 'os-02',
      subjectId: SID,
      order: 2,
      title: 'Operating System Structures',
      subtopics: ['Monolithic Kernel', 'Microkernel', 'Layered & Modular Kernels', 'Virtual Machines & Containers'],
      studyContent: {
        summary:
          'OS kernel architectures balance raw syscall performance (monolithic) against fault isolation and modularity (microkernel and hybrid designs).',
        definitions: [
          { term: 'Monolithic Kernel', definition: 'Runs core OS services (scheduler, memory, file systems, drivers) in a single shared kernel address space for fast direct calls.' },
          { term: 'Microkernel', definition: 'Keeps only minimal IPC, basic scheduling, and low-level memory in kernel mode; runs file systems and drivers in user space.' },
        ],
        coreConcepts: [
          'Monolithic (Linux, traditional Unix): high performance, single failure can crash entire kernel.',
          'Microkernel (QNX, Mach): strong fault isolation and security, higher IPC message-passing overhead.',
          'Type-1 (bare-metal) vs Type-2 (hosted) hypervisors vs OS-level containers sharing the host kernel.',
        ],
        advancedConcepts: [
          'Loadable Kernel Modules (LKMs) combine monolithic in-kernel speed with modular extensibility.',
        ],
        practicalExample: {
          title: 'Driver Crash Isolation',
          description: 'A buggy user-space file system server crashing in a microkernel can be restarted without panicking the kernel.',
        },
        formulasAndDetails: [
          'Monolithic = direct function call in kernel space; Microkernel = IPC context switches between user servers',
        ],
        commonMisconceptions: [
          'Assuming containers run a separate guest OS kernel (containers share the host OS kernel via namespaces and cgroups).',
        ],
        examKeyPoints: [
          'Contrast Monolithic vs Microkernel trade-offs (performance vs IPC overhead/isolation) and Type-1 vs Type-2 hypervisors.',
        ],
        studyOrder: {
          studyFirst: 'Monolithic vs Microkernel vs Hybrid architectures',
          dependencies: 'Connects to Virtualization & Cloud Computing',
          memorize: 'Microkernel IPC overhead vs Monolithic fault radius',
          understandPractically: 'Comparing VMs (full guest kernel) vs Containers (shared kernel)',
          frequentlyConfused: 'Type-1 bare-metal hypervisor vs Type-2 hosted hypervisor',
          numericalPractice: 'Context-switch overhead comparisons in microkernel IPC',
        },
      },
      resources: [
        ytSearch('os02-v1', SID, 'os-02', 'Monolithic vs Microkernel OS Structures', 'Gate Smashers', 'Beginner', 'Gate Smashers monolithic microkernel OS structure'),
        docLink('os02-d1', SID, 'os-02', 'Operating System Structures', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/operating-system-services-and-structures/'),
      ],
    },
    {
      id: 'os-03',
      subjectId: SID,
      order: 3,
      title: 'Process Management',
      subtopics: ['Process States & Lifecycle', 'Process Control Block (PCB)', 'Context Switching', 'fork() & exec()'],
      studyContent: {
        summary:
          'A process is an active program in execution represented by a Process Control Block (PCB) and transitioning among New, Ready, Running, Waiting/Blocked, and Terminated states.',
        definitions: [
          { term: 'Process Control Block (PCB)', definition: 'Kernel data structure storing PID, process state, program counter, CPU registers, memory pointers, and open file descriptors.' },
          { term: 'Context Switch', definition: 'Saving the outgoing process’s registers/PC into its PCB and loading the incoming process’s PCB state.' },
        ],
        coreConcepts: [
          '5-state model: New -> Ready -> Running -> Waiting (I/O) -> Ready -> Terminated.',
          'Running -> Waiting occurs on I/O or lock wait; Running -> Ready occurs on timer quantum expiry or higher-priority preemption.',
          'Unix `fork()` creates a child copy returning 0 to the child and child PID (> 0) to the parent; n consecutive unconditional `fork()` calls create 2^n total processes (2^n - 1 children).',
        ],
        advancedConcepts: [
          'Zombie process (terminated child whose exit status parent hasn’t waited for) vs Orphan process (running child whose parent exited, adopted by init/PID 1).',
        ],
        diagramType: 'process_states',
        practicalExample: {
          title: 'Counting Processes from Consecutive fork() Calls',
          description: '3 sequential `fork()` calls in C produce 2^3 = 8 total processes (1 original + 7 new children).',
          code: `fork();\nfork();\nfork();\nprintf("NSCT\\n"); // Prints 8 times!`,
          language: 'cpp',
        },
        formulasAndDetails: [
          'n consecutive fork() calls -> 2^n total processes, 2^n - 1 child processes',
        ],
        commonMisconceptions: [
          'Thinking a process transitions directly from Waiting to Running (it ALWAYS goes Waiting -> Ready -> Running!).',
        ],
        examKeyPoints: [
          'Memorize the Waiting -> Ready -> Running rule and `2^n` fork() formula (watch for `&&` / `||` short-circuit fork puzzles!).',
        ],
        studyOrder: {
          studyFirst: '5-state process diagram and PCB contents',
          dependencies: 'Feeds directly into CPU Scheduling and Thread Management',
          memorize: 'Valid state transitions and 2^n fork() formula',
          understandPractically: 'Tracing fork() process trees with conditional branches',
          frequentlyConfused: 'Zombie vs Orphan process; Program (passive) vs Process (active)',
          numericalPractice: 'fork() count with && / || short-circuiting',
        },
      },
      resources: [
        ytSearch('os03-v1', SID, 'os-03', 'Process States, PCB & fork() System Call', 'Neso Academy', 'Intermediate', 'Neso Academy process states PCB fork'),
        docLink('os03-d1', SID, 'os-03', 'Process Management & States', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/states-of-a-process-in-operating-systems/'),
      ],
    },
    {
      id: 'os-04',
      subjectId: SID,
      order: 4,
      title: 'CPU Scheduling',
      subtopics: ['FCFS & Convoy Effect', 'SJF & SRTF', 'Priority Scheduling & Aging', 'Round Robin (RR) & Time Quantum'],
      studyContent: {
        summary:
          'CPU scheduling allocates CPU cores to ready processes to optimize turnaround time, waiting time, response time, and throughput.',
        definitions: [
          { term: 'Turnaround Time (TAT)', definition: 'Completion Time minus Arrival Time (CT - AT).' },
          { term: 'Waiting Time (WT)', definition: 'Turnaround Time minus CPU Burst Time (TAT - BT).' },
          { term: 'Response Time', definition: 'First CPU dispatch time minus Arrival Time.' },
        ],
        coreConcepts: [
          'FCFS (non-preemptive): simple, starvation-free, suffers from Convoy Effect (short jobs stuck behind one long CPU-bound job).',
          'SJF (non-preemptive) and SRTF (preemptive Shortest Remaining Time First) minimize average waiting time, but can starve long jobs.',
          'Priority Scheduling risks starvation of low-priority jobs—solved by Aging (gradually increasing priority over wait time).',
          'Round Robin (preemptive with quantum q): fair response time; very large q degenerates to FCFS, very small q causes excessive context-switch overhead.',
        ],
        advancedConcepts: [
          'Multi-Level Feedback Queue (MLFQ) dynamically demotes CPU-bound jobs and boosts interactive/aging jobs.',
        ],
        practicalExample: {
          title: 'Scheduling Calculation Table',
          description: 'If P1(AT=0, BT=6), P2(AT=1, BT=2) under SRTF: P1 runs 0–1 (rem 5), P2 runs 1–3 (CT=3), P1 runs 3–8 (CT=8). Avg WT = ((8-0-6) + (3-1-2))/2 = 1.0.',
        },
        formulasAndDetails: [
          'TAT = CT - AT',
          'WT = TAT - BT',
          'CPU Utilization = (Total Burst Time / Total Schedule Length) * 100%',
        ],
        comparisonTable: {
          title: 'CPU Scheduling Algorithms',
          headers: ['Algorithm', 'Preemptive?', 'Starvation?', 'Key Property'],
          rows: [
            ['FCFS', 'No', 'No', 'Convoy effect'],
            ['SJF', 'No', 'Yes', 'Optimal avg WT (non-preemptive)'],
            ['SRTF', 'Yes', 'Yes', 'Optimal avg WT (overall)'],
            ['Round Robin', 'Yes', 'No', 'Good response time, depends on q'],
            ['Priority', 'Either', 'Yes (fix: Aging)', 'Urgency-ordered execution'],
          ],
        },
        commonMisconceptions: [
          'Forgetting to subtract Arrival Time (AT) when computing Turnaround Time.',
        ],
        examKeyPoints: [
          'Always draw a Gantt chart first for NSCT CPU scheduling numericals before computing CT, TAT, and WT.',
        ],
        studyOrder: {
          studyFirst: 'TAT/WT formulas and Gantt chart construction',
          dependencies: 'Requires Process States',
          memorize: 'TAT = CT - AT, WT = TAT - BT, Aging fixes starvation',
          understandPractically: 'Drawing Gantt charts for SRTF and Round Robin with varying arrival times',
          frequentlyConfused: 'Waiting Time vs Response Time (equal only in non-preemptive scheduling)',
          numericalPractice: '3–5 process Gantt chart tables for FCFS, SJF, SRTF, RR',
        },
      },
      resources: [
        ytSearch('os04-v1', SID, 'os-04', 'CPU Scheduling Numericals (FCFS, SJF, SRTF, RR)', 'Gate Smashers', 'Intermediate', 'Gate Smashers CPU scheduling FCFS SJF SRTF Round Robin'),
        docLink('os04-d1', SID, 'os-04', 'CPU Scheduling in Operating Systems', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/cpu-scheduling-in-operating-systems/'),
      ],
    },
    {
      id: 'os-05',
      subjectId: SID,
      order: 5,
      title: 'Thread Management',
      subtopics: ['Process vs Thread Resources', 'User-Level vs Kernel-Level Threads', 'Multithreading Models (M:1, 1:1, M:N)', 'Thread Pools'],
      studyContent: {
        summary:
          'Threads are lightweight execution units within a process that share code, data, heap, and open files while maintaining private registers, program counter, and execution stack.',
        definitions: [
          { term: 'Thread-Private State', definition: 'Thread ID, Program Counter (PC), CPU registers, and call stack.' },
          { term: 'Process-Shared State', definition: 'Virtual address space (code, global data, heap), open file descriptors, and signal handlers.' },
        ],
        coreConcepts: [
          'Context switching between threads of the SAME process avoids flushing TLB/address space mappings, making it far faster than process switching.',
          'User-Level Threads (M:1): fast switching in user space, but one blocking syscall blocks ALL threads in the process and cannot use multiple CPU cores.',
          'Kernel-Level Threads (1:1, used by modern Linux/Windows): true multi-core parallelism and non-blocking independent syscalls, slightly heavier creation/switch.',
        ],
        advancedConcepts: [
          'Thread pools bound concurrency and eliminate repeated thread creation/destruction overhead.',
        ],
        practicalExample: {
          title: 'What Threads Share vs Own',
          description: 'Two threads inside one process share `malloc()` heap pointers directly, but each has its own local stack variables.',
        },
        formulasAndDetails: [
          'Shared: Code + Data + Heap + Files | Private: Stack + Registers + PC',
        ],
        commonMisconceptions: [
          'Thinking threads inside the same process have isolated stacks OR isolated heaps (stacks are private; heap is shared!).',
        ],
        examKeyPoints: [
          'Memorize exact shared vs per-thread items and the Many-to-One blocking/multi-core limitation.',
        ],
        studyOrder: {
          studyFirst: 'Shared vs private thread state',
          dependencies: 'Connects Process Management to Concurrency & Synchronization',
          memorize: 'Stack/PC/Registers = private; Heap/Code/Data/Files = shared',
          understandPractically: 'Comparing M:1, 1:1, and M:N threading models',
          frequentlyConfused: 'User-level vs Kernel-level blocking syscall behavior',
          numericalPractice: 'Comparing thread vs process context-switch steps',
        },
      },
      resources: [
        ytSearch('os05-v1', SID, 'os-05', 'Threads, User vs Kernel Threads', 'Neso Academy', 'Intermediate', 'Neso Academy multithreading models user kernel threads'),
        docLink('os05-d1', SID, 'os-05', 'Threads in Operating Systems', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/thread-in-operating-system/'),
      ],
    },
    {
      id: 'os-06',
      subjectId: SID,
      order: 6,
      title: 'Concurrency and Synchronization',
      subtopics: ['Critical Section Problem', 'Mutex Locks & Spinlocks', 'Counting & Binary Semaphores', 'Classic Sync Problems (Producer-Consumer, Readers-Writers)'],
      studyContent: {
        summary:
          'Synchronization primitives prevent race conditions in critical sections while preserving Mutual Exclusion, Progress, and Bounded Waiting.',
        definitions: [
          { term: 'Critical Section Requirements', definition: '1. Mutual Exclusion (at most 1 inside), 2. Progress (outside processes cannot block entry indefinitely), 3. Bounded Waiting (no starvation).' },
          { term: 'Semaphore (wait/P, signal/V)', definition: 'Integer synchronization variable accessed only through atomic wait(S) (decrements, blocks if < 0) and signal(S) (increments, wakes waiting).' },
        ],
        coreConcepts: [
          'Mutex vs Binary Semaphore: a Mutex has strict ownership (only the thread that locked it can unlock it); a Semaphore can be signaled by any thread (ideal for ordering/signaling).',
          'Spinlock busy-waits in a loop—wasted CPU on single-core systems, useful only for very short critical sections on multi-core CPUs.',
          'Producer-Consumer uses 3 semaphores: `mutex` (1), `empty` (N), `full` (0). Wait order matters: acquire `empty`/`full` BEFORE `mutex`, or deadlock occurs!',
        ],
        advancedConcepts: [
          'Peterson’s algorithm satisfies all 3 critical-section requirements in software for 2 processes (assuming sequential memory consistency).',
        ],
        practicalExample: {
          title: 'Deadlock from Swapped Semaphore Order in Producer',
          description: 'If Producer calls wait(mutex) BEFORE wait(empty) when buffer is full, Producer holds mutex forever while Consumer waits on mutex to free a slot!',
        },
        formulasAndDetails: [
          'Semaphore S initialized to k allows k processes simultaneously; negative S magnitude = number of blocked processes',
        ],
        commonMisconceptions: [
          'Using wait(mutex) before wait(empty) in Bounded Buffer (classic deadlock trap!).',
        ],
        examKeyPoints: [
          'Practice semaphore value traces (S starts at X, m P() ops and n V() ops -> final S = X - m + n) and critical section conditions.',
        ],
        studyOrder: {
          studyFirst: '3 Critical Section requirements and Semaphore P/V semantics',
          dependencies: 'Leads directly to Deadlocks',
          memorize: 'Mutual Exclusion, Progress, Bounded Waiting; Producer-Consumer semaphore order',
          understandPractically: 'Tracing Producer-Consumer and Dining Philosophers deadlock cases',
          frequentlyConfused: 'Mutex (ownership) vs Binary Semaphore (signaling)',
          numericalPractice: 'Final semaphore value after P() and V() sequences',
        },
      },
      resources: [
        ytSearch('os06-v1', SID, 'os-06', 'Semaphores, Mutex & Critical Section', 'Gate Smashers', 'Intermediate', 'Gate Smashers semaphores critical section producer consumer'),
        docLink('os06-d1', SID, 'os-06', 'Process Synchronization & Semaphores', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/semaphores-in-process-synchronization/'),
      ],
    },
    {
      id: 'os-07',
      subjectId: SID,
      order: 7,
      title: 'Deadlocks',
      subtopics: ['4 Coffman Necessary Conditions', 'Resource Allocation Graphs (RAG)', 'Deadlock Prevention vs Avoidance', 'Banker’s Algorithm'],
      studyContent: {
        summary:
          'Deadlock occurs when a set of processes are permanently blocked waiting for resources held by each other. Prevention breaks one of the 4 Coffman conditions; Avoidance runs Banker’s safety check.',
        definitions: [
          { term: 'Coffman Conditions (All 4 Required)', definition: '1. Mutual Exclusion, 2. Hold and Wait, 3. No Preemption, 4. Circular Wait.' },
          { term: 'Safe State', definition: 'There exists at least one execution sequence <P1, P2, ..., Pn> where every process can obtain its remaining Need from Available + resources freed by earlier processes.' },
        ],
        coreConcepts: [
          'Single-instance Resource Allocation Graph (RAG): cycle is BOTH necessary and sufficient for deadlock. Multi-instance RAG: cycle is necessary, NOT sufficient.',
          'Deadlock Prevention breaks Circular Wait via global resource ordering (always request lower-numbered lock before higher-numbered lock).',
          'Banker’s Algorithm computes Need = Max - Allocation and iteratively finds a process with Need <= Work (Work += Allocation).',
          'Unsafe state does NOT guarantee deadlock—it means the OS can no longer guarantee deadlock will be avoided.',
        ],
        advancedConcepts: [
          'Minimum resources R to guarantee deadlock freedom for P processes each needing at most K instances: R >= P*(K - 1) + 1.',
        ],
        practicalExample: {
          title: 'Deadlock-Free Resource Bound',
          description: '3 processes each needing max 4 tape drives: worst-case hold without completing is 3 * (4 - 1) = 9. Adding 1 more (10 drives) guarantees at least one completes.',
        },
        formulasAndDetails: [
          'Need[i] = Max[i] - Allocation[i]',
          'Minimum deadlock-free units: R = sum(Max_i - 1) + 1',
        ],
        commonMisconceptions: [
          'Assuming an unsafe state means the system is already deadlocked.',
          'Assuming a cycle in a multi-instance RAG always means deadlock.',
        ],
        examKeyPoints: [
          'Master Banker’s Algorithm safety sequence tables and the `P*(K - 1) + 1` resource bound formula!',
        ],
        studyOrder: {
          studyFirst: '4 Coffman conditions and Resource Allocation Graphs',
          dependencies: 'Builds on Concurrency & Synchronization',
          memorize: '4 Coffman conditions; Need = Max - Allocation; P(K-1)+1 formula',
          understandPractically: 'Executing Banker’s safety algorithm on 4–5 processes',
          frequentlyConfused: 'Deadlock Prevention (structural rule) vs Avoidance (runtime Banker check)',
          numericalPractice: 'Banker’s safe sequence and minimum resource units',
        },
      },
      resources: [
        ytSearch('os07-v1', SID, 'os-07', 'Deadlocks & Banker’s Algorithm Solved', 'Gate Smashers', 'Intermediate', 'Gate Smashers deadlock Bankers algorithm'),
        docLink('os07-d1', SID, 'os-07', 'Deadlock & Banker’s Algorithm', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/bankers-algorithm-in-operating-system-2/'),
      ],
    },
    {
      id: 'os-08',
      subjectId: SID,
      order: 8,
      title: 'Memory Management',
      subtopics: ['Logical vs Physical Address', 'Contiguous Allocation & Fragmentation', 'Paging, Page Tables & TLB', 'Virtual Memory & Page Replacement (FIFO, LRU, Optimal)'],
      studyContent: {
        summary:
          'Memory management maps virtual addresses to physical frames via paging and TLBs, eliminating external fragmentation and enabling virtual memory via demand paging.',
        definitions: [
          { term: 'Internal vs External Fragmentation', definition: 'Internal: wasted unused bytes INSIDE an allocated fixed block/page. External: free memory split into non-contiguous holes too small for a request.' },
          { term: 'Translation Lookaside Buffer (TLB)', definition: 'Fast associative hardware cache storing recent page-to-frame translations.' },
          { term: 'Thrashing', definition: 'System spends more time swapping pages between RAM and disk than executing instructions because working sets exceed physical frames.' },
        ],
        coreConcepts: [
          'Paging eliminates external fragmentation (only minor internal fragmentation in the final page). Segmentation suffers external fragmentation.',
          'Logical address split: page number p (high bits) + page offset d (low log2(pageSize) bits).',
          'Effective Memory Access Time (EMAT) with TLB hit ratio h, TLB lookup t, memory access m: EMAT = h*(t + m) + (1 - h)*(t + 2m).',
          'Page replacement: Optimal (Belady’s, lowest faults, impossible online), FIFO (suffers Belady’s Anomaly—more frames can cause MORE faults!), LRU (stack algorithm, no Belady anomaly).',
        ],
        advancedConcepts: [
          'Effective Access Time under page fault rate p: EAT = (1 - p)*memTime + p*pageFaultServiceTime.',
        ],
        diagramType: 'memory_hierarchy',
        practicalExample: {
          title: 'Logical Address Translation Math',
          description: '32-bit virtual address with 4 KB (2^12) page size -> 12 offset bits, 20 page-number bits (2^20 pages).',
        },
        formulasAndDetails: [
          'Offset bits = log2(Page Size)',
          'Page Table Size = Number of Pages * Page Table Entry Size',
          'EMAT (single-level page table) = h*(t + m) + (1 - h)*(t + 2m)',
        ],
        commonMisconceptions: [
          'Thinking increasing physical frames ALWAYS reduces page faults under FIFO (Belady’s Anomaly disproves this!).',
        ],
        examKeyPoints: [
          'Practice FIFO, LRU, and Optimal page fault traces on 3-frame and 4-frame reference strings, plus address-bit splits and EMAT calculations.',
        ],
        studyOrder: {
          studyFirst: 'Paging address split (p, d) and fragmentation types',
          dependencies: 'Connects OS to Computer Architecture',
          memorize: 'EMAT formula, Belady’s anomaly (FIFO), offset bit formula',
          understandPractically: 'Tracing FIFO and LRU page fault counts on reference strings',
          frequentlyConfused: 'Internal vs External fragmentation; Paging vs Segmentation',
          numericalPractice: 'Page table size, EMAT with TLB, and page replacement faults',
        },
      },
      resources: [
        ytSearch('os08-v1', SID, 'os-08', 'Paging, TLB & Page Replacement Numericals', 'Gate Smashers', 'Intermediate', 'Gate Smashers paging TLB FIFO LRU page replacement'),
        docLink('os08-d1', SID, 'os-08', 'Virtual Memory & Page Replacement', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/page-replacement-algorithms-in-operating-systems/'),
      ],
    },
    {
      id: 'os-09',
      subjectId: SID,
      order: 9,
      title: 'File System Management',
      subtopics: ['File Metadata & Directories', 'Contiguous, Linked & Indexed Allocation', 'Unix Inodes', 'Free-Space Management'],
      studyContent: {
        summary:
          'File systems organize persistent bytes into named files and directories using contiguous, linked, or indexed (inode) block allocation strategies.',
        definitions: [
          { term: 'Inode', definition: 'Unix index node storing file permissions, owner, timestamps, size, and direct/indirect pointers to data blocks (NOT the filename, which lives in directory entries).' },
        ],
        coreConcepts: [
          'Contiguous allocation: fast sequential and direct random access, but suffers external fragmentation and file growth issues.',
          'Linked allocation (FAT): no external fragmentation, easy growth, poor random access (O(n) pointer chasing).',
          'Indexed allocation (Unix inode): supports direct blocks + single/double/triple indirect blocks for huge files with fast random access.',
        ],
        advancedConcepts: [
          'Hard link points to the same inode number (cannot cross file systems or link directories safely); Symbolic/Soft link stores a path string and breaks if target is deleted.',
        ],
        practicalExample: {
          title: 'Maximum File Size with Inode Pointers',
          description: 'With 4 KB blocks and 4-byte block pointers (1024 pointers/block): 12 direct (48 KB) + 1 single indirect (4 MB) + 1 double indirect (4 GB).',
        },
        formulasAndDetails: [
          'Pointers per index block = Block Size / Pointer Size',
        ],
        commonMisconceptions: [
          'Thinking a Unix inode stores the file’s name (filenames live in the parent directory entry mapping name -> inode#).',
        ],
        examKeyPoints: [
          'Compare Contiguous vs Linked vs Indexed allocation and calculate max inode file size.',
        ],
        studyOrder: {
          studyFirst: 'Allocation methods (contiguous, linked, indexed)',
          dependencies: 'Leads into Secondary Storage Management',
          memorize: 'Inode contents, hard link vs soft link differences',
          understandPractically: 'Computing max file size from direct + indirect blocks',
          frequentlyConfused: 'Hard link vs Symbolic link deletion behavior',
          numericalPractice: 'Inode maximum file capacity calculations',
        },
      },
      resources: [
        ytSearch('os09-v1', SID, 'os-09', 'File Allocation Methods & Unix Inodes', 'Gate Smashers', 'Intermediate', 'Gate Smashers file allocation contiguous linked indexed inode'),
        docLink('os09-d1', SID, 'os-09', 'File Allocation Methods', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/file-allocation-methods/'),
      ],
    },
    {
      id: 'os-10',
      subjectId: SID,
      order: 10,
      title: 'Secondary Storage Management',
      subtopics: ['HDD Geometry (Track, Sector, Seek/Rotational Latency)', 'Disk Scheduling (FCFS, SSTF, SCAN, C-SCAN, LOOK)', 'RAID Levels (0, 1, 5, 10)', 'SSD Trim & Wear Leveling'],
      studyContent: {
        summary:
          'Secondary storage management minimizes mechanical seek movements via disk scheduling algorithms and protects reliability/performance using RAID.',
        definitions: [
          { term: 'Seek Time', definition: 'Time for the disk arm to move the read/write head to the target cylinder/track (usually dominates HDD latency).' },
          { term: 'SCAN (Elevator) vs C-SCAN', definition: 'SCAN sweeps back and forth servicing requests in both directions; C-SCAN services in one direction only and returns quickly to the start for uniform wait time.' },
        ],
        coreConcepts: [
          'Disk Scheduling total head movement: FCFS (no starvation, high movement), SSTF (greedy nearest track, risks starvation), SCAN/C-SCAN (hits disk boundary 0 or max-1), LOOK/C-LOOK (reverses at last request).',
          'RAID 0: Striping (max speed/capacity, zero redundancy). RAID 1: Mirroring (50% capacity, high read/fault tolerance). RAID 5: Striping + distributed parity (tolerates 1 disk failure, min 3 disks).',
        ],
        advancedConcepts: [
          'Average rotational latency = half of one full disk revolution time (0.5 * 60/RPM seconds).',
        ],
        practicalExample: {
          title: 'LOOK vs SCAN Head Movement Difference',
          description: 'On tracks 0..199 with requests {50, 180} starting at 100 moving up: SCAN goes 100->180->199->50 (movement 248); LOOK stops at 180->50 (movement 210).',
        },
        formulasAndDetails: [
          'RAID 5 usable capacity = (N - 1) * DiskSize (N >= 3)',
          'Avg rotational delay = 1 / (2 * RPS)',
        ],
        commonMisconceptions: [
          'Forgetting to go all the way to track 0 or 199 in SCAN/C-SCAN (unlike LOOK/C-LOOK which stop at the last pending request).',
        ],
        examKeyPoints: [
          'Know exact head-movement calculations for SSTF, SCAN, C-SCAN, LOOK, and RAID 0/1/5 fault tolerance.',
        ],
        studyOrder: {
          studyFirst: 'Disk scheduling rules (SCAN vs LOOK) and RAID levels',
          dependencies: 'Follows File System Management',
          memorize: 'SCAN hits ends; LOOK stops at requests; RAID 0/1/5/10 tradeoffs',
          understandPractically: 'Calculating total cylinder movement on a track queue',
          frequentlyConfused: 'SCAN vs C-SCAN vs LOOK return-sweep counting',
          numericalPractice: 'Total seek distance calculations',
        },
      },
      resources: [
        ytSearch('os10-v1', SID, 'os-10', 'Disk Scheduling Numericals (SSTF, SCAN, C-SCAN)', 'Gate Smashers', 'Intermediate', 'Gate Smashers disk scheduling FCFS SSTF SCAN CSCAN'),
        docLink('os10-d1', SID, 'os-10', 'Disk Scheduling Algorithms', 'GeeksforGeeks', 'Intermediate', 'https://www.geeksforgeeks.org/disk-scheduling-algorithms/'),
      ],
    },
    {
      id: 'os-11',
      subjectId: SID,
      order: 11,
      title: 'Input/Output Systems',
      subtopics: ['Polling vs Interrupt-Driven I/O vs DMA', 'I/O Buffering & Spooling', 'Blocking vs Non-Blocking I/O', 'Device Drivers'],
      studyContent: {
        summary:
          'I/O subsystems bridge fast CPUs with slower peripherals using interrupts, Direct Memory Access (DMA), buffering, and spooling.',
        definitions: [
          { term: 'DMA (Direct Memory Access)', definition: 'Allows high-speed I/O controllers to transfer bulk blocks directly between device and RAM without CPU intervention per byte.' },
          { term: 'Spooling', definition: 'Simultaneous Peripheral Operations On-Line: queuing I/O jobs (like print jobs) on disk so slow devices process sequentially without blocking apps.' },
        ],
        coreConcepts: [
          'Programmed I/O (Polling): CPU wastes cycles checking status bit; Interrupt I/O: device notifies CPU when ready; DMA: CPU sets up descriptor once and gets 1 interrupt per block.',
          'Cycle stealing: DMA temporarily uses memory bus cycles while CPU executes cache hits or stalls briefly.',
        ],
        advancedConcepts: [
          'Double buffering overlaps producer filling Buffer B while consumer drains Buffer A.',
        ],
        practicalExample: {
          title: 'Interrupt Reduction via DMA',
          description: 'Transferring 4 KB via byte-interrupts takes 4,096 interrupts; via DMA it takes just 1 completion interrupt.',
        },
        formulasAndDetails: [
          'I/O Evolution: Polling -> Interrupts -> DMA -> I/O Channels',
        ],
        commonMisconceptions: [
          'Thinking DMA removes the CPU completely from I/O (CPU still initializes source/dest/count registers and handles completion interrupt).',
        ],
        examKeyPoints: [
          'Compare CPU overhead across Polling, Interrupt-driven I/O, and DMA.',
        ],
        studyOrder: {
          studyFirst: 'Polling vs Interrupts vs DMA',
          dependencies: 'Connects OS Dual-Mode to Hardware Bus Behavior',
          memorize: 'DMA transfers blocks directly to RAM with 1 interrupt per block',
          understandPractically: 'Calculating CPU cycles saved by DMA vs polling',
          frequentlyConfused: 'Buffering (RAM smoothing) vs Spooling (disk queuing for non-shareable devices)',
          numericalPractice: 'CPU overhead percentage under polling vs DMA',
        },
      },
      resources: [
        ytSearch('os11-v1', SID, 'os-11', 'Polling, Interrupts & DMA in OS', 'Neso Academy', 'Intermediate', 'DMA direct memory access interrupt driven IO'),
        docLink('os11-d1', SID, 'os-11', 'I/O Management & DMA', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/input-output-management-in-operating-system/'),
      ],
    },
    {
      id: 'os-12',
      subjectId: SID,
      order: 12,
      title: 'Protection and Security',
      subtopics: ['Principle of Least Privilege', 'Protection Domains & Access Matrix', 'ACL vs Capability Lists', 'OS Authentication & Isolation'],
      studyContent: {
        summary:
          'OS protection governs internal access between processes and resources (domains, ACLs, capabilities), while OS security defends against external threats.',
        definitions: [
          { term: 'Access Control List (ACL)', definition: 'Column-based slice of the Access Matrix stored on each object listing authorized subjects and permissions.' },
          { term: 'Capability List', definition: 'Row-based slice of the Access Matrix held by each subject/process acting as unforgeable access tokens to objects.' },
        ],
        coreConcepts: [
          'Principle of Least Privilege: processes/users receive only the minimum permissions necessary to perform their task.',
          'Protection (internal fault/resource boundary) vs Security (defending against malicious external attacks and privilege escalation).',
          'Unix permissions: r(4), w(2), x(1) across Owner, Group, Others (e.g., chmod 750 = rwxr-x---).',
        ],
        advancedConcepts: [
          'SetUID bit allows temporary elevation to file owner privileges (requires extreme care to prevent privilege escalation).',
        ],
        practicalExample: {
          title: 'Interpreting chmod 640',
          description: '6 (rw-) for Owner, 4 (r--) for Group, 0 (---) for Others.',
        },
        formulasAndDetails: [
          'Octal bits: r=4, w=2, x=1 (e.g., 7 = rwx, 5 = r-x, 4 = r--)',
        ],
        commonMisconceptions: [
          'Confusing ACL (per-object column) with Capability List (per-subject row).',
        ],
        examKeyPoints: [
          'Know Access Matrix implementations (ACL vs Capability) and Unix octal permission decoding.',
        ],
        studyOrder: {
          studyFirst: 'Least Privilege, Access Matrix, ACL vs Capabilities',
          dependencies: 'Bridges OS directly into Cyber Security',
          memorize: 'ACL = column (object-centric); Capability = row (subject-centric); r=4, w=2, x=1',
          understandPractically: 'Translating octal chmod permissions',
          frequentlyConfused: 'Protection (internal policy enforcement) vs Security (external threat defense)',
          numericalPractice: 'Octal permission bitmask conversions',
        },
      },
      resources: [
        ytSearch('os12-v1', SID, 'os-12', 'OS Protection, Access Matrix & ACL vs Capabilities', 'Gate Smashers', 'Intermediate', 'operating system access matrix ACL capability list'),
        docLink('os12-d1', SID, 'os-12', 'Protection & Security in OS', 'GeeksforGeeks', 'Beginner', 'https://www.geeksforgeeks.org/protection-in-operating-systems/'),
      ],
    },
  ],
};
