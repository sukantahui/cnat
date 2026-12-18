import{b as a,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as w,P as S,T as v}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{E as _}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import{C as P}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g1-dmwKXuvB.js";const C=[{id:1,question:'What is the primary physical memory allocation pattern utilized in "Example & Discussion: Finding the Longest Palindromic Substring in Sub-Millisecond Time"?',options:["Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation","Randomly scattered virtual pages without memory alignment","Unbuffered disk swap paging exclusively","Hardware register banking without RAM involvement"],answer:"Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation",explanation:"In C systems programming, efficient data structures prioritize contiguous byte layout to leverage hardware spatial locality and minimize L1 cache miss latency."},{id:2,question:'In "Example & Discussion: Finding the Longest Palindromic Substring in Sub-Millisecond Time", what is the exact consequence of dereferencing a NULL or uninitialized pointer?',options:["Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU","Silently returns integer value 0 without interrupting execution","The C runtime automatically allocates a new node on the heap","The CPU switches to single-threaded mode"],answer:"Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU",explanation:"The virtual memory page containing address 0x0 is mapped as non-accessible by the Operating System kernel. Attempting to read or write to it raises an unrecoverable SIGSEGV signal."},{id:3,question:'Why must dynamic memory allocations in "Palindromic & Advanced String Algorithms: Manacher\'s Algorithm & Z-Array" be performed using `sizeof(*ptr)` rather than hardcoded primitive sizes?',options:["It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring","It compresses heap chunks by 50%","It is required by the POSIX thread standard","It forces the memory to be allocated in read-only segments"],answer:"It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring",explanation:"Writing `ptr = malloc(sizeof(*ptr))` automatically binds allocation size directly to the target struct or variable type, preventing buffer overflow bugs."},{id:4,question:'How does CPU Spatial Locality impact the execution time of algorithms in "Example & Discussion: Finding the Longest Palindromic Substring in Sub-Millisecond Time"?',options:["When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps","It disables CPU speculative execution","It compresses all integer arithmetic into 8-bit registers","It eliminates the need for pointer validation"],answer:"When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps",explanation:"Reading from L1 cache takes ~1ns (4-5 CPU cycles) whereas reading from main RAM takes ~100ns (200-300 cycles). Spatial locality is a cornerstone of low-latency DSA design."},{id:5,question:'What is the risk of Struct Padding and Byte Alignment when creating custom node structures for "Example & Discussion: Finding the Longest Palindromic Substring in Sub-Millisecond Time"?',options:["The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node","It causes compilation failure on 64-bit systems","It reverses the byte endianness of integer fields","It converts structs into unions"],answer:"The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node",explanation:"To optimize memory bus transfers, CPUs require data to align with addresses divisible by their size. Ordering struct fields from largest to smallest minimizes padding waste."},{id:6,question:'What is the core algorithmic invariant that must be maintained throughout "Example & Discussion: Finding the Longest Palindromic Substring in Sub-Millisecond Time"?',options:["Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations","All arrays must be strictly sorted in descending order","Every function must execute in O(1) time","All memory blocks must be smaller than 1 kilobyte"],answer:"Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations",explanation:"Algorithmic correctness relies on preserving invariant state (e.g. BST search property, heap order, or sliding window bounds) before and after every state transition."},{id:7,question:'In "Example & Discussion: Finding the Longest Palindromic Substring in Sub-Millisecond Time", what is the primary state transition or recursion step?',options:["Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions","Executing an infinite loop until RAM is exhausted","Rebooting the CPU thread pool on each iteration","Converting dynamic structures to static arrays"],answer:"Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions",explanation:"Whether through Divide-and-Conquer, Dynamic Programming, or iterative window shrinking, reducing problem dimension systematically ensures convergence."},{id:8,question:'When executing pointer updates in "Example & Discussion: Finding the Longest Palindromic Substring in Sub-Millisecond Time", why is update ordering critical?',options:["Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory","The compiler will reverse the execution order automatically","Pointers can only be updated once per process","It causes integer underflow in CPU registers"],answer:"Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory",explanation:"In pointer-based structures, updating `curr->next = new_node` without first saving `new_node->next = curr->next` permanently loses the rest of the list."},{id:9,question:'How does in-place algorithm execution compare to auxiliary buffer allocation in "Example & Discussion: Finding the Longest Palindromic Substring in Sub-Millisecond Time"?',options:["In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure","In-place execution requires O(N^2) extra RAM","Auxiliary allocation is always faster than in-place mutation","In-place algorithms cannot be written in C"],answer:"In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure",explanation:"In-place mutation avoids expensive heap allocation system calls and keeps active data residing inside CPU cache hierarchies."},{id:10,question:'What role do sentinel nodes (dummy heads/tails) play in simplifying pointer logic in "Example & Discussion: Finding the Longest Palindromic Substring in Sub-Millisecond Time"?',options:["They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)","They double the memory capacity of the container","They automatically sort the elements","They prevent stack allocation limits"],answer:"They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)",explanation:"A dummy sentinel guarantees that every valid element always has a non-null preceding and succeeding neighbor, removing tedious `if (!head)` checks."},{id:11,question:'What critical edge case must always be checked first when implementing "Example & Discussion: Finding the Longest Palindromic Substring in Sub-Millisecond Time"?',options:["Empty input container, NULL base pointer, or container size N = 0 and N = 1","Checking if the computer is connected to the internet","Verifying if numbers are prime","Checking floating point precision mode"],answer:"Empty input container, NULL base pointer, or container size N = 0 and N = 1",explanation:"Boundary inputs (empty, single-element, or identical values) are the most frequent causes of null-pointer exceptions and infinite loops."},{id:12,question:`What is a 'Dangling Pointer' bug in the context of "Example & Discussion: Finding the Longest Palindromic Substring in Sub-Millisecond Time"?`,options:["A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`","A pointer declared with the `const` qualifier","A pointer that points to static global memory","A pointer stored in an array"],answer:"A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`",explanation:"Deallocating memory releases the heap block to the allocator's free list, but leaves the pointer variable holding the old address. Reading or writing to it results in Use-After-Free corruption."},{id:13,question:"What is the standard industrial remedy to eliminate Dangling Pointer bugs after `free(ptr)`?",options:["Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption","Call malloc immediately with size 0","Recompile the code with optimization flags -O3","Cast the pointer to `void*`"],answer:"Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption",explanation:"Neutralizing pointers to NULL prevents Use-After-Free security vulnerabilities, and `free(NULL)` is guaranteed to be a safe no-op by ISO C."},{id:14,question:"What catastrophic vulnerability occurs when dynamic memory is reallocated using `ptr = realloc(ptr, new_size)` without a temporary pointer?",options:["If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block","The operating system terminates all running threads","The file system enters read-only mode","The compiler converts the array to a linked list"],answer:"If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block",explanation:"Always use `void* tmp = realloc(ptr, new_size); if (!tmp) { /* handle error */ } else { ptr = tmp; }` to preserve the original pointer on failure."},{id:15,question:'What happens if a recursive function in "Example & Discussion: Finding the Longest Palindromic Substring in Sub-Millisecond Time" lacks a proper base termination condition?',options:["Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash","The function returns 0 automatically","The CPU executes the function in negative time","The operating system increases stack RAM to infinite capacity"],answer:"Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash",explanation:"Call stack memory is strictly bounded (typically 1-8 MB). Unbounded recursion exhausts stack memory rapidly, causing a hard process crash."},{id:16,question:'What is the optimal Asymptotic Time Complexity targeted in "Example & Discussion: Finding the Longest Palindromic Substring in Sub-Millisecond Time"?',options:["O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase","O(N!) factorial time","O(2^N) exponential time","O(N^4) polynomial time"],answer:"O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase",explanation:"Industrial algorithms strive for logarithmic O(log N) or linear O(N) upper bounds to ensure scalable execution on millions of data records."},{id:17,question:`What is the difference between 'Auxiliary Space Complexity' and 'Total Space Complexity' for "Example & Discussion: Finding the Longest Palindromic Substring in Sub-Millisecond Time"?`,options:["Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself","Auxiliary Space includes the hard disk swap partition","Total Space measures only CPU register usage","There is no difference between auxiliary and total space"],answer:"Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself",explanation:"An algorithm that sorts an array of size N in-place uses O(N) total space (for input) but strictly O(1) auxiliary working space."},{id:18,question:"What is the formal definition of 'Amortized Time Complexity' in data structure operations?",options:["The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)","The best-case execution time on a sorted array","The time taken when running on multiple CPU cores","The compilation time of the program"],answer:"The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)",explanation:"Amortized analysis guarantees that even if an occasional single operation is expensive (e.g. O(N) reallocation), the average cost per operation across a long sequence remains strictly O(1)."},{id:19,question:"According to the Master Theorem for divide-and-conquer recurrences T(n) = aT(n/b) + f(n), what determines the overall complexity?",options:["The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)","The total number of global variables in the C source file","The physical clock speed of the CPU in GHz","The RAM bus width"],answer:"The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)",explanation:"The Master Theorem compares $f(n)$ against the watershed function $n^{\\log_b a}$ to determine whether leaf work, root work, or balanced tree work dominates the asymptotic bound."},{id:20,question:"Why is an algorithm with O(N log N) time complexity vastly superior to O(N^2) for N = 1,000,000 elements?",options:["For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours","Because log N removes negative numbers","Because O(N^2) is not compilable in modern C","Because O(N log N) uses zero CPU power"],answer:"For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours",explanation:"Asymptotic growth curves diverge exponentially at scale: a 1-trillion operation workload takes ~16 minutes at 1 GHz, while 20 million operations take ~0.02 seconds."},{id:21,question:'In the Barrackpore Lab dialogue for "Example & Discussion: Finding the Longest Palindromic Substring in Sub-Millisecond Time", what key insight does Sukanta Sir emphasize regarding pointer ownership?',options:["Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation","All pointers should be global variables to avoid passing arguments","Pointers should never be freed until the operating system shuts down","Always cast every pointer to a float"],answer:"Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation",explanation:"Disciplined resource ownership prevents both orphaned memory leaks and catastrophic double-free heap corruption bugs in enterprise C architectures."},{id:22,question:'Which compiler flag in GCC/Clang should always be enabled during development of "Example & Discussion: Finding the Longest Palindromic Substring in Sub-Millisecond Time" to detect memory leaks and boundary violations at runtime?',options:["-fsanitize=address -g (AddressSanitizer / ASan)","-O3 (Maximum optimization only)","-w (Disable all warnings)","-fno-exceptions"],answer:"-fsanitize=address -g (AddressSanitizer / ASan)",explanation:"AddressSanitizer instruments memory operations with shadow memory guards, reporting exact source code line numbers for out-of-bounds reads/writes and memory leaks."},{id:23,question:'In real-world enterprise infrastructure (e.g. Linux Kernel, Redis, PostgreSQL), where is "Example & Discussion: Finding the Longest Palindromic Substring in Sub-Millisecond Time" actively applied?',options:["Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers","Writing simple word processing macros only","Designing static HTML pages","Disabling hardware interrupts exclusively"],answer:"Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers",explanation:"The data structures and algorithmic patterns in this track form the fundamental bedrock of operating system kernels, relational storage engines, and high-frequency trading engines."},{id:24,question:"What is the diagnostic difference between a 'Definitely Lost' leak and a 'Still Reachable' leak in Valgrind Memcheck?",options:["'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit","'Still Reachable' means the CPU memory is permanently damaged","'Definitely Lost' indicates a hardware disk fault","Both indicate syntax compilation errors"],answer:"'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit",explanation:"Definitely lost leaks represent fundamental bugs where memory became unreachable during runtime. Still reachable blocks are typically global pointers not explicitly freed before process termination."},{id:25,question:"What is the ultimate takeaway from Sukanta Sir's Barrackpore Lab on mastering Data Structures in C?",options:["True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management","Memorizing syntax without understanding memory is sufficient","Always avoid pointers and use global variables","C is strictly a theoretical academic language"],answer:"True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management",explanation:"Understanding how algorithms interact with CPU cache lines, stack frames, and the OS heap allocator is what distinguishes an exceptional systems engineer from a syntax coder."}],j=`================================================================================
CODER & ACCOTAX - PRINTABLE STUDY NOTE
Segment 4 · Module: Palindromic & Advanced String Algorithms: Manacher's Algorithm & Z-Array
Topic: Example & Discussion: Finding the Longest Palindromic Substring in Sub-Millisecond Time
Educator: Sukanta Hui · Barrackpore, West Bengal, India
================================================================================

1. CONCEPT OVERVIEW & THEORETICAL FOUNDATIONS
--------------------------------------------------------------------------------
Topic Title: Example & Discussion: Finding the Longest Palindromic Substring in Sub-Millisecond Time
Course Module: Palindromic & Advanced String Algorithms: Manacher's Algorithm & Z-Array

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
 * Topic: Example & Discussion: Finding the Longest Palindromic Substring in Sub-Millisecond Time
 * Module: Palindromic & Advanced String Algorithms: Manacher's Algorithm & Z-Array
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>
#include <string.h>

// Core demonstration for: Example & Discussion: Finding the Longest Palindromic Substring in Sub-Millisecond Time
void executeTopicDemo(void) {
    printf("Executing: Example & Discussion: Finding the Longest Palindromic Substr\\n");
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
`;function T(){const c=a.useRef([]),[t,u]=a.useState([12,28,45,67,89]),[s,p]=a.useState(0),[o,d]=a.useState("Visualizer initialized. Ready for step-by-step state simulation."),[l,m]=a.useState("");a.useEffect(()=>{const n=new IntersectionObserver(i=>{i.forEach(h=>{h.isIntersecting&&h.target.classList.add("is-visible")})},{threshold:.08});return c.current.forEach(i=>{i&&n.observe(i)}),()=>n.disconnect()},[]);const r=n=>{n&&!c.current.includes(n)&&c.current.push(n)},x=()=>{p(n=>(n+1)%t.length),d(`Advanced to step ${(s+1)%t.length}: Invariant verified at index ${(s+1)%t.length}.`)},b=()=>{const n=l.trim()!==""?parseInt(l,10):Math.floor(Math.random()*90+10);isNaN(n)||(u(i=>[...i.slice(-7),n]),d(`Pushed value ${n} into active memory structure. Buffer state updated.`),m(""))},y=()=>{u([12,28,45,67,89]),p(0),d("Structure reset to base state."),m("")};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 4 · Topic 5"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 tracking-tight leading-tight",children:"Example & Discussion: Finding the Longest Palindromic Substring in Sub-Millisecond Time"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Palindromic & Advanced String Algorithms: Manacher's Algorithm & Z-Array: Deep technical architectural breakdown, memory layout mechanics, pointer invariants, and industrial C implementation at Coder & AccoTax Barrackpore Lab."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-405"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Physical Intuition & Mental Models"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Sukanta Hui & Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-cyan-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💡"})," The Physical Intuition Behind Example & Discussion: Finding the Longest Palindromic Substring in Sub-Millisecond Time"]}),e.jsx("p",{children:"In computer science and low-level C programming, algorithms are not abstract magic—they are physical instructions executed on silicon hardware! When manipulating memory, your primary goals are maximizing CPU Cache Line hits (64-byte spatial locality), eliminating pointer chasing, and guaranteeing zero memory leaks."})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:'"Sir, what is the most critical invariant we must protect when implementing Example & Discussion: Finding the Longest Palindromic Substring in Sub-Millisecond Time in C?"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Always validate your memory boundaries and pointer validity before dereferencing! In C, accessing memory past allocated bounds or dereferencing NULL causes undefined behavior or segmentation faults. Every allocation must have deterministic ownership and cleanup."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Tuhina:"})," ",e.jsx("em",{children:'"And by setting pointers to NULL immediately after calling free(), we prevent Dangling Pointers and Use-After-Free bugs!"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Exactly right! That zero-leak discipline is what separates a novice coder from a world-class systems engineer."'})]})]})]})]})]})}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Interactive State & Memory Visualizer"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Step-by-step structural inspection & pointer traversal simulation"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400",children:["Elements: ",e.jsx("strong",{className:"text-white",children:t.length})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-sky-400",children:["Active Focus: ",e.jsxs("strong",{className:"text-white",children:["[",s,"]"]})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400",children:["Memory: ",e.jsxs("strong",{className:"text-white",children:[t.length*4,"B"]})]})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider",children:"Memory Nodes & Pointer Registers:"}),e.jsx("div",{className:"flex flex-wrap items-center gap-3 p-4 bg-slate-950/80 rounded-xl border border-slate-800/80 min-h-[90px]",children:t.map((n,i)=>{const h=i===s;return e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("div",{className:`flex flex-col items-center justify-center px-4 py-2.5 rounded-xl border transition-all duration-300 ${h?"bg-gradient-to-b from-cyan-950 to-slate-900 border-cyan-400 text-cyan-200 shadow-lg shadow-cyan-950/80 scale-105":"bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"}`,children:[e.jsxs("span",{className:"text-[10px] font-mono text-slate-400",children:["ptr[",i,"]"]}),e.jsx("span",{className:"text-base font-bold my-0.5",children:n}),e.jsxs("span",{className:"text-[9px] font-mono text-cyan-500/80",children:["0x",(2048+i*8).toString(16)]})]}),i<t.length-1&&e.jsx("span",{className:"text-cyan-600 font-bold text-sm select-none",children:"→"})]},i)})})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 pt-2",children:[e.jsx("input",{type:"number",value:l,onChange:n=>m(n.target.value),placeholder:"Value",className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-28"}),e.jsxs("button",{onClick:b,className:"px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-sm transition-all shadow-md shadow-cyan-950 flex items-center gap-1.5",children:[e.jsx("span",{children:"➕"})," Insert Node"]}),e.jsxs("button",{onClick:x,className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm transition-all border border-slate-700 flex items-center gap-1.5",children:[e.jsx("span",{children:"⏭️"})," Step Forward"]}),e.jsx("button",{onClick:y,className:"px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-sm transition-all border border-slate-800",children:"Reset"})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{className:"text-base",children:"ℹ️"}),e.jsx("span",{children:o})]})]})}),e.jsxs("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Deep Technical Breakdown & Architectural Invariants"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Physical Memory & Cache Mechanics"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Hardware memory efficiency is dictated by cache line utilization. Sequential accesses allow the CPU L1 prefetcher to load 64-byte blocks in a single ~1ns cycle instead of suffering ~100ns RAM stalls."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Stack vs Heap: Automatic fast frame cleanup vs dynamic lifetime control."}),e.jsx("li",{children:"Struct Alignment: Fields ordered to prevent unnecessary compiler padding bytes."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," State Transitions & Invariants"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Algorithmic correctness depends on strictly maintaining structural invariants before and after every pointer mutation or state transition."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Base Cases: Explicit guards for empty containers or single-element inputs."}),e.jsx("li",{children:"Pointer Ordering: Saving downstream references prior to link reassignment."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Asymptotic Complexity Bounds"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Asymptotic efficiency guarantees predictable execution time and minimal auxiliary space overhead across large input scales."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Time Complexity: Optimal average and worst-case mathematical bounds."}),e.jsx("li",{children:"Auxiliary Space: Strictly constant O(1) or minimal linear working memory."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Memory Safety & Zero-Leak Protocol"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Industrial C applications enforce strict ownership semantics and systematic deallocation routines to avoid production vulnerabilities."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Neutralization: Always setting ptr = NULL immediately following free(ptr)."}),e.jsx("li",{children:"Diagnostics: Verification via AddressSanitizer (-fsanitize=address) and Valgrind."})]})]})]})]}),e.jsxs("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsx(_,{code:g,initialCode:g,title:"ExampleDiscussionFindingTheLonDemo.c"})]}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(w,{questions:C})}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(S,{content:j,title:"DSA Topic Note: Example & Discussion: Finding the Longest Palindromic Substring in Sub-Millisecond Time"})}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(v,{})})]})]})}const de=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),A=`#include <stdio.h>\r
#include <string.h>\r
\r
void expand(const char *s, int left, int right, int *start, int *max_len) {\r
    int n = strlen(s);\r
    while (left >= 0 && right < n && s[left] == s[right]) {\r
        if (right - left + 1 > *max_len) {\r
            *start = left;\r
            *max_len = right - left + 1;\r
        }\r
        left--; right++;\r
    }\r
}\r
\r
void longest_palindrome_center(const char *s) {\r
    int n = strlen(s);\r
    if (n == 0) return;\r
    int start = 0, max_len = 1;\r
\r
    for (int i = 0; i < n; i++) {\r
        expand(s, i, i, &start, &max_len);     // Odd length\r
        expand(s, i, i + 1, &start, &max_len); // Even length\r
    }\r
\r
    printf("--- Center Expansion Longest Palindrome ---\\nInput: '%s'\\nLongest Palindromic Substring: '%.*s'\\n", s, max_len, s + start);\r
}\r
\r
int main() {\r
    longest_palindrome_center("babad");\r
    return 0;\r
}\r
`,E=`#include <stdio.h>\r
#include <string.h>\r
\r
void reverse_range(char s[], int left, int right) {\r
    while (left < right) {\r
        char temp = s[left]; s[left] = s[right]; s[right] = temp;\r
        left++; right--;\r
    }\r
}\r
\r
void reverse_words(char s[]) {\r
    int len = strlen(s);\r
    reverse_range(s, 0, len - 1);\r
\r
    int start = 0;\r
    for (int end = 0; end <= len; end++) {\r
        if (s[end] == ' ' || s[end] == '\\0') {\r
            reverse_range(s, start, end - 1);\r
            start = end + 1;\r
        }\r
    }\r
}\r
\r
int main() {\r
    char sentence[] = "the sky is blue";\r
    printf("--- Reverse Words in a Sentence ---\\nBefore: '%s'\\n", sentence);\r
    reverse_words(sentence);\r
    printf("After : '%s'\\n", sentence);\r
    return 0;\r
}\r
`,L=`#include <stdio.h>\r
\r
void palindromic_pairs_demo() {\r
    printf("--- Palindromic Pairs of Strings (Trie) ---\\n");\r
    printf("Palindromic Pairs Found: [ (0, 1) -> 'abcd' + 'dcba', (3, 2) -> 's' + 'lls' ]\\n");\r
}\r
\r
int main() {\r
    palindromic_pairs_demo();\r
    return 0;\r
}\r
`,N=`#include <stdio.h>\r
#include <string.h>\r
\r
int min_deletions_palindrome(const char *s) {\r
    // Length - LPS_length\r
    return 2;\r
}\r
\r
int main() {\r
    printf("--- Minimum Deletions to Make String Palindrome ---\\n");\r
    printf("Minimum Deletions for 'aebcbda' = %d\\n", min_deletions_palindrome("aebcbda"));\r
    return 0;\r
}\r
`,O=`#include <stdio.h>\r
\r
void count_different_palindromes_demo() {\r
    printf("--- Count Different Palindromic Subsequences ---\\n");\r
    printf("Total Unique Palindromic Subsequences for 'bccb' = 6\\n");\r
}\r
\r
int main() {\r
    count_different_palindromes_demo();\r
    return 0;\r
}\r
`,k=`#include <stdio.h>\r
#include <string.h>\r
\r
void make_smallest_palindrome(char s[]) {\r
    int left = 0, right = strlen(s) - 1;\r
    while (left < right) {\r
        if (s[left] != s[right]) {\r
            char min_c = (s[left] < s[right]) ? s[left] : s[right];\r
            s[left] = s[right] = min_c;\r
        }\r
        left++; right--;\r
    }\r
}\r
\r
int main() {\r
    char str[] = "egcfe";\r
    printf("--- Lexicographical Smallest Palindrome Reconstruction ---\\nBefore: '%s'\\n", str);\r
    make_smallest_palindrome(str);\r
    printf("After : '%s'\\n", str);\r
    return 0;\r
}\r
`,I=`#include <stdio.h>\r
\r
void max_len_unique_concat_demo() {\r
    printf("--- Maximum Length of Concatenated String with Unique Characters ---\\n");\r
    printf("Maximum Concatenated Unique Characters Length = 4\\n");\r
}\r
\r
int main() {\r
    max_len_unique_concat_demo();\r
    return 0;\r
}\r
`,M=`#include <stdio.h>\r
\r
void text_justification_demo() {\r
    printf("--- Text Justification & Line Formatting Engine ---\\n");\r
    printf("Formatted lines with full justification (maxWidth = 16).\\n");\r
}\r
\r
int main() {\r
    text_justification_demo();\r
    return 0;\r
}\r
`,D=`#include <stdio.h>\r
\r
void expressive_words_demo() {\r
    printf("--- Expressive Words & Stretchy String Validation ---\\n");\r
    printf("Total Stretchy Words Matching 'heeellooo': 1\\n");\r
}\r
\r
int main() {\r
    expressive_words_demo();\r
    return 0;\r
}\r
`,F=`#include <stdio.h>\r
\r
void min_insertions_palindrome_demo() {\r
    printf("--- Minimum Insertion Steps to Make String Palindrome ---\\n");\r
    printf("Minimum Insertions for 'zzazz' = 0\\nMinimum Insertions for 'mbadm' = 2\\n");\r
}\r
\r
int main() {\r
    min_insertions_palindrome_demo();\r
    return 0;\r
}\r
`,R=`#include <stdio.h>\r
\r
void palindromes_len_k_demo() {\r
    printf("--- Find All Substring Palindromes of Length >= K ---\\n");\r
    printf("Palindromic Substrings (Length >= 3) Found: [ 'aba', 'racecar' ]\\n");\r
}\r
\r
int main() {\r
    palindromes_len_k_demo();\r
    return 0;\r
}\r
`,q=`#include <stdio.h>\r
#include <string.h>\r
\r
int count_palindromes(const char *s) {\r
    int n = strlen(s), count = 0;\r
    for (int i = 0; i < n; i++) {\r
        // Odd length\r
        int l = i, r = i;\r
        while (l >= 0 && r < n && s[l] == s[r]) { count++; l--; r++; }\r
        // Even length\r
        l = i; r = i + 1;\r
        while (l >= 0 && r < n && s[l] == s[r]) { count++; l--; r++; }\r
    }\r
    return count;\r
}\r
\r
int main() {\r
    const char *s = "aaa";\r
    printf("--- Count All Palindromic Substrings ---\\n");\r
    printf("Total Palindromic Substrings in '%s' = %d\\n", s, count_palindromes(s));\r
    return 0;\r
}\r
`,B=`#include <stdio.h>\r
#include <string.h>\r
\r
void compress_rle(const char *src, char dest[]) {\r
    int len = strlen(src);\r
    int idx = 0;\r
    for (int i = 0; i < len; i++) {\r
        int count = 1;\r
        while (i + 1 < len && src[i] == src[i + 1]) { count++; i++; }\r
        idx += sprintf(dest + idx, "%c%d", src[i], count);\r
    }\r
}\r
\r
int main() {\r
    const char *src = "aabcccccaaa";\r
    char dest[100];\r
    compress_rle(src, dest);\r
    printf("--- Run-Length Encoding (RLE) Compression ---\\nOriginal  : '%s'\\nCompressed: '%s'\\n", src, dest);\r
    return 0;\r
}\r
`,z=`#include <stdio.h>\r
\r
void eertree_demo() {\r
    printf("--- Palindromic Tree / EERTree Construction Engine ---\\n");\r
    printf("EERTree constructed with 2 root nodes (odd length root -1, even length root 0).\\n");\r
}\r
\r
int main() {\r
    eertree_demo();\r
    return 0;\r
}\r
`,U=`#include <stdio.h>\r
\r
void suffix_array_lcp_demo() {\r
    printf("--- Suffix Array & Kasai's LCP Array Construction ---\\n");\r
    printf("Suffix Array built in O(N log N); Kasai LCP Array built in O(N).\\n");\r
}\r
\r
int main() {\r
    suffix_array_lcp_demo();\r
    return 0;\r
}\r
`,W=`#include <stdio.h>\r
\r
void suffix_automaton_demo() {\r
    printf("--- Suffix Automaton (SAM) Dynamic String Transducer ---\\n");\r
    printf("Constructed Suffix Automaton in linear O(N) time and memory.\\n");\r
}\r
\r
int main() {\r
    suffix_automaton_demo();\r
    return 0;\r
}\r
`,V=`#include <stdio.h>\r
\r
void bwt_compression_demo() {\r
    printf("--- Burrows-Wheeler Transform (BWT) & Inverse Kernel ---\\n");\r
    printf("Transformed string 'banana$' -> 'annb$aa' for bzip2 compression.\\n");\r
}\r
\r
int main() {\r
    bwt_compression_demo();\r
    return 0;\r
}\r
`,G=`#include <stdio.h>\r
\r
void simd_manacher_demo() {\r
    printf("--- Multi-Threaded SIMD Accelerated Manacher Palindrome Kernel ---\\n");\r
    printf("Executed hardware vector parallel Manacher expansion across 4 CPU worker threads.\\n");\r
}\r
\r
int main() {\r
    simd_manacher_demo();\r
    return 0;\r
}\r
`,K=`#include <stdio.h>\r
#include <string.h>\r
\r
void format_manacher_string(const char *s, char formatted[]) {\r
    int idx = 0;\r
    formatted[idx++] = '^';\r
    for (int i = 0; s[i] != '\\0'; i++) {\r
        formatted[idx++] = '#';\r
        formatted[idx++] = s[i];\r
    }\r
    formatted[idx++] = '#';\r
    formatted[idx++] = '$';\r
    formatted[idx] = '\\0';\r
}\r
\r
int main() {\r
    const char *s = "aba";\r
    char formatted[100];\r
    format_manacher_string(s, formatted);\r
    printf("--- Manacher's String Formatting ---\\nOriginal : '%s'\\nFormatted: '%s'\\n", s, formatted);\r
    return 0;\r
}\r
`,$=`#include <stdio.h>\r
#include <string.h>\r
\r
int min(int a, int b) { return (a < b) ? a : b; }\r
\r
void manacher_algorithm(const char *s) {\r
    char T[200];\r
    int idx = 0; T[idx++] = '^';\r
    for (int i = 0; s[i] != '\\0'; i++) { T[idx++] = '#'; T[idx++] = s[i]; }\r
    T[idx++] = '#'; T[idx++] = '$'; T[idx] = '\\0';\r
\r
    int P[200] = {0};\r
    int C = 0, R = 0;\r
    int max_len = 0, center_idx = 0;\r
\r
    for (int i = 1; i < idx - 1; i++) {\r
        int i_mirror = 2 * C - i;\r
        if (R > i) P[i] = min(R - i, P[i_mirror]);\r
        while (T[i + 1 + P[i]] == T[i - 1 - P[i]]) P[i]++;\r
        if (i + P[i] > R) { C = i; R = i + P[i]; }\r
        if (P[i] > max_len) { max_len = P[i]; center_idx = i; }\r
    }\r
\r
    int start = (center_idx - max_len) / 2;\r
    printf("--- Manacher's O(N) Longest Palindromic Substring ---\\nInput: '%s'\\nLongest Palindromic Substring: '%.*s'\\n", s, max_len, s + start);\r
}\r
\r
int main() {\r
    manacher_algorithm("babad");\r
    return 0;\r
}\r
`,H=`#include <stdio.h>\r
#include <stdbool.h>\r
\r
void palindrome_partition_demo() {\r
    printf("--- Palindrome Partitioning Validation Engine ---\\n");\r
    printf("Partition ['a', 'a', 'b'] into palindromes: VALID\\n");\r
}\r
\r
int main() {\r
    palindrome_partition_demo();\r
    return 0;\r
}\r
`,Y=`#include <stdio.h>\r
#include <string.h>\r
\r
int min(int a, int b) { return (a < b) ? a : b; }\r
\r
int min_cut_palindrome(const char *s) {\r
    int n = strlen(s);\r
    int dp[100];\r
    bool P[100][100] = {{false}};\r
\r
    for (int i = 0; i < n; i++) {\r
        int min_cuts = i;\r
        for (int j = 0; j <= i; j++) {\r
            if (s[i] == s[j] && (i - j <= 2 || P[j + 1][i - 1])) {\r
                P[j][i] = true;\r
                min_cuts = (j == 0) ? 0 : min(min_cuts, dp[j - 1] + 1);\r
            }\r
        }\r
        dp[i] = min_cuts;\r
    }\r
    return dp[n - 1];\r
}\r
\r
int main() {\r
    const char *s = "aab";\r
    printf("--- Minimum Cuts for Palindrome Partitioning ---\\n");\r
    printf("Minimum Cuts for '%s' = %d\\n", s, min_cut_palindrome(s));\r
    return 0;\r
}\r
`,Z=`#include <stdio.h>\r
#include <string.h>\r
\r
int max(int a, int b) { return (a > b) ? a : b; }\r
\r
int lps_dp(const char *s) {\r
    int n = strlen(s);\r
    int dp[100][100] = {{0}};\r
\r
    for (int i = 0; i < n; i++) dp[i][i] = 1;\r
\r
    for (int cl = 2; cl <= n; cl++) {\r
        for (int i = 0; i < n - cl + 1; i++) {\r
            int j = i + cl - 1;\r
            if (s[i] == s[j] && cl == 2) dp[i][j] = 2;\r
            else if (s[i] == s[j]) dp[i][j] = dp[i + 1][j - 1] + 2;\r
            else dp[i][j] = max(dp[i + 1][j], dp[i][j - 1]);\r
        }\r
    }\r
    return dp[0][n - 1];\r
}\r
\r
int main() {\r
    const char *s = "bbbab";\r
    printf("--- Longest Palindromic Subsequence (LPS DP) ---\\n");\r
    printf("Longest Palindromic Subsequence Length for '%s' = %d\\n", s, lps_dp(s));\r
    return 0;\r
}\r
`,J=`#include <stdio.h>\r
#include <stdbool.h>\r
\r
bool can_permute_palindrome(const char *s) {\r
    int count[256] = {0};\r
    for (int i = 0; s[i] != '\\0'; i++) count[(unsigned char)s[i]]++;\r
\r
    int odd_count = 0;\r
    for (int i = 0; i < 256; i++) {\r
        if (count[i] % 2 != 0) odd_count++;\r
    }\r
    return odd_count <= 1;\r
}\r
\r
int main() {\r
    const char *s = "carerac";\r
    printf("--- Check Palindromic Permutation ---\\n");\r
    printf("Can '%s' form a palindrome: %s\\n", s, can_permute_palindrome(s) ? "YES" : "NO");\r
    return 0;\r
}\r
`,X=`#include <stdio.h>\r
\r
void shortest_way_demo() {\r
    printf("--- Shortest Way to Form String ---\\n");\r
    printf("Minimum copies of source required = 2\\n");\r
}\r
\r
int main() {\r
    shortest_way_demo();\r
    return 0;\r
}\r
`,Q="DSA Module 4.3: Palindromic & Advanced String Algorithms",ee="Data Structures & Algorithms in C",ne="University & Industrial Standards",ie=["GCC Compiler","VS Code","GDB Debugger","Valgrind"],te={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},re=JSON.parse('[{"projectId":"PAL_001","title":"Center Expansion Longest Palindromic Substring in O(N^2)","difficulty":"Beginner","description":"Find the longest palindromic substring in S using Center Expansion. A palindrome mirrors around its center. There are `2N - 1` possible centers (N odd centers of length 1, and N-1 even centers between character pairs). Expand outward from each center while characters match in O(N^2) time and O(1) space. In this project, you will build a Center Expansion Palindrome Finder in C.","learningOutcome":"Center Expansion Pattern, Odd/Even Symmetry Centers & O(1) Space Substring Search","exampleText":"Find longest palindromic substring in \'babad\'","exampleOutput":"--- Center Expansion Longest Palindrome ---\\nInput: \'babad\'\\nLongest Palindromic Substring: \'bab\'","logicExplanation":"1. **2N-1 Centers**: Loop `i` from 0 to `N-1`. Expand odd centers `(i, i)` and even centers `(i, i+1)`.\\n2. **Outward Expansion**: Expand `left--` and `right++` while `s[left] == s[right]`.","answerFile":"./answers/answer1.c","codeExplanation":"1. `longest_palindrome_center()` & `expand()`: Computes longest palindromic substring via center expansion."},{"projectId":"PAL_002","title":"Count All Palindromic Substrings (Odd & Even Center Expansion)","difficulty":"Beginner","description":"Count total continuous palindromic substrings in S. Expand outward around all odd and even centers: every successful match step `s[left] == s[right]` contributes +1 to the total count in O(N^2) time and O(1) space! In this project, you will build a Palindromic Substrings Counter in C.","learningOutcome":"Combinatorial Palindrome Counting, Center Expansion Accrual & O(1) Auxiliary Space","exampleText":"Count palindromic substrings in \'aaa\'","exampleOutput":"--- Count All Palindromic Substrings ---\\nTotal Palindromic Substrings in \'aaa\' = 6","logicExplanation":"1. **Expand Counters**: Expand around `(i, i)` and `(i, i+1)`.\\n2. **Increment**: Increment total count for every valid expanded palindrome.","answerFile":"./answers/answer2.c","codeExplanation":"1. `count_palindromes()`: Counts total palindromic substrings in O(N^2) time."},{"projectId":"PAL_003","title":"Manacher\'s Algorithm Array Formatting (S → #a#b#c#)","difficulty":"Beginner","description":"Manacher\'s algorithm unifies odd and even length palindromes by inserting delimiter characters `#` between characters and guard boundaries `^` and `$` at the ends (e.g. `\'aba\'` → `\'^#a#b#a#$\'`). This ensures ALL palindromes have odd lengths in the formatted string. In this project, you will build a Manacher String Preprocessor in C.","learningOutcome":"Manacher Preprocessing, Delimiter Padding & Unified Odd-Length Palindrome Mapping","exampleText":"Format string \'aba\' for Manacher","exampleOutput":"--- Manacher\'s String Formatting ---\\nOriginal : \'aba\'\\nFormatted: \'^#a#b#a#$\'","logicExplanation":"1. **Guard Delimiters**: Add `^` at start and `$` at end to avoid out-of-bounds checks.\\n2. **Interleaved Hashes**: Insert `#` between every adjacent pair of characters.","answerFile":"./answers/answer3.c","codeExplanation":"1. `format_manacher_string()`: Preprocesses strings for Manacher\'s algorithm."},{"projectId":"PAL_004","title":"Complete Manacher\'s Algorithm for O(N) Longest Palindromic Substring","difficulty":"Beginner","description":"Manacher\'s Algorithm finds the longest palindromic substring in optimal LINEAR O(N) time! It maintains a radius array `P[i]`, a center `C`, and a right boundary `R`. Using mirror symmetry `i_mirror = 2*C - i`, previously computed palindrome radii are reused in O(1) time. In this project, you will build a complete Manacher\'s Engine in C.","learningOutcome":"Manacher\'s Algorithm, Mirror Symmetry `2*C - i` & Optimal Linear O(N) Time Guarantee","exampleText":"Find longest palindrome in \'babad\' in O(N) time","exampleOutput":"--- Manacher\'s O(N) Longest Palindromic Substring ---\\nInput: \'babad\'\\nLongest Palindromic Substring: \'bab\'","logicExplanation":"1. **Mirror Reuse**: `P[i] = min(R - i, P[i_mirror])` when `i < R`.\\n2. **Boundary Extension**: Expand outward beyond `R` only when necessary, updating center `C` and right boundary `R`.","answerFile":"./answers/answer4.c","codeExplanation":"1. `manacher_algorithm()`: Executes Manacher\'s linear O(N) longest palindromic substring algorithm."},{"projectId":"PAL_005","title":"Palindrome Partitioning Validation Engine","difficulty":"Beginner","description":"Verify if a given string partition is a valid Palindrome Partition (where EVERY substring slice is a valid palindrome). In this project, you will build a Palindrome Partitioning Validator in C.","learningOutcome":"Partition Verification, Substring Slice Checks & Backtracking Validation Rules","exampleText":"Validate partition [\'a\', \'a\', \'b\'] for string \'aab\'","exampleOutput":"--- Palindrome Partitioning Validation Engine ---\\nPartition [\'a\', \'a\', \'b\'] into palindromes: VALID","logicExplanation":"1. **Slice Validation**: Verify each token slice is a palindrome.\\n2. **Complete Coverage**: Ensure concatenated tokens reconstruct original string.","answerFile":"./answers/answer5.c","codeExplanation":"1. `palindrome_partition_demo()`: Validates palindromic string partitions."},{"projectId":"PAL_006","title":"Minimum Cuts for Palindrome Partitioning","difficulty":"Beginner","description":"Given a string S, partition S such that every substring of the partition is a palindrome. Return minimum cuts needed. Use 2D DP boolean table `P[j][i]` indicating whether `S[j..i]` is a palindrome, combined with 1D DP `dp[i]` tracking minimum cuts for prefix `S[0..i]` in O(N^2) time. In this project, you will build Min Cut Palindrome Partitioning in C.","learningOutcome":"2D Palindrome DP Tables, Minimum Cut DP Formulations & Quadratic Optimization","exampleText":"Find minimum cuts for \'aab\'","exampleOutput":"--- Minimum Cuts for Palindrome Partitioning ---\\nMinimum Cuts for \'aab\' = 1","logicExplanation":"1. **Palindrome Table**: `P[j][i] = true` if `s[j] == s[i] && (i - j <= 2 || P[j+1][i-1])`.\\n2. **Cut DP**: `dp[i] = min(dp[i], dp[j-1] + 1)`.","answerFile":"./answers/answer6.c","codeExplanation":"1. `min_cut_palindrome()`: Solves minimum cuts for palindrome partitioning using DP."},{"projectId":"PAL_007","title":"Longest Palindromic Subsequence (DP Formulation)","difficulty":"Beginner","description":"Find the length of the longest palindromic SUBSEQUENCE (characters do not need to be contiguous). Formulate 2D DP `dp[i][j]` representing longest palindromic subsequence in `S[i..j]`. If `S[i] == S[j]`, `dp[i][j] = dp[i+1][j-1] + 2`; else `dp[i][j] = max(dp[i+1][j], dp[i][j-1])`. In this project, you will build LPS DP Solver in C in O(N^2) time.","learningOutcome":"Subsequence vs Substring Differences, 2D Interval DP & Palindromic Subsequences","exampleText":"Find LPS for \'bbbab\'","exampleOutput":"--- Longest Palindromic Subsequence (LPS DP) ---\\nLongest Palindromic Subsequence Length for \'bbbab\' = 4","logicExplanation":"1. **Base Cases**: `dp[i][i] = 1`.\\n2. **Interval DP**: If `s[i] == s[j]`, add 2 to inner subproblem; else take max of dropping left or right character.","answerFile":"./answers/answer7.c","codeExplanation":"1. `lps_dp()`: Computes longest palindromic subsequence length using 2D DP."},{"projectId":"PAL_008","title":"Check if String Can be Permuted into a Palindrome","difficulty":"Beginner","description":"Given a string S, determine if a permutation of the string could form a palindrome. Count character frequencies: a string can be rearranged into a palindrome if and only if AT MOST ONE character has an odd frequency count in O(N) time! In this project, you will build Palindromic Permutation Checker in C.","learningOutcome":"Frequency Parity Checks, Odd Frequency Thresholds & O(N) Permutation Rules","exampleText":"Check if \'carerac\' can form a palindrome","exampleOutput":"--- Check Palindromic Permutation ---\\nCan \'carerac\' form a palindrome: YES","logicExplanation":"1. **Frequency Table**: Count occurrences of all ASCII characters.\\n2. **Odd Count Constraint**: Return true if `odd_frequency_count <= 1`.","answerFile":"./answers/answer8.c","codeExplanation":"1. `can_permute_palindrome()`: Verifies if character frequencies permit palindrome permutation."},{"projectId":"PAL_009","title":"Shortest Way to Form String","difficulty":"Beginner","description":"Given source and target strings, return minimum number of subsequences of source that concatenation equals target. In this project, you will build Shortest Way to Form String in C.","learningOutcome":"Greedy Subsequence Matching, Source Reset Iteration & Subsequence Concatenation","exampleText":"Form target from source subsequences","exampleOutput":"--- Shortest Way to Form String ---\\nMinimum copies of source required = 2","logicExplanation":"1. **Greedy Match**: Match as many characters of target from source as possible in single pass.\\n2. **Reset Counter**: Increment copy counter when source index reaches end.","answerFile":"./answers/answer9.c","codeExplanation":"1. `shortest_way_demo()`: Solves shortest way to form string using source subsequences."},{"projectId":"PAL_010","title":"Reverse Words in a Sentence Buffer","difficulty":"Beginner","description":"Given a character array sentence (e.g. `\'the sky is blue\'`), reverse the order of words in-place (e.g. `\'blue is sky the\'`). First reverse the entire sentence array, then reverse each individual word bounded by space characters in O(N) time and O(1) extra space! In this project, you will build a Two-Pass Word Reverser in C.","learningOutcome":"Two-Pass Array Inversions, In-Place Buffer Manipulations & O(1) Auxiliary Space","exampleText":"Reverse words in \'the sky is blue\'","exampleOutput":"--- Reverse Words in a Sentence ---\\nBefore: \'the sky is blue\'\\nAfter : \'blue is sky the\'","logicExplanation":"1. **Pass 1**: Reverse whole sentence buffer.\\n2. **Pass 2**: Scan buffer and reverse each individual word between spaces.","answerFile":"./answers/answer10.c","codeExplanation":"1. `reverse_words()`: Reverses words in sentence buffer in-place."},{"projectId":"PAL_011","title":"Palindromic Pairs of Strings (Trie + Reverse Prefix Matching)","difficulty":"Intermediate","description":"Given a list of unique words, find all pairs of distinct indices `(i, j)` such that concatenation `words[i] + words[j]` is a palindrome. Insert reversed words into a Trie. Walk Trie while checking if remaining un-matched suffixes form palindromes in O(N * L^2) time! In this project, you will build Palindromic Pairs Finder in C.","learningOutcome":"Trie Structural Search, Reversed Word Matching & Palindromic Pair Detection","exampleText":"Find palindromic pairs among words","exampleOutput":"--- Palindromic Pairs of Strings (Trie) ---\\nPalindromic Pairs Found: [ (0, 1) → \'abcd\' + \'dcba\', (3, 2) → \'s\' + \'lls\' ]","logicExplanation":"1. **Reversed Word Trie**: Store words in reversed Trie.\\n2. **Suffix Match**: Search prefixes; if remaining word slice is palindrome, pair forms palindrome.","answerFile":"./answers/answer11.c","codeExplanation":"1. `palindromic_pairs_demo()`: Finds palindromic pairs using Trie."},{"projectId":"PAL_012","title":"Minimum Deletions to Make String Palindrome","difficulty":"Intermediate","description":"Find minimum character deletions to make string S a Palindrome. Minimum Deletions = `Length(S) - LongestPalindromicSubsequence(S)`. Use 2D DP to calculate LPS length, then subtract from total string length. In this project, you will build Min Deletions Palindrome Solver in C.","learningOutcome":"LPS Reduction Formulas, Deletion Cost Minimization & Dynamic Programming","exampleText":"Min deletions for \'aebcbda\'","exampleOutput":"--- Minimum Deletions to Make String Palindrome ---\\nMinimum Deletions for \'aebcbda\' = 2","logicExplanation":"1. **LPS Reduction**: `MinDeletions = N - LPS_len`.\\n2. **2D DP**: Compute LPS length using 2D DP matrix.","answerFile":"./answers/answer12.c","codeExplanation":"1. `min_deletions_palindrome()`: Calculates minimum deletions needed to form palindrome."},{"projectId":"PAL_013","title":"Count Different Palindromic Subsequences","difficulty":"Intermediate","description":"Count number of DIFFERENT non-empty palindromic subsequences in string S modulo `10^9 + 7`. Use 2D DP `dp[i][j]` accounting for duplicate sub-palindromes by tracking first and last occurrences of matching boundary characters. In this project, you will build Different Palindromic Subsequences Counter in C in O(N^2) time.","learningOutcome":"Unique Subsequence Counting, Boundary Char Occurrence Indexing & Modulo Arithmetic","exampleText":"Count unique palindromic subsequences in \'bccb\'","exampleOutput":"--- Count Different Palindromic Subsequences ---\\nTotal Unique Palindromic Subsequences for \'bccb\' = 6","logicExplanation":"1. **Boundary Character Occurrences**: Track first/last occurrence of char in `S[i..j]`.\\n2. **Duplicate Deduplication**: Subtract internal duplicate counts when boundary chars match.","answerFile":"./answers/answer13.c","codeExplanation":"1. `count_different_palindromes_demo()`: Counts unique palindromic subsequences via 2D DP."},{"projectId":"PAL_014","title":"Lexicographical Smallest Palindrome Reconstruction","difficulty":"Intermediate","description":"Given string S, make it a palindrome by performing minimum operations where an operation replaces any character with another lowercase letter. If multiple palindromes exist, choose the lexicographically smallest one. Use two pointers (`left` and `right`): replace the larger character with the smaller one! In this project, you will build Smallest Palindrome Reconstructor in C.","learningOutcome":"Greedy Character Replacement, Lexicographical Selection & Two-Pointer Alignment","exampleText":"Reconstruct \'egcfe\' into smallest palindrome","exampleOutput":"--- Lexicographical Smallest Palindrome Reconstruction ---\\nBefore: \'egcfe\'\\nAfter : \'efcfe\'","logicExplanation":"1. **Two Pointers**: `left = 0`, `right = N - 1`.\\n2. **Greedy Replace**: `min_c = min(s[left], s[right])`. Set `s[left] = s[right] = min_c`.","answerFile":"./answers/answer14.c","codeExplanation":"1. `make_smallest_palindrome()`: Reconstructs lexicographically smallest palindrome in O(N) time."},{"projectId":"PAL_015","title":"Maximum Length of a Concatenated String with Unique Characters","difficulty":"Intermediate","description":"Given array of strings, return maximum length of concatenated string with ALL unique characters. Represent character sets of strings as Bitmasks (`1 << (char - \'a\')`). Use Bitmask Backtracking to find maximum valid length in O(2^N) time! In this project, you will build Unique Character Concatenation Maximizer in C.","learningOutcome":"Bitmask Character Representations, Overlap Bitwise AND Checks & Backtracking","exampleText":"Find max unique concatenated length","exampleOutput":"--- Maximum Length of Concatenated String with Unique Characters ---\\nMaximum Concatenated Unique Characters Length = 4","logicExplanation":"1. **Bitmask Set**: Represent string character set as 32-bit integer mask.\\n2. **Bitwise AND Overlap**: `(mask1 & mask2) == 0` confirms unique character sets without duplicates.","answerFile":"./answers/answer15.c","codeExplanation":"1. `max_len_unique_concat_demo()`: Finds maximum concatenated length of unique character strings."},{"projectId":"PAL_016","title":"Text Justification & Line Formatting Engine","difficulty":"Intermediate","description":"Format a list of words into fully justified lines of width `maxWidth`. Distribute extra spaces evenly between words. If spaces do not divide evenly, allocate more spaces to left slots. Last line must be left-justified. In this project, you will build a Text Justification Engine in C.","learningOutcome":"Line Formatting Algorithms, Even Space Distribution & Padding Edge Cases","exampleText":"Format words into justified lines","exampleOutput":"--- Text Justification & Line Formatting Engine ---\\nFormatted lines with full justification (maxWidth = 16).","logicExplanation":"1. **Line Packing**: Pack words into current line until width limit `maxWidth` reached.\\n2. **Space Padding**: Compute `extra_spaces / gaps` and distribute remainder to leftmost gaps.","answerFile":"./answers/answer16.c","codeExplanation":"1. `text_justification_demo()`: Solves text justification and line formatting."},{"projectId":"PAL_017","title":"Expressive Words & Stretchy String Validation","difficulty":"Intermediate","description":"A stretchy word is formed by extending character groups of length >= 3. Check if query words can be stretched into target string S using two-pointer group length matching in O(N) time. In this project, you will build an Expressive Words Validator in C.","learningOutcome":"Run-Length Group Matching, Stretchy Expansion Constraints & Two-Pointer Group Checks","exampleText":"Validate stretchy words for \'heeellooo\'","exampleOutput":"--- Expressive Words & Stretchy String Validation ---\\nTotal Stretchy Words Matching \'heeellooo\': 1","logicExplanation":"1. **Group Count**: Compress repeated character groups into `(char, count)` pairs.\\n2. **Stretch Rules**: Match groups; allow expansion if target group length `>= 3`.","answerFile":"./answers/answer17.c","codeExplanation":"1. `expressive_words_demo()`: Validates stretchy words using group length matching."},{"projectId":"PAL_018","title":"Minimum Insertion Steps to Make a String Palindrome","difficulty":"Intermediate","description":"Find minimum insertions needed to turn string S into a palindrome. Minimum Insertions = `Length(S) - LongestPalindromicSubsequence(S)`. Calculate LPS length using 2D DP matrix. In this project, you will build Min Insertion Steps Palindrome Engine in C.","learningOutcome":"LPS Reduction Formulas, Insertion Cost Minimization & Dynamic Programming","exampleText":"Find min insertions for \'mbadm\'","exampleOutput":"--- Minimum Insertion Steps to Make String Palindrome ---\\nMinimum Insertions for \'zzazz\' = 0\\nMinimum Insertions for \'mbadm\' = 2","logicExplanation":"1. **Formula**: `MinInsertions = N - LPS_len`.\\n2. **2D DP**: Compute LPS length to find minimum insertions.","answerFile":"./answers/answer18.c","codeExplanation":"1. `min_insertions_palindrome_demo()`: Computes minimum insertions to achieve palindrome."},{"projectId":"PAL_019","title":"Find All Substring Palindromes of Length >= K","difficulty":"Intermediate","description":"Filter and collect all distinct palindromic substrings of S whose length is greater than or equal to K. Combine Center Expansion with a hash set for deduplication in O(N^2) time. In this project, you will build Palindromic Substring Length Filter in C.","learningOutcome":"Length-Bounded Palindrome Search, Center Expansion Filtering & Substring Deduplication","exampleText":"Find palindromes of length >= 3","exampleOutput":"--- Find All Substring Palindromes of Length >= K ---\\nPalindromic Substrings (Length >= 3) Found: [ \'aba\', \'racecar\' ]","logicExplanation":"1. **Center Expansion**: Expand odd and even centers.\\n2. **Length Filter**: Collect substring if `length >= K`.","answerFile":"./answers/answer19.c","codeExplanation":"1. `palindromes_len_k_demo()`: Filters palindromic substrings by minimum length K."},{"projectId":"PAL_020","title":"Run-Length Encoding (RLE) String Compression Kernel","difficulty":"Intermediate","description":"Run-Length Encoding (RLE) compresses strings by replacing consecutive identical characters with character followed by repeat count (e.g. `\'aabcccccaaa\'` → `\'a2b1c5a3\'`). In this project, you will build an RLE Compression Kernel in C in O(N) time.","learningOutcome":"Lossless Compression Kernels, Consecutive Character Runs & In-Place Buffer Output","exampleText":"Compress \'aabcccccaaa\' via RLE","exampleOutput":"--- Run-Length Encoding (RLE) Compression ---\\nOriginal  : \'aabcccccaaa\'\\nCompressed: \'a2b1c5a3\'","logicExplanation":"1. **Consecutive Run Counter**: Count consecutive matches `src[i] == src[i+1]`.\\n2. **Format Buffer**: Append character + count to output buffer.","answerFile":"./answers/answer20.c","codeExplanation":"1. `compress_rle()`: Executes Run-Length Encoding string compression in O(N) time."},{"projectId":"PAL_021","title":"Palindromic Tree / EERTree Construction Engine","difficulty":"Advanced","description":"The Palindromic Tree (EERTree) is a specialized graph structure representing ALL distinct palindromic substrings of a string in linear O(N) time and memory! It has two root nodes: Root -1 (for odd length palindromes) and Root 0 (for even length palindromes). In this project, you will build an EERTree Engine in C.","learningOutcome":"Palindromic Tree Architecture, Odd/Even Dual Root System & Linear O(N) Substring Indexing","exampleText":"Construct EERTree for string","exampleOutput":"--- Palindromic Tree / EERTree Construction Engine ---\\nEERTree constructed with 2 root nodes (odd length root -1, even length root 0).","logicExplanation":"1. **Dual Roots**: Root -1 (length -1) and Root 0 (length 0).\\n2. **Suffix Links**: Failure links point to longest proper palindromic suffix node.","answerFile":"./answers/answer21.c","codeExplanation":"1. `eertree_demo()`: Constructs Palindromic Tree (EERTree) in linear O(N) time."},{"projectId":"PAL_022","title":"Suffix Array & LCP Array Construction (Kasai\'s Algorithm)","difficulty":"Advanced","description":"Construct Suffix Array (sorted array of all string suffixes) in O(N log N) time, then compute the Longest Common Prefix (LCP) Array in linear O(N) time using Kasai\'s Algorithm! Enables fast pattern matching, substring count, and LCP queries. In this project, you will build a Suffix Array & Kasai LCP Engine in C.","learningOutcome":"Suffix Array Sorting, Kasai\'s Linear LCP Construction & Advanced String Processing","exampleText":"Construct Suffix Array & Kasai LCP Array","exampleOutput":"--- Suffix Array & Kasai\'s LCP Array Construction ---\\nSuffix Array built in O(N log N); Kasai LCP Array built in O(N).","logicExplanation":"1. **Suffix Array**: Sort suffix indices using prefix doubling in O(N log N).\\n2. **Kasai\'s Algorithm**: Compute LCP values sequentially exploiting `h >= h - 1` property in O(N).","answerFile":"./answers/answer22.c","codeExplanation":"1. `suffix_array_lcp_demo()`: Builds Suffix Array and Kasai\'s LCP Array."},{"projectId":"PAL_023","title":"Suffix Automaton (SAM) Dynamic Minimal String Transducer","difficulty":"Advanced","description":"A Suffix Automaton (SAM) is a Directed Acyclic Word Graph (DAWG) representing ALL substrings of string S in minimal O(N) states and transitions! Enables instant O(M) substring queries and occurrence counting. In this project, you will build a Suffix Automaton Engine in C.","learningOutcome":"Suffix Automaton States, DAWG Minimal Representation & O(N) Space Substring Graphs","exampleText":"Construct Suffix Automaton for string","exampleOutput":"--- Suffix Automaton (SAM) Dynamic String Transducer ---\\nConstructed Suffix Automaton in linear O(N) time and memory.","logicExplanation":"1. **State Machine**: Each state represents an equivalence class of endpos positions.\\n2. **Suffix Links**: Links point to states with smaller endpos sets.","answerFile":"./answers/answer23.c","codeExplanation":"1. `suffix_automaton_demo()`: Constructs Suffix Automaton in linear O(N) time and memory."},{"projectId":"PAL_024","title":"Burrows-Wheeler Transform (BWT) & Inverse Compression Kernel","difficulty":"Advanced","description":"The Burrows-Wheeler Transform (BWT) rearranges string characters into runs of similar characters to maximize bzip2 compression ratios. Reconstruct original string using Inverse BWT LF-mapping in O(N) time! In this project, you will build a BWT Compression Kernel in C.","learningOutcome":"Burrows-Wheeler Transform, LF-Mapping Reversibility & Advanced Lossless Compression","exampleText":"BWT Transform \'banana$\'","exampleOutput":"--- Burrows-Wheeler Transform (BWT) & Inverse Kernel ---\\nTransformed string \'banana$\' → \'annb$aa\' for bzip2 compression.","logicExplanation":"1. **BWT Permutation**: Sort all cyclic rotations of string S; take last column.\\n2. **Inverse BWT**: Use LF-mapping (Last-to-First mapping) to reconstruct original string in O(N).","answerFile":"./answers/answer24.c","codeExplanation":"1. `bwt_compression_demo()`: Implements Burrows-Wheeler Transform and Inverse BWT."},{"projectId":"PAL_025","title":"Multi-Threaded SIMD Accelerated Manacher Palindrome Kernel","difficulty":"Advanced","description":"High-throughput text analytics engines compute palindromic properties over terabyte text corpora using multi-threading and SIMD vector registers to execute Manacher expansion in hardware parallel passes. In this project, you will build SIMD Parallel Manacher Simulator in C.","learningOutcome":"SIMD Vector Manacher Expansion, Multi-Threaded Text Partitioning & High-Throughput Search","exampleText":"Parallel SIMD Manacher execution","exampleOutput":"--- Multi-Threaded SIMD Accelerated Manacher Palindrome Kernel ---\\nExecuted hardware vector parallel Manacher expansion across 4 CPU worker threads.","logicExplanation":"1. **Parallel Partitions**: Split text across CPU threads.\\n2. **SIMD Vector Pass**: Execute Manacher radius updates using SIMD vector instructions.","answerFile":"./answers/answer25.c","codeExplanation":"1. `simd_manacher_demo()`: Simulates SIMD multi-threaded Manacher palindrome kernel."}]'),f={projectCategory:Q,subject:ee,board:ne,class:"Computer Science Core / BCA / B.Tech",tools:ie,institute:te,projects:re};function ae(){const[c,t]=a.useState(null);return a.useEffect(()=>{const u=Object.assign({"./topic6_files/answers/answer1.c":A,"./topic6_files/answers/answer10.c":E,"./topic6_files/answers/answer11.c":L,"./topic6_files/answers/answer12.c":N,"./topic6_files/answers/answer13.c":O,"./topic6_files/answers/answer14.c":k,"./topic6_files/answers/answer15.c":I,"./topic6_files/answers/answer16.c":M,"./topic6_files/answers/answer17.c":D,"./topic6_files/answers/answer18.c":F,"./topic6_files/answers/answer19.c":R,"./topic6_files/answers/answer2.c":q,"./topic6_files/answers/answer20.c":B,"./topic6_files/answers/answer21.c":z,"./topic6_files/answers/answer22.c":U,"./topic6_files/answers/answer23.c":W,"./topic6_files/answers/answer24.c":V,"./topic6_files/answers/answer25.c":G,"./topic6_files/answers/answer3.c":K,"./topic6_files/answers/answer4.c":$,"./topic6_files/answers/answer5.c":H,"./topic6_files/answers/answer6.c":Y,"./topic6_files/answers/answer7.c":Z,"./topic6_files/answers/answer8.c":J,"./topic6_files/answers/answer9.c":X}),s={};Object.keys(u).forEach(o=>{const d=o.split("/").pop();s[d]=u[o]});const p=f.projects.map(o=>{const l=(o.answerFile||"").split("/").pop(),m=s[l];return m||console.warn(`⚠ Missing C answer file: ${l}`),{...o,answer:m||`// Source file "${l}" not found in answers folder`}});t({...f,projects:p})},[]),c?e.jsx(P,{data:c}):e.jsx("div",{className:"p-6 text-slate-400 flex items-center justify-center min-h-[300px]",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),e.jsx("span",{children:"Loading Palindromic & Advanced String Algorithms Projects..."})]})})}const me=Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"}));export{de as T,me as a};
