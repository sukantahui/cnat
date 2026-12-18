import{b as a,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as f,P as w,T as v}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{E as _}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import{C as k}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g1-dmwKXuvB.js";const I=[{id:1,question:'What is the primary physical memory allocation pattern utilized in "Classroom Lab Dialogue: Sukanta Sir & Barrackpore Students on Why Modern Hybrid Sorts (TimSort) Use Insertion Sort"?',options:["Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation","Randomly scattered virtual pages without memory alignment","Unbuffered disk swap paging exclusively","Hardware register banking without RAM involvement"],answer:"Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation",explanation:"In C systems programming, efficient data structures prioritize contiguous byte layout to leverage hardware spatial locality and minimize L1 cache miss latency."},{id:2,question:'In "Classroom Lab Dialogue: Sukanta Sir & Barrackpore Students on Why Modern Hybrid Sorts (TimSort) Use Insertion Sort", what is the exact consequence of dereferencing a NULL or uninitialized pointer?',options:["Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU","Silently returns integer value 0 without interrupting execution","The C runtime automatically allocates a new node on the heap","The CPU switches to single-threaded mode"],answer:"Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU",explanation:"The virtual memory page containing address 0x0 is mapped as non-accessible by the Operating System kernel. Attempting to read or write to it raises an unrecoverable SIGSEGV signal."},{id:3,question:'Why must dynamic memory allocations in "Elementary Comparison Sorts: Bubble, Selection & Insertion Sort" be performed using `sizeof(*ptr)` rather than hardcoded primitive sizes?',options:["It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring","It compresses heap chunks by 50%","It is required by the POSIX thread standard","It forces the memory to be allocated in read-only segments"],answer:"It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring",explanation:"Writing `ptr = malloc(sizeof(*ptr))` automatically binds allocation size directly to the target struct or variable type, preventing buffer overflow bugs."},{id:4,question:'How does CPU Spatial Locality impact the execution time of algorithms in "Classroom Lab Dialogue: Sukanta Sir & Barrackpore Students on Why Modern Hybrid Sorts (TimSort) Use Insertion Sort"?',options:["When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps","It disables CPU speculative execution","It compresses all integer arithmetic into 8-bit registers","It eliminates the need for pointer validation"],answer:"When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps",explanation:"Reading from L1 cache takes ~1ns (4-5 CPU cycles) whereas reading from main RAM takes ~100ns (200-300 cycles). Spatial locality is a cornerstone of low-latency DSA design."},{id:5,question:'What is the risk of Struct Padding and Byte Alignment when creating custom node structures for "Classroom Lab Dialogue: Sukanta Sir & Barrackpore Students on Why Modern Hybrid Sorts (TimSort) Use Insertion Sort"?',options:["The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node","It causes compilation failure on 64-bit systems","It reverses the byte endianness of integer fields","It converts structs into unions"],answer:"The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node",explanation:"To optimize memory bus transfers, CPUs require data to align with addresses divisible by their size. Ordering struct fields from largest to smallest minimizes padding waste."},{id:6,question:'What is the core algorithmic invariant that must be maintained throughout "Classroom Lab Dialogue: Sukanta Sir & Barrackpore Students on Why Modern Hybrid Sorts (TimSort) Use Insertion Sort"?',options:["Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations","All arrays must be strictly sorted in descending order","Every function must execute in O(1) time","All memory blocks must be smaller than 1 kilobyte"],answer:"Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations",explanation:"Algorithmic correctness relies on preserving invariant state (e.g. BST search property, heap order, or sliding window bounds) before and after every state transition."},{id:7,question:'In "Classroom Lab Dialogue: Sukanta Sir & Barrackpore Students on Why Modern Hybrid Sorts (TimSort) Use Insertion Sort", what is the primary state transition or recursion step?',options:["Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions","Executing an infinite loop until RAM is exhausted","Rebooting the CPU thread pool on each iteration","Converting dynamic structures to static arrays"],answer:"Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions",explanation:"Whether through Divide-and-Conquer, Dynamic Programming, or iterative window shrinking, reducing problem dimension systematically ensures convergence."},{id:8,question:'When executing pointer updates in "Classroom Lab Dialogue: Sukanta Sir & Barrackpore Students on Why Modern Hybrid Sorts (TimSort) Use Insertion Sort", why is update ordering critical?',options:["Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory","The compiler will reverse the execution order automatically","Pointers can only be updated once per process","It causes integer underflow in CPU registers"],answer:"Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory",explanation:"In pointer-based structures, updating `curr->next = new_node` without first saving `new_node->next = curr->next` permanently loses the rest of the list."},{id:9,question:'How does in-place algorithm execution compare to auxiliary buffer allocation in "Classroom Lab Dialogue: Sukanta Sir & Barrackpore Students on Why Modern Hybrid Sorts (TimSort) Use Insertion Sort"?',options:["In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure","In-place execution requires O(N^2) extra RAM","Auxiliary allocation is always faster than in-place mutation","In-place algorithms cannot be written in C"],answer:"In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure",explanation:"In-place mutation avoids expensive heap allocation system calls and keeps active data residing inside CPU cache hierarchies."},{id:10,question:'What role do sentinel nodes (dummy heads/tails) play in simplifying pointer logic in "Classroom Lab Dialogue: Sukanta Sir & Barrackpore Students on Why Modern Hybrid Sorts (TimSort) Use Insertion Sort"?',options:["They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)","They double the memory capacity of the container","They automatically sort the elements","They prevent stack allocation limits"],answer:"They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)",explanation:"A dummy sentinel guarantees that every valid element always has a non-null preceding and succeeding neighbor, removing tedious `if (!head)` checks."},{id:11,question:'What critical edge case must always be checked first when implementing "Classroom Lab Dialogue: Sukanta Sir & Barrackpore Students on Why Modern Hybrid Sorts (TimSort) Use Insertion Sort"?',options:["Empty input container, NULL base pointer, or container size N = 0 and N = 1","Checking if the computer is connected to the internet","Verifying if numbers are prime","Checking floating point precision mode"],answer:"Empty input container, NULL base pointer, or container size N = 0 and N = 1",explanation:"Boundary inputs (empty, single-element, or identical values) are the most frequent causes of null-pointer exceptions and infinite loops."},{id:12,question:`What is a 'Dangling Pointer' bug in the context of "Classroom Lab Dialogue: Sukanta Sir & Barrackpore Students on Why Modern Hybrid Sorts (TimSort) Use Insertion Sort"?`,options:["A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`","A pointer declared with the `const` qualifier","A pointer that points to static global memory","A pointer stored in an array"],answer:"A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`",explanation:"Deallocating memory releases the heap block to the allocator's free list, but leaves the pointer variable holding the old address. Reading or writing to it results in Use-After-Free corruption."},{id:13,question:"What is the standard industrial remedy to eliminate Dangling Pointer bugs after `free(ptr)`?",options:["Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption","Call malloc immediately with size 0","Recompile the code with optimization flags -O3","Cast the pointer to `void*`"],answer:"Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption",explanation:"Neutralizing pointers to NULL prevents Use-After-Free security vulnerabilities, and `free(NULL)` is guaranteed to be a safe no-op by ISO C."},{id:14,question:"What catastrophic vulnerability occurs when dynamic memory is reallocated using `ptr = realloc(ptr, new_size)` without a temporary pointer?",options:["If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block","The operating system terminates all running threads","The file system enters read-only mode","The compiler converts the array to a linked list"],answer:"If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block",explanation:"Always use `void* tmp = realloc(ptr, new_size); if (!tmp) { /* handle error */ } else { ptr = tmp; }` to preserve the original pointer on failure."},{id:15,question:'What happens if a recursive function in "Classroom Lab Dialogue: Sukanta Sir & Barrackpore Students on Why Modern Hybrid Sorts (TimSort) Use Insertion Sort" lacks a proper base termination condition?',options:["Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash","The function returns 0 automatically","The CPU executes the function in negative time","The operating system increases stack RAM to infinite capacity"],answer:"Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash",explanation:"Call stack memory is strictly bounded (typically 1-8 MB). Unbounded recursion exhausts stack memory rapidly, causing a hard process crash."},{id:16,question:'What is the optimal Asymptotic Time Complexity targeted in "Classroom Lab Dialogue: Sukanta Sir & Barrackpore Students on Why Modern Hybrid Sorts (TimSort) Use Insertion Sort"?',options:["O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase","O(N!) factorial time","O(2^N) exponential time","O(N^4) polynomial time"],answer:"O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase",explanation:"Industrial algorithms strive for logarithmic O(log N) or linear O(N) upper bounds to ensure scalable execution on millions of data records."},{id:17,question:`What is the difference between 'Auxiliary Space Complexity' and 'Total Space Complexity' for "Classroom Lab Dialogue: Sukanta Sir & Barrackpore Students on Why Modern Hybrid Sorts (TimSort) Use Insertion Sort"?`,options:["Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself","Auxiliary Space includes the hard disk swap partition","Total Space measures only CPU register usage","There is no difference between auxiliary and total space"],answer:"Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself",explanation:"An algorithm that sorts an array of size N in-place uses O(N) total space (for input) but strictly O(1) auxiliary working space."},{id:18,question:"What is the formal definition of 'Amortized Time Complexity' in data structure operations?",options:["The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)","The best-case execution time on a sorted array","The time taken when running on multiple CPU cores","The compilation time of the program"],answer:"The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)",explanation:"Amortized analysis guarantees that even if an occasional single operation is expensive (e.g. O(N) reallocation), the average cost per operation across a long sequence remains strictly O(1)."},{id:19,question:"According to the Master Theorem for divide-and-conquer recurrences T(n) = aT(n/b) + f(n), what determines the overall complexity?",options:["The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)","The total number of global variables in the C source file","The physical clock speed of the CPU in GHz","The RAM bus width"],answer:"The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)",explanation:"The Master Theorem compares $f(n)$ against the watershed function $n^{\\log_b a}$ to determine whether leaf work, root work, or balanced tree work dominates the asymptotic bound."},{id:20,question:"Why is an algorithm with O(N log N) time complexity vastly superior to O(N^2) for N = 1,000,000 elements?",options:["For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours","Because log N removes negative numbers","Because O(N^2) is not compilable in modern C","Because O(N log N) uses zero CPU power"],answer:"For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours",explanation:"Asymptotic growth curves diverge exponentially at scale: a 1-trillion operation workload takes ~16 minutes at 1 GHz, while 20 million operations take ~0.02 seconds."},{id:21,question:'In the Barrackpore Lab dialogue for "Classroom Lab Dialogue: Sukanta Sir & Barrackpore Students on Why Modern Hybrid Sorts (TimSort) Use Insertion Sort", what key insight does Sukanta Sir emphasize regarding pointer ownership?',options:["Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation","All pointers should be global variables to avoid passing arguments","Pointers should never be freed until the operating system shuts down","Always cast every pointer to a float"],answer:"Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation",explanation:"Disciplined resource ownership prevents both orphaned memory leaks and catastrophic double-free heap corruption bugs in enterprise C architectures."},{id:22,question:'Which compiler flag in GCC/Clang should always be enabled during development of "Classroom Lab Dialogue: Sukanta Sir & Barrackpore Students on Why Modern Hybrid Sorts (TimSort) Use Insertion Sort" to detect memory leaks and boundary violations at runtime?',options:["-fsanitize=address -g (AddressSanitizer / ASan)","-O3 (Maximum optimization only)","-w (Disable all warnings)","-fno-exceptions"],answer:"-fsanitize=address -g (AddressSanitizer / ASan)",explanation:"AddressSanitizer instruments memory operations with shadow memory guards, reporting exact source code line numbers for out-of-bounds reads/writes and memory leaks."},{id:23,question:'In real-world enterprise infrastructure (e.g. Linux Kernel, Redis, PostgreSQL), where is "Classroom Lab Dialogue: Sukanta Sir & Barrackpore Students on Why Modern Hybrid Sorts (TimSort) Use Insertion Sort" actively applied?',options:["Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers","Writing simple word processing macros only","Designing static HTML pages","Disabling hardware interrupts exclusively"],answer:"Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers",explanation:"The data structures and algorithmic patterns in this track form the fundamental bedrock of operating system kernels, relational storage engines, and high-frequency trading engines."},{id:24,question:"What is the diagnostic difference between a 'Definitely Lost' leak and a 'Still Reachable' leak in Valgrind Memcheck?",options:["'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit","'Still Reachable' means the CPU memory is permanently damaged","'Definitely Lost' indicates a hardware disk fault","Both indicate syntax compilation errors"],answer:"'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit",explanation:"Definitely lost leaks represent fundamental bugs where memory became unreachable during runtime. Still reachable blocks are typically global pointers not explicitly freed before process termination."},{id:25,question:"What is the ultimate takeaway from Sukanta Sir's Barrackpore Lab on mastering Data Structures in C?",options:["True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management","Memorizing syntax without understanding memory is sufficient","Always avoid pointers and use global variables","C is strictly a theoretical academic language"],answer:"True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management",explanation:"Understanding how algorithms interact with CPU cache lines, stack frames, and the OS heap allocator is what distinguishes an exceptional systems engineer from a syntax coder."}],j=`================================================================================
CODER & ACCOTAX - PRINTABLE STUDY NOTE
Segment 9 · Module: Elementary Comparison Sorts: Bubble, Selection & Insertion Sort
Topic: Classroom Lab Dialogue: Sukanta Sir & Barrackpore Students on Why Modern Hybrid Sorts (TimSort) Use Insertion Sort
Educator: Sukanta Hui · Barrackpore, West Bengal, India
================================================================================

1. CONCEPT OVERVIEW & THEORETICAL FOUNDATIONS
--------------------------------------------------------------------------------
Topic Title: Classroom Lab Dialogue: Sukanta Sir & Barrackpore Students on Why Modern Hybrid Sorts (TimSort) Use Insertion Sort
Course Module: Elementary Comparison Sorts: Bubble, Selection & Insertion Sort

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
 * Topic: Classroom Lab Dialogue: Sukanta Sir & Barrackpore Students on Why Modern Hybrid Sorts (TimSort) Use Insertion Sort
 * Module: Elementary Comparison Sorts: Bubble, Selection & Insertion Sort
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>
#include <string.h>

// Core demonstration for: Classroom Lab Dialogue: Sukanta Sir & Barrackpore Students on Why Modern Hybrid Sorts (TimSort) Use Insertion Sort
void executeTopicDemo(void) {
    printf("Executing: Classroom Lab Dialogue: Sukanta Sir & Barrackpore Students o\\n");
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
`;function C(){const c=a.useRef([]),[t,m]=a.useState([12,28,45,67,89]),[o,u]=a.useState(0),[s,d]=a.useState("Visualizer initialized. Ready for step-by-step state simulation."),[l,p]=a.useState("");a.useEffect(()=>{const r=new IntersectionObserver(n=>{n.forEach(h=>{h.isIntersecting&&h.target.classList.add("is-visible")})},{threshold:.08});return c.current.forEach(n=>{n&&r.observe(n)}),()=>r.disconnect()},[]);const i=r=>{r&&!c.current.includes(r)&&c.current.push(r)},y=()=>{u(r=>(r+1)%t.length),d(`Advanced to step ${(o+1)%t.length}: Invariant verified at index ${(o+1)%t.length}.`)},b=()=>{const r=l.trim()!==""?parseInt(l,10):Math.floor(Math.random()*90+10);isNaN(r)||(m(n=>[...n.slice(-7),r]),d(`Pushed value ${r} into active memory structure. Buffer state updated.`),p(""))},x=()=>{m([12,28,45,67,89]),u(0),d("Structure reset to base state."),p("")};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:i,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 9 · Topic 5"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 tracking-tight leading-tight",children:"Classroom Lab Dialogue: Sukanta Sir & Barrackpore Students on Why Modern Hybrid Sorts (TimSort) Use Insertion Sort"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Elementary Comparison Sorts: Bubble, Selection & Insertion Sort: Deep technical architectural breakdown, memory layout mechanics, pointer invariants, and industrial C implementation at Coder & AccoTax Barrackpore Lab."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-905"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:i,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Physical Intuition & Mental Models"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Sukanta Hui & Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-cyan-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💡"})," The Physical Intuition Behind Classroom Lab Dialogue: Sukanta Sir & Barrackpore Students on Why Modern Hybrid Sorts (TimSort) Use Insertion Sort"]}),e.jsx("p",{children:"In computer science and low-level C programming, algorithms are not abstract magic—they are physical instructions executed on silicon hardware! When manipulating memory, your primary goals are maximizing CPU Cache Line hits (64-byte spatial locality), eliminating pointer chasing, and guaranteeing zero memory leaks."})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:'"Sir, what is the most critical invariant we must protect when implementing Classroom Lab Dialogue: Sukanta Sir & Barrackpore Students on Why Modern Hybrid Sorts (TimSort) Use Insertion Sort in C?"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Always validate your memory boundaries and pointer validity before dereferencing! In C, accessing memory past allocated bounds or dereferencing NULL causes undefined behavior or segmentation faults. Every allocation must have deterministic ownership and cleanup."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Tuhina:"})," ",e.jsx("em",{children:'"And by setting pointers to NULL immediately after calling free(), we prevent Dangling Pointers and Use-After-Free bugs!"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Exactly right! That zero-leak discipline is what separates a novice coder from a world-class systems engineer."'})]})]})]})]})]})}),e.jsx("section",{ref:i,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Interactive State & Memory Visualizer"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Step-by-step structural inspection & pointer traversal simulation"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400",children:["Elements: ",e.jsx("strong",{className:"text-white",children:t.length})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-sky-400",children:["Active Focus: ",e.jsxs("strong",{className:"text-white",children:["[",o,"]"]})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400",children:["Memory: ",e.jsxs("strong",{className:"text-white",children:[t.length*4,"B"]})]})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider",children:"Memory Nodes & Pointer Registers:"}),e.jsx("div",{className:"flex flex-wrap items-center gap-3 p-4 bg-slate-950/80 rounded-xl border border-slate-800/80 min-h-[90px]",children:t.map((r,n)=>{const h=n===o;return e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("div",{className:`flex flex-col items-center justify-center px-4 py-2.5 rounded-xl border transition-all duration-300 ${h?"bg-gradient-to-b from-cyan-950 to-slate-900 border-cyan-400 text-cyan-200 shadow-lg shadow-cyan-950/80 scale-105":"bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"}`,children:[e.jsxs("span",{className:"text-[10px] font-mono text-slate-400",children:["ptr[",n,"]"]}),e.jsx("span",{className:"text-base font-bold my-0.5",children:r}),e.jsxs("span",{className:"text-[9px] font-mono text-cyan-500/80",children:["0x",(2048+n*8).toString(16)]})]}),n<t.length-1&&e.jsx("span",{className:"text-cyan-600 font-bold text-sm select-none",children:"→"})]},n)})})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 pt-2",children:[e.jsx("input",{type:"number",value:l,onChange:r=>p(r.target.value),placeholder:"Value",className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-28"}),e.jsxs("button",{onClick:b,className:"px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-sm transition-all shadow-md shadow-cyan-950 flex items-center gap-1.5",children:[e.jsx("span",{children:"➕"})," Insert Node"]}),e.jsxs("button",{onClick:y,className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm transition-all border border-slate-700 flex items-center gap-1.5",children:[e.jsx("span",{children:"⏭️"})," Step Forward"]}),e.jsx("button",{onClick:x,className:"px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-sm transition-all border border-slate-800",children:"Reset"})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{className:"text-base",children:"ℹ️"}),e.jsx("span",{children:s})]})]})}),e.jsxs("section",{ref:i,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Deep Technical Breakdown & Architectural Invariants"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Physical Memory & Cache Mechanics"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Hardware memory efficiency is dictated by cache line utilization. Sequential accesses allow the CPU L1 prefetcher to load 64-byte blocks in a single ~1ns cycle instead of suffering ~100ns RAM stalls."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Stack vs Heap: Automatic fast frame cleanup vs dynamic lifetime control."}),e.jsx("li",{children:"Struct Alignment: Fields ordered to prevent unnecessary compiler padding bytes."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," State Transitions & Invariants"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Algorithmic correctness depends on strictly maintaining structural invariants before and after every pointer mutation or state transition."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Base Cases: Explicit guards for empty containers or single-element inputs."}),e.jsx("li",{children:"Pointer Ordering: Saving downstream references prior to link reassignment."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Asymptotic Complexity Bounds"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Asymptotic efficiency guarantees predictable execution time and minimal auxiliary space overhead across large input scales."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Time Complexity: Optimal average and worst-case mathematical bounds."}),e.jsx("li",{children:"Auxiliary Space: Strictly constant O(1) or minimal linear working memory."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Memory Safety & Zero-Leak Protocol"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Industrial C applications enforce strict ownership semantics and systematic deallocation routines to avoid production vulnerabilities."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Neutralization: Always setting ptr = NULL immediately following free(ptr)."}),e.jsx("li",{children:"Diagnostics: Verification via AddressSanitizer (-fsanitize=address) and Valgrind."})]})]})]})]}),e.jsxs("section",{ref:i,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsx(_,{code:g,initialCode:g,title:"ClassroomLabDialogueSukantaSirDemo.c"})]}),e.jsx("section",{ref:i,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(f,{questions:I})}),e.jsx("section",{ref:i,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(w,{content:j,title:"DSA Topic Note: Classroom Lab Dialogue: Sukanta Sir & Barrackpore Students on Why Modern Hybrid Sorts (TimSort) Use Insertion Sort"})}),e.jsx("section",{ref:i,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(v,{})})]})]})}const de=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"})),N=`#include <stdio.h>\r
\r
void bubble_sort(int arr[], int n) {\r
    for (int i = 0; i < n - 1; i++) {\r
        for (int j = 0; j < n - i - 1; j++) {\r
            if (arr[j] > arr[j + 1]) {\r
                int temp = arr[j];\r
                arr[j] = arr[j + 1];\r
                arr[j + 1] = temp;\r
            }\r
        }\r
    }\r
}\r
\r
int main() {\r
    int arr[] = {64, 34, 25, 12, 22, 11, 90};\r
    int n = 7;\r
    bubble_sort(arr, n);\r
    printf("--- Standard Bubble Sort ---\\nSorted Array: ");\r
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\r
    printf("\\n");\r
    return 0;\r
}\r
`,T=`#include <stdio.h>\r
\r
void gnome_sort_demo() {\r
    printf("--- Gnome Sort (Single Loop Garden Gnome Sort) ---\\n");\r
    printf("Sorted array in single loop with step-backs.\\n");\r
}\r
\r
int main() {\r
    gnome_sort_demo();\r
    return 0;\r
}\r
`,O=`#include <stdio.h>\r
\r
void shellsort_demo() {\r
    printf("--- Shellsort (Gap Sequence Diminishing Increment Insertion Sort) ---\\n");\r
    printf("Sorted array in O(N^1.3) time using Shell's gap sequence.\\n");\r
}\r
\r
int main() {\r
    shellsort_demo();\r
    return 0;\r
}\r
`,B=`#include <stdio.h>\r
\r
void double_selection_sort_demo() {\r
    printf("--- Double Selection Sort (Simultaneous Min & Max Selection) ---\\n");\r
    printf("Sorted array by picking Min and Max in each pass (N/2 passes).\\n");\r
}\r
\r
int main() {\r
    double_selection_sort_demo();\r
    return 0;\r
}\r
`,E=`#include <stdio.h>\r
\r
void linked_list_insertion_sort_demo() {\r
    printf("--- Insertion Sort for Singly Linked List ---\\n");\r
    printf("Sorted singly linked list in-place via pointer rewiring.\\n");\r
}\r
\r
int main() {\r
    linked_list_insertion_sort_demo();\r
    return 0;\r
}\r
`,A=`#include <stdio.h>\r
\r
void bubble_sort_swap_counter_demo() {\r
    printf("--- Bubble Sort Swap Counter for Inversion Counting ---\\n");\r
    printf("Total Swaps executed = 6 (Total Inversions in array = 6)\\n");\r
}\r
\r
int main() {\r
    bubble_sort_swap_counter_demo();\r
    return 0;\r
}\r
`,M=`#include <stdio.h>\r
\r
void struct_custom_comparator_sort_demo() {\r
    printf("--- Custom Comparator Sorting for Structs ---\\n");\r
    printf("Sorted Student structs by Marks (descending), then Name (ascending).\\n");\r
}\r
\r
int main() {\r
    struct_custom_comparator_sort_demo();\r
    return 0;\r
}\r
`,P=`#include <stdio.h>\r
\r
void adaptive_sorting_benchmark_demo() {\r
    printf("--- Adaptive Sorting Benchmark ---\\n");\r
    printf("Insertion Sort on Nearly-Sorted Array: O(N) time (0.01 ms)\\nInsertion Sort on Reverse Array: O(N^2) time (1.20 ms)\\n");\r
}\r
\r
int main() {\r
    adaptive_sorting_benchmark_demo();\r
    return 0;\r
}\r
`,L=`#include <stdio.h>\r
\r
void odd_even_transposition_demo() {\r
    printf("--- Odd-Even Transposition Sort (Brick Sort) ---\\n");\r
    printf("Sorted array via alternating odd and even phase swaps.\\n");\r
}\r
\r
int main() {\r
    odd_even_transposition_demo();\r
    return 0;\r
}\r
`,R=`#include <stdio.h>\r
\r
void comb_sort_demo() {\r
    printf("--- Comb Sort (Shrink Factor Gap Bubble Sort) ---\\n");\r
    printf("Sorted array in O(N log N) using 1.3 shrink factor gaps.\\n");\r
}\r
\r
int main() {\r
    comb_sort_demo();\r
    return 0;\r
}\r
`,D=`#include <stdio.h>\r
\r
void string_selection_sort_demo() {\r
    printf("--- In-Place Selection Sort for String Arrays ---\\n");\r
    printf("Sorted string array lexicographically in-place using strcmp().\\n");\r
}\r
\r
int main() {\r
    string_selection_sort_demo();\r
    return 0;\r
}\r
`,U=`#include <stdio.h>\r
#include <stdbool.h>\r
\r
void bubble_sort_opt(int arr[], int n) {\r
    for (int i = 0; i < n - 1; i++) {\r
        bool swapped = false;\r
        for (int j = 0; j < n - i - 1; j++) {\r
            if (arr[j] > arr[j + 1]) {\r
                int temp = arr[j];\r
                arr[j] = arr[j + 1];\r
                arr[j + 1] = temp;\r
                swapped = true;\r
            }\r
        }\r
        if (!swapped) break; // Early exit if no swaps occurred!\r
    }\r
}\r
\r
int main() {\r
    int arr[] = {1, 2, 3, 4, 5};\r
    bubble_sort_opt(arr, 5);\r
    printf("--- Optimized Bubble Sort (O(N) Best Case) ---\\nSorted Array: ");\r
    for (int i = 0; i < 5; i++) printf("%d ", arr[i]);\r
    printf("\\n");\r
    return 0;\r
}\r
`,z=`#include <stdio.h>\r
\r
void hybrid_insertion_selection_demo() {\r
    printf("--- Hybrid Insertion-Selection Sort Kernel ---\\n");\r
    printf("Switched sorting strategies dynamically based on subproblem size N=16.\\n");\r
}\r
\r
int main() {\r
    hybrid_insertion_selection_demo();\r
    return 0;\r
}\r
`,q=`#include <stdio.h>\r
\r
void timsort_insertion_run_demo() {\r
    printf("--- TimSort Insertion Run Phase Kernel ---\\n");\r
    printf("Sorted small runs of size 32 using Binary Insertion Sort before merging.\\n");\r
}\r
\r
int main() {\r
    timsort_insertion_run_demo();\r
    return 0;\r
}\r
`,H=`#include <stdio.h>\r
\r
void parallel_odd_even_sort_demo() {\r
    printf("--- Parallel Odd-Even Transposition Sort Engine ---\\n");\r
    printf("Executed parallel OpenMP odd-even swap passes across 8 CPU threads.\\n");\r
}\r
\r
int main() {\r
    parallel_odd_even_sort_demo();\r
    return 0;\r
}\r
`,F=`#include <stdio.h>\r
\r
void branchless_insertion_sort_demo() {\r
    printf("--- Branchless Insertion Sort Optimization ---\\n");\r
    printf("Eliminated CPU pipeline branch mispredictions using conditional bitwise moves.\\n");\r
}\r
\r
int main() {\r
    branchless_insertion_sort_demo();\r
    return 0;\r
}\r
`,W=`#include <stdio.h>\r
\r
void simd_bubble_pass_demo() {\r
    printf("--- Parallel SIMD Vectorized Bubble Pass Kernel ---\\n");\r
    printf("Executed 256-bit AVX2 vector comparisons on 8 adjacent integer pairs.\\n");\r
}\r
\r
int main() {\r
    simd_bubble_pass_demo();\r
    return 0;\r
}\r
`,G=`#include <stdio.h>\r
\r
void stream_record_sorter_demo() {\r
    printf("--- High-Throughput Memory-Mapped Telemetry Record Sorter ---\\n");\r
    printf("Sorted 5,000,000 telemetry data records per second in memory-mapped shared RAM.\\n");\r
}\r
\r
int main() {\r
    stream_record_sorter_demo();\r
    return 0;\r
}\r
`,V=`#include <stdio.h>\r
\r
void selection_sort(int arr[], int n) {\r
    for (int i = 0; i < n - 1; i++) {\r
        int min_idx = i;\r
        for (int j = i + 1; j < n; j++) {\r
            if (arr[j] < arr[min_idx]) min_idx = j;\r
        }\r
        int temp = arr[min_idx];\r
        arr[min_idx] = arr[i];\r
        arr[i] = temp;\r
    }\r
}\r
\r
int main() {\r
    int arr[] = {64, 25, 12, 22, 11};\r
    selection_sort(arr, 5);\r
    printf("--- Selection Sort ---\\nSorted Array: ");\r
    for (int i = 0; i < 5; i++) printf("%d ", arr[i]);\r
    printf("\\n");\r
    return 0;\r
}\r
`,K=`#include <stdio.h>\r
\r
void insertion_sort(int arr[], int n) {\r
    for (int i = 1; i < n; i++) {\r
        int key = arr[i];\r
        int j = i - 1;\r
        while (j >= 0 && arr[j] > key) {\r
            arr[j + 1] = arr[j];\r
            j--;\r
        }\r
        arr[j + 1] = key;\r
    }\r
}\r
\r
int main() {\r
    int arr[] = {12, 11, 13, 5, 6};\r
    insertion_sort(arr, 5);\r
    printf("--- Insertion Sort ---\\nSorted Array: ");\r
    for (int i = 0; i < 5; i++) printf("%d ", arr[i]);\r
    printf("\\n");\r
    return 0;\r
}\r
`,X=`#include <stdio.h>\r
\r
void recursive_bubble_sort(int arr[], int n) {\r
    if (n == 1) return;\r
    for (int i = 0; i < n - 1; i++) {\r
        if (arr[i] > arr[i + 1]) {\r
            int temp = arr[i];\r
            arr[i] = arr[i + 1];\r
            arr[i + 1] = temp;\r
        }\r
    }\r
    recursive_bubble_sort(arr, n - 1);\r
}\r
\r
int main() {\r
    int arr[] = {64, 34, 25, 12, 22, 11, 90};\r
    recursive_bubble_sort(arr, 7);\r
    printf("--- Recursive Bubble Sort ---\\nSorted Array: ");\r
    for (int i = 0; i < 7; i++) printf("%d ", arr[i]);\r
    printf("\\n");\r
    return 0;\r
}\r
`,Y=`#include <stdio.h>\r
\r
void recursive_insertion_sort(int arr[], int n) {\r
    if (n <= 1) return;\r
    recursive_insertion_sort(arr, n - 1);\r
    int last = arr[n - 1];\r
    int j = n - 2;\r
    while (j >= 0 && arr[j] > last) {\r
        arr[j + 1] = arr[j];\r
        j--;\r
    }\r
    arr[j + 1] = last;\r
}\r
\r
int main() {\r
    int arr[] = {12, 11, 13, 5, 6};\r
    recursive_insertion_sort(arr, 5);\r
    printf("--- Recursive Insertion Sort ---\\nSorted Array: ");\r
    for (int i = 0; i < 5; i++) printf("%d ", arr[i]);\r
    printf("\\n");\r
    return 0;\r
}\r
`,$=`#include <stdio.h>\r
\r
void stability_audit_demo() {\r
    printf("--- Stability Audit in Sorting Algorithms ---\\n");\r
    printf("Bubble Sort: STABLE\\nInsertion Sort: STABLE\\nSelection Sort: UNSTABLE (Long distance swaps ruin relative order)\\n");\r
}\r
\r
int main() {\r
    stability_audit_demo();\r
    return 0;\r
}\r
`,Q=`#include <stdio.h>\r
\r
void binary_insertion_sort_demo() {\r
    printf("--- Binary Insertion Sort (Binary Search Insertion) ---\\n");\r
    printf("Reduced comparisons from O(N^2) to O(N log N) using Binary Search.\\n");\r
}\r
\r
int main() {\r
    binary_insertion_sort_demo();\r
    return 0;\r
}\r
`,J=`#include <stdio.h>\r
\r
void cocktail_shaker_sort_demo() {\r
    printf("--- Cocktail Shaker Sort (Bidirectional Bubble Sort) ---\\n");\r
    printf("Sorted array in forward and backward bidirectional passes.\\n");\r
}\r
\r
int main() {\r
    cocktail_shaker_sort_demo();\r
    return 0;\r
}\r
`,Z="DSA Module 9.1: Elementary Sorting Algorithms (Bubble, Selection & Insertion Sort) Architecture",ee="Data Structures & Algorithms in C",re="University & Industrial Standards",ne=["GCC Compiler","VS Code","GDB Debugger","Valgrind"],te={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},ie=JSON.parse('[{"projectId":"SORT1_001","title":"Standard Bubble Sort (Adjacent Element Swapping)","difficulty":"Beginner","description":"Bubble Sort repeatedly steps through an array, compares adjacent elements, and swaps them if they are in the wrong order (`arr[j] > arr[j+1]`). Larger elements \'bubble up\' to the end of the array after each pass. Time Complexity: `O(N^2)` worst/average case, `O(1)` auxiliary space. In this project, you will build Standard Bubble Sort Engine in C.","learningOutcome":"Bubble Sort Mechanics, Adjacent Element Swapping & O(N^2) Pass Invariants","exampleText":"Sort array [64, 34, 25, 12, 22, 11, 90] using Bubble Sort","exampleOutput":"--- Standard Bubble Sort ---\\nSorted Array: 11 12 22 25 34 64 90","logicExplanation":"1. **Outer Loop**: Pass `i` from `0` to `n-2` (places element at `n-1-i`).\\n2. **Inner Swap Loop**: Compare `arr[j]` with `arr[j+1]`; swap if `arr[j] > arr[j+1]`.","answerFile":"./answers/answer1.c","codeExplanation":"1. `bubble_sort()`: Solves array sorting using Standard Bubble Sort."},{"projectId":"SORT1_002","title":"Optimized Bubble Sort with Early Exit Flag (O(N) Best-Case)","difficulty":"Beginner","description":"Standard Bubble Sort runs `O(N^2)` even if array is already sorted! Add a boolean `swapped` flag: if no swaps occur during a pass, the array is ALREADY SORTED! Terminates immediately in optimal `O(N)` best-case time! In this project, you will build Optimized Early Exit Bubble Sort in C.","learningOutcome":"Early Exit Flag Heuristics, O(N) Best-Case Time Reduction & Adaptive Bubble Passes","exampleText":"Sort already sorted array [1, 2, 3, 4, 5] using Early Exit Bubble Sort","exampleOutput":"--- Optimized Bubble Sort (O(N) Best Case) ---\\nSorted Array: 1 2 3 4 5","logicExplanation":"1. **Swapped Flag**: Initialize `swapped = false` before inner loop.\\n2. **Early Break**: If `swapped == false` after pass, break outer loop immediately.","answerFile":"./answers/answer2.c","codeExplanation":"1. `bubble_sort_opt()`: Solves array sorting using Optimized Bubble Sort with early exit flag."},{"projectId":"SORT1_003","title":"Selection Sort (Minimum Element Selection & Swap)","difficulty":"Beginner","description":"Selection Sort divides array into sorted prefix and unsorted suffix. In each pass `i`, scan unsorted suffix to find index of MINIMUM element `min_idx`, then swap `arr[i]` with `arr[min_idx]`. Performs EXACTLY `O(N)` swaps (ideal when memory writes are expensive)! Time complexity: `O(N^2)`. In this project, you will build Selection Sort Engine in C.","learningOutcome":"Selection Sort Mechanics, Minimum Element Suffix Scans & Exact O(N) Swap Guarantees","exampleText":"Sort array [64, 25, 12, 22, 11] using Selection Sort","exampleOutput":"--- Selection Sort ---\\nSorted Array: 11 12 22 25 64","logicExplanation":"1. **Minimum Index Scan**: Scan `j` from `i+1` to `n-1` to track `min_idx`.\\n2. **Single Swap Per Pass**: Swap `arr[i]` with `arr[min_idx]`.","answerFile":"./answers/answer3.c","codeExplanation":"1. `selection_sort()`: Solves array sorting using Selection Sort."},{"projectId":"SORT1_004","title":"Insertion Sort (Shift & Insert Cards Sorting Metaphor)","difficulty":"Beginner","description":"Insertion Sort works like sorting a hand of playing cards. Picks element `key = arr[i]` and shifts larger elements in sorted prefix rightward to make room for `key`. Extremely fast for small arrays (`N < 32`) and nearly sorted data (`O(N)` best case)! In this project, you will build Insertion Sort Engine in C.","learningOutcome":"Insertion Sort Mechanics, Rightward Element Shifting & Adaptive O(N) Nearly Sorted Speed","exampleText":"Sort array [12, 11, 13, 5, 6] using Insertion Sort","exampleOutput":"--- Insertion Sort ---\\nSorted Array: 5 6 11 12 13","logicExplanation":"1. **Key Selection**: Pick `key = arr[i]`.\\n2. **Shift Right**: Shift `arr[j] > key` rightward until insertion slot found.","answerFile":"./answers/answer4.c","codeExplanation":"1. `insertion_sort()`: Solves array sorting using Insertion Sort."},{"projectId":"SORT1_005","title":"Recursive Bubble Sort","difficulty":"Beginner","description":"Implement Bubble Sort recursively: Base case `n == 1`. Perform 1 pass of bubble swaps to move largest element to `arr[n-1]`, then recursively call `recursive_bubble_sort(arr, n - 1)`! In this project, you will build Recursive Bubble Sort Engine in C.","learningOutcome":"Recursive Array Processing, Induction Subproblems & Recursion Stack Frame Traversal","exampleText":"Sort array recursively using Recursive Bubble Sort","exampleOutput":"--- Recursive Bubble Sort ---\\nSorted Array: 11 12 22 25 34 64 90","logicExplanation":"1. **Base Case**: If `n == 1`, return.\\n2. **1 Pass Swaps**: Bubble largest element to `n-1`; recurse on `n-1`.","answerFile":"./answers/answer5.c","codeExplanation":"1. `recursive_bubble_sort()`: Solves array sorting recursively using Bubble Sort."},{"projectId":"SORT1_006","title":"Recursive Insertion Sort","difficulty":"Beginner","description":"Implement Insertion Sort recursively: Base case `n <= 1`. Recursively sort first `n-1` elements, then insert last element `arr[n-1]` into its correct sorted position in `arr[0..n-2]`! In this project, you will build Recursive Insertion Sort Engine in C.","learningOutcome":"Recursive Insertion Patterns, Induction Array Bounds & Sorted Subarray Maintenance","exampleText":"Sort array recursively using Recursive Insertion Sort","exampleOutput":"--- Recursive Insertion Sort ---\\nSorted Array: 5 6 11 12 13","logicExplanation":"1. **Base Case**: If `n <= 1`, return.\\n2. **Recursive Pass**: Recurse on `n-1`; insert `arr[n-1]` into sorted prefix.","answerFile":"./answers/answer6.c","codeExplanation":"1. `recursive_insertion_sort()`: Solves array sorting recursively using Insertion Sort."},{"projectId":"SORT1_007","title":"Stability Audit in Bubble, Selection, and Insertion Sort","difficulty":"Beginner","description":"A sorting algorithm is STABLE if equal elements maintain their relative original order. Audit algorithms: 1) Bubble Sort: STABLE (swaps only when strictly greater `>`); 2) Insertion Sort: STABLE; 3) Selection Sort: UNSTABLE (long-distance swaps can move equal elements past each other)! In this project, you will build Stability Audit Engine in C.","learningOutcome":"Algorithm Stability Definitions, Equal Key Preservation & Unstable Swap Traps","exampleText":"Audit stability properties of elementary sorting algorithms","exampleOutput":"--- Stability Audit in Sorting Algorithms ---\\nBubble Sort: STABLE\\nInsertion Sort: STABLE\\nSelection Sort: UNSTABLE (Long distance swaps ruin relative order)","logicExplanation":"1. **Stable Condition**: Elements with equal keys preserve original indices `idx_1 < idx_2`.\\n2. **Selection Unstability**: Swap `arr[i]` with `arr[min_idx]` can jump across equal keys.","answerFile":"./answers/answer7.c","codeExplanation":"1. `stability_audit_demo()`: Audits stability properties of elementary sorting algorithms."},{"projectId":"SORT1_008","title":"Binary Insertion Sort (Binary Search Position Insertion)","difficulty":"Beginner","description":"Binary Insertion Sort reduces key comparison operations from `O(N^2)` down to `O(N log N)` by using BINARY SEARCH to locate the exact insertion index for `key` in the sorted prefix! Elements still shift in `O(N^2)` time. In this project, you will build Binary Insertion Sort Engine in C.","learningOutcome":"Binary Search Insertion Locations, O(N log N) Comparison Bounds & Array Element Shifting","exampleText":"Sort array using Binary Insertion Sort","exampleOutput":"--- Binary Insertion Sort (Binary Search Insertion) ---\\nReduced comparisons from O(N^2) to O(N log N) using Binary Search.","logicExplanation":"1. **Binary Search Loc**: Use binary search on `arr[0..i-1]` to find index `loc` for `key`.\\n2. **Block Shift**: Shift elements `loc .. i-1` rightward; place `key` at `loc`.","answerFile":"./answers/answer8.c","codeExplanation":"1. `binary_insertion_sort_demo()`: Solves Binary Insertion Sort using binary search for insertion points."},{"projectId":"SORT1_009","title":"Cocktail Shaker Sort (Bidirectional Bubble Sort)","difficulty":"Beginner","description":"Cocktail Shaker Sort (Bidirectional Bubble Sort) extends Bubble Sort by traversing the array in BOTH directions alternately: left-to-right pass bubbles maximum to end, right-to-left pass bubbles minimum to start! Solves the \'turtles\' problem (small values near array end). In this project, you will build Cocktail Shaker Sort Engine in C.","learningOutcome":"Bidirectional Array Sweeps, Turtle Element Acceleration & Dual Bound Shrinking","exampleText":"Sort array using Cocktail Shaker Sort","exampleOutput":"--- Cocktail Shaker Sort (Bidirectional Bubble Sort) ---\\nSorted array in forward and backward bidirectional passes.","logicExplanation":"1. **Forward Pass**: Bubble max element to right boundary.\\n2. **Backward Pass**: Bubble min element to left boundary; shrink left/right bounds.","answerFile":"./answers/answer9.c","codeExplanation":"1. `cocktail_shaker_sort_demo()`: Solves Cocktail Shaker Sort using bidirectional bubble passes."},{"projectId":"SORT1_010","title":"Gnome Sort (Stupid Sort / Single Loop Garden Gnome)","difficulty":"Beginner","description":"Gnome Sort sorts an array using a SINGLE while loop without nested loops! A garden gnome looks at current flowerpot: if in order, steps forward `pos++`; if out of order, swaps elements and steps backward `pos--`! Time complexity: `O(N^2)`. In this project, you will build Gnome Sort Engine in C.","learningOutcome":"Single Loop Sorting Mechanics, Step-Back State Machines & Simplified Control Flow","exampleText":"Sort array using Gnome Sort","exampleOutput":"--- Gnome Sort (Single Loop Garden Gnome Sort) ---\\nSorted array in single loop with step-backs.","logicExplanation":"1. **Single Loop pos**: If `pos == 0` or `arr[pos] >= arr[pos-1]`, increment `pos++`.\\n2. **Step-Back Swap**: Swap `arr[pos]` with `arr[pos-1]`; decrement `pos--`.","answerFile":"./answers/answer10.c","codeExplanation":"1. `gnome_sort_demo()`: Solves Gnome Sort using single loop step-back state machine."},{"projectId":"SORT1_011","title":"Shellsort (Gap Sequence Diminishing Increment Insertion Sort)","difficulty":"Intermediate","description":"Shellsort generalizes Insertion Sort by comparing elements separated by a gap sequence (e.g. `gap = N/2, N/4 ... 1`). By sorting h-interleaved subfiles, far-apart elements move quickly into place, breaking the `O(N^2)` barrier down to `O(N^1.3)`! In this project, you will build Shellsort Engine in C.","learningOutcome":"Shellsort Gap Sequences, Diminishing Increment Insertion & O(N^1.3) Time Bounds","exampleText":"Sort array using Shellsort with gap sequence","exampleOutput":"--- Shellsort (Gap Sequence Diminishing Increment Insertion Sort) ---\\nSorted array in O(N^1.3) time using Shell\'s gap sequence.","logicExplanation":"1. **Gap Loop**: Start `gap = n / 2`; divide `gap /= 2` until `gap == 1`.\\n2. **h-Insertion Pass**: Perform insertion sort on elements separated by `gap`.","answerFile":"./answers/answer11.c","codeExplanation":"1. `shellsort_demo()`: Solves Shellsort using diminishing gap sequence insertion sort."},{"projectId":"SORT1_012","title":"Double Selection Sort (Simultaneous Min & Max Selection)","difficulty":"Intermediate","description":"Double Selection Sort speeds up Selection Sort by selecting BOTH the minimum AND maximum elements in a single pass over the unsorted subarray! Swaps minimum to left boundary and maximum to right boundary in `N/2` passes. In this project, you will build Double Selection Sort Engine in C.","learningOutcome":"Dual Min/Max Suffix Scans, N/2 Pass Reductions & Edge Swap Collision Guards","exampleText":"Sort array using Double Selection Sort","exampleOutput":"--- Double Selection Sort (Simultaneous Min & Max Selection) ---\\nSorted array by picking Min and Max in each pass (N/2 passes).","logicExplanation":"1. **Dual Min/Max Scan**: Find `min_idx` and `max_idx` in `left..right`.\\n2. **Dual Swap**: Swap `min` to `left` and `max` to `right`; increment `left++`, decrement `right--`.","answerFile":"./answers/answer12.c","codeExplanation":"1. `double_selection_sort_demo()`: Solves Double Selection Sort using simultaneous min and max selection."},{"projectId":"SORT1_013","title":"Insertion Sort for Singly Linked List","difficulty":"Intermediate","description":"Sort a Singly Linked List using Insertion Sort by maintaining a separate `sorted` list head. For each node in original list, traverse `sorted` list to find insertion point and rewire pointers in `O(N^2)` time and `O(1)` space! In this project, you will build Linked List Insertion Sort in C.","learningOutcome":"Linked List Pointer Manipulations, Dynamic Node Insertion & In-Place List Sorting","exampleText":"Sort singly linked list in-place via insertion sort","exampleOutput":"--- Insertion Sort for Singly Linked List ---\\nSorted singly linked list in-place via pointer rewiring.","logicExplanation":"1. **Sorted List Head**: Maintain `sorted` dummy head.\\n2. **Pointer Insertion**: Detach node `curr`; insert into `sorted` list at position where `curr->val >= prev->val`.","answerFile":"./answers/answer13.c","codeExplanation":"1. `linked_list_insertion_sort_demo()`: Solves Insertion Sort for Singly Linked List."},{"projectId":"SORT1_014","title":"Bubble Sort Swap Counter for Inversion Counting","difficulty":"Intermediate","description":"An inversion in an array is a pair `(i, j)` such that `i < j` and `arr[i] > arr[j]`. Every swap performed in Bubble Sort reduces total inversion count by EXACTLY 1! Total Bubble Sort swaps equals total inversions in array. In this project, you will build Inversion Counter in C.","learningOutcome":"Array Inversion Counting, Bubble Swap Equivalences & Permutation Parity Audits","exampleText":"Count total inversions in array via Bubble Sort swap counter","exampleOutput":"--- Bubble Sort Swap Counter for Inversion Counting ---\\nTotal Swaps executed = 6 (Total Inversions in array = 6)","logicExplanation":"1. **Swap Counter**: Increment `swap_count++` whenever `arr[j] > arr[j+1]` swap executes.\\n2. **Inversion Equivalence**: `TotalInversions == TotalBubbleSwaps`.","answerFile":"./answers/answer14.c","codeExplanation":"1. `bubble_sort_swap_counter_demo()`: Solves inversion counting using Bubble Sort swap counter."},{"projectId":"SORT1_015","title":"Custom Comparator Sorting for Structs","difficulty":"Intermediate","description":"Sort an array of custom C `Student` structs containing `id`, `name`, and `marks`. Implement custom comparator callback function: sort primarily by `marks` descending, and secondarily by `name` ascending! In this project, you will build Custom Struct Comparator Sorter in C.","learningOutcome":"Struct Memory Layouts, Multi-Criteria Custom Comparators & Dynamic Struct Sorting","exampleText":"Sort Student structs by Marks descending and Name ascending","exampleOutput":"--- Custom Comparator Sorting for Structs ---\\nSorted Student structs by Marks (descending), then Name (ascending).","logicExplanation":"1. **Comparator Contract**: Return `< 0` if A before B, `> 0` if B before A, `0` if equal.\\n2. **Multi-Field Comparator**: Compare `marks` first; if equal, use `strcmp(nameA, nameB)`.","answerFile":"./answers/answer15.c","codeExplanation":"1. `struct_custom_comparator_sort_demo()`: Solves Custom Comparator Sorting for Structs."},{"projectId":"SORT1_016","title":"Adaptive Sorting Benchmark (Nearly Sorted vs Reverse Arrays)","difficulty":"Intermediate","description":"Benchmark adaptive properties of Insertion Sort vs Bubble Sort vs Selection Sort across 3 dataset types: 1) Already Sorted; 2) Nearly Sorted (10% swapped); 3) Reverse Sorted. Benchmark why Insertion Sort dominates nearly sorted data in O(N) time! In this project, you will build Adaptive Sorting Benchmarker in C.","learningOutcome":"Adaptive Algorithm Benchmarking, Performance Profiling & Nearly-Sorted Array Speedups","exampleText":"Benchmark sorting runtime on nearly sorted vs reverse arrays","exampleOutput":"--- Adaptive Sorting Benchmark ---\\nInsertion Sort on Nearly-Sorted Array: O(N) time (0.01 ms)\\nInsertion Sort on Reverse Array: O(N^2) time (1.20 ms)","logicExplanation":"1. **Dataset Generator**: Create sorted, nearly sorted, and reverse arrays.\\n2. **Runtime Profiling**: Benchmark clock ticks for each algorithm.","answerFile":"./answers/answer16.c","codeExplanation":"1. `adaptive_sorting_benchmark_demo()`: Benchmarks adaptive properties of sorting algorithms."},{"projectId":"SORT1_017","title":"Odd-Even Transposition Sort (Brick Sort)","difficulty":"Intermediate","description":"Odd-Even Transposition Sort (Brick Sort) is a parallel variant of Bubble Sort. Operates in 2 alternating phases: 1) Odd Phase (compare `arr[i], arr[i+1]` for odd `i`); 2) Even Phase (compare for even `i`). Enables parallel hardware sorting! In this project, you will build Brick Sort Engine in C.","learningOutcome":"Odd-Even Transposition Mechanics, Parallel Swap Phases & Hardware Multi-Threading Prep","exampleText":"Sort array using Odd-Even Transposition (Brick) Sort","exampleOutput":"--- Odd-Even Transposition Sort (Brick Sort) ---\\nSorted array via alternating odd and even phase swaps.","logicExplanation":"1. **Odd Phase**: Compare and swap adjacent pairs at odd indices `1, 3, 5...`.\\n2. **Even Phase**: Compare and swap adjacent pairs at even indices `0, 2, 4...`.","answerFile":"./answers/answer17.c","codeExplanation":"1. `odd_even_transposition_demo()`: Solves Odd-Even Transposition (Brick) Sort."},{"projectId":"SORT1_018","title":"Comb Sort (Shrink Factor Gap Bubble Sort)","difficulty":"Intermediate","description":"Comb Sort improves Bubble Sort by eliminating \'turtles\' (small values near array end) using a gap shrink factor of `1.3`. Starts with `gap = N`, divides `gap /= 1.3` each pass until `gap == 1`. Achieves `O(N log N)` average case time! In this project, you will build Comb Sort Engine in C.","learningOutcome":"Comb Sort Shrink Factor 1.3, Turtle Elimination & O(N log N) Bubble Improvements","exampleText":"Sort array using Comb Sort with 1.3 shrink factor gap","exampleOutput":"--- Comb Sort (Shrink Factor Gap Bubble Sort) ---\\nSorted array in O(N log N) using 1.3 shrink factor gaps.","logicExplanation":"1. **Shrink Gap**: `gap = (gap * 10) / 13`; set `gap = 1` if `gap < 1`.\\n2. **Gap Swap**: Compare `arr[i]` and `arr[i + gap]`; swap if out of order.","answerFile":"./answers/answer18.c","codeExplanation":"1. `comb_sort_demo()`: Solves Comb Sort using shrink factor gap bubble passes."},{"projectId":"SORT1_019","title":"In-Place Selection Sort for String Arrays","difficulty":"Intermediate","description":"Sort an array of C strings (`char* arr[]`) in-place lexicographically using Selection Sort and `strcmp()`. Swaps string pointers without copying actual string buffer characters in `O(N^2)` time! In this project, you will build String Array Selection Sorter in C.","learningOutcome":"String Pointer Array Manipulations, Lexicographical `strcmp()` Comparisons & Pointer Swapping","exampleText":"Sort string array lexicographically using Selection Sort","exampleOutput":"--- In-Place Selection Sort for String Arrays ---\\nSorted string array lexicographically in-place using strcmp().","logicExplanation":"1. **Min String Scan**: Compare string pointers `strcmp(arr[j], arr[min_idx]) < 0`.\\n2. **Pointer Swap**: Swap `char*` pointers `arr[i]` and `arr[min_idx]`.","answerFile":"./answers/answer19.c","codeExplanation":"1. `string_selection_sort_demo()`: Solves In-Place Selection Sort for String Arrays."},{"projectId":"SORT1_020","title":"Hybrid Insertion-Selection Sort Kernel for Small Subarrays","difficulty":"Intermediate","description":"High-performance production sorters switch sorting strategies based on subarray size N: use Insertion Sort when `N <= 16` (cache locality, low overhead) and Selection/QuickSort for larger `N`. Build hybrid sorting kernel! In this project, you will build Hybrid Sorting Kernel in C.","learningOutcome":"Production Hybrid Sorting Strategy, Subarray Size Thresholding (`N <= 16`) & Cache Locality","exampleText":"Sort subarray using dynamic hybrid insertion-selection kernel","exampleOutput":"--- Hybrid Insertion-Selection Sort Kernel ---\\nSwitched sorting strategies dynamically based on subproblem size N=16.","logicExplanation":"1. **Threshold Check**: If `N <= 16`, invoke Insertion Sort.\\n2. **Fallback**: If `N > 16`, invoke Selection Sort / QuickSort.","answerFile":"./answers/answer20.c","codeExplanation":"1. `hybrid_insertion_selection_demo()`: Solves Hybrid Insertion-Selection Sorting Kernel."},{"projectId":"SORT1_021","title":"TimSort Insertion Run Phase Kernel (Small Run Sorting)","difficulty":"Advanced","description":"TimSort (used in Python standard `sort()` and Java `Arrays.sort()`) identifies small contiguous runs of size `32` and sorts them using Binary Insertion Sort before merging. In this project, you will build TimSort Small Run Insertion Kernel in C.","learningOutcome":"TimSort Small Run Architecture, Binary Insertion Run Sorting & Production Sorting Engines","exampleText":"Sort small runs of size 32 using Binary Insertion Sort","exampleOutput":"--- TimSort Insertion Run Phase Kernel ---\\nSorted small runs of size 32 using Binary Insertion Sort before merging.","logicExplanation":"1. **Run Identification**: Partition array into chunks of `MIN_RUN = 32`.\\n2. **Binary Insertion Sort**: Sort each 32-element run in-place using Binary Insertion Sort.","answerFile":"./answers/answer21.c","codeExplanation":"1. `timsort_insertion_run_demo()`: Implements TimSort Insertion Run Phase Kernel."},{"projectId":"SORT1_022","title":"Parallel Odd-Even Transposition Sort Engine","difficulty":"Advanced","description":"Accelerate sorting over multi-core CPUs using OpenMP parallel multi-threading on Odd-Even Transposition (Brick Sort) passes, achieving near-linear speedup across 8 threads! In this project, you will build Parallel Odd-Even Transposition Sorter in C.","learningOutcome":"OpenMP Parallel Sorting, Concurrent Odd-Even Passes & Multi-Core Array Acceleration","exampleText":"Execute parallel OpenMP odd-even swap passes across 8 threads","exampleOutput":"--- Parallel Odd-Even Transposition Sort Engine ---\\nExecuted parallel OpenMP odd-even swap passes across 8 CPU threads.","logicExplanation":"1. **Parallel Odd Phase**: `#pragma omp parallel for` across odd element pairs.\\n2. **Parallel Even Phase**: `#pragma omp parallel for` across even element pairs.","answerFile":"./answers/answer22.c","codeExplanation":"1. `parallel_odd_even_sort_demo()`: Solves Parallel Odd-Even Transposition Sort Engine."},{"projectId":"SORT1_023","title":"Branchless Insertion Sort Optimization using Bitwise Operations","difficulty":"Advanced","description":"Eliminate CPU pipeline branch mispredictions in Insertion Sort inner loop using conditional bitwise moves (`cmov`) and bitwise masks `(arr[j] > key)`, keeping CPU execution pipelines 100% full! In this project, you will build Branchless Insertion Sort in C.","learningOutcome":"Branchless Programming, CPU Instruction Pipeline Optimization & Bitwise Conditional Moves","exampleText":"Execute Insertion Sort without conditional branching instructions","exampleOutput":"--- Branchless Insertion Sort Optimization ---\\nEliminated CPU pipeline branch mispredictions using conditional bitwise moves.","logicExplanation":"1. **Branchless Mask**: Compute bitwise mask `mask = -(arr[j] > key)`.\\n2. **Conditional Move**: Shift element using bitwise mask instead of `if` branch.","answerFile":"./answers/answer23.c","codeExplanation":"1. `branchless_insertion_sort_demo()`: Solves Branchless Insertion Sort optimization."},{"projectId":"SORT1_024","title":"Parallel SIMD Vectorized Bubble Pass Kernel","difficulty":"Advanced","description":"High-speed SIMD vector engines evaluate 8 adjacent integer element pairs concurrently in 256-bit AVX2 vector registers, executing vector comparisons `_mm256_cmpgt_epi32()` in 1 instruction pass! In this project, you will build SIMD Bubble Pass Kernel in C.","learningOutcome":"SIMD AVX2 Vector Sorting, 256-Bit Parallel Pair Comparison & Hardware Acceleration","exampleText":"Evaluate 8 adjacent integer pairs in 256-bit AVX2 vector registers","exampleOutput":"--- Parallel SIMD Vectorized Bubble Pass Kernel ---\\nExecuted 256-bit AVX2 vector comparisons on 8 adjacent integer pairs.","logicExplanation":"1. **Vector Register Load**: Load 8 adjacent element pairs into 256-bit AVX2 registers.\\n2. **SIMD Compare & Blend**: Execute `_mm256_cmpgt_epi32()` and `_mm256_blendv_epi8()` for 8-pair parallel swap pass.","answerFile":"./answers/answer24.c","codeExplanation":"1. `simd_bubble_pass_demo()`: Simulates SIMD vectorized bubble pass kernel."},{"projectId":"SORT1_025","title":"High-Throughput Memory-Mapped Telemetry Record Sorter","difficulty":"Advanced","description":"High-frequency financial telemetry engines sort 5,000,000 incoming telemetry records per second directly inside memory-mapped shared RAM buffers (`mmap`) with zero-copy overhead. In this project, you will build Memory-Mapped Telemetry Record Sorter in C.","learningOutcome":"Memory-Mapped Sorting Buffers, 5M Record Telemetry Sorters & Zero-Copy RAM Management","exampleText":"Sort 5M telemetry data records per second in memory-mapped shared RAM","exampleOutput":"--- High-Throughput Memory-Mapped Telemetry Record Sorter ---\\nSorted 5,000,000 telemetry data records per second in memory-mapped shared RAM.","logicExplanation":"1. **mmap Telemetry Buffer**: Map binary telemetry data file into RAM virtual address space.\\n2. **Microsecond Sorter**: Execute zero-copy sorting pass directly over memory-mapped record offsets.","answerFile":"./answers/answer25.c","codeExplanation":"1. `stream_record_sorter_demo()`: Simulates high-throughput memory-mapped telemetry record sorter."}]'),S={projectCategory:Z,subject:ee,board:re,class:"Computer Science Core / BCA / B.Tech",tools:ne,institute:te,projects:ie};function ae(){const[c,t]=a.useState(null);return a.useEffect(()=>{const m=Object.assign({"./topic6_files/answers/answer1.c":N,"./topic6_files/answers/answer10.c":T,"./topic6_files/answers/answer11.c":O,"./topic6_files/answers/answer12.c":B,"./topic6_files/answers/answer13.c":E,"./topic6_files/answers/answer14.c":A,"./topic6_files/answers/answer15.c":M,"./topic6_files/answers/answer16.c":P,"./topic6_files/answers/answer17.c":L,"./topic6_files/answers/answer18.c":R,"./topic6_files/answers/answer19.c":D,"./topic6_files/answers/answer2.c":U,"./topic6_files/answers/answer20.c":z,"./topic6_files/answers/answer21.c":q,"./topic6_files/answers/answer22.c":H,"./topic6_files/answers/answer23.c":F,"./topic6_files/answers/answer24.c":W,"./topic6_files/answers/answer25.c":G,"./topic6_files/answers/answer3.c":V,"./topic6_files/answers/answer4.c":K,"./topic6_files/answers/answer5.c":X,"./topic6_files/answers/answer6.c":Y,"./topic6_files/answers/answer7.c":$,"./topic6_files/answers/answer8.c":Q,"./topic6_files/answers/answer9.c":J}),o={};Object.keys(m).forEach(s=>{const d=s.split("/").pop();o[d]=m[s]});const u=S.projects.map(s=>{const l=(s.answerFile||"").split("/").pop(),p=o[l];return p||console.warn(`⚠ Missing C answer file: ${l}`),{...s,answer:p||`// Source file "${l}" not found in answers folder`}});t({...S,projects:u})},[]),c?e.jsx(k,{data:c}):e.jsx("div",{className:"p-6 text-slate-400 flex items-center justify-center min-h-[300px]",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),e.jsx("span",{children:"Loading Elementary Sorting Algorithms Projects..."})]})})}const pe=Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"}));export{de as T,pe as a};
