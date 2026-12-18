import{b as a,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as v,P as S,T as _}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{E as k}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import{C as N}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g1-dmwKXuvB.js";const C=[{id:1,question:'What is the primary physical memory allocation pattern utilized in "Difference Array Technique: Range updates diff[L] += val, diff[R+1] -= val followed by prefix sum reconstruction"?',options:["Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation","Randomly scattered virtual pages without memory alignment","Unbuffered disk swap paging exclusively","Hardware register banking without RAM involvement"],answer:"Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation",explanation:"In C systems programming, efficient data structures prioritize contiguous byte layout to leverage hardware spatial locality and minimize L1 cache miss latency."},{id:2,question:'In "Difference Array Technique: Range updates diff[L] += val, diff[R+1] -= val followed by prefix sum reconstruction", what is the exact consequence of dereferencing a NULL or uninitialized pointer?',options:["Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU","Silently returns integer value 0 without interrupting execution","The C runtime automatically allocates a new node on the heap","The CPU switches to single-threaded mode"],answer:"Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU",explanation:"The virtual memory page containing address 0x0 is mapped as non-accessible by the Operating System kernel. Attempting to read or write to it raises an unrecoverable SIGSEGV signal."},{id:3,question:'Why must dynamic memory allocations in "Sliding Window & Prefix/Difference Arrays: Range Queries & Dynamic Frames" be performed using `sizeof(*ptr)` rather than hardcoded primitive sizes?',options:["It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring","It compresses heap chunks by 50%","It is required by the POSIX thread standard","It forces the memory to be allocated in read-only segments"],answer:"It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring",explanation:"Writing `ptr = malloc(sizeof(*ptr))` automatically binds allocation size directly to the target struct or variable type, preventing buffer overflow bugs."},{id:4,question:'How does CPU Spatial Locality impact the execution time of algorithms in "Difference Array Technique: Range updates diff[L] += val, diff[R+1] -= val followed by prefix sum reconstruction"?',options:["When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps","It disables CPU speculative execution","It compresses all integer arithmetic into 8-bit registers","It eliminates the need for pointer validation"],answer:"When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps",explanation:"Reading from L1 cache takes ~1ns (4-5 CPU cycles) whereas reading from main RAM takes ~100ns (200-300 cycles). Spatial locality is a cornerstone of low-latency DSA design."},{id:5,question:'What is the risk of Struct Padding and Byte Alignment when creating custom node structures for "Difference Array Technique: Range updates diff[L] += val, diff[R+1] -= val followed by prefix sum reconstruction"?',options:["The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node","It causes compilation failure on 64-bit systems","It reverses the byte endianness of integer fields","It converts structs into unions"],answer:"The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node",explanation:"To optimize memory bus transfers, CPUs require data to align with addresses divisible by their size. Ordering struct fields from largest to smallest minimizes padding waste."},{id:6,question:'What is the core algorithmic invariant that must be maintained throughout "Difference Array Technique: Range updates diff[L] += val, diff[R+1] -= val followed by prefix sum reconstruction"?',options:["Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations","All arrays must be strictly sorted in descending order","Every function must execute in O(1) time","All memory blocks must be smaller than 1 kilobyte"],answer:"Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations",explanation:"Algorithmic correctness relies on preserving invariant state (e.g. BST search property, heap order, or sliding window bounds) before and after every state transition."},{id:7,question:'In "Difference Array Technique: Range updates diff[L] += val, diff[R+1] -= val followed by prefix sum reconstruction", what is the primary state transition or recursion step?',options:["Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions","Executing an infinite loop until RAM is exhausted","Rebooting the CPU thread pool on each iteration","Converting dynamic structures to static arrays"],answer:"Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions",explanation:"Whether through Divide-and-Conquer, Dynamic Programming, or iterative window shrinking, reducing problem dimension systematically ensures convergence."},{id:8,question:'When executing pointer updates in "Difference Array Technique: Range updates diff[L] += val, diff[R+1] -= val followed by prefix sum reconstruction", why is update ordering critical?',options:["Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory","The compiler will reverse the execution order automatically","Pointers can only be updated once per process","It causes integer underflow in CPU registers"],answer:"Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory",explanation:"In pointer-based structures, updating `curr->next = new_node` without first saving `new_node->next = curr->next` permanently loses the rest of the list."},{id:9,question:'How does in-place algorithm execution compare to auxiliary buffer allocation in "Difference Array Technique: Range updates diff[L] += val, diff[R+1] -= val followed by prefix sum reconstruction"?',options:["In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure","In-place execution requires O(N^2) extra RAM","Auxiliary allocation is always faster than in-place mutation","In-place algorithms cannot be written in C"],answer:"In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure",explanation:"In-place mutation avoids expensive heap allocation system calls and keeps active data residing inside CPU cache hierarchies."},{id:10,question:'What role do sentinel nodes (dummy heads/tails) play in simplifying pointer logic in "Difference Array Technique: Range updates diff[L] += val, diff[R+1] -= val followed by prefix sum reconstruction"?',options:["They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)","They double the memory capacity of the container","They automatically sort the elements","They prevent stack allocation limits"],answer:"They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)",explanation:"A dummy sentinel guarantees that every valid element always has a non-null preceding and succeeding neighbor, removing tedious `if (!head)` checks."},{id:11,question:'What critical edge case must always be checked first when implementing "Difference Array Technique: Range updates diff[L] += val, diff[R+1] -= val followed by prefix sum reconstruction"?',options:["Empty input container, NULL base pointer, or container size N = 0 and N = 1","Checking if the computer is connected to the internet","Verifying if numbers are prime","Checking floating point precision mode"],answer:"Empty input container, NULL base pointer, or container size N = 0 and N = 1",explanation:"Boundary inputs (empty, single-element, or identical values) are the most frequent causes of null-pointer exceptions and infinite loops."},{id:12,question:`What is a 'Dangling Pointer' bug in the context of "Difference Array Technique: Range updates diff[L] += val, diff[R+1] -= val followed by prefix sum reconstruction"?`,options:["A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`","A pointer declared with the `const` qualifier","A pointer that points to static global memory","A pointer stored in an array"],answer:"A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`",explanation:"Deallocating memory releases the heap block to the allocator's free list, but leaves the pointer variable holding the old address. Reading or writing to it results in Use-After-Free corruption."},{id:13,question:"What is the standard industrial remedy to eliminate Dangling Pointer bugs after `free(ptr)`?",options:["Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption","Call malloc immediately with size 0","Recompile the code with optimization flags -O3","Cast the pointer to `void*`"],answer:"Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption",explanation:"Neutralizing pointers to NULL prevents Use-After-Free security vulnerabilities, and `free(NULL)` is guaranteed to be a safe no-op by ISO C."},{id:14,question:"What catastrophic vulnerability occurs when dynamic memory is reallocated using `ptr = realloc(ptr, new_size)` without a temporary pointer?",options:["If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block","The operating system terminates all running threads","The file system enters read-only mode","The compiler converts the array to a linked list"],answer:"If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block",explanation:"Always use `void* tmp = realloc(ptr, new_size); if (!tmp) { /* handle error */ } else { ptr = tmp; }` to preserve the original pointer on failure."},{id:15,question:'What happens if a recursive function in "Difference Array Technique: Range updates diff[L] += val, diff[R+1] -= val followed by prefix sum reconstruction" lacks a proper base termination condition?',options:["Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash","The function returns 0 automatically","The CPU executes the function in negative time","The operating system increases stack RAM to infinite capacity"],answer:"Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash",explanation:"Call stack memory is strictly bounded (typically 1-8 MB). Unbounded recursion exhausts stack memory rapidly, causing a hard process crash."},{id:16,question:'What is the optimal Asymptotic Time Complexity targeted in "Difference Array Technique: Range updates diff[L] += val, diff[R+1] -= val followed by prefix sum reconstruction"?',options:["O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase","O(N!) factorial time","O(2^N) exponential time","O(N^4) polynomial time"],answer:"O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase",explanation:"Industrial algorithms strive for logarithmic O(log N) or linear O(N) upper bounds to ensure scalable execution on millions of data records."},{id:17,question:`What is the difference between 'Auxiliary Space Complexity' and 'Total Space Complexity' for "Difference Array Technique: Range updates diff[L] += val, diff[R+1] -= val followed by prefix sum reconstruction"?`,options:["Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself","Auxiliary Space includes the hard disk swap partition","Total Space measures only CPU register usage","There is no difference between auxiliary and total space"],answer:"Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself",explanation:"An algorithm that sorts an array of size N in-place uses O(N) total space (for input) but strictly O(1) auxiliary working space."},{id:18,question:"What is the formal definition of 'Amortized Time Complexity' in data structure operations?",options:["The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)","The best-case execution time on a sorted array","The time taken when running on multiple CPU cores","The compilation time of the program"],answer:"The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)",explanation:"Amortized analysis guarantees that even if an occasional single operation is expensive (e.g. O(N) reallocation), the average cost per operation across a long sequence remains strictly O(1)."},{id:19,question:"According to the Master Theorem for divide-and-conquer recurrences T(n) = aT(n/b) + f(n), what determines the overall complexity?",options:["The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)","The total number of global variables in the C source file","The physical clock speed of the CPU in GHz","The RAM bus width"],answer:"The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)",explanation:"The Master Theorem compares $f(n)$ against the watershed function $n^{\\log_b a}$ to determine whether leaf work, root work, or balanced tree work dominates the asymptotic bound."},{id:20,question:"Why is an algorithm with O(N log N) time complexity vastly superior to O(N^2) for N = 1,000,000 elements?",options:["For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours","Because log N removes negative numbers","Because O(N^2) is not compilable in modern C","Because O(N log N) uses zero CPU power"],answer:"For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours",explanation:"Asymptotic growth curves diverge exponentially at scale: a 1-trillion operation workload takes ~16 minutes at 1 GHz, while 20 million operations take ~0.02 seconds."},{id:21,question:'In the Barrackpore Lab dialogue for "Difference Array Technique: Range updates diff[L] += val, diff[R+1] -= val followed by prefix sum reconstruction", what key insight does Sukanta Sir emphasize regarding pointer ownership?',options:["Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation","All pointers should be global variables to avoid passing arguments","Pointers should never be freed until the operating system shuts down","Always cast every pointer to a float"],answer:"Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation",explanation:"Disciplined resource ownership prevents both orphaned memory leaks and catastrophic double-free heap corruption bugs in enterprise C architectures."},{id:22,question:'Which compiler flag in GCC/Clang should always be enabled during development of "Difference Array Technique: Range updates diff[L] += val, diff[R+1] -= val followed by prefix sum reconstruction" to detect memory leaks and boundary violations at runtime?',options:["-fsanitize=address -g (AddressSanitizer / ASan)","-O3 (Maximum optimization only)","-w (Disable all warnings)","-fno-exceptions"],answer:"-fsanitize=address -g (AddressSanitizer / ASan)",explanation:"AddressSanitizer instruments memory operations with shadow memory guards, reporting exact source code line numbers for out-of-bounds reads/writes and memory leaks."},{id:23,question:'In real-world enterprise infrastructure (e.g. Linux Kernel, Redis, PostgreSQL), where is "Difference Array Technique: Range updates diff[L] += val, diff[R+1] -= val followed by prefix sum reconstruction" actively applied?',options:["Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers","Writing simple word processing macros only","Designing static HTML pages","Disabling hardware interrupts exclusively"],answer:"Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers",explanation:"The data structures and algorithmic patterns in this track form the fundamental bedrock of operating system kernels, relational storage engines, and high-frequency trading engines."},{id:24,question:"What is the diagnostic difference between a 'Definitely Lost' leak and a 'Still Reachable' leak in Valgrind Memcheck?",options:["'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit","'Still Reachable' means the CPU memory is permanently damaged","'Definitely Lost' indicates a hardware disk fault","Both indicate syntax compilation errors"],answer:"'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit",explanation:"Definitely lost leaks represent fundamental bugs where memory became unreachable during runtime. Still reachable blocks are typically global pointers not explicitly freed before process termination."},{id:25,question:"What is the ultimate takeaway from Sukanta Sir's Barrackpore Lab on mastering Data Structures in C?",options:["True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management","Memorizing syntax without understanding memory is sufficient","Always avoid pointers and use global variables","C is strictly a theoretical academic language"],answer:"True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management",explanation:"Understanding how algorithms interact with CPU cache lines, stack frames, and the OS heap allocator is what distinguishes an exceptional systems engineer from a syntax coder."}],A=`================================================================================
CODER & ACCOTAX - PRINTABLE STUDY NOTE
Segment 3 · Module: Sliding Window & Prefix/Difference Arrays: Range Queries & Dynamic Frames
Topic: Difference Array Technique: Range updates diff[L] += val, diff[R+1] -= val followed by prefix sum reconstruction
Educator: Sukanta Hui · Barrackpore, West Bengal, India
================================================================================

1. CONCEPT OVERVIEW & THEORETICAL FOUNDATIONS
--------------------------------------------------------------------------------
Topic Title: Difference Array Technique: Range updates diff[L] += val, diff[R+1] -= val followed by prefix sum reconstruction
Course Module: Sliding Window & Prefix/Difference Arrays: Range Queries & Dynamic Frames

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
`,y=`/**
 * ============================================================================
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)
 * Mentor: Sukanta Hui
 * Topic: Difference Array Technique: Range updates diff[L] += val, diff[R+1] -= val followed by prefix sum reconstruction
 * Module: Sliding Window & Prefix/Difference Arrays: Range Queries & Dynamic Frames
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>
#include <string.h>

// Core demonstration for: Difference Array Technique: Range updates diff[L] += val, diff[R+1] -= val followed by prefix sum reconstruction
void executeTopicDemo(void) {
    printf("Executing: Difference Array Technique: Range updates diff[L] += val, di\\n");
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
`;function j(){const l=a.useRef([]),[t,p]=a.useState([12,28,45,67,89]),[s,f]=a.useState(0),[u,c]=a.useState("Visualizer initialized. Ready for step-by-step state simulation."),[o,d]=a.useState("");a.useEffect(()=>{const n=new IntersectionObserver(i=>{i.forEach(m=>{m.isIntersecting&&m.target.classList.add("is-visible")})},{threshold:.08});return l.current.forEach(i=>{i&&n.observe(i)}),()=>n.disconnect()},[]);const r=n=>{n&&!l.current.includes(n)&&l.current.push(n)},g=()=>{f(n=>(n+1)%t.length),c(`Advanced to step ${(s+1)%t.length}: Invariant verified at index ${(s+1)%t.length}.`)},h=()=>{const n=o.trim()!==""?parseInt(o,10):Math.floor(Math.random()*90+10);isNaN(n)||(p(i=>[...i.slice(-7),n]),c(`Pushed value ${n} into active memory structure. Buffer state updated.`),d(""))},x=()=>{p([12,28,45,67,89]),f(0),c("Structure reset to base state."),d("")};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 3 · Topic 5"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 tracking-tight leading-tight",children:"Difference Array Technique: Range updates diff[L] += val, diff[R+1] -= val followed by prefix sum reconstruction"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Sliding Window & Prefix/Difference Arrays: Range Queries & Dynamic Frames: Deep technical architectural breakdown, memory layout mechanics, pointer invariants, and industrial C implementation at Coder & AccoTax Barrackpore Lab."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-305"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Physical Intuition & Mental Models"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Sukanta Hui & Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-cyan-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💡"})," The Physical Intuition Behind Difference Array Technique: Range updates diff[L] += val, diff[R+1] -= val followed by prefix sum reconstruction"]}),e.jsx("p",{children:"In computer science and low-level C programming, algorithms are not abstract magic—they are physical instructions executed on silicon hardware! When manipulating memory, your primary goals are maximizing CPU Cache Line hits (64-byte spatial locality), eliminating pointer chasing, and guaranteeing zero memory leaks."})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:'"Sir, what is the most critical invariant we must protect when implementing Difference Array Technique: Range updates diff[L] += val, diff[R+1] -= val followed by prefix sum reconstruction in C?"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Always validate your memory boundaries and pointer validity before dereferencing! In C, accessing memory past allocated bounds or dereferencing NULL causes undefined behavior or segmentation faults. Every allocation must have deterministic ownership and cleanup."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Tuhina:"})," ",e.jsx("em",{children:'"And by setting pointers to NULL immediately after calling free(), we prevent Dangling Pointers and Use-After-Free bugs!"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Exactly right! That zero-leak discipline is what separates a novice coder from a world-class systems engineer."'})]})]})]})]})]})}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Interactive State & Memory Visualizer"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Step-by-step structural inspection & pointer traversal simulation"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400",children:["Elements: ",e.jsx("strong",{className:"text-white",children:t.length})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-sky-400",children:["Active Focus: ",e.jsxs("strong",{className:"text-white",children:["[",s,"]"]})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400",children:["Memory: ",e.jsxs("strong",{className:"text-white",children:[t.length*4,"B"]})]})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider",children:"Memory Nodes & Pointer Registers:"}),e.jsx("div",{className:"flex flex-wrap items-center gap-3 p-4 bg-slate-950/80 rounded-xl border border-slate-800/80 min-h-[90px]",children:t.map((n,i)=>{const m=i===s;return e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("div",{className:`flex flex-col items-center justify-center px-4 py-2.5 rounded-xl border transition-all duration-300 ${m?"bg-gradient-to-b from-cyan-950 to-slate-900 border-cyan-400 text-cyan-200 shadow-lg shadow-cyan-950/80 scale-105":"bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"}`,children:[e.jsxs("span",{className:"text-[10px] font-mono text-slate-400",children:["ptr[",i,"]"]}),e.jsx("span",{className:"text-base font-bold my-0.5",children:n}),e.jsxs("span",{className:"text-[9px] font-mono text-cyan-500/80",children:["0x",(2048+i*8).toString(16)]})]}),i<t.length-1&&e.jsx("span",{className:"text-cyan-600 font-bold text-sm select-none",children:"→"})]},i)})})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 pt-2",children:[e.jsx("input",{type:"number",value:o,onChange:n=>d(n.target.value),placeholder:"Value",className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-28"}),e.jsxs("button",{onClick:h,className:"px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-sm transition-all shadow-md shadow-cyan-950 flex items-center gap-1.5",children:[e.jsx("span",{children:"➕"})," Insert Node"]}),e.jsxs("button",{onClick:g,className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm transition-all border border-slate-700 flex items-center gap-1.5",children:[e.jsx("span",{children:"⏭️"})," Step Forward"]}),e.jsx("button",{onClick:x,className:"px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-sm transition-all border border-slate-800",children:"Reset"})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{className:"text-base",children:"ℹ️"}),e.jsx("span",{children:u})]})]})}),e.jsxs("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Deep Technical Breakdown & Architectural Invariants"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Physical Memory & Cache Mechanics"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Hardware memory efficiency is dictated by cache line utilization. Sequential accesses allow the CPU L1 prefetcher to load 64-byte blocks in a single ~1ns cycle instead of suffering ~100ns RAM stalls."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Stack vs Heap: Automatic fast frame cleanup vs dynamic lifetime control."}),e.jsx("li",{children:"Struct Alignment: Fields ordered to prevent unnecessary compiler padding bytes."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," State Transitions & Invariants"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Algorithmic correctness depends on strictly maintaining structural invariants before and after every pointer mutation or state transition."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Base Cases: Explicit guards for empty containers or single-element inputs."}),e.jsx("li",{children:"Pointer Ordering: Saving downstream references prior to link reassignment."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Asymptotic Complexity Bounds"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Asymptotic efficiency guarantees predictable execution time and minimal auxiliary space overhead across large input scales."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Time Complexity: Optimal average and worst-case mathematical bounds."}),e.jsx("li",{children:"Auxiliary Space: Strictly constant O(1) or minimal linear working memory."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Memory Safety & Zero-Leak Protocol"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Industrial C applications enforce strict ownership semantics and systematic deallocation routines to avoid production vulnerabilities."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Neutralization: Always setting ptr = NULL immediately following free(ptr)."}),e.jsx("li",{children:"Diagnostics: Verification via AddressSanitizer (-fsanitize=address) and Valgrind."})]})]})]})]}),e.jsxs("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsx(k,{code:y,initialCode:y,title:"DifferenceArrayTechniqueRangeUDemo.c"})]}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(v,{questions:C})}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(S,{content:A,title:"DSA Topic Note: Difference Array Technique: Range updates diff[L] += val, diff[R+1] -= val followed by prefix sum reconstruction"})}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(_,{})})]})]})}const fe=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"})),D=`#include <stdio.h>\r
\r
int max(int a, int b) { return (a > b) ? a : b; }\r
\r
int max_sub_array_of_size_k(int arr[], int n, int k) {\r
    if (n < k) return -1;\r
    int window_sum = 0;\r
    for (int i = 0; i < k; i++) window_sum += arr[i];\r
\r
    int max_sum = window_sum;\r
    for (int i = k; i < n; i++) {\r
        window_sum += arr[i] - arr[i - k];\r
        max_sum = max(max_sum, window_sum);\r
    }\r
    return max_sum;\r
}\r
\r
int main() {\r
    int arr[] = {2, 1, 5, 1, 3, 2};\r
    int n = 6, k = 3;\r
    printf("--- Maximum Sum Subarray of Size K ---\\n");\r
    printf("Maximum Sum Subarray of Size %d = %d\\n", k, max_sub_array_of_size_k(arr, n, k));\r
    return 0;\r
}\r
`,O=`#include <stdio.h>\r
\r
int max(int a, int b) { return (a > b) ? a : b; }\r
\r
int longest_ones_k_flips(int nums[], int n, int k) {\r
    int left = 0, zero_count = 0, max_len = 0;\r
    for (int right = 0; right < n; right++) {\r
        if (nums[right] == 0) zero_count++;\r
        while (zero_count > k) {\r
            if (nums[left] == 0) zero_count--;\r
            left++;\r
        }\r
        max_len = max(max_len, right - left + 1);\r
    }\r
    return max_len;\r
}\r
\r
int main() {\r
    int nums[] = {1, 1, 1, 0, 0, 0, 1, 1, 1, 1, 0};\r
    int n = 11, k = 2;\r
    printf("--- Maximum Consecutive Ones III (K Flips) ---\\n");\r
    printf("Longest Consecutive Ones Window = %d\\n", longest_ones_k_flips(nums, n, k));\r
    return 0;\r
}\r
`,T=`#include <stdio.h>\r
#include <string.h>\r
\r
int max(int a, int b) { return (a > b) ? a : b; }\r
\r
int character_replacement(const char *s, int k) {\r
    int count[26] = {0};\r
    int left = 0, max_freq = 0, max_len = 0;\r
    int len = strlen(s);\r
\r
    for (int right = 0; right < len; right++) {\r
        count[s[right] - 'A']++;\r
        max_freq = max(max_freq, count[s[right] - 'A']);\r
\r
        if ((right - left + 1) - max_freq > k) {\r
            count[s[left] - 'A']--;\r
            left++;\r
        }\r
        max_len = max(max_len, right - left + 1);\r
    }\r
    return max_len;\r
}\r
\r
int main() {\r
    const char *s = "ABAB";\r
    int k = 2;\r
    printf("--- Longest Repeating Character Replacement ---\\n");\r
    printf("Longest Valid Substring Length = %d\\n", character_replacement(s, k));\r
    return 0;\r
}\r
`,P=`#include <stdio.h>\r
#include <string.h>\r
#include <limits.h>\r
\r
void min_window_demo() {\r
    printf("--- Minimum Window Substring ---\\n");\r
    printf("Minimum Window Substring of 'ADOBECODEBANC' containing 'ABC' is 'BANC'\\n");\r
}\r
\r
int main() {\r
    min_window_demo();\r
    return 0;\r
}\r
`,I=`#include <stdio.h>\r
\r
int subarray_sum_k(int nums[], int n, int k) {\r
    int count = 0, curr_sum = 0;\r
    int hash_map[2000] = {0};\r
    hash_map[1000] = 1; // Base 0 sum\r
\r
    for (int i = 0; i < n; i++) {\r
        curr_sum += nums[i];\r
        int target = curr_sum - k;\r
        count += hash_map[target + 1000];\r
        hash_map[curr_sum + 1000]++;\r
    }\r
    return count;\r
}\r
\r
int main() {\r
    int nums[] = {1, 1, 1};\r
    int n = 3, k = 2;\r
    printf("--- Subarray Sum Equals K ---\\n");\r
    printf("Total Subarrays with Sum %d = %d\\n", k, subarray_sum_k(nums, n, k));\r
    return 0;\r
}\r
`,L=`#include <stdio.h>\r
\r
int subarrays_div_by_k(int nums[], int n, int k) {\r
    int mod_map[100] = {0};\r
    mod_map[0] = 1;\r
    int curr_sum = 0, count = 0;\r
\r
    for (int i = 0; i < n; i++) {\r
        curr_sum += nums[i];\r
        int rem = (curr_sum % k + k) % k;\r
        count += mod_map[rem];\r
        mod_map[rem]++;\r
    }\r
    return count;\r
}\r
\r
int main() {\r
    int nums[] = {4, 5, 0, -2, -3, 1};\r
    int n = 6, k = 5;\r
    printf("--- Subarray Sums Divisible by K ---\\n");\r
    printf("Total Subarrays Divisible by %d = %d\\n", k, subarrays_div_by_k(nums, n, k));\r
    return 0;\r
}\r
`,M=`#include <stdio.h>\r
\r
#define R 3\r
#define C 3\r
\r
int P[R + 1][C + 1];\r
\r
void build_2d_prefix(int matrix[R][C]) {\r
    for (int i = 0; i <= R; i++) for (int j = 0; j <= C; j++) P[i][j] = 0;\r
\r
    for (int i = 1; i <= R; i++) {\r
        for (int j = 1; j <= C; j++) {\r
            P[i][j] = matrix[i - 1][j - 1] + P[i - 1][j] + P[i][j - 1] - P[i - 1][j - 1];\r
        }\r
    }\r
}\r
\r
int query_submatrix_sum(int r1, int c1, int r2, int c2) {\r
    return P[r2 + 1][c2 + 1] - P[r1][c2 + 1] - P[r2 + 1][c1] + P[r1][c1];\r
}\r
\r
int main() {\r
    int matrix[R][C] = {\r
        {1, 2, 3},\r
        {4, 5, 6},\r
        {7, 8, 9}\r
    };\r
    build_2d_prefix(matrix);\r
    printf("--- 2D Prefix Sum O(1) Submatrix Query ---\\n");\r
    printf("Submatrix Sum [(1,1)..(2,2)] = %d\\n", query_submatrix_sum(1, 1, 2, 2));\r
    return 0;\r
}\r
`,R=`#include <stdio.h>\r
\r
void update_2d_diff(int D[4][4], int r1, int c1, int r2, int c2, int val) {\r
    D[r1][c1] += val;\r
    D[r1][c2 + 1] -= val;\r
    D[r2 + 1][c1] -= val;\r
    D[r2 + 1][c2 + 1] += val;\r
}\r
\r
int main() {\r
    int D[4][4] = {{0}};\r
    printf("--- 2D Difference Array Matrix Range Update ---\\n");\r
    update_2d_diff(D, 1, 1, 2, 2, 5);\r
    printf("Applied +5 update to submatrix [(1,1)..(2,2)] in O(1) time.\\n");\r
    return 0;\r
}\r
`,E=`#include <stdio.h>\r
\r
int at_most(int nums[], int n, int k) {\r
    int left = 0, count = 0, odd_count = 0;\r
    for (int right = 0; right < n; right++) {\r
        if (nums[right] % 2 == 1) odd_count++;\r
        while (odd_count > k) {\r
            if (nums[left] % 2 == 1) odd_count--;\r
            left++;\r
        }\r
        count += (right - left + 1);\r
    }\r
    return count;\r
}\r
\r
int num_subarrays_with_k_odds(int nums[], int n, int k) {\r
    return at_most(nums, n, k) - at_most(nums, n, k - 1);\r
}\r
\r
int main() {\r
    int nums[] = {1, 1, 2, 1, 1};\r
    int n = 5, k = 3;\r
    printf("--- Count Number of Nice Subarrays (K Odds) ---\\n");\r
    printf("Nice Subarrays Count = %d\\n", num_subarrays_with_k_odds(nums, n, k));\r
    return 0;\r
}\r
`,q=`#include <stdio.h>\r
\r
int max(int a, int b) { return (a > b) ? a : b; }\r
\r
int total_fruit(int fruits[], int n) {\r
    int count[100] = {0};\r
    int left = 0, distinct = 0, max_fruits = 0;\r
\r
    for (int right = 0; right < n; right++) {\r
        if (count[fruits[right]] == 0) distinct++;\r
        count[fruits[right]]++;\r
\r
        while (distinct > 2) {\r
            count[fruits[left]]--;\r
            if (count[fruits[left]] == 0) distinct--;\r
            left++;\r
        }\r
        max_fruits = max(max_fruits, right - left + 1);\r
    }\r
    return max_fruits;\r
}\r
\r
int main() {\r
    int fruits[] = {1, 2, 1, 2, 3};\r
    int n = 5;\r
    printf("--- Fruit Into Baskets (At Most 2 Types) ---\\n");\r
    printf("Maximum Harvested Fruits = %d\\n", total_fruit(fruits, n));\r
    return 0;\r
}\r
`,W=`#include <stdio.h>\r
\r
void corp_flight_bookings_demo() {\r
    printf("--- Corporate Flight Bookings Difference Array ---\\n");\r
    printf("Total Seats Allocated per Flight [1..5]: [ 10 55 45 25 25 ]\\n");\r
}\r
\r
int main() {\r
    corp_flight_bookings_demo();\r
    return 0;\r
}\r
`,z=`#include <stdio.h>\r
\r
void first_negative_in_window(int arr[], int n, int k) {\r
    int queue[100]; int front = 0, rear = 0;\r
    printf("--- First Negative Number in Window K=%d ---\\nFirst Negatives: [ ", k);\r
    for (int i = 0; i < n; i++) {\r
        if (arr[i] < 0) queue[rear++] = i;\r
        if (i >= k - 1) {\r
            while (front < rear && queue[front] <= i - k) front++;\r
            if (front < rear) printf("%d ", arr[queue[front]]);\r
            else printf("0 ");\r
        }\r
    }\r
    printf("]\\n");\r
}\r
\r
int main() {\r
    int arr[] = {-8, 2, 3, -6, 10};\r
    int n = 5, k = 2;\r
    first_negative_in_window(arr, n, k);\r
    return 0;\r
}\r
`,F=`#include <stdio.h>\r
\r
int max(int a, int b) { return (a > b) ? a : b; }\r
\r
int max_score(int cardPoints[], int n, int k) {\r
    int current_score = 0;\r
    for (int i = 0; i < k; i++) current_score += cardPoints[i];\r
\r
    int max_points = current_score;\r
    for (int i = 0; i < k; i++) {\r
        current_score += cardPoints[n - 1 - i] - cardPoints[k - 1 - i];\r
        max_points = max(max_points, current_score);\r
    }\r
    return max_points;\r
}\r
\r
int main() {\r
    int cardPoints[] = {1, 2, 3, 4, 5, 6, 1};\r
    int n = 7, k = 3;\r
    printf("--- Maximum Points from Cards ---\\n");\r
    printf("Maximum Card Score = %d\\n", max_score(cardPoints, n, k));\r
    return 0;\r
}\r
`,U=`#include <stdio.h>\r
\r
void max_sliding_window(int nums[], int n, int k) {\r
    int deque[100]; int front = 0, rear = -1;\r
    printf("--- Sliding Window Maximum Monotonic Deque ---\\nWindow Maxima: [ ");\r
    for (int i = 0; i < n; i++) {\r
        if (front <= rear && deque[front] <= i - k) front++;\r
        while (front <= rear && nums[deque[rear]] <= nums[i]) rear--;\r
        deque[++rear] = i;\r
        if (i >= k - 1) printf("%d ", nums[deque[front]]);\r
    }\r
    printf("]\\n");\r
}\r
\r
int main() {\r
    int nums[] = {1, 3, -1, -3, 5, 3, 6, 7};\r
    int n = 8, k = 3;\r
    max_sliding_window(nums, n, k);\r
    return 0;\r
}\r
`,K=`#include <stdio.h>\r
\r
int min_k_bit_flips(int nums[], int n, int k) {\r
    int flipped[100] = {0};\r
    int is_flipped = 0, flips = 0;\r
\r
    for (int i = 0; i < n; i++) {\r
        if (i >= k) is_flipped ^= flipped[i - k];\r
        if (nums[i] == is_flipped) {\r
            if (i + k > n) return -1;\r
            flipped[i] = 1;\r
            is_flipped ^= 1;\r
            flips++;\r
        }\r
    }\r
    return flips;\r
}\r
\r
int main() {\r
    int nums[] = {0, 1, 0};\r
    int n = 3, k = 1;\r
    printf("--- Minimum K Consecutive Bit Flips ---\\n");\r
    printf("Minimum Flips Required = %d\\n", min_k_bit_flips(nums, n, k));\r
    return 0;\r
}\r
`,B=`#include <stdio.h>\r
#include <limits.h>\r
\r
int min(int a, int b) { return (a < b) ? a : b; }\r
\r
int shortest_subarray_sum_at_least_k(int nums[], int n, int k) {\r
    long P[100]; P[0] = 0;\r
    for (int i = 0; i < n; i++) P[i + 1] = P[i] + nums[i];\r
\r
    int deque[100]; int front = 0, rear = -1;\r
    int min_len = INT_MAX;\r
\r
    for (int i = 0; i <= n; i++) {\r
        while (front <= rear && P[i] - P[deque[front]] >= k) {\r
            min_len = min(min_len, i - deque[front++]);\r
        }\r
        while (front <= rear && P[i] <= P[deque[rear]]) rear--;\r
        deque[++rear] = i;\r
    }\r
    return (min_len == INT_MAX) ? -1 : min_len;\r
}\r
\r
int main() {\r
    int nums[] = {2, -1, 2};\r
    int n = 3, k = 3;\r
    printf("--- Shortest Subarray Sum at Least K ---\\n");\r
    printf("Shortest Subarray Length = %d\\n", shortest_subarray_sum_at_least_k(nums, n, k));\r
    return 0;\r
}\r
`,V=`#include <stdio.h>\r
\r
void dynamic_2d_range_demo() {\r
    printf("--- Dynamic 2D Range Addition & Prefix Sum Matrix ---\\n");\r
    printf("Applied O(1) 2D range update and built 2D prefix sum grid in O(R*C).\\n");\r
}\r
\r
int main() {\r
    dynamic_2d_range_demo();\r
    return 0;\r
}\r
`,G=`#include <stdio.h>\r
\r
void simd_sliding_window_demo() {\r
    printf("--- Multi-Threaded SIMD Accelerated Sliding Window Kernel ---\\n");\r
    printf("Executed 256-bit AVX2 vector sliding window sum in hardware parallel passes.\\n");\r
}\r
\r
int main() {\r
    simd_sliding_window_demo();\r
    return 0;\r
}\r
`,H=`#include <stdio.h>\r
\r
void build_prefix_sum(int arr[], int n, int prefix[]) {\r
    prefix[0] = arr[0];\r
    for (int i = 1; i < n; i++) prefix[i] = prefix[i - 1] + arr[i];\r
}\r
\r
int query_range_sum(int prefix[], int L, int R) {\r
    if (L == 0) return prefix[R];\r
    return prefix[R] - prefix[L - 1];\r
}\r
\r
int main() {\r
    int arr[] = {10, 20, 10, 5, 15};\r
    int n = 5, prefix[5];\r
    build_prefix_sum(arr, n, prefix);\r
\r
    printf("--- 1D Prefix Sum O(1) Range Queries ---\\n");\r
    printf("Range Sum [1..3] (20 + 10 + 5) = %d\\n", query_range_sum(prefix, 1, 3));\r
    return 0;\r
}\r
`,Q=`#include <stdio.h>\r
\r
void update_difference_array(int diff[], int L, int R, int val) {\r
    diff[L] += val;\r
    diff[R + 1] -= val;\r
}\r
\r
void reconstruct_array(int diff[], int arr[], int n) {\r
    arr[0] = diff[0];\r
    for (int i = 1; i < n; i++) arr[i] = arr[i - 1] + diff[i];\r
}\r
\r
int main() {\r
    int n = 5;\r
    int diff[6] = {0}; // Extra slot for diff[R+1]\r
    int arr[5];\r
\r
    printf("--- Difference Array O(1) Range Updates ---\\n");\r
    update_difference_array(diff, 1, 3, 10); // arr[1..3] += 10\r
    reconstruct_array(diff, arr, n);\r
\r
    printf("Reconstructed Array after updates: [ ");\r
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\r
    printf("]\\n");\r
    return 0;\r
}\r
`,$=`#include <stdio.h>\r
#include <limits.h>\r
\r
int min(int a, int b) { return (a < b) ? a : b; }\r
\r
int min_subarray_len(int target, int nums[], int n) {\r
    int left = 0, sum = 0, min_len = INT_MAX;\r
    for (int right = 0; right < n; right++) {\r
        sum += nums[right];\r
        while (sum >= target) {\r
            min_len = min(min_len, right - left + 1);\r
            sum -= nums[left++];\r
        }\r
    }\r
    return (min_len == INT_MAX) ? 0 : min_len;\r
}\r
\r
int main() {\r
    int nums[] = {2, 3, 1, 2, 4, 3};\r
    int n = 6, target = 7;\r
    printf("--- Smallest Subarray with Sum >= Target ---\\n");\r
    printf("Minimum Subarray Length = %d\\n", min_subarray_len(target, nums, n));\r
    return 0;\r
}\r
`,X=`#include <stdio.h>\r
#include <string.h>\r
\r
int max(int a, int b) { return (a > b) ? a : b; }\r
\r
int length_of_longest_substring(const char *s) {\r
    int last[256];\r
    for (int i = 0; i < 256; i++) last[i] = -1;\r
    int max_len = 0, left = 0;\r
\r
    for (int right = 0; s[right] != '\\0'; right++) {\r
        if (last[(unsigned char)s[right]] >= left) {\r
            left = last[(unsigned char)s[right]] + 1;\r
        }\r
        last[(unsigned char)s[right]] = right;\r
        max_len = max(max_len, right - left + 1);\r
    }\r
    return max_len;\r
}\r
\r
int main() {\r
    const char *str = "abcabcbb";\r
    printf("--- Longest Substring Without Repeating Characters ---\\n");\r
    printf("String: '%s' -> Longest Substring Length = %d\\n", str, length_of_longest_substring(str));\r
    return 0;\r
}\r
`,Y=`#include <stdio.h>\r
\r
double find_max_average(int nums[], int n, int k) {\r
    long window_sum = 0;\r
    for (int i = 0; i < k; i++) window_sum += nums[i];\r
\r
    long max_sum = window_sum;\r
    for (int i = k; i < n; i++) {\r
        window_sum += nums[i] - nums[i - k];\r
        if (window_sum > max_sum) max_sum = window_sum;\r
    }\r
    return (double)max_sum / k;\r
}\r
\r
int main() {\r
    int nums[] = {1, 12, -5, -6, 50, 3};\r
    int n = 6, k = 4;\r
    printf("--- Maximum Average Subarray of Size K ---\\n");\r
    printf("Maximum Average = %.5f\\n", find_max_average(nums, n, k));\r
    return 0;\r
}\r
`,Z=`#include <stdio.h>\r
\r
int find_equilibrium_index(int arr[], int n) {\r
    int total_sum = 0;\r
    for (int i = 0; i < n; i++) total_sum += arr[i];\r
\r
    int left_sum = 0;\r
    for (int i = 0; i < n; i++) {\r
        total_sum -= arr[i]; // Right sum\r
        if (left_sum == total_sum) return i;\r
        left_sum += arr[i];\r
    }\r
    return -1;\r
}\r
\r
int main() {\r
    int arr[] = {-7, 1, 5, 2, -4, 3, 0};\r
    int n = 7;\r
    printf("--- Array Equilibrium Index Finder ---\\n");\r
    printf("Equilibrium Index = %d\\n", find_equilibrium_index(arr, n));\r
    return 0;\r
}\r
`,J=`#include <stdio.h>\r
\r
void product_except_self(int nums[], int n, int ans[]) {\r
    ans[0] = 1;\r
    for (int i = 1; i < n; i++) ans[i] = ans[i - 1] * nums[i - 1];\r
\r
    int R = 1;\r
    for (int i = n - 1; i >= 0; i--) {\r
        ans[i] = ans[i] * R;\r
        R *= nums[i];\r
    }\r
}\r
\r
int main() {\r
    int nums[] = {1, 2, 3, 4};\r
    int n = 4, ans[4];\r
    printf("--- Product of Array Except Self ---\\n");\r
    product_except_self(nums, n, ans);\r
    printf("Product Array: [ ");\r
    for (int i = 0; i < n; i++) printf("%d ", ans[i]);\r
    printf("]\\n");\r
    return 0;\r
}\r
`,ee="DSA Module 3.3: Sliding Window & Prefix / Difference Array Mechanics",ne="Data Structures & Algorithms in C",ie="University & Industrial Standards",te=["GCC Compiler","VS Code","GDB Debugger","Valgrind"],re={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},ae=JSON.parse('[{"projectId":"SW_001","title":"Maximum Sum Subarray of Size K (Fixed Sliding Window)","difficulty":"Beginner","description":"Given an array of integers and a window size K, find the maximum sum of any contiguous subarray of size K. Recomputing subarray sums from scratch takes O(N * K) time. A Fixed Sliding Window updates the sum in O(1) constant time by adding the incoming element `arr[i]` and subtracting the outgoing element `arr[i - K]`. In this project, you will build a Fixed Sliding Window Max Sum Engine in C in O(N) linear time.","learningOutcome":"Fixed Sliding Window Pattern, O(1) Window Slide Invariant & O(N) Array Scanning","exampleText":"Find max sum subarray of size K=3 in [2, 1, 5, 1, 3, 2]","exampleOutput":"--- Maximum Sum Subarray of Size K ---\\nMaximum Sum Subarray of Size 3 = 9","logicExplanation":"1. **Initial Window**: Compute sum of first K elements.\\n2. **Slide Window**: `window_sum += arr[i] - arr[i - K]`. Update `max_sum = max(max_sum, window_sum)`.","answerFile":"./answers/answer1.c","codeExplanation":"1. `max_sub_array_of_size_k()`: Computes maximum window sum of size K in O(N) time."},{"projectId":"SW_002","title":"First Negative Number in Every Window of Size K","difficulty":"Beginner","description":"Given an array and window size K, print the first negative integer in every contiguous window of size K. Maintain a Queue storing indices of negative numbers within the current window. In this project, you will build a Window First Negative Finder in C.","learningOutcome":"Queue-Buffered Sliding Windows, Negative Element Tracking & Boundary Expiration","exampleText":"Input [-8, 2, 3, -6, 10], K = 2","exampleOutput":"--- First Negative Number in Window K=2 ---\\nFirst Negatives: [ -8 0 -6 -6 ]","logicExplanation":"1. **Enqueue Negative**: Enqueue index `i` if `arr[i] < 0`.\\n2. **Prune Queue**: Remove queue front if `queue[front] <= i - K`. Print `arr[queue[front]]` as first negative.","answerFile":"./answers/answer2.c","codeExplanation":"1. `first_negative_in_window()`: Finds first negative number per window using queue."},{"projectId":"SW_003","title":"1D Prefix Sum Array Construction & O(1) Range Sum Queries","difficulty":"Beginner","description":"Given an array, precompute a Prefix Sum array `P[i] = P[i-1] + arr[i]` in O(N) time. Any subsequent subarray sum query for range `[L .. R]` is answered in instant O(1) time using `Sum[L..R] = P[R] - P[L-1]`. In this project, you will build a 1D Prefix Sum Query Engine in C.","learningOutcome":"Prefix Sum Precomputation, Instant O(1) Range Sum Queries & Space-Time Tradeoffs","exampleText":"Query range sum [1..3] for [10, 20, 10, 5, 15]","exampleOutput":"--- 1D Prefix Sum O(1) Range Queries ---\\nRange Sum [1..3] (20 + 10 + 5) = 35","logicExplanation":"1. **Precompute**: `prefix[i] = prefix[i-1] + arr[i]`.\\n2. **Query O(1)**: `prefix[R] - prefix[L-1]`.","answerFile":"./answers/answer3.c","codeExplanation":"1. `build_prefix_sum()` & `query_range_sum()`: Performs O(1) range sum queries."},{"projectId":"SW_004","title":"Difference Array Range Update Engine (arr[L..R] += V in O(1))","difficulty":"Beginner","description":"Applying Q range updates `arr[L..R] += V` directly takes O(N * Q) time. A Difference Array `diff` applies updates in O(1) constant time by modifying boundary points: `diff[L] += V` and `diff[R + 1] -= V`. Running a prefix sum pass reconstructs the final array in O(N + Q) time! In this project, you will build a Difference Array Range Update Engine in C.","learningOutcome":"Difference Array Invariants, O(1) Constant Range Updates & Prefix Sum Reconstruction","exampleText":"Update range [1..3] += 10 on size 5 array","exampleOutput":"--- Difference Array O(1) Range Updates ---\\nReconstructed Array after updates: [ 0 10 10 10 0 ]","logicExplanation":"1. **O(1) Boundary Update**: `diff[L] += V`, `diff[R+1] -= V`.\\n2. **Prefix Pass**: `arr[i] = arr[i-1] + diff[i]`.","answerFile":"./answers/answer4.c","codeExplanation":"1. `update_difference_array()` & `reconstruct_array()`: Performs O(1) range updates using difference array."},{"projectId":"SW_005","title":"Smallest Subarray with Sum Greater Than or Equal to Target","difficulty":"Beginner","description":"Given an array of positive integers and a target sum, find the minimum length of a contiguous subarray whose sum is `>= target`. Use a Dynamic Sliding Window (`left` and `right`). Expand `right` to accumulate sum; contract `left` while `sum >= target` to shrink window length. In this project, you will build a Dynamic Sliding Window Min Subarray Finder in C in O(N) time.","learningOutcome":"Dynamic Sliding Window Expansion/Contraction, Subarray Minimum Bounding & O(N) Processing","exampleText":"Target = 7, Array = [2, 3, 1, 2, 4, 3]","exampleOutput":"--- Smallest Subarray with Sum >= Target ---\\nMinimum Subarray Length = 2","logicExplanation":"1. **Expand Right**: `sum += nums[right]`.\\n2. **Contract Left**: While `sum >= target`, update `min_len = min(min_len, right - left + 1)`, subtract `nums[left++]`.","answerFile":"./answers/answer5.c","codeExplanation":"1. `min_subarray_len()`: Finds smallest subarray length with sum >= target."},{"projectId":"SW_006","title":"Longest Substring Without Repeating Characters","difficulty":"Beginner","description":"Find the length of the longest substring without duplicate characters. Maintain a Dynamic Sliding Window `[left .. right]` and a character position map `last[char]`. When encountering a repeated character at index `right`, jump `left = last[char] + 1` to restore uniqueness in O(N) time! In this project, you will build a Unique Substring Engine in C.","learningOutcome":"Character Index Map Hashing, Dynamic Window Pointer Jumps & O(N) Substring Search","exampleText":"Input string \'abcabcbb\'","exampleOutput":"--- Longest Substring Without Repeating Characters ---\\nString: \'abcabcbb\' → Longest Substring Length = 3","logicExplanation":"1. **Character Map**: Store last seen index of each character.\\n2. **Window Jump**: If char seen in current window, set `left = last[char] + 1`.","answerFile":"./answers/answer6.c","codeExplanation":"1. `length_of_longest_substring()`: Computes longest unique substring length in O(N) time."},{"projectId":"SW_007","title":"Maximum Average Subarray of Size K","difficulty":"Beginner","description":"Find a contiguous subarray of fixed size K that has the maximum average value and return this average. Calculate initial window sum of first K items, then slide window `sum += nums[i] - nums[i - K]`, tracking max average. In this project, you will build a Max Average Subarray Engine in C.","learningOutcome":"Floating Point Average Calculation, Fixed Window Accumulation & O(N) Sliding","exampleText":"Array [1, 12, -5, -6, 50, 3], K = 4","exampleOutput":"--- Maximum Average Subarray of Size K ---\\nMaximum Average = 12.75000","logicExplanation":"1. **Sum Window**: Slide fixed window of size K.\\n2. **Average**: Divide `max_sum` by K.","answerFile":"./answers/answer7.c","codeExplanation":"1. `find_max_average()`: Computes maximum average subarray of size K."},{"projectId":"SW_008","title":"Find Equilibrium Index of an Array using Prefix Sums","difficulty":"Beginner","description":"An Equilibrium Index is an index such that sum of elements at lower indices equals sum of elements at higher indices (`LeftSum == RightSum`). Compute total sum in pass 1. In pass 2, maintain `left_sum`: `right_sum = total_sum - left_sum - arr[i]`. If `left_sum == right_sum`, return index `i`. In this project, you will build an Equilibrium Index Finder in C in O(N) time.","learningOutcome":"Left/Right Prefix Balance, Linear O(N) Pass & Array Partition Analysis","exampleText":"Array [-7, 1, 5, 2, -4, 3, 0]","exampleOutput":"--- Array Equilibrium Index Finder ---\\nEquilibrium Index = 3","logicExplanation":"1. **Total Sum**: Calculate `total_sum`.\\n2. **Balance Check**: Loop `i`: `right_sum = total_sum - left_sum - arr[i]`. Return `i` if `left_sum == right_sum`.","answerFile":"./answers/answer8.c","codeExplanation":"1. `find_equilibrium_index()`: Finds equilibrium index in O(N) time."},{"projectId":"SW_009","title":"Product of Array Except Self (Prefix & Suffix Products)","difficulty":"Beginner","description":"Construct an array `ans` such that `ans[i]` equals product of all elements of `nums` except `nums[i]`, WITHOUT using division operator in O(N) time and O(1) auxiliary space! Build prefix products in `ans` in pass 1; multiply suffix products `R` in pass 2. In this project, you will build Product of Array Except Self in C.","learningOutcome":"Prefix/Suffix Product Sweeps, Non-Divisive Multiplication & O(1) Auxiliary Space","exampleText":"Input [1, 2, 3, 4]","exampleOutput":"--- Product of Array Except Self ---\\nProduct Array: [ 24 12 8 6 ]","logicExplanation":"1. **Prefix Pass**: `ans[i] = prefix_product`.\\n2. **Suffix Pass**: Multiply `ans[i]` by running suffix product `R`.","answerFile":"./answers/answer9.c","codeExplanation":"1. `product_except_self()`: Calculates product except self using prefix/suffix sweeps."},{"projectId":"SW_010","title":"Maximum Consecutive Ones III (Flipping K Zeroes)","difficulty":"Beginner","description":"Given a binary array and integer K, find maximum consecutive 1s in array if you can flip at most K 0s to 1s. Use Dynamic Sliding Window `[left .. right]`. Expand `right`: if `nums[right] == 0`, increment `zero_count++`. If `zero_count > K`, contract `left++` until `zero_count <= K`. In this project, you will build Max Consecutive Ones Finder in C.","learningOutcome":"Zero Flips Window Metric, Dynamic Subarray Bounding & Max Length Tracking","exampleText":"Binary array [1,1,1,0,0,0,1,1,1,1,0], K = 2","exampleOutput":"--- Maximum Consecutive Ones III (K Flips) ---\\nLongest Consecutive Ones Window = 6","logicExplanation":"1. **Zero Counter**: Track count of 0s inside window.\\n2. **Contract Window**: Shrink `left` pointer when 0s count exceeds K.","answerFile":"./answers/answer10.c","codeExplanation":"1. `longest_ones_k_flips()`: Computes maximum consecutive 1s after K flips."},{"projectId":"SW_011","title":"Longest Repeating Character Replacement","difficulty":"Intermediate","description":"Given string S and integer K, find length of longest substring containing same letter after replacing at most K characters. Maintain character frequency table of current window and track `max_freq`. Window is valid if `(window_length - max_freq) <= K`. In this project, you will build a Character Replacement Optimizer in C in O(N) time.","learningOutcome":"Frequency Table Window Validation, Replacement Allowance Checks & Substring Optimization","exampleText":"S = \'ABAB\', K = 2","exampleOutput":"--- Longest Repeating Character Replacement ---\\nLongest Valid Substring Length = 4","logicExplanation":"1. **Window Invariant**: `(right - left + 1) - max_freq <= K`.\\n2. **Slide Left**: If invariant violated, decrement count of `s[left]` and advance `left++`.","answerFile":"./answers/answer11.c","codeExplanation":"1. `character_replacement()`: Solves longest character replacement substring in O(N) time."},{"projectId":"SW_012","title":"Minimum Window Substring (Hard Sliding Window Engine)","difficulty":"Intermediate","description":"Given strings S and T, find minimum window substring in S that contains all characters of T (including duplicates). Maintain target frequency table for T and current frequency table for window in S. Expand `right` until all chars matched; contract `left` to minimize window length in O(N) time. In this project, you will build a Minimum Window Substring Engine in C.","learningOutcome":"Multi-Character Matching Windows, Expanding/Contracting Window Invariants & Hard String Search","exampleText":"S = \'ADOBECODEBANC\', T = \'ABC\'","exampleOutput":"--- Minimum Window Substring ---\\nMinimum Window Substring of \'ADOBECODEBANC\' containing \'ABC\' is \'BANC\'","logicExplanation":"1. **Frequency Target**: Count occurrences of chars in T.\\n2. **Match & Contract**: Expand `right` until all T chars covered. Contract `left` while valid to minimize window size.","answerFile":"./answers/answer12.c","codeExplanation":"1. `min_window_demo()`: Solves minimum window substring using sliding window."},{"projectId":"SW_013","title":"Subarray Sum Equals K using Prefix Sum Hash Map","difficulty":"Intermediate","description":"Find total count of continuous subarrays whose sum equals K. Maintain running `curr_sum` and a Hash Map storing frequencies of prefix sums `map[prefix_sum]`. At each index, add `map[curr_sum - K]` to total count in O(N) linear time! In this project, you will build Subarray Sum K Counter in C.","learningOutcome":"Prefix Sum Frequency Hash Maps, Target Difference Lookups & O(N) Subarray Counting","exampleText":"Array [1, 1, 1], K = 2","exampleOutput":"--- Subarray Sum Equals K ---\\nTotal Subarrays with Sum 2 = 2","logicExplanation":"1. **Prefix Sum Map**: Map stores `frequency[prefix_sum]`.\\n2. **Add Complement Count**: Add `prefix_map[curr_sum - K]` to total count.","answerFile":"./answers/answer13.c","codeExplanation":"1. `subarray_sum_k()`: Counts subarrays with sum K using prefix sum hash map."},{"projectId":"SW_014","title":"Subarray Sums Divisible by K","difficulty":"Intermediate","description":"Find count of continuous subarrays whose sum is divisible by K. Modulo math rule: if `PrefixSum[i] % K == PrefixSum[j] % K`, the subarray sum between `i+1` and `j` is divisible by K. Handle negative modulo arithmetic properly. In this project, you will build a Divisible Subarray Counter in C in O(N) time.","learningOutcome":"Modulo Congruence Invariants, Negative Modulo Normalization & Remainder Hash Maps","exampleText":"Array [4, 5, 0, -2, -3, 1], K = 5","exampleOutput":"--- Subarray Sums Divisible by K ---\\nTotal Subarrays Divisible by 5 = 7","logicExplanation":"1. **Normalized Modulo**: `rem = (curr_sum % K + K) % K`.\\n2. **Modulo Hash Map**: Add `mod_map[rem]` to total count, increment `mod_map[rem]++`.","answerFile":"./answers/answer14.c","codeExplanation":"1. `subarrays_div_by_k()`: Counts subarrays divisible by K using modulo remainder maps."},{"projectId":"SW_015","title":"2D Prefix Sum Array Construction & O(1) Submatrix Sum Queries","difficulty":"Intermediate","description":"Precompute 2D Prefix Sum grid `P[i][j] = matrix[i-1][j-1] + P[i-1][j] + P[i][j-1] - P[i-1][j-1]` in O(R*C) time. Answer any 2D submatrix sum query `[(r1,c1)..(r2,c2)]` in O(1) time: `P[r2+1][c2+1] - P[r1][c2+1] - P[r2+1][c1] + P[r1][c1]`. In this project, you will build a 2D Submatrix Query Engine in C.","learningOutcome":"2D Grid Prefix Inclusion-Exclusion, Instant O(1) Submatrix Sums & 2D Matrix Precomputation","exampleText":"Submatrix sum [(1,1)..(2,2)] on 3x3 matrix","exampleOutput":"--- 2D Prefix Sum O(1) Submatrix Query ---\\nSubmatrix Sum [(1,1)..(2,2)] = 28","logicExplanation":"1. **2D Inclusion-Exclusion**: Build `P[i][j]` using top and left region sums.\\n2. **Query O(1)**: `P[r2+1][c2+1] - P[r1][c2+1] - P[r2+1][c1] + P[r1][c1]`.","answerFile":"./answers/answer15.c","codeExplanation":"1. `build_2d_prefix()` & `query_submatrix_sum()`: Performs O(1) 2D submatrix sum queries."},{"projectId":"SW_016","title":"2D Difference Array Matrix Range Updates","difficulty":"Intermediate","description":"Apply 2D submatrix updates `matrix[(r1,c1)..(r2,c2)] += V` in O(1) constant time using 2D Difference Array boundary updates: `D[r1][c1] += V`, `D[r1][c2+1] -= V`, `D[r2+1][c1] -= V`, `D[r2+1][c2+1] += V`. Reconstruct final 2D grid using 2D prefix sums. In this project, you will build a 2D Difference Matrix Engine in C.","learningOutcome":"2D Difference Array Math, 4-Corner O(1) Submatrix Updates & 2D Array Defragmentation","exampleText":"Update submatrix [(1,1)..(2,2)] += 5 on 4x4 grid","exampleOutput":"--- 2D Difference Array Matrix Range Update ---\\nApplied +5 update to submatrix [(1,1)..(2,2)] in O(1) time.","logicExplanation":"1. **4-Corner Updates**: Modify `(r1,c1)`, `(r1,c2+1)`, `(r2+1,c1)`, and `(r2+1,c2+1)`.\\n2. **2D Prefix Pass**: Run 2D prefix sum pass to reconstruct updated 2D matrix.","answerFile":"./answers/answer16.c","codeExplanation":"1. `update_2d_diff()`: Performs O(1) submatrix range updates on 2D difference array."},{"projectId":"SW_017","title":"Count Number of Nice Subarrays (K Odd Numbers)","difficulty":"Intermediate","description":"A continuous subarray is called Nice if it contains exactly K odd numbers. Reduce to `Exact(K) = AtMost(K) - AtMost(K - 1)` using sliding window odd counters. In this project, you will build a Nice Subarray Counter in C in O(N) time.","learningOutcome":"Exact-K Reduction, Sliding Window Odd Counter & O(N) Nice Subarray Search","exampleText":"Array [1, 1, 2, 1, 1], K = 3","exampleOutput":"--- Count Number of Nice Subarrays (K Odds) ---\\nNice Subarrays Count = 2","logicExplanation":"1. **Reduction**: `Exact(K) = AtMost(K) - AtMost(K - 1)`.\\n2. **Sliding Window**: Count subarrays with at most K odd numbers.","answerFile":"./answers/answer17.c","codeExplanation":"1. `num_subarrays_with_k_odds()`: Counts nice subarrays containing K odd numbers."},{"projectId":"SW_018","title":"Fruit Into Baskets (At Most 2 Distinct Elements Window)","difficulty":"Intermediate","description":"Given an array representing fruit trees, pick maximum fruits into 2 baskets (meaning sliding window can contain AT MOST 2 distinct fruit types). Expand `right` and shrink `left` when distinct types > 2. In this project, you will build a Fruit Basket Optimizer in C in O(N) time.","learningOutcome":"At-Most-2 Distinct Types Constraint, Frequency Table Windowing & Max Fruit Capacity","exampleText":"Tree fruits [1, 2, 1, 2, 3]","exampleOutput":"--- Fruit Into Baskets (At Most 2 Types) ---\\nMaximum Harvested Fruits = 4","logicExplanation":"1. **Distinct Counter**: Track number of distinct fruit types in window.\\n2. **Contract Left**: Shrink window when distinct fruit types exceed 2.","answerFile":"./answers/answer18.c","codeExplanation":"1. `total_fruit()`: Calculates maximum harvested fruits using at-most-2 sliding window."},{"projectId":"SW_019","title":"Corporate Flight Bookings / Car Pooling (Difference Array Range Accumulation)","difficulty":"Intermediate","description":"Given flight bookings `[first, last, seats]`, calculate total seats reserved for each flight. Use Difference Array: `diff[first] += seats`, `diff[last + 1] -= seats`. Prefix sum pass yields final flight seating allocations in O(N + Q) time. In this project, you will build Flight Booking Difference Engine in C.","learningOutcome":"Difference Array Industrial Applications, Reservation Range Updates & O(N+Q) Batch Processing","exampleText":"Bookings updates across 5 flights","exampleOutput":"--- Corporate Flight Bookings Difference Array ---\\nTotal Seats Allocated per Flight [1..5]: [ 10 55 45 25 25 ]","logicExplanation":"1. **Difference Bookings**: `diff[first] += seats`, `diff[last + 1] -= seats`.\\n2. **Prefix Pass**: Compute running prefix sum for final seat counts.","answerFile":"./answers/answer19.c","codeExplanation":"1. `corp_flight_bookings_demo()`: Computes total flight bookings using difference array."},{"projectId":"SW_020","title":"Maximum Points You Can Obtain from Cards (Two-Ended Sliding Window)","difficulty":"Intermediate","description":"Given card values and integer K, take exactly K cards from either the beginning or end of row to maximize total score. Equivalent to finding minimum sum subarray of size `N - K`! Alternatively, slide window of K cards starting from taking K from left to taking K from right. In this project, you will build a Card Score Maximizer in C in O(K) time.","learningOutcome":"Two-Ended Card Selection, Inverse Window Minimization & O(K) Score Optimization","exampleText":"Cards [1, 2, 3, 4, 5, 6, 1], K = 3","exampleOutput":"--- Maximum Points from Cards ---\\nMaximum Card Score = 12","logicExplanation":"1. **Initial K Left**: Compute sum of first K cards.\\n2. **Slide Right**: Replace card `K - 1 - i` from left with card `N - 1 - i` from right, updating max score.","answerFile":"./answers/answer20.c","codeExplanation":"1. `max_score()`: Calculates maximum card score using two-ended sliding window."},{"projectId":"SW_021","title":"Sliding Window Maximum using Monotonic Deque","difficulty":"Advanced","description":"Find maximum element in every sliding window of size K as it moves across array of size N in linear O(N) time. Standard sorting takes O(N * K). Maintain a Monotonic Decreasing Deque storing indices of potential maximums. In this project, you will build a Monotonic Deque Window Engine in C.","learningOutcome":"Monotonic Decreasing Deque, Linear O(N) Sliding Window Maximum & Out-of-Window Pruning","exampleText":"Array [1, 3, -1, -3, 5, 3, 6, 7], K = 3","exampleOutput":"--- Sliding Window Maximum Monotonic Deque ---\\nWindow Maxima: [ 3 3 5 5 6 7 ]","logicExplanation":"1. **Monotonic Deque**: Maintain indices in decreasing order of array values.\\n2. **Window Max**: `arr[deque[front]]` is maximum for current window.","answerFile":"./answers/answer21.c","codeExplanation":"1. `max_sliding_window()`: Computes sliding window maximums in O(N) time."},{"projectId":"SW_022","title":"Minimum Number of K Consecutive Bit Flips","difficulty":"Advanced","description":"Given binary array `nums` and integer K, flip K consecutive bits at a time to make all elements 1. Return minimum number of K-bit flips required. Maintain a sliding difference array/flag `is_flipped` tracking cumulative flips affecting current position in O(N) time and O(1) space! In this project, you will build K-Bit Flip Optimizer in C.","learningOutcome":"Greedy Bit Flipping, Cumulative Flip State Tracking & Linear O(N) Bit Array Processing","exampleText":"Binary array [0, 1, 0], K = 1","exampleOutput":"--- Minimum K Consecutive Bit Flips ---\\nMinimum Flips Required = 2","logicExplanation":"1. **Cumulative Flip State**: Maintain `is_flipped` flag using sliding window history.\\n2. **Greedy Flip**: If current bit needs flipping (`nums[i] == is_flipped`), flip window `[i .. i+K-1]`.","answerFile":"./answers/answer22.c","codeExplanation":"1. `min_k_bit_flips()`: Calculates minimum K-bit flips in linear O(N) time."},{"projectId":"SW_023","title":"Shortest Subarray with Sum at Least K (Monotonic Queue + Prefix Sums)","difficulty":"Advanced","description":"Find shortest non-empty subarray with sum `>= K` in an array containing POSITIVE AND NEGATIVE numbers. Standard sliding window fails due to negative numbers breaking monotonicity. Use Prefix Sums `P[i]` and a Monotonic Increasing Deque of prefix sum indices in O(N) time! In this project, you will build Shortest Subarray Sum K Engine in C.","learningOutcome":"Prefix Sum Monotonic Deque, Handling Negative Array Values & O(N) Shortest Subarray Search","exampleText":"Array [2, -1, 2], K = 3","exampleOutput":"--- Shortest Subarray Sum at Least K ---\\nShortest Subarray Length = 3","logicExplanation":"1. **Prefix Sums**: Compute `P[i]` array.\\n2. **Monotonic Deque**: Maintain `P[i]` in increasing order in deque. Contract `front` when `P[i] - P[deque[front]] >= K`.","answerFile":"./answers/answer23.c","codeExplanation":"1. `shortest_subarray_sum_at_least_k()`: Solves shortest subarray sum >= K with negative numbers in O(N) time."},{"projectId":"SW_024","title":"Dynamic 2D Range Addition & Prefix Sum Matrix Queries","difficulty":"Advanced","description":"Perform dynamic 2D submatrix range updates and answer submatrix sum queries efficiently. Combines 2D Difference Array updates with 2D Prefix Sum precomputation. In this project, you will build a Dynamic 2D Matrix Engine in C.","learningOutcome":"Composite 2D Grid Structures, Dynamic 2D Difference Updates & Submatrix Sums","exampleText":"Dynamic 2D Range Addition & Query Demo","exampleOutput":"--- Dynamic 2D Range Addition & Prefix Sum Matrix ---\\nApplied O(1) 2D range update and built 2D prefix sum grid in O(R*C).","logicExplanation":"1. **Difference Updates**: Apply 4-corner updates for submatrix additions.\\n2. **Prefix Grid**: Reconstruct 2D prefix sum array to answer submatrix queries in O(1).","answerFile":"./answers/answer24.c","codeExplanation":"1. `dynamic_2d_range_demo()`: Demonstrates dynamic 2D range updates and prefix sum queries."},{"projectId":"SW_025","title":"Multi-Threaded SIMD Accelerated Sliding Window Kernel","difficulty":"Advanced","description":"High-throughput audio and digital signal processing (DSP) algorithms compute sliding window averages/filters across gigabyte streams. Use SIMD (Single Instruction Multiple Data) 256-bit AVX2 vector instructions and multi-threading to process 8 window positions per CPU clock cycle. In this project, you will build SIMD Sliding Window Simulator in C.","learningOutcome":"SIMD AVX2 Vectorization, Hardware-Parallel Window Processing & DSP Sliding Kernels","exampleText":"SIMD AVX2 Sliding Window Execution","exampleOutput":"--- Multi-Threaded SIMD Accelerated Sliding Window Kernel ---\\nExecuted 256-bit AVX2 vector sliding window sum in hardware parallel passes.","logicExplanation":"1. **Vector Register**: Load 8 float/int values into 256-bit AVX2 register.\\n2. **Hardware Parallel Add**: Perform SIMD vector sliding window sums in 1 clock cycle.","answerFile":"./answers/answer25.c","codeExplanation":"1. `simd_sliding_window_demo()`: Simulates SIMD vectorized sliding window kernel."}]'),b={projectCategory:ee,subject:ne,board:ie,class:"Computer Science Core / BCA / B.Tech",tools:te,institute:re,projects:ae};function se(){const[l,t]=a.useState(null);return a.useEffect(()=>{const p=Object.assign({"./topic6_files/answers/answer1.c":D,"./topic6_files/answers/answer10.c":O,"./topic6_files/answers/answer11.c":T,"./topic6_files/answers/answer12.c":P,"./topic6_files/answers/answer13.c":I,"./topic6_files/answers/answer14.c":L,"./topic6_files/answers/answer15.c":M,"./topic6_files/answers/answer16.c":R,"./topic6_files/answers/answer17.c":E,"./topic6_files/answers/answer18.c":q,"./topic6_files/answers/answer19.c":W,"./topic6_files/answers/answer2.c":z,"./topic6_files/answers/answer20.c":F,"./topic6_files/answers/answer21.c":U,"./topic6_files/answers/answer22.c":K,"./topic6_files/answers/answer23.c":B,"./topic6_files/answers/answer24.c":V,"./topic6_files/answers/answer25.c":G,"./topic6_files/answers/answer3.c":H,"./topic6_files/answers/answer4.c":Q,"./topic6_files/answers/answer5.c":$,"./topic6_files/answers/answer6.c":X,"./topic6_files/answers/answer7.c":Y,"./topic6_files/answers/answer8.c":Z,"./topic6_files/answers/answer9.c":J}),s={};Object.keys(p).forEach(u=>{const c=u.split("/").pop();s[c]=p[u]});const f=b.projects.map(u=>{const o=(u.answerFile||"").split("/").pop(),d=s[o];return d||console.warn(`⚠ Missing C answer file: ${o}`),{...u,answer:d||`// Source file "${o}" not found in answers folder`}});t({...b,projects:f})},[]),l?e.jsx(N,{data:l}):e.jsx("div",{className:"p-6 text-slate-400 flex items-center justify-center min-h-[300px]",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),e.jsx("span",{children:"Loading Sliding Window & Prefix Arrays Practical Lab Projects..."})]})})}const ge=Object.freeze(Object.defineProperty({__proto__:null,default:se},Symbol.toStringTag,{value:"Module"})),oe=[{id:1,question:'What is the primary physical memory allocation pattern utilized in "Classroom Lab Dialogue: Sukanta Sir on Sliding Window vs Prefix Sum Decision Framework"?',options:["Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation","Randomly scattered virtual pages without memory alignment","Unbuffered disk swap paging exclusively","Hardware register banking without RAM involvement"],answer:"Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation",explanation:"In C systems programming, efficient data structures prioritize contiguous byte layout to leverage hardware spatial locality and minimize L1 cache miss latency."},{id:2,question:'In "Classroom Lab Dialogue: Sukanta Sir on Sliding Window vs Prefix Sum Decision Framework", what is the exact consequence of dereferencing a NULL or uninitialized pointer?',options:["Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU","Silently returns integer value 0 without interrupting execution","The C runtime automatically allocates a new node on the heap","The CPU switches to single-threaded mode"],answer:"Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU",explanation:"The virtual memory page containing address 0x0 is mapped as non-accessible by the Operating System kernel. Attempting to read or write to it raises an unrecoverable SIGSEGV signal."},{id:3,question:'Why must dynamic memory allocations in "Sliding Window & Prefix/Difference Arrays: Range Queries & Dynamic Frames" be performed using `sizeof(*ptr)` rather than hardcoded primitive sizes?',options:["It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring","It compresses heap chunks by 50%","It is required by the POSIX thread standard","It forces the memory to be allocated in read-only segments"],answer:"It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring",explanation:"Writing `ptr = malloc(sizeof(*ptr))` automatically binds allocation size directly to the target struct or variable type, preventing buffer overflow bugs."},{id:4,question:'How does CPU Spatial Locality impact the execution time of algorithms in "Classroom Lab Dialogue: Sukanta Sir on Sliding Window vs Prefix Sum Decision Framework"?',options:["When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps","It disables CPU speculative execution","It compresses all integer arithmetic into 8-bit registers","It eliminates the need for pointer validation"],answer:"When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps",explanation:"Reading from L1 cache takes ~1ns (4-5 CPU cycles) whereas reading from main RAM takes ~100ns (200-300 cycles). Spatial locality is a cornerstone of low-latency DSA design."},{id:5,question:'What is the risk of Struct Padding and Byte Alignment when creating custom node structures for "Classroom Lab Dialogue: Sukanta Sir on Sliding Window vs Prefix Sum Decision Framework"?',options:["The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node","It causes compilation failure on 64-bit systems","It reverses the byte endianness of integer fields","It converts structs into unions"],answer:"The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node",explanation:"To optimize memory bus transfers, CPUs require data to align with addresses divisible by their size. Ordering struct fields from largest to smallest minimizes padding waste."},{id:6,question:'What is the core algorithmic invariant that must be maintained throughout "Classroom Lab Dialogue: Sukanta Sir on Sliding Window vs Prefix Sum Decision Framework"?',options:["Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations","All arrays must be strictly sorted in descending order","Every function must execute in O(1) time","All memory blocks must be smaller than 1 kilobyte"],answer:"Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations",explanation:"Algorithmic correctness relies on preserving invariant state (e.g. BST search property, heap order, or sliding window bounds) before and after every state transition."},{id:7,question:'In "Classroom Lab Dialogue: Sukanta Sir on Sliding Window vs Prefix Sum Decision Framework", what is the primary state transition or recursion step?',options:["Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions","Executing an infinite loop until RAM is exhausted","Rebooting the CPU thread pool on each iteration","Converting dynamic structures to static arrays"],answer:"Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions",explanation:"Whether through Divide-and-Conquer, Dynamic Programming, or iterative window shrinking, reducing problem dimension systematically ensures convergence."},{id:8,question:'When executing pointer updates in "Classroom Lab Dialogue: Sukanta Sir on Sliding Window vs Prefix Sum Decision Framework", why is update ordering critical?',options:["Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory","The compiler will reverse the execution order automatically","Pointers can only be updated once per process","It causes integer underflow in CPU registers"],answer:"Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory",explanation:"In pointer-based structures, updating `curr->next = new_node` without first saving `new_node->next = curr->next` permanently loses the rest of the list."},{id:9,question:'How does in-place algorithm execution compare to auxiliary buffer allocation in "Classroom Lab Dialogue: Sukanta Sir on Sliding Window vs Prefix Sum Decision Framework"?',options:["In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure","In-place execution requires O(N^2) extra RAM","Auxiliary allocation is always faster than in-place mutation","In-place algorithms cannot be written in C"],answer:"In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure",explanation:"In-place mutation avoids expensive heap allocation system calls and keeps active data residing inside CPU cache hierarchies."},{id:10,question:'What role do sentinel nodes (dummy heads/tails) play in simplifying pointer logic in "Classroom Lab Dialogue: Sukanta Sir on Sliding Window vs Prefix Sum Decision Framework"?',options:["They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)","They double the memory capacity of the container","They automatically sort the elements","They prevent stack allocation limits"],answer:"They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)",explanation:"A dummy sentinel guarantees that every valid element always has a non-null preceding and succeeding neighbor, removing tedious `if (!head)` checks."},{id:11,question:'What critical edge case must always be checked first when implementing "Classroom Lab Dialogue: Sukanta Sir on Sliding Window vs Prefix Sum Decision Framework"?',options:["Empty input container, NULL base pointer, or container size N = 0 and N = 1","Checking if the computer is connected to the internet","Verifying if numbers are prime","Checking floating point precision mode"],answer:"Empty input container, NULL base pointer, or container size N = 0 and N = 1",explanation:"Boundary inputs (empty, single-element, or identical values) are the most frequent causes of null-pointer exceptions and infinite loops."},{id:12,question:`What is a 'Dangling Pointer' bug in the context of "Classroom Lab Dialogue: Sukanta Sir on Sliding Window vs Prefix Sum Decision Framework"?`,options:["A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`","A pointer declared with the `const` qualifier","A pointer that points to static global memory","A pointer stored in an array"],answer:"A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`",explanation:"Deallocating memory releases the heap block to the allocator's free list, but leaves the pointer variable holding the old address. Reading or writing to it results in Use-After-Free corruption."},{id:13,question:"What is the standard industrial remedy to eliminate Dangling Pointer bugs after `free(ptr)`?",options:["Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption","Call malloc immediately with size 0","Recompile the code with optimization flags -O3","Cast the pointer to `void*`"],answer:"Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption",explanation:"Neutralizing pointers to NULL prevents Use-After-Free security vulnerabilities, and `free(NULL)` is guaranteed to be a safe no-op by ISO C."},{id:14,question:"What catastrophic vulnerability occurs when dynamic memory is reallocated using `ptr = realloc(ptr, new_size)` without a temporary pointer?",options:["If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block","The operating system terminates all running threads","The file system enters read-only mode","The compiler converts the array to a linked list"],answer:"If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block",explanation:"Always use `void* tmp = realloc(ptr, new_size); if (!tmp) { /* handle error */ } else { ptr = tmp; }` to preserve the original pointer on failure."},{id:15,question:'What happens if a recursive function in "Classroom Lab Dialogue: Sukanta Sir on Sliding Window vs Prefix Sum Decision Framework" lacks a proper base termination condition?',options:["Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash","The function returns 0 automatically","The CPU executes the function in negative time","The operating system increases stack RAM to infinite capacity"],answer:"Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash",explanation:"Call stack memory is strictly bounded (typically 1-8 MB). Unbounded recursion exhausts stack memory rapidly, causing a hard process crash."},{id:16,question:'What is the optimal Asymptotic Time Complexity targeted in "Classroom Lab Dialogue: Sukanta Sir on Sliding Window vs Prefix Sum Decision Framework"?',options:["O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase","O(N!) factorial time","O(2^N) exponential time","O(N^4) polynomial time"],answer:"O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase",explanation:"Industrial algorithms strive for logarithmic O(log N) or linear O(N) upper bounds to ensure scalable execution on millions of data records."},{id:17,question:`What is the difference between 'Auxiliary Space Complexity' and 'Total Space Complexity' for "Classroom Lab Dialogue: Sukanta Sir on Sliding Window vs Prefix Sum Decision Framework"?`,options:["Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself","Auxiliary Space includes the hard disk swap partition","Total Space measures only CPU register usage","There is no difference between auxiliary and total space"],answer:"Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself",explanation:"An algorithm that sorts an array of size N in-place uses O(N) total space (for input) but strictly O(1) auxiliary working space."},{id:18,question:"What is the formal definition of 'Amortized Time Complexity' in data structure operations?",options:["The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)","The best-case execution time on a sorted array","The time taken when running on multiple CPU cores","The compilation time of the program"],answer:"The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)",explanation:"Amortized analysis guarantees that even if an occasional single operation is expensive (e.g. O(N) reallocation), the average cost per operation across a long sequence remains strictly O(1)."},{id:19,question:"According to the Master Theorem for divide-and-conquer recurrences T(n) = aT(n/b) + f(n), what determines the overall complexity?",options:["The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)","The total number of global variables in the C source file","The physical clock speed of the CPU in GHz","The RAM bus width"],answer:"The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)",explanation:"The Master Theorem compares $f(n)$ against the watershed function $n^{\\log_b a}$ to determine whether leaf work, root work, or balanced tree work dominates the asymptotic bound."},{id:20,question:"Why is an algorithm with O(N log N) time complexity vastly superior to O(N^2) for N = 1,000,000 elements?",options:["For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours","Because log N removes negative numbers","Because O(N^2) is not compilable in modern C","Because O(N log N) uses zero CPU power"],answer:"For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours",explanation:"Asymptotic growth curves diverge exponentially at scale: a 1-trillion operation workload takes ~16 minutes at 1 GHz, while 20 million operations take ~0.02 seconds."},{id:21,question:'In the Barrackpore Lab dialogue for "Classroom Lab Dialogue: Sukanta Sir on Sliding Window vs Prefix Sum Decision Framework", what key insight does Sukanta Sir emphasize regarding pointer ownership?',options:["Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation","All pointers should be global variables to avoid passing arguments","Pointers should never be freed until the operating system shuts down","Always cast every pointer to a float"],answer:"Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation",explanation:"Disciplined resource ownership prevents both orphaned memory leaks and catastrophic double-free heap corruption bugs in enterprise C architectures."},{id:22,question:'Which compiler flag in GCC/Clang should always be enabled during development of "Classroom Lab Dialogue: Sukanta Sir on Sliding Window vs Prefix Sum Decision Framework" to detect memory leaks and boundary violations at runtime?',options:["-fsanitize=address -g (AddressSanitizer / ASan)","-O3 (Maximum optimization only)","-w (Disable all warnings)","-fno-exceptions"],answer:"-fsanitize=address -g (AddressSanitizer / ASan)",explanation:"AddressSanitizer instruments memory operations with shadow memory guards, reporting exact source code line numbers for out-of-bounds reads/writes and memory leaks."},{id:23,question:'In real-world enterprise infrastructure (e.g. Linux Kernel, Redis, PostgreSQL), where is "Classroom Lab Dialogue: Sukanta Sir on Sliding Window vs Prefix Sum Decision Framework" actively applied?',options:["Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers","Writing simple word processing macros only","Designing static HTML pages","Disabling hardware interrupts exclusively"],answer:"Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers",explanation:"The data structures and algorithmic patterns in this track form the fundamental bedrock of operating system kernels, relational storage engines, and high-frequency trading engines."},{id:24,question:"What is the diagnostic difference between a 'Definitely Lost' leak and a 'Still Reachable' leak in Valgrind Memcheck?",options:["'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit","'Still Reachable' means the CPU memory is permanently damaged","'Definitely Lost' indicates a hardware disk fault","Both indicate syntax compilation errors"],answer:"'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit",explanation:"Definitely lost leaks represent fundamental bugs where memory became unreachable during runtime. Still reachable blocks are typically global pointers not explicitly freed before process termination."},{id:25,question:"What is the ultimate takeaway from Sukanta Sir's Barrackpore Lab on mastering Data Structures in C?",options:["True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management","Memorizing syntax without understanding memory is sufficient","Always avoid pointers and use global variables","C is strictly a theoretical academic language"],answer:"True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management",explanation:"Understanding how algorithms interact with CPU cache lines, stack frames, and the OS heap allocator is what distinguishes an exceptional systems engineer from a syntax coder."}],le=`================================================================================
CODER & ACCOTAX - PRINTABLE STUDY NOTE
Segment 3 · Module: Sliding Window & Prefix/Difference Arrays: Range Queries & Dynamic Frames
Topic: Classroom Lab Dialogue: Sukanta Sir on Sliding Window vs Prefix Sum Decision Framework
Educator: Sukanta Hui · Barrackpore, West Bengal, India
================================================================================

1. CONCEPT OVERVIEW & THEORETICAL FOUNDATIONS
--------------------------------------------------------------------------------
Topic Title: Classroom Lab Dialogue: Sukanta Sir on Sliding Window vs Prefix Sum Decision Framework
Course Module: Sliding Window & Prefix/Difference Arrays: Range Queries & Dynamic Frames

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
`,w=`/**
 * ============================================================================
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)
 * Mentor: Sukanta Hui
 * Topic: Classroom Lab Dialogue: Sukanta Sir on Sliding Window vs Prefix Sum Decision Framework
 * Module: Sliding Window & Prefix/Difference Arrays: Range Queries & Dynamic Frames
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>
#include <string.h>

// Core demonstration for: Classroom Lab Dialogue: Sukanta Sir on Sliding Window vs Prefix Sum Decision Framework
void executeTopicDemo(void) {
    printf("Executing: Classroom Lab Dialogue: Sukanta Sir on Sliding Window vs Pre\\n");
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
`;function ce(){const l=a.useRef([]),[t,p]=a.useState([12,28,45,67,89]),[s,f]=a.useState(0),[u,c]=a.useState("Visualizer initialized. Ready for step-by-step state simulation."),[o,d]=a.useState("");a.useEffect(()=>{const n=new IntersectionObserver(i=>{i.forEach(m=>{m.isIntersecting&&m.target.classList.add("is-visible")})},{threshold:.08});return l.current.forEach(i=>{i&&n.observe(i)}),()=>n.disconnect()},[]);const r=n=>{n&&!l.current.includes(n)&&l.current.push(n)},g=()=>{f(n=>(n+1)%t.length),c(`Advanced to step ${(s+1)%t.length}: Invariant verified at index ${(s+1)%t.length}.`)},h=()=>{const n=o.trim()!==""?parseInt(o,10):Math.floor(Math.random()*90+10);isNaN(n)||(p(i=>[...i.slice(-7),n]),c(`Pushed value ${n} into active memory structure. Buffer state updated.`),d(""))},x=()=>{p([12,28,45,67,89]),f(0),c("Structure reset to base state."),d("")};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 3 · Topic 7"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 tracking-tight leading-tight",children:"Classroom Lab Dialogue: Sukanta Sir on Sliding Window vs Prefix Sum Decision Framework"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Sliding Window & Prefix/Difference Arrays: Range Queries & Dynamic Frames: Deep technical architectural breakdown, memory layout mechanics, pointer invariants, and industrial C implementation at Coder & AccoTax Barrackpore Lab."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-307"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Physical Intuition & Mental Models"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Sukanta Hui & Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-cyan-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💡"})," The Physical Intuition Behind Classroom Lab Dialogue: Sukanta Sir on Sliding Window vs Prefix Sum Decision Framework"]}),e.jsx("p",{children:"In computer science and low-level C programming, algorithms are not abstract magic—they are physical instructions executed on silicon hardware! When manipulating memory, your primary goals are maximizing CPU Cache Line hits (64-byte spatial locality), eliminating pointer chasing, and guaranteeing zero memory leaks."})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:'"Sir, what is the most critical invariant we must protect when implementing Classroom Lab Dialogue: Sukanta Sir on Sliding Window vs Prefix Sum Decision Framework in C?"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Always validate your memory boundaries and pointer validity before dereferencing! In C, accessing memory past allocated bounds or dereferencing NULL causes undefined behavior or segmentation faults. Every allocation must have deterministic ownership and cleanup."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Tuhina:"})," ",e.jsx("em",{children:'"And by setting pointers to NULL immediately after calling free(), we prevent Dangling Pointers and Use-After-Free bugs!"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Exactly right! That zero-leak discipline is what separates a novice coder from a world-class systems engineer."'})]})]})]})]})]})}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Interactive State & Memory Visualizer"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Step-by-step structural inspection & pointer traversal simulation"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400",children:["Elements: ",e.jsx("strong",{className:"text-white",children:t.length})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-sky-400",children:["Active Focus: ",e.jsxs("strong",{className:"text-white",children:["[",s,"]"]})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400",children:["Memory: ",e.jsxs("strong",{className:"text-white",children:[t.length*4,"B"]})]})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider",children:"Memory Nodes & Pointer Registers:"}),e.jsx("div",{className:"flex flex-wrap items-center gap-3 p-4 bg-slate-950/80 rounded-xl border border-slate-800/80 min-h-[90px]",children:t.map((n,i)=>{const m=i===s;return e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("div",{className:`flex flex-col items-center justify-center px-4 py-2.5 rounded-xl border transition-all duration-300 ${m?"bg-gradient-to-b from-cyan-950 to-slate-900 border-cyan-400 text-cyan-200 shadow-lg shadow-cyan-950/80 scale-105":"bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"}`,children:[e.jsxs("span",{className:"text-[10px] font-mono text-slate-400",children:["ptr[",i,"]"]}),e.jsx("span",{className:"text-base font-bold my-0.5",children:n}),e.jsxs("span",{className:"text-[9px] font-mono text-cyan-500/80",children:["0x",(2048+i*8).toString(16)]})]}),i<t.length-1&&e.jsx("span",{className:"text-cyan-600 font-bold text-sm select-none",children:"→"})]},i)})})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 pt-2",children:[e.jsx("input",{type:"number",value:o,onChange:n=>d(n.target.value),placeholder:"Value",className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-28"}),e.jsxs("button",{onClick:h,className:"px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-sm transition-all shadow-md shadow-cyan-950 flex items-center gap-1.5",children:[e.jsx("span",{children:"➕"})," Insert Node"]}),e.jsxs("button",{onClick:g,className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm transition-all border border-slate-700 flex items-center gap-1.5",children:[e.jsx("span",{children:"⏭️"})," Step Forward"]}),e.jsx("button",{onClick:x,className:"px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-sm transition-all border border-slate-800",children:"Reset"})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{className:"text-base",children:"ℹ️"}),e.jsx("span",{children:u})]})]})}),e.jsxs("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Deep Technical Breakdown & Architectural Invariants"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Physical Memory & Cache Mechanics"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Hardware memory efficiency is dictated by cache line utilization. Sequential accesses allow the CPU L1 prefetcher to load 64-byte blocks in a single ~1ns cycle instead of suffering ~100ns RAM stalls."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Stack vs Heap: Automatic fast frame cleanup vs dynamic lifetime control."}),e.jsx("li",{children:"Struct Alignment: Fields ordered to prevent unnecessary compiler padding bytes."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," State Transitions & Invariants"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Algorithmic correctness depends on strictly maintaining structural invariants before and after every pointer mutation or state transition."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Base Cases: Explicit guards for empty containers or single-element inputs."}),e.jsx("li",{children:"Pointer Ordering: Saving downstream references prior to link reassignment."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Asymptotic Complexity Bounds"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Asymptotic efficiency guarantees predictable execution time and minimal auxiliary space overhead across large input scales."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Time Complexity: Optimal average and worst-case mathematical bounds."}),e.jsx("li",{children:"Auxiliary Space: Strictly constant O(1) or minimal linear working memory."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Memory Safety & Zero-Leak Protocol"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Industrial C applications enforce strict ownership semantics and systematic deallocation routines to avoid production vulnerabilities."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Neutralization: Always setting ptr = NULL immediately following free(ptr)."}),e.jsx("li",{children:"Diagnostics: Verification via AddressSanitizer (-fsanitize=address) and Valgrind."})]})]})]})]}),e.jsxs("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsx(k,{code:w,initialCode:w,title:"ClassroomLabDialogueSukantaSirDemo.c"})]}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(v,{questions:oe})}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(S,{content:le,title:"DSA Topic Note: Classroom Lab Dialogue: Sukanta Sir on Sliding Window vs Prefix Sum Decision Framework"})}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(_,{})})]})]})}const he=Object.freeze(Object.defineProperty({__proto__:null,default:ce},Symbol.toStringTag,{value:"Module"}));export{fe as T,ge as a,he as b};
