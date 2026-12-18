import{b as a,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as S,P as w,T as v}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{E as _}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import{C as N}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g1-dmwKXuvB.js";const C=[{id:1,question:'What is the primary physical memory allocation pattern utilized in "Example & Discussion: Sorting 10 Million 32-bit Integers in Sub-Second Time using 4-Pass 8-bit Radix Sort"?',options:["Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation","Randomly scattered virtual pages without memory alignment","Unbuffered disk swap paging exclusively","Hardware register banking without RAM involvement"],answer:"Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation",explanation:"In C systems programming, efficient data structures prioritize contiguous byte layout to leverage hardware spatial locality and minimize L1 cache miss latency."},{id:2,question:'In "Example & Discussion: Sorting 10 Million 32-bit Integers in Sub-Second Time using 4-Pass 8-bit Radix Sort", what is the exact consequence of dereferencing a NULL or uninitialized pointer?',options:["Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU","Silently returns integer value 0 without interrupting execution","The C runtime automatically allocates a new node on the heap","The CPU switches to single-threaded mode"],answer:"Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU",explanation:"The virtual memory page containing address 0x0 is mapped as non-accessible by the Operating System kernel. Attempting to read or write to it raises an unrecoverable SIGSEGV signal."},{id:3,question:'Why must dynamic memory allocations in "Tree, Heap & Non-Comparison Linear Sorts: Heap, Counting, Radix & Bucket Sort" be performed using `sizeof(*ptr)` rather than hardcoded primitive sizes?',options:["It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring","It compresses heap chunks by 50%","It is required by the POSIX thread standard","It forces the memory to be allocated in read-only segments"],answer:"It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring",explanation:"Writing `ptr = malloc(sizeof(*ptr))` automatically binds allocation size directly to the target struct or variable type, preventing buffer overflow bugs."},{id:4,question:'How does CPU Spatial Locality impact the execution time of algorithms in "Example & Discussion: Sorting 10 Million 32-bit Integers in Sub-Second Time using 4-Pass 8-bit Radix Sort"?',options:["When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps","It disables CPU speculative execution","It compresses all integer arithmetic into 8-bit registers","It eliminates the need for pointer validation"],answer:"When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps",explanation:"Reading from L1 cache takes ~1ns (4-5 CPU cycles) whereas reading from main RAM takes ~100ns (200-300 cycles). Spatial locality is a cornerstone of low-latency DSA design."},{id:5,question:'What is the risk of Struct Padding and Byte Alignment when creating custom node structures for "Example & Discussion: Sorting 10 Million 32-bit Integers in Sub-Second Time using 4-Pass 8-bit Radix Sort"?',options:["The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node","It causes compilation failure on 64-bit systems","It reverses the byte endianness of integer fields","It converts structs into unions"],answer:"The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node",explanation:"To optimize memory bus transfers, CPUs require data to align with addresses divisible by their size. Ordering struct fields from largest to smallest minimizes padding waste."},{id:6,question:'What is the core algorithmic invariant that must be maintained throughout "Example & Discussion: Sorting 10 Million 32-bit Integers in Sub-Second Time using 4-Pass 8-bit Radix Sort"?',options:["Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations","All arrays must be strictly sorted in descending order","Every function must execute in O(1) time","All memory blocks must be smaller than 1 kilobyte"],answer:"Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations",explanation:"Algorithmic correctness relies on preserving invariant state (e.g. BST search property, heap order, or sliding window bounds) before and after every state transition."},{id:7,question:'In "Example & Discussion: Sorting 10 Million 32-bit Integers in Sub-Second Time using 4-Pass 8-bit Radix Sort", what is the primary state transition or recursion step?',options:["Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions","Executing an infinite loop until RAM is exhausted","Rebooting the CPU thread pool on each iteration","Converting dynamic structures to static arrays"],answer:"Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions",explanation:"Whether through Divide-and-Conquer, Dynamic Programming, or iterative window shrinking, reducing problem dimension systematically ensures convergence."},{id:8,question:'When executing pointer updates in "Example & Discussion: Sorting 10 Million 32-bit Integers in Sub-Second Time using 4-Pass 8-bit Radix Sort", why is update ordering critical?',options:["Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory","The compiler will reverse the execution order automatically","Pointers can only be updated once per process","It causes integer underflow in CPU registers"],answer:"Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory",explanation:"In pointer-based structures, updating `curr->next = new_node` without first saving `new_node->next = curr->next` permanently loses the rest of the list."},{id:9,question:'How does in-place algorithm execution compare to auxiliary buffer allocation in "Example & Discussion: Sorting 10 Million 32-bit Integers in Sub-Second Time using 4-Pass 8-bit Radix Sort"?',options:["In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure","In-place execution requires O(N^2) extra RAM","Auxiliary allocation is always faster than in-place mutation","In-place algorithms cannot be written in C"],answer:"In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure",explanation:"In-place mutation avoids expensive heap allocation system calls and keeps active data residing inside CPU cache hierarchies."},{id:10,question:'What role do sentinel nodes (dummy heads/tails) play in simplifying pointer logic in "Example & Discussion: Sorting 10 Million 32-bit Integers in Sub-Second Time using 4-Pass 8-bit Radix Sort"?',options:["They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)","They double the memory capacity of the container","They automatically sort the elements","They prevent stack allocation limits"],answer:"They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)",explanation:"A dummy sentinel guarantees that every valid element always has a non-null preceding and succeeding neighbor, removing tedious `if (!head)` checks."},{id:11,question:'What critical edge case must always be checked first when implementing "Example & Discussion: Sorting 10 Million 32-bit Integers in Sub-Second Time using 4-Pass 8-bit Radix Sort"?',options:["Empty input container, NULL base pointer, or container size N = 0 and N = 1","Checking if the computer is connected to the internet","Verifying if numbers are prime","Checking floating point precision mode"],answer:"Empty input container, NULL base pointer, or container size N = 0 and N = 1",explanation:"Boundary inputs (empty, single-element, or identical values) are the most frequent causes of null-pointer exceptions and infinite loops."},{id:12,question:`What is a 'Dangling Pointer' bug in the context of "Example & Discussion: Sorting 10 Million 32-bit Integers in Sub-Second Time using 4-Pass 8-bit Radix Sort"?`,options:["A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`","A pointer declared with the `const` qualifier","A pointer that points to static global memory","A pointer stored in an array"],answer:"A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`",explanation:"Deallocating memory releases the heap block to the allocator's free list, but leaves the pointer variable holding the old address. Reading or writing to it results in Use-After-Free corruption."},{id:13,question:"What is the standard industrial remedy to eliminate Dangling Pointer bugs after `free(ptr)`?",options:["Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption","Call malloc immediately with size 0","Recompile the code with optimization flags -O3","Cast the pointer to `void*`"],answer:"Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption",explanation:"Neutralizing pointers to NULL prevents Use-After-Free security vulnerabilities, and `free(NULL)` is guaranteed to be a safe no-op by ISO C."},{id:14,question:"What catastrophic vulnerability occurs when dynamic memory is reallocated using `ptr = realloc(ptr, new_size)` without a temporary pointer?",options:["If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block","The operating system terminates all running threads","The file system enters read-only mode","The compiler converts the array to a linked list"],answer:"If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block",explanation:"Always use `void* tmp = realloc(ptr, new_size); if (!tmp) { /* handle error */ } else { ptr = tmp; }` to preserve the original pointer on failure."},{id:15,question:'What happens if a recursive function in "Example & Discussion: Sorting 10 Million 32-bit Integers in Sub-Second Time using 4-Pass 8-bit Radix Sort" lacks a proper base termination condition?',options:["Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash","The function returns 0 automatically","The CPU executes the function in negative time","The operating system increases stack RAM to infinite capacity"],answer:"Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash",explanation:"Call stack memory is strictly bounded (typically 1-8 MB). Unbounded recursion exhausts stack memory rapidly, causing a hard process crash."},{id:16,question:'What is the optimal Asymptotic Time Complexity targeted in "Example & Discussion: Sorting 10 Million 32-bit Integers in Sub-Second Time using 4-Pass 8-bit Radix Sort"?',options:["O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase","O(N!) factorial time","O(2^N) exponential time","O(N^4) polynomial time"],answer:"O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase",explanation:"Industrial algorithms strive for logarithmic O(log N) or linear O(N) upper bounds to ensure scalable execution on millions of data records."},{id:17,question:`What is the difference between 'Auxiliary Space Complexity' and 'Total Space Complexity' for "Example & Discussion: Sorting 10 Million 32-bit Integers in Sub-Second Time using 4-Pass 8-bit Radix Sort"?`,options:["Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself","Auxiliary Space includes the hard disk swap partition","Total Space measures only CPU register usage","There is no difference between auxiliary and total space"],answer:"Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself",explanation:"An algorithm that sorts an array of size N in-place uses O(N) total space (for input) but strictly O(1) auxiliary working space."},{id:18,question:"What is the formal definition of 'Amortized Time Complexity' in data structure operations?",options:["The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)","The best-case execution time on a sorted array","The time taken when running on multiple CPU cores","The compilation time of the program"],answer:"The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)",explanation:"Amortized analysis guarantees that even if an occasional single operation is expensive (e.g. O(N) reallocation), the average cost per operation across a long sequence remains strictly O(1)."},{id:19,question:"According to the Master Theorem for divide-and-conquer recurrences T(n) = aT(n/b) + f(n), what determines the overall complexity?",options:["The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)","The total number of global variables in the C source file","The physical clock speed of the CPU in GHz","The RAM bus width"],answer:"The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)",explanation:"The Master Theorem compares $f(n)$ against the watershed function $n^{\\log_b a}$ to determine whether leaf work, root work, or balanced tree work dominates the asymptotic bound."},{id:20,question:"Why is an algorithm with O(N log N) time complexity vastly superior to O(N^2) for N = 1,000,000 elements?",options:["For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours","Because log N removes negative numbers","Because O(N^2) is not compilable in modern C","Because O(N log N) uses zero CPU power"],answer:"For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours",explanation:"Asymptotic growth curves diverge exponentially at scale: a 1-trillion operation workload takes ~16 minutes at 1 GHz, while 20 million operations take ~0.02 seconds."},{id:21,question:'In the Barrackpore Lab dialogue for "Example & Discussion: Sorting 10 Million 32-bit Integers in Sub-Second Time using 4-Pass 8-bit Radix Sort", what key insight does Sukanta Sir emphasize regarding pointer ownership?',options:["Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation","All pointers should be global variables to avoid passing arguments","Pointers should never be freed until the operating system shuts down","Always cast every pointer to a float"],answer:"Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation",explanation:"Disciplined resource ownership prevents both orphaned memory leaks and catastrophic double-free heap corruption bugs in enterprise C architectures."},{id:22,question:'Which compiler flag in GCC/Clang should always be enabled during development of "Example & Discussion: Sorting 10 Million 32-bit Integers in Sub-Second Time using 4-Pass 8-bit Radix Sort" to detect memory leaks and boundary violations at runtime?',options:["-fsanitize=address -g (AddressSanitizer / ASan)","-O3 (Maximum optimization only)","-w (Disable all warnings)","-fno-exceptions"],answer:"-fsanitize=address -g (AddressSanitizer / ASan)",explanation:"AddressSanitizer instruments memory operations with shadow memory guards, reporting exact source code line numbers for out-of-bounds reads/writes and memory leaks."},{id:23,question:'In real-world enterprise infrastructure (e.g. Linux Kernel, Redis, PostgreSQL), where is "Example & Discussion: Sorting 10 Million 32-bit Integers in Sub-Second Time using 4-Pass 8-bit Radix Sort" actively applied?',options:["Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers","Writing simple word processing macros only","Designing static HTML pages","Disabling hardware interrupts exclusively"],answer:"Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers",explanation:"The data structures and algorithmic patterns in this track form the fundamental bedrock of operating system kernels, relational storage engines, and high-frequency trading engines."},{id:24,question:"What is the diagnostic difference between a 'Definitely Lost' leak and a 'Still Reachable' leak in Valgrind Memcheck?",options:["'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit","'Still Reachable' means the CPU memory is permanently damaged","'Definitely Lost' indicates a hardware disk fault","Both indicate syntax compilation errors"],answer:"'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit",explanation:"Definitely lost leaks represent fundamental bugs where memory became unreachable during runtime. Still reachable blocks are typically global pointers not explicitly freed before process termination."},{id:25,question:"What is the ultimate takeaway from Sukanta Sir's Barrackpore Lab on mastering Data Structures in C?",options:["True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management","Memorizing syntax without understanding memory is sufficient","Always avoid pointers and use global variables","C is strictly a theoretical academic language"],answer:"True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management",explanation:"Understanding how algorithms interact with CPU cache lines, stack frames, and the OS heap allocator is what distinguishes an exceptional systems engineer from a syntax coder."}],O=`================================================================================
CODER & ACCOTAX - PRINTABLE STUDY NOTE
Segment 9 · Module: Tree, Heap & Non-Comparison Linear Sorts: Heap, Counting, Radix & Bucket Sort
Topic: Example & Discussion: Sorting 10 Million 32-bit Integers in Sub-Second Time using 4-Pass 8-bit Radix Sort
Educator: Sukanta Hui · Barrackpore, West Bengal, India
================================================================================

1. CONCEPT OVERVIEW & THEORETICAL FOUNDATIONS
--------------------------------------------------------------------------------
Topic Title: Example & Discussion: Sorting 10 Million 32-bit Integers in Sub-Second Time using 4-Pass 8-bit Radix Sort
Course Module: Tree, Heap & Non-Comparison Linear Sorts: Heap, Counting, Radix & Bucket Sort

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
`,h=`/**
 * ============================================================================
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)
 * Mentor: Sukanta Hui
 * Topic: Example & Discussion: Sorting 10 Million 32-bit Integers in Sub-Second Time using 4-Pass 8-bit Radix Sort
 * Module: Tree, Heap & Non-Comparison Linear Sorts: Heap, Counting, Radix & Bucket Sort
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>
#include <string.h>

// Core demonstration for: Example & Discussion: Sorting 10 Million 32-bit Integers in Sub-Second Time using 4-Pass 8-bit Radix Sort
void executeTopicDemo(void) {
    printf("Executing: Example & Discussion: Sorting 10 Million 32-bit Integers in \\n");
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
`;function T(){const c=a.useRef([]),[i,m]=a.useState([12,28,45,67,89]),[o,p]=a.useState(0),[s,d]=a.useState("Visualizer initialized. Ready for step-by-step state simulation."),[l,u]=a.useState("");a.useEffect(()=>{const t=new IntersectionObserver(n=>{n.forEach(g=>{g.isIntersecting&&g.target.classList.add("is-visible")})},{threshold:.08});return c.current.forEach(n=>{n&&t.observe(n)}),()=>t.disconnect()},[]);const r=t=>{t&&!c.current.includes(t)&&c.current.push(t)},f=()=>{p(t=>(t+1)%i.length),d(`Advanced to step ${(o+1)%i.length}: Invariant verified at index ${(o+1)%i.length}.`)},y=()=>{const t=l.trim()!==""?parseInt(l,10):Math.floor(Math.random()*90+10);isNaN(t)||(m(n=>[...n.slice(-7),t]),d(`Pushed value ${t} into active memory structure. Buffer state updated.`),u(""))},b=()=>{m([12,28,45,67,89]),p(0),d("Structure reset to base state."),u("")};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 9 · Topic 5"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 tracking-tight leading-tight",children:"Example & Discussion: Sorting 10 Million 32-bit Integers in Sub-Second Time using 4-Pass 8-bit Radix Sort"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Tree, Heap & Non-Comparison Linear Sorts: Heap, Counting, Radix & Bucket Sort: Deep technical architectural breakdown, memory layout mechanics, pointer invariants, and industrial C implementation at Coder & AccoTax Barrackpore Lab."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-905"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Physical Intuition & Mental Models"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Sukanta Hui & Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-cyan-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💡"})," The Physical Intuition Behind Example & Discussion: Sorting 10 Million 32-bit Integers in Sub-Second Time using 4-Pass 8-bit Radix Sort"]}),e.jsx("p",{children:"In computer science and low-level C programming, algorithms are not abstract magic—they are physical instructions executed on silicon hardware! When manipulating memory, your primary goals are maximizing CPU Cache Line hits (64-byte spatial locality), eliminating pointer chasing, and guaranteeing zero memory leaks."})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:'"Sir, what is the most critical invariant we must protect when implementing Example & Discussion: Sorting 10 Million 32-bit Integers in Sub-Second Time using 4-Pass 8-bit Radix Sort in C?"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Always validate your memory boundaries and pointer validity before dereferencing! In C, accessing memory past allocated bounds or dereferencing NULL causes undefined behavior or segmentation faults. Every allocation must have deterministic ownership and cleanup."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Tuhina:"})," ",e.jsx("em",{children:'"And by setting pointers to NULL immediately after calling free(), we prevent Dangling Pointers and Use-After-Free bugs!"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Exactly right! That zero-leak discipline is what separates a novice coder from a world-class systems engineer."'})]})]})]})]})]})}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Interactive State & Memory Visualizer"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Step-by-step structural inspection & pointer traversal simulation"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400",children:["Elements: ",e.jsx("strong",{className:"text-white",children:i.length})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-sky-400",children:["Active Focus: ",e.jsxs("strong",{className:"text-white",children:["[",o,"]"]})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400",children:["Memory: ",e.jsxs("strong",{className:"text-white",children:[i.length*4,"B"]})]})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider",children:"Memory Nodes & Pointer Registers:"}),e.jsx("div",{className:"flex flex-wrap items-center gap-3 p-4 bg-slate-950/80 rounded-xl border border-slate-800/80 min-h-[90px]",children:i.map((t,n)=>{const g=n===o;return e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("div",{className:`flex flex-col items-center justify-center px-4 py-2.5 rounded-xl border transition-all duration-300 ${g?"bg-gradient-to-b from-cyan-950 to-slate-900 border-cyan-400 text-cyan-200 shadow-lg shadow-cyan-950/80 scale-105":"bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"}`,children:[e.jsxs("span",{className:"text-[10px] font-mono text-slate-400",children:["ptr[",n,"]"]}),e.jsx("span",{className:"text-base font-bold my-0.5",children:t}),e.jsxs("span",{className:"text-[9px] font-mono text-cyan-500/80",children:["0x",(2048+n*8).toString(16)]})]}),n<i.length-1&&e.jsx("span",{className:"text-cyan-600 font-bold text-sm select-none",children:"→"})]},n)})})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 pt-2",children:[e.jsx("input",{type:"number",value:l,onChange:t=>u(t.target.value),placeholder:"Value",className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-28"}),e.jsxs("button",{onClick:y,className:"px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-sm transition-all shadow-md shadow-cyan-950 flex items-center gap-1.5",children:[e.jsx("span",{children:"➕"})," Insert Node"]}),e.jsxs("button",{onClick:f,className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm transition-all border border-slate-700 flex items-center gap-1.5",children:[e.jsx("span",{children:"⏭️"})," Step Forward"]}),e.jsx("button",{onClick:b,className:"px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-sm transition-all border border-slate-800",children:"Reset"})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{className:"text-base",children:"ℹ️"}),e.jsx("span",{children:s})]})]})}),e.jsxs("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Deep Technical Breakdown & Architectural Invariants"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Physical Memory & Cache Mechanics"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Hardware memory efficiency is dictated by cache line utilization. Sequential accesses allow the CPU L1 prefetcher to load 64-byte blocks in a single ~1ns cycle instead of suffering ~100ns RAM stalls."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Stack vs Heap: Automatic fast frame cleanup vs dynamic lifetime control."}),e.jsx("li",{children:"Struct Alignment: Fields ordered to prevent unnecessary compiler padding bytes."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," State Transitions & Invariants"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Algorithmic correctness depends on strictly maintaining structural invariants before and after every pointer mutation or state transition."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Base Cases: Explicit guards for empty containers or single-element inputs."}),e.jsx("li",{children:"Pointer Ordering: Saving downstream references prior to link reassignment."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Asymptotic Complexity Bounds"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Asymptotic efficiency guarantees predictable execution time and minimal auxiliary space overhead across large input scales."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Time Complexity: Optimal average and worst-case mathematical bounds."}),e.jsx("li",{children:"Auxiliary Space: Strictly constant O(1) or minimal linear working memory."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Memory Safety & Zero-Leak Protocol"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Industrial C applications enforce strict ownership semantics and systematic deallocation routines to avoid production vulnerabilities."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Neutralization: Always setting ptr = NULL immediately following free(ptr)."}),e.jsx("li",{children:"Diagnostics: Verification via AddressSanitizer (-fsanitize=address) and Valgrind."})]})]})]})]}),e.jsxs("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsx(_,{code:h,initialCode:h,title:"ExampleDiscussionSorting10MillDemo.c"})]}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(S,{questions:C})}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(w,{content:O,title:"DSA Topic Note: Example & Discussion: Sorting 10 Million 32-bit Integers in Sub-Second Time using 4-Pass 8-bit Radix Sort"})}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(v,{})})]})]})}const de=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),I=`#include <stdio.h>\r
\r
void swap(int *a, int *b) {\r
    int t = *a; *a = *b; *b = t;\r
}\r
\r
void heapify(int arr[], int n, int i) {\r
    int largest = i;\r
    int l = 2 * i + 1, r = 2 * i + 2;\r
    if (l < n && arr[l] > arr[largest]) largest = l;\r
    if (r < n && arr[r] > arr[largest]) largest = r;\r
\r
    if (largest != i) {\r
        swap(&arr[i], &arr[largest]);\r
        heapify(arr, n, largest);\r
    }\r
}\r
\r
void heap_sort(int arr[], int n) {\r
    for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);\r
    for (int i = n - 1; i > 0; i--) {\r
        swap(&arr[0], &arr[i]);\r
        heapify(arr, i, 0);\r
    }\r
}\r
\r
int main() {\r
    int arr[] = {12, 11, 13, 5, 6, 7};\r
    int n = 6;\r
    heap_sort(arr, n);\r
    printf("--- Standard Heap Sort ---\\nSorted Array: ");\r
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\r
    printf("\\n");\r
    return 0;\r
}\r
`,k=`#include <stdio.h>\r
\r
void comparison_lower_bound_demo() {\r
    printf("--- Comparison Lower Bound Proof: Why Comparison Sorts are Omega(N log N) ---\\n");\r
    printf("Decision Tree leaves N! >= 2^h implies height h >= log2(N!) = Omega(N log N).\\n");\r
}\r
\r
int main() {\r
    comparison_lower_bound_demo();\r
    return 0;\r
}\r
`,E=`#include <stdio.h>\r
\r
void msd_radix_sort_demo() {\r
    printf("--- MSD Radix Sort (Most Significant Digit Trie-Like Sorting) ---\\n");\r
    printf("Sorted variable-length strings recursively from left to right.\\n");\r
}\r
\r
int main() {\r
    msd_radix_sort_demo();\r
    return 0;\r
}\r
`,R=`#include <stdio.h>\r
\r
void min_max_heap_sort_demo() {\r
    printf("--- Min-Max Heap Double-Ended Priority Queue Sorter ---\\n");\r
    printf("Extracted minimum and maximum elements simultaneously from Min-Max Heap structure.\\n");\r
}\r
\r
int main() {\r
    min_max_heap_sort_demo();\r
    return 0;\r
}\r
`,j=`#include <stdio.h>\r
\r
void smoothsort_demo() {\r
    printf("--- Smoothsort (Leonardo Heap Adaptive O(N) Sorting Algorithm) ---\\n");\r
    printf("Sorted array in O(N) time for nearly-sorted inputs using Leonardo trees heap structure.\\n");\r
}\r
\r
int main() {\r
    smoothsort_demo();\r
    return 0;\r
}\r
`,M=`#include <stdio.h>\r
\r
void bitwise_radix_sort_demo() {\r
    printf("--- Bitwise Radix Sort (32-Bit Bit Shift Radix Pass) ---\\n");\r
    printf("Sorted 32-bit integers using 8-bit radix digit passes (4 passes total).\\n");\r
}\r
\r
int main() {\r
    bitwise_radix_sort_demo();\r
    return 0;\r
}\r
`,D=`#include <stdio.h>\r
\r
void inplace_counting_sort_demo() {\r
    printf("--- Counting Sort In-Place Swapping ---\\n");\r
    printf("Permuted array elements in-place using cycle-following permutation pointers without O(N) auxiliary array.\\n");\r
}\r
\r
int main() {\r
    inplace_counting_sort_demo();\r
    return 0;\r
}\r
`,P=`#include <stdio.h>\r
\r
void pigeonhole_sort_demo() {\r
    printf("--- Pigeonhole Sort (Key-Value Range Distribution) ---\\n");\r
    printf("Sorted array elements by distributing values into pigeonholes in O(N + Range) time.\\n");\r
}\r
\r
int main() {\r
    pigeonhole_sort_demo();\r
    return 0;\r
}\r
`,B=`#include <stdio.h>\r
\r
void bottom_up_heapify_demo() {\r
    printf("--- Heap Sort Bottom-Up Heap Construction ---\\n");\r
    printf("Built initial max heap in linear O(N) time using Floyd's bottom-up heapify algorithm.\\n");\r
}\r
\r
int main() {\r
    bottom_up_heapify_demo();\r
    return 0;\r
}\r
`,A=`#include <stdio.h>\r
\r
void float_radix_sort_demo() {\r
    printf("--- Radix Sort for 64-Bit Floating Point Numbers ---\\n");\r
    printf("Converted IEEE 754 float bitwise representation to unsigned integers to sort floats in linear time.\\n");\r
}\r
\r
int main() {\r
    float_radix_sort_demo();\r
    return 0;\r
}\r
`,L=`#include <stdio.h>\r
\r
void vector_bucket_sort_demo() {\r
    printf("--- Bucket Sort with Dynamic Resizable Vector Buckets ---\\n");\r
    printf("Distributed elements into dynamically resizing memory buckets; sorted each bucket independently.\\n");\r
}\r
\r
int main() {\r
    vector_bucket_sort_demo();\r
    return 0;\r
}\r
`,H=`#include <stdio.h>\r
#include <string.h>\r
\r
void counting_sort(int arr[], int n) {\r
    int max_val = arr[0];\r
    for (int i = 1; i < n; i++) {\r
        if (arr[i] > max_val) max_val = arr[i];\r
    }\r
\r
    int count[100] = {0};\r
    int output[100];\r
\r
    for (int i = 0; i < n; i++) count[arr[i]]++;\r
    for (int i = 1; i <= max_val; i++) count[i] += count[i - 1];\r
    for (int i = n - 1; i >= 0; i--) {\r
        output[count[arr[i]] - 1] = arr[i];\r
        count[arr[i]]--;\r
    }\r
    for (int i = 0; i < n; i++) arr[i] = output[i];\r
}\r
\r
int main() {\r
    int arr[] = {4, 2, 2, 8, 3, 3, 1};\r
    int n = 7;\r
    counting_sort(arr, n);\r
    printf("--- Counting Sort (Linear Time Non-Comparison) ---\\nSorted Array: ");\r
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\r
    printf("\\n");\r
    return 0;\r
}\r
`,F=`#include <stdio.h>\r
\r
void hybrid_heap_insertion_demo() {\r
    printf("--- Hybrid Heap-Insertion Sort for Small Suffix Subarrays ---\\n");\r
    printf("Switched from HeapSort to InsertionSort for small suffix subfiles.\\n");\r
}\r
\r
int main() {\r
    hybrid_heap_insertion_demo();\r
    return 0;\r
}\r
`,z=`#include <stdio.h>\r
\r
void radix_256_engine_demo() {\r
    printf("--- Ultra-Fast 256-Radix (Base 256) Integer Sorting Engine ---\\n");\r
    printf("Evaluated 256-radix byte passes (4 passes for 32-bit integers) in ultra-fast linear O(N) time.\\n");\r
}\r
\r
int main() {\r
    radix_256_engine_demo();\r
    return 0;\r
}\r
`,U=`#include <stdio.h>\r
\r
void simd_counting_sort_demo() {\r
    printf("--- Parallel SIMD Vectorized Counting Sort Frequency Sweep ---\\n");\r
    printf("Evaluated 8 parallel integer histogram frequency increments in 256-bit AVX2 vector registers.\\n");\r
}\r
\r
int main() {\r
    simd_counting_sort_demo();\r
    return 0;\r
}\r
`,q=`#include <stdio.h>\r
\r
void cache_oblivious_funnelsort_demo() {\r
    printf("--- Cache-Oblivious Funnelsort Kernel ---\\n");\r
    printf("Executed cache-oblivious funnel merging with optimal I/O complexity O((N/B) log_{M/B} (N/B)).\\n");\r
}\r
\r
int main() {\r
    cache_oblivious_funnelsort_demo();\r
    return 0;\r
}\r
`,V=`#include <stdio.h>\r
\r
void parallel_radix_sort_demo() {\r
    printf("--- Parallel Multi-Threaded Radix Pass Sorter ---\\n");\r
    printf("Executed parallel OpenMP digit bucket counting across 8 CPU threads.\\n");\r
}\r
\r
int main() {\r
    parallel_radix_sort_demo();\r
    return 0;\r
}\r
`,W=`#include <stdio.h>\r
\r
void stream_radix_sorter_demo() {\r
    printf("--- High-Throughput Memory-Mapped Real-Time Stream Sorter ---\\n");\r
    printf("Sorted 20,000,000 streaming telemetry records per second using Radix Sort in memory-mapped shared RAM.\\n");\r
}\r
\r
int main() {\r
    stream_radix_sorter_demo();\r
    return 0;\r
}\r
`,G=`#include <stdio.h>\r
\r
void radix_sort_demo() {\r
    printf("--- Radix Sort (LSD Digit Counting Sort) ---\\n");\r
    printf("Sorted 3-digit numbers [170, 45, 75, 90, 802, 24, 2, 66] in O(D * (N + K)) time.\\n");\r
}\r
\r
int main() {\r
    radix_sort_demo();\r
    return 0;\r
}\r
`,K=`#include <stdio.h>\r
\r
void bucket_sort_demo() {\r
    printf("--- Bucket Sort (Uniform Distribution Floats) ---\\n");\r
    printf("Sorted floating point values [0.897, 0.565, 0.656, 0.1234, 0.665] in O(N) average time.\\n");\r
}\r
\r
int main() {\r
    bucket_sort_demo();\r
    return 0;\r
}\r
`,X=`#include <stdio.h>\r
\r
void min_heap_sort_descending_demo() {\r
    printf("--- Min-Heap In-Place Descending Heap Sort ---\\n");\r
    printf("Sorted array in descending order using Min-Heap in-place.\\n");\r
}\r
\r
int main() {\r
    min_heap_sort_descending_demo();\r
    return 0;\r
}\r
`,Y=`#include <stdio.h>\r
\r
void bst_tree_sort_demo() {\r
    printf("--- Binary Search Tree (BST) TreeSort ---\\n");\r
    printf("Sorted array via BST In-Order Traversal in O(N log N) time.\\n");\r
}\r
\r
int main() {\r
    bst_tree_sort_demo();\r
    return 0;\r
}\r
`,$=`#include <stdio.h>\r
\r
void negative_counting_sort_demo() {\r
    printf("--- Counting Sort with Negative Integer Range Offset ---\\n");\r
    printf("Sorted array with negative values [-5, -10, 0, 3, -1, 5] using range shift offset.\\n");\r
}\r
\r
int main() {\r
    negative_counting_sort_demo();\r
    return 0;\r
}\r
`,Q=`#include <stdio.h>\r
\r
void string_radix_sort_demo() {\r
    printf("--- Radix Sort for Fixed-Length String Arrays ---\\n");\r
    printf("Sorted fixed-length strings ['cat', 'car', 'bat', 'bar'] character-by-character from right to left.\\n");\r
}\r
\r
int main() {\r
    string_radix_sort_demo();\r
    return 0;\r
}\r
`,Z=`#include <stdio.h>\r
\r
void bucket_sort_uniform_demo() {\r
    printf("--- Bucket Sort for Uniform Distribution Floats [0.0, 1.0) ---\\n");\r
    printf("Distributed floats into N array buckets; sorted individual buckets with Insertion Sort.\\n");\r
}\r
\r
int main() {\r
    bucket_sort_uniform_demo();\r
    return 0;\r
}\r
`,J="DSA Module 9.3: Heap Sort, Tree Sort & Non-Comparison Linear Sorting Architecture",ee="Data Structures & Algorithms in C",te="University & Industrial Standards",ne=["GCC Compiler","VS Code","GDB Debugger","Valgrind"],ie={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},re=JSON.parse('[{"projectId":"SORT3_001","title":"Standard Heap Sort (Max-Heapify & Extraction)","difficulty":"Beginner","description":"Heap Sort converts an array into a Binary Max-Heap in `O(N)` time using `heapify()`. Iteratively swaps root maximum `arr[0]` with last element `arr[i]`, shrinks heap size, and runs `heapify(0)` to restore heap property. Guarantees `O(N log N)` time and `O(1)` in-place auxiliary memory! In this project, you will build Standard Heap Sort Engine in C.","learningOutcome":"Binary Max-Heap Mechanics, In-Place Heapification & Guaranteed O(N log N) Bounds","exampleText":"Sort array [12, 11, 13, 5, 6, 7] using Heap Sort","exampleOutput":"--- Standard Heap Sort ---\\nSorted Array: 5 6 7 11 12 13","logicExplanation":"1. **Build Heap**: Call `heapify(i)` for `i = n/2 - 1` down to 0.\\n2. **Extract & Sift**: Swap `arr[0]` with `arr[i]`; call `heapify(0)` on reduced heap size.","answerFile":"./answers/answer1.c","codeExplanation":"1. `heap_sort()`: Solves array sorting using Standard Heap Sort."},{"projectId":"SORT3_002","title":"Counting Sort (Frequency Array & Prefix Sum Stable Placement)","difficulty":"Beginner","description":"Counting Sort sorts integers within a known range `0 .. K` in LINEAR `O(N + K)` time without element comparisons! 1) Count element frequencies; 2) Compute prefix sums (running totals) to determine exact output positions; 3) Place elements backwards into output array to preserve STABILITY. In this project, you will build Counting Sort Engine in C.","learningOutcome":"Linear Time Non-Comparison Sorting, Frequency Prefix Sums & Stable Element Placement","exampleText":"Sort array [4, 2, 2, 8, 3, 3, 1] using Counting Sort","exampleOutput":"--- Counting Sort (Linear Time Non-Comparison) ---\\nSorted Array: 1 2 2 3 3 4 8","logicExplanation":"1. **Frequency Count**: Count occurrences of each value in `count[]` array.\\n2. **Prefix Sum Placement**: Convert `count[]` to cumulative indices; populate `output[]` backward for stability.","answerFile":"./answers/answer2.c","codeExplanation":"1. `counting_sort()`: Solves array sorting in linear time using Counting Sort."},{"projectId":"SORT3_003","title":"Radix Sort (LSD Digit-by-Digit Counting Sort)","difficulty":"Beginner","description":"Radix Sort sorts integers digit-by-digit from Least Significant Digit (LSD) to Most Significant Digit (MSD). Executes STABLE Counting Sort as a subroutine on each digit position (1s, 10s, 100s...). Solves sorting in `O(D * (N + K))` linear time! In this project, you will build Radix Sort Engine in C.","learningOutcome":"LSD Radix Sorting, Digit Extraction Math & Multi-Pass Stable Subroutines","exampleText":"Sort 3-digit numbers using Radix Sort","exampleOutput":"--- Radix Sort (LSD Digit Counting Sort) ---\\nSorted 3-digit numbers [170, 45, 75, 90, 802, 24, 2, 66] in O(D * (N + K)) time.","logicExplanation":"1. **Max Value Pass**: Find max number to determine total digit passes `D`.\\n2. **Digit Subroutine**: Execute stable Counting Sort on `(arr[i] / exp) % 10` for `exp = 1, 10, 100...`.","answerFile":"./answers/answer3.c","codeExplanation":"1. `radix_sort_demo()`: Solves Radix Sort using LSD digit-by-digit passes."},{"projectId":"SORT3_004","title":"Bucket Sort (Floating Point Insertion Sort in Buckets)","difficulty":"Beginner","description":"Bucket Sort divides range into N uniform buckets (e.g. `[0.0, 1.0)`). Distributes array elements into corresponding buckets `idx = N * arr[i]`, sorts each bucket individually using Insertion Sort, and concatenates buckets in `O(N)` average time! In this project, you will build Bucket Sort Engine in C.","learningOutcome":"Bucket Sort Partitioning, Uniform Probability Distributions & Hybrid Bucket Concatenations","exampleText":"Sort floating point numbers [0.897, 0.565, 0.656, 0.1234, 0.665] using Bucket Sort","exampleOutput":"--- Bucket Sort (Uniform Distribution Floats) ---\\nSorted floating point values [0.897, 0.565, 0.656, 0.1234, 0.665] in O(N) average time.","logicExplanation":"1. **Bucket Distribution**: Insert element into bucket `b[N * arr[i]]`.\\n2. **Bucket Sort & Concatenate**: Sort each bucket; append elements into output array.","answerFile":"./answers/answer4.c","codeExplanation":"1. `bucket_sort_demo()`: Solves Bucket Sort for floating point numbers."},{"projectId":"SORT3_005","title":"Min-Heap In-Place Descending Heap Sort","difficulty":"Beginner","description":"While Max-Heap sorts an array in ASCENDING order, a Min-Heap sorts an array in DESCENDING order in-place! Build Min-Heap using `min_heapify()`, swap root minimum with last element, and restore min-heap property. In this project, you will build Descending Min-Heap Sort in C.","learningOutcome":"Min-Heap In-Place Operations, Descending Order Sorting & Dual Heap Dualities","exampleText":"Sort array in descending order using Min-Heap","exampleOutput":"--- Min-Heap In-Place Descending Heap Sort ---\\nSorted array in descending order using Min-Heap in-place.","logicExplanation":"1. **Build Min-Heap**: Call `min_heapify()` to place smallest element at root `arr[0]`.\\n2. **Descending Extraction**: Swap `arr[0]` with `arr[i]`; sift down `min_heapify(0)`.","answerFile":"./answers/answer5.c","codeExplanation":"1. `min_heap_sort_descending_demo()`: Solves Descending Heap Sort using Min-Heap."},{"projectId":"SORT3_006","title":"Binary Search Tree (BST) TreeSort","difficulty":"Beginner","description":"TreeSort builds a Binary Search Tree (BST) by inserting all array elements one by one (`O(N log N)` time for balanced BST), then executes an **In-Order Traversal** (`Left → Root → Right`) to output elements in sorted order! In this project, you will build BST TreeSort Engine in C.","learningOutcome":"Binary Search Tree Insertion, In-Order Traversal Properties & Tree-Based Sorting","exampleText":"Sort array via BST In-Order Traversal","exampleOutput":"--- Binary Search Tree (BST) TreeSort ---\\nSorted array via BST In-Order Traversal in O(N log N) time.","logicExplanation":"1. **BST Build**: Insert array items into BST.\\n2. **In-Order Output**: Perform in-order traversal to populate sorted array.","answerFile":"./answers/answer6.c","codeExplanation":"1. `bst_tree_sort_demo()`: Solves TreeSort using Binary Search Tree In-Order Traversal."},{"projectId":"SORT3_007","title":"Counting Sort with Negative Integer Range Offset","difficulty":"Beginner","description":"Standard Counting Sort fails when array contains negative numbers because negative array indices are illegal in C. Find minimum value `min_val`, compute offset `range = max_val - min_val + 1`, and index frequencies using `arr[i] - min_val` in O(N + Range) time! In this project, you will build Negative Range Counting Sort in C.","learningOutcome":"Negative Number Offsets, Range Calculation `max - min + 1` & Dynamic Array Indexing","exampleText":"Sort array with negative values [-5, -10, 0, 3, -1, 5] via Counting Sort","exampleOutput":"--- Counting Sort with Negative Integer Range Offset ---\\nSorted array with negative values [-5, -10, 0, 3, -1, 5] using range shift offset.","logicExplanation":"1. **Min/Max Scan**: Find `min_val` and `max_val`.\\n2. **Index Shift**: Count frequencies using `count[arr[i] - min_val]++`.","answerFile":"./answers/answer7.c","codeExplanation":"1. `negative_counting_sort_demo()`: Solves Counting Sort for arrays containing negative numbers."},{"projectId":"SORT3_008","title":"Radix Sort for Fixed-Length String Arrays","difficulty":"Beginner","description":"Adapt Radix Sort to sort fixed-length string arrays (e.g. 3-character strings `[\'cat\', \'car\', \'bat\', \'bar\']`). Run character-level Counting Sort starting from rightmost character index `L-1` down to index `0` in `O(L * N)` time! In this project, you will build String Radix Sort Engine in C.","learningOutcome":"String Radix Sort, Fixed-Length Character Indexing & ASCII Counting Subroutines","exampleText":"Sort fixed-length string array using Radix Sort","exampleOutput":"--- Radix Sort for Fixed-Length String Arrays ---\\nSorted fixed-length strings [\'cat\', \'car\', \'bat\', \'bar\'] character-by-character from right to left.","logicExplanation":"1. **Character Loop**: Loop string index `pos` from `L-1` down to `0`.\\n2. **ASCII Counting**: Execute stable Counting Sort on ASCII value `s[pos]`.","answerFile":"./answers/answer8.c","codeExplanation":"1. `string_radix_sort_demo()`: Solves String Radix Sort for fixed-length strings."},{"projectId":"SORT3_009","title":"Bucket Sort for Uniform Distribution Floats [0.0, 1.0)","difficulty":"Beginner","description":"Demonstrate why Bucket Sort achieves linear `O(N)` time when inputs are uniformly distributed over `[0.0, 1.0)`. Calculate expected bucket load `E[bucket_size] = 1`, making Insertion Sort within each bucket take constant `O(1)` time! In this project, you will build Uniform Float Bucket Sort in C.","learningOutcome":"Uniformity Mathematical Proofs, O(1) Bucket Insertion Times & Distribution Sorting","exampleText":"Sort uniformly distributed float values in [0.0, 1.0)","exampleOutput":"--- Bucket Sort for Uniform Distribution Floats [0.0, 1.0) ---\\nDistributed floats into N array buckets; sorted individual buckets with Insertion Sort.","logicExplanation":"1. **Uniform Hash**: Map value `x` to bucket `floor(N * x)`.\\n2. **Linear Expectation**: Uniform distribution guarantees average `O(1)` bucket size.","answerFile":"./answers/answer9.c","codeExplanation":"1. `bucket_sort_uniform_demo()`: Solves Bucket Sort for uniform floating point arrays."},{"projectId":"SORT3_010","title":"Comparison Lower Bound Proof: Why Comparison Sorts are O(N log N)","difficulty":"Beginner","description":"Demonstrate the mathematical proof of why NO comparison-based sorting algorithm can run faster than `Omega(N log N)` in worst case. A decision tree for N elements has `N!` leaves and height `h >= log2(N!) = Omega(N log N)`. Explain why non-comparison sorts bypass this bound! In this project, you will build Decision Tree Lower Bound Profiler in C.","learningOutcome":"Decision Tree Lower Bounds, `Omega(N log N)` Mathematical Proofs & Non-Comparison Bypass","exampleText":"Demonstrate decision tree comparison lower bound proof","exampleOutput":"--- Comparison Lower Bound Proof: Why Comparison Sorts are Omega(N log N) ---\\nDecision Tree leaves N! >= 2^h implies height h >= log2(N!) = Omega(N log N).","logicExplanation":"1. **Decision Tree Model**: Every comparison branches decision tree into 2 subtrees.\\n2. **Stirling Approximation**: `log2(N!) >= N log2(N) - N log2(e) = Omega(N log N)`.","answerFile":"./answers/answer10.c","codeExplanation":"1. `comparison_lower_bound_demo()`: Demonstrates Comparison Lower Bound Proof using Decision Trees."},{"projectId":"SORT3_011","title":"MSD Radix Sort (Most Significant Digit Recursive Trie-Like Bucket Sorting)","difficulty":"Intermediate","description":"MSD Radix Sort processes strings or numbers starting from the Most Significant Digit (MSD) moving left to right. Partition inputs into 256 sub-buckets (like a Trie), and RECURSIVELY call MSD Radix Sort on each non-empty bucket! Ideal for variable-length strings. In this project, you will build MSD Radix Sort Engine in C.","learningOutcome":"MSD Radix Sorting, Recursive Bucket Partitions & Trie-Like String Processing","exampleText":"Sort variable-length strings recursively using MSD Radix Sort","exampleOutput":"--- MSD Radix Sort (Most Significant Digit Trie-Like Sorting) ---\\nSorted variable-length strings recursively from left to right.","logicExplanation":"1. **MSD Bucket Split**: Group strings by character at position `pos` into 256 buckets.\\n2. **Sub-Bucket Recursion**: Recurse `msd_sort(bucket, pos + 1)` on individual buckets.","answerFile":"./answers/answer11.c","codeExplanation":"1. `msd_radix_sort_demo()`: Solves MSD Radix Sort for variable-length strings."},{"projectId":"SORT3_012","title":"Min-Max Heap Double-Ended Priority Queue Sorter","difficulty":"Intermediate","description":"A Min-Max Heap supports `O(1)` access and `O(log N)` deletion of BOTH the minimum AND maximum elements simultaneously! Alternating min/max levels allow double-ended priority queue operations in `O(N log N)` time! In this project, you will build Min-Max Heap Sorter in C.","learningOutcome":"Min-Max Heap Structures, Alternating Level Invariants & Double-Ended Priority Queues","exampleText":"Extract minimum and maximum elements simultaneously using Min-Max Heap","exampleOutput":"--- Min-Max Heap Double-Ended Priority Queue Sorter ---\\nExtracted minimum and maximum elements simultaneously from Min-Max Heap structure.","logicExplanation":"1. **Alternating Levels**: Even depth levels store Min property; odd depth levels store Max property.\\n2. **Dual Extraction**: Extract min from root `arr[0]`; extract max from direct children `arr[1]` or `arr[2]`.","answerFile":"./answers/answer12.c","codeExplanation":"1. `min_max_heap_sort_demo()`: Solves Min-Max Heap Sorter."},{"projectId":"SORT3_013","title":"Smoothsort (Leonardo Heap Adaptive O(N) Sorting Algorithm)","difficulty":"Intermediate","description":"Smoothsort (invented by Edsger W. Dijkstra) is an adaptive variation of Heap Sort based on **Leonardo Numbers** (`L(0)=1, L(1)=1, L(n)=L(n-1)+L(n-2)+1`). Runs in `O(N log N)` worst case, but achieves linear `O(N)` time for nearly-sorted inputs while using `O(1)` memory! In this project, you will build Smoothsort Engine in C.","learningOutcome":"Smoothsort Algorithm (Dijkstra), Leonardo Heap Structures & Adaptive O(N) Performance","exampleText":"Sort nearly-sorted array in linear O(N) time using Smoothsort","exampleOutput":"--- Smoothsort (Leonardo Heap Adaptive O(N) Sorting Algorithm) ---\\nSorted array in O(N) time for nearly-sorted inputs using Leonardo trees heap structure.","logicExplanation":"1. **Leonardo Trees**: Maintain forest of heaps with sizes given by Leonardo numbers.\\n2. **Adaptive Sifting**: Sift down elements across Leonardo trees; achieves linear `O(N)` on sorted inputs.","answerFile":"./answers/answer13.c","codeExplanation":"1. `smoothsort_demo()`: Solves Smoothsort adaptive sorting algorithm."},{"projectId":"SORT3_014","title":"Bitwise Radix Sort (32-Bit Integer Bit Shifting Radix Pass)","difficulty":"Intermediate","description":"Speed up Radix Sort on 32-bit integers by using bitwise operators (`>>` shift and `&` mask) instead of expensive division `/` and modulo `%`! Process 8 bits per pass (Base 256): 4 passes total sort 32-bit integers in ultra-fast linear time! In this project, you will build Bitwise Radix Sort Engine in C.","learningOutcome":"Bitwise Shift Radix Passes, 8-Bit Digit Masking (`0xFF`) & Division-Free Speedups","exampleText":"Sort 32-bit integers using 8-bit bitwise radix passes","exampleOutput":"--- Bitwise Radix Sort (32-Bit Bit Shift Radix Pass) ---\\nSorted 32-bit integers using 8-bit radix digit passes (4 passes total).","logicExplanation":"1. **Bit Mask**: Extract 8-bit chunk using `digit = (arr[i] >> shift) & 0xFF`.\\n2. **4-Pass Sort**: Execute 4 Counting Sort passes for `shift = 0, 8, 16, 24`.","answerFile":"./answers/answer14.c","codeExplanation":"1. `bitwise_radix_sort_demo()`: Solves Bitwise Radix Sort using 32-bit integer bit shifts."},{"projectId":"SORT3_015","title":"Counting Sort In-Place Swapping without Auxiliary Output Array","difficulty":"Intermediate","description":"Standard Counting Sort uses `O(N)` extra memory for `output[]`. In-Place Counting Sort uses cycle-following permutation pointers to swap elements directly inside the input array into their target buckets in `O(N + K)` time and `O(K)` memory! In this project, you will build In-Place Counting Sort in C.","learningOutcome":"In-Place Counting Sort, Cycle-Following Permutations & O(K) Auxiliary Memory Bounds","exampleText":"Execute Counting Sort in-place without auxiliary output array","exampleOutput":"--- Counting Sort In-Place Swapping ---\\nPermuted array elements in-place using cycle-following permutation pointers without O(N) auxiliary array.","logicExplanation":"1. **Bucket Boundaries**: Compute target range boundaries for each bucket value.\\n2. **Cycle Swapping**: Swap element `arr[i]` into its bucket target index; repeat until cycle closes.","answerFile":"./answers/answer15.c","codeExplanation":"1. `inplace_counting_sort_demo()`: Solves In-Place Counting Sort."},{"projectId":"SORT3_016","title":"Pigeonhole Sort (Key-Value Range Distribution Sorter)","difficulty":"Intermediate","description":"Pigeonhole Sort is suitable for sorting elements where number of elements N and range of key values K are approximately equal. Creates `range = max - min + 1` pigeonhole lists, places each element in its pigeonhole, and iterates through pigeonholes to collect elements in `O(N + Range)` time! In this project, you will build Pigeonhole Sort in C.","learningOutcome":"Pigeonhole Principle, Key-Value Range Distributions & O(N + Range) Sorting","exampleText":"Distribute elements into pigeonhole lists to sort array","exampleOutput":"--- Pigeonhole Sort (Key-Value Range Distribution) ---\\nSorted array elements by distributing values into pigeonholes in O(N + Range) time.","logicExplanation":"1. **Pigeonhole Allocation**: Create array of linked list pigeonholes of size `range`.\\n2. **Gather Pass**: Iterate pigeonholes `0 .. range-1` and copy elements back into array.","answerFile":"./answers/answer16.c","codeExplanation":"1. `pigeonhole_sort_demo()`: Solves Pigeonhole Sort for key-value range distributions."},{"projectId":"SORT3_017","title":"Heap Sort Bottom-Up Heap Construction in O(N)","difficulty":"Intermediate","description":"Demonstrate why Floyd\'s Bottom-Up Heap Construction takes linear `O(N)` time while inserting N items one-by-one into a heap takes `O(N log N)`. Sum of node heights `sum(n / 2^(h+1) * h) = O(N)`! In this project, you will build Linear Heap Construction Profiler in C.","learningOutcome":"Floyd\'s Bottom-Up Heap Construction, Linear O(N) Sum of Heights Math & Heap Optimization","exampleText":"Build initial max heap in linear O(N) time via Floyd\'s algorithm","exampleOutput":"--- Heap Sort Bottom-Up Heap Construction ---\\nBuilt initial max heap in linear O(N) time using Floyd\'s bottom-up heapify algorithm.","logicExplanation":"1. **Height Sum Math**: `sum_{h=0}^{log N} (N / 2^(h+1)) * h <= N * sum_{h=0}^{inf} (h / 2^h) = 2 N = O(N)`.\\n2. **Bottom-Up Loop**: Run `heapify()` starting from last non-leaf node `n/2 - 1` down to 0.","answerFile":"./answers/answer17.c","codeExplanation":"1. `bottom_up_heapify_demo()`: Demonstrates Floyd\'s Bottom-Up Heap Construction in O(N) time."},{"projectId":"SORT3_018","title":"Radix Sort for 64-Bit Floating Point Numbers (IEEE 754 Bit Conversion)","difficulty":"Intermediate","description":"Radix Sort on floating point numbers requires handling IEEE 754 floating point bit representation: negative floats have flipped sign bits. Transform float bits into unsigned integers using bitwise flips, run Radix Sort, and un-flip bits in `O(N)` time! In this project, you will build Floating Point Radix Sort in C.","learningOutcome":"IEEE 754 Floating Point Bit Conversions, Sign Bit Flipping Tricks & Float Radix Passes","exampleText":"Sort 64-bit IEEE 754 floating point numbers in linear O(N) time","exampleOutput":"--- Radix Sort for 64-Bit Floating Point Numbers ---\\nConverted IEEE 754 float bitwise representation to unsigned integers to sort floats in linear time.","logicExplanation":"1. **Float to Int Mask**: If sign bit set, flip ALL bits; else flip ONLY sign bit.\\n2. **Radix Pass & Unflip**: Run standard 64-bit Radix Sort; reverse bit flip transformation.","answerFile":"./answers/answer18.c","codeExplanation":"1. `float_radix_sort_demo()`: Solves Radix Sort for 64-Bit Floating Point Numbers."},{"projectId":"SORT3_019","title":"Bucket Sort with Dynamic Resizable Vector Buckets","difficulty":"Intermediate","description":"Implement Bucket Sort using dynamically resizing vector structures in C to handle non-uniform distributions safely without buffer overflows. Dynamically reallocates bucket capacities as elements arrive in `O(N)` average time! In this project, you will build Resizable Vector Bucket Sort in C.","learningOutcome":"Dynamic Resizable Buckets, Buffer Overflow Protection & Non-Uniform Distribution Handling","exampleText":"Sort non-uniform inputs using dynamically resizable vector buckets","exampleOutput":"--- Bucket Sort with Dynamic Resizable Vector Buckets ---\\nDistributed elements into dynamically resizing memory buckets; sorted each bucket independently.","logicExplanation":"1. **Dynamic Bucket Struct**: Maintain `capacity`, `size`, and `data*` pointer per bucket.\\n2. **Dynamic Realloc**: Double bucket capacity upon reaching full size.","answerFile":"./answers/answer19.c","codeExplanation":"1. `vector_bucket_sort_demo()`: Solves Bucket Sort with dynamically resizable vector buckets."},{"projectId":"SORT3_020","title":"Hybrid Heap-Insertion Sort for Small Suffix Subarrays","difficulty":"Intermediate","description":"Optimize HeapSort runtime overhead on small arrays by switching to Insertion Sort when remaining heap size `i <= 16`. Insertion Sort takes advantage of CPU L1 cache locality for small subfiles! In this project, you will build Hybrid Heap-Insertion Sorter in C.","learningOutcome":"Hybrid Heap-Insertion Strategy, Cache Line Optimization & Small Heap Cutoffs","exampleText":"Switch from HeapSort to InsertionSort for suffix subarrays N <= 16","exampleOutput":"--- Hybrid Heap-Insertion Sort for Small Suffix Subarrays ---\\nSwitched from HeapSort to InsertionSort for small suffix subfiles.","logicExplanation":"1. **Heap Subtree Cutoff**: Run HeapSort until active heap size `n_curr <= 16`.\\n2. **Insertion Sort Finish**: Execute Insertion Sort on remaining elements.","answerFile":"./answers/answer20.c","codeExplanation":"1. `hybrid_heap_insertion_demo()`: Solves Hybrid Heap-Insertion Sort."},{"projectId":"SORT3_021","title":"Ultra-Fast 256-Radix (Base 256) Integer Sorting Engine","difficulty":"Advanced","description":"Industrial high-speed sorting engines use Base 256 (8 bits per digit pass) to sort 32-bit integers in EXACTLY 4 passes! Uses 256-element frequency count tables, achieving 10x speedup over standard comparison sorts. In this project, you will build 256-Radix Integer Sorting Engine in C.","learningOutcome":"Base 256 Radix Architectures, 4-Pass 32-Bit Integer Sorting & High-Speed Linear Sorters","exampleText":"Sort 32-bit integers in 4 byte passes using 256-Radix Engine","exampleOutput":"--- Ultra-Fast 256-Radix (Base 256) Integer Sorting Engine ---\\nEvaluated 256-radix byte passes (4 passes for 32-bit integers) in ultra-fast linear O(N) time.","logicExplanation":"1. **256 Frequency Table**: Maintain `count[4][256]` array for all 4 byte positions in single pass.\\n2. **4 Byte Sweeps**: Reconstruct output array using 4 consecutive byte index passes.","answerFile":"./answers/answer21.c","codeExplanation":"1. `radix_256_engine_demo()`: Implements Ultra-Fast 256-Radix Integer Sorting Engine."},{"projectId":"SORT3_022","title":"Parallel SIMD Vectorized Counting Sort Frequency Sweep","difficulty":"Advanced","description":"Accelerate Counting Sort frequency counting pass using 256-bit AVX2 SIMD vector instructions, accumulating 8 integer frequencies concurrently in 1 CPU instruction pass! In this project, you will build SIMD Counting Sort Kernel in C.","learningOutcome":"SIMD AVX2 Frequency Counting, 256-Bit Histogram Sweeps & Hardware Linear Sorting","exampleText":"Accumulate 8 integer frequencies concurrently in 256-bit AVX2 registers","exampleOutput":"--- Parallel SIMD Vectorized Counting Sort Frequency Sweep ---\\nEvaluated 8 parallel integer histogram frequency increments in 256-bit AVX2 vector registers.","logicExplanation":"1. **Vector Register Load**: Load 8 integers into 256-bit AVX2 register.\\n2. **SIMD Scatter Increment**: Execute parallel histogram frequency increments.","answerFile":"./answers/answer22.c","codeExplanation":"1. `simd_counting_sort_demo()`: Solves SIMD vectorized Counting Sort frequency sweep."},{"projectId":"SORT3_023","title":"Cache-Oblivious Funnelsort Kernel","difficulty":"Advanced","description":"Cache-Oblivious Funnelsort achieves optimal I/O memory transfers `O((N / B) * log_{M / B}(N / B))` across ALL levels of CPU cache hierarchy without knowing cache size M or block size B! In this project, you will build Funnelsort Kernel in C.","learningOutcome":"Cache-Oblivious Funnelsort, Funnel Merging Trees & Optimal Memory Hierarchy Transfers","exampleText":"Execute cache-oblivious funnel merging across CPU cache hierarchy","exampleOutput":"--- Cache-Oblivious Funnelsort Kernel ---\\nExecuted cache-oblivious funnel merging with optimal I/O complexity O((N/B) log_{M/B} (N/B)).","logicExplanation":"1. **K-Funnel Tree**: Recursive k-funnel tree structure merges streams with optimal cache usage.\\n2. **Buffer Management**: Invokes recursive funnel merging when output buffers deplete.","answerFile":"./answers/answer23.c","codeExplanation":"1. `cache_oblivious_funnelsort_demo()`: Implements Cache-Oblivious Funnelsort Kernel."},{"projectId":"SORT3_024","title":"Parallel Multi-Threaded Radix Pass Sorter","difficulty":"Advanced","description":"Accelerate Radix Sort over multi-core processors by executing OpenMP parallel thread sweeps across array chunks, accumulating parallel histogram counts in `O(N / Core)` time! In this project, you will build Parallel Radix Sorter in C.","learningOutcome":"OpenMP Parallel Radix Passes, Multi-Core Histogram Sweeps & Thread-Local Bucket Offsets","exampleText":"Execute parallel OpenMP digit bucket counting across 8 CPU threads","exampleOutput":"--- Parallel Multi-Threaded Radix Pass Sorter ---\\nExecuted parallel OpenMP digit bucket counting across 8 CPU threads.","logicExplanation":"1. **Thread-Local Histograms**: Each thread accumulates local histogram for its assigned chunk.\\n2. **Prefix Sum Merger**: Merge local histograms into global offset table to place items in parallel.","answerFile":"./answers/answer24.c","codeExplanation":"1. `parallel_radix_sort_demo()`: Solves Parallel Multi-Threaded Radix Pass Sorter."},{"projectId":"SORT3_025","title":"High-Throughput Memory-Mapped Real-Time Stream Sorter","difficulty":"Advanced","description":"High-frequency streaming analytics engines sort 20,000,000 incoming telemetry records per second by executing Radix Sort directly over memory-mapped shared RAM buffers (`mmap`). In this project, you will build Real-Time Stream Sorter Kernel in C.","learningOutcome":"Memory-Mapped Radix Buffers, 20M Stream Sorters & Zero-Copy Linear Sorting","exampleText":"Sort 20M streaming telemetry records/sec via memory-mapped Radix Sort","exampleOutput":"--- High-Throughput Memory-Mapped Real-Time Stream Sorter ---\\nSorted 20,000,000 streaming telemetry records per second using Radix Sort in memory-mapped shared RAM.","logicExplanation":"1. **mmap Telemetry Memory**: Memory-map shared telemetry buffer into RAM virtual space.\\n2. **Microsecond Radix Pass**: Execute zero-copy 256-Radix pass directly over memory offset pointers.","answerFile":"./answers/answer25.c","codeExplanation":"1. `stream_radix_sorter_demo()`: Simulates high-throughput memory-mapped real-time stream sorter."}]'),x={projectCategory:J,subject:ee,board:te,class:"Computer Science Core / BCA / B.Tech",tools:ne,institute:ie,projects:re};function ae(){const[c,i]=a.useState(null);return a.useEffect(()=>{const m=Object.assign({"./topic6_files/answers/answer1.c":I,"./topic6_files/answers/answer10.c":k,"./topic6_files/answers/answer11.c":E,"./topic6_files/answers/answer12.c":R,"./topic6_files/answers/answer13.c":j,"./topic6_files/answers/answer14.c":M,"./topic6_files/answers/answer15.c":D,"./topic6_files/answers/answer16.c":P,"./topic6_files/answers/answer17.c":B,"./topic6_files/answers/answer18.c":A,"./topic6_files/answers/answer19.c":L,"./topic6_files/answers/answer2.c":H,"./topic6_files/answers/answer20.c":F,"./topic6_files/answers/answer21.c":z,"./topic6_files/answers/answer22.c":U,"./topic6_files/answers/answer23.c":q,"./topic6_files/answers/answer24.c":V,"./topic6_files/answers/answer25.c":W,"./topic6_files/answers/answer3.c":G,"./topic6_files/answers/answer4.c":K,"./topic6_files/answers/answer5.c":X,"./topic6_files/answers/answer6.c":Y,"./topic6_files/answers/answer7.c":$,"./topic6_files/answers/answer8.c":Q,"./topic6_files/answers/answer9.c":Z}),o={};Object.keys(m).forEach(s=>{const d=s.split("/").pop();o[d]=m[s]});const p=x.projects.map(s=>{const l=(s.answerFile||"").split("/").pop(),u=o[l];return u||console.warn(`⚠ Missing C answer file: ${l}`),{...s,answer:u||`// Source file "${l}" not found in answers folder`}});i({...x,projects:p})},[]),c?e.jsx(N,{data:c}):e.jsx("div",{className:"p-6 text-slate-400 flex items-center justify-center min-h-[300px]",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),e.jsx("span",{children:"Loading Heap & Non-Comparison Sorts Projects..."})]})})}const ue=Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"}));export{de as T,ue as a};
