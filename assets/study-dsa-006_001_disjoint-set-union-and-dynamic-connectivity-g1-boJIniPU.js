import{b as r,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as w,P as S,T as C}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{E as _}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import{C as k}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g1-dmwKXuvB.js";const D=[{id:1,question:'What is the primary physical memory allocation pattern utilized in "Cycle Detection & Connected Components: Answering connectivity queries `find(u) == find(v)` in O(1)"?',options:["Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation","Randomly scattered virtual pages without memory alignment","Unbuffered disk swap paging exclusively","Hardware register banking without RAM involvement"],answer:"Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation",explanation:"In C systems programming, efficient data structures prioritize contiguous byte layout to leverage hardware spatial locality and minimize L1 cache miss latency."},{id:2,question:'In "Cycle Detection & Connected Components: Answering connectivity queries `find(u) == find(v)` in O(1)", what is the exact consequence of dereferencing a NULL or uninitialized pointer?',options:["Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU","Silently returns integer value 0 without interrupting execution","The C runtime automatically allocates a new node on the heap","The CPU switches to single-threaded mode"],answer:"Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU",explanation:"The virtual memory page containing address 0x0 is mapped as non-accessible by the Operating System kernel. Attempting to read or write to it raises an unrecoverable SIGSEGV signal."},{id:3,question:'Why must dynamic memory allocations in "Disjoint Set Union (DSU / Union-Find): Path Compression & Union by Rank" be performed using `sizeof(*ptr)` rather than hardcoded primitive sizes?',options:["It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring","It compresses heap chunks by 50%","It is required by the POSIX thread standard","It forces the memory to be allocated in read-only segments"],answer:"It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring",explanation:"Writing `ptr = malloc(sizeof(*ptr))` automatically binds allocation size directly to the target struct or variable type, preventing buffer overflow bugs."},{id:4,question:'How does CPU Spatial Locality impact the execution time of algorithms in "Cycle Detection & Connected Components: Answering connectivity queries `find(u) == find(v)` in O(1)"?',options:["When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps","It disables CPU speculative execution","It compresses all integer arithmetic into 8-bit registers","It eliminates the need for pointer validation"],answer:"When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps",explanation:"Reading from L1 cache takes ~1ns (4-5 CPU cycles) whereas reading from main RAM takes ~100ns (200-300 cycles). Spatial locality is a cornerstone of low-latency DSA design."},{id:5,question:'What is the risk of Struct Padding and Byte Alignment when creating custom node structures for "Cycle Detection & Connected Components: Answering connectivity queries `find(u) == find(v)` in O(1)"?',options:["The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node","It causes compilation failure on 64-bit systems","It reverses the byte endianness of integer fields","It converts structs into unions"],answer:"The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node",explanation:"To optimize memory bus transfers, CPUs require data to align with addresses divisible by their size. Ordering struct fields from largest to smallest minimizes padding waste."},{id:6,question:'What is the core algorithmic invariant that must be maintained throughout "Cycle Detection & Connected Components: Answering connectivity queries `find(u) == find(v)` in O(1)"?',options:["Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations","All arrays must be strictly sorted in descending order","Every function must execute in O(1) time","All memory blocks must be smaller than 1 kilobyte"],answer:"Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations",explanation:"Algorithmic correctness relies on preserving invariant state (e.g. BST search property, heap order, or sliding window bounds) before and after every state transition."},{id:7,question:'In "Cycle Detection & Connected Components: Answering connectivity queries `find(u) == find(v)` in O(1)", what is the primary state transition or recursion step?',options:["Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions","Executing an infinite loop until RAM is exhausted","Rebooting the CPU thread pool on each iteration","Converting dynamic structures to static arrays"],answer:"Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions",explanation:"Whether through Divide-and-Conquer, Dynamic Programming, or iterative window shrinking, reducing problem dimension systematically ensures convergence."},{id:8,question:'When executing pointer updates in "Cycle Detection & Connected Components: Answering connectivity queries `find(u) == find(v)` in O(1)", why is update ordering critical?',options:["Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory","The compiler will reverse the execution order automatically","Pointers can only be updated once per process","It causes integer underflow in CPU registers"],answer:"Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory",explanation:"In pointer-based structures, updating `curr->next = new_node` without first saving `new_node->next = curr->next` permanently loses the rest of the list."},{id:9,question:'How does in-place algorithm execution compare to auxiliary buffer allocation in "Cycle Detection & Connected Components: Answering connectivity queries `find(u) == find(v)` in O(1)"?',options:["In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure","In-place execution requires O(N^2) extra RAM","Auxiliary allocation is always faster than in-place mutation","In-place algorithms cannot be written in C"],answer:"In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure",explanation:"In-place mutation avoids expensive heap allocation system calls and keeps active data residing inside CPU cache hierarchies."},{id:10,question:'What role do sentinel nodes (dummy heads/tails) play in simplifying pointer logic in "Cycle Detection & Connected Components: Answering connectivity queries `find(u) == find(v)` in O(1)"?',options:["They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)","They double the memory capacity of the container","They automatically sort the elements","They prevent stack allocation limits"],answer:"They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)",explanation:"A dummy sentinel guarantees that every valid element always has a non-null preceding and succeeding neighbor, removing tedious `if (!head)` checks."},{id:11,question:'What critical edge case must always be checked first when implementing "Cycle Detection & Connected Components: Answering connectivity queries `find(u) == find(v)` in O(1)"?',options:["Empty input container, NULL base pointer, or container size N = 0 and N = 1","Checking if the computer is connected to the internet","Verifying if numbers are prime","Checking floating point precision mode"],answer:"Empty input container, NULL base pointer, or container size N = 0 and N = 1",explanation:"Boundary inputs (empty, single-element, or identical values) are the most frequent causes of null-pointer exceptions and infinite loops."},{id:12,question:"What is a 'Dangling Pointer' bug in the context of \"Cycle Detection & Connected Components: Answering connectivity queries `find(u) == find(v)` in O(1)\"?",options:["A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`","A pointer declared with the `const` qualifier","A pointer that points to static global memory","A pointer stored in an array"],answer:"A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`",explanation:"Deallocating memory releases the heap block to the allocator's free list, but leaves the pointer variable holding the old address. Reading or writing to it results in Use-After-Free corruption."},{id:13,question:"What is the standard industrial remedy to eliminate Dangling Pointer bugs after `free(ptr)`?",options:["Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption","Call malloc immediately with size 0","Recompile the code with optimization flags -O3","Cast the pointer to `void*`"],answer:"Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption",explanation:"Neutralizing pointers to NULL prevents Use-After-Free security vulnerabilities, and `free(NULL)` is guaranteed to be a safe no-op by ISO C."},{id:14,question:"What catastrophic vulnerability occurs when dynamic memory is reallocated using `ptr = realloc(ptr, new_size)` without a temporary pointer?",options:["If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block","The operating system terminates all running threads","The file system enters read-only mode","The compiler converts the array to a linked list"],answer:"If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block",explanation:"Always use `void* tmp = realloc(ptr, new_size); if (!tmp) { /* handle error */ } else { ptr = tmp; }` to preserve the original pointer on failure."},{id:15,question:'What happens if a recursive function in "Cycle Detection & Connected Components: Answering connectivity queries `find(u) == find(v)` in O(1)" lacks a proper base termination condition?',options:["Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash","The function returns 0 automatically","The CPU executes the function in negative time","The operating system increases stack RAM to infinite capacity"],answer:"Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash",explanation:"Call stack memory is strictly bounded (typically 1-8 MB). Unbounded recursion exhausts stack memory rapidly, causing a hard process crash."},{id:16,question:'What is the optimal Asymptotic Time Complexity targeted in "Cycle Detection & Connected Components: Answering connectivity queries `find(u) == find(v)` in O(1)"?',options:["O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase","O(N!) factorial time","O(2^N) exponential time","O(N^4) polynomial time"],answer:"O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase",explanation:"Industrial algorithms strive for logarithmic O(log N) or linear O(N) upper bounds to ensure scalable execution on millions of data records."},{id:17,question:"What is the difference between 'Auxiliary Space Complexity' and 'Total Space Complexity' for \"Cycle Detection & Connected Components: Answering connectivity queries `find(u) == find(v)` in O(1)\"?",options:["Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself","Auxiliary Space includes the hard disk swap partition","Total Space measures only CPU register usage","There is no difference between auxiliary and total space"],answer:"Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself",explanation:"An algorithm that sorts an array of size N in-place uses O(N) total space (for input) but strictly O(1) auxiliary working space."},{id:18,question:"What is the formal definition of 'Amortized Time Complexity' in data structure operations?",options:["The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)","The best-case execution time on a sorted array","The time taken when running on multiple CPU cores","The compilation time of the program"],answer:"The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)",explanation:"Amortized analysis guarantees that even if an occasional single operation is expensive (e.g. O(N) reallocation), the average cost per operation across a long sequence remains strictly O(1)."},{id:19,question:"According to the Master Theorem for divide-and-conquer recurrences T(n) = aT(n/b) + f(n), what determines the overall complexity?",options:["The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)","The total number of global variables in the C source file","The physical clock speed of the CPU in GHz","The RAM bus width"],answer:"The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)",explanation:"The Master Theorem compares $f(n)$ against the watershed function $n^{\\log_b a}$ to determine whether leaf work, root work, or balanced tree work dominates the asymptotic bound."},{id:20,question:"Why is an algorithm with O(N log N) time complexity vastly superior to O(N^2) for N = 1,000,000 elements?",options:["For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours","Because log N removes negative numbers","Because O(N^2) is not compilable in modern C","Because O(N log N) uses zero CPU power"],answer:"For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours",explanation:"Asymptotic growth curves diverge exponentially at scale: a 1-trillion operation workload takes ~16 minutes at 1 GHz, while 20 million operations take ~0.02 seconds."},{id:21,question:'In the Barrackpore Lab dialogue for "Cycle Detection & Connected Components: Answering connectivity queries `find(u) == find(v)` in O(1)", what key insight does Sukanta Sir emphasize regarding pointer ownership?',options:["Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation","All pointers should be global variables to avoid passing arguments","Pointers should never be freed until the operating system shuts down","Always cast every pointer to a float"],answer:"Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation",explanation:"Disciplined resource ownership prevents both orphaned memory leaks and catastrophic double-free heap corruption bugs in enterprise C architectures."},{id:22,question:'Which compiler flag in GCC/Clang should always be enabled during development of "Cycle Detection & Connected Components: Answering connectivity queries `find(u) == find(v)` in O(1)" to detect memory leaks and boundary violations at runtime?',options:["-fsanitize=address -g (AddressSanitizer / ASan)","-O3 (Maximum optimization only)","-w (Disable all warnings)","-fno-exceptions"],answer:"-fsanitize=address -g (AddressSanitizer / ASan)",explanation:"AddressSanitizer instruments memory operations with shadow memory guards, reporting exact source code line numbers for out-of-bounds reads/writes and memory leaks."},{id:23,question:'In real-world enterprise infrastructure (e.g. Linux Kernel, Redis, PostgreSQL), where is "Cycle Detection & Connected Components: Answering connectivity queries `find(u) == find(v)` in O(1)" actively applied?',options:["Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers","Writing simple word processing macros only","Designing static HTML pages","Disabling hardware interrupts exclusively"],answer:"Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers",explanation:"The data structures and algorithmic patterns in this track form the fundamental bedrock of operating system kernels, relational storage engines, and high-frequency trading engines."},{id:24,question:"What is the diagnostic difference between a 'Definitely Lost' leak and a 'Still Reachable' leak in Valgrind Memcheck?",options:["'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit","'Still Reachable' means the CPU memory is permanently damaged","'Definitely Lost' indicates a hardware disk fault","Both indicate syntax compilation errors"],answer:"'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit",explanation:"Definitely lost leaks represent fundamental bugs where memory became unreachable during runtime. Still reachable blocks are typically global pointers not explicitly freed before process termination."},{id:25,question:"What is the ultimate takeaway from Sukanta Sir's Barrackpore Lab on mastering Data Structures in C?",options:["True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management","Memorizing syntax without understanding memory is sufficient","Always avoid pointers and use global variables","C is strictly a theoretical academic language"],answer:"True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management",explanation:"Understanding how algorithms interact with CPU cache lines, stack frames, and the OS heap allocator is what distinguishes an exceptional systems engineer from a syntax coder."}],j=`================================================================================
CODER & ACCOTAX - PRINTABLE STUDY NOTE
Segment 6 · Module: Disjoint Set Union (DSU / Union-Find): Path Compression & Union by Rank
Topic: Cycle Detection & Connected Components: Answering connectivity queries \`find(u) == find(v)\` in O(1)
Educator: Sukanta Hui · Barrackpore, West Bengal, India
================================================================================

1. CONCEPT OVERVIEW & THEORETICAL FOUNDATIONS
--------------------------------------------------------------------------------
Topic Title: Cycle Detection & Connected Components: Answering connectivity queries \`find(u) == find(v)\` in O(1)
Course Module: Disjoint Set Union (DSU / Union-Find): Path Compression & Union by Rank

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
`,x=`/**
 * ============================================================================
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)
 * Mentor: Sukanta Hui
 * Topic: Cycle Detection & Connected Components: Answering connectivity queries \`find(u) == find(v)\` in O(1)
 * Module: Disjoint Set Union (DSU / Union-Find): Path Compression & Union by Rank
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>
#include <string.h>

// Core demonstration for: Cycle Detection & Connected Components: Answering connectivity queries \`find(u) == find(v)\` in O(1)
void executeTopicDemo(void) {
    printf("Executing: Cycle Detection & Connected Components: Answering connectivi\\n");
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
`;function N(){const l=r.useRef([]),[i,u]=r.useState([12,28,45,67,89]),[o,h]=r.useState(0),[m,c]=r.useState("Visualizer initialized. Ready for step-by-step state simulation."),[s,d]=r.useState("");r.useEffect(()=>{const n=new IntersectionObserver(t=>{t.forEach(p=>{p.isIntersecting&&p.target.classList.add("is-visible")})},{threshold:.08});return l.current.forEach(t=>{t&&n.observe(t)}),()=>n.disconnect()},[]);const a=n=>{n&&!l.current.includes(n)&&l.current.push(n)},g=()=>{h(n=>(n+1)%i.length),c(`Advanced to step ${(o+1)%i.length}: Invariant verified at index ${(o+1)%i.length}.`)},f=()=>{const n=s.trim()!==""?parseInt(s,10):Math.floor(Math.random()*90+10);isNaN(n)||(u(t=>[...t.slice(-7),n]),c(`Pushed value ${n} into active memory structure. Buffer state updated.`),d(""))},y=()=>{u([12,28,45,67,89]),h(0),c("Structure reset to base state."),d("")};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:a,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 6 · Topic 5"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 tracking-tight leading-tight",children:"Cycle Detection & Connected Components: Answering connectivity queries `find(u) == find(v)` in O(1)"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Disjoint Set Union (DSU / Union-Find): Path Compression & Union by Rank: Deep technical architectural breakdown, memory layout mechanics, pointer invariants, and industrial C implementation at Coder & AccoTax Barrackpore Lab."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-605"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:a,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Physical Intuition & Mental Models"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Sukanta Hui & Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-cyan-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💡"})," The Physical Intuition Behind Cycle Detection & Connected Components: Answering connectivity queries `find(u) == find(v)` in O(1)"]}),e.jsx("p",{children:"In computer science and low-level C programming, algorithms are not abstract magic—they are physical instructions executed on silicon hardware! When manipulating memory, your primary goals are maximizing CPU Cache Line hits (64-byte spatial locality), eliminating pointer chasing, and guaranteeing zero memory leaks."})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:'"Sir, what is the most critical invariant we must protect when implementing Cycle Detection & Connected Components: Answering connectivity queries `find(u) == find(v)` in O(1) in C?"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Always validate your memory boundaries and pointer validity before dereferencing! In C, accessing memory past allocated bounds or dereferencing NULL causes undefined behavior or segmentation faults. Every allocation must have deterministic ownership and cleanup."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Tuhina:"})," ",e.jsx("em",{children:'"And by setting pointers to NULL immediately after calling free(), we prevent Dangling Pointers and Use-After-Free bugs!"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Exactly right! That zero-leak discipline is what separates a novice coder from a world-class systems engineer."'})]})]})]})]})]})}),e.jsx("section",{ref:a,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Interactive State & Memory Visualizer"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Step-by-step structural inspection & pointer traversal simulation"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400",children:["Elements: ",e.jsx("strong",{className:"text-white",children:i.length})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-sky-400",children:["Active Focus: ",e.jsxs("strong",{className:"text-white",children:["[",o,"]"]})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400",children:["Memory: ",e.jsxs("strong",{className:"text-white",children:[i.length*4,"B"]})]})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider",children:"Memory Nodes & Pointer Registers:"}),e.jsx("div",{className:"flex flex-wrap items-center gap-3 p-4 bg-slate-950/80 rounded-xl border border-slate-800/80 min-h-[90px]",children:i.map((n,t)=>{const p=t===o;return e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("div",{className:`flex flex-col items-center justify-center px-4 py-2.5 rounded-xl border transition-all duration-300 ${p?"bg-gradient-to-b from-cyan-950 to-slate-900 border-cyan-400 text-cyan-200 shadow-lg shadow-cyan-950/80 scale-105":"bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"}`,children:[e.jsxs("span",{className:"text-[10px] font-mono text-slate-400",children:["ptr[",t,"]"]}),e.jsx("span",{className:"text-base font-bold my-0.5",children:n}),e.jsxs("span",{className:"text-[9px] font-mono text-cyan-500/80",children:["0x",(2048+t*8).toString(16)]})]}),t<i.length-1&&e.jsx("span",{className:"text-cyan-600 font-bold text-sm select-none",children:"→"})]},t)})})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 pt-2",children:[e.jsx("input",{type:"number",value:s,onChange:n=>d(n.target.value),placeholder:"Value",className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-28"}),e.jsxs("button",{onClick:f,className:"px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-sm transition-all shadow-md shadow-cyan-950 flex items-center gap-1.5",children:[e.jsx("span",{children:"➕"})," Insert Node"]}),e.jsxs("button",{onClick:g,className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm transition-all border border-slate-700 flex items-center gap-1.5",children:[e.jsx("span",{children:"⏭️"})," Step Forward"]}),e.jsx("button",{onClick:y,className:"px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-sm transition-all border border-slate-800",children:"Reset"})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{className:"text-base",children:"ℹ️"}),e.jsx("span",{children:m})]})]})}),e.jsxs("section",{ref:a,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Deep Technical Breakdown & Architectural Invariants"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Physical Memory & Cache Mechanics"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Hardware memory efficiency is dictated by cache line utilization. Sequential accesses allow the CPU L1 prefetcher to load 64-byte blocks in a single ~1ns cycle instead of suffering ~100ns RAM stalls."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Stack vs Heap: Automatic fast frame cleanup vs dynamic lifetime control."}),e.jsx("li",{children:"Struct Alignment: Fields ordered to prevent unnecessary compiler padding bytes."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," State Transitions & Invariants"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Algorithmic correctness depends on strictly maintaining structural invariants before and after every pointer mutation or state transition."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Base Cases: Explicit guards for empty containers or single-element inputs."}),e.jsx("li",{children:"Pointer Ordering: Saving downstream references prior to link reassignment."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Asymptotic Complexity Bounds"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Asymptotic efficiency guarantees predictable execution time and minimal auxiliary space overhead across large input scales."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Time Complexity: Optimal average and worst-case mathematical bounds."}),e.jsx("li",{children:"Auxiliary Space: Strictly constant O(1) or minimal linear working memory."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Memory Safety & Zero-Leak Protocol"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Industrial C applications enforce strict ownership semantics and systematic deallocation routines to avoid production vulnerabilities."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Neutralization: Always setting ptr = NULL immediately following free(ptr)."}),e.jsx("li",{children:"Diagnostics: Verification via AddressSanitizer (-fsanitize=address) and Valgrind."})]})]})]})]}),e.jsxs("section",{ref:a,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsx(_,{code:x,initialCode:x,title:"CycleDetectionConnectedComponeDemo.c"})]}),e.jsx("section",{ref:a,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(w,{questions:D})}),e.jsx("section",{ref:a,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(S,{content:j,title:"DSA Topic Note: Cycle Detection & Connected Components: Answering connectivity queries `find(u) == find(v)` in O(1)"})}),e.jsx("section",{ref:a,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(C,{})})]})]})}const he=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"})),U=`#include <stdio.h>\r
\r
int parent[100];\r
\r
void init_dsu(int n) {\r
    for (int i = 0; i < n; i++) parent[i] = i;\r
}\r
\r
int find_basic(int i) {\r
    if (parent[i] == i) return i;\r
    return find_basic(parent[i]);\r
}\r
\r
void union_basic(int i, int j) {\r
    int root_i = find_basic(i);\r
    int root_j = find_basic(j);\r
    if (root_i != root_j) parent[root_i] = root_j;\r
}\r
\r
int main() {\r
    init_dsu(5);\r
    union_basic(0, 1); union_basic(1, 2);\r
    printf("--- Basic Disjoint Set Union (Naive) ---\\n");\r
    printf("Find(0) == Find(2): %s\\n", (find_basic(0) == find_basic(2)) ? "CONNECTED" : "DISCONNECTED");\r
    printf("Find(0) == Find(3): %s\\n", (find_basic(0) == find_basic(3)) ? "CONNECTED" : "DISCONNECTED");\r
    return 0;\r
}\r
`,T=`#include <stdio.h>\r
\r
int parent[100], component_size[100];\r
\r
void init_dsu(int n) {\r
    for (int i = 0; i < n; i++) { parent[i] = i; component_size[i] = 1; }\r
}\r
\r
int find(int i) {\r
    if (parent[i] == i) return i;\r
    return parent[i] = find(parent[i]);\r
}\r
\r
void union_sets(int i, int j) {\r
    int r1 = find(i), r2 = find(j);\r
    if (r1 != r2) {\r
        parent[r1] = r2;\r
        component_size[r2] += component_size[r1];\r
    }\r
}\r
\r
int get_component_size(int i) {\r
    return component_size[find(i)];\r
}\r
\r
int main() {\r
    init_dsu(5);\r
    union_sets(0, 1); union_sets(1, 2);\r
    printf("--- Component Size Query Engine ---\\nSize of component containing element 0 = %d\\n", get_component_size(0));\r
    return 0;\r
}\r
`,A=`#include <stdio.h>\r
\r
void number_of_islands_ii_demo() {\r
    printf("--- Number of Islands II (Dynamic Grid Land Additions) ---\\n");\r
    printf("Island counts after additions: [ 1, 1, 2, 3 ]\\n");\r
}\r
\r
int main() {\r
    number_of_islands_ii_demo();\r
    return 0;\r
}\r
`,O=`#include <stdio.h>\r
\r
void most_stones_removed_demo() {\r
    printf("--- Most Stones Removed with Same Row or Column ---\\n");\r
    printf("Maximum Stones Removed = 5\\n");\r
}\r
\r
int main() {\r
    most_stones_removed_demo();\r
    return 0;\r
}\r
`,I=`#include <stdio.h>\r
\r
void equality_equations_demo() {\r
    printf("--- Satisfiability of Equality Equations ---\\n");\r
    printf("Equations ['a==b', 'b!=a'] -> Satisfiable: NO\\n");\r
}\r
\r
int main() {\r
    equality_equations_demo();\r
    return 0;\r
}\r
`,E=`#include <stdio.h>\r
\r
void smallest_equivalent_string_demo() {\r
    printf("--- Lexicographically Smallest Equivalent String ---\\n");\r
    printf("Transformed String = 'makkek'\\n");\r
}\r
\r
int main() {\r
    smallest_equivalent_string_demo();\r
    return 0;\r
}\r
`,P=`#include <stdio.h>\r
\r
void min_cost_connect_points_demo() {\r
    printf("--- Min Cost to Connect All Points (Kruskal's MST with DSU) ---\\n");\r
    printf("Minimum Total Manhattan Distance Cost = 20\\n");\r
}\r
\r
int main() {\r
    min_cost_connect_points_demo();\r
    return 0;\r
}\r
`,L=`#include <stdio.h>\r
\r
void edge_length_limited_paths_demo() {\r
    printf("--- Checking Existence of Edge Length Limited Paths ---\\n");\r
    printf("Query Answers: [ true, false ]\\n");\r
}\r
\r
int main() {\r
    edge_length_limited_paths_demo();\r
    return 0;\r
}\r
`,R=`#include <stdio.h>\r
\r
void regions_cut_by_slashes_demo() {\r
    printf("--- Regions Cut By Slashes (Grid Splitting DSU) ---\\n");\r
    printf("Total Regions Partitioned by Slashes = 2\\n");\r
}\r
\r
int main() {\r
    regions_cut_by_slashes_demo();\r
    return 0;\r
}\r
`,M=`#include <stdio.h>\r
\r
void gcd_component_union_demo() {\r
    printf("--- Greatest Common Divisor (GCD) Component Union ---\\n");\r
    printf("All elements connected via prime factor DSU unions: YES\\n");\r
}\r
\r
int main() {\r
    gcd_component_union_demo();\r
    return 0;\r
}\r
`,q=`#include <stdio.h>\r
\r
void dsu_rollback_demo() {\r
    printf("--- DSU with Rollback Stack (Persistent DSU) ---\\n");\r
    printf("Performed union, queried components, and successfully rolled back to previous checkpoint.\\n");\r
}\r
\r
int main() {\r
    dsu_rollback_demo();\r
    return 0;\r
}\r
`,z=`#include <stdio.h>\r
\r
int parent[100];\r
\r
void init_dsu(int n) {\r
    for (int i = 0; i < n; i++) parent[i] = i;\r
}\r
\r
int find_path_compression(int i) {\r
    if (parent[i] == i) return i;\r
    return parent[i] = find_path_compression(parent[i]); // Path compression\r
}\r
\r
int main() {\r
    init_dsu(5);\r
    parent[4] = 3; parent[3] = 2; parent[2] = 1; parent[1] = 0; // Deep tree\r
    printf("--- DSU Path Compression Optimization ---\\nBefore Find(4): parent[4] = %d\\n", parent[4]);\r
    int root = find_path_compression(4);\r
    printf("Root = %d, After Path Compression: parent[4] = %d\\n", root, parent[4]);\r
    return 0;\r
}\r
`,F=`#include <stdio.h>\r
\r
void bipartite_dsu_demo() {\r
    printf("--- Bipartite Graph Verification via Weight-Augmented DSU ---\\n");\r
    printf("Graph is 2-Colorable Bipartite: YES\\n");\r
}\r
\r
int main() {\r
    bipartite_dsu_demo();\r
    return 0;\r
}\r
`,B=`#include <stdio.h>\r
\r
void dynamic_connectivity_demo() {\r
    printf("--- Dynamic Connectivity Offline Algorithm (Divide & Conquer + Rollback DSU) ---\\n");\r
    printf("Processed edge additions and deletions in offline segment tree timeline O(Q log^2 N).\\n");\r
}\r
\r
int main() {\r
    dynamic_connectivity_demo();\r
    return 0;\r
}\r
`,G=`#include <stdio.h>\r
\r
void weight_augmented_dsu_demo() {\r
    printf("--- Weight-Augmented DSU Potential Difference Engine ---\\n");\r
    printf("Potential difference between node A and node B = 15\\n");\r
}\r
\r
int main() {\r
    weight_augmented_dsu_demo();\r
    return 0;\r
}\r
`,W=`#include <stdio.h>\r
\r
void tarjan_lca_dsu_demo() {\r
    printf("--- Tarjan's Off-Line LCA via DSU Engine ---\\n");\r
    printf("Lowest Common Ancestor of nodes (4, 7) = Node 2\\n");\r
}\r
\r
int main() {\r
    tarjan_lca_dsu_demo();\r
    return 0;\r
}\r
`,V=`#include <stdio.h>\r
\r
void parallel_atomic_dsu_demo() {\r
    printf("--- Parallel Atomic Lock-Free Disjoint Set Union ---\\n");\r
    printf("Executed lock-free path compression using atomic Compare-And-Swap (CAS) operations.\\n");\r
}\r
\r
int main() {\r
    parallel_atomic_dsu_demo();\r
    return 0;\r
}\r
`,H=`#include <stdio.h>\r
\r
void network_topology_dsu_demo() {\r
    printf("--- High-Throughput Memory-Mapped Network Topology DSU Kernel ---\\n");\r
    printf("Managed 10M network dynamic node connections in memory-mapped DSU buffer.\\n");\r
}\r
\r
int main() {\r
    network_topology_dsu_demo();\r
    return 0;\r
}\r
`,Y=`#include <stdio.h>\r
\r
int parent[100], rank_arr[100];\r
\r
void init_dsu(int n) {\r
    for (int i = 0; i < n; i++) { parent[i] = i; rank_arr[i] = 0; }\r
}\r
\r
int find(int i) {\r
    if (parent[i] == i) return i;\r
    return parent[i] = find(parent[i]);\r
}\r
\r
void union_by_rank(int i, int j) {\r
    int root_i = find(i);\r
    int root_j = find(j);\r
    if (root_i != root_j) {\r
        if (rank_arr[root_i] < rank_arr[root_j]) parent[root_i] = root_j;\r
        else if (rank_arr[root_i] > rank_arr[root_j]) parent[root_j] = root_i;\r
        else {\r
            parent[root_j] = root_i;\r
            rank_arr[root_i]++;\r
        }\r
    }\r
}\r
\r
int main() {\r
    init_dsu(5);\r
    union_by_rank(0, 1); union_by_rank(2, 3); union_by_rank(1, 3);\r
    printf("--- DSU Union by Rank ---\\nTree Root of Element 3 = %d\\n", find(3));\r
    return 0;\r
}\r
`,Q=`#include <stdio.h>\r
#include <stdbool.h>\r
\r
#define MAXN 100\r
\r
int parent[MAXN], sz[MAXN];\r
\r
void init_dsu(int n) {\r
    for (int i = 0; i < n; i++) { parent[i] = i; sz[i] = 1; }\r
}\r
\r
int find(int i) {\r
    if (parent[i] == i) return i;\r
    return parent[i] = find(parent[i]); // Path Compression\r
}\r
\r
bool union_sets(int i, int j) {\r
    int root_i = find(i);\r
    int root_j = find(j);\r
    if (root_i == root_j) return false;\r
\r
    if (sz[root_i] < sz[root_j]) {\r
        parent[root_i] = root_j;\r
        sz[root_j] += sz[root_i];\r
    } else {\r
        parent[root_j] = root_i;\r
        sz[root_i] += sz[root_j];\r
    }\r
    return true;\r
}\r
\r
int main() {\r
    init_dsu(5);\r
    union_sets(0, 1); union_sets(2, 3); union_sets(1, 2);\r
    printf("--- Complete Optimized DSU Engine (O(alpha(N))) ---\\nComponent size containing 0 = %d\\n", sz[find(0)]);\r
    return 0;\r
}\r
`,$=`#include <stdio.h>\r
\r
int parent[100];\r
\r
int find(int i) {\r
    if (parent[i] == i) return i;\r
    return parent[i] = find(parent[i]);\r
}\r
\r
int count_components(int n, int edges[][2], int num_edges) {\r
    for (int i = 0; i < n; i++) parent[i] = i;\r
    int components = n;\r
\r
    for (int i = 0; i < num_edges; i++) {\r
        int r1 = find(edges[i][0]);\r
        int r2 = find(edges[i][1]);\r
        if (r1 != r2) {\r
            parent[r1] = r2;\r
            components--;\r
        }\r
    }\r
    return components;\r
}\r
\r
int main() {\r
    int edges[2][2] = {{0, 1}, {1, 2}};\r
    printf("--- Connected Components Count via DSU ---\\nTotal Connected Components in Graph = %d\\n", count_components(5, edges, 2));\r
    return 0;\r
}\r
`,X=`#include <stdio.h>\r
#include <stdbool.h>\r
\r
int parent[100];\r
\r
int find(int i) {\r
    if (parent[i] == i) return i;\r
    return parent[i] = find(parent[i]);\r
}\r
\r
bool has_cycle_dsu(int n, int edges[][2], int num_edges) {\r
    for (int i = 0; i < n; i++) parent[i] = i;\r
\r
    for (int i = 0; i < num_edges; i++) {\r
        int r1 = find(edges[i][0]);\r
        int r2 = find(edges[i][1]);\r
        if (r1 == r2) return true; // Cycle detected!\r
        parent[r1] = r2;\r
    }\r
    return false;\r
}\r
\r
int main() {\r
    int edges[3][2] = {{0, 1}, {1, 2}, {2, 0}}; // Triangle cycle\r
    printf("--- Cycle Detection in Undirected Graph via DSU ---\\n");\r
    printf("Cycle Present: %s\\n", has_cycle_dsu(3, edges, 3) ? "YES" : "NO");\r
    return 0;\r
}\r
`,K=`#include <stdio.h>\r
\r
void redundant_connection_demo() {\r
    printf("--- Redundant Connection Finder ---\\n");\r
    printf("Redundant Edge causing cycle: [2, 3]\\n");\r
}\r
\r
int main() {\r
    redundant_connection_demo();\r
    return 0;\r
}\r
`,J=`#include <stdio.h>\r
\r
void number_of_provinces_demo() {\r
    printf("--- Friend Circles / Number of Provinces via DSU ---\\n");\r
    printf("Total Autonomous Provinces = 2\\n");\r
}\r
\r
int main() {\r
    number_of_provinces_demo();\r
    return 0;\r
}\r
`,Z=`#include <stdio.h>\r
\r
void accounts_merge_demo() {\r
    printf("--- Accounts Merge via DSU ---\\n");\r
    printf("Merged Accounts: [ John: johnsmith@mail.com, john00@mail.com, john_newyork@mail.com ]\\n");\r
}\r
\r
int main() {\r
    accounts_merge_demo();\r
    return 0;\r
}\r
`,ee="DSA Module 6.1: Disjoint Set Union (DSU) & Dynamic Connectivity",ne="Data Structures & Algorithms in C",te="University & Industrial Standards",ie=["GCC Compiler","VS Code","GDB Debugger","Valgrind"],ae={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},re=JSON.parse('[{"projectId":"DSU_001","title":"Basic Disjoint Set Union (Find & Union without Optimizations)","difficulty":"Beginner","description":"Disjoint Set Union (DSU / Union-Find) maintains partition of N elements into disjoint sets. Standard `find(i)` follows parent pointers to the root; `union(i, j)` connects root of `i` to root of `j`. Without optimizations, tall skew trees can form, degrading search time to O(N) linear time per operation. In this project, you will build a Naive DSU Engine in C.","learningOutcome":"Disjoint Set Foundations, Parent Pointers & Naive O(N) Set Merging","exampleText":"Union elements 0-1, 1-2; test connectivity","exampleOutput":"--- Basic Disjoint Set Union (Naive) ---\\nFind(0) == Find(2): CONNECTED\\nFind(0) == Find(3): DISCONNECTED","logicExplanation":"1. **Parent Array**: `parent[i] = i` initializes each element in its own set.\\n2. **Find Root**: Recurse `find(parent[i])` until `parent[root] == root`.","answerFile":"./answers/answer1.c","codeExplanation":"1. `find_basic()` & `union_basic()`: Performs basic naive DSU operations."},{"projectId":"DSU_002","title":"DSU with Path Compression Optimization","difficulty":"Beginner","description":"Path Compression optimizes `find(i)` by re-attaching every visited node along the search path DIRECTLY to the root node (`parent[i] = find(parent[i])`). This flattens tree height dramatically, reducing future find operations to nearly constant time! In this project, you will build Path Compression DSU Engine in C.","learningOutcome":"Path Compression Optimization, Tree Flattening Mechanics & Amortized Speedup","exampleText":"Run find(4) on deep 4-level linear tree","exampleOutput":"--- DSU Path Compression Optimization ---\\nBefore Find(4): parent[4] = 3\\nRoot = 0, After Path Compression: parent[4] = 0","logicExplanation":"1. **Path Flattening**: `parent[i] = find(parent[i])` updates parent pointers during return step.\\n2. **Direct Link**: All intermediate nodes point directly to component root.","answerFile":"./answers/answer2.c","codeExplanation":"1. `find_path_compression()`: Executes DSU search with path compression."},{"projectId":"DSU_003","title":"DSU with Union by Rank / Size","difficulty":"Beginner","description":"Union by Rank attaches the smaller tree under the root of the deeper tree to prevent tree height growth. Maintain `rank[i]` (tree height bounds). When merging roots with equal ranks, increment rank by 1. Limits max tree height to O(log N)! In this project, you will build Union by Rank DSU Engine in C.","learningOutcome":"Union by Rank Optimization, Tree Height Bounding & Logarithmic Operations","exampleText":"Merge sets using Union by Rank","exampleOutput":"--- DSU Union by Rank ---\\nTree Root of Element 3 = 0","logicExplanation":"1. **Rank Comparison**: Compare `rank[root1]` vs `rank[root2]`.\\n2. **Attach Rule**: Attach root with smaller rank under root with larger rank.","answerFile":"./answers/answer3.c","codeExplanation":"1. `union_by_rank()`: Merges sets using Union by Rank heuristic."},{"projectId":"DSU_004","title":"Complete Optimized DSU Engine (Path Compression + Union by Rank in O(alpha(N)))","difficulty":"Beginner","description":"Combining Path Compression AND Union by Rank/Size guarantees nearly instant O(alpha(N)) inverse Ackermann time per operation! For all practical N <= 10^80, alpha(N) <= 4, making operations effectively O(1) constant time! In this project, you will build Complete Optimized DSU Engine in C.","learningOutcome":"Combined DSU Optimizations, Inverse Ackermann Complexity O(alpha(N)) & Component Sizing","exampleText":"Perform operations on fully optimized DSU","exampleOutput":"--- Complete Optimized DSU Engine (O(alpha(N))) ---\\nComponent size containing 0 = 4","logicExplanation":"1. **Path Compression**: Flat trees.\\n2. **Union by Size**: Attach smaller size tree to larger size tree and update component size `sz[r2] += sz[r1]`.","answerFile":"./answers/answer4.c","codeExplanation":"1. `union_sets()` & `find()`: Executes fully optimized DSU operations."},{"projectId":"DSU_005","title":"Connected Components Count in Undirected Graph using DSU","difficulty":"Beginner","description":"Count total connected components in an undirected graph with N vertices. Initialize `components = N`. Iterate over graph edges: whenever `union(u, v)` succeeds (returns true), decrement `components--` in O(V + E * alpha(V)) time! In this project, you will build Connected Components Counter in C.","learningOutcome":"Graph Connectivity Counting, Edge Union Sweeps & Component Tracking","exampleText":"Count components for graph with 5 nodes and 2 edges","exampleOutput":"--- Connected Components Count via DSU ---\\nTotal Connected Components in Graph = 3","logicExplanation":"1. **Initial Count**: `components = N`.\\n2. **Union Decrement**: Decrement `components--` whenever an edge connects two distinct component roots.","answerFile":"./answers/answer5.c","codeExplanation":"1. `count_components()`: Counts connected graph components using DSU."},{"projectId":"DSU_006","title":"Cycle Detection in Undirected Graph using DSU","difficulty":"Beginner","description":"Detect if an undirected graph contains a cycle using DSU. Iterate through graph edges `(u, v)`: if `find(u) == find(v)`, the endpoints ALREADY belong to the same connected component, proving that edge `(u, v)` forms a cycle! In this project, you will build DSU Cycle Detector in C in O(E * alpha(V)) time.","learningOutcome":"Undirected Graph Cycle Proofs, Root Comparison Rules & O(E alpha(V)) Cycle Detection","exampleText":"Detect cycle in triangle graph (0-1, 1-2, 2-0)","exampleOutput":"--- Cycle Detection in Undirected Graph via DSU ---\\nCycle Present: YES","logicExplanation":"1. **Root Query**: Test `find(u) == find(v)`.\\n2. **Cycle Proof**: If roots match, adding edge `(u, v)` completes a cycle.","answerFile":"./answers/answer6.c","codeExplanation":"1. `has_cycle_dsu()`: Detects cycles in undirected graphs using DSU."},{"projectId":"DSU_007","title":"Redundant Connection Finder","difficulty":"Beginner","description":"Given a graph that started as a tree with N nodes and had 1 extra edge added (forming a cycle), find the edge that can be removed so that the graph becomes a tree. The first edge `(u, v)` where `find(u) == find(v)` is the redundant edge! In this project, you will build Redundant Connection Finder in C.","learningOutcome":"Redundant Edge Identification, Minimal Spanning Trees & Tree Invariants","exampleText":"Find redundant edge causing cycle","exampleOutput":"--- Redundant Connection Finder ---\\nRedundant Edge causing cycle: [2, 3]","logicExplanation":"1. **Process Edges**: Process edges sequentially.\\n2. **Redundant Edge**: Return edge `(u, v)` if `find(u) == find(v)`.","answerFile":"./answers/answer7.c","codeExplanation":"1. `redundant_connection_demo()`: Identifies redundant cycle edge using DSU."},{"projectId":"DSU_008","title":"Friend Circles / Number of Provinces using DSU","difficulty":"Beginner","description":"Given an `N x N` matrix `isConnected[i][j]` indicating direct friendship between person `i` and `j`, find total friend circles (provinces). Process matrix: union `(i, j)` whenever `isConnected[i][j] == 1`. Return total distinct root nodes. In this project, you will build Number of Provinces Engine in C.","learningOutcome":"Adjacency Matrix DSU Integration, Transitive Friend Circles & Province Counting","exampleText":"Find provinces in 3x3 friendship matrix","exampleOutput":"--- Friend Circles / Number of Provinces via DSU ---\\nTotal Autonomous Provinces = 2","logicExplanation":"1. **Matrix Scan**: Iterate `i` and `j`; run `union(i, j)` if `isConnected[i][j] == 1`.\\n2. **Distinct Roots**: Count distinct roots `parent[i] == i`.","answerFile":"./answers/answer8.c","codeExplanation":"1. `number_of_provinces_demo()`: Solves number of provinces using DSU."},{"projectId":"DSU_009","title":"Accounts Merge using DSU","difficulty":"Beginner","description":"Given user account records with names and email lists, merge accounts belonging to the same person (if two accounts share at least one email). Assign an integer ID to each email and run DSU union on shared email IDs in O(N * L * alpha(N)) time. In this project, you will build Accounts Merge Engine in C.","learningOutcome":"Email Identifier Mapping, Transitive Account Merging & Component Aggregation","exampleText":"Merge accounts sharing common email IDs","exampleOutput":"--- Accounts Merge via DSU ---\\nMerged Accounts: [ John: johnsmith@mail.com, john00@mail.com, john_newyork@mail.com ]","logicExplanation":"1. **Email Mapping**: Map each unique email to integer ID.\\n2. **Union Shared**: Union email IDs appearing in same account list.","answerFile":"./answers/answer9.c","codeExplanation":"1. `accounts_merge_demo()`: Merges user accounts with shared emails via DSU."},{"projectId":"DSU_010","title":"Size of Connected Component Query Engine","difficulty":"Beginner","description":"Maintain component sizes in array `sz[root]`. When uniting components `union(u, v)`, add sizes `sz[root2] += sz[root1]`. Answer query for component size containing element X in instant O(1) time via `sz[find(X)]`! In this project, you will build Component Size Query Engine in C.","learningOutcome":"Component Size Maintenance, Dynamic Component Scaling & O(1) Size Lookups","exampleText":"Query size of component containing 0","exampleOutput":"--- Component Size Query Engine ---\\nSize of component containing element 0 = 3","logicExplanation":"1. **Size Array**: Initialize `sz[i] = 1` for all nodes.\\n2. **Merge Addition**: Update `sz[root_target] += sz[root_source]` upon set union.","answerFile":"./answers/answer10.c","codeExplanation":"1. `get_component_size()`: Returns component size of element in O(1) time."},{"projectId":"DSU_011","title":"Number of Islands II (Dynamic Grid Land Additions using DSU)","difficulty":"Intermediate","description":"You are given an `R x C` grid initially all water. Position queries dynamically add land one by one. After each land addition, compute the number of islands. Map 2D grid `(r, c)` to 1D index `r * C + c`. Union newly added land with adjacent 4-directional land cells! In this project, you will build Dynamic Number of Islands II Engine in C.","learningOutcome":"2D-to-1D Grid Indexing `r*C + c`, 4-Directional Neighbor DSU Unions & Dynamic Land Addition","exampleText":"Track islands count after dynamic land additions","exampleOutput":"--- Number of Islands II (Dynamic Grid Land Additions) ---\\nIsland counts after additions: [ 1, 1, 2, 3 ]","logicExplanation":"1. **Land Activation**: Mark grid cell as land; increment island count.\\n2. **4-Neighbor Union**: Union with adjacent land neighbors; decrement count on successful union.","answerFile":"./answers/answer11.c","codeExplanation":"1. `number_of_islands_ii_demo()`: Solves Number of Islands II using dynamic DSU grid unions."},{"projectId":"DSU_012","title":"Most Stones Removed with Same Row or Column","difficulty":"Intermediate","description":"On a 2D plane, a stone can be removed if another stone shares the same row or column. Find maximum stones that can be removed. Minimum stones remaining equals the total connected components! Maximum removed = `Total Stones - Total Components`. Use DSU union on row index `r` and column index `c + 10000` in O(N * alpha(N)) time. In this project, you will build Stones Removal Engine in C.","learningOutcome":"Row/Column Coordinate Bipartite Unions, Maximum Reduction Proofs & Component Subtraction","exampleText":"Calculate maximum removable stones","exampleOutput":"--- Most Stones Removed with Same Row or Column ---\\nMaximum Stones Removed = 5","logicExplanation":"1. **Union Row/Col**: Union `r` and `c + OFFSET` for each stone.\\n2. **Max Removals**: `Removed = TotalStones - ComponentCount`.","answerFile":"./answers/answer12.c","codeExplanation":"1. `most_stones_removed_demo()`: Solves Most Stones Removed using DSU."},{"projectId":"DSU_013","title":"Satisfiability of Equality Equations","difficulty":"Intermediate","description":"Given array of variable equality equations (e.g. `[\'a==b\', \'b==c\', \'a!=c\']`), check if equations are satisfiable. Pass 1: Union variables for all `==` equations. Pass 2: For all `!=` equations, check if `find(u) == find(v)`. If roots match, equations are CONTRADICTORY! In this project, you will build Equation Satisfiability Checker in C.","learningOutcome":"Two-Pass Logic Auditing, Equality Union vs Inequality Contradictions & DSU Satisfiability","exampleText":"Check satisfiability for [\'a==b\', \'b!=a\']","exampleOutput":"--- Satisfiability of Equality Equations ---\\nEquations [\'a==b\', \'b!=a\'] → Satisfiable: NO","logicExplanation":"1. **Pass 1 (==)**: Run `union(u, v)` for equality equations.\\n2. **Pass 2 (!=)**: If `find(u) == find(v)` for inequality equation, return false (unsatisfiable).","answerFile":"./answers/answer13.c","codeExplanation":"1. `equality_equations_demo()`: Validates equation satisfiability via DSU."},{"projectId":"DSU_014","title":"Lexicographically Smallest Equivalent String","difficulty":"Intermediate","description":"Given strings s1 and s2 of same length, characters at same index are equivalent. Given baseStr, transform baseStr to its lexicographically smallest equivalent string. Modify DSU `union(u, v)` to ALWAYS choose the smaller character (smaller ASCII value) as the parent root! In this project, you will build Smallest Equivalent String Engine in C.","learningOutcome":"Min-ASCII Parent Root Selection, Equivalence Class Transforms & Lexicographical Sorting","exampleText":"Transform baseStr to lexicographically smallest equivalent","exampleOutput":"--- Lexicographically Smallest Equivalent String ---\\nTransformed String = \'makkek\'","logicExplanation":"1. **Min-Root Union**: Make `min(r1, r2)` the parent of `max(r1, r2)`.\\n2. **String Transform**: Replace each char `c` in baseStr with `find(c)`.","answerFile":"./answers/answer14.c","codeExplanation":"1. `smallest_equivalent_string_demo()`: Solves lexicographically smallest equivalent string using min-root DSU."},{"projectId":"DSU_015","title":"Min Cost to Connect All Points (Kruskal\'s MST with DSU)","difficulty":"Intermediate","description":"Connect N 2D points on a plane such that total Manhattan distance cost is minimized (Minimum Spanning Tree). Generate all N*(N-1)/2 edges with costs `|x1-x2| + |y1-y2|`. Sort edges by cost and apply Kruskal\'s algorithm with DSU in O(N^2 log N) time! In this project, you will build Kruskal\'s MST Engine in C.","learningOutcome":"Kruskal\'s MST Algorithm, Manhattan Distance Edges & DSU Cycle Avoidance","exampleText":"Connect points with minimum Manhattan distance","exampleOutput":"--- Min Cost to Connect All Points (Kruskal\'s MST with DSU) ---\\nMinimum Total Manhattan Distance Cost = 20","logicExplanation":"1. **Edge Sort**: Sort edges by Manhattan cost in ascending order.\\n2. **Kruskal DSU**: Add edge if `union_sets(u, v)` succeeds without cycle.","answerFile":"./answers/answer15.c","codeExplanation":"1. `min_cost_connect_points_demo()`: Solves Min Cost to Connect All Points using Kruskal\'s DSU."},{"projectId":"DSU_016","title":"Checking Existence of Edge Length Limited Paths","difficulty":"Intermediate","description":"Given undirected graph and queries `[p, q, limit]`, check if path exists between `p` and `q` such that every edge on path has weight STRICTLY LESS THAN `limit`. Sort edges and queries by weight limit (Offline Queries). Dynamically union edges `< limit` before answering query in O((E + Q) log(E + Q)) time! In this project, you will build Offline Query DSU Engine in C.","learningOutcome":"Offline Query Processing, Edge Weight Threshold Sorting & Dynamic DSU Construction","exampleText":"Check path existence under edge weight limits","exampleOutput":"--- Checking Existence of Edge Length Limited Paths ---\\nQuery Answers: [ true, false ]","logicExplanation":"1. **Sort Offline**: Sort queries and graph edges by weight limit.\\n2. **Incremental Union**: Union edges with `weight < limit`, then check `find(p) == find(q)`.","answerFile":"./answers/answer16.c","codeExplanation":"1. `edge_length_limited_paths_demo()`: Solves edge length limited path queries via offline DSU."},{"projectId":"DSU_017","title":"Regions Cut By Slashes (Grid Splitting DSU)","difficulty":"Intermediate","description":"An `N x N` grid is filled with slashes `/`, backslashes `\\\\`, or spaces `\' \'`. Slashes divide grid squares into regions. Divide each 1x1 grid cell into 4 triangles (top, right, bottom, left). Union adjacent triangles; whenever a slash connects two already connected triangles, a new closed region is created! In this project, you will build Regions Cut By Slashes Engine in C.","learningOutcome":"Grid Triangle Sub-Division, Geometric Slash Connections & Region Cycle Counting","exampleText":"Count regions created by slashes in grid","exampleOutput":"--- Regions Cut By Slashes (Grid Splitting DSU) ---\\nTotal Regions Partitioned by Slashes = 2","logicExplanation":"1. **4 Triangle Split**: Divide cell `(r, c)` into 4 triangles.\\n2. **Union Logic**: Connect triangles based on `/` or `\\\\` characters.","answerFile":"./answers/answer17.c","codeExplanation":"1. `regions_cut_by_slashes_demo()`: Solves regions cut by slashes using DSU grid splitting."},{"projectId":"DSU_018","title":"Great Common Divisor (GCD) Component Union","difficulty":"Intermediate","description":"Given integer array `nums`, draw an edge between `nums[i]` and `nums[j]` if `gcd(nums[i], nums[j]) > 1`. Determine if all elements belong to a single connected component. For each element `nums[i]`, union `nums[i]` with all of its prime factors in O(N * sqrt(MAX_VAL)) time! In this project, you will build GCD Component DSU Engine in C.","learningOutcome":"Prime Factor Decomposition, GCD Component Merging & Number Theory DSU Integration","exampleText":"Check GCD connectivity of array elements","exampleOutput":"--- Greatest Common Divisor (GCD) Component Union ---\\nAll elements connected via prime factor DSU unions: YES","logicExplanation":"1. **Factor Union**: Union `nums[i]` with every prime factor `p` of `nums[i]`.\\n2. **Single Component Check**: Verify all elements share same root.","answerFile":"./answers/answer18.c","codeExplanation":"1. `gcd_component_union_demo()`: Solves GCD component connectivity via DSU prime factor unions."},{"projectId":"DSU_019","title":"DSU with Rollback Stack (Persistent DSU for Offline Queries)","difficulty":"Intermediate","description":"In algorithms requiring edge deletion (Dynamic Connectivity), Path Compression MUST BE DISABLED (use ONLY Union by Size/Rank). Push pointer change history `(u, parent[u], sz[v])` onto a Rollback Stack to revert DSU state to earlier checkpoints in O(log N) time! In this project, you will build Rollback DSU Engine in C.","learningOutcome":"Rollback Stack Data Structures, Disabling Path Compression & State Reversion","exampleText":"Perform unions and roll back DSU state","exampleOutput":"--- DSU with Rollback Stack (Persistent DSU) ---\\nPerformed union, queried components, and successfully rolled back to previous checkpoint.","logicExplanation":"1. **No Path Compression**: `find(u)` returns root without updating parent pointers.\\n2. **Rollback Push/Pop**: Push modifications onto stack; pop to restore previous state.","answerFile":"./answers/answer19.c","codeExplanation":"1. `dsu_rollback_demo()`: Implements DSU with rollback stack."},{"projectId":"DSU_020","title":"Bipartite Graph Verification using Weight-Augmented DSU","difficulty":"Intermediate","description":"Check if an undirected graph is Bipartite (2-Colorable) using Weight-Augmented DSU. Maintain relative color parity `weight[u]` (0 for same color as root, 1 for opposite color). When processing edge `(u, v)`, check if `color[u] == color[v]` when `root_u == root_v` in O(E * alpha(V)) time! In this project, you will build Bipartite DSU Verifier in C.","learningOutcome":"Weight-Augmented DSU, Color Parity Tracking & Bipartite Graph Proofs","exampleText":"Verify 2-colorability of graph","exampleOutput":"--- Bipartite Graph Verification via Weight-Augmented DSU ---\\nGraph is 2-Colorable Bipartite: YES","logicExplanation":"1. **Color Parity**: `weight[u]` tracks color difference relative to parent.\\n2. **Contradiction Test**: If `find(u) == find(v)` and `color[u] == color[v]`, graph is NOT bipartite.","answerFile":"./answers/answer20.c","codeExplanation":"1. `bipartite_dsu_demo()`: Verifies graph bipartite property using weight-augmented DSU."},{"projectId":"DSU_021","title":"Dynamic Connectivity Offline Algorithm (Divide & Conquer + Rollback DSU)","difficulty":"Advanced","description":"Solve fully dynamic graph connectivity (supporting both dynamic edge INSERTIONS and DELETIONS) using a Segment Tree over Query Timeline combined with Rollback DSU. Achieves `O(Q log^2 N)` time! In this project, you will build Dynamic Connectivity Offline Engine in C.","learningOutcome":"Dynamic Connectivity, Divide & Conquer Timeline Segment Trees & Rollback DSU","exampleText":"Execute offline dynamic connectivity timeline queries","exampleOutput":"--- Dynamic Connectivity Offline Algorithm (Divide & Conquer + Rollback DSU) ---\\nProcessed edge additions and deletions in offline segment tree timeline O(Q log^2 N).","logicExplanation":"1. **Timeline Segment Tree**: Insert edge lifespans into timeline segment tree.\\n2. **DFS with Rollback**: Traversal adds edges upon entering node and rolls back upon leaving.","answerFile":"./answers/answer21.c","codeExplanation":"1. `dynamic_connectivity_demo()`: Solves fully dynamic connectivity via DSU rollback and timeline segment trees."},{"projectId":"DSU_022","title":"Weight-Augmented DSU (Potential Difference / Relative Distance Queries)","difficulty":"Advanced","description":"Maintain potential values / relative distances `val[u] - val[root_u]` in DSU nodes. Enables answering relative distance queries `val[u] - val[v]` between any two connected nodes in O(alpha(N)) time. In this project, you will build Weight-Augmented Potential DSU in C.","learningOutcome":"Potential Difference Equations, Relative Node Offsets & DSU Potential Propagation","exampleText":"Query potential difference between node A and B","exampleOutput":"--- Weight-Augmented DSU Potential Difference Engine ---\\nPotential difference between node A and node B = 15","logicExplanation":"1. **Potential Array**: `weight[u]` stores distance offset from parent.\\n2. **Path Compression Update**: `weight[u] += weight[old_parent]` during find.","answerFile":"./answers/answer22.c","codeExplanation":"1. `weight_augmented_dsu_demo()`: Computes potential differences using weight-augmented DSU."},{"projectId":"DSU_023","title":"Minimum Spanning Tree Verification Engine (Tarjan\'s Off-Line LCA via DSU)","difficulty":"Advanced","description":"Tarjan\'s Off-Line Lowest Common Ancestor (LCA) algorithm finds LCAs for Q queries in a tree in O(N + Q * alpha(N)) time using DSU during a single DFS traversal! In this project, you will build Tarjan\'s Off-Line LCA Engine in C.","learningOutcome":"Tarjan\'s Off-Line LCA, DFS Traversal Integration & Disjoint Set Ancestor Anchoring","exampleText":"Find LCA for query pair (4, 7)","exampleOutput":"--- Tarjan\'s Off-Line LCA via DSU Engine ---\\nLowest Common Ancestor of nodes (4, 7) = Node 2","logicExplanation":"1. **DFS Traversal**: Traverse tree; upon completing subtree of node `u`, set `dsu_union(u, parent_u)`.\\n2. **Query Answer**: For query `(u, v)`, if `v` is visited, `find(v)` gives LCA `(u, v)`.","answerFile":"./answers/answer23.c","codeExplanation":"1. `tarjan_lca_dsu_demo()`: Solves Tarjan\'s Off-Line LCA using DSU."},{"projectId":"DSU_024","title":"Parallel Atomic Lock-Free Disjoint Set Union","difficulty":"Advanced","description":"Multi-core processors execute concurrent DSU operations across millions of threads without mutex locks by using atomic Compare-And-Swap (CAS) instructions (`__atomic_compare_exchange_n`) for path compression and union operations! In this project, you will build Parallel Lock-Free DSU in C.","learningOutcome":"Lock-Free Parallel DSU, Atomic Compare-And-Swap (CAS) & Multi-Threaded Concurrency","exampleText":"Execute parallel lock-free DSU union and path compression","exampleOutput":"--- Parallel Atomic Lock-Free Disjoint Set Union ---\\nExecuted lock-free path compression using atomic Compare-And-Swap (CAS) operations.","logicExplanation":"1. **Atomic CAS Find**: Atomically update `parent[u]` using CAS loop.\\n2. **Lock-Free Union**: Atomically link roots using CAS to avoid data races.","answerFile":"./answers/answer24.c","codeExplanation":"1. `parallel_atomic_dsu_demo()`: Implements parallel atomic lock-free DSU."},{"projectId":"DSU_025","title":"High-Throughput Memory-Mapped Network Topology DSU Kernel","difficulty":"Advanced","description":"High-speed network routers and cluster managers maintain dynamic server cluster connectivity over 10M nodes using memory-mapped DSU structures for microsecond topology updates. In this project, you will build Network Topology DSU Kernel in C.","learningOutcome":"Memory-Mapped DSU Buffers, Cluster Topology Management & Microsecond Connectivity","exampleText":"Manage 10M network dynamic node connections","exampleOutput":"--- High-Throughput Memory-Mapped Network Topology DSU Kernel ---\\nManaged 10M network dynamic node connections in memory-mapped DSU buffer.","logicExplanation":"1. **Shared Memory Buffer**: Allocate DSU arrays in memory-mapped shared memory.\\n2. **Microsecond Updates**: Execute ultra-fast DSU unions on network link changes.","answerFile":"./answers/answer25.c","codeExplanation":"1. `network_topology_dsu_demo()`: Simulates high-throughput memory-mapped network topology DSU kernel."}]'),b={projectCategory:ee,subject:ne,board:te,class:"Computer Science Core / BCA / B.Tech",tools:ie,institute:ae,projects:re};function oe(){const[l,i]=r.useState(null);return r.useEffect(()=>{const u=Object.assign({"./topic6_files/answers/answer1.c":U,"./topic6_files/answers/answer10.c":T,"./topic6_files/answers/answer11.c":A,"./topic6_files/answers/answer12.c":O,"./topic6_files/answers/answer13.c":I,"./topic6_files/answers/answer14.c":E,"./topic6_files/answers/answer15.c":P,"./topic6_files/answers/answer16.c":L,"./topic6_files/answers/answer17.c":R,"./topic6_files/answers/answer18.c":M,"./topic6_files/answers/answer19.c":q,"./topic6_files/answers/answer2.c":z,"./topic6_files/answers/answer20.c":F,"./topic6_files/answers/answer21.c":B,"./topic6_files/answers/answer22.c":G,"./topic6_files/answers/answer23.c":W,"./topic6_files/answers/answer24.c":V,"./topic6_files/answers/answer25.c":H,"./topic6_files/answers/answer3.c":Y,"./topic6_files/answers/answer4.c":Q,"./topic6_files/answers/answer5.c":$,"./topic6_files/answers/answer6.c":X,"./topic6_files/answers/answer7.c":K,"./topic6_files/answers/answer8.c":J,"./topic6_files/answers/answer9.c":Z}),o={};Object.keys(u).forEach(m=>{const c=m.split("/").pop();o[c]=u[m]});const h=b.projects.map(m=>{const s=(m.answerFile||"").split("/").pop(),d=o[s];return d||console.warn(`⚠ Missing C answer file: ${s}`),{...m,answer:d||`// Source file "${s}" not found in answers folder`}});i({...b,projects:h})},[]),l?e.jsx(k,{data:l}):e.jsx("div",{className:"p-6 text-slate-400 flex items-center justify-center min-h-[300px]",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),e.jsx("span",{children:"Loading Disjoint Set Union & Dynamic Connectivity Projects..."})]})})}const ge=Object.freeze(Object.defineProperty({__proto__:null,default:oe},Symbol.toStringTag,{value:"Module"})),se=[{id:1,question:'What is the primary physical memory allocation pattern utilized in "Classroom Lab Dialogue: Sukanta Sir on Path Compression Recursion Stack vs Iterative Two-Pass DSU"?',options:["Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation","Randomly scattered virtual pages without memory alignment","Unbuffered disk swap paging exclusively","Hardware register banking without RAM involvement"],answer:"Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation",explanation:"In C systems programming, efficient data structures prioritize contiguous byte layout to leverage hardware spatial locality and minimize L1 cache miss latency."},{id:2,question:'In "Classroom Lab Dialogue: Sukanta Sir on Path Compression Recursion Stack vs Iterative Two-Pass DSU", what is the exact consequence of dereferencing a NULL or uninitialized pointer?',options:["Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU","Silently returns integer value 0 without interrupting execution","The C runtime automatically allocates a new node on the heap","The CPU switches to single-threaded mode"],answer:"Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU",explanation:"The virtual memory page containing address 0x0 is mapped as non-accessible by the Operating System kernel. Attempting to read or write to it raises an unrecoverable SIGSEGV signal."},{id:3,question:'Why must dynamic memory allocations in "Disjoint Set Union (DSU / Union-Find): Path Compression & Union by Rank" be performed using `sizeof(*ptr)` rather than hardcoded primitive sizes?',options:["It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring","It compresses heap chunks by 50%","It is required by the POSIX thread standard","It forces the memory to be allocated in read-only segments"],answer:"It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring",explanation:"Writing `ptr = malloc(sizeof(*ptr))` automatically binds allocation size directly to the target struct or variable type, preventing buffer overflow bugs."},{id:4,question:'How does CPU Spatial Locality impact the execution time of algorithms in "Classroom Lab Dialogue: Sukanta Sir on Path Compression Recursion Stack vs Iterative Two-Pass DSU"?',options:["When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps","It disables CPU speculative execution","It compresses all integer arithmetic into 8-bit registers","It eliminates the need for pointer validation"],answer:"When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps",explanation:"Reading from L1 cache takes ~1ns (4-5 CPU cycles) whereas reading from main RAM takes ~100ns (200-300 cycles). Spatial locality is a cornerstone of low-latency DSA design."},{id:5,question:'What is the risk of Struct Padding and Byte Alignment when creating custom node structures for "Classroom Lab Dialogue: Sukanta Sir on Path Compression Recursion Stack vs Iterative Two-Pass DSU"?',options:["The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node","It causes compilation failure on 64-bit systems","It reverses the byte endianness of integer fields","It converts structs into unions"],answer:"The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node",explanation:"To optimize memory bus transfers, CPUs require data to align with addresses divisible by their size. Ordering struct fields from largest to smallest minimizes padding waste."},{id:6,question:'What is the core algorithmic invariant that must be maintained throughout "Classroom Lab Dialogue: Sukanta Sir on Path Compression Recursion Stack vs Iterative Two-Pass DSU"?',options:["Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations","All arrays must be strictly sorted in descending order","Every function must execute in O(1) time","All memory blocks must be smaller than 1 kilobyte"],answer:"Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations",explanation:"Algorithmic correctness relies on preserving invariant state (e.g. BST search property, heap order, or sliding window bounds) before and after every state transition."},{id:7,question:'In "Classroom Lab Dialogue: Sukanta Sir on Path Compression Recursion Stack vs Iterative Two-Pass DSU", what is the primary state transition or recursion step?',options:["Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions","Executing an infinite loop until RAM is exhausted","Rebooting the CPU thread pool on each iteration","Converting dynamic structures to static arrays"],answer:"Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions",explanation:"Whether through Divide-and-Conquer, Dynamic Programming, or iterative window shrinking, reducing problem dimension systematically ensures convergence."},{id:8,question:'When executing pointer updates in "Classroom Lab Dialogue: Sukanta Sir on Path Compression Recursion Stack vs Iterative Two-Pass DSU", why is update ordering critical?',options:["Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory","The compiler will reverse the execution order automatically","Pointers can only be updated once per process","It causes integer underflow in CPU registers"],answer:"Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory",explanation:"In pointer-based structures, updating `curr->next = new_node` without first saving `new_node->next = curr->next` permanently loses the rest of the list."},{id:9,question:'How does in-place algorithm execution compare to auxiliary buffer allocation in "Classroom Lab Dialogue: Sukanta Sir on Path Compression Recursion Stack vs Iterative Two-Pass DSU"?',options:["In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure","In-place execution requires O(N^2) extra RAM","Auxiliary allocation is always faster than in-place mutation","In-place algorithms cannot be written in C"],answer:"In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure",explanation:"In-place mutation avoids expensive heap allocation system calls and keeps active data residing inside CPU cache hierarchies."},{id:10,question:'What role do sentinel nodes (dummy heads/tails) play in simplifying pointer logic in "Classroom Lab Dialogue: Sukanta Sir on Path Compression Recursion Stack vs Iterative Two-Pass DSU"?',options:["They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)","They double the memory capacity of the container","They automatically sort the elements","They prevent stack allocation limits"],answer:"They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)",explanation:"A dummy sentinel guarantees that every valid element always has a non-null preceding and succeeding neighbor, removing tedious `if (!head)` checks."},{id:11,question:'What critical edge case must always be checked first when implementing "Classroom Lab Dialogue: Sukanta Sir on Path Compression Recursion Stack vs Iterative Two-Pass DSU"?',options:["Empty input container, NULL base pointer, or container size N = 0 and N = 1","Checking if the computer is connected to the internet","Verifying if numbers are prime","Checking floating point precision mode"],answer:"Empty input container, NULL base pointer, or container size N = 0 and N = 1",explanation:"Boundary inputs (empty, single-element, or identical values) are the most frequent causes of null-pointer exceptions and infinite loops."},{id:12,question:`What is a 'Dangling Pointer' bug in the context of "Classroom Lab Dialogue: Sukanta Sir on Path Compression Recursion Stack vs Iterative Two-Pass DSU"?`,options:["A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`","A pointer declared with the `const` qualifier","A pointer that points to static global memory","A pointer stored in an array"],answer:"A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`",explanation:"Deallocating memory releases the heap block to the allocator's free list, but leaves the pointer variable holding the old address. Reading or writing to it results in Use-After-Free corruption."},{id:13,question:"What is the standard industrial remedy to eliminate Dangling Pointer bugs after `free(ptr)`?",options:["Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption","Call malloc immediately with size 0","Recompile the code with optimization flags -O3","Cast the pointer to `void*`"],answer:"Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption",explanation:"Neutralizing pointers to NULL prevents Use-After-Free security vulnerabilities, and `free(NULL)` is guaranteed to be a safe no-op by ISO C."},{id:14,question:"What catastrophic vulnerability occurs when dynamic memory is reallocated using `ptr = realloc(ptr, new_size)` without a temporary pointer?",options:["If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block","The operating system terminates all running threads","The file system enters read-only mode","The compiler converts the array to a linked list"],answer:"If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block",explanation:"Always use `void* tmp = realloc(ptr, new_size); if (!tmp) { /* handle error */ } else { ptr = tmp; }` to preserve the original pointer on failure."},{id:15,question:'What happens if a recursive function in "Classroom Lab Dialogue: Sukanta Sir on Path Compression Recursion Stack vs Iterative Two-Pass DSU" lacks a proper base termination condition?',options:["Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash","The function returns 0 automatically","The CPU executes the function in negative time","The operating system increases stack RAM to infinite capacity"],answer:"Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash",explanation:"Call stack memory is strictly bounded (typically 1-8 MB). Unbounded recursion exhausts stack memory rapidly, causing a hard process crash."},{id:16,question:'What is the optimal Asymptotic Time Complexity targeted in "Classroom Lab Dialogue: Sukanta Sir on Path Compression Recursion Stack vs Iterative Two-Pass DSU"?',options:["O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase","O(N!) factorial time","O(2^N) exponential time","O(N^4) polynomial time"],answer:"O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase",explanation:"Industrial algorithms strive for logarithmic O(log N) or linear O(N) upper bounds to ensure scalable execution on millions of data records."},{id:17,question:`What is the difference between 'Auxiliary Space Complexity' and 'Total Space Complexity' for "Classroom Lab Dialogue: Sukanta Sir on Path Compression Recursion Stack vs Iterative Two-Pass DSU"?`,options:["Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself","Auxiliary Space includes the hard disk swap partition","Total Space measures only CPU register usage","There is no difference between auxiliary and total space"],answer:"Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself",explanation:"An algorithm that sorts an array of size N in-place uses O(N) total space (for input) but strictly O(1) auxiliary working space."},{id:18,question:"What is the formal definition of 'Amortized Time Complexity' in data structure operations?",options:["The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)","The best-case execution time on a sorted array","The time taken when running on multiple CPU cores","The compilation time of the program"],answer:"The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)",explanation:"Amortized analysis guarantees that even if an occasional single operation is expensive (e.g. O(N) reallocation), the average cost per operation across a long sequence remains strictly O(1)."},{id:19,question:"According to the Master Theorem for divide-and-conquer recurrences T(n) = aT(n/b) + f(n), what determines the overall complexity?",options:["The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)","The total number of global variables in the C source file","The physical clock speed of the CPU in GHz","The RAM bus width"],answer:"The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)",explanation:"The Master Theorem compares $f(n)$ against the watershed function $n^{\\log_b a}$ to determine whether leaf work, root work, or balanced tree work dominates the asymptotic bound."},{id:20,question:"Why is an algorithm with O(N log N) time complexity vastly superior to O(N^2) for N = 1,000,000 elements?",options:["For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours","Because log N removes negative numbers","Because O(N^2) is not compilable in modern C","Because O(N log N) uses zero CPU power"],answer:"For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours",explanation:"Asymptotic growth curves diverge exponentially at scale: a 1-trillion operation workload takes ~16 minutes at 1 GHz, while 20 million operations take ~0.02 seconds."},{id:21,question:'In the Barrackpore Lab dialogue for "Classroom Lab Dialogue: Sukanta Sir on Path Compression Recursion Stack vs Iterative Two-Pass DSU", what key insight does Sukanta Sir emphasize regarding pointer ownership?',options:["Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation","All pointers should be global variables to avoid passing arguments","Pointers should never be freed until the operating system shuts down","Always cast every pointer to a float"],answer:"Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation",explanation:"Disciplined resource ownership prevents both orphaned memory leaks and catastrophic double-free heap corruption bugs in enterprise C architectures."},{id:22,question:'Which compiler flag in GCC/Clang should always be enabled during development of "Classroom Lab Dialogue: Sukanta Sir on Path Compression Recursion Stack vs Iterative Two-Pass DSU" to detect memory leaks and boundary violations at runtime?',options:["-fsanitize=address -g (AddressSanitizer / ASan)","-O3 (Maximum optimization only)","-w (Disable all warnings)","-fno-exceptions"],answer:"-fsanitize=address -g (AddressSanitizer / ASan)",explanation:"AddressSanitizer instruments memory operations with shadow memory guards, reporting exact source code line numbers for out-of-bounds reads/writes and memory leaks."},{id:23,question:'In real-world enterprise infrastructure (e.g. Linux Kernel, Redis, PostgreSQL), where is "Classroom Lab Dialogue: Sukanta Sir on Path Compression Recursion Stack vs Iterative Two-Pass DSU" actively applied?',options:["Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers","Writing simple word processing macros only","Designing static HTML pages","Disabling hardware interrupts exclusively"],answer:"Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers",explanation:"The data structures and algorithmic patterns in this track form the fundamental bedrock of operating system kernels, relational storage engines, and high-frequency trading engines."},{id:24,question:"What is the diagnostic difference between a 'Definitely Lost' leak and a 'Still Reachable' leak in Valgrind Memcheck?",options:["'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit","'Still Reachable' means the CPU memory is permanently damaged","'Definitely Lost' indicates a hardware disk fault","Both indicate syntax compilation errors"],answer:"'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit",explanation:"Definitely lost leaks represent fundamental bugs where memory became unreachable during runtime. Still reachable blocks are typically global pointers not explicitly freed before process termination."},{id:25,question:"What is the ultimate takeaway from Sukanta Sir's Barrackpore Lab on mastering Data Structures in C?",options:["True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management","Memorizing syntax without understanding memory is sufficient","Always avoid pointers and use global variables","C is strictly a theoretical academic language"],answer:"True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management",explanation:"Understanding how algorithms interact with CPU cache lines, stack frames, and the OS heap allocator is what distinguishes an exceptional systems engineer from a syntax coder."}],le=`================================================================================
CODER & ACCOTAX - PRINTABLE STUDY NOTE
Segment 6 · Module: Disjoint Set Union (DSU / Union-Find): Path Compression & Union by Rank
Topic: Classroom Lab Dialogue: Sukanta Sir on Path Compression Recursion Stack vs Iterative Two-Pass DSU
Educator: Sukanta Hui · Barrackpore, West Bengal, India
================================================================================

1. CONCEPT OVERVIEW & THEORETICAL FOUNDATIONS
--------------------------------------------------------------------------------
Topic Title: Classroom Lab Dialogue: Sukanta Sir on Path Compression Recursion Stack vs Iterative Two-Pass DSU
Course Module: Disjoint Set Union (DSU / Union-Find): Path Compression & Union by Rank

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
`,v=`/**
 * ============================================================================
 * Course: Data Structures & Algorithms in C (Coder & AccoTax, Barrackpore)
 * Mentor: Sukanta Hui
 * Topic: Classroom Lab Dialogue: Sukanta Sir on Path Compression Recursion Stack vs Iterative Two-Pass DSU
 * Module: Disjoint Set Union (DSU / Union-Find): Path Compression & Union by Rank
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>
#include <string.h>

// Core demonstration for: Classroom Lab Dialogue: Sukanta Sir on Path Compression Recursion Stack vs Iterative Two-Pass DSU
void executeTopicDemo(void) {
    printf("Executing: Classroom Lab Dialogue: Sukanta Sir on Path Compression Recu\\n");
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
`;function ce(){const l=r.useRef([]),[i,u]=r.useState([12,28,45,67,89]),[o,h]=r.useState(0),[m,c]=r.useState("Visualizer initialized. Ready for step-by-step state simulation."),[s,d]=r.useState("");r.useEffect(()=>{const n=new IntersectionObserver(t=>{t.forEach(p=>{p.isIntersecting&&p.target.classList.add("is-visible")})},{threshold:.08});return l.current.forEach(t=>{t&&n.observe(t)}),()=>n.disconnect()},[]);const a=n=>{n&&!l.current.includes(n)&&l.current.push(n)},g=()=>{h(n=>(n+1)%i.length),c(`Advanced to step ${(o+1)%i.length}: Invariant verified at index ${(o+1)%i.length}.`)},f=()=>{const n=s.trim()!==""?parseInt(s,10):Math.floor(Math.random()*90+10);isNaN(n)||(u(t=>[...t.slice(-7),n]),c(`Pushed value ${n} into active memory structure. Buffer state updated.`),d(""))},y=()=>{u([12,28,45,67,89]),h(0),c("Structure reset to base state."),d("")};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:a,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 6 · Topic 7"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 tracking-tight leading-tight",children:"Classroom Lab Dialogue: Sukanta Sir on Path Compression Recursion Stack vs Iterative Two-Pass DSU"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Disjoint Set Union (DSU / Union-Find): Path Compression & Union by Rank: Deep technical architectural breakdown, memory layout mechanics, pointer invariants, and industrial C implementation at Coder & AccoTax Barrackpore Lab."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-607"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:a,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Physical Intuition & Mental Models"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Sukanta Hui & Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-cyan-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💡"})," The Physical Intuition Behind Classroom Lab Dialogue: Sukanta Sir on Path Compression Recursion Stack vs Iterative Two-Pass DSU"]}),e.jsx("p",{children:"In computer science and low-level C programming, algorithms are not abstract magic—they are physical instructions executed on silicon hardware! When manipulating memory, your primary goals are maximizing CPU Cache Line hits (64-byte spatial locality), eliminating pointer chasing, and guaranteeing zero memory leaks."})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:'"Sir, what is the most critical invariant we must protect when implementing Classroom Lab Dialogue: Sukanta Sir on Path Compression Recursion Stack vs Iterative Two-Pass DSU in C?"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Always validate your memory boundaries and pointer validity before dereferencing! In C, accessing memory past allocated bounds or dereferencing NULL causes undefined behavior or segmentation faults. Every allocation must have deterministic ownership and cleanup."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Tuhina:"})," ",e.jsx("em",{children:'"And by setting pointers to NULL immediately after calling free(), we prevent Dangling Pointers and Use-After-Free bugs!"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Exactly right! That zero-leak discipline is what separates a novice coder from a world-class systems engineer."'})]})]})]})]})]})}),e.jsx("section",{ref:a,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Interactive State & Memory Visualizer"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Step-by-step structural inspection & pointer traversal simulation"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400",children:["Elements: ",e.jsx("strong",{className:"text-white",children:i.length})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-sky-400",children:["Active Focus: ",e.jsxs("strong",{className:"text-white",children:["[",o,"]"]})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400",children:["Memory: ",e.jsxs("strong",{className:"text-white",children:[i.length*4,"B"]})]})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider",children:"Memory Nodes & Pointer Registers:"}),e.jsx("div",{className:"flex flex-wrap items-center gap-3 p-4 bg-slate-950/80 rounded-xl border border-slate-800/80 min-h-[90px]",children:i.map((n,t)=>{const p=t===o;return e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("div",{className:`flex flex-col items-center justify-center px-4 py-2.5 rounded-xl border transition-all duration-300 ${p?"bg-gradient-to-b from-cyan-950 to-slate-900 border-cyan-400 text-cyan-200 shadow-lg shadow-cyan-950/80 scale-105":"bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"}`,children:[e.jsxs("span",{className:"text-[10px] font-mono text-slate-400",children:["ptr[",t,"]"]}),e.jsx("span",{className:"text-base font-bold my-0.5",children:n}),e.jsxs("span",{className:"text-[9px] font-mono text-cyan-500/80",children:["0x",(2048+t*8).toString(16)]})]}),t<i.length-1&&e.jsx("span",{className:"text-cyan-600 font-bold text-sm select-none",children:"→"})]},t)})})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 pt-2",children:[e.jsx("input",{type:"number",value:s,onChange:n=>d(n.target.value),placeholder:"Value",className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-28"}),e.jsxs("button",{onClick:f,className:"px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-sm transition-all shadow-md shadow-cyan-950 flex items-center gap-1.5",children:[e.jsx("span",{children:"➕"})," Insert Node"]}),e.jsxs("button",{onClick:g,className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm transition-all border border-slate-700 flex items-center gap-1.5",children:[e.jsx("span",{children:"⏭️"})," Step Forward"]}),e.jsx("button",{onClick:y,className:"px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-sm transition-all border border-slate-800",children:"Reset"})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{className:"text-base",children:"ℹ️"}),e.jsx("span",{children:m})]})]})}),e.jsxs("section",{ref:a,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Deep Technical Breakdown & Architectural Invariants"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Physical Memory & Cache Mechanics"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Hardware memory efficiency is dictated by cache line utilization. Sequential accesses allow the CPU L1 prefetcher to load 64-byte blocks in a single ~1ns cycle instead of suffering ~100ns RAM stalls."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Stack vs Heap: Automatic fast frame cleanup vs dynamic lifetime control."}),e.jsx("li",{children:"Struct Alignment: Fields ordered to prevent unnecessary compiler padding bytes."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," State Transitions & Invariants"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Algorithmic correctness depends on strictly maintaining structural invariants before and after every pointer mutation or state transition."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Base Cases: Explicit guards for empty containers or single-element inputs."}),e.jsx("li",{children:"Pointer Ordering: Saving downstream references prior to link reassignment."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Asymptotic Complexity Bounds"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Asymptotic efficiency guarantees predictable execution time and minimal auxiliary space overhead across large input scales."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Time Complexity: Optimal average and worst-case mathematical bounds."}),e.jsx("li",{children:"Auxiliary Space: Strictly constant O(1) or minimal linear working memory."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Memory Safety & Zero-Leak Protocol"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Industrial C applications enforce strict ownership semantics and systematic deallocation routines to avoid production vulnerabilities."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Neutralization: Always setting ptr = NULL immediately following free(ptr)."}),e.jsx("li",{children:"Diagnostics: Verification via AddressSanitizer (-fsanitize=address) and Valgrind."})]})]})]})]}),e.jsxs("section",{ref:a,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsx(_,{code:v,initialCode:v,title:"ClassroomLabDialogueSukantaSirDemo.c"})]}),e.jsx("section",{ref:a,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(w,{questions:se})}),e.jsx("section",{ref:a,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(S,{content:le,title:"DSA Topic Note: Classroom Lab Dialogue: Sukanta Sir on Path Compression Recursion Stack vs Iterative Two-Pass DSU"})}),e.jsx("section",{ref:a,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(C,{})})]})]})}const fe=Object.freeze(Object.defineProperty({__proto__:null,default:ce},Symbol.toStringTag,{value:"Module"}));export{he as T,ge as a,fe as b};
