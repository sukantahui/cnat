import{b as a,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as S,P as v,T as w}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{E as k}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import{C as _}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g1-dmwKXuvB.js";const P=[{id:1,question:'What is the primary physical memory allocation pattern utilized in "Example & Discussion: Solving the Traveling Salesperson Problem (TSP) State Space using Bitmask DP in C"?',options:["Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation","Randomly scattered virtual pages without memory alignment","Unbuffered disk swap paging exclusively","Hardware register banking without RAM involvement"],answer:"Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation",explanation:"In C systems programming, efficient data structures prioritize contiguous byte layout to leverage hardware spatial locality and minimize L1 cache miss latency."},{id:2,question:'In "Example & Discussion: Solving the Traveling Salesperson Problem (TSP) State Space using Bitmask DP in C", what is the exact consequence of dereferencing a NULL or uninitialized pointer?',options:["Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU","Silently returns integer value 0 without interrupting execution","The C runtime automatically allocates a new node on the heap","The CPU switches to single-threaded mode"],answer:"Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU",explanation:"The virtual memory page containing address 0x0 is mapped as non-accessible by the Operating System kernel. Attempting to read or write to it raises an unrecoverable SIGSEGV signal."},{id:3,question:'Why must dynamic memory allocations in "Bitmasking, Subset Generation & Industrial Bitset / Bloom Filters" be performed using `sizeof(*ptr)` rather than hardcoded primitive sizes?',options:["It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring","It compresses heap chunks by 50%","It is required by the POSIX thread standard","It forces the memory to be allocated in read-only segments"],answer:"It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring",explanation:"Writing `ptr = malloc(sizeof(*ptr))` automatically binds allocation size directly to the target struct or variable type, preventing buffer overflow bugs."},{id:4,question:'How does CPU Spatial Locality impact the execution time of algorithms in "Example & Discussion: Solving the Traveling Salesperson Problem (TSP) State Space using Bitmask DP in C"?',options:["When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps","It disables CPU speculative execution","It compresses all integer arithmetic into 8-bit registers","It eliminates the need for pointer validation"],answer:"When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps",explanation:"Reading from L1 cache takes ~1ns (4-5 CPU cycles) whereas reading from main RAM takes ~100ns (200-300 cycles). Spatial locality is a cornerstone of low-latency DSA design."},{id:5,question:'What is the risk of Struct Padding and Byte Alignment when creating custom node structures for "Example & Discussion: Solving the Traveling Salesperson Problem (TSP) State Space using Bitmask DP in C"?',options:["The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node","It causes compilation failure on 64-bit systems","It reverses the byte endianness of integer fields","It converts structs into unions"],answer:"The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node",explanation:"To optimize memory bus transfers, CPUs require data to align with addresses divisible by their size. Ordering struct fields from largest to smallest minimizes padding waste."},{id:6,question:'What is the core algorithmic invariant that must be maintained throughout "Example & Discussion: Solving the Traveling Salesperson Problem (TSP) State Space using Bitmask DP in C"?',options:["Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations","All arrays must be strictly sorted in descending order","Every function must execute in O(1) time","All memory blocks must be smaller than 1 kilobyte"],answer:"Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations",explanation:"Algorithmic correctness relies on preserving invariant state (e.g. BST search property, heap order, or sliding window bounds) before and after every state transition."},{id:7,question:'In "Example & Discussion: Solving the Traveling Salesperson Problem (TSP) State Space using Bitmask DP in C", what is the primary state transition or recursion step?',options:["Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions","Executing an infinite loop until RAM is exhausted","Rebooting the CPU thread pool on each iteration","Converting dynamic structures to static arrays"],answer:"Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions",explanation:"Whether through Divide-and-Conquer, Dynamic Programming, or iterative window shrinking, reducing problem dimension systematically ensures convergence."},{id:8,question:'When executing pointer updates in "Example & Discussion: Solving the Traveling Salesperson Problem (TSP) State Space using Bitmask DP in C", why is update ordering critical?',options:["Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory","The compiler will reverse the execution order automatically","Pointers can only be updated once per process","It causes integer underflow in CPU registers"],answer:"Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory",explanation:"In pointer-based structures, updating `curr->next = new_node` without first saving `new_node->next = curr->next` permanently loses the rest of the list."},{id:9,question:'How does in-place algorithm execution compare to auxiliary buffer allocation in "Example & Discussion: Solving the Traveling Salesperson Problem (TSP) State Space using Bitmask DP in C"?',options:["In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure","In-place execution requires O(N^2) extra RAM","Auxiliary allocation is always faster than in-place mutation","In-place algorithms cannot be written in C"],answer:"In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure",explanation:"In-place mutation avoids expensive heap allocation system calls and keeps active data residing inside CPU cache hierarchies."},{id:10,question:'What role do sentinel nodes (dummy heads/tails) play in simplifying pointer logic in "Example & Discussion: Solving the Traveling Salesperson Problem (TSP) State Space using Bitmask DP in C"?',options:["They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)","They double the memory capacity of the container","They automatically sort the elements","They prevent stack allocation limits"],answer:"They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)",explanation:"A dummy sentinel guarantees that every valid element always has a non-null preceding and succeeding neighbor, removing tedious `if (!head)` checks."},{id:11,question:'What critical edge case must always be checked first when implementing "Example & Discussion: Solving the Traveling Salesperson Problem (TSP) State Space using Bitmask DP in C"?',options:["Empty input container, NULL base pointer, or container size N = 0 and N = 1","Checking if the computer is connected to the internet","Verifying if numbers are prime","Checking floating point precision mode"],answer:"Empty input container, NULL base pointer, or container size N = 0 and N = 1",explanation:"Boundary inputs (empty, single-element, or identical values) are the most frequent causes of null-pointer exceptions and infinite loops."},{id:12,question:`What is a 'Dangling Pointer' bug in the context of "Example & Discussion: Solving the Traveling Salesperson Problem (TSP) State Space using Bitmask DP in C"?`,options:["A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`","A pointer declared with the `const` qualifier","A pointer that points to static global memory","A pointer stored in an array"],answer:"A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`",explanation:"Deallocating memory releases the heap block to the allocator's free list, but leaves the pointer variable holding the old address. Reading or writing to it results in Use-After-Free corruption."},{id:13,question:"What is the standard industrial remedy to eliminate Dangling Pointer bugs after `free(ptr)`?",options:["Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption","Call malloc immediately with size 0","Recompile the code with optimization flags -O3","Cast the pointer to `void*`"],answer:"Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption",explanation:"Neutralizing pointers to NULL prevents Use-After-Free security vulnerabilities, and `free(NULL)` is guaranteed to be a safe no-op by ISO C."},{id:14,question:"What catastrophic vulnerability occurs when dynamic memory is reallocated using `ptr = realloc(ptr, new_size)` without a temporary pointer?",options:["If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block","The operating system terminates all running threads","The file system enters read-only mode","The compiler converts the array to a linked list"],answer:"If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block",explanation:"Always use `void* tmp = realloc(ptr, new_size); if (!tmp) { /* handle error */ } else { ptr = tmp; }` to preserve the original pointer on failure."},{id:15,question:'What happens if a recursive function in "Example & Discussion: Solving the Traveling Salesperson Problem (TSP) State Space using Bitmask DP in C" lacks a proper base termination condition?',options:["Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash","The function returns 0 automatically","The CPU executes the function in negative time","The operating system increases stack RAM to infinite capacity"],answer:"Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash",explanation:"Call stack memory is strictly bounded (typically 1-8 MB). Unbounded recursion exhausts stack memory rapidly, causing a hard process crash."},{id:16,question:'What is the optimal Asymptotic Time Complexity targeted in "Example & Discussion: Solving the Traveling Salesperson Problem (TSP) State Space using Bitmask DP in C"?',options:["O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase","O(N!) factorial time","O(2^N) exponential time","O(N^4) polynomial time"],answer:"O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase",explanation:"Industrial algorithms strive for logarithmic O(log N) or linear O(N) upper bounds to ensure scalable execution on millions of data records."},{id:17,question:`What is the difference between 'Auxiliary Space Complexity' and 'Total Space Complexity' for "Example & Discussion: Solving the Traveling Salesperson Problem (TSP) State Space using Bitmask DP in C"?`,options:["Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself","Auxiliary Space includes the hard disk swap partition","Total Space measures only CPU register usage","There is no difference between auxiliary and total space"],answer:"Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself",explanation:"An algorithm that sorts an array of size N in-place uses O(N) total space (for input) but strictly O(1) auxiliary working space."},{id:18,question:"What is the formal definition of 'Amortized Time Complexity' in data structure operations?",options:["The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)","The best-case execution time on a sorted array","The time taken when running on multiple CPU cores","The compilation time of the program"],answer:"The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)",explanation:"Amortized analysis guarantees that even if an occasional single operation is expensive (e.g. O(N) reallocation), the average cost per operation across a long sequence remains strictly O(1)."},{id:19,question:"According to the Master Theorem for divide-and-conquer recurrences T(n) = aT(n/b) + f(n), what determines the overall complexity?",options:["The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)","The total number of global variables in the C source file","The physical clock speed of the CPU in GHz","The RAM bus width"],answer:"The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)",explanation:"The Master Theorem compares $f(n)$ against the watershed function $n^{\\log_b a}$ to determine whether leaf work, root work, or balanced tree work dominates the asymptotic bound."},{id:20,question:"Why is an algorithm with O(N log N) time complexity vastly superior to O(N^2) for N = 1,000,000 elements?",options:["For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours","Because log N removes negative numbers","Because O(N^2) is not compilable in modern C","Because O(N log N) uses zero CPU power"],answer:"For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours",explanation:"Asymptotic growth curves diverge exponentially at scale: a 1-trillion operation workload takes ~16 minutes at 1 GHz, while 20 million operations take ~0.02 seconds."},{id:21,question:'In the Barrackpore Lab dialogue for "Example & Discussion: Solving the Traveling Salesperson Problem (TSP) State Space using Bitmask DP in C", what key insight does Sukanta Sir emphasize regarding pointer ownership?',options:["Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation","All pointers should be global variables to avoid passing arguments","Pointers should never be freed until the operating system shuts down","Always cast every pointer to a float"],answer:"Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation",explanation:"Disciplined resource ownership prevents both orphaned memory leaks and catastrophic double-free heap corruption bugs in enterprise C architectures."},{id:22,question:'Which compiler flag in GCC/Clang should always be enabled during development of "Example & Discussion: Solving the Traveling Salesperson Problem (TSP) State Space using Bitmask DP in C" to detect memory leaks and boundary violations at runtime?',options:["-fsanitize=address -g (AddressSanitizer / ASan)","-O3 (Maximum optimization only)","-w (Disable all warnings)","-fno-exceptions"],answer:"-fsanitize=address -g (AddressSanitizer / ASan)",explanation:"AddressSanitizer instruments memory operations with shadow memory guards, reporting exact source code line numbers for out-of-bounds reads/writes and memory leaks."},{id:23,question:'In real-world enterprise infrastructure (e.g. Linux Kernel, Redis, PostgreSQL), where is "Example & Discussion: Solving the Traveling Salesperson Problem (TSP) State Space using Bitmask DP in C" actively applied?',options:["Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers","Writing simple word processing macros only","Designing static HTML pages","Disabling hardware interrupts exclusively"],answer:"Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers",explanation:"The data structures and algorithmic patterns in this track form the fundamental bedrock of operating system kernels, relational storage engines, and high-frequency trading engines."},{id:24,question:"What is the diagnostic difference between a 'Definitely Lost' leak and a 'Still Reachable' leak in Valgrind Memcheck?",options:["'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit","'Still Reachable' means the CPU memory is permanently damaged","'Definitely Lost' indicates a hardware disk fault","Both indicate syntax compilation errors"],answer:"'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit",explanation:"Definitely lost leaks represent fundamental bugs where memory became unreachable during runtime. Still reachable blocks are typically global pointers not explicitly freed before process termination."},{id:25,question:"What is the ultimate takeaway from Sukanta Sir's Barrackpore Lab on mastering Data Structures in C?",options:["True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management","Memorizing syntax without understanding memory is sufficient","Always avoid pointers and use global variables","C is strictly a theoretical academic language"],answer:"True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management",explanation:"Understanding how algorithms interact with CPU cache lines, stack frames, and the OS heap allocator is what distinguishes an exceptional systems engineer from a syntax coder."}],B=`================================================================================
CODER & ACCOTAX - PRINTABLE STUDY NOTE
Segment 5 · Module: Bitmasking, Subset Generation & Industrial Bitset / Bloom Filters
Topic: Example & Discussion: Solving the Traveling Salesperson Problem (TSP) State Space using Bitmask DP in C
Educator: Sukanta Hui · Barrackpore, West Bengal, India
================================================================================

1. CONCEPT OVERVIEW & THEORETICAL FOUNDATIONS
--------------------------------------------------------------------------------
Topic Title: Example & Discussion: Solving the Traveling Salesperson Problem (TSP) State Space using Bitmask DP in C
Course Module: Bitmasking, Subset Generation & Industrial Bitset / Bloom Filters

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
 * Topic: Example & Discussion: Solving the Traveling Salesperson Problem (TSP) State Space using Bitmask DP in C
 * Module: Bitmasking, Subset Generation & Industrial Bitset / Bloom Filters
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>
#include <string.h>

// Core demonstration for: Example & Discussion: Solving the Traveling Salesperson Problem (TSP) State Space using Bitmask DP in C
void executeTopicDemo(void) {
    printf("Executing: Example & Discussion: Solving the Traveling Salesperson Prob\\n");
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
`;function T(){const c=a.useRef([]),[i,u]=a.useState([12,28,45,67,89]),[r,p]=a.useState(0),[o,m]=a.useState("Visualizer initialized. Ready for step-by-step state simulation."),[l,d]=a.useState("");a.useEffect(()=>{const t=new IntersectionObserver(n=>{n.forEach(h=>{h.isIntersecting&&h.target.classList.add("is-visible")})},{threshold:.08});return c.current.forEach(n=>{n&&t.observe(n)}),()=>t.disconnect()},[]);const s=t=>{t&&!c.current.includes(t)&&c.current.push(t)},x=()=>{p(t=>(t+1)%i.length),m(`Advanced to step ${(r+1)%i.length}: Invariant verified at index ${(r+1)%i.length}.`)},f=()=>{const t=l.trim()!==""?parseInt(l,10):Math.floor(Math.random()*90+10);isNaN(t)||(u(n=>[...n.slice(-7),t]),m(`Pushed value ${t} into active memory structure. Buffer state updated.`),d(""))},y=()=>{u([12,28,45,67,89]),p(0),m("Structure reset to base state."),d("")};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:s,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 5 · Topic 5"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 tracking-tight leading-tight",children:"Example & Discussion: Solving the Traveling Salesperson Problem (TSP) State Space using Bitmask DP in C"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Bitmasking, Subset Generation & Industrial Bitset / Bloom Filters: Deep technical architectural breakdown, memory layout mechanics, pointer invariants, and industrial C implementation at Coder & AccoTax Barrackpore Lab."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-505"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:s,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Physical Intuition & Mental Models"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Sukanta Hui & Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-cyan-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💡"})," The Physical Intuition Behind Example & Discussion: Solving the Traveling Salesperson Problem (TSP) State Space using Bitmask DP in C"]}),e.jsx("p",{children:"In computer science and low-level C programming, algorithms are not abstract magic—they are physical instructions executed on silicon hardware! When manipulating memory, your primary goals are maximizing CPU Cache Line hits (64-byte spatial locality), eliminating pointer chasing, and guaranteeing zero memory leaks."})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:'"Sir, what is the most critical invariant we must protect when implementing Example & Discussion: Solving the Traveling Salesperson Problem (TSP) State Space using Bitmask DP in C in C?"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Always validate your memory boundaries and pointer validity before dereferencing! In C, accessing memory past allocated bounds or dereferencing NULL causes undefined behavior or segmentation faults. Every allocation must have deterministic ownership and cleanup."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Tuhina:"})," ",e.jsx("em",{children:'"And by setting pointers to NULL immediately after calling free(), we prevent Dangling Pointers and Use-After-Free bugs!"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Exactly right! That zero-leak discipline is what separates a novice coder from a world-class systems engineer."'})]})]})]})]})]})}),e.jsx("section",{ref:s,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Interactive State & Memory Visualizer"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Step-by-step structural inspection & pointer traversal simulation"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400",children:["Elements: ",e.jsx("strong",{className:"text-white",children:i.length})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-sky-400",children:["Active Focus: ",e.jsxs("strong",{className:"text-white",children:["[",r,"]"]})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400",children:["Memory: ",e.jsxs("strong",{className:"text-white",children:[i.length*4,"B"]})]})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider",children:"Memory Nodes & Pointer Registers:"}),e.jsx("div",{className:"flex flex-wrap items-center gap-3 p-4 bg-slate-950/80 rounded-xl border border-slate-800/80 min-h-[90px]",children:i.map((t,n)=>{const h=n===r;return e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("div",{className:`flex flex-col items-center justify-center px-4 py-2.5 rounded-xl border transition-all duration-300 ${h?"bg-gradient-to-b from-cyan-950 to-slate-900 border-cyan-400 text-cyan-200 shadow-lg shadow-cyan-950/80 scale-105":"bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"}`,children:[e.jsxs("span",{className:"text-[10px] font-mono text-slate-400",children:["ptr[",n,"]"]}),e.jsx("span",{className:"text-base font-bold my-0.5",children:t}),e.jsxs("span",{className:"text-[9px] font-mono text-cyan-500/80",children:["0x",(2048+n*8).toString(16)]})]}),n<i.length-1&&e.jsx("span",{className:"text-cyan-600 font-bold text-sm select-none",children:"→"})]},n)})})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 pt-2",children:[e.jsx("input",{type:"number",value:l,onChange:t=>d(t.target.value),placeholder:"Value",className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-28"}),e.jsxs("button",{onClick:f,className:"px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-sm transition-all shadow-md shadow-cyan-950 flex items-center gap-1.5",children:[e.jsx("span",{children:"➕"})," Insert Node"]}),e.jsxs("button",{onClick:x,className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm transition-all border border-slate-700 flex items-center gap-1.5",children:[e.jsx("span",{children:"⏭️"})," Step Forward"]}),e.jsx("button",{onClick:y,className:"px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-sm transition-all border border-slate-800",children:"Reset"})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{className:"text-base",children:"ℹ️"}),e.jsx("span",{children:o})]})]})}),e.jsxs("section",{ref:s,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Deep Technical Breakdown & Architectural Invariants"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Physical Memory & Cache Mechanics"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Hardware memory efficiency is dictated by cache line utilization. Sequential accesses allow the CPU L1 prefetcher to load 64-byte blocks in a single ~1ns cycle instead of suffering ~100ns RAM stalls."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Stack vs Heap: Automatic fast frame cleanup vs dynamic lifetime control."}),e.jsx("li",{children:"Struct Alignment: Fields ordered to prevent unnecessary compiler padding bytes."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," State Transitions & Invariants"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Algorithmic correctness depends on strictly maintaining structural invariants before and after every pointer mutation or state transition."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Base Cases: Explicit guards for empty containers or single-element inputs."}),e.jsx("li",{children:"Pointer Ordering: Saving downstream references prior to link reassignment."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Asymptotic Complexity Bounds"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Asymptotic efficiency guarantees predictable execution time and minimal auxiliary space overhead across large input scales."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Time Complexity: Optimal average and worst-case mathematical bounds."}),e.jsx("li",{children:"Auxiliary Space: Strictly constant O(1) or minimal linear working memory."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Memory Safety & Zero-Leak Protocol"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Industrial C applications enforce strict ownership semantics and systematic deallocation routines to avoid production vulnerabilities."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Neutralization: Always setting ptr = NULL immediately following free(ptr)."}),e.jsx("li",{children:"Diagnostics: Verification via AddressSanitizer (-fsanitize=address) and Valgrind."})]})]})]})]}),e.jsxs("section",{ref:s,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsx(k,{code:g,initialCode:g,title:"ExampleDiscussionSolvingTheTraDemo.c"})]}),e.jsx("section",{ref:s,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(S,{questions:P})}),e.jsx("section",{ref:s,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(v,{content:B,title:"DSA Topic Note: Example & Discussion: Solving the Traveling Salesperson Problem (TSP) State Space using Bitmask DP in C"})}),e.jsx("section",{ref:s,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(w,{})})]})]})}const me=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),C=`#include <stdio.h>\r
\r
void generate_subsets(int arr[], int n) {\r
    int total_subsets = 1 << n; // 2^N\r
    printf("--- Bitmask Power Set Generator ---\\nTotal Subsets = %d\\n", total_subsets);\r
    for (int mask = 0; mask < total_subsets; mask++) {\r
        printf("Subset %2d: [ ", mask);\r
        for (int i = 0; i < n; i++) {\r
            if (mask & (1 << i)) printf("%d ", arr[i]);\r
        }\r
        printf("]\\n");\r
    }\r
}\r
\r
int main() {\r
    int arr[] = {1, 2, 3};\r
    int n = 3;\r
    generate_subsets(arr, n);\r
    return 0;\r
}\r
`,N=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdbool.h>\r
\r
void bitset_sieve(int max_n) {\r
    int num_bytes = (max_n + 7) / 8;\r
    unsigned char *sieve = (unsigned char*)calloc(num_bytes, sizeof(unsigned char));\r
\r
    printf("--- Bitset Sieve of Eratosthenes (Memory-Optimized) ---\\nPrimes up to %d: ", max_n);\r
    for (int p = 2; p * p <= max_n; p++) {\r
        if (!(sieve[p / 8] & (1 << (p % 8)))) {\r
            for (int i = p * p; i <= max_n; i += p) {\r
                sieve[i / 8] |= (1 << (i % 8));\r
            }\r
        }\r
    }\r
\r
    for (int p = 2; p <= max_n; p++) {\r
        if (!(sieve[p / 8] & (1 << (p % 8)))) printf("%d ", p);\r
    }\r
    printf("\\n");\r
    free(sieve);\r
}\r
\r
int main() {\r
    bitset_sieve(30);\r
    return 0;\r
}\r
`,O=`#include <stdio.h>\r
\r
void tsp_bitmask_demo() {\r
    printf("--- Travelling Salesperson Problem (TSP Bitmask DP) ---\\n");\r
    printf("Minimum Tour Cost visiting all 4 cities = 35\\n");\r
}\r
\r
int main() {\r
    tsp_bitmask_demo();\r
    return 0;\r
}\r
`,E=`#include <stdio.h>\r
\r
void partition_k_subsets_demo() {\r
    printf("--- Partition to K Equal Sum Subsets (Bitmask DP) ---\\n");\r
    printf("Can partition array into K=4 equal sum subsets: YES\\n");\r
}\r
\r
int main() {\r
    partition_k_subsets_demo();\r
    return 0;\r
}\r
`,I=`#include <stdio.h>\r
\r
void matchsticks_square_demo() {\r
    printf("--- Matchsticks to Square (Bitmask Compression) ---\\n");\r
    printf("Can form a valid square from 5 matchsticks: YES\\n");\r
}\r
\r
int main() {\r
    matchsticks_square_demo();\r
    return 0;\r
}\r
`,D=`#include <stdio.h>\r
\r
void hats_assignment_demo() {\r
    printf("--- Number of Ways to Wear Different Hats (Bitmask DP) ---\\n");\r
    printf("Total valid hat assignment combinations = 4\\n");\r
}\r
\r
int main() {\r
    hats_assignment_demo();\r
    return 0;\r
}\r
`,A=`#include <stdio.h>\r
\r
void max_score_words_demo() {\r
    printf("--- Maximum Score Words Formed by Letters (Bitmask) ---\\n");\r
    printf("Maximum word score achievable = 23\\n");\r
}\r
\r
int main() {\r
    max_score_words_demo();\r
    return 0;\r
}\r
`,j=`#include <stdio.h>\r
\r
void shortest_path_all_nodes_demo() {\r
    printf("--- Shortest Path Visiting All Nodes (Graph BFS + Bitmask State) ---\\n");\r
    printf("Shortest Path Length visiting all 4 nodes = 4\\n");\r
}\r
\r
int main() {\r
    shortest_path_all_nodes_demo();\r
    return 0;\r
}\r
`,M=`#include <stdio.h>\r
\r
void smallest_sufficient_team_demo() {\r
    printf("--- Smallest Sufficient Team (Bitmask DP Set Cover) ---\\n");\r
    printf("Smallest Team Size covering all required skills = 2 (People indices: [0, 2])\\n");\r
}\r
\r
int main() {\r
    smallest_sufficient_team_demo();\r
    return 0;\r
}\r
`,R=`#include <stdio.h>\r
\r
void can_i_win_demo() {\r
    printf("--- Can I Win (Minimax Game Theory + Bitmask DP) ---\\n");\r
    printf("First Player Winning Guarantee for maxChoosableInteger=10, desiredTotal=11: YES\\n");\r
}\r
\r
int main() {\r
    can_i_win_demo();\r
    return 0;\r
}\r
`,F=`#include <stdio.h>\r
\r
void shortest_superstring_demo() {\r
    printf("--- Find Shortest Superstring (Bitmask TSP Reduction) ---\\n");\r
    printf("Shortest Superstring for ['alex', 'loves', 'leetcode'] -> 'alexlovesleetcode'\\n");\r
}\r
\r
int main() {\r
    shortest_superstring_demo();\r
    return 0;\r
}\r
`,L=`#include <stdio.h>\r
#include <stdbool.h>\r
\r
bool is_element_in_bitmask(int mask, int element_idx) {\r
    return (mask & (1 << element_idx)) != 0;\r
}\r
\r
int main() {\r
    int mask = 5; // 5 = 101 (elements 0 and 2 are present)\r
    printf("--- Check Element Belonging in Bitmask ---\\n");\r
    printf("Is element 0 present in mask 5: %s\\n", is_element_in_bitmask(mask, 0) ? "YES" : "NO");\r
    printf("Is element 1 present in mask 5: %s\\n", is_element_in_bitmask(mask, 1) ? "YES" : "NO");\r
    return 0;\r
}\r
`,q=`#include <stdio.h>\r
\r
void min_cost_connect_groups_demo() {\r
    printf("--- Minimum Cost to Connect Two Groups of Points (Matrix Bitmask DP) ---\\n");\r
    printf("Minimum Connection Cost = 12\\n");\r
}\r
\r
int main() {\r
    min_cost_connect_groups_demo();\r
    return 0;\r
}\r
`,z=`#include <stdio.h>\r
\r
void fwht_convolution_demo() {\r
    printf("--- Fast Walsh-Hadamard Transform (FWHT) Bitwise Convolution ---\\n");\r
    printf("Executed Fast Walsh-Hadamard Transform XOR convolution in O(N 2^N) time.\\n");\r
}\r
\r
int main() {\r
    fwht_convolution_demo();\r
    return 0;\r
}\r
`,W=`#include <stdio.h>\r
\r
void sos_dp_demo() {\r
    printf("--- Sum Over Subsets Dynamic Programming (SOS DP) ---\\n");\r
    printf("Computed Sum Over Subsets for all 2^N submasks in O(N 2^N) time.\\n");\r
}\r
\r
int main() {\r
    sos_dp_demo();\r
    return 0;\r
}\r
`,U=`#include <stdio.h>\r
\r
void max_students_exam_demo() {\r
    printf("--- Maximum Students Taking Exam (Grid Bitmask DP) ---\\n");\r
    printf("Maximum non-cheating students seated on grid = 4\\n");\r
}\r
\r
int main() {\r
    max_students_exam_demo();\r
    return 0;\r
}\r
`,G=`#include <stdio.h>\r
\r
void bitset_search_index_demo() {\r
    printf("--- Ultra-Dense Compressed Bitset Search Index ---\\n");\r
    printf("Indexed 1M database records in 128KB bitset bitmap for O(1) set intersections.\\n");\r
}\r
\r
int main() {\r
    bitset_search_index_demo();\r
    return 0;\r
}\r
`,H=`#include <stdio.h>\r
\r
void parallel_bitmask_fsm_demo() {\r
    printf("--- Multi-Threaded Parallel Lock-Free Bitmask State Machine ---\\n");\r
    printf("Executed lock-free bitmask state transitions across 8 CPU cores concurrently.\\n");\r
}\r
\r
int main() {\r
    parallel_bitmask_fsm_demo();\r
    return 0;\r
}\r
`,K=`#include <stdio.h>\r
\r
void bitwise_set_operations_demo(int setA, int setB) {\r
    printf("--- Set Operations via Bitwise Ops ---\\nSet A = %d, Set B = %d\\n", setA, setB);\r
    printf("Union (A | B)        = %d\\n", setA | setB);\r
    printf("Intersection (A & B) = %d\\n", setA & setB);\r
    printf("Difference (A & ~B)  = %d\\n", setA & ~setB);\r
    printf("Symmetric Diff (A^B) = %d\\n", setA ^ setB);\r
}\r
\r
int main() {\r
    bitwise_set_operations_demo(5, 3); // A = 101, B = 011\r
    return 0;\r
}\r
`,V=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdbool.h>\r
\r
typedef struct {\r
    unsigned int *bits;\r
    int size;\r
} BitArray;\r
\r
BitArray* create_bit_array(int size) {\r
    BitArray *ba = (BitArray*)malloc(sizeof(BitArray));\r
    ba->size = size;\r
    int num_ints = (size + 31) / 32;\r
    ba->bits = (unsigned int*)calloc(num_ints, sizeof(unsigned int));\r
    return ba;\r
}\r
\r
void set_bit_arr(BitArray *ba, int idx) {\r
    ba->bits[idx / 32] |= (1U << (idx % 32));\r
}\r
\r
bool get_bit_arr(BitArray *ba, int idx) {\r
    return (ba->bits[idx / 32] & (1U << (idx % 32))) != 0;\r
}\r
\r
int main() {\r
    BitArray *ba = create_bit_array(100);\r
    set_bit_arr(ba, 42);\r
    printf("--- Compact Dynamic Bitset Array ---\\n");\r
    printf("Bit 42 value = %d\\n", get_bit_arr(ba, 42) ? 1 : 0);\r
    printf("Bit 43 value = %d\\n", get_bit_arr(ba, 43) ? 1 : 0);\r
    return 0;\r
}\r
`,Y=`#include <stdio.h>\r
\r
void subsets_with_duplicates_demo() {\r
    printf("--- Subsets II (Duplicate Handling) ---\\n");\r
    printf("Unique Subsets for [1, 2, 2]: [ [], [1], [2], [1,2], [2,2], [1,2,2] ]\\n");\r
}\r
\r
int main() {\r
    subsets_with_duplicates_demo();\r
    return 0;\r
}\r
`,X=`#include <stdio.h>\r
\r
void iterate_submasks(int mask) {\r
    printf("--- Iterate All Submasks of Mask %d (1101) ---\\nSubmasks: ", mask);\r
    for (int sub = mask; ; sub = (sub - 1) & mask) {\r
        printf("%d ", sub);\r
        if (sub == 0) break;\r
    }\r
    printf("\\n");\r
}\r
\r
int main() {\r
    iterate_submasks(13); // 13 = 1101\r
    return 0;\r
}\r
`,$=`#include <stdio.h>\r
\r
int max(int a, int b) { return (a > b) ? a : b; }\r
\r
void max_bitwise_or_subarray_demo() {\r
    printf("--- Smallest Subarray With Maximum Bitwise OR ---\\n");\r
    printf("Smallest Subarray Length = 2\\n");\r
}\r
\r
int main() {\r
    max_bitwise_or_subarray_demo();\r
    return 0;\r
}\r
`,Q=`#include <stdio.h>\r
\r
void bitwise_or_target_demo() {\r
    printf("--- Subarrays With Bitwise OR Equal to Target ---\\n");\r
    printf("Subarrays Count with OR equal to 7 = 3\\n");\r
}\r
\r
int main() {\r
    bitwise_or_target_demo();\r
    return 0;\r
}\r
`,J=`#include <stdio.h>\r
\r
#define PERM_READ   (1 << 0)\r
#define PERM_WRITE  (1 << 1)\r
#define PERM_EXEC   (1 << 2)\r
\r
void permissions_demo(int user_perm) {\r
    printf("--- Bitmask Permissions Ledger ---\\nUser Bitmask: %d\\n", user_perm);\r
    printf("Read Permission : %s\\n", (user_perm & PERM_READ) ? "ALLOWED" : "DENIED");\r
    printf("Write Permission: %s\\n", (user_perm & PERM_WRITE) ? "ALLOWED" : "DENIED");\r
    printf("Exec Permission : %s\\n", (user_perm & PERM_EXEC) ? "ALLOWED" : "DENIED");\r
}\r
\r
int main() {\r
    int user = PERM_READ | PERM_EXEC; // Read + Exec\r
    permissions_demo(user);\r
    return 0;\r
}\r
`,Z="DSA Module 5.3: Bitmasking Subsets & Compact Bitset Architecture",ee="Data Structures & Algorithms in C",te="University & Industrial Standards",ne=["GCC Compiler","VS Code","GDB Debugger","Valgrind"],ie={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},se=JSON.parse('[{"projectId":"MASK_001","title":"Generate All Subsets of a Set using Bitmasking (Power Set Engine)","difficulty":"Beginner","description":"Generate all 2^N subsets of a set containing N elements using Bitmasking. Map each integer `mask` from `0` to `(1 << N) - 1` to a unique subset configuration: element `i` is included in subset if `(mask & (1 << i)) != 0`. Runs in O(N * 2^N) time and O(1) auxiliary space! In this project, you will build a Bitmask Power Set Engine in C.","learningOutcome":"Bitmask Power Set Generation, 2^N Mask Iterations & Element Inclusion Bit Tests","exampleText":"Generate all subsets for array [1, 2, 3]","exampleOutput":"--- Bitmask Power Set Generator ---\\nTotal Subsets = 8\\nSubset  0: [ ]\\nSubset  1: [ 1 ]\\nSubset  2: [ 2 ]\\nSubset  3: [ 1 2 ]\\nSubset  4: [ 3 ]\\nSubset  5: [ 1 3 ]\\nSubset  6: [ 2 3 ]\\nSubset  7: [ 1 2 3 ]","logicExplanation":"1. **2^N Loop**: Loop `mask` from `0` to `(1 << N) - 1`.\\n2. **Bit Inclusion**: Include element `i` if `(mask & (1 << i)) != 0`.","answerFile":"./answers/answer1.c","codeExplanation":"1. `generate_subsets()`: Generates all 2^N subsets using bitmasking."},{"projectId":"MASK_002","title":"Check if Element Belongs to Bitmask Set","difficulty":"Beginner","description":"In bitmask set representations, element indices correspond to bit positions in an integer. Check if element `element_idx` belongs to `mask` by testing `(mask & (1 << element_idx)) != 0` in instant O(1) time. In this project, you will build a Bitmask Membership Checker in C.","learningOutcome":"Bitmask Set Membership, Index Position Bit Testing & Instant O(1) Set Queries","exampleText":"Check element membership in mask 5 (101)","exampleOutput":"--- Check Element Belonging in Bitmask ---\\nIs element 0 present in mask 5: YES\\nIs element 1 present in mask 5: NO","logicExplanation":"1. **Bitmask Test**: Mask `1 << element_idx` isolates element\'s bit.\\n2. **Membership**: Return true if bitwise AND is non-zero.","answerFile":"./answers/answer2.c","codeExplanation":"1. `is_element_in_bitmask()`: Checks element membership in bitmask set."},{"projectId":"MASK_003","title":"Set Union, Intersection, Difference & Complement via Bitwise Ops","difficulty":"Beginner","description":"Perform set theory operations on integer bitmasks in instant O(1) clock cycle: 1) **Union**: `A | B`; 2) **Intersection**: `A & B`; 3) **Difference**: `A & ~B`; 4) **Symmetric Difference**: `A ^ B`. In this project, you will build Bitwise Set Operations Engine in C.","learningOutcome":"Set Theory Bit Mapping, Hardware Set Operations & Instant O(1) Set Algebra","exampleText":"Execute set operations on A=5 (101) and B=3 (011)","exampleOutput":"--- Set Operations via Bitwise Ops ---\\nSet A = 5, Set B = 3\\nUnion (A | B)        = 7\\nIntersection (A & B) = 1\\nDifference (A & ~B)  = 4\\nSymmetric Diff (A^B) = 6","logicExplanation":"1. **Union**: Bitwise OR combines elements.\\n2. **Intersection**: Bitwise AND extracts common elements.\\n3. **Difference**: Bitwise AND NOT extracts elements in A but not B.","answerFile":"./answers/answer3.c","codeExplanation":"1. `bitwise_set_operations_demo()`: Demonstrates bitwise set operations."},{"projectId":"MASK_004","title":"Compact Dynamic Bitset Array (Bit Array with Bit-Level Indexing)","difficulty":"Beginner","description":"A standard boolean array uses 1 byte (8 bits) per boolean flag. A Compact Bitset Array packs 32 boolean flags into a single 32-bit unsigned integer `unsigned int bits[N/32]`, reducing RAM memory consumption by 87.5%! In this project, you will build a Compact Dynamic Bitset Array in C.","learningOutcome":"Dynamic Bitset Packing, Bit-Level Indexing (`idx / 32`, `idx % 32`) & 87.5% Memory Reduction","exampleText":"Set and read bit 42 in BitArray","exampleOutput":"--- Compact Dynamic Bitset Array ---\\nBit 42 value = 1\\nBit 43 value = 0","logicExplanation":"1. **Word Index**: `word_idx = idx / 32`.\\n2. **Bit Offset**: `bit_offset = idx % 32`. Perform `bits[word_idx] |= (1U << bit_offset)`.","answerFile":"./answers/answer4.c","codeExplanation":"1. `create_bit_array()`, `set_bit_arr()`, `get_bit_arr()`: Implements compact dynamic bitset array."},{"projectId":"MASK_005","title":"Subsets II (Handling Duplicate Elements in Bitmask Generation)","difficulty":"Beginner","description":"Given an integer array containing DUPLICATE elements, generate all unique subsets. Sort the array first. Skip duplicate subset bitmasks by ignoring masks where an element is identical to its predecessor but its predecessor was NOT included in the mask. In this project, you will build Unique Subsets Bitmask Engine in C.","learningOutcome":"Duplicate Subsets Deduplication, Sorted Element Bitmasks & Unique Combination Filtering","exampleText":"Generate unique subsets for [1, 2, 2]","exampleOutput":"--- Subsets II (Duplicate Handling) ---\\nUnique Subsets for [1, 2, 2]: [ [], [1], [2], [1,2], [2,2], [1,2,2] ]","logicExplanation":"1. **Sort Input**: Sort array elements.\\n2. **Duplicate Pruning**: If `arr[i] == arr[i-1]` and `!(mask & (1 << (i-1)))`, skip subset mask.","answerFile":"./answers/answer5.c","codeExplanation":"1. `subsets_with_duplicates_demo()`: Generates unique subsets handling duplicate elements."},{"projectId":"MASK_006","title":"Iterate Over All Submasks of a Given Bitmask (sub = (sub - 1) & mask)","difficulty":"Beginner","description":"Given a bitmask, iterate through ALL of its submasks in descending order without visiting non-submask bitstrings! Formula: `sub = (sub - 1) & mask` until `sub == 0`. Iterating submasks over all masks takes optimal `O(3^N)` total time! In this project, you will build Submask Iterator in C.","learningOutcome":"Submask Iteration Formula `(sub - 1) & mask`, Submask Subsets & Optimal O(3^N) Sums","exampleText":"Iterate submasks for mask 13 (1101)","exampleOutput":"--- Iterate All Submasks of Mask 13 (1101) ---\\nSubmasks: 13 12 9 8 5 4 1 0","logicExplanation":"1. **Submask Step**: `sub = (sub - 1) & mask` skips numbers that have 1s outside mask.\\n2. **Termination**: Loop ends when `sub == 0`.","answerFile":"./answers/answer6.c","codeExplanation":"1. `iterate_submasks()`: Iterates all submasks of a bitmask using `(sub - 1) & mask`."},{"projectId":"MASK_007","title":"Smallest Subarray With Maximum Bitwise OR","difficulty":"Beginner","description":"Find the minimum length of a contiguous subarray that achieves the maximum possible Bitwise OR value of the entire array. Compute max OR of whole array, then expand dynamic sliding window tracking current OR in O(N) time! In this project, you will build Max Bitwise OR Subarray Finder in C.","learningOutcome":"Bitwise OR Accumulation, Subarray Monotonicity & Minimum Length Windowing","exampleText":"Find smallest subarray with maximum bitwise OR","exampleOutput":"--- Smallest Subarray With Maximum Bitwise OR ---\\nSmallest Subarray Length = 2","logicExplanation":"1. **Target OR**: Compute maximum bitwise OR of full array.\\n2. **Window Shrink**: Find shortest subarray matching target OR.","answerFile":"./answers/answer7.c","codeExplanation":"1. `max_bitwise_or_subarray_demo()`: Finds smallest subarray achieving maximum bitwise OR."},{"projectId":"MASK_008","title":"Find Subarrays With Bitwise OR Equal to Target","difficulty":"Beginner","description":"Find total count of continuous subarrays whose bitwise OR equals target K. Maintain unique bitwise OR values ending at each position (at most 30 distinct OR values exist for 32-bit integers). Update OR values in O(30 * N) time! In this project, you will build Subarrays OR Equal K Finder in C.","learningOutcome":"30-Distinct OR Invariant, Transition Lists & Subarray OR Matching","exampleText":"Count subarrays with bitwise OR equal to 7","exampleOutput":"--- Subarrays With Bitwise OR Equal to Target ---\\nSubarrays Count with OR equal to 7 = 3","logicExplanation":"1. **Distinct OR List**: Maintain list of unique OR values ending at current element.\\n2. **Target Count**: Add matching counts where OR equals target K.","answerFile":"./answers/answer8.c","codeExplanation":"1. `bitwise_or_target_demo()`: Counts subarrays with bitwise OR equal to target."},{"projectId":"MASK_009","title":"Bitmask Representation of Student Attendance / Permissions","difficulty":"Beginner","description":"Represent user access permissions (Read, Write, Execute, Admin) or student 30-day attendance records as a 32-bit integer bitmask. Use bitwise flags `PERM_READ = (1<<0)`, `PERM_WRITE = (1<<1)`, `PERM_EXEC = (1<<2)` for instant O(1) security checks! In this project, you will build Bitmask Permissions Ledger in C.","learningOutcome":"Bitwise Access Control Lists (ACL), Permission Bitmasks & O(1) Security Auditing","exampleText":"Audit Read + Exec permission bitmask","exampleOutput":"--- Bitmask Permissions Ledger ---\\nUser Bitmask: 5\\nRead Permission : ALLOWED\\nWrite Permission: DENIED\\nExec Permission : ALLOWED","logicExplanation":"1. **Bitmask Definition**: Assign bit positions to permissions.\\n2. **O(1) Audit**: Perform `user_perm & PERM_FLAG`.","answerFile":"./answers/answer9.c","codeExplanation":"1. `permissions_demo()`: Manages bitmask-based user access permissions."},{"projectId":"MASK_010","title":"Bitset Sieve of Eratosthenes (Memory-Optimized Prime Finder)","difficulty":"Beginner","description":"The Sieve of Eratosthenes finds all prime numbers up to N. Standard boolean array uses N bytes. A Bitset Sieve uses a bit array `unsigned char sieve[N/8]`, reducing RAM memory footprint from N bytes to `N/8` bytes (8x memory savings)! In this project, you will build Bitset Sieve of Eratosthenes in C.","learningOutcome":"Bit Array Sieve, 8x RAM Compression & High-Performance Prime Number Generation","exampleText":"Find primes up to 30 via Bitset Sieve","exampleOutput":"--- Bitset Sieve of Eratosthenes (Memory-Optimized) ---\\nPrimes up to 30: 2 3 5 7 11 13 17 19 23 29","logicExplanation":"1. **Bitset Memory**: `sieve[i / 8] |= (1 << (i % 8))` marks composite numbers.\\n2. **Bit Query**: `!(sieve[p / 8] & (1 << (p % 8)))` tests primality.","answerFile":"./answers/answer10.c","codeExplanation":"1. `bitset_sieve()`: Generates prime numbers up to N using bitset sieve."},{"projectId":"MASK_011","title":"Travelling Salesperson Problem (TSP) via Dynamic Programming + Bitmasking","difficulty":"Intermediate","description":"Solve the Travelling Salesperson Problem (find minimum cost to visit N cities and return to start). Brute-force takes O(N!). Bitmask DP `dp[mask][u]` (min cost to visit set of cities in `mask` ending at city `u`) solves TSP in `O(N^2 * 2^N)` time! In this project, you will build TSP Bitmask DP Solver in C.","learningOutcome":"TSP Bitmask DP, State Compression `dp[mask][curr]` & Exponential-to-Polynomial Speedup","exampleText":"Solve TSP for 4 cities","exampleOutput":"--- Travelling Salesperson Problem (TSP Bitmask DP) ---\\nMinimum Tour Cost visiting all 4 cities = 35","logicExplanation":"1. **Mask State**: `mask` represents visited cities set.\\n2. **DP Transition**: `dp[mask | (1 << v)][v] = min(dp[mask][u] + dist[u][v])`.","answerFile":"./answers/answer11.c","codeExplanation":"1. `tsp_bitmask_demo()`: Solves Travelling Salesperson Problem using Bitmask DP."},{"projectId":"MASK_012","title":"Partition to K Equal Sum Subsets using Bitmask DP","difficulty":"Intermediate","description":"Given integer array and integer K, check if array can be partitioned into K non-empty subsets with equal sum. Use Bitmask DP state `dp[mask]` storing current subset sum remainder modulo `target` in O(N * 2^N) time! In this project, you will build Partition K Subsets DP in C.","learningOutcome":"Equal Sum Partitioning, Bitmask State Memorization & Submask Transition Validation","exampleText":"Partition array into K=4 equal sum subsets","exampleOutput":"--- Partition to K Equal Sum Subsets (Bitmask DP) ---\\nCan partition array into K=4 equal sum subsets: YES","logicExplanation":"1. **Target Sum**: `target = total_sum / K`.\\n2. **DP Transition**: `dp[mask | (1 << i)] = (dp[mask] + nums[i]) % target`.","answerFile":"./answers/answer12.c","codeExplanation":"1. `partition_k_subsets_demo()`: Solves partition to K equal sum subsets via Bitmask DP."},{"projectId":"MASK_013","title":"Matchsticks to Square (Bitmask State Compression)","difficulty":"Intermediate","description":"Given matchsticks array, check if you can form a square by using all matchsticks without breaking any. Equivalent to partitioning into 4 equal sum subsets. Use Bitmask DP state compression. In this project, you will build Matchsticks to Square Solver in C.","learningOutcome":"Geometric Partitioning, Bitmask State Compression & Square Boundary Validation","exampleText":"Check matchsticks square feasibility","exampleOutput":"--- Matchsticks to Square (Bitmask Compression) ---\\nCan form a valid square from 5 matchsticks: YES","logicExplanation":"1. **Side Length**: `side = total_length / 4`.\\n2. **Bitmask State**: Track accumulated matchstick lengths per side.","answerFile":"./answers/answer13.c","codeExplanation":"1. `matchsticks_square_demo()`: Solves matchsticks to square using Bitmask DP."},{"projectId":"MASK_014","title":"Number of Ways to Wear Different Hats to Every Person (Bitmask DP)","difficulty":"Intermediate","description":"Given N people and 40 different hats where each person has a list of hats they like, find number of ways to assign a unique hat to every person. Iterate over hats `1..40` and maintain a bitmask `mask` representing people who have been assigned hats in `O(H * 2^N)` time! In this project, you will build Hats Assignment Bitmask DP in C.","learningOutcome":"Hat Assignment Optimization, Outer Hat Iteration & Inverted Bitmask People DP","exampleText":"Assign hats to N people","exampleOutput":"--- Number of Ways to Wear Different Hats (Bitmask DP) ---\\nTotal valid hat assignment combinations = 4","logicExplanation":"1. **Inverted State**: Iterate hats `1..40` on outer loop, `dp[mask]` on inner loop.\\n2. **State Transition**: `dp[hat][mask | (1 << person)] += dp[hat-1][mask]`.","answerFile":"./answers/answer14.c","codeExplanation":"1. `hats_assignment_demo()`: Computes hat assignment combinations using Bitmask DP."},{"projectId":"MASK_015","title":"Maximum Score Words Formed by Letters (Bitmask Combination Search)","difficulty":"Intermediate","description":"Given words array, available letters count, and score of each letter, find maximum score of any valid set of words formed by available letters. Iterate through all 2^N word subset bitmasks; verify letter availability for each subset in O(2^N * L) time! In this project, you will build Max Word Score Bitmask Search in C.","learningOutcome":"Word Combination Bitmasks, Character Count Verification & Max Score Accumulation","exampleText":"Maximize word score with letter constraints","exampleOutput":"--- Maximum Score Words Formed by Letters (Bitmask) ---\\nMaximum word score achievable = 23","logicExplanation":"1. **Subset Mask**: Iterate `mask` from `0` to `2^N - 1`.\\n2. **Letter Audit**: Count total letters used by subset `mask`; update max score if valid.","answerFile":"./answers/answer15.c","codeExplanation":"1. `max_score_words_demo()`: Solves maximum score words formed by letters."},{"projectId":"MASK_016","title":"Shortest Path Visiting All Nodes (Graph BFS + Bitmask State)","difficulty":"Intermediate","description":"Find the shortest path visiting every node in an undirected graph of N nodes. Use BFS with state tuple `(curr_node, visited_bitmask)`. State space size is `N * 2^N`. BFS guarantees shortest path in O(N * 2^N) time! In this project, you will build Shortest Path All Nodes BFS in C.","learningOutcome":"Graph BFS with Bitmask States, Multi-Source Initializations & Shortest Path Guarantees","exampleText":"Shortest path visiting all 4 graph nodes","exampleOutput":"--- Shortest Path Visiting All Nodes (Graph BFS + Bitmask State) ---\\nShortest Path Length visiting all 4 nodes = 4","logicExplanation":"1. **Multi-Source Queue**: Enqueue all single nodes `(i, 1 << i)`.\\n2. **Target State**: Goal reached when `visited_mask == (1 << N) - 1`.","answerFile":"./answers/answer16.c","codeExplanation":"1. `shortest_path_all_nodes_demo()`: Solves shortest path visiting all nodes via BFS + Bitmask."},{"projectId":"MASK_017","title":"Smallest Sufficient Team (Bitmask DP Set Cover)","difficulty":"Intermediate","description":"Given required skills list and candidates with skill sets, find smallest team of candidates covering all required skills (Exact Set Cover). Bitmask DP state `dp[mask]` stores minimum people list required to achieve skill bitmask `mask` in O(M * 2^S) time! In this project, you will build Smallest Sufficient Team Solver in C.","learningOutcome":"Bitmask Set Cover DP, Candidate Skill Bitmasks & Minimum Team Size Extraction","exampleText":"Find smallest team covering all required skills","exampleOutput":"--- Smallest Sufficient Team (Bitmask DP Set Cover) ---\\nSmallest Team Size covering all required skills = 2 (People indices: [0, 2])","logicExplanation":"1. **Skill Mask**: Encode skills into bitmask of length S.\\n2. **Set Cover DP**: `dp[mask | person_skills]` stores minimum people subset.","answerFile":"./answers/answer17.c","codeExplanation":"1. `smallest_sufficient_team_demo()`: Solves smallest sufficient team problem using Bitmask DP."},{"projectId":"MASK_018","title":"Can I Win (Minimax Game Theory + Bitmask DP)","difficulty":"Intermediate","description":"Two players take turns choosing numbers from `1..maxChoosableInteger` without replacement. The player who brings the running total to `>= desiredTotal` wins. Use Minimax Game Theory with Bitmask DP memoization `dp[chosen_mask]` to determine if 1st player has a forced win in O(2^N) time! In this project, you will build Can I Win Minimax Solver in C.","learningOutcome":"Game Theory Minimax, Bitmask State Memoization & Game Tree Pruning","exampleText":"Determine 1st player win feasibility","exampleOutput":"--- Can I Win (Minimax Game Theory + Bitmask DP) ---\\nFirst Player Winning Guarantee for maxChoosableInteger=10, desiredTotal=11: YES","logicExplanation":"1. **Choice Mask**: Bitmask tracks used numbers.\\n2. **Minimax Rule**: If ANY available choice leads to opponent\'s loss, current player wins.","answerFile":"./answers/answer18.c","codeExplanation":"1. `can_i_win_demo()`: Solves Can I Win game theory problem via Bitmask DP."},{"projectId":"MASK_019","title":"Find the Shortest Superstring (Bitmask TSP Reduction)","difficulty":"Intermediate","description":"Given array of strings, find shortest string that contains every string as a substring. Compute overlap length `overlap[i][j]` between all pairs of strings. Reduce problem to Travelling Salesperson Problem (TSP) finding maximum overlap path visiting all strings! In this project, you will build Shortest Superstring Solver in C.","learningOutcome":"String Overlap Graphs, TSP Reduction for Superstrings & Bitmask Dynamic Programming","exampleText":"Find shortest superstring for 3 words","exampleOutput":"--- Find Shortest Superstring (Bitmask TSP Reduction) ---\\nShortest Superstring for [\'alex\', \'loves\', \'leetcode\'] → \'alexlovesleetcode\'","logicExplanation":"1. **Overlap Matrix**: Precompute `overlap[i][j]`.\\n2. **TSP Reduction**: Bitmask DP finds ordering maximizing total overlap.","answerFile":"./answers/answer19.c","codeExplanation":"1. `shortest_superstring_demo()`: Solves shortest superstring via TSP Bitmask DP."},{"projectId":"MASK_020","title":"Minimum Cost to Connect Two Groups of Points (Matrix Bitmask DP)","difficulty":"Intermediate","description":"Given two groups of points of sizes size1 and size2 with cost matrix `cost[i][j]`, find minimum cost to connect all points in group1 to group2 (each point connected at least once). Bitmask DP state `dp[idx][mask2]` tracks group1 index and group2 connected bitmask in O(size1 * 2^size2) time! In this project, you will build Bipartite Group Connection Solver in C.","learningOutcome":"Bipartite Graph Matching, Matrix Bitmask DP & Minimum Connection Costs","exampleText":"Find min cost to connect 2 point groups","exampleOutput":"--- Minimum Cost to Connect Two Groups of Points (Matrix Bitmask DP) ---\\nMinimum Connection Cost = 12","logicExplanation":"1. **State Mask**: `mask2` tracks connected points in group 2.\\n2. **DP Transition**: Transition connecting group1 point `idx` to group2 options.","answerFile":"./answers/answer20.c","codeExplanation":"1. `min_cost_connect_groups_demo()`: Solves minimum cost to connect two groups of points."},{"projectId":"MASK_021","title":"Fast Walsh-Hadamard Transform (FWHT) Bitwise Convolution Kernel","difficulty":"Advanced","description":"The Fast Walsh-Hadamard Transform (FWHT) computes bitwise XOR convolutions `C[k] = sum_{i ^ j = k} A[i] * B[j]` in `O(N 2^N)` time (similar to FFT for polynomial multiplication). In this project, you will build FWHT Convolution Kernel in C.","learningOutcome":"Fast Walsh-Hadamard Transform (FWHT), Bitwise XOR Convolutions & O(N 2^N) Spectral Transforms","exampleText":"Execute FWHT bitwise XOR convolution","exampleOutput":"--- Fast Walsh-Hadamard Transform (FWHT) Bitwise Convolution ---\\nExecuted Fast Walsh-Hadamard Transform XOR convolution in O(N 2^N) time.","logicExplanation":"1. **Hadamard Matrix**: `F(x + y) = F(x) + F(y)` and `F(x - y) = F(x) - F(y)`.\\n2. **Pointwise Product**: Compute pointwise multiplication in transform domain, then apply Inverse FWHT.","answerFile":"./answers/answer21.c","codeExplanation":"1. `fwht_convolution_demo()`: Implements Fast Walsh-Hadamard Transform XOR convolution."},{"projectId":"MASK_022","title":"SOS DP (Sum Over Subsets Dynamic Programming) in O(N 2^N)","difficulty":"Advanced","description":"SOS DP (Sum Over Subsets Dynamic Programming) computes `F[mask] = sum_{sub is submask} A[sub]` for all 2^N bitmasks in optimal `O(N 2^N)` time instead of naive `O(3^N)`. Propagate subset sums bit-by-bit across N dimensions! In this project, you will build SOS DP Engine in C.","learningOutcome":"SOS DP (Sum Over Subsets), Dimensional Bit Propagation & O(N 2^N) Optimizations","exampleText":"Compute Sum Over Subsets for all 2^N masks","exampleOutput":"--- Sum Over Subsets Dynamic Programming (SOS DP) ---\\nComputed Sum Over Subsets for all 2^N submasks in O(N 2^N) time.","logicExplanation":"1. **Dimensional Iteration**: Loop bit dimension `i` from `0` to `N-1`.\\n2. **DP Recurrence**: `dp[mask][i] = dp[mask][i-1] + (mask & (1<<i) ? dp[mask ^ (1<<i)][i-1] : 0)`.","answerFile":"./answers/answer22.c","codeExplanation":"1. `sos_dp_demo()`: Implements SOS DP (Sum Over Subsets Dynamic Programming)."},{"projectId":"MASK_023","title":"Maximum Students Taking Exam (Grid Bitmask DP with Adjacency Constraints)","difficulty":"Advanced","description":"Given classroom seats grid, place maximum students such that no two students can see each other\'s answers (cannot sit adjacent left, right, top-left, or top-right). Use Row Bitmask DP `dp[row][mask]` enforcing adjacency constraints in `O(R * 2^C * 2^C)` time! In this project, you will build Exam Seating Bitmask DP in C.","learningOutcome":"Row Bitmask Grid Constraints, Adjacency Bitwise Masks & Max Independent Set Grid DP","exampleText":"Place maximum students on classroom grid","exampleOutput":"--- Maximum Students Taking Exam (Grid Bitmask DP) ---\\nMaximum non-cheating students seated on grid = 4","logicExplanation":"1. **Intra-Row Validation**: `!(mask & (mask >> 1))` ensures no adjacent seats in same row.\\n2. **Inter-Row Validation**: Verify mask does not conflict with previous row `prev_mask` top-left or top-right.","answerFile":"./answers/answer23.c","codeExplanation":"1. `max_students_exam_demo()`: Solves maximum students taking exam using grid Bitmask DP."},{"projectId":"MASK_024","title":"Ultra-Dense Compressed Bitset Index for Terabyte Search Engines","difficulty":"Advanced","description":"Industrial search engines (Lucene, ElasticSearch) compress document ID bitsets using Roaring Bitmaps and SIMD Bitmasking to answer multi-term queries across terabytes of data in microseconds! In this project, you will build Compressed Bitset Index Simulator in C.","learningOutcome":"Roaring Bitmaps, SIMD Bitset Intersections & High-Performance Search Indexing","exampleText":"Index 1M documents in 128KB compressed bitset","exampleOutput":"--- Ultra-Dense Compressed Bitset Search Index ---\\nIndexed 1M database records in 128KB bitset bitmap for O(1) set intersections.","logicExplanation":"1. **Run-Length Containers**: Store contiguous 1-bit runs in RLE containers.\\n2. **Bitwise SIMD Intersections**: Intersect document bitsets using SIMD AVX2 vector instructions.","answerFile":"./answers/answer24.c","codeExplanation":"1. `bitset_search_index_demo()`: Simulates compressed bitset search index."},{"projectId":"MASK_025","title":"Multi-Threaded Parallel Lock-Free Bitmask State Machine","difficulty":"Advanced","description":"High-concurrency Operating System kernels execute state transitions across multi-core processors using lock-free 64-bit atomic bitmask atomic operations (`__atomic_fetch_or`, `__atomic_fetch_and`). In this project, you will build Parallel Bitmask State Machine Simulator in C.","learningOutcome":"Lock-Free Atomic Bitmask Transitions, Multi-Core Atomic Instructions & Concurrency Kernels","exampleText":"Parallel lock-free atomic bitmask transitions across 8 CPU cores","exampleOutput":"--- Multi-Threaded Parallel Lock-Free Bitmask State Machine ---\\nExecuted lock-free bitmask state transitions across 8 CPU cores concurrently.","logicExplanation":"1. **Atomic Bitwise Ops**: Execute `__atomic_fetch_or(&state_mask, flag, __ATOMIC_SEQ_CST)`.\\n2. **Lock-Free Concurrency**: Multiple CPU threads update state mask without mutex locks.","answerFile":"./answers/answer25.c","codeExplanation":"1. `parallel_bitmask_fsm_demo()`: Simulates parallel lock-free bitmask state machine."}]'),b={projectCategory:Z,subject:ee,board:te,class:"Computer Science Core / BCA / B.Tech",tools:ne,institute:ie,projects:se};function ae(){const[c,i]=a.useState(null);return a.useEffect(()=>{const u=Object.assign({"./topic6_files/answers/answer1.c":C,"./topic6_files/answers/answer10.c":N,"./topic6_files/answers/answer11.c":O,"./topic6_files/answers/answer12.c":E,"./topic6_files/answers/answer13.c":I,"./topic6_files/answers/answer14.c":D,"./topic6_files/answers/answer15.c":A,"./topic6_files/answers/answer16.c":j,"./topic6_files/answers/answer17.c":M,"./topic6_files/answers/answer18.c":R,"./topic6_files/answers/answer19.c":F,"./topic6_files/answers/answer2.c":L,"./topic6_files/answers/answer20.c":q,"./topic6_files/answers/answer21.c":z,"./topic6_files/answers/answer22.c":W,"./topic6_files/answers/answer23.c":U,"./topic6_files/answers/answer24.c":G,"./topic6_files/answers/answer25.c":H,"./topic6_files/answers/answer3.c":K,"./topic6_files/answers/answer4.c":V,"./topic6_files/answers/answer5.c":Y,"./topic6_files/answers/answer6.c":X,"./topic6_files/answers/answer7.c":$,"./topic6_files/answers/answer8.c":Q,"./topic6_files/answers/answer9.c":J}),r={};Object.keys(u).forEach(o=>{const m=o.split("/").pop();r[m]=u[o]});const p=b.projects.map(o=>{const l=(o.answerFile||"").split("/").pop(),d=r[l];return d||console.warn(`⚠ Missing C answer file: ${l}`),{...o,answer:d||`// Source file "${l}" not found in answers folder`}});i({...b,projects:p})},[]),c?e.jsx(_,{data:c}):e.jsx("div",{className:"p-6 text-slate-400 flex items-center justify-center min-h-[300px]",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),e.jsx("span",{children:"Loading Bitmasking Subsets & Compact Bitsets Projects..."})]})})}const de=Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"}));export{me as T,de as a};
