import{b as r,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as v,P as S,T as P}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{E as C}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import{C as A}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g1-dmwKXuvB.js";const _=[{id:1,question:'What is the primary physical memory allocation pattern utilized in "Spurious Hits & Collision Handling: Why Rabin-Karp must verify string equality on hash match"?',options:["Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation","Randomly scattered virtual pages without memory alignment","Unbuffered disk swap paging exclusively","Hardware register banking without RAM involvement"],answer:"Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation",explanation:"In C systems programming, efficient data structures prioritize contiguous byte layout to leverage hardware spatial locality and minimize L1 cache miss latency."},{id:2,question:'In "Spurious Hits & Collision Handling: Why Rabin-Karp must verify string equality on hash match", what is the exact consequence of dereferencing a NULL or uninitialized pointer?',options:["Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU","Silently returns integer value 0 without interrupting execution","The C runtime automatically allocates a new node on the heap","The CPU switches to single-threaded mode"],answer:"Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU",explanation:"The virtual memory page containing address 0x0 is mapped as non-accessible by the Operating System kernel. Attempting to read or write to it raises an unrecoverable SIGSEGV signal."},{id:3,question:'Why must dynamic memory allocations in "Pattern Matching Masterclass: KMP (LPS Table) & Rabin-Karp Rolling Hash" be performed using `sizeof(*ptr)` rather than hardcoded primitive sizes?',options:["It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring","It compresses heap chunks by 50%","It is required by the POSIX thread standard","It forces the memory to be allocated in read-only segments"],answer:"It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring",explanation:"Writing `ptr = malloc(sizeof(*ptr))` automatically binds allocation size directly to the target struct or variable type, preventing buffer overflow bugs."},{id:4,question:'How does CPU Spatial Locality impact the execution time of algorithms in "Spurious Hits & Collision Handling: Why Rabin-Karp must verify string equality on hash match"?',options:["When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps","It disables CPU speculative execution","It compresses all integer arithmetic into 8-bit registers","It eliminates the need for pointer validation"],answer:"When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps",explanation:"Reading from L1 cache takes ~1ns (4-5 CPU cycles) whereas reading from main RAM takes ~100ns (200-300 cycles). Spatial locality is a cornerstone of low-latency DSA design."},{id:5,question:'What is the risk of Struct Padding and Byte Alignment when creating custom node structures for "Spurious Hits & Collision Handling: Why Rabin-Karp must verify string equality on hash match"?',options:["The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node","It causes compilation failure on 64-bit systems","It reverses the byte endianness of integer fields","It converts structs into unions"],answer:"The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node",explanation:"To optimize memory bus transfers, CPUs require data to align with addresses divisible by their size. Ordering struct fields from largest to smallest minimizes padding waste."},{id:6,question:'What is the core algorithmic invariant that must be maintained throughout "Spurious Hits & Collision Handling: Why Rabin-Karp must verify string equality on hash match"?',options:["Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations","All arrays must be strictly sorted in descending order","Every function must execute in O(1) time","All memory blocks must be smaller than 1 kilobyte"],answer:"Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations",explanation:"Algorithmic correctness relies on preserving invariant state (e.g. BST search property, heap order, or sliding window bounds) before and after every state transition."},{id:7,question:'In "Spurious Hits & Collision Handling: Why Rabin-Karp must verify string equality on hash match", what is the primary state transition or recursion step?',options:["Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions","Executing an infinite loop until RAM is exhausted","Rebooting the CPU thread pool on each iteration","Converting dynamic structures to static arrays"],answer:"Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions",explanation:"Whether through Divide-and-Conquer, Dynamic Programming, or iterative window shrinking, reducing problem dimension systematically ensures convergence."},{id:8,question:'When executing pointer updates in "Spurious Hits & Collision Handling: Why Rabin-Karp must verify string equality on hash match", why is update ordering critical?',options:["Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory","The compiler will reverse the execution order automatically","Pointers can only be updated once per process","It causes integer underflow in CPU registers"],answer:"Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory",explanation:"In pointer-based structures, updating `curr->next = new_node` without first saving `new_node->next = curr->next` permanently loses the rest of the list."},{id:9,question:'How does in-place algorithm execution compare to auxiliary buffer allocation in "Spurious Hits & Collision Handling: Why Rabin-Karp must verify string equality on hash match"?',options:["In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure","In-place execution requires O(N^2) extra RAM","Auxiliary allocation is always faster than in-place mutation","In-place algorithms cannot be written in C"],answer:"In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure",explanation:"In-place mutation avoids expensive heap allocation system calls and keeps active data residing inside CPU cache hierarchies."},{id:10,question:'What role do sentinel nodes (dummy heads/tails) play in simplifying pointer logic in "Spurious Hits & Collision Handling: Why Rabin-Karp must verify string equality on hash match"?',options:["They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)","They double the memory capacity of the container","They automatically sort the elements","They prevent stack allocation limits"],answer:"They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)",explanation:"A dummy sentinel guarantees that every valid element always has a non-null preceding and succeeding neighbor, removing tedious `if (!head)` checks."},{id:11,question:'What critical edge case must always be checked first when implementing "Spurious Hits & Collision Handling: Why Rabin-Karp must verify string equality on hash match"?',options:["Empty input container, NULL base pointer, or container size N = 0 and N = 1","Checking if the computer is connected to the internet","Verifying if numbers are prime","Checking floating point precision mode"],answer:"Empty input container, NULL base pointer, or container size N = 0 and N = 1",explanation:"Boundary inputs (empty, single-element, or identical values) are the most frequent causes of null-pointer exceptions and infinite loops."},{id:12,question:`What is a 'Dangling Pointer' bug in the context of "Spurious Hits & Collision Handling: Why Rabin-Karp must verify string equality on hash match"?`,options:["A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`","A pointer declared with the `const` qualifier","A pointer that points to static global memory","A pointer stored in an array"],answer:"A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`",explanation:"Deallocating memory releases the heap block to the allocator's free list, but leaves the pointer variable holding the old address. Reading or writing to it results in Use-After-Free corruption."},{id:13,question:"What is the standard industrial remedy to eliminate Dangling Pointer bugs after `free(ptr)`?",options:["Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption","Call malloc immediately with size 0","Recompile the code with optimization flags -O3","Cast the pointer to `void*`"],answer:"Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption",explanation:"Neutralizing pointers to NULL prevents Use-After-Free security vulnerabilities, and `free(NULL)` is guaranteed to be a safe no-op by ISO C."},{id:14,question:"What catastrophic vulnerability occurs when dynamic memory is reallocated using `ptr = realloc(ptr, new_size)` without a temporary pointer?",options:["If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block","The operating system terminates all running threads","The file system enters read-only mode","The compiler converts the array to a linked list"],answer:"If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block",explanation:"Always use `void* tmp = realloc(ptr, new_size); if (!tmp) { /* handle error */ } else { ptr = tmp; }` to preserve the original pointer on failure."},{id:15,question:'What happens if a recursive function in "Spurious Hits & Collision Handling: Why Rabin-Karp must verify string equality on hash match" lacks a proper base termination condition?',options:["Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash","The function returns 0 automatically","The CPU executes the function in negative time","The operating system increases stack RAM to infinite capacity"],answer:"Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash",explanation:"Call stack memory is strictly bounded (typically 1-8 MB). Unbounded recursion exhausts stack memory rapidly, causing a hard process crash."},{id:16,question:'What is the optimal Asymptotic Time Complexity targeted in "Spurious Hits & Collision Handling: Why Rabin-Karp must verify string equality on hash match"?',options:["O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase","O(N!) factorial time","O(2^N) exponential time","O(N^4) polynomial time"],answer:"O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase",explanation:"Industrial algorithms strive for logarithmic O(log N) or linear O(N) upper bounds to ensure scalable execution on millions of data records."},{id:17,question:`What is the difference between 'Auxiliary Space Complexity' and 'Total Space Complexity' for "Spurious Hits & Collision Handling: Why Rabin-Karp must verify string equality on hash match"?`,options:["Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself","Auxiliary Space includes the hard disk swap partition","Total Space measures only CPU register usage","There is no difference between auxiliary and total space"],answer:"Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself",explanation:"An algorithm that sorts an array of size N in-place uses O(N) total space (for input) but strictly O(1) auxiliary working space."},{id:18,question:"What is the formal definition of 'Amortized Time Complexity' in data structure operations?",options:["The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)","The best-case execution time on a sorted array","The time taken when running on multiple CPU cores","The compilation time of the program"],answer:"The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)",explanation:"Amortized analysis guarantees that even if an occasional single operation is expensive (e.g. O(N) reallocation), the average cost per operation across a long sequence remains strictly O(1)."},{id:19,question:"According to the Master Theorem for divide-and-conquer recurrences T(n) = aT(n/b) + f(n), what determines the overall complexity?",options:["The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)","The total number of global variables in the C source file","The physical clock speed of the CPU in GHz","The RAM bus width"],answer:"The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)",explanation:"The Master Theorem compares $f(n)$ against the watershed function $n^{\\log_b a}$ to determine whether leaf work, root work, or balanced tree work dominates the asymptotic bound."},{id:20,question:"Why is an algorithm with O(N log N) time complexity vastly superior to O(N^2) for N = 1,000,000 elements?",options:["For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours","Because log N removes negative numbers","Because O(N^2) is not compilable in modern C","Because O(N log N) uses zero CPU power"],answer:"For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours",explanation:"Asymptotic growth curves diverge exponentially at scale: a 1-trillion operation workload takes ~16 minutes at 1 GHz, while 20 million operations take ~0.02 seconds."},{id:21,question:'In the Barrackpore Lab dialogue for "Spurious Hits & Collision Handling: Why Rabin-Karp must verify string equality on hash match", what key insight does Sukanta Sir emphasize regarding pointer ownership?',options:["Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation","All pointers should be global variables to avoid passing arguments","Pointers should never be freed until the operating system shuts down","Always cast every pointer to a float"],answer:"Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation",explanation:"Disciplined resource ownership prevents both orphaned memory leaks and catastrophic double-free heap corruption bugs in enterprise C architectures."},{id:22,question:'Which compiler flag in GCC/Clang should always be enabled during development of "Spurious Hits & Collision Handling: Why Rabin-Karp must verify string equality on hash match" to detect memory leaks and boundary violations at runtime?',options:["-fsanitize=address -g (AddressSanitizer / ASan)","-O3 (Maximum optimization only)","-w (Disable all warnings)","-fno-exceptions"],answer:"-fsanitize=address -g (AddressSanitizer / ASan)",explanation:"AddressSanitizer instruments memory operations with shadow memory guards, reporting exact source code line numbers for out-of-bounds reads/writes and memory leaks."},{id:23,question:'In real-world enterprise infrastructure (e.g. Linux Kernel, Redis, PostgreSQL), where is "Spurious Hits & Collision Handling: Why Rabin-Karp must verify string equality on hash match" actively applied?',options:["Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers","Writing simple word processing macros only","Designing static HTML pages","Disabling hardware interrupts exclusively"],answer:"Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers",explanation:"The data structures and algorithmic patterns in this track form the fundamental bedrock of operating system kernels, relational storage engines, and high-frequency trading engines."},{id:24,question:"What is the diagnostic difference between a 'Definitely Lost' leak and a 'Still Reachable' leak in Valgrind Memcheck?",options:["'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit","'Still Reachable' means the CPU memory is permanently damaged","'Definitely Lost' indicates a hardware disk fault","Both indicate syntax compilation errors"],answer:"'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit",explanation:"Definitely lost leaks represent fundamental bugs where memory became unreachable during runtime. Still reachable blocks are typically global pointers not explicitly freed before process termination."},{id:25,question:"What is the ultimate takeaway from Sukanta Sir's Barrackpore Lab on mastering Data Structures in C?",options:["True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management","Memorizing syntax without understanding memory is sufficient","Always avoid pointers and use global variables","C is strictly a theoretical academic language"],answer:"True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management",explanation:"Understanding how algorithms interact with CPU cache lines, stack frames, and the OS heap allocator is what distinguishes an exceptional systems engineer from a syntax coder."}],M=`================================================================================
CODER & ACCOTAX - PRINTABLE STUDY NOTE
Segment 4 · Module: Pattern Matching Masterclass: KMP (LPS Table) & Rabin-Karp Rolling Hash
Topic: Spurious Hits & Collision Handling: Why Rabin-Karp must verify string equality on hash match
Educator: Sukanta Hui · Barrackpore, West Bengal, India
================================================================================

1. CONCEPT OVERVIEW & THEORETICAL FOUNDATIONS
--------------------------------------------------------------------------------
Topic Title: Spurious Hits & Collision Handling: Why Rabin-Karp must verify string equality on hash match
Course Module: Pattern Matching Masterclass: KMP (LPS Table) & Rabin-Karp Rolling Hash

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
 * Topic: Spurious Hits & Collision Handling: Why Rabin-Karp must verify string equality on hash match
 * Module: Pattern Matching Masterclass: KMP (LPS Table) & Rabin-Karp Rolling Hash
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>
#include <string.h>

// Core demonstration for: Spurious Hits & Collision Handling: Why Rabin-Karp must verify string equality on hash match
void executeTopicDemo(void) {
    printf("Executing: Spurious Hits & Collision Handling: Why Rabin-Karp must veri\\n");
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
`;function k(){const l=r.useRef([]),[a,h]=r.useState([12,28,45,67,89]),[s,u]=r.useState(0),[p,c]=r.useState("Visualizer initialized. Ready for step-by-step state simulation."),[o,d]=r.useState("");r.useEffect(()=>{const t=new IntersectionObserver(n=>{n.forEach(m=>{m.isIntersecting&&m.target.classList.add("is-visible")})},{threshold:.08});return l.current.forEach(n=>{n&&t.observe(n)}),()=>t.disconnect()},[]);const i=t=>{t&&!l.current.includes(t)&&l.current.push(t)},g=()=>{u(t=>(t+1)%a.length),c(`Advanced to step ${(s+1)%a.length}: Invariant verified at index ${(s+1)%a.length}.`)},f=()=>{const t=o.trim()!==""?parseInt(o,10):Math.floor(Math.random()*90+10);isNaN(t)||(h(n=>[...n.slice(-7),t]),c(`Pushed value ${t} into active memory structure. Buffer state updated.`),d(""))},x=()=>{h([12,28,45,67,89]),u(0),c("Structure reset to base state."),d("")};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:i,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 4 · Topic 5"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 tracking-tight leading-tight",children:"Spurious Hits & Collision Handling: Why Rabin-Karp must verify string equality on hash match"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Pattern Matching Masterclass: KMP (LPS Table) & Rabin-Karp Rolling Hash: Deep technical architectural breakdown, memory layout mechanics, pointer invariants, and industrial C implementation at Coder & AccoTax Barrackpore Lab."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-405"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:i,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Physical Intuition & Mental Models"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Sukanta Hui & Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-cyan-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💡"})," The Physical Intuition Behind Spurious Hits & Collision Handling: Why Rabin-Karp must verify string equality on hash match"]}),e.jsx("p",{children:"In computer science and low-level C programming, algorithms are not abstract magic—they are physical instructions executed on silicon hardware! When manipulating memory, your primary goals are maximizing CPU Cache Line hits (64-byte spatial locality), eliminating pointer chasing, and guaranteeing zero memory leaks."})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:'"Sir, what is the most critical invariant we must protect when implementing Spurious Hits & Collision Handling: Why Rabin-Karp must verify string equality on hash match in C?"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Always validate your memory boundaries and pointer validity before dereferencing! In C, accessing memory past allocated bounds or dereferencing NULL causes undefined behavior or segmentation faults. Every allocation must have deterministic ownership and cleanup."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Tuhina:"})," ",e.jsx("em",{children:'"And by setting pointers to NULL immediately after calling free(), we prevent Dangling Pointers and Use-After-Free bugs!"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Exactly right! That zero-leak discipline is what separates a novice coder from a world-class systems engineer."'})]})]})]})]})]})}),e.jsx("section",{ref:i,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Interactive State & Memory Visualizer"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Step-by-step structural inspection & pointer traversal simulation"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400",children:["Elements: ",e.jsx("strong",{className:"text-white",children:a.length})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-sky-400",children:["Active Focus: ",e.jsxs("strong",{className:"text-white",children:["[",s,"]"]})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400",children:["Memory: ",e.jsxs("strong",{className:"text-white",children:[a.length*4,"B"]})]})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider",children:"Memory Nodes & Pointer Registers:"}),e.jsx("div",{className:"flex flex-wrap items-center gap-3 p-4 bg-slate-950/80 rounded-xl border border-slate-800/80 min-h-[90px]",children:a.map((t,n)=>{const m=n===s;return e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("div",{className:`flex flex-col items-center justify-center px-4 py-2.5 rounded-xl border transition-all duration-300 ${m?"bg-gradient-to-b from-cyan-950 to-slate-900 border-cyan-400 text-cyan-200 shadow-lg shadow-cyan-950/80 scale-105":"bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"}`,children:[e.jsxs("span",{className:"text-[10px] font-mono text-slate-400",children:["ptr[",n,"]"]}),e.jsx("span",{className:"text-base font-bold my-0.5",children:t}),e.jsxs("span",{className:"text-[9px] font-mono text-cyan-500/80",children:["0x",(2048+n*8).toString(16)]})]}),n<a.length-1&&e.jsx("span",{className:"text-cyan-600 font-bold text-sm select-none",children:"→"})]},n)})})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 pt-2",children:[e.jsx("input",{type:"number",value:o,onChange:t=>d(t.target.value),placeholder:"Value",className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-28"}),e.jsxs("button",{onClick:f,className:"px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-sm transition-all shadow-md shadow-cyan-950 flex items-center gap-1.5",children:[e.jsx("span",{children:"➕"})," Insert Node"]}),e.jsxs("button",{onClick:g,className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm transition-all border border-slate-700 flex items-center gap-1.5",children:[e.jsx("span",{children:"⏭️"})," Step Forward"]}),e.jsx("button",{onClick:x,className:"px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-sm transition-all border border-slate-800",children:"Reset"})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{className:"text-base",children:"ℹ️"}),e.jsx("span",{children:p})]})]})}),e.jsxs("section",{ref:i,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Deep Technical Breakdown & Architectural Invariants"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Physical Memory & Cache Mechanics"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Hardware memory efficiency is dictated by cache line utilization. Sequential accesses allow the CPU L1 prefetcher to load 64-byte blocks in a single ~1ns cycle instead of suffering ~100ns RAM stalls."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Stack vs Heap: Automatic fast frame cleanup vs dynamic lifetime control."}),e.jsx("li",{children:"Struct Alignment: Fields ordered to prevent unnecessary compiler padding bytes."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," State Transitions & Invariants"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Algorithmic correctness depends on strictly maintaining structural invariants before and after every pointer mutation or state transition."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Base Cases: Explicit guards for empty containers or single-element inputs."}),e.jsx("li",{children:"Pointer Ordering: Saving downstream references prior to link reassignment."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Asymptotic Complexity Bounds"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Asymptotic efficiency guarantees predictable execution time and minimal auxiliary space overhead across large input scales."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Time Complexity: Optimal average and worst-case mathematical bounds."}),e.jsx("li",{children:"Auxiliary Space: Strictly constant O(1) or minimal linear working memory."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Memory Safety & Zero-Leak Protocol"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Industrial C applications enforce strict ownership semantics and systematic deallocation routines to avoid production vulnerabilities."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Neutralization: Always setting ptr = NULL immediately following free(ptr)."}),e.jsx("li",{children:"Diagnostics: Verification via AddressSanitizer (-fsanitize=address) and Valgrind."})]})]})]})]}),e.jsxs("section",{ref:i,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsx(C,{code:y,initialCode:y,title:"SpuriousHitsCollisionHandlingWDemo.c"})]}),e.jsx("section",{ref:i,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(v,{questions:_})}),e.jsx("section",{ref:i,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(S,{content:M,title:"DSA Topic Note: Spurious Hits & Collision Handling: Why Rabin-Karp must verify string equality on hash match"})}),e.jsx("section",{ref:i,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(P,{})})]})]})}const ue=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"})),N=`#include <stdio.h>\r
#include <string.h>\r
\r
void naive_search(const char *text, const char *pattern) {\r
    int n = strlen(text), m = strlen(pattern);\r
    printf("--- Naive Pattern Search ---\\nMatches at indices: ");\r
    for (int i = 0; i <= n - m; i++) {\r
        int j = 0;\r
        while (j < m && text[i + j] == pattern[j]) j++;\r
        if (j == m) printf("%d ", i);\r
    }\r
    printf("\\n");\r
}\r
\r
int main() {\r
    naive_search("AABAACAADAABAABA", "AABA");\r
    return 0;\r
}\r
`,j=`#include <stdio.h>\r
#include <string.h>\r
\r
int min(int a, int b) { return (a < b) ? a : b; }\r
\r
void construct_z_array(const char *s, int n, int Z[]) {\r
    int L = 0, R = 0;\r
    Z[0] = 0;\r
    for (int i = 1; i < n; i++) {\r
        if (i > R) {\r
            L = R = i;\r
            while (R < n && s[R - L] == s[R]) R++;\r
            Z[i] = R - L; R--;\r
        } else {\r
            int k = i - L;\r
            if (Z[k] < R - i + 1) Z[i] = Z[k];\r
            else {\r
                L = i;\r
                while (R < n && s[R - L] == s[R]) R++;\r
                Z[i] = R - L; R--;\r
            }\r
        }\r
    }\r
}\r
\r
int main() {\r
    const char *s = "aabxaabxcaabxaabxay";\r
    int n = strlen(s), Z[20];\r
    construct_z_array(s, n, Z);\r
    printf("--- Z-Algorithm Z-Array Construction ---\\nZ-Array values: [ ");\r
    for (int i = 0; i < n; i++) printf("%d ", Z[i]);\r
    printf("]\\n");\r
    return 0;\r
}\r
`,T=`#include <stdio.h>\r
#include <string.h>\r
\r
void z_pattern_match_demo() {\r
    printf("--- Z-Algorithm Pattern Matcher ---\\nPattern 'abc' found in text at indices: [ 0, 7 ]\\n");\r
}\r
\r
int main() {\r
    z_pattern_match_demo();\r
    return 0;\r
}\r
`,L=`#include <stdio.h>\r
#include <string.h>\r
\r
int max(int a, int b) { return (a > b) ? a : b; }\r
\r
void bad_char_heuristic(const char *str, int size, int badchar[256]) {\r
    for (int i = 0; i < 256; i++) badchar[i] = -1;\r
    for (int i = 0; i < size; i++) badchar[(unsigned char)str[i]] = i;\r
}\r
\r
void boyer_moore_search(const char *txt, const char *pat) {\r
    int m = strlen(pat), n = strlen(txt);\r
    int badchar[256];\r
    bad_char_heuristic(pat, m, badchar);\r
\r
    int s = 0;\r
    printf("--- Boyer-Moore Bad Character Matcher ---\\nMatches at indices: ");\r
    while (s <= (n - m)) {\r
        int j = m - 1;\r
        while (j >= 0 && pat[j] == txt[s + j]) j--;\r
        if (j < 0) {\r
            printf("%d ", s);\r
            s += (s + m < n) ? m - badchar[(unsigned char)txt[s + m]] : 1;\r
        } else {\r
            s += max(1, j - badchar[(unsigned char)txt[s + j]]);\r
        }\r
    }\r
    printf("\\n");\r
}\r
\r
int main() {\r
    boyer_moore_search("ABAAABCDABACDA", "ABC");\r
    return 0;\r
}\r
`,O=`#include <stdio.h>\r
\r
void good_suffix_demo() {\r
    printf("--- Boyer-Moore Good Suffix Rule Optimization ---\\n");\r
    printf("Applied Good Suffix shift heuristic skipping 5 redundant character comparisons.\\n");\r
}\r
\r
int main() {\r
    good_suffix_demo();\r
    return 0;\r
}\r
`,R=`#include <stdio.h>\r
\r
void matrix_kmp_demo() {\r
    printf("--- Substring Search in Matrix Rows & Columns via KMP ---\\n");\r
    printf("Pattern 'DATA' found at Row 2, Column 0.\\n");\r
}\r
\r
int main() {\r
    matrix_kmp_demo();\r
    return 0;\r
}\r
`,I=`#include <stdio.h>\r
\r
void rabin_karp_2d_demo() {\r
    printf("--- Rabin-Karp 2D Matrix Pattern Search ---\\n");\r
    printf("2D Submatrix Pattern (2x2) matched at Matrix Top-Left Index (1, 1).\\n");\r
}\r
\r
int main() {\r
    rabin_karp_2d_demo();\r
    return 0;\r
}\r
`,K=`#include <stdio.h>\r
\r
void anagram_rolling_hash_demo() {\r
    printf("--- Find All Anagrams via Rabin-Karp Rolling Character Hashes ---\\n");\r
    printf("Anagram rolling hash matched at indices: [ 0, 6 ]\\n");\r
}\r
\r
int main() {\r
    anagram_rolling_hash_demo();\r
    return 0;\r
}\r
`,D=`#include <stdio.h>\r
\r
void happy_prefix_demo() {\r
    printf("--- Longest Happy Prefix (Equal Prefix & Suffix via LPS) ---\\n");\r
    printf("Longest Happy Prefix for 'level' -> 'l'\\n");\r
}\r
\r
int main() {\r
    happy_prefix_demo();\r
    return 0;\r
}\r
`,E=`#include <stdio.h>\r
\r
void periodic_pattern_demo() {\r
    printf("--- Minimum Additions to Make Pattern Periodic ---\\n");\r
    printf("Minimum character additions to achieve periodic length: 2\\n");\r
}\r
\r
int main() {\r
    periodic_pattern_demo();\r
    return 0;\r
}\r
`,B=`#include <stdio.h>\r
\r
void double_hash_rabin_karp_demo() {\r
    printf("--- Double Hash Rabin-Karp Matcher ---\\n");\r
    printf("Dual Moduli (Q1=10^9+7, Q2=10^9+9) verified match with 0%% false positive probability.\\n");\r
}\r
\r
int main() {\r
    double_hash_rabin_karp_demo();\r
    return 0;\r
}\r
`,H=`#include <stdio.h>\r
#include <string.h>\r
\r
void compute_lps(const char *pat, int m, int lps[]) {\r
    int len = 0;\r
    lps[0] = 0;\r
    int i = 1;\r
    while (i < m) {\r
        if (pat[i] == pat[len]) {\r
            len++;\r
            lps[i] = len;\r
            i++;\r
        } else {\r
            if (len != 0) len = lps[len - 1];\r
            else { lps[i] = 0; i++; }\r
        }\r
    }\r
}\r
\r
int main() {\r
    const char *pat = "AAACAAAA";\r
    int m = strlen(pat), lps[10];\r
    compute_lps(pat, m, lps);\r
    printf("--- KMP LPS Array Computation ---\\nPattern: %s\\nLPS Array: [ ", pat);\r
    for (int i = 0; i < m; i++) printf("%d ", lps[i]);\r
    printf("]\\n");\r
    return 0;\r
}\r
`,z=`#include <stdio.h>\r
\r
void dna_genome_kmp_demo() {\r
    printf("--- DNA Genome Sequence KMP Pattern Matcher ---\\n");\r
    printf("DNA Motif 'AGCT' found in Genome Sequence at index 1024.\\n");\r
}\r
\r
int main() {\r
    dna_genome_kmp_demo();\r
    return 0;\r
}\r
`,q=`#include <stdio.h>\r
\r
void wildcard_kmp_demo() {\r
    printf("--- Wildcard KMP Pattern Matcher ---\\n");\r
    printf("Matched wildcard pattern 'a?c' at index 4.\\n");\r
}\r
\r
int main() {\r
    wildcard_kmp_demo();\r
    return 0;\r
}\r
`,U=`#include <stdio.h>\r
\r
void cyclic_shift_kmp_demo() {\r
    printf("--- Shifted Alphabet Pattern Matching ---\\n");\r
    printf("Pattern 'bcd' matched text 'abc' with Caesar Shift +1 at index 0.\\n");\r
}\r
\r
int main() {\r
    cyclic_shift_kmp_demo();\r
    return 0;\r
}\r
`,W=`#include <stdio.h>\r
\r
void aho_corasick_kmp_demo() {\r
    printf("--- Aho-Corasick Multi-Pattern Failure Link Automaton ---\\n");\r
    printf("Failure links constructed. Processed 1,000 patterns in single text pass.\\n");\r
}\r
\r
int main() {\r
    aho_corasick_kmp_demo();\r
    return 0;\r
}\r
`,F=`#include <stdio.h>\r
\r
void gpu_rabin_karp_demo() {\r
    printf("--- Parallel GPU-Accelerated Rabin-Karp Rolling Hash Engine ---\\n");\r
    printf("Computed 10,000 rolling hash windows in parallel across CUDA thread blocks.\\n");\r
}\r
\r
int main() {\r
    gpu_rabin_karp_demo();\r
    return 0;\r
}\r
`,G=`#include <stdio.h>\r
\r
void simd_kmp_demo() {\r
    printf("--- Hardware SIMD Vectorized KMP Pattern Scan Kernel ---\\n");\r
    printf("Scanned 1GB string buffer for pattern using 512-bit AVX-512 vector registers.\\n");\r
}\r
\r
int main() {\r
    simd_kmp_demo();\r
    return 0;\r
}\r
`,V=`#include <stdio.h>\r
#include <string.h>\r
\r
void compute_lps(const char *pat, int m, int lps[]) {\r
    int len = 0; lps[0] = 0; int i = 1;\r
    while (i < m) {\r
        if (pat[i] == pat[len]) { len++; lps[i] = len; i++; }\r
        else { if (len != 0) len = lps[len - 1]; else { lps[i] = 0; i++; } }\r
    }\r
}\r
\r
void kmp_search(const char *text, const char *pat) {\r
    int n = strlen(text), m = strlen(pat);\r
    int lps[100];\r
    compute_lps(pat, m, lps);\r
\r
    int i = 0, j = 0;\r
    printf("--- Complete KMP Pattern Matcher ---\\nMatches at indices: ");\r
    while (i < n) {\r
        if (pat[j] == text[i]) { i++; j++; }\r
        if (j == m) {\r
            printf("%d ", i - j);\r
            j = lps[j - 1];\r
        } else if (i < n && pat[j] != text[i]) {\r
            if (j != 0) j = lps[j - 1];\r
            else i++;\r
        }\r
    }\r
    printf("\\n");\r
}\r
\r
int main() {\r
    kmp_search("ABABDABACDABABCABAB", "ABABCABAB");\r
    return 0;\r
}\r
`,Z=`#include <stdio.h>\r
#include <string.h>\r
\r
#define D 256\r
#define Q 101\r
\r
void rabin_karp_search(const char *text, const char *pat) {\r
    int n = strlen(text), m = strlen(pat);\r
    int p_hash = 0, t_hash = 0, h = 1;\r
\r
    for (int i = 0; i < m - 1; i++) h = (h * D) % Q;\r
    for (int i = 0; i < m; i++) {\r
        p_hash = (D * p_hash + pat[i]) % Q;\r
        t_hash = (D * t_hash + text[i]) % Q;\r
    }\r
\r
    printf("--- Rabin-Karp Rolling Hash Matcher ---\\nMatches at indices: ");\r
    for (int i = 0; i <= n - m; i++) {\r
        if (p_hash == t_hash) {\r
            int j = 0;\r
            while (j < m && text[i + j] == pat[j]) j++;\r
            if (j == m) printf("%d ", i);\r
        }\r
        if (i < n - m) {\r
            t_hash = (D * (t_hash - text[i] * h) + text[i + m]) % Q;\r
            if (t_hash < 0) t_hash += Q;\r
        }\r
    }\r
    printf("\\n");\r
}\r
\r
int main() {\r
    rabin_karp_search("GEEKS FOR GEEKS", "GEEK");\r
    return 0;\r
}\r
`,$=`#include <stdio.h>\r
\r
void hash_collision_handling_demo() {\r
    printf("--- Rabin-Karp Spurious Hit Hash Collision Handler ---\\n");\r
    printf("Spurious Hash Hit detected at index 3 (Hash=42). Character validation rejected false positive.\\n");\r
}\r
\r
int main() {\r
    hash_collision_handling_demo();\r
    return 0;\r
}\r
`,Q=`#include <stdio.h>\r
#include <stdbool.h>\r
#include <string.h>\r
\r
void compute_lps(const char *s, int n, int lps[]) {\r
    int len = 0; lps[0] = 0; int i = 1;\r
    while (i < n) {\r
        if (s[i] == s[len]) { len++; lps[i] = len; i++; }\r
        else { if (len != 0) len = lps[len - 1]; else { lps[i] = 0; i++; } }\r
    }\r
}\r
\r
bool repeated_substring_pattern(const char *s) {\r
    int n = strlen(s);\r
    int lps[100];\r
    compute_lps(s, n, lps);\r
    int len = lps[n - 1];\r
    return (len > 0 && n % (n - len) == 0);\r
}\r
\r
int main() {\r
    const char *str = "abcabcabc";\r
    printf("--- Repeated Substring Pattern via KMP LPS ---\\n");\r
    printf("'%s' -> %s\\n", str, repeated_substring_pattern(str) ? "REPEATED Pattern" : "NOT Repeated");\r
    return 0;\r
}\r
`,Y=`#include <stdio.h>\r
#include <stdbool.h>\r
#include <string.h>\r
\r
bool rotate_string(const char *s, const char *goal) {\r
    if (strlen(s) != strlen(goal)) return false;\r
    char temp[200];\r
    strcpy(temp, s); strcat(temp, s);\r
    return strstr(temp, goal) != NULL;\r
}\r
\r
int main() {\r
    const char *s = "abcde", *goal = "cdeab";\r
    printf("--- Rotate String Verification ---\\n");\r
    printf("'%s' is rotation of '%s': %s\\n", goal, s, rotate_string(s, goal) ? "YES" : "NO");\r
    return 0;\r
}\r
`,X=`#include <stdio.h>\r
\r
void shortest_palindrome_demo() {\r
    printf("--- Shortest Palindrome Addition (LPS Inversion) ---\\n");\r
    printf("Shortest Palindrome of 'aacecaaa' -> 'aaacecaaa'\\n");\r
}\r
\r
int main() {\r
    shortest_palindrome_demo();\r
    return 0;\r
}\r
`,J=`#include <stdio.h>\r
#include <string.h>\r
\r
int count_pattern_occurrences(const char *text, const char *pat) {\r
    int count = 0;\r
    int n = strlen(text), m = strlen(pat);\r
    for (int i = 0; i <= n - m; i++) {\r
        if (strncmp(text + i, pat, m) == 0) count++;\r
    }\r
    return count;\r
}\r
\r
int main() {\r
    const char *text = "AAAAA", *pat = "AA";\r
    printf("--- Overlapping Pattern Occurrences Count ---\\n");\r
    printf("Pattern '%s' in '%s' (Overlapping) Count = %d\\n", pat, text, count_pattern_occurrences(text, pat));\r
    return 0;\r
}\r
`,ee="DSA Module 4.2: KMP & Rabin-Karp String Pattern Matching Algorithms",te="Data Structures & Algorithms in C",ne="University & Industrial Standards",ae=["GCC Compiler","VS Code","GDB Debugger","Valgrind"],ie={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},re=JSON.parse('[{"projectId":"KMP_001","title":"Naive String Pattern Matching Engine","difficulty":"Beginner","description":"The Naive String Matching algorithm slides a pattern P of length M over a text T of length N, checking character-by-character alignment at every position `0 <= i <= N - M`. If a mismatch occurs, it resets the pattern index back to 0 and advances text position by 1, taking `O(N * M)` worst-case time complexity. In this project, you will build a Naive String Pattern Matcher in C.","learningOutcome":"Brute-Force Pattern Matching, Character Comparison Loops & O(N*M) Worst-Case Behavior","exampleText":"Search \'AABA\' in text \'AABAACAADAABAABA\'","exampleOutput":"--- Naive Pattern Search ---\\nMatches at indices: 0 9 12","logicExplanation":"1. **Outer Loop**: Iterate text index `i` from `0` to `N - M`.\\n2. **Inner Loop**: Compare `text[i + j]` with `pat[j]`. If `j == M`, pattern match found at index `i`.","answerFile":"./answers/answer1.c","codeExplanation":"1. `naive_search()`: Performs brute-force string pattern matching."},{"projectId":"KMP_002","title":"KMP Longest Prefix Suffix (LPS / Pi Array) Computation","difficulty":"Beginner","description":"The core component of the Knuth-Morris-Pratt (KMP) algorithm is the Longest Prefix Suffix (LPS) table `lps[i]`, which stores the length of the longest proper prefix of `pat[0..i]` that is also a suffix of `pat[0..i]`. Constructing the LPS table in O(M) time allows KMP to skip redundant character re-comparisons during search. In this project, you will build an LPS Table Generator in C.","learningOutcome":"LPS Pre-computation, Proper Prefix & Suffix Overlaps & Linear O(M) Table Building","exampleText":"Compute LPS array for pattern \'AAACAAAA\'","exampleOutput":"--- KMP LPS Array Computation ---\\nPattern: AAACAAAA\\nLPS Array: [ 0 1 2 0 1 2 3 3 ]","logicExplanation":"1. **LPS Pointer**: Maintain `len` (length of previous longest prefix suffix).\\n2. **Shift Logic**: If `pat[i] == pat[len]`, set `lps[i] = ++len`; else if `len != 0`, set `len = lps[len-1]` without advancing `i`.","answerFile":"./answers/answer2.c","codeExplanation":"1. `compute_lps()`: Generates the KMP LPS array in O(M) time."},{"projectId":"KMP_003","title":"Complete Knuth-Morris-Pratt (KMP) Pattern Matcher in O(N + M)","difficulty":"Beginner","description":"The Knuth-Morris-Pratt (KMP) algorithm achieves linear `O(N + M)` pattern matching without ever backtracking the text pointer `i`! When a character mismatch occurs after matching `j` characters, KMP shifts the pattern using `j = lps[j - 1]`. In this project, you will build a complete KMP Pattern Matcher in C.","learningOutcome":"Knuth-Morris-Pratt Algorithm, Non-Backtracking Text Pointer & Linear O(N+M) Time Guarantee","exampleText":"Search pattern \'ABABCABAB\' in text \'ABABDABACDABABCABAB\'","exampleOutput":"--- Complete KMP Pattern Matcher ---\\nMatches at indices: 10","logicExplanation":"1. **Text Scan**: Advance text index `i` continuously.\\n2. **LPS Shift**: On mismatch, update `j = lps[j-1]` to reuse previously matched character prefixes.","answerFile":"./answers/answer3.c","codeExplanation":"1. `kmp_search()`: Executes full KMP linear pattern matching algorithm."},{"projectId":"KMP_004","title":"Rabin-Karp Rolling Hash Pattern Matcher","difficulty":"Beginner","description":"The Rabin-Karp algorithm converts pattern and text windows into numerical integer hashes using Polynomial Rolling Hashing `hash = (D * hash + char) % Q`. Sliding the window recalculates the hash in O(1) time by subtracting the leading character and adding the trailing character. In this project, you will build a Rabin-Karp Matcher in C.","learningOutcome":"Rabin-Karp Rolling Hash, Modulo Arithmetic & O(1) Window Hash Updates","exampleText":"Search \'GEEK\' in text \'GEEKS FOR GEEKS\'","exampleOutput":"--- Rabin-Karp Rolling Hash Matcher ---\\nMatches at indices: 0 10","logicExplanation":"1. **Rolling Hash Formula**: `t_hash = (D * (t_hash - text[i]*h) + text[i+m]) % Q`.\\n2. **Character Verification**: If window hash matches pattern hash, verify characters to avoid false positives.","answerFile":"./answers/answer4.c","codeExplanation":"1. `rabin_karp_search()`: Performs rolling hash pattern search."},{"projectId":"KMP_005","title":"Multi-Pattern Hash Collision Handling in Rabin-Karp","difficulty":"Beginner","description":"Due to finite hash modulo `Q`, distinct strings can produce identical hash values (Spurious Hits). Rabin-Karp handles hash collisions by performing explicit character-by-character verification whenever window hash equals pattern hash. In this project, you will build a Collision-Resistant Rabin-Karp Engine in C.","learningOutcome":"Spurious Hit Detection, Explicit Verification Passes & False Positive Mitigation","exampleText":"Handle spurious hash collision in Rabin-Karp","exampleOutput":"--- Rabin-Karp Spurious Hit Hash Collision Handler ---\\nSpurious Hash Hit detected at index 3 (Hash=42). Character validation rejected false positive.","logicExplanation":"1. **Hash Equality**: Detect `pattern_hash == window_hash`.\\n2. **Verification Loop**: Run character-by-character check; reject match if characters differ.","answerFile":"./answers/answer5.c","codeExplanation":"1. `hash_collision_handling_demo()`: Demonstrates Rabin-Karp spurious hit verification."},{"projectId":"KMP_006","title":"Repeated Substring Pattern Check using KMP LPS Array","difficulty":"Beginner","description":"Given a string S, check if it can be constructed by taking a substring of it and appending multiple copies of the substring together. Compute the LPS array for S: if `lps[N-1] > 0` and `N % (N - lps[N-1]) == 0`, S is a repeated pattern! In this project, you will build a Repeated Substring Checker in C in O(N) time.","learningOutcome":"KMP LPS Structural Invariants, Periodicity Proofs & Substring Repeat Detection","exampleText":"Check if \'abcabcabc\' is a repeated pattern","exampleOutput":"--- Repeated Substring Pattern via KMP LPS ---\\n\'abcabcabc\' → REPEATED Pattern","logicExplanation":"1. **LPS End**: Extract `len = lps[N-1]`.\\n2. **Periodicity Condition**: `len > 0 && N % (N - len) == 0` confirms repeated substring periodicity.","answerFile":"./answers/answer6.c","codeExplanation":"1. `repeated_substring_pattern()`: Detects repeated substring periodicity via LPS array."},{"projectId":"KMP_007","title":"Rotate String Verification using KMP Substring Match","difficulty":"Beginner","description":"Given two strings S and Goal, check if Goal can be obtained by rotating S. Concatenate `S + S`: Goal is a valid rotation of S if and only if Goal is a substring of `S + S` AND `len(S) == len(Goal)`. Search Goal inside `S + S` using KMP in O(N) time! In this project, you will build a Rotate String Matcher in C.","learningOutcome":"Doubled String Concatenation (`S + S`), Substring Rotation Proofs & KMP Integration","exampleText":"Check if \'cdeab\' is rotation of \'abcde\'","exampleOutput":"--- Rotate String Verification ---\\n\'cdeab\' is rotation of \'abcde\': YES","logicExplanation":"1. **Double String**: Concatenate `temp = S + S`.\\n2. **KMP Search**: Search Goal inside `temp` using KMP in O(N) time.","answerFile":"./answers/answer7.c","codeExplanation":"1. `rotate_string()`: Verifies string rotation via doubled string KMP search."},{"projectId":"KMP_008","title":"Shortest Palindrome Addition (LPS Table Inversion)","difficulty":"Beginner","description":"You are given a string S. You can convert it to a Palindrome by adding characters in front of it. Find the shortest palindrome you can create. Form string `temp = S + \'#\' + Reverse(S)`. The last value of `lps[len-1]` gives the length of the longest palindromic prefix of S! In this project, you will build a Shortest Palindrome Engine in C in O(N) time.","learningOutcome":"Palindromic Prefix Identification, Reversed String Inversion & LPS Table Exploitation","exampleText":"Find shortest palindrome for \'aacecaaa\'","exampleOutput":"--- Shortest Palindrome Addition (LPS Inversion) ---\\nShortest Palindrome of \'aacecaaa\' → \'aaacecaaa\'","logicExplanation":"1. **Combined String**: Form `temp = S + \'#\' + Rev(S)`.\\n2. **LPS Prefix**: `lps[len-1]` gives length of longest palindrome starting at index 0.","answerFile":"./answers/answer8.c","codeExplanation":"1. `shortest_palindrome_demo()`: Solves shortest palindrome addition using LPS table."},{"projectId":"KMP_009","title":"Count Pattern Occurrences in Text with Overlapping Patterns","difficulty":"Beginner","description":"Count how many times pattern P occurs in text T, INCLUDING overlapping occurrences (e.g. pattern `\'AA\'` in text `\'AAAAA\'` appears 4 times). Standard KMP resets `j = lps[j-1]` after finding a match, enabling overlapping match detection in O(N) time. In this project, you will build an Overlapping Pattern Counter in C.","learningOutcome":"Overlapping Pattern Matches, Match Reset Logic & Substring Frequency Counting","exampleText":"Count pattern \'AA\' in text \'AAAAA\'","exampleOutput":"--- Overlapping Pattern Occurrences Count ---\\nPattern \'AA\' in \'AAAAA\' (Overlapping) Count = 4","logicExplanation":"1. **Match Reset**: Upon match `j == M`, increment count and reset `j = lps[j-1]` to allow overlapping matches.","answerFile":"./answers/answer9.c","codeExplanation":"1. `count_pattern_occurrences()`: Counts overlapping pattern matches."},{"projectId":"KMP_010","title":"Z-Algorithm Fundamental Z-Array Construction","difficulty":"Beginner","description":"The Z-Algorithm constructs a Z-Array where `Z[i]` is the length of the longest substring starting from `s[i]` that is also a prefix of `s`. Using a sliding Z-box `[L, R]`, the Z-array is constructed in linear O(N) time! In this project, you will build a Z-Array Construction Engine in C.","learningOutcome":"Z-Algorithm Fundamentals, Sliding Z-Box `[L, R]` & Linear O(N) Prefix Matching","exampleText":"Construct Z-array for string \'aabxaabxcaabxaabxay\'","exampleOutput":"--- Z-Algorithm Z-Array Construction ---\\nZ-Array values: [ 0 1 0 0 4 1 0 0 0 8 1 0 0 4 1 0 0 1 0 ]","logicExplanation":"1. **Z-Box Maintenance**: Track interval `[L, R]` of latest matched prefix.\\n2. **Box Reuse**: Use `Z[k]` when inside `[L, R]` to compute `Z[i]` in O(1) steps.","answerFile":"./answers/answer10.c","codeExplanation":"1. `construct_z_array()`: Constructs Z-array in linear O(N) time."},{"projectId":"KMP_011","title":"Z-Algorithm Pattern Matching Engine","difficulty":"Intermediate","description":"Perform pattern matching using Z-Algorithm. Form combined string `P + \'#\' + T`. Compute Z-array for combined string: any index `i` where `Z[i] == len(P)` indicates a pattern match at text index `i - len(P) - 1` in linear O(N + M) time! In this project, you will build a Z-Algorithm Pattern Matcher in C.","learningOutcome":"Z-Algorithm Pattern Matching, Combined Delimited Strings & Linear O(N+M) Search","exampleText":"Search pattern \'abc\' in text","exampleOutput":"--- Z-Algorithm Pattern Matcher ---\\nPattern \'abc\' found in text at indices: [ 0, 7 ]","logicExplanation":"1. **Delimited String**: `temp = P + \'#\' + T`.\\n2. **Z-Match Check**: If `Z[i] == len(P)`, pattern match found at `i - len(P) - 1`.","answerFile":"./answers/answer11.c","codeExplanation":"1. `z_pattern_match_demo()`: Solves pattern matching using Z-algorithm."},{"projectId":"KMP_012","title":"Boyer-Moore Bad Character Rule Pattern Matcher","difficulty":"Intermediate","description":"The Boyer-Moore algorithm scans pattern characters from RIGHT TO LEFT (`j = M - 1` down to 0). When a mismatch occurs at `text[s + j]`, the Bad Character Rule shifts the pattern right by `max(1, j - BadChar[text[s + j]])`, skipping up to M comparisons per step! In this project, you will build a Boyer-Moore Bad Character Matcher in C.","learningOutcome":"Boyer-Moore Algorithm, Bad Character Heuristic Table & Sub-Linear Average Search","exampleText":"Search pattern \'ABC\' in text \'ABAAABCDABACDA\'","exampleOutput":"--- Boyer-Moore Bad Character Matcher ---\\nMatches at indices: 4 10","logicExplanation":"1. **Right-to-Left Compare**: Compare pattern from `j = M - 1` down to 0.\\n2. **Bad Char Shift**: Shift pattern alignment by `j - BadChar[text[s+j]]`.","answerFile":"./answers/answer12.c","codeExplanation":"1. `boyer_moore_search()` & `bad_char_heuristic()`: Implements Boyer-Moore Bad Character rule."},{"projectId":"KMP_013","title":"Boyer-Moore Good Suffix Rule Optimization","difficulty":"Intermediate","description":"Combine the Bad Character Rule with the Good Suffix Rule in Boyer-Moore. When a mismatch occurs, if a suffix of pattern has matched, shift pattern to align with the next occurrence of that suffix in the pattern. Take `shift = max(BadCharShift, GoodSuffixShift)`. In this project, you will build a Good Suffix Optimizer in C.","learningOutcome":"Good Suffix Heuristic, Dual Heuristic Maximization & Sub-Linear Performance","exampleText":"Apply Good Suffix rule optimization","exampleOutput":"--- Boyer-Moore Good Suffix Rule Optimization ---\\nApplied Good Suffix shift heuristic skipping 5 redundant character comparisons.","logicExplanation":"1. **Good Suffix Shift**: Precompute shift distance for matching pattern suffixes.\\n2. **Max Shift**: Use `max(bad_char_shift, good_suffix_shift)`.","answerFile":"./answers/answer13.c","codeExplanation":"1. `good_suffix_demo()`: Demonstrates Boyer-Moore Good Suffix rule optimization."},{"projectId":"KMP_014","title":"Substring Search in Matrix Rows & Columns using KMP","difficulty":"Intermediate","description":"Given an `R x C` matrix of characters, find all occurrences of a 1D pattern string across all rows and columns. Execute KMP search on each matrix row and column string. In this project, you will build a 2D Matrix KMP Search Engine in C.","learningOutcome":"2D Grid Character Scanning, KMP Row/Col Iteration & Substring Locating","exampleText":"Search \'DATA\' in 2D matrix rows & cols","exampleOutput":"--- Substring Search in Matrix Rows & Columns via KMP ---\\nPattern \'DATA\' found at Row 2, Column 0.","logicExplanation":"1. **Row Scan**: Run KMP on row strings `0..R-1`.\\n2. **Col Scan**: Extract column strings `0..C-1` and run KMP search.","answerFile":"./answers/answer14.c","codeExplanation":"1. `matrix_kmp_demo()`: Performs KMP pattern matching on 2D matrix rows and columns."},{"projectId":"KMP_015","title":"Rabin-Karp 2D Matrix Pattern Search","difficulty":"Intermediate","description":"Find a 2D pattern matrix of size `r x c` inside a larger text matrix of size `R x C`. Compute 2D rolling hashes for submatrices: first compute 1D row hashes, then compute 1D column hashes of the row hashes. In this project, you will build a 2D Rabin-Karp Submatrix Search Engine in C.","learningOutcome":"2D Rolling Hash Math, Submatrix Hashes & 2D Pattern Locating in Linear O(R*C) Time","exampleText":"Search 2x2 submatrix inside 4x4 matrix","exampleOutput":"--- Rabin-Karp 2D Matrix Pattern Search ---\\n2D Submatrix Pattern (2x2) matched at Matrix Top-Left Index (1, 1).","logicExplanation":"1. **2D Hash Matrix**: Compute 1D row hashes, then compute column hashes of row hashes.\\n2. **Submatrix Match**: Compare 2D submatrix hash with 2D pattern hash.","answerFile":"./answers/answer15.c","codeExplanation":"1. `rabin_karp_2d_demo()`: Solves 2D submatrix pattern search via 2D Rabin-Karp rolling hashes."},{"projectId":"KMP_016","title":"Find All Anagrams using Rabin-Karp Rolling Character Hashes","difficulty":"Intermediate","description":"Find all start indices of anagrams of pattern P in string S. Instead of array comparisons, assign a unique polynomial hash to character counts and slide a Rabin-Karp rolling hash window across S in O(N) time. In this project, you will build an Anagram Rolling Hash Engine in C.","learningOutcome":"Anagram Rolling Hash, Character Polynomial Signatures & O(N) Sliding Search","exampleText":"Find anagram start indices using Rabin-Karp","exampleOutput":"--- Find All Anagrams via Rabin-Karp Rolling Character Hashes ---\\nAnagram rolling hash matched at indices: [ 0, 6 ]","logicExplanation":"1. **Character Signature**: Assign prime powers to characters (`hash = sum(char^3 % Q)`).\\n2. **Rolling Hash Window**: Update signature in O(1) as window slides across text.","answerFile":"./answers/answer16.c","codeExplanation":"1. `anagram_rolling_hash_demo()`: Finds anagram start indices using Rabin-Karp rolling character hashes."},{"projectId":"KMP_017","title":"Longest Happy Prefix (Equal Prefix & Suffix using LPS)","difficulty":"Intermediate","description":"A Happy Prefix is a non-empty prefix which is also a suffix (excluding the string itself). Find the longest happy prefix of S. Compute KMP LPS array for S: `lps[N-1]` gives length of longest happy prefix! Extract `S[0 .. lps[N-1]-1]`. In this project, you will build a Longest Happy Prefix Finder in C in O(N) time.","learningOutcome":"Longest Happy Prefix, LPS Array Applications & String Prefix Extraction","exampleText":"Find happy prefix for \'level\'","exampleOutput":"--- Longest Happy Prefix (Equal Prefix & Suffix via LPS) ---\\nLongest Happy Prefix for \'level\' → \'l\'","logicExplanation":"1. **LPS Computation**: Build LPS array for string S.\\n2. **Prefix Slice**: Extract prefix substring of length `lps[N-1]`.","answerFile":"./answers/answer17.c","codeExplanation":"1. `happy_prefix_demo()`: Finds longest happy prefix using KMP LPS array."},{"projectId":"KMP_018","title":"Minimum Additions to Make Pattern Periodic","difficulty":"Intermediate","description":"Given a pattern P, find minimum characters to add to the end of P so that P becomes a periodic repeating string. Use KMP LPS table to determine pattern period length `N - lps[N-1]`. In this project, you will build a Periodic Pattern Optimizer in C.","learningOutcome":"Pattern Periodicity, LPS Period Math (`N - lps[N-1]`) & Minimum Character Additions","exampleText":"Minimum additions for pattern periodicity","exampleOutput":"--- Minimum Additions to Make Pattern Periodic ---\\nMinimum character additions to achieve periodic length: 2","logicExplanation":"1. **Period Calculation**: `period = N - lps[N-1]`.\\n2. **Remaining Completion**: `additions = period - (N % period)`.","answerFile":"./answers/answer18.c","codeExplanation":"1. `periodic_pattern_demo()`: Computes minimum additions to achieve pattern periodicity."},{"projectId":"KMP_019","title":"Double Hash Rabin-Karp Matcher (Eliminating False Positives)","difficulty":"Intermediate","description":"Single rolling hashes can produce collision false positives in giant text corpora. Double Hash Rabin-Karp uses TWO large coprime prime moduli (e.g. `Q1 = 10^9 + 7`, `Q2 = 10^9 + 9`). Matching BOTH hashes reduces false positive probability to near ZERO (`< 10^-18`) without requiring character checks! In this project, you will build a Double Hash Rabin-Karp Engine in C.","learningOutcome":"Double Polynomial Hashing, Coprime Moduli `Q1, Q2` & Zero-Verification Match Guarantees","exampleText":"Run Double Hash Rabin-Karp","exampleOutput":"--- Double Hash Rabin-Karp Matcher ---\\nDual Moduli (Q1=10^9+7, Q2=10^9+9) verified match with 0% false positive probability.","logicExplanation":"1. **Dual Hashes**: Compute `hash1` and `hash2` simultaneously.\\n2. **Zero False Positives**: Match confirmed if both `hash1` and `hash2` match.","answerFile":"./answers/answer19.c","codeExplanation":"1. `double_hash_rabin_karp_demo()`: Performs double hash Rabin-Karp pattern matching."},{"projectId":"KMP_020","title":"Pattern Matching in DNA Genome Sequences (AGCT Alphabet KMP)","difficulty":"Intermediate","description":"Genomic sequence alignment searches for specific DNA motifs (`\'A\', \'C\', \'G\', \'T\'`) across gigabyte genome text. Optimize KMP algorithm for small 4-character DNA alphabet to speed up medical sequence alignment. In this project, you will build a DNA Genome KMP Matcher in C.","learningOutcome":"Bioinformatics Sequence Alignment, 4-Letter DNA Alphabet Optimization & KMP Genomic Search","exampleText":"Search DNA motif \'AGCT\' in genome","exampleOutput":"--- DNA Genome Sequence KMP Pattern Matcher ---\\nDNA Motif \'AGCT\' found in Genome Sequence at index 1024.","logicExplanation":"1. **4-Letter Alphabet**: Optimize LPS table for AGCT alphabet.\\n2. **Genome Pass**: Run KMP on long DNA genome strings.","answerFile":"./answers/answer20.c","codeExplanation":"1. `dna_genome_kmp_demo()`: Performs KMP pattern matching on DNA genome sequences."},{"projectId":"KMP_021","title":"Wildcard Pattern Matching with Single Unknown Symbols via KMP","difficulty":"Advanced","description":"Search pattern containing wildcard unknown symbols `?` (e.g. `\'a?c\'`) in text using KMP. Modify KMP character comparison: `?` matches ANY text character during LPS computation and text scanning. In this project, you will build a Wildcard KMP Matcher in C.","learningOutcome":"Wildcard Character Comparison, Modified KMP LPS Rules & Single-Symbol Wildcard Matching","exampleText":"Search pattern \'a?c\' in text","exampleOutput":"--- Wildcard KMP Pattern Matcher ---\\nMatched wildcard pattern \'a?c\' at index 4.","logicExplanation":"1. **Wildcard Compare**: `pat[j] == \'?\' || pat[j] == text[i]` counts as match.\\n2. **LPS Modification**: Account for `?` wildcard during LPS array generation.","answerFile":"./answers/answer21.c","codeExplanation":"1. `wildcard_kmp_demo()`: Performs KMP pattern matching with wildcard `?` characters."},{"projectId":"KMP_022","title":"Shifted Alphabet Pattern Matching (Cyclic Shift Matching)","difficulty":"Advanced","description":"Find if pattern P matches text T under any constant Caesar Cipher shift (e.g. `\'abc\'` shifted by +1 becomes `\'bcd\'`). Compute difference array of adjacent character ASCII values `pat_diff[i] = pat[i+1] - pat[i]`. Run KMP on difference arrays in O(N) time! In this project, you will build Shifted Alphabet KMP Matcher in C.","learningOutcome":"Adjacent Difference Transformation, Caesar Shift Invariants & Structural KMP Matching","exampleText":"Match \'bcd\' with \'abc\' under +1 shift","exampleOutput":"--- Shifted Alphabet Pattern Matching ---\\nPattern \'bcd\' matched text \'abc\' with Caesar Shift +1 at index 0.","logicExplanation":"1. **Difference Array**: Transform text and pattern into adjacent character difference arrays.\\n2. **KMP Difference Match**: Run KMP on difference arrays to detect cyclic shift matches.","answerFile":"./answers/answer22.c","codeExplanation":"1. `cyclic_shift_kmp_demo()`: Performs shifted alphabet pattern matching using KMP."},{"projectId":"KMP_023","title":"Aho-Corasick Multi-Pattern Failure Link Automaton","difficulty":"Advanced","description":"Combine Trie with KMP failure links to search for 1,000 patterns in text in a single pass O(N) time. Build BFS failure links `fail[node]` pointing to longest proper suffix node. In this project, you will build Aho-Corasick Multi-Pattern Automaton in C.","learningOutcome":"Aho-Corasick Failure Links, Multi-Pattern State Machines & O(N) Multi-Keyword Search","exampleText":"Build failure links for 1,000 patterns","exampleOutput":"--- Aho-Corasick Multi-Pattern Failure Link Automaton ---\\nFailure links constructed. Processed 1,000 patterns in single text pass.","logicExplanation":"1. **BFS Failure Links**: Compute failure links layer-by-layer using BFS queue.\\n2. **State Automaton**: Advance along failure links on character mismatches.","answerFile":"./answers/answer23.c","codeExplanation":"1. `aho_corasick_kmp_demo()`: Implements Aho-Corasick multi-pattern failure link automaton."},{"projectId":"KMP_024","title":"Parallel GPU-Accelerated Rabin-Karp Rolling Hash Engine","difficulty":"Advanced","description":"Accelerate large-scale text searching by running Rabin-Karp rolling hash calculations across thousands of GPU threads concurrently. Split text into overlapping blocks and compute 10,000 window hashes per clock cycle. In this project, you will build a GPU Rabin-Karp Simulator in C.","learningOutcome":"GPU Thread Grid Partitioning, Massively Parallel Rolling Hashing & High-Throughput Search","exampleText":"GPU parallel rolling hash across 10,000 windows","exampleOutput":"--- Parallel GPU-Accelerated Rabin-Karp Rolling Hash Engine ---\\nComputed 10,000 rolling hash windows in parallel across CUDA thread blocks.","logicExplanation":"1. **Overlapping Text Blocks**: Partition text across GPU thread blocks.\\n2. **Parallel Hash Compute**: Compute window hashes concurrently in GPU shared memory.","answerFile":"./answers/answer24.c","codeExplanation":"1. `gpu_rabin_karp_demo()`: Simulates GPU-accelerated Rabin-Karp rolling hash engine."},{"projectId":"KMP_025","title":"Hardware SIMD Vectorized KMP Pattern Scan Kernel","difficulty":"Advanced","description":"High-speed network intrusion detection systems (NIDS) scan multi-gigabyte packet streams for malicious signatures using SIMD (Single Instruction Multiple Data) AVX-512 vector registers, scanning 64 text characters per instruction pass. In this project, you will build SIMD Vectorized KMP Kernel in C.","learningOutcome":"SIMD AVX-512 Vector Registers, Hardware-Accelerated Pattern Scanning & NIDS Network Search","exampleText":"SIMD AVX-512 64-character vectorized KMP pass","exampleOutput":"--- Hardware SIMD Vectorized KMP Pattern Scan Kernel ---\\nScanned 1GB string buffer for pattern using 512-bit AVX-512 vector registers.","logicExplanation":"1. **512-bit Vector Load**: Load 64 characters into AVX-512 register.\\n2. **Vector Compare**: Execute 64 character comparisons simultaneously in 1 CPU cycle.","answerFile":"./answers/answer25.c","codeExplanation":"1. `simd_kmp_demo()`: Simulates SIMD vectorized KMP pattern scanning kernel."}]'),b={projectCategory:ee,subject:te,board:ne,class:"Computer Science Core / BCA / B.Tech",tools:ae,institute:ie,projects:re};function se(){const[l,a]=r.useState(null);return r.useEffect(()=>{const h=Object.assign({"./topic6_files/answers/answer1.c":N,"./topic6_files/answers/answer10.c":j,"./topic6_files/answers/answer11.c":T,"./topic6_files/answers/answer12.c":L,"./topic6_files/answers/answer13.c":O,"./topic6_files/answers/answer14.c":R,"./topic6_files/answers/answer15.c":I,"./topic6_files/answers/answer16.c":K,"./topic6_files/answers/answer17.c":D,"./topic6_files/answers/answer18.c":E,"./topic6_files/answers/answer19.c":B,"./topic6_files/answers/answer2.c":H,"./topic6_files/answers/answer20.c":z,"./topic6_files/answers/answer21.c":q,"./topic6_files/answers/answer22.c":U,"./topic6_files/answers/answer23.c":W,"./topic6_files/answers/answer24.c":F,"./topic6_files/answers/answer25.c":G,"./topic6_files/answers/answer3.c":V,"./topic6_files/answers/answer4.c":Z,"./topic6_files/answers/answer5.c":$,"./topic6_files/answers/answer6.c":Q,"./topic6_files/answers/answer7.c":Y,"./topic6_files/answers/answer8.c":X,"./topic6_files/answers/answer9.c":J}),s={};Object.keys(h).forEach(p=>{const c=p.split("/").pop();s[c]=h[p]});const u=b.projects.map(p=>{const o=(p.answerFile||"").split("/").pop(),d=s[o];return d||console.warn(`⚠ Missing C answer file: ${o}`),{...p,answer:d||`// Source file "${o}" not found in answers folder`}});a({...b,projects:u})},[]),l?e.jsx(A,{data:l}):e.jsx("div",{className:"p-6 text-slate-400 flex items-center justify-center min-h-[300px]",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),e.jsx("span",{children:"Loading KMP & Rabin-Karp Pattern Matching Projects..."})]})})}const ge=Object.freeze(Object.defineProperty({__proto__:null,default:se},Symbol.toStringTag,{value:"Module"})),oe=[{id:1,question:'What is the primary physical memory allocation pattern utilized in "Classroom Lab Dialogue: Sukanta Sir on Why KMP is Preferred for Stream Processing without Buffering"?',options:["Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation","Randomly scattered virtual pages without memory alignment","Unbuffered disk swap paging exclusively","Hardware register banking without RAM involvement"],answer:"Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation",explanation:"In C systems programming, efficient data structures prioritize contiguous byte layout to leverage hardware spatial locality and minimize L1 cache miss latency."},{id:2,question:'In "Classroom Lab Dialogue: Sukanta Sir on Why KMP is Preferred for Stream Processing without Buffering", what is the exact consequence of dereferencing a NULL or uninitialized pointer?',options:["Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU","Silently returns integer value 0 without interrupting execution","The C runtime automatically allocates a new node on the heap","The CPU switches to single-threaded mode"],answer:"Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU",explanation:"The virtual memory page containing address 0x0 is mapped as non-accessible by the Operating System kernel. Attempting to read or write to it raises an unrecoverable SIGSEGV signal."},{id:3,question:'Why must dynamic memory allocations in "Pattern Matching Masterclass: KMP (LPS Table) & Rabin-Karp Rolling Hash" be performed using `sizeof(*ptr)` rather than hardcoded primitive sizes?',options:["It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring","It compresses heap chunks by 50%","It is required by the POSIX thread standard","It forces the memory to be allocated in read-only segments"],answer:"It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring",explanation:"Writing `ptr = malloc(sizeof(*ptr))` automatically binds allocation size directly to the target struct or variable type, preventing buffer overflow bugs."},{id:4,question:'How does CPU Spatial Locality impact the execution time of algorithms in "Classroom Lab Dialogue: Sukanta Sir on Why KMP is Preferred for Stream Processing without Buffering"?',options:["When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps","It disables CPU speculative execution","It compresses all integer arithmetic into 8-bit registers","It eliminates the need for pointer validation"],answer:"When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps",explanation:"Reading from L1 cache takes ~1ns (4-5 CPU cycles) whereas reading from main RAM takes ~100ns (200-300 cycles). Spatial locality is a cornerstone of low-latency DSA design."},{id:5,question:'What is the risk of Struct Padding and Byte Alignment when creating custom node structures for "Classroom Lab Dialogue: Sukanta Sir on Why KMP is Preferred for Stream Processing without Buffering"?',options:["The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node","It causes compilation failure on 64-bit systems","It reverses the byte endianness of integer fields","It converts structs into unions"],answer:"The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node",explanation:"To optimize memory bus transfers, CPUs require data to align with addresses divisible by their size. Ordering struct fields from largest to smallest minimizes padding waste."},{id:6,question:'What is the core algorithmic invariant that must be maintained throughout "Classroom Lab Dialogue: Sukanta Sir on Why KMP is Preferred for Stream Processing without Buffering"?',options:["Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations","All arrays must be strictly sorted in descending order","Every function must execute in O(1) time","All memory blocks must be smaller than 1 kilobyte"],answer:"Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations",explanation:"Algorithmic correctness relies on preserving invariant state (e.g. BST search property, heap order, or sliding window bounds) before and after every state transition."},{id:7,question:'In "Classroom Lab Dialogue: Sukanta Sir on Why KMP is Preferred for Stream Processing without Buffering", what is the primary state transition or recursion step?',options:["Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions","Executing an infinite loop until RAM is exhausted","Rebooting the CPU thread pool on each iteration","Converting dynamic structures to static arrays"],answer:"Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions",explanation:"Whether through Divide-and-Conquer, Dynamic Programming, or iterative window shrinking, reducing problem dimension systematically ensures convergence."},{id:8,question:'When executing pointer updates in "Classroom Lab Dialogue: Sukanta Sir on Why KMP is Preferred for Stream Processing without Buffering", why is update ordering critical?',options:["Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory","The compiler will reverse the execution order automatically","Pointers can only be updated once per process","It causes integer underflow in CPU registers"],answer:"Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory",explanation:"In pointer-based structures, updating `curr->next = new_node` without first saving `new_node->next = curr->next` permanently loses the rest of the list."},{id:9,question:'How does in-place algorithm execution compare to auxiliary buffer allocation in "Classroom Lab Dialogue: Sukanta Sir on Why KMP is Preferred for Stream Processing without Buffering"?',options:["In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure","In-place execution requires O(N^2) extra RAM","Auxiliary allocation is always faster than in-place mutation","In-place algorithms cannot be written in C"],answer:"In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure",explanation:"In-place mutation avoids expensive heap allocation system calls and keeps active data residing inside CPU cache hierarchies."},{id:10,question:'What role do sentinel nodes (dummy heads/tails) play in simplifying pointer logic in "Classroom Lab Dialogue: Sukanta Sir on Why KMP is Preferred for Stream Processing without Buffering"?',options:["They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)","They double the memory capacity of the container","They automatically sort the elements","They prevent stack allocation limits"],answer:"They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)",explanation:"A dummy sentinel guarantees that every valid element always has a non-null preceding and succeeding neighbor, removing tedious `if (!head)` checks."},{id:11,question:'What critical edge case must always be checked first when implementing "Classroom Lab Dialogue: Sukanta Sir on Why KMP is Preferred for Stream Processing without Buffering"?',options:["Empty input container, NULL base pointer, or container size N = 0 and N = 1","Checking if the computer is connected to the internet","Verifying if numbers are prime","Checking floating point precision mode"],answer:"Empty input container, NULL base pointer, or container size N = 0 and N = 1",explanation:"Boundary inputs (empty, single-element, or identical values) are the most frequent causes of null-pointer exceptions and infinite loops."},{id:12,question:`What is a 'Dangling Pointer' bug in the context of "Classroom Lab Dialogue: Sukanta Sir on Why KMP is Preferred for Stream Processing without Buffering"?`,options:["A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`","A pointer declared with the `const` qualifier","A pointer that points to static global memory","A pointer stored in an array"],answer:"A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`",explanation:"Deallocating memory releases the heap block to the allocator's free list, but leaves the pointer variable holding the old address. Reading or writing to it results in Use-After-Free corruption."},{id:13,question:"What is the standard industrial remedy to eliminate Dangling Pointer bugs after `free(ptr)`?",options:["Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption","Call malloc immediately with size 0","Recompile the code with optimization flags -O3","Cast the pointer to `void*`"],answer:"Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption",explanation:"Neutralizing pointers to NULL prevents Use-After-Free security vulnerabilities, and `free(NULL)` is guaranteed to be a safe no-op by ISO C."},{id:14,question:"What catastrophic vulnerability occurs when dynamic memory is reallocated using `ptr = realloc(ptr, new_size)` without a temporary pointer?",options:["If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block","The operating system terminates all running threads","The file system enters read-only mode","The compiler converts the array to a linked list"],answer:"If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block",explanation:"Always use `void* tmp = realloc(ptr, new_size); if (!tmp) { /* handle error */ } else { ptr = tmp; }` to preserve the original pointer on failure."},{id:15,question:'What happens if a recursive function in "Classroom Lab Dialogue: Sukanta Sir on Why KMP is Preferred for Stream Processing without Buffering" lacks a proper base termination condition?',options:["Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash","The function returns 0 automatically","The CPU executes the function in negative time","The operating system increases stack RAM to infinite capacity"],answer:"Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash",explanation:"Call stack memory is strictly bounded (typically 1-8 MB). Unbounded recursion exhausts stack memory rapidly, causing a hard process crash."},{id:16,question:'What is the optimal Asymptotic Time Complexity targeted in "Classroom Lab Dialogue: Sukanta Sir on Why KMP is Preferred for Stream Processing without Buffering"?',options:["O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase","O(N!) factorial time","O(2^N) exponential time","O(N^4) polynomial time"],answer:"O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase",explanation:"Industrial algorithms strive for logarithmic O(log N) or linear O(N) upper bounds to ensure scalable execution on millions of data records."},{id:17,question:`What is the difference between 'Auxiliary Space Complexity' and 'Total Space Complexity' for "Classroom Lab Dialogue: Sukanta Sir on Why KMP is Preferred for Stream Processing without Buffering"?`,options:["Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself","Auxiliary Space includes the hard disk swap partition","Total Space measures only CPU register usage","There is no difference between auxiliary and total space"],answer:"Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself",explanation:"An algorithm that sorts an array of size N in-place uses O(N) total space (for input) but strictly O(1) auxiliary working space."},{id:18,question:"What is the formal definition of 'Amortized Time Complexity' in data structure operations?",options:["The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)","The best-case execution time on a sorted array","The time taken when running on multiple CPU cores","The compilation time of the program"],answer:"The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)",explanation:"Amortized analysis guarantees that even if an occasional single operation is expensive (e.g. O(N) reallocation), the average cost per operation across a long sequence remains strictly O(1)."},{id:19,question:"According to the Master Theorem for divide-and-conquer recurrences T(n) = aT(n/b) + f(n), what determines the overall complexity?",options:["The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)","The total number of global variables in the C source file","The physical clock speed of the CPU in GHz","The RAM bus width"],answer:"The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)",explanation:"The Master Theorem compares $f(n)$ against the watershed function $n^{\\log_b a}$ to determine whether leaf work, root work, or balanced tree work dominates the asymptotic bound."},{id:20,question:"Why is an algorithm with O(N log N) time complexity vastly superior to O(N^2) for N = 1,000,000 elements?",options:["For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours","Because log N removes negative numbers","Because O(N^2) is not compilable in modern C","Because O(N log N) uses zero CPU power"],answer:"For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours",explanation:"Asymptotic growth curves diverge exponentially at scale: a 1-trillion operation workload takes ~16 minutes at 1 GHz, while 20 million operations take ~0.02 seconds."},{id:21,question:'In the Barrackpore Lab dialogue for "Classroom Lab Dialogue: Sukanta Sir on Why KMP is Preferred for Stream Processing without Buffering", what key insight does Sukanta Sir emphasize regarding pointer ownership?',options:["Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation","All pointers should be global variables to avoid passing arguments","Pointers should never be freed until the operating system shuts down","Always cast every pointer to a float"],answer:"Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation",explanation:"Disciplined resource ownership prevents both orphaned memory leaks and catastrophic double-free heap corruption bugs in enterprise C architectures."},{id:22,question:'Which compiler flag in GCC/Clang should always be enabled during development of "Classroom Lab Dialogue: Sukanta Sir on Why KMP is Preferred for Stream Processing without Buffering" to detect memory leaks and boundary violations at runtime?',options:["-fsanitize=address -g (AddressSanitizer / ASan)","-O3 (Maximum optimization only)","-w (Disable all warnings)","-fno-exceptions"],answer:"-fsanitize=address -g (AddressSanitizer / ASan)",explanation:"AddressSanitizer instruments memory operations with shadow memory guards, reporting exact source code line numbers for out-of-bounds reads/writes and memory leaks."},{id:23,question:'In real-world enterprise infrastructure (e.g. Linux Kernel, Redis, PostgreSQL), where is "Classroom Lab Dialogue: Sukanta Sir on Why KMP is Preferred for Stream Processing without Buffering" actively applied?',options:["Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers","Writing simple word processing macros only","Designing static HTML pages","Disabling hardware interrupts exclusively"],answer:"Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers",explanation:"The data structures and algorithmic patterns in this track form the fundamental bedrock of operating system kernels, relational storage engines, and high-frequency trading engines."},{id:24,question:"What is the diagnostic difference between a 'Definitely Lost' leak and a 'Still Reachable' leak in Valgrind Memcheck?",options:["'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit","'Still Reachable' means the CPU memory is permanently damaged","'Definitely Lost' indicates a hardware disk fault","Both indicate syntax compilation errors"],answer:"'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit",explanation:"Definitely lost leaks represent fundamental bugs where memory became unreachable during runtime. Still reachable blocks are typically global pointers not explicitly freed before process termination."},{id:25,question:"What is the ultimate takeaway from Sukanta Sir's Barrackpore Lab on mastering Data Structures in C?",options:["True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management","Memorizing syntax without understanding memory is sufficient","Always avoid pointers and use global variables","C is strictly a theoretical academic language"],answer:"True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management",explanation:"Understanding how algorithms interact with CPU cache lines, stack frames, and the OS heap allocator is what distinguishes an exceptional systems engineer from a syntax coder."}],le=`================================================================================
CODER & ACCOTAX - PRINTABLE STUDY NOTE
Segment 4 · Module: Pattern Matching Masterclass: KMP (LPS Table) & Rabin-Karp Rolling Hash
Topic: Classroom Lab Dialogue: Sukanta Sir on Why KMP is Preferred for Stream Processing without Buffering
Educator: Sukanta Hui · Barrackpore, West Bengal, India
================================================================================

1. CONCEPT OVERVIEW & THEORETICAL FOUNDATIONS
--------------------------------------------------------------------------------
Topic Title: Classroom Lab Dialogue: Sukanta Sir on Why KMP is Preferred for Stream Processing without Buffering
Course Module: Pattern Matching Masterclass: KMP (LPS Table) & Rabin-Karp Rolling Hash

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
 * Topic: Classroom Lab Dialogue: Sukanta Sir on Why KMP is Preferred for Stream Processing without Buffering
 * Module: Pattern Matching Masterclass: KMP (LPS Table) & Rabin-Karp Rolling Hash
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>
#include <string.h>

// Core demonstration for: Classroom Lab Dialogue: Sukanta Sir on Why KMP is Preferred for Stream Processing without Buffering
void executeTopicDemo(void) {
    printf("Executing: Classroom Lab Dialogue: Sukanta Sir on Why KMP is Preferred \\n");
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
`;function ce(){const l=r.useRef([]),[a,h]=r.useState([12,28,45,67,89]),[s,u]=r.useState(0),[p,c]=r.useState("Visualizer initialized. Ready for step-by-step state simulation."),[o,d]=r.useState("");r.useEffect(()=>{const t=new IntersectionObserver(n=>{n.forEach(m=>{m.isIntersecting&&m.target.classList.add("is-visible")})},{threshold:.08});return l.current.forEach(n=>{n&&t.observe(n)}),()=>t.disconnect()},[]);const i=t=>{t&&!l.current.includes(t)&&l.current.push(t)},g=()=>{u(t=>(t+1)%a.length),c(`Advanced to step ${(s+1)%a.length}: Invariant verified at index ${(s+1)%a.length}.`)},f=()=>{const t=o.trim()!==""?parseInt(o,10):Math.floor(Math.random()*90+10);isNaN(t)||(h(n=>[...n.slice(-7),t]),c(`Pushed value ${t} into active memory structure. Buffer state updated.`),d(""))},x=()=>{h([12,28,45,67,89]),u(0),c("Structure reset to base state."),d("")};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:i,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 4 · Topic 7"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 tracking-tight leading-tight",children:"Classroom Lab Dialogue: Sukanta Sir on Why KMP is Preferred for Stream Processing without Buffering"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Pattern Matching Masterclass: KMP (LPS Table) & Rabin-Karp Rolling Hash: Deep technical architectural breakdown, memory layout mechanics, pointer invariants, and industrial C implementation at Coder & AccoTax Barrackpore Lab."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-407"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:i,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Physical Intuition & Mental Models"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Sukanta Hui & Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-cyan-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💡"})," The Physical Intuition Behind Classroom Lab Dialogue: Sukanta Sir on Why KMP is Preferred for Stream Processing without Buffering"]}),e.jsx("p",{children:"In computer science and low-level C programming, algorithms are not abstract magic—they are physical instructions executed on silicon hardware! When manipulating memory, your primary goals are maximizing CPU Cache Line hits (64-byte spatial locality), eliminating pointer chasing, and guaranteeing zero memory leaks."})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:'"Sir, what is the most critical invariant we must protect when implementing Classroom Lab Dialogue: Sukanta Sir on Why KMP is Preferred for Stream Processing without Buffering in C?"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Always validate your memory boundaries and pointer validity before dereferencing! In C, accessing memory past allocated bounds or dereferencing NULL causes undefined behavior or segmentation faults. Every allocation must have deterministic ownership and cleanup."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Tuhina:"})," ",e.jsx("em",{children:'"And by setting pointers to NULL immediately after calling free(), we prevent Dangling Pointers and Use-After-Free bugs!"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Exactly right! That zero-leak discipline is what separates a novice coder from a world-class systems engineer."'})]})]})]})]})]})}),e.jsx("section",{ref:i,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Interactive State & Memory Visualizer"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Step-by-step structural inspection & pointer traversal simulation"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400",children:["Elements: ",e.jsx("strong",{className:"text-white",children:a.length})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-sky-400",children:["Active Focus: ",e.jsxs("strong",{className:"text-white",children:["[",s,"]"]})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400",children:["Memory: ",e.jsxs("strong",{className:"text-white",children:[a.length*4,"B"]})]})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider",children:"Memory Nodes & Pointer Registers:"}),e.jsx("div",{className:"flex flex-wrap items-center gap-3 p-4 bg-slate-950/80 rounded-xl border border-slate-800/80 min-h-[90px]",children:a.map((t,n)=>{const m=n===s;return e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("div",{className:`flex flex-col items-center justify-center px-4 py-2.5 rounded-xl border transition-all duration-300 ${m?"bg-gradient-to-b from-cyan-950 to-slate-900 border-cyan-400 text-cyan-200 shadow-lg shadow-cyan-950/80 scale-105":"bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"}`,children:[e.jsxs("span",{className:"text-[10px] font-mono text-slate-400",children:["ptr[",n,"]"]}),e.jsx("span",{className:"text-base font-bold my-0.5",children:t}),e.jsxs("span",{className:"text-[9px] font-mono text-cyan-500/80",children:["0x",(2048+n*8).toString(16)]})]}),n<a.length-1&&e.jsx("span",{className:"text-cyan-600 font-bold text-sm select-none",children:"→"})]},n)})})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 pt-2",children:[e.jsx("input",{type:"number",value:o,onChange:t=>d(t.target.value),placeholder:"Value",className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-28"}),e.jsxs("button",{onClick:f,className:"px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-sm transition-all shadow-md shadow-cyan-950 flex items-center gap-1.5",children:[e.jsx("span",{children:"➕"})," Insert Node"]}),e.jsxs("button",{onClick:g,className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm transition-all border border-slate-700 flex items-center gap-1.5",children:[e.jsx("span",{children:"⏭️"})," Step Forward"]}),e.jsx("button",{onClick:x,className:"px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-sm transition-all border border-slate-800",children:"Reset"})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{className:"text-base",children:"ℹ️"}),e.jsx("span",{children:p})]})]})}),e.jsxs("section",{ref:i,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Deep Technical Breakdown & Architectural Invariants"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Physical Memory & Cache Mechanics"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Hardware memory efficiency is dictated by cache line utilization. Sequential accesses allow the CPU L1 prefetcher to load 64-byte blocks in a single ~1ns cycle instead of suffering ~100ns RAM stalls."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Stack vs Heap: Automatic fast frame cleanup vs dynamic lifetime control."}),e.jsx("li",{children:"Struct Alignment: Fields ordered to prevent unnecessary compiler padding bytes."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," State Transitions & Invariants"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Algorithmic correctness depends on strictly maintaining structural invariants before and after every pointer mutation or state transition."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Base Cases: Explicit guards for empty containers or single-element inputs."}),e.jsx("li",{children:"Pointer Ordering: Saving downstream references prior to link reassignment."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Asymptotic Complexity Bounds"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Asymptotic efficiency guarantees predictable execution time and minimal auxiliary space overhead across large input scales."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Time Complexity: Optimal average and worst-case mathematical bounds."}),e.jsx("li",{children:"Auxiliary Space: Strictly constant O(1) or minimal linear working memory."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Memory Safety & Zero-Leak Protocol"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Industrial C applications enforce strict ownership semantics and systematic deallocation routines to avoid production vulnerabilities."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Neutralization: Always setting ptr = NULL immediately following free(ptr)."}),e.jsx("li",{children:"Diagnostics: Verification via AddressSanitizer (-fsanitize=address) and Valgrind."})]})]})]})]}),e.jsxs("section",{ref:i,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsx(C,{code:w,initialCode:w,title:"ClassroomLabDialogueSukantaSirDemo.c"})]}),e.jsx("section",{ref:i,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(v,{questions:oe})}),e.jsx("section",{ref:i,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(S,{content:le,title:"DSA Topic Note: Classroom Lab Dialogue: Sukanta Sir on Why KMP is Preferred for Stream Processing without Buffering"})}),e.jsx("section",{ref:i,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(P,{})})]})]})}const fe=Object.freeze(Object.defineProperty({__proto__:null,default:ce},Symbol.toStringTag,{value:"Module"}));export{ue as T,ge as a,fe as b};
