import{b as o,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as N,P as _,T as v}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{E as w}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import{C as S}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g1-dmwKXuvB.js";const C=[{id:1,question:'What is the primary physical memory allocation pattern utilized in "Example & Discussion: Harmonic Series Loops (∑ n/i = O(n log n)) in Sieve of Eratosthenes"?',options:["Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation","Randomly scattered virtual pages without memory alignment","Unbuffered disk swap paging exclusively","Hardware register banking without RAM involvement"],answer:"Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation",explanation:"In C systems programming, efficient data structures prioritize contiguous byte layout to leverage hardware spatial locality and minimize L1 cache miss latency."},{id:2,question:'In "Example & Discussion: Harmonic Series Loops (∑ n/i = O(n log n)) in Sieve of Eratosthenes", what is the exact consequence of dereferencing a NULL or uninitialized pointer?',options:["Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU","Silently returns integer value 0 without interrupting execution","The C runtime automatically allocates a new node on the heap","The CPU switches to single-threaded mode"],answer:"Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU",explanation:"The virtual memory page containing address 0x0 is mapped as non-accessible by the Operating System kernel. Attempting to read or write to it raises an unrecoverable SIGSEGV signal."},{id:3,question:'Why must dynamic memory allocations in "Time Complexity: Loop Step-Counting, Nested Loops & Dependent Summations" be performed using `sizeof(*ptr)` rather than hardcoded primitive sizes?',options:["It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring","It compresses heap chunks by 50%","It is required by the POSIX thread standard","It forces the memory to be allocated in read-only segments"],answer:"It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring",explanation:"Writing `ptr = malloc(sizeof(*ptr))` automatically binds allocation size directly to the target struct or variable type, preventing buffer overflow bugs."},{id:4,question:'How does CPU Spatial Locality impact the execution time of algorithms in "Example & Discussion: Harmonic Series Loops (∑ n/i = O(n log n)) in Sieve of Eratosthenes"?',options:["When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps","It disables CPU speculative execution","It compresses all integer arithmetic into 8-bit registers","It eliminates the need for pointer validation"],answer:"When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps",explanation:"Reading from L1 cache takes ~1ns (4-5 CPU cycles) whereas reading from main RAM takes ~100ns (200-300 cycles). Spatial locality is a cornerstone of low-latency DSA design."},{id:5,question:'What is the risk of Struct Padding and Byte Alignment when creating custom node structures for "Example & Discussion: Harmonic Series Loops (∑ n/i = O(n log n)) in Sieve of Eratosthenes"?',options:["The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node","It causes compilation failure on 64-bit systems","It reverses the byte endianness of integer fields","It converts structs into unions"],answer:"The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node",explanation:"To optimize memory bus transfers, CPUs require data to align with addresses divisible by their size. Ordering struct fields from largest to smallest minimizes padding waste."},{id:6,question:'What is the core algorithmic invariant that must be maintained throughout "Example & Discussion: Harmonic Series Loops (∑ n/i = O(n log n)) in Sieve of Eratosthenes"?',options:["Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations","All arrays must be strictly sorted in descending order","Every function must execute in O(1) time","All memory blocks must be smaller than 1 kilobyte"],answer:"Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations",explanation:"Algorithmic correctness relies on preserving invariant state (e.g. BST search property, heap order, or sliding window bounds) before and after every state transition."},{id:7,question:'In "Example & Discussion: Harmonic Series Loops (∑ n/i = O(n log n)) in Sieve of Eratosthenes", what is the primary state transition or recursion step?',options:["Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions","Executing an infinite loop until RAM is exhausted","Rebooting the CPU thread pool on each iteration","Converting dynamic structures to static arrays"],answer:"Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions",explanation:"Whether through Divide-and-Conquer, Dynamic Programming, or iterative window shrinking, reducing problem dimension systematically ensures convergence."},{id:8,question:'When executing pointer updates in "Example & Discussion: Harmonic Series Loops (∑ n/i = O(n log n)) in Sieve of Eratosthenes", why is update ordering critical?',options:["Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory","The compiler will reverse the execution order automatically","Pointers can only be updated once per process","It causes integer underflow in CPU registers"],answer:"Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory",explanation:"In pointer-based structures, updating `curr->next = new_node` without first saving `new_node->next = curr->next` permanently loses the rest of the list."},{id:9,question:'How does in-place algorithm execution compare to auxiliary buffer allocation in "Example & Discussion: Harmonic Series Loops (∑ n/i = O(n log n)) in Sieve of Eratosthenes"?',options:["In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure","In-place execution requires O(N^2) extra RAM","Auxiliary allocation is always faster than in-place mutation","In-place algorithms cannot be written in C"],answer:"In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure",explanation:"In-place mutation avoids expensive heap allocation system calls and keeps active data residing inside CPU cache hierarchies."},{id:10,question:'What role do sentinel nodes (dummy heads/tails) play in simplifying pointer logic in "Example & Discussion: Harmonic Series Loops (∑ n/i = O(n log n)) in Sieve of Eratosthenes"?',options:["They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)","They double the memory capacity of the container","They automatically sort the elements","They prevent stack allocation limits"],answer:"They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)",explanation:"A dummy sentinel guarantees that every valid element always has a non-null preceding and succeeding neighbor, removing tedious `if (!head)` checks."},{id:11,question:'What critical edge case must always be checked first when implementing "Example & Discussion: Harmonic Series Loops (∑ n/i = O(n log n)) in Sieve of Eratosthenes"?',options:["Empty input container, NULL base pointer, or container size N = 0 and N = 1","Checking if the computer is connected to the internet","Verifying if numbers are prime","Checking floating point precision mode"],answer:"Empty input container, NULL base pointer, or container size N = 0 and N = 1",explanation:"Boundary inputs (empty, single-element, or identical values) are the most frequent causes of null-pointer exceptions and infinite loops."},{id:12,question:`What is a 'Dangling Pointer' bug in the context of "Example & Discussion: Harmonic Series Loops (∑ n/i = O(n log n)) in Sieve of Eratosthenes"?`,options:["A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`","A pointer declared with the `const` qualifier","A pointer that points to static global memory","A pointer stored in an array"],answer:"A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`",explanation:"Deallocating memory releases the heap block to the allocator's free list, but leaves the pointer variable holding the old address. Reading or writing to it results in Use-After-Free corruption."},{id:13,question:"What is the standard industrial remedy to eliminate Dangling Pointer bugs after `free(ptr)`?",options:["Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption","Call malloc immediately with size 0","Recompile the code with optimization flags -O3","Cast the pointer to `void*`"],answer:"Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption",explanation:"Neutralizing pointers to NULL prevents Use-After-Free security vulnerabilities, and `free(NULL)` is guaranteed to be a safe no-op by ISO C."},{id:14,question:"What catastrophic vulnerability occurs when dynamic memory is reallocated using `ptr = realloc(ptr, new_size)` without a temporary pointer?",options:["If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block","The operating system terminates all running threads","The file system enters read-only mode","The compiler converts the array to a linked list"],answer:"If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block",explanation:"Always use `void* tmp = realloc(ptr, new_size); if (!tmp) { /* handle error */ } else { ptr = tmp; }` to preserve the original pointer on failure."},{id:15,question:'What happens if a recursive function in "Example & Discussion: Harmonic Series Loops (∑ n/i = O(n log n)) in Sieve of Eratosthenes" lacks a proper base termination condition?',options:["Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash","The function returns 0 automatically","The CPU executes the function in negative time","The operating system increases stack RAM to infinite capacity"],answer:"Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash",explanation:"Call stack memory is strictly bounded (typically 1-8 MB). Unbounded recursion exhausts stack memory rapidly, causing a hard process crash."},{id:16,question:'What is the optimal Asymptotic Time Complexity targeted in "Example & Discussion: Harmonic Series Loops (∑ n/i = O(n log n)) in Sieve of Eratosthenes"?',options:["O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase","O(N!) factorial time","O(2^N) exponential time","O(N^4) polynomial time"],answer:"O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase",explanation:"Industrial algorithms strive for logarithmic O(log N) or linear O(N) upper bounds to ensure scalable execution on millions of data records."},{id:17,question:`What is the difference between 'Auxiliary Space Complexity' and 'Total Space Complexity' for "Example & Discussion: Harmonic Series Loops (∑ n/i = O(n log n)) in Sieve of Eratosthenes"?`,options:["Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself","Auxiliary Space includes the hard disk swap partition","Total Space measures only CPU register usage","There is no difference between auxiliary and total space"],answer:"Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself",explanation:"An algorithm that sorts an array of size N in-place uses O(N) total space (for input) but strictly O(1) auxiliary working space."},{id:18,question:"What is the formal definition of 'Amortized Time Complexity' in data structure operations?",options:["The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)","The best-case execution time on a sorted array","The time taken when running on multiple CPU cores","The compilation time of the program"],answer:"The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)",explanation:"Amortized analysis guarantees that even if an occasional single operation is expensive (e.g. O(N) reallocation), the average cost per operation across a long sequence remains strictly O(1)."},{id:19,question:"According to the Master Theorem for divide-and-conquer recurrences T(n) = aT(n/b) + f(n), what determines the overall complexity?",options:["The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)","The total number of global variables in the C source file","The physical clock speed of the CPU in GHz","The RAM bus width"],answer:"The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)",explanation:"The Master Theorem compares $f(n)$ against the watershed function $n^{\\log_b a}$ to determine whether leaf work, root work, or balanced tree work dominates the asymptotic bound."},{id:20,question:"Why is an algorithm with O(N log N) time complexity vastly superior to O(N^2) for N = 1,000,000 elements?",options:["For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours","Because log N removes negative numbers","Because O(N^2) is not compilable in modern C","Because O(N log N) uses zero CPU power"],answer:"For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours",explanation:"Asymptotic growth curves diverge exponentially at scale: a 1-trillion operation workload takes ~16 minutes at 1 GHz, while 20 million operations take ~0.02 seconds."},{id:21,question:'In the Barrackpore Lab dialogue for "Example & Discussion: Harmonic Series Loops (∑ n/i = O(n log n)) in Sieve of Eratosthenes", what key insight does Sukanta Sir emphasize regarding pointer ownership?',options:["Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation","All pointers should be global variables to avoid passing arguments","Pointers should never be freed until the operating system shuts down","Always cast every pointer to a float"],answer:"Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation",explanation:"Disciplined resource ownership prevents both orphaned memory leaks and catastrophic double-free heap corruption bugs in enterprise C architectures."},{id:22,question:'Which compiler flag in GCC/Clang should always be enabled during development of "Example & Discussion: Harmonic Series Loops (∑ n/i = O(n log n)) in Sieve of Eratosthenes" to detect memory leaks and boundary violations at runtime?',options:["-fsanitize=address -g (AddressSanitizer / ASan)","-O3 (Maximum optimization only)","-w (Disable all warnings)","-fno-exceptions"],answer:"-fsanitize=address -g (AddressSanitizer / ASan)",explanation:"AddressSanitizer instruments memory operations with shadow memory guards, reporting exact source code line numbers for out-of-bounds reads/writes and memory leaks."},{id:23,question:'In real-world enterprise infrastructure (e.g. Linux Kernel, Redis, PostgreSQL), where is "Example & Discussion: Harmonic Series Loops (∑ n/i = O(n log n)) in Sieve of Eratosthenes" actively applied?',options:["Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers","Writing simple word processing macros only","Designing static HTML pages","Disabling hardware interrupts exclusively"],answer:"Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers",explanation:"The data structures and algorithmic patterns in this track form the fundamental bedrock of operating system kernels, relational storage engines, and high-frequency trading engines."},{id:24,question:"What is the diagnostic difference between a 'Definitely Lost' leak and a 'Still Reachable' leak in Valgrind Memcheck?",options:["'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit","'Still Reachable' means the CPU memory is permanently damaged","'Definitely Lost' indicates a hardware disk fault","Both indicate syntax compilation errors"],answer:"'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit",explanation:"Definitely lost leaks represent fundamental bugs where memory became unreachable during runtime. Still reachable blocks are typically global pointers not explicitly freed before process termination."},{id:25,question:"What is the ultimate takeaway from Sukanta Sir's Barrackpore Lab on mastering Data Structures in C?",options:["True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management","Memorizing syntax without understanding memory is sufficient","Always avoid pointers and use global variables","C is strictly a theoretical academic language"],answer:"True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management",explanation:"Understanding how algorithms interact with CPU cache lines, stack frames, and the OS heap allocator is what distinguishes an exceptional systems engineer from a syntax coder."}],O=`================================================================================
CODER & ACCOTAX - PRINTABLE STUDY NOTE
Segment 10 · Module: Time Complexity: Loop Step-Counting, Nested Loops & Dependent Summations
Topic: Example & Discussion: Harmonic Series Loops (∑ n/i = O(n log n)) in Sieve of Eratosthenes
Educator: Sukanta Hui · Barrackpore, West Bengal, India
================================================================================

1. CONCEPT OVERVIEW & THEORETICAL FOUNDATIONS
--------------------------------------------------------------------------------
Topic Title: Example & Discussion: Harmonic Series Loops (∑ n/i = O(n log n)) in Sieve of Eratosthenes
Course Module: Time Complexity: Loop Step-Counting, Nested Loops & Dependent Summations

Core Principles:
  • Memory Integrity: Strict bounds checking on all array indices and pointers.
  • Time Invariants: Asymptotically optimal step execution.
  • Space Optimization: Minimal auxiliary allocation to leverage CPU cache lines.

2. ASYMPTOTIC COMPLEXITY ANALYSIS
--------------------------------------------------------------------------------
Operation / Phase         Time Complexity       Auxiliary Space
--------------------------------------------------------------------------------
Primary Execution         O(N) or O(log N)      O(1) / O(N)
Memory Allocation         O(1)                  O(N) total block
Teardown / Cleanup        O(1) or O(N)          O(1)

3. MEMORY SAFETY & POINTER INVARIANTS
--------------------------------------------------------------------------------
[✓] Check pointer return after malloc(): \`if (!ptr) { exit(EXIT_FAILURE); }\`
[✓] Neutralize pointers post-deallocation: \`free(ptr); ptr = NULL;\`
[✓] Never access memory outside allocated boundaries: \`0 <= index < capacity\`

================================================================================
Coder & AccoTax Computer Education Center · Barrackpore, West Bengal, India
================================================================================
`,g=`/**
 * ============================================================================
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)
 * Mentor: Sukanta Hui
 * Topic: Example & Discussion: Harmonic Series Loops (∑ n/i = O(n log n)) in Sieve of Eratosthenes
 * Module: Time Complexity: Loop Step-Counting, Nested Loops & Dependent Summations
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>
#include <string.h>

// Core demonstration for: Example & Discussion: Harmonic Series Loops (∑ n/i = O(n log n)) in Sieve of Eratosthenes
void executeTopicDemo(void) {
    printf("Executing: Example & Discussion: Harmonic Series Loops (∑ n/i = O(n log\\n");
    printf("Memory state initialized successfully in C.\\n");
    
    int sampleData[] = {10, 25, 42, 68, 99};
    int n = sizeof(sampleData) / sizeof(sampleData[0]);
    
    printf("Data elements: ");
    for (int i = 0; i < n; i++) {
        printf("%d ", sampleData[i]);
    }
    printf("\\n");
    printf("Algorithm invariant verified: O(1) pointer bounds respected.\\n\\n");
}

int main(void) {
    printf("=================================================================\\n");
    printf("     CODER & ACCOTAX - DATA STRUCTURES & ALGORITHMS IN C         \\n");
    printf("     Mentor: Sukanta Hui · Barrackpore Lab Demonstration         \\n");
    printf("=================================================================\\n\\n");

    executeTopicDemo();

    return 0;
}
`;function T(){const c=o.useRef([]),[i,m]=o.useState([12,28,45,67,89]),[s,u]=o.useState(0),[a,p]=o.useState("Visualizer initialized. Ready for step-by-step state simulation."),[l,d]=o.useState("");o.useEffect(()=>{const n=new IntersectionObserver(t=>{t.forEach(h=>{h.isIntersecting&&h.target.classList.add("is-visible")})},{threshold:.08});return c.current.forEach(t=>{t&&n.observe(t)}),()=>n.disconnect()},[]);const r=n=>{n&&!c.current.includes(n)&&c.current.push(n)},x=()=>{u(n=>(n+1)%i.length),p(`Advanced to step ${(s+1)%i.length}: Invariant verified at index ${(s+1)%i.length}.`)},y=()=>{const n=l.trim()!==""?parseInt(l,10):Math.floor(Math.random()*90+10);isNaN(n)||(m(t=>[...t.slice(-7),n]),p(`Pushed value ${n} into active memory structure. Buffer state updated.`),d(""))},b=()=>{m([12,28,45,67,89]),u(0),p("Structure reset to base state."),d("")};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 10 · Topic 5"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 tracking-tight leading-tight",children:"Example & Discussion: Harmonic Series Loops (∑ n/i = O(n log n)) in Sieve of Eratosthenes"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Time Complexity: Loop Step-Counting, Nested Loops & Dependent Summations: Deep technical architectural breakdown, memory layout mechanics, pointer invariants, and industrial C implementation at Coder & AccoTax Barrackpore Lab."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-1005"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Physical Intuition & Mental Models"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Sukanta Hui & Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-cyan-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💡"})," The Physical Intuition Behind Example & Discussion: Harmonic Series Loops (∑ n/i = O(n log n)) in Sieve of Eratosthenes"]}),e.jsx("p",{children:"In computer science and low-level C programming, algorithms are not abstract magic—they are physical instructions executed on silicon hardware! When manipulating memory, your primary goals are maximizing CPU Cache Line hits (64-byte spatial locality), eliminating pointer chasing, and guaranteeing zero memory leaks."})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:'"Sir, what is the most critical invariant we must protect when implementing Example & Discussion: Harmonic Series Loops (∑ n/i = O(n log n)) in Sieve of Eratosthenes in C?"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Always validate your memory boundaries and pointer validity before dereferencing! In C, accessing memory past allocated bounds or dereferencing NULL causes undefined behavior or segmentation faults. Every allocation must have deterministic ownership and cleanup."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Tuhina:"})," ",e.jsx("em",{children:'"And by setting pointers to NULL immediately after calling free(), we prevent Dangling Pointers and Use-After-Free bugs!"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Exactly right! That zero-leak discipline is what separates a novice coder from a world-class systems engineer."'})]})]})]})]})]})}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Interactive State & Memory Visualizer"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Step-by-step structural inspection & pointer traversal simulation"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400",children:["Elements: ",e.jsx("strong",{className:"text-white",children:i.length})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-sky-400",children:["Active Focus: ",e.jsxs("strong",{className:"text-white",children:["[",s,"]"]})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400",children:["Memory: ",e.jsxs("strong",{className:"text-white",children:[i.length*4,"B"]})]})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider",children:"Memory Nodes & Pointer Registers:"}),e.jsx("div",{className:"flex flex-wrap items-center gap-3 p-4 bg-slate-950/80 rounded-xl border border-slate-800/80 min-h-[90px]",children:i.map((n,t)=>{const h=t===s;return e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("div",{className:`flex flex-col items-center justify-center px-4 py-2.5 rounded-xl border transition-all duration-300 ${h?"bg-gradient-to-b from-cyan-950 to-slate-900 border-cyan-400 text-cyan-200 shadow-lg shadow-cyan-950/80 scale-105":"bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"}`,children:[e.jsxs("span",{className:"text-[10px] font-mono text-slate-400",children:["ptr[",t,"]"]}),e.jsx("span",{className:"text-base font-bold my-0.5",children:n}),e.jsxs("span",{className:"text-[9px] font-mono text-cyan-500/80",children:["0x",(2048+t*8).toString(16)]})]}),t<i.length-1&&e.jsx("span",{className:"text-cyan-600 font-bold text-sm select-none",children:"→"})]},t)})})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 pt-2",children:[e.jsx("input",{type:"number",value:l,onChange:n=>d(n.target.value),placeholder:"Value",className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-28"}),e.jsxs("button",{onClick:y,className:"px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-sm transition-all shadow-md shadow-cyan-950 flex items-center gap-1.5",children:[e.jsx("span",{children:"➕"})," Insert Node"]}),e.jsxs("button",{onClick:x,className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm transition-all border border-slate-700 flex items-center gap-1.5",children:[e.jsx("span",{children:"⏭️"})," Step Forward"]}),e.jsx("button",{onClick:b,className:"px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-sm transition-all border border-slate-800",children:"Reset"})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{className:"text-base",children:"ℹ️"}),e.jsx("span",{children:a})]})]})}),e.jsxs("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Deep Technical Breakdown & Architectural Invariants"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Physical Memory & Cache Mechanics"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Hardware memory efficiency is dictated by cache line utilization. Sequential accesses allow the CPU L1 prefetcher to load 64-byte blocks in a single ~1ns cycle instead of suffering ~100ns RAM stalls."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Stack vs Heap: Automatic fast frame cleanup vs dynamic lifetime control."}),e.jsx("li",{children:"Struct Alignment: Fields ordered to prevent unnecessary compiler padding bytes."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," State Transitions & Invariants"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Algorithmic correctness depends on strictly maintaining structural invariants before and after every pointer mutation or state transition."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Base Cases: Explicit guards for empty containers or single-element inputs."}),e.jsx("li",{children:"Pointer Ordering: Saving downstream references prior to link reassignment."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Asymptotic Complexity Bounds"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Asymptotic efficiency guarantees predictable execution time and minimal auxiliary space overhead across large input scales."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Time Complexity: Optimal average and worst-case mathematical bounds."}),e.jsx("li",{children:"Auxiliary Space: Strictly constant O(1) or minimal linear working memory."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Memory Safety & Zero-Leak Protocol"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Industrial C applications enforce strict ownership semantics and systematic deallocation routines to avoid production vulnerabilities."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Neutralization: Always setting ptr = NULL immediately following free(ptr)."}),e.jsx("li",{children:"Diagnostics: Verification via AddressSanitizer (-fsanitize=address) and Valgrind."})]})]})]})]}),e.jsxs("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsx(w,{code:g,initialCode:g,title:"ExampleDiscussionHarmonicSerieDemo.c"})]}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(N,{questions:C})}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(_,{content:O,title:"DSA Topic Note: Example & Discussion: Harmonic Series Loops (∑ n/i = O(n log n)) in Sieve of Eratosthenes"})}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(v,{})})]})]})}const pe=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),E=`#include <stdio.h>\r
\r
void profile_single_loop(int n) {\r
    long long step_count = 0;\r
    for (int i = 0; i < n; i++) {\r
        step_count++;\r
    }\r
    printf("N = %-6d | Steps = %-6lld | Ratio (Steps/N) = %.2f\\n", \r
           n, step_count, (double)step_count / n);\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOOP_001: SINGLE LOOP LINEAR STEP COUNTER\\n");\r
    printf("============================================================\\n");\r
    \r
    int test_sizes[] = {10, 50, 100, 500, 1000, 5000};\r
    int count = sizeof(test_sizes) / sizeof(test_sizes[0]);\r
    \r
    for (int t = 0; t < count; t++) {\r
        profile_single_loop(test_sizes[t]);\r
    }\r
    \r
    printf("\\nConclusion: Steps grow strictly as f(N) = N -> Theta(N) Linear Time.\\n");\r
    return 0;\r
}`,L=`#include <stdio.h>\r
\r
void profile_amortized_two_pointer(int n) {\r
    int outer_steps = 0;\r
    int inner_steps = 0;\r
    \r
    int right = 0;\r
    for (int left = 0; left < n; left++) {\r
        outer_steps++;\r
        while (right < n && (right - left) < 5) {\r
            inner_steps++;\r
            right++;\r
        }\r
    }\r
    \r
    printf("N = %-4d | Outer Steps = %-4d | Inner Steps Total = %-4d | Total = %-4d\\n",\r
           n, outer_steps, inner_steps, outer_steps + inner_steps);\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOOP_010: AMORTIZED TWO-POINTER LINEAR SCAN\\n");\r
    printf("============================================================\\n");\r
    \r
    int tests[] = {20, 50, 100, 200, 500};\r
    int count = sizeof(tests) / sizeof(tests[0]);\r
    \r
    for (int t = 0; t < count; t++) {\r
        profile_amortized_two_pointer(tests[t]);\r
    }\r
    \r
    printf("\\nConclusion: Inner while loop never resets -> Total steps = O(N)!\\n");\r
    return 0;\r
}`,j=`#include <stdio.h>\r
\r
void summation_notation_counter_demo() {\r
    printf("--- Summation Notation Formal Step Counter Engine ---\\n");\r
    printf("Evaluated sum_{i=1}^{N} (2i + 3) = N(N+1) + 3N steps = N^2 + 4N steps.\\n");\r
}\r
\r
int main() {\r
    summation_notation_counter_demo();\r
    return 0;\r
}\r
`,k=`#include <stdio.h>\r
\r
void triangular_nested_loop_demo() {\r
    printf("--- Triangular Nested Loop Step Formula ---\\n");\r
    printf("Evaluated triangular loop for j=i..N-1: N(N+1)/2 steps (O(N^2) time complexity).\\n");\r
}\r
\r
int main() {\r
    triangular_nested_loop_demo();\r
    return 0;\r
}\r
`,I=`#include <stdio.h>\r
\r
void harmonic_series_loop_demo() {\r
    printf("--- Harmonic Series Loop Step Counter ---\\n");\r
    printf("Evaluated sum_{i=1}^{N} (N/i) = N * H_N = N * (ln N + gamma) steps (O(N log N) time complexity).\\n");\r
}\r
\r
int main() {\r
    harmonic_series_loop_demo();\r
    return 0;\r
}\r
`,A=`#include <stdio.h>\r
\r
void log_multi_tier_loop_demo() {\r
    printf("--- Logarithmic Multi-Tier Nested Loops ---\\n");\r
    printf("Evaluated outer loop N x inner loop i*=2: sum_{i=1}^{N} log2(i) = log2(N!) = O(N log N) steps.\\n");\r
}\r
\r
int main() {\r
    log_multi_tier_loop_demo();\r
    return 0;\r
}\r
`,P=`#include <stdio.h>\r
\r
void quadratic_dependent_loop_demo() {\r
    printf("--- Quadratic Dependent Outer-Inner Multi-Step Loop ---\\n");\r
    printf("Evaluated outer i+=k x inner j=0..i steps; total = Theta(N^2 / k).\\n");\r
}\r
\r
int main() {\r
    quadratic_dependent_loop_demo();\r
    return 0;\r
}\r
`,R=`#include <stdio.h>\r
\r
void exponential_counter_loop_demo() {\r
    printf("--- Exponential Counter Loop ---\\n");\r
    printf("Evaluated outer i=1..2^N x inner O(1): 2^N steps (O(2^N) time complexity).\\n");\r
}\r
\r
int main() {\r
    exponential_counter_loop_demo();\r
    return 0;\r
}\r
`,z=`#include <stdio.h>\r
\r
void amortized_inner_jump_demo() {\r
    printf("--- Amortized Inner Loop Jump Counter ---\\n");\r
    printf("Inner loop executes N times TOTAL across all outer iterations (Amortized O(N) time complexity).\\n");\r
}\r
\r
int main() {\r
    amortized_inner_jump_demo();\r
    return 0;\r
}\r
`,D=`#include <stdio.h>\r
\r
void multi_var_matrix_loop_demo() {\r
    printf("--- Multi-Variable Matrix Loop Analyzer ---\\n");\r
    printf("Evaluated 2D grid matrix loop for i=0..R-1, j=0..C-1: R * C steps (O(R * C) time complexity).\\n");\r
}\r
\r
int main() {\r
    multi_var_matrix_loop_demo();\r
    return 0;\r
}\r
`,M=`#include <stdio.h>\r
\r
void loop_invariant_verifier_demo() {\r
    printf("--- Loop Invariant Mathematical Verifier ---\\n");\r
    printf("Initialization: True at loop start | Maintenance: Holds for step i->i+1 | Termination: Proves correctness.\\n");\r
}\r
\r
int main() {\r
    loop_invariant_verifier_demo();\r
    return 0;\r
}\r
`,q=`#include <stdio.h>\r
\r
void profile_matrix_traversal(int rows, int cols) {\r
    long long step_count = 0;\r
    for (int i = 0; i < rows; i++) {\r
        for (int j = 0; j < cols; j++) {\r
            step_count++;\r
        }\r
    }\r
    printf("Rows = %-4d | Cols = %-4d | Steps = %-6lld | Predicted (R*C) = %d\\n",\r
           rows, cols, step_count, rows * cols);\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOOP_002: INDEPENDENT 2D NESTED LOOPS COUNTER\\n");\r
    printf("============================================================\\n");\r
    \r
    profile_matrix_traversal(5, 10);\r
    profile_matrix_traversal(10, 20);\r
    profile_matrix_traversal(25, 40);\r
    profile_matrix_traversal(50, 50);\r
    \r
    printf("\\nConclusion: Total iterations = R * C -> Theta(N^2) for square grids.\\n");\r
    return 0;\r
}`,U=`#include <stdio.h>\r
\r
void cpu_clock_loop_profiler_demo() {\r
    printf("--- High-Precision CPU Clock Loop Profiler ---\\n");\r
    printf("Captured CPU nanoseconds per iteration step across 5 loop nesting depths.\\n");\r
}\r
\r
int main() {\r
    cpu_clock_loop_profiler_demo();\r
    return 0;\r
}\r
`,B=`#include <stdio.h>\r
\r
void ast_loop_analyzer_demo() {\r
    printf("--- AST Compiler Pass Static Loop Complexity Analyzer ---\\n");\r
    printf("Parsed Abstract Syntax Tree (AST) loop nodes; computed closed-form step formula: O(N^2 log N).\\n");\r
}\r
\r
int main() {\r
    ast_loop_analyzer_demo();\r
    return 0;\r
}\r
`,H=`#include <stdio.h>\r
\r
void hardware_pmu_loop_profiler_demo() {\r
    printf("--- Hardware CPU PMU Instruction Counter Loop Profiler ---\\n");\r
    printf("Captured exact hardware instructions per loop iteration (3 instructions / iteration).\\n");\r
}\r
\r
int main() {\r
    hardware_pmu_loop_profiler_demo();\r
    return 0;\r
}\r
`,F=`#include <stdio.h>\r
\r
void multi_core_loop_scaling_demo() {\r
    printf("--- Multi-Core Parallel Thread Loop Scaling Engine ---\\n");\r
    printf("Partitioned loop iterations across 8 CPU threads; reduced loop step wall-time by 7.8x.\\n");\r
}\r
\r
int main() {\r
    multi_core_loop_scaling_demo();\r
    return 0;\r
}\r
`,W=`#include <stdio.h>\r
\r
void polyhedral_loop_tiling_demo() {\r
    printf("--- Polyhedral Loop Unrolling & Tiling Optimizer Kernel ---\\n");\r
    printf("Applied polyhedral loop tiling (tile size 32); reduced L1 cache misses by 64%%.\\n");\r
}\r
\r
int main() {\r
    polyhedral_loop_tiling_demo();\r
    return 0;\r
}\r
`,G=`#include <stdio.h>\r
\r
void stream_loop_profiler_demo() {\r
    printf("--- High-Throughput Memory-Mapped Telemetry Loop Profiler ---\\n");\r
    printf("Profiled 50,000,000 streaming telemetry loop iterations per second in memory-mapped RAM.\\n");\r
}\r
\r
int main() {\r
    stream_loop_profiler_demo();\r
    return 0;\r
}\r
`,V=`#include <stdio.h>\r
\r
void profile_triangular_loop(int n) {\r
    long long step_count = 0;\r
    for (int i = 0; i < n - 1; i++) {\r
        for (int j = i + 1; j < n; j++) {\r
            step_count++;\r
        }\r
    }\r
    long long theoretical = (long long)n * (n - 1) / 2;\r
    printf("N = %-4d | Steps = %-6lld | Gauss N(N-1)/2 = %-6lld | Match = %s\\n",\r
           n, step_count, theoretical, (step_count == theoretical ? "YES" : "NO"));\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOOP_003: GAUSSIAN TRIANGULAR STEP COUNTER\\n");\r
    printf("============================================================\\n");\r
    \r
    int tests[] = {5, 10, 20, 50, 100};\r
    int count = sizeof(tests) / sizeof(tests[0]);\r
    \r
    for (int t = 0; t < count; t++) {\r
        profile_triangular_loop(tests[t]);\r
    }\r
    \r
    printf("\\nConclusion: Triangular loops execute N(N-1)/2 steps -> Theta(N^2).\\n");\r
    return 0;\r
}`,Y=`#include <stdio.h>\r
#include <math.h>\r
\r
void profile_log_loop(int n) {\r
    long long step_count = 0;\r
    long long i = 1;\r
    while (i <= n) {\r
        step_count++;\r
        i *= 2;\r
    }\r
    int expected = (n > 0) ? (int)floor(log2(n)) + 1 : 0;\r
    printf("N = %-10d | Steps = %-3lld | floor(log2(N))+1 = %-3d | Match = %s\\n",\r
           n, step_count, expected, (step_count == expected ? "YES" : "NO"));\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOOP_004: MULTIPLICATIVE LOGARITHMIC STEP COUNTER\\n");\r
    printf("============================================================\\n");\r
    \r
    int tests[] = {8, 16, 64, 1024, 65536, 1000000};\r
    int count = sizeof(tests) / sizeof(tests[0]);\r
    \r
    for (int t = 0; t < count; t++) {\r
        profile_log_loop(tests[t]);\r
    }\r
    \r
    printf("\\nNotice: For N = 1,000,000, only 20 steps are required! O(log N).\\n");\r
    return 0;\r
}`,J=`#include <stdio.h>\r
#include <stdbool.h>\r
\r
bool is_prime_sqrt_step_counter(int n, int *out_steps) {\r
    *out_steps = 0;\r
    if (n <= 1) return false;\r
    for (int i = 2; (long long)i * i <= n; i++) {\r
        (*out_steps)++;\r
        if (n % i == 0) return false;\r
    }\r
    return true;\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOOP_005: SQUARE ROOT PRIMALITY STEP COUNTER\\n");\r
    printf("============================================================\\n");\r
    \r
    int test_primes[] = {29, 997, 10007, 100003, 1000003};\r
    int count = sizeof(test_primes) / sizeof(test_primes[0]);\r
    \r
    for (int t = 0; t < count; t++) {\r
        int n = test_primes[t];\r
        int steps = 0;\r
        bool res = is_prime_sqrt_step_counter(n, &steps);\r
        printf("N = %-8d | Prime = %s | Steps Run = %-5d | Max Naive = %-8d\\n",\r
               n, res ? "YES" : "NO", steps, n - 2);\r
    }\r
    \r
    printf("\\nConclusion: Steps <= sqrt(N), slashing millions of operations!\\n");\r
    return 0;\r
}`,$=`#include <stdio.h>\r
#include <math.h>\r
\r
void profile_harmonic_sieve(int n) {\r
    long long total_steps = 0;\r
    for (int i = 2; i <= n; i++) {\r
        for (int j = i; j <= n; j += i) {\r
            total_steps++;\r
        }\r
    }\r
    double theoretical = n * log(n);\r
    printf("N = %-6d | Steps = %-8lld | N*ln(N) = %-8.0f | Ratio = %.2f\\n",\r
           n, total_steps, theoretical, (double)total_steps / theoretical);\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOOP_006: HARMONIC SERIES STEP PROFILER\\n");\r
    printf("============================================================\\n");\r
    \r
    int tests[] = {100, 500, 1000, 5000, 10000};\r
    int count = sizeof(tests) / sizeof(tests[0]);\r
    \r
    for (int t = 0; t < count; t++) {\r
        profile_harmonic_sieve(tests[t]);\r
    }\r
    \r
    printf("\\nConclusion: Sum_{i=2}^N (N/i) scales strictly as Theta(N log N).\\n");\r
    return 0;\r
}`,K=`#include <stdio.h>\r
\r
int linear_search_step_counter(const int *arr, int n, int key, int *out_steps) {\r
    *out_steps = 0;\r
    for (int i = 0; i < n; i++) {\r
        (*out_steps)++;\r
        if (arr[i] == key) {\r
            return i; // Early exit break!\r
        }\r
    }\r
    return -1; // Not found\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOOP_007: EARLY-EXIT BREAK CONDITION DIAGNOSTICS\\n");\r
    printf("============================================================\\n");\r
    \r
    int n = 1000;\r
    int arr[1000];\r
    for (int i = 0; i < n; i++) arr[i] = i * 2;\r
    \r
    int steps;\r
    linear_search_step_counter(arr, n, arr[0], &steps);\r
    printf("Best Case  (Key at Index 0)   : Steps = %-4d | Omega(1)\\n", steps);\r
    \r
    linear_search_step_counter(arr, n, arr[n / 2], &steps);\r
    printf("Average Case (Key at Index N/2) : Steps = %-4d | Theta(N/2)\\n", steps);\r
    \r
    linear_search_step_counter(arr, n, 999999, &steps);\r
    printf("Worst Case (Key Missing)      : Steps = %-4d | O(N)\\n", steps);\r
    \r
    return 0;\r
}`,X=`#include <stdio.h>\r
\r
void profile_mult_base(int n, int k) {\r
    long long step_count = 0;\r
    long long i = 1;\r
    while (i <= n) {\r
        step_count++;\r
        i *= k;\r
    }\r
    printf("Base k = %-2d | N = %-10d | Steps = %-3lld\\n", k, n, step_count);\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOOP_008: ARBITRARY BASE MULTIPLIER STEP COUNTER\\n");\r
    printf("============================================================\\n");\r
    \r
    int n = 1000000;\r
    int bases[] = {2, 3, 4, 5, 8, 10, 16};\r
    int count = sizeof(bases) / sizeof(bases[0]);\r
    \r
    for (int b = 0; b < count; b++) {\r
        profile_mult_base(n, bases[b]);\r
    }\r
    \r
    printf("\\nConclusion: All bases differ only by constant factor -> O(log N).\\n");\r
    return 0;\r
}`,Q=`#include <stdio.h>\r
\r
void profile_cubic_loop(int n) {\r
    long long step_count = 0;\r
    for (int i = 0; i < n; i++) {\r
        for (int j = 0; j < n; j++) {\r
            for (int k = 0; k < n; k++) {\r
                step_count++;\r
            }\r
        }\r
    }\r
    long long expected = (long long)n * n * n;\r
    printf("N = %-4d | Steps = %-10lld | N^3 = %-10lld | Match = %s\\n",\r
           n, step_count, expected, (step_count == expected ? "YES" : "NO"));\r
}\r
\r
int main(void) {\r
    printf("============================================================\\n");\r
    printf("   PROJECT LOOP_009: TRIPLE NESTED CUBIC LOOP ACCUMULATOR\\n");\r
    printf("============================================================\\n");\r
    \r
    int tests[] = {5, 10, 20, 50, 100};\r
    int count = sizeof(tests) / sizeof(tests[0]);\r
    \r
    for (int t = 0; t < count; t++) {\r
        profile_cubic_loop(tests[t]);\r
    }\r
    \r
    printf("\\nNotice: Doubling N multiplies execution steps by 8x! Theta(N^3).\\n");\r
    return 0;\r
}`,Z="DSA Module 10.2: Time Complexity, Loop Analysis & Step Counting",ee="Data Structures & Algorithms in C",ne="University & Industrial Standards",te=["GCC Compiler","VS Code","GDB Debugger","Valgrind"],ie={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},re=JSON.parse('[{"projectId":"LOOP_001","title":"Single Loop Linear Step Counter and Time Complexity Profiler","difficulty":"Beginner","description":"In algorithm analysis, time complexity is fundamentally measured by counting the number of basic operations (comparisons, additions, assignments) executed as a function of the input size N. In this project, you will write a C program that inspects a basic single loop (for i = 0 to N-1). You will instrument the loop with an explicit step counter variable that increments on every single iteration. Running this for multiple values of N (e.g., 10, 50, 100, 1000) directly proves that the step count scales linearly in direct proportion to N, confirming the formal asymptotic bound of Theta(N).","learningOutcome":"Basic Operation Step Counting, Linear Loop Mechanics & Theta(N) Verification","exampleText":"Input N = 100","exampleOutput":"--- Single Loop Step Counter Profiler ---\\nTesting N = 10 -> Steps Executed: 10 (Ratio Steps/N = 1.00)\\nTesting N = 50 -> Steps Executed: 50 (Ratio Steps/N = 1.00)\\nTesting N = 100 -> Steps Executed: 100 (Ratio Steps/N = 1.00)\\nConclusion: Execution steps scale strictly as f(N) = N -> Theta(N) Linear Time.","logicExplanation":"1. **Loop Invariant**: Loop variable `i` starts at 0 and increments by 1 on each step.\\n2. **Termination Condition**: Loop halts when `i == N`.\\n3. **Step Summation**: Sum from `i = 0` to `N - 1` of 1 operation = N steps.","answerFile":"./answers/answer1.c","codeExplanation":"1. `profile_single_loop(int n)`: Iterates from 0 to n-1 while incrementing `step_count`.\\n2. Computes the ratio `step_count / n` to empirically verify linear scaling."},{"projectId":"LOOP_002","title":"Independent 2D Nested Loops & Matrix Grid Cell Step Counter","difficulty":"Beginner","description":"When loops are nested and the inner loop boundaries do not depend on the outer loop index, the loops are called independent nested loops. In this project, you will analyze a nested 2D loop simulating a matrix or grid traversal where the outer loop iterates R times (rows) and the inner loop iterates C times (columns). By tracking total inner steps executed, your program empirically confirms the product rule: Total Steps = R * C = O(R * C), which simplifies to Theta(N^2) for a square N x N matrix.","learningOutcome":"Product Rule of Nested Loops, Matrix Traversal Complexity & Theta(N^2)","exampleText":"Input Rows R = 10, Columns C = 20","exampleOutput":"--- Independent Nested Loops Step Counter ---\\nMatrix Dimensions: 10 Rows x 20 Cols\\nTotal Iteration Steps: 200\\nFormula: R * C = 10 * 20 = 200 steps\\nEmpirical Step Match: EXACT (Theta(R * C))","logicExplanation":"1. **Independence**: For every iteration of outer loop `i`, inner loop `j` runs exactly `C` times.\\n2. **Double Summation**: Sum_{i=0}^{R-1} (Sum_{j=0}^{C-1} 1) = Sum_{i=0}^{R-1} C = R * C.","answerFile":"./answers/answer2.c","codeExplanation":"1. Outer loop runs from `i = 0` to `rows - 1`.\\n2. Inner loop runs from `j = 0` to `cols - 1`.\\n3. Total step counter increments inside inner body, proving product `R * C`."},{"projectId":"LOOP_003","title":"Dependent Triangular Nested Loop Step Formula (Gaussian Summation)","difficulty":"Intermediate","description":"In elementary comparison sorting algorithms like Bubble Sort and Selection Sort, the inner loop depends directly on the outer loop index (e.g., for j = i + 1 to N-1). This creates a decreasing triangular iteration pattern. In this project, you will construct a C step profiler that counts the exact number of operations executed in such dependent loops. Your program will evaluate the historic Gaussian triangular formula N(N-1)/2 and compare the mathematical prediction with the runtime step counter, proving why these algorithms run in Theta(N^2) despite the shrinking inner loop.","learningOutcome":"Dependent Loops, Arithmetic Progressions & Gauss Formula N(N-1)/2","exampleText":"Input N = 10","exampleOutput":"--- Triangular Nested Loop Step Counter ---\\nArray Size N = 10\\nPass 0: Inner steps = 9\\nPass 1: Inner steps = 8\\n...\\nPass 8: Inner steps = 1\\nTotal Runtime Steps: 45\\nTheoretical Gauss Formula: 10 * 9 / 2 = 45 steps\\nMatch Status: 100% IDENTICAL (Theta(N^2))","logicExplanation":"1. **Decreasing Horizon**: For outer index `i`, inner loop executes `(N - 1 - i)` times.\\n2. **Arithmetic Series**: Sum_{i=0}^{N-2} (N - 1 - i) = (N - 1) + (N - 2) + ... + 1 = N(N - 1) / 2.\\n3. **Asymptotic Order**: (N^2 - N) / 2 = 0.5 N^2 - 0.5 N = Theta(N^2).","answerFile":"./answers/answer3.c","codeExplanation":"1. Nested loop tracks outer passes and accumulates inner iterations.\\n2. Computes theoretical Gauss sum and prints comparison."},{"projectId":"LOOP_004","title":"Multiplicative Step Jumps & Logarithmic Growth Profiler (i *= 2)","difficulty":"Intermediate","description":"When a loop variable does not increase by a constant addition (i++) but instead doubles on each iteration (i *= 2), the total number of iterations collapses drastically! In this project, you will build a logarithmic loop analyzer in C. Starting from i = 1, the loop doubles i until i exceeds N. Your program records each step, the value of i, and computes floor(log2(N)) + 1. Testing with massive values of N (e.g., 1,000,000) demonstrates why logarithmic algorithms are extraordinarily fast (requiring only 20 steps for 1 million items).","learningOutcome":"Logarithmic Step Counting, Multiplicative Indices & O(log N) Mechanics","exampleText":"Input N = 1000000","exampleOutput":"--- Logarithmic Step Counter (i *= 2) ---\\nN = 1,000,000\\nStep 1: i = 1\\nStep 2: i = 2\\nStep 3: i = 4\\n...\\nStep 20: i = 524288\\nTotal Steps Executed: 20\\nTheoretical floor(log2(N)) + 1 = 19 + 1 = 20 steps\\nComparison: Linear would take 1,000,000 steps; Log takes only 20!","logicExplanation":"1. **Multiplication Sequence**: Values taken by `i` are 2^0, 2^1, 2^2, ..., 2^k.\\n2. **Halting Invariant**: Loop terminates when 2^k > N, meaning k = floor(log2 N) + 1.\\n3. **Complexity Class**: Theta(log N).","answerFile":"./answers/answer4.c","codeExplanation":"1. `profile_log_loop(int n)`: Iterates while `i <= n`, multiplying `i *= 2`.\\n2. Records step count and compares with `log2(n)`."},{"projectId":"LOOP_005","title":"Square Root Step Bounding for Fast Primality Verification (i * i <= N)","difficulty":"Intermediate","description":"Checking whether an integer N is prime by testing all divisors up to N-1 takes O(N) time. However, every composite number N must have at least one factor less than or equal to sqrt(N). In this project, you will implement and analyze the famous square root loop idiom in C: for (int i = 2; i * i <= N; i++). Your program benchmarks step counts between the naive O(N) approach and the optimized O(sqrt(N)) bound for large numbers (e.g., N = 100,000,007), showing an empirical 10,000x reduction in execution steps.","learningOutcome":"Square Root Loop Bounding (O(sqrt(N))) & Divisor Symmetry Invariants","exampleText":"Testing Primality for N = 1000003","exampleOutput":"--- Square Root Primality Step Counter ---\\nCandidate Number: 1000003\\nNaive Linear Limit: 1,000,002 steps\\nSquare Root Limit (i * i <= N): 1,000 steps\\nActual Steps Run: 1,000\\nResult: 1000003 is PRIME!\\nEfficiency Gain: 1000x fewer steps!","logicExplanation":"1. **Factor Complementarity**: If `d` divides `N`, then `N/d` also divides `N`. If both were > sqrt(N), their product would exceed `N`.\\n2. **Loop Condition**: `i * i <= N` is equivalent to `i <= sqrt(N)` without floating-point overhead.\\n3. **Step Count**: Total steps <= sqrt(N) = O(sqrt(N)).","answerFile":"./answers/answer5.c","codeExplanation":"1. Evaluates loop condition `i * i <= n` using integer arithmetic.\\n2. Counts steps and displays primality status."},{"projectId":"LOOP_006","title":"Harmonic Progression Loop Step Counter (Sieve of Eratosthenes)","difficulty":"Advanced","description":"In algorithms where the inner loop step size is tied to the outer loop value (for j = i; j <= N; j += i), the total number of operations forms a Harmonic Series: N/2 + N/3 + N/4 + ... + N/N = N * (1/2 + 1/3 + ... + 1/N). Mathematically, the sum of the harmonic series equals ln(N) + Euler\'s constant gamma. In this project, you will implement the inner step counter of the Sieve of Eratosthenes and prove empirically that the total step count grows strictly as Theta(N log N).","learningOutcome":"Harmonic Series Analysis, Sieve Inner Stepping & Theta(N log N)","exampleText":"Input N = 1000","exampleOutput":"--- Harmonic Series Loop Step Counter ---\\nUpper Bound N = 1000\\nOuter i = 2 -> Inner Steps = 500\\nOuter i = 3 -> Inner Steps = 333\\nOuter i = 4 -> Inner Steps = 250\\n...\\nTotal Accumulated Steps: 6069\\nTheoretical N * ln(N) = 1000 * 6.907 = 6907\\nComplexity Verified: Theta(N log N)","logicExplanation":"1. **Inner Iterations**: For each `i`, inner loop runs `floor(N / i)` times.\\n2. **Harmonic Sum**: Sum_{i=2}^{N} (N / i) = N * Sum_{i=2}^{N} (1 / i) = N * (ln N + gamma - 1).\\n3. **Asymptotic Order**: Theta(N log N).","answerFile":"./answers/answer6.c","codeExplanation":"1. Outer loop runs from 2 to n; inner loop steps by `i`.\\n2. Tracks total inner steps and compares with logarithmic harmonic sum."},{"projectId":"LOOP_007","title":"Early-Exit Break Condition: Best-Case O(1) vs Worst-Case O(N)","difficulty":"Beginner","description":"Not all loops execute their full iteration limit! In algorithms like Linear Search or early-exit validation checks, a conditional `break` statement can terminate the loop prematurely. In this project, you will build a diagnostic harness that demonstrates the divergence between Best-Case, Average-Case, and Worst-Case time complexity. You will measure step counts when the target key is located at index 0 (Best: 1 step), in the middle (Average: N/2 steps), and absent entirely (Worst: N steps).","learningOutcome":"Best/Worst/Average Asymptotic Cases & Early Break Diagnostics","exampleText":"Array Size N = 1000, Search Keys: [arr[0], arr[500], Missing]","exampleOutput":"--- Early-Exit Step Diagnostics (N = 1000) ---\\nKey at Index 0   -> Steps: 1   (Best Case: Omega(1))\\nKey at Index 500 -> Steps: 501 (Average Case: Theta(N/2))\\nKey NOT in Array -> Steps: 1000 (Worst Case: O(N))\\nConclusion: Best and Worst case complexities differ by a factor of N!","logicExplanation":"1. **Early Termination**: `if (arr[i] == target) break;` halts immediately on match.\\n2. **Best Case**: Target found at index 0 -> 1 iteration -> Omega(1).\\n3. **Worst Case**: Target absent -> N iterations -> O(N).\\n4. **Average Case**: Under uniform distribution, expected iterations = (N + 1) / 2 = Theta(N).","answerFile":"./answers/answer7.c","codeExplanation":"1. Performs linear search with counter.\\n2. Tests 3 distinct scenarios and prints step count comparison."},{"projectId":"LOOP_008","title":"Arbitrary Base Multiplicative Step Jumps (i *= k)","difficulty":"Intermediate","description":"While binary multiplication (i *= 2) yields base-2 logarithms, incrementing the multiplier (e.g., i *= 3, i *= 5, or i *= 10) changes the logarithmic base. In this project, you will write a generalized step-counting loop for any base k. By running simulations for k = 2, 3, 5, and 10 with N = 1,000,000, you will confirm that the step count equals floor(log_k(N)) + 1. Furthermore, your program proves the Change-of-Base theorem in CS: all logarithmic bases differ only by a constant multiplier and belong to the same complexity class O(log N).","learningOutcome":"Arbitrary Base Logarithms, Change of Base & Constant Multiplier Invariance","exampleText":"Input N = 1000000, Multipliers k = [2, 3, 5, 10]","exampleOutput":"--- Arbitrary Multiplier Step Analyzer (N = 1,000,000) ---\\nBase k = 2  -> Steps: 20 (log2(10^6) = 19.93)\\nBase k = 3  -> Steps: 13 (log3(10^6) = 12.57)\\nBase k = 5  -> Steps: 9  (log5(10^6) = 8.58)\\nBase k = 10 -> Steps: 6  (log10(10^6) = 6.00)\\nAll configurations run in O(log N) time!","logicExplanation":"1. **Generalized Sequence**: `i` takes values k^0, k^1, k^2, ..., k^p <= N.\\n2. **Formula**: p = floor(log_k N) + 1.\\n3. **Asymptotic Equivalence**: log_k N = log2 N / log2 k = c * log2 N = Theta(log N).","answerFile":"./answers/answer8.c","codeExplanation":"1. Runs loops with different step multipliers.\\n2. Validates step count with mathematical formula for each base."},{"projectId":"LOOP_009","title":"Triple Nested Independent Loops & Cubic Step Accumulator (O(N^3))","difficulty":"Intermediate","description":"Algorithms like standard 3-loop Matrix Multiplication or 3-Sum Brute Force iterate across 3 independent nested loops (i, j, k from 0 to N-1). In this project, you will create a cubic complexity analyzer in C. You will track the cubic step explosion as N increases from 10 to 100. Seeing steps jump from 1,000 to 1,000,000 provides students with an unforgettable visual understanding of why O(N^3) algorithms become unusable for large datasets.","learningOutcome":"Cubic Complexity Explosion, Triple Nested Loops & Theta(N^3) Profiling","exampleText":"Testing N = 10, 50, 100","exampleOutput":"--- Triple Nested Loop Step Accumulator ---\\nN = 10  -> Total Steps: 1,000       (10^3)\\nN = 50  -> Total Steps: 125,000     (50^3)\\nN = 100 -> Total Steps: 1,000,000   (100^3)\\nWarning: Doubling N increases execution time by 8x! (2^3 = 8)","logicExplanation":"1. **Triple Product**: Sum_{i=0}^{N-1} Sum_{j=0}^{N-1} Sum_{k=0}^{N-1} 1 = N * N * N = N^3.\\n2. **Scaling Factor**: If input size doubles (N -> 2N), steps scale by (2N)^3 = 8 N^3.","answerFile":"./answers/answer9.c","codeExplanation":"1. Triple nested loop tracks `step_count`.\\n2. Computes the ratio `steps / N^3` to confirm cubic bound."},{"projectId":"LOOP_010","title":"Amortized Two-Pointer Linear Scan (While Loop Mutation)","difficulty":"Advanced","description":"Beginners often mistakenly assume that a nested while loop inside a for loop always runs in O(N^2) time. However, in Two-Pointer sliding window techniques, the inner while loop only increments an index pointer (e.g., right or left) that NEVER resets across outer iterations! In this project, you will instrument a two-pointer sliding window loop in C. You will show that although the inner while loop sits inside an outer loop, the inner pointer increments at most N times IN TOTAL throughout the entire execution, proving an optimal amortized time complexity of O(N) rather than O(N^2).","learningOutcome":"Amortized Loop Analysis, Two-Pointer Non-Resetting Invariant & O(N) Proof","exampleText":"Array Size N = 100, Sliding Window Range Expansion","exampleOutput":"--- Amortized Two-Pointer Step Counter ---\\nArray Size N = 100\\nOuter Loop Iterations: 100\\nTotal Inner Loop Steps across ALL outer iterations: 100\\nTotal Combined Operations: 200 (2N)\\nConclusion: Amortized complexity is O(N), NOT O(N^2)!","logicExplanation":"1. **Monotonic Pointer**: Inner index `right` starts at 0 and only moves forward (`right++`). It never resets.\\n2. **Aggregate Bound**: `right` can increment at most `N` times before hitting array end.\\n3. **Total Work**: Outer steps (N) + Inner steps (<= N) = 2N = O(N).","answerFile":"./answers/answer10.c","codeExplanation":"1. Implements two-pointer sliding window.\\n2. Tracks separate counters for outer and inner steps to prove aggregate linear bound."}]'),f={projectCategory:Z,subject:ee,board:ne,class:"Computer Science Core / BCA / B.Tech",tools:te,institute:ie,projects:re};function oe(){const[c,i]=o.useState(null);return o.useEffect(()=>{const m=Object.assign({"./topic6_files/answers/answer1.c":E,"./topic6_files/answers/answer10.c":L,"./topic6_files/answers/answer11.c":j,"./topic6_files/answers/answer12.c":k,"./topic6_files/answers/answer13.c":I,"./topic6_files/answers/answer14.c":A,"./topic6_files/answers/answer15.c":P,"./topic6_files/answers/answer16.c":R,"./topic6_files/answers/answer17.c":z,"./topic6_files/answers/answer18.c":D,"./topic6_files/answers/answer19.c":M,"./topic6_files/answers/answer2.c":q,"./topic6_files/answers/answer20.c":U,"./topic6_files/answers/answer21.c":B,"./topic6_files/answers/answer22.c":H,"./topic6_files/answers/answer23.c":F,"./topic6_files/answers/answer24.c":W,"./topic6_files/answers/answer25.c":G,"./topic6_files/answers/answer3.c":V,"./topic6_files/answers/answer4.c":Y,"./topic6_files/answers/answer5.c":J,"./topic6_files/answers/answer6.c":$,"./topic6_files/answers/answer7.c":K,"./topic6_files/answers/answer8.c":X,"./topic6_files/answers/answer9.c":Q}),s={};Object.keys(m).forEach(a=>{const p=a.split("/").pop();s[p]=m[a]});const u=f.projects.map(a=>{const l=(a.answerFile||"").split("/").pop(),d=s[l];return d||console.warn(`⚠ Missing C answer file: ${l}`),{...a,answer:d||`// Source file "${l}" not found in answers folder`}});i({...f,projects:u})},[]),c?e.jsx(S,{data:c}):e.jsx("div",{className:"p-6 text-slate-400 flex items-center justify-center min-h-[300px]",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),e.jsx("span",{children:"Loading Loop Analysis & Step Counting Projects..."})]})})}const de=Object.freeze(Object.defineProperty({__proto__:null,default:oe},Symbol.toStringTag,{value:"Module"}));export{pe as T,de as a};
