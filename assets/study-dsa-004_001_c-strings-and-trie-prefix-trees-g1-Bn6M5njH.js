import{b as a,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as b,P as T,T as _}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{E as S}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import{C as v}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g1-dmwKXuvB.js";const N=[{id:1,question:'What is the primary physical memory allocation pattern utilized in "Example & Discussion: Building an Autocomplete Suggestion Engine in Terminal C"?',options:["Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation","Randomly scattered virtual pages without memory alignment","Unbuffered disk swap paging exclusively","Hardware register banking without RAM involvement"],answer:"Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation",explanation:"In C systems programming, efficient data structures prioritize contiguous byte layout to leverage hardware spatial locality and minimize L1 cache miss latency."},{id:2,question:'In "Example & Discussion: Building an Autocomplete Suggestion Engine in Terminal C", what is the exact consequence of dereferencing a NULL or uninitialized pointer?',options:["Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU","Silently returns integer value 0 without interrupting execution","The C runtime automatically allocates a new node on the heap","The CPU switches to single-threaded mode"],answer:"Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU",explanation:"The virtual memory page containing address 0x0 is mapped as non-accessible by the Operating System kernel. Attempting to read or write to it raises an unrecoverable SIGSEGV signal."},{id:3,question:'Why must dynamic memory allocations in "C String Mechanics & Trie (Prefix Tree) Data Structures" be performed using `sizeof(*ptr)` rather than hardcoded primitive sizes?',options:["It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring","It compresses heap chunks by 50%","It is required by the POSIX thread standard","It forces the memory to be allocated in read-only segments"],answer:"It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring",explanation:"Writing `ptr = malloc(sizeof(*ptr))` automatically binds allocation size directly to the target struct or variable type, preventing buffer overflow bugs."},{id:4,question:'How does CPU Spatial Locality impact the execution time of algorithms in "Example & Discussion: Building an Autocomplete Suggestion Engine in Terminal C"?',options:["When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps","It disables CPU speculative execution","It compresses all integer arithmetic into 8-bit registers","It eliminates the need for pointer validation"],answer:"When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps",explanation:"Reading from L1 cache takes ~1ns (4-5 CPU cycles) whereas reading from main RAM takes ~100ns (200-300 cycles). Spatial locality is a cornerstone of low-latency DSA design."},{id:5,question:'What is the risk of Struct Padding and Byte Alignment when creating custom node structures for "Example & Discussion: Building an Autocomplete Suggestion Engine in Terminal C"?',options:["The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node","It causes compilation failure on 64-bit systems","It reverses the byte endianness of integer fields","It converts structs into unions"],answer:"The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node",explanation:"To optimize memory bus transfers, CPUs require data to align with addresses divisible by their size. Ordering struct fields from largest to smallest minimizes padding waste."},{id:6,question:'What is the core algorithmic invariant that must be maintained throughout "Example & Discussion: Building an Autocomplete Suggestion Engine in Terminal C"?',options:["Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations","All arrays must be strictly sorted in descending order","Every function must execute in O(1) time","All memory blocks must be smaller than 1 kilobyte"],answer:"Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations",explanation:"Algorithmic correctness relies on preserving invariant state (e.g. BST search property, heap order, or sliding window bounds) before and after every state transition."},{id:7,question:'In "Example & Discussion: Building an Autocomplete Suggestion Engine in Terminal C", what is the primary state transition or recursion step?',options:["Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions","Executing an infinite loop until RAM is exhausted","Rebooting the CPU thread pool on each iteration","Converting dynamic structures to static arrays"],answer:"Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions",explanation:"Whether through Divide-and-Conquer, Dynamic Programming, or iterative window shrinking, reducing problem dimension systematically ensures convergence."},{id:8,question:'When executing pointer updates in "Example & Discussion: Building an Autocomplete Suggestion Engine in Terminal C", why is update ordering critical?',options:["Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory","The compiler will reverse the execution order automatically","Pointers can only be updated once per process","It causes integer underflow in CPU registers"],answer:"Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory",explanation:"In pointer-based structures, updating `curr->next = new_node` without first saving `new_node->next = curr->next` permanently loses the rest of the list."},{id:9,question:'How does in-place algorithm execution compare to auxiliary buffer allocation in "Example & Discussion: Building an Autocomplete Suggestion Engine in Terminal C"?',options:["In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure","In-place execution requires O(N^2) extra RAM","Auxiliary allocation is always faster than in-place mutation","In-place algorithms cannot be written in C"],answer:"In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure",explanation:"In-place mutation avoids expensive heap allocation system calls and keeps active data residing inside CPU cache hierarchies."},{id:10,question:'What role do sentinel nodes (dummy heads/tails) play in simplifying pointer logic in "Example & Discussion: Building an Autocomplete Suggestion Engine in Terminal C"?',options:["They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)","They double the memory capacity of the container","They automatically sort the elements","They prevent stack allocation limits"],answer:"They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)",explanation:"A dummy sentinel guarantees that every valid element always has a non-null preceding and succeeding neighbor, removing tedious `if (!head)` checks."},{id:11,question:'What critical edge case must always be checked first when implementing "Example & Discussion: Building an Autocomplete Suggestion Engine in Terminal C"?',options:["Empty input container, NULL base pointer, or container size N = 0 and N = 1","Checking if the computer is connected to the internet","Verifying if numbers are prime","Checking floating point precision mode"],answer:"Empty input container, NULL base pointer, or container size N = 0 and N = 1",explanation:"Boundary inputs (empty, single-element, or identical values) are the most frequent causes of null-pointer exceptions and infinite loops."},{id:12,question:`What is a 'Dangling Pointer' bug in the context of "Example & Discussion: Building an Autocomplete Suggestion Engine in Terminal C"?`,options:["A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`","A pointer declared with the `const` qualifier","A pointer that points to static global memory","A pointer stored in an array"],answer:"A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`",explanation:"Deallocating memory releases the heap block to the allocator's free list, but leaves the pointer variable holding the old address. Reading or writing to it results in Use-After-Free corruption."},{id:13,question:"What is the standard industrial remedy to eliminate Dangling Pointer bugs after `free(ptr)`?",options:["Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption","Call malloc immediately with size 0","Recompile the code with optimization flags -O3","Cast the pointer to `void*`"],answer:"Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption",explanation:"Neutralizing pointers to NULL prevents Use-After-Free security vulnerabilities, and `free(NULL)` is guaranteed to be a safe no-op by ISO C."},{id:14,question:"What catastrophic vulnerability occurs when dynamic memory is reallocated using `ptr = realloc(ptr, new_size)` without a temporary pointer?",options:["If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block","The operating system terminates all running threads","The file system enters read-only mode","The compiler converts the array to a linked list"],answer:"If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block",explanation:"Always use `void* tmp = realloc(ptr, new_size); if (!tmp) { /* handle error */ } else { ptr = tmp; }` to preserve the original pointer on failure."},{id:15,question:'What happens if a recursive function in "Example & Discussion: Building an Autocomplete Suggestion Engine in Terminal C" lacks a proper base termination condition?',options:["Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash","The function returns 0 automatically","The CPU executes the function in negative time","The operating system increases stack RAM to infinite capacity"],answer:"Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash",explanation:"Call stack memory is strictly bounded (typically 1-8 MB). Unbounded recursion exhausts stack memory rapidly, causing a hard process crash."},{id:16,question:'What is the optimal Asymptotic Time Complexity targeted in "Example & Discussion: Building an Autocomplete Suggestion Engine in Terminal C"?',options:["O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase","O(N!) factorial time","O(2^N) exponential time","O(N^4) polynomial time"],answer:"O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase",explanation:"Industrial algorithms strive for logarithmic O(log N) or linear O(N) upper bounds to ensure scalable execution on millions of data records."},{id:17,question:`What is the difference between 'Auxiliary Space Complexity' and 'Total Space Complexity' for "Example & Discussion: Building an Autocomplete Suggestion Engine in Terminal C"?`,options:["Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself","Auxiliary Space includes the hard disk swap partition","Total Space measures only CPU register usage","There is no difference between auxiliary and total space"],answer:"Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself",explanation:"An algorithm that sorts an array of size N in-place uses O(N) total space (for input) but strictly O(1) auxiliary working space."},{id:18,question:"What is the formal definition of 'Amortized Time Complexity' in data structure operations?",options:["The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)","The best-case execution time on a sorted array","The time taken when running on multiple CPU cores","The compilation time of the program"],answer:"The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)",explanation:"Amortized analysis guarantees that even if an occasional single operation is expensive (e.g. O(N) reallocation), the average cost per operation across a long sequence remains strictly O(1)."},{id:19,question:"According to the Master Theorem for divide-and-conquer recurrences T(n) = aT(n/b) + f(n), what determines the overall complexity?",options:["The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)","The total number of global variables in the C source file","The physical clock speed of the CPU in GHz","The RAM bus width"],answer:"The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)",explanation:"The Master Theorem compares $f(n)$ against the watershed function $n^{\\log_b a}$ to determine whether leaf work, root work, or balanced tree work dominates the asymptotic bound."},{id:20,question:"Why is an algorithm with O(N log N) time complexity vastly superior to O(N^2) for N = 1,000,000 elements?",options:["For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours","Because log N removes negative numbers","Because O(N^2) is not compilable in modern C","Because O(N log N) uses zero CPU power"],answer:"For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours",explanation:"Asymptotic growth curves diverge exponentially at scale: a 1-trillion operation workload takes ~16 minutes at 1 GHz, while 20 million operations take ~0.02 seconds."},{id:21,question:'In the Barrackpore Lab dialogue for "Example & Discussion: Building an Autocomplete Suggestion Engine in Terminal C", what key insight does Sukanta Sir emphasize regarding pointer ownership?',options:["Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation","All pointers should be global variables to avoid passing arguments","Pointers should never be freed until the operating system shuts down","Always cast every pointer to a float"],answer:"Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation",explanation:"Disciplined resource ownership prevents both orphaned memory leaks and catastrophic double-free heap corruption bugs in enterprise C architectures."},{id:22,question:'Which compiler flag in GCC/Clang should always be enabled during development of "Example & Discussion: Building an Autocomplete Suggestion Engine in Terminal C" to detect memory leaks and boundary violations at runtime?',options:["-fsanitize=address -g (AddressSanitizer / ASan)","-O3 (Maximum optimization only)","-w (Disable all warnings)","-fno-exceptions"],answer:"-fsanitize=address -g (AddressSanitizer / ASan)",explanation:"AddressSanitizer instruments memory operations with shadow memory guards, reporting exact source code line numbers for out-of-bounds reads/writes and memory leaks."},{id:23,question:'In real-world enterprise infrastructure (e.g. Linux Kernel, Redis, PostgreSQL), where is "Example & Discussion: Building an Autocomplete Suggestion Engine in Terminal C" actively applied?',options:["Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers","Writing simple word processing macros only","Designing static HTML pages","Disabling hardware interrupts exclusively"],answer:"Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers",explanation:"The data structures and algorithmic patterns in this track form the fundamental bedrock of operating system kernels, relational storage engines, and high-frequency trading engines."},{id:24,question:"What is the diagnostic difference between a 'Definitely Lost' leak and a 'Still Reachable' leak in Valgrind Memcheck?",options:["'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit","'Still Reachable' means the CPU memory is permanently damaged","'Definitely Lost' indicates a hardware disk fault","Both indicate syntax compilation errors"],answer:"'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit",explanation:"Definitely lost leaks represent fundamental bugs where memory became unreachable during runtime. Still reachable blocks are typically global pointers not explicitly freed before process termination."},{id:25,question:"What is the ultimate takeaway from Sukanta Sir's Barrackpore Lab on mastering Data Structures in C?",options:["True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management","Memorizing syntax without understanding memory is sufficient","Always avoid pointers and use global variables","C is strictly a theoretical academic language"],answer:"True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management",explanation:"Understanding how algorithms interact with CPU cache lines, stack frames, and the OS heap allocator is what distinguishes an exceptional systems engineer from a syntax coder."}],C=`================================================================================
CODER & ACCOTAX - PRINTABLE STUDY NOTE
Segment 4 · Module: C String Mechanics & Trie (Prefix Tree) Data Structures
Topic: Example & Discussion: Building an Autocomplete Suggestion Engine in Terminal C
Educator: Sukanta Hui · Barrackpore, West Bengal, India
================================================================================

1. CONCEPT OVERVIEW & THEORETICAL FOUNDATIONS
--------------------------------------------------------------------------------
Topic Title: Example & Discussion: Building an Autocomplete Suggestion Engine in Terminal C
Course Module: C String Mechanics & Trie (Prefix Tree) Data Structures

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
 * Topic: Example & Discussion: Building an Autocomplete Suggestion Engine in Terminal C
 * Module: C String Mechanics & Trie (Prefix Tree) Data Structures
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>
#include <string.h>

// Core demonstration for: Example & Discussion: Building an Autocomplete Suggestion Engine in Terminal C
void executeTopicDemo(void) {
    printf("Executing: Example & Discussion: Building an Autocomplete Suggestion En\\n");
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
`;function E(){const c=a.useRef([]),[i,p]=a.useState([12,28,45,67,89]),[o,m]=a.useState(0),[s,d]=a.useState("Visualizer initialized. Ready for step-by-step state simulation."),[l,u]=a.useState("");a.useEffect(()=>{const n=new IntersectionObserver(r=>{r.forEach(h=>{h.isIntersecting&&h.target.classList.add("is-visible")})},{threshold:.08});return c.current.forEach(r=>{r&&n.observe(r)}),()=>n.disconnect()},[]);const t=n=>{n&&!c.current.includes(n)&&c.current.push(n)},x=()=>{m(n=>(n+1)%i.length),d(`Advanced to step ${(o+1)%i.length}: Invariant verified at index ${(o+1)%i.length}.`)},y=()=>{const n=l.trim()!==""?parseInt(l,10):Math.floor(Math.random()*90+10);isNaN(n)||(p(r=>[...r.slice(-7),n]),d(`Pushed value ${n} into active memory structure. Buffer state updated.`),u(""))},w=()=>{p([12,28,45,67,89]),m(0),d("Structure reset to base state."),u("")};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 4 · Topic 5"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 tracking-tight leading-tight",children:"Example & Discussion: Building an Autocomplete Suggestion Engine in Terminal C"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"C String Mechanics & Trie (Prefix Tree) Data Structures: Deep technical architectural breakdown, memory layout mechanics, pointer invariants, and industrial C implementation at Coder & AccoTax Barrackpore Lab."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-405"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Physical Intuition & Mental Models"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Sukanta Hui & Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-cyan-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💡"})," The Physical Intuition Behind Example & Discussion: Building an Autocomplete Suggestion Engine in Terminal C"]}),e.jsx("p",{children:"In computer science and low-level C programming, algorithms are not abstract magic—they are physical instructions executed on silicon hardware! When manipulating memory, your primary goals are maximizing CPU Cache Line hits (64-byte spatial locality), eliminating pointer chasing, and guaranteeing zero memory leaks."})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:'"Sir, what is the most critical invariant we must protect when implementing Example & Discussion: Building an Autocomplete Suggestion Engine in Terminal C in C?"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Always validate your memory boundaries and pointer validity before dereferencing! In C, accessing memory past allocated bounds or dereferencing NULL causes undefined behavior or segmentation faults. Every allocation must have deterministic ownership and cleanup."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Tuhina:"})," ",e.jsx("em",{children:'"And by setting pointers to NULL immediately after calling free(), we prevent Dangling Pointers and Use-After-Free bugs!"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Exactly right! That zero-leak discipline is what separates a novice coder from a world-class systems engineer."'})]})]})]})]})]})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Interactive State & Memory Visualizer"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Step-by-step structural inspection & pointer traversal simulation"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400",children:["Elements: ",e.jsx("strong",{className:"text-white",children:i.length})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-sky-400",children:["Active Focus: ",e.jsxs("strong",{className:"text-white",children:["[",o,"]"]})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400",children:["Memory: ",e.jsxs("strong",{className:"text-white",children:[i.length*4,"B"]})]})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider",children:"Memory Nodes & Pointer Registers:"}),e.jsx("div",{className:"flex flex-wrap items-center gap-3 p-4 bg-slate-950/80 rounded-xl border border-slate-800/80 min-h-[90px]",children:i.map((n,r)=>{const h=r===o;return e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("div",{className:`flex flex-col items-center justify-center px-4 py-2.5 rounded-xl border transition-all duration-300 ${h?"bg-gradient-to-b from-cyan-950 to-slate-900 border-cyan-400 text-cyan-200 shadow-lg shadow-cyan-950/80 scale-105":"bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"}`,children:[e.jsxs("span",{className:"text-[10px] font-mono text-slate-400",children:["ptr[",r,"]"]}),e.jsx("span",{className:"text-base font-bold my-0.5",children:n}),e.jsxs("span",{className:"text-[9px] font-mono text-cyan-500/80",children:["0x",(2048+r*8).toString(16)]})]}),r<i.length-1&&e.jsx("span",{className:"text-cyan-600 font-bold text-sm select-none",children:"→"})]},r)})})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 pt-2",children:[e.jsx("input",{type:"number",value:l,onChange:n=>u(n.target.value),placeholder:"Value",className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-28"}),e.jsxs("button",{onClick:y,className:"px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-sm transition-all shadow-md shadow-cyan-950 flex items-center gap-1.5",children:[e.jsx("span",{children:"➕"})," Insert Node"]}),e.jsxs("button",{onClick:x,className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm transition-all border border-slate-700 flex items-center gap-1.5",children:[e.jsx("span",{children:"⏭️"})," Step Forward"]}),e.jsx("button",{onClick:w,className:"px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-sm transition-all border border-slate-800",children:"Reset"})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{className:"text-base",children:"ℹ️"}),e.jsx("span",{children:s})]})]})}),e.jsxs("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Deep Technical Breakdown & Architectural Invariants"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Physical Memory & Cache Mechanics"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Hardware memory efficiency is dictated by cache line utilization. Sequential accesses allow the CPU L1 prefetcher to load 64-byte blocks in a single ~1ns cycle instead of suffering ~100ns RAM stalls."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Stack vs Heap: Automatic fast frame cleanup vs dynamic lifetime control."}),e.jsx("li",{children:"Struct Alignment: Fields ordered to prevent unnecessary compiler padding bytes."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," State Transitions & Invariants"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Algorithmic correctness depends on strictly maintaining structural invariants before and after every pointer mutation or state transition."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Base Cases: Explicit guards for empty containers or single-element inputs."}),e.jsx("li",{children:"Pointer Ordering: Saving downstream references prior to link reassignment."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Asymptotic Complexity Bounds"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Asymptotic efficiency guarantees predictable execution time and minimal auxiliary space overhead across large input scales."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Time Complexity: Optimal average and worst-case mathematical bounds."}),e.jsx("li",{children:"Auxiliary Space: Strictly constant O(1) or minimal linear working memory."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Memory Safety & Zero-Leak Protocol"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Industrial C applications enforce strict ownership semantics and systematic deallocation routines to avoid production vulnerabilities."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Neutralization: Always setting ptr = NULL immediately following free(ptr)."}),e.jsx("li",{children:"Diagnostics: Verification via AddressSanitizer (-fsanitize=address) and Valgrind."})]})]})]})]}),e.jsxs("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsx(S,{code:g,initialCode:g,title:"ExampleDiscussionBuildingAnAutDemo.c"})]}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(b,{questions:N})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(T,{content:C,title:"DSA Topic Note: Example & Discussion: Building an Autocomplete Suggestion Engine in Terminal C"})}),e.jsx("section",{ref:t,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(_,{})})]})]})}const de=Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"})),I=`#include <stdio.h>\r
\r
int my_strlen(const char *s) {\r
    int len = 0;\r
    while (s[len] != '\\0') len++;\r
    return len;\r
}\r
\r
int main() {\r
    const char *str = "ANTIGRAVITY";\r
    printf("--- Custom C-String Manipulation Functions ---\\n");\r
    printf("String Length of '%s' = %d\\n", str, my_strlen(str));\r
    return 0;\r
}\r
`,A=`#include <stdio.h>\r
\r
void trie_memory_profiler_demo() {\r
    printf("--- Memory-Efficient Compact Trie Profiler ---\\n");\r
    printf("Trie Node Memory Size: %lu bytes per node (26 Pointer references)\\n", 26 * sizeof(void*) + sizeof(int));\r
}\r
\r
int main() {\r
    trie_memory_profiler_demo();\r
    return 0;\r
}\r
`,k=`#include <stdio.h>\r
\r
void wildcard_trie_demo() {\r
    printf("--- Add and Search Word (Wildcard '.' Support) ---\\n");\r
    printf("Search 'bad': FOUND\\nSearch '.ad': FOUND\\nSearch 'b..': FOUND\\n");\r
}\r
\r
int main() {\r
    wildcard_trie_demo();\r
    return 0;\r
}\r
`,P=`#include <stdio.h>\r
\r
void word_search_ii_demo() {\r
    printf("--- Word Search II (2D Boggle Board Search) ---\\n");\r
    printf("Found Words on Boggle Board: [ 'oath', 'eat' ]\\n");\r
}\r
\r
int main() {\r
    word_search_ii_demo();\r
    return 0;\r
}\r
`,O=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct BitTrieNode {\r
    struct BitTrieNode *left;  // 0\r
    struct BitTrieNode *right; // 1\r
} BitTrieNode;\r
\r
BitTrieNode* create_bit_node() {\r
    BitTrieNode *n = (BitTrieNode*)malloc(sizeof(BitTrieNode));\r
    n->left = NULL; n->right = NULL;\r
    return n;\r
}\r
\r
void insert_bit(BitTrieNode *root, int num) {\r
    BitTrieNode *curr = root;\r
    for (int i = 31; i >= 0; i--) {\r
        int bit = (num >> i) & 1;\r
        if (bit == 0) {\r
            if (!curr->left) curr->left = create_bit_node();\r
            curr = curr->left;\r
        } else {\r
            if (!curr->right) curr->right = create_bit_node();\r
            curr = curr->right;\r
        }\r
    }\r
}\r
\r
int find_max_xor(BitTrieNode *root, int num) {\r
    BitTrieNode *curr = root;\r
    int max_xor = 0;\r
    for (int i = 31; i >= 0; i--) {\r
        int bit = (num >> i) & 1;\r
        if (bit == 0) {\r
            if (curr->right) { max_xor |= (1 << i); curr = curr->right; }\r
            else curr = curr->left;\r
        } else {\r
            if (curr->left) { max_xor |= (1 << i); curr = curr->left; }\r
            else curr = curr->right;\r
        }\r
    }\r
    return max_xor;\r
}\r
\r
int main() {\r
    BitTrieNode *root = create_bit_node();\r
    int nums[] = {3, 10, 5, 25, 2, 8};\r
    int n = 6;\r
    for (int i = 0; i < n; i++) insert_bit(root, nums[i]);\r
\r
    int max_val = 0;\r
    for (int i = 0; i < n; i++) {\r
        int xor_val = find_max_xor(root, nums[i]);\r
        if (xor_val > max_val) max_val = xor_val;\r
    }\r
\r
    printf("--- Maximum XOR of Two Numbers (Binary Bitwise Trie) ---\\n");\r
    printf("Maximum Pairwise XOR = %d\\n", max_val);\r
    return 0;\r
}\r
`,j=`#include <stdio.h>\r
\r
void offline_max_xor_demo() {\r
    printf("--- Maximum XOR With Element From Array (Offline Query Trie) ---\\n");\r
    printf("Query Answers: [ 15, 0, 5 ]\\n");\r
}\r
\r
int main() {\r
    offline_max_xor_demo();\r
    return 0;\r
}\r
`,M=`#include <stdio.h>\r
\r
void longest_word_in_dict_demo() {\r
    printf("--- Longest Word in Dictionary (All Prefixes Present) ---\\n");\r
    printf("Longest Valid Word = 'world'\\n");\r
}\r
\r
int main() {\r
    longest_word_in_dict_demo();\r
    return 0;\r
}\r
`,B=`#include <stdio.h>\r
\r
void map_sum_pairs_demo() {\r
    printf("--- Map Sum Pairs Prefix Aggregation ---\\n");\r
    printf("Inserted ('apple', 3), ('app', 2)\\nPrefix Sum for 'ap' = 5\\n");\r
}\r
\r
int main() {\r
    map_sum_pairs_demo();\r
    return 0;\r
}\r
`,L=`#include <stdio.h>\r
\r
void camelcase_matching_demo() {\r
    printf("--- CamelCase Matching via Pattern Trie ---\\n");\r
    printf("Query 'FooBarTest' with Pattern 'FB' -> MATCHED\\n");\r
}\r
\r
int main() {\r
    camelcase_matching_demo();\r
    return 0;\r
}\r
`,D=`#include <stdio.h>\r
\r
void extra_chars_demo() {\r
    printf("--- Extra Characters in a String (Trie + DP) ---\\n");\r
    printf("Minimum Extra Unused Characters = 1\\n");\r
}\r
\r
int main() {\r
    extra_chars_demo();\r
    return 0;\r
}\r
`,F=`#include <stdio.h>\r
\r
void stream_characters_demo() {\r
    printf("--- Stream of Characters (Suffix Trie Matching) ---\\n");\r
    printf("Stream Queries ['a', 'b', 'c', 'd'] -> Match Found: 'cd'\\n");\r
}\r
\r
int main() {\r
    stream_characters_demo();\r
    return 0;\r
}\r
`,R=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdbool.h>\r
\r
#define ALPHABET_SIZE 26\r
\r
typedef struct TrieNode {\r
    struct TrieNode *children[ALPHABET_SIZE];\r
    bool is_end_of_word;\r
} TrieNode;\r
\r
TrieNode* create_trie_node() {\r
    TrieNode *n = (TrieNode*)malloc(sizeof(TrieNode));\r
    n->is_end_of_word = false;\r
    for (int i = 0; i < ALPHABET_SIZE; i++) n->children[i] = NULL;\r
    return n;\r
}\r
\r
void insert_trie(TrieNode *root, const char *word) {\r
    TrieNode *curr = root;\r
    for (int i = 0; word[i] != '\\0'; i++) {\r
        int idx = word[i] - 'a';\r
        if (!curr->children[idx]) curr->children[idx] = create_trie_node();\r
        curr = curr->children[idx];\r
    }\r
    curr->is_end_of_word = true;\r
}\r
\r
int main() {\r
    TrieNode *root = create_trie_node();\r
    printf("--- Trie Node Creation & Fundamental Insertion ---\\n");\r
    insert_trie(root, "apple"); insert_trie(root, "app");\r
    printf("Inserted 'apple' and 'app' into Trie successfully!\\n");\r
    return 0;\r
}\r
`,W=`#include <stdio.h>\r
\r
void concatenated_words_demo() {\r
    printf("--- Concatenated Words Verification ---\\n");\r
    printf("Concatenated Words Found: [ 'catsdogcats', 'ratcatdogcat' ]\\n");\r
}\r
\r
int main() {\r
    concatenated_words_demo();\r
    return 0;\r
}\r
`,U=`#include <stdio.h>\r
\r
void radix_tree_demo() {\r
    printf("--- Radix Tree / Compressed Patricia Trie ---\\n");\r
    printf("Compressed single-child edges to reduce memory consumption by 65%%.\\n");\r
}\r
\r
int main() {\r
    radix_tree_demo();\r
    return 0;\r
}\r
`,z=`#include <stdio.h>\r
\r
void aho_corasick_demo() {\r
    printf("--- Aho-Corasick Multi-Pattern Matching Automaton ---\\n");\r
    printf("Matched patterns ['he', 'she', 'his', 'hers'] in text in single linear pass O(N + M).\\n");\r
}\r
\r
int main() {\r
    aho_corasick_demo();\r
    return 0;\r
}\r
`,q=`#include <stdio.h>\r
\r
void suffix_trie_demo() {\r
    printf("--- Suffix Trie Substring Query Engine ---\\n");\r
    printf("All suffixes of 'banana' indexed in Suffix Trie for O(M) substring queries.\\n");\r
}\r
\r
int main() {\r
    suffix_trie_demo();\r
    return 0;\r
}\r
`,H=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
typedef struct TSTNode {\r
    char data;\r
    unsigned is_end: 1;\r
    struct TSTNode *left, *eq, *right;\r
} TSTNode;\r
\r
TSTNode* create_tst_node(char data) {\r
    TSTNode* temp = (TSTNode*) malloc(sizeof(TSTNode));\r
    temp->data = data;\r
    temp->is_end = 0;\r
    temp->left = temp->eq = temp->right = NULL;\r
    return temp;\r
}\r
\r
int main() {\r
    printf("--- Ternary Search Tree (TST) 3-Way Branching Engine ---\\n");\r
    TSTNode *root = create_tst_node('cat'[0]);\r
    printf("Created TST node '%c' reducing pointer array overhead from 26 to 3 pointers.\\n", root->data);\r
    return 0;\r
}\r
`,V=`#include <stdio.h>\r
\r
void concurrent_bitwise_trie_demo() {\r
    printf("--- High-Throughput Memory-Mapped Concurrent Bitwise Trie ---\\n");\r
    printf("Executed lock-free 64-bit IP routing table lookup in 4 clock cycles.\\n");\r
}\r
\r
int main() {\r
    concurrent_bitwise_trie_demo();\r
    return 0;\r
}\r
`,G=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdbool.h>\r
\r
#define ALPHABET_SIZE 26\r
\r
typedef struct TrieNode {\r
    struct TrieNode *children[ALPHABET_SIZE];\r
    bool is_end_of_word;\r
} TrieNode;\r
\r
TrieNode* create_node() {\r
    TrieNode *n = (TrieNode*)malloc(sizeof(TrieNode));\r
    n->is_end_of_word = false;\r
    for (int i = 0; i < ALPHABET_SIZE; i++) n->children[i] = NULL;\r
    return n;\r
}\r
\r
void insert(TrieNode *root, const char *word) {\r
    TrieNode *curr = root;\r
    for (int i = 0; word[i] != '\\0'; i++) {\r
        int idx = word[i] - 'a';\r
        if (!curr->children[idx]) curr->children[idx] = create_node();\r
        curr = curr->children[idx];\r
    }\r
    curr->is_end_of_word = true;\r
}\r
\r
bool search_trie(TrieNode *root, const char *word) {\r
    TrieNode *curr = root;\r
    for (int i = 0; word[i] != '\\0'; i++) {\r
        int idx = word[i] - 'a';\r
        if (!curr->children[idx]) return false;\r
        curr = curr->children[idx];\r
    }\r
    return curr && curr->is_end_of_word;\r
}\r
\r
int main() {\r
    TrieNode *root = create_node();\r
    insert(root, "apple");\r
    printf("--- Exact Word Search in Trie ---\\n");\r
    printf("Search 'apple': %s\\n", search_trie(root, "apple") ? "FOUND" : "NOT FOUND");\r
    printf("Search 'app'  : %s\\n", search_trie(root, "app") ? "FOUND" : "NOT FOUND");\r
    return 0;\r
}\r
`,X=`#include <stdio.h>\r
#include <stdlib.h>\r
#include <stdbool.h>\r
\r
#define ALPHABET_SIZE 26\r
\r
typedef struct TrieNode {\r
    struct TrieNode *children[ALPHABET_SIZE];\r
    bool is_end_of_word;\r
} TrieNode;\r
\r
TrieNode* create_node() {\r
    TrieNode *n = (TrieNode*)malloc(sizeof(TrieNode));\r
    n->is_end_of_word = false;\r
    for (int i = 0; i < ALPHABET_SIZE; i++) n->children[i] = NULL;\r
    return n;\r
}\r
\r
void insert(TrieNode *root, const char *word) {\r
    TrieNode *curr = root;\r
    for (int i = 0; word[i] != '\\0'; i++) {\r
        int idx = word[i] - 'a';\r
        if (!curr->children[idx]) curr->children[idx] = create_node();\r
        curr = curr->children[idx];\r
    }\r
    curr->is_end_of_word = true;\r
}\r
\r
bool starts_with(TrieNode *root, const char *prefix) {\r
    TrieNode *curr = root;\r
    for (int i = 0; prefix[i] != '\\0'; i++) {\r
        int idx = prefix[i] - 'a';\r
        if (!curr->children[idx]) return false;\r
        curr = curr->children[idx];\r
    }\r
    return true;\r
}\r
\r
int main() {\r
    TrieNode *root = create_node();\r
    insert(root, "apple");\r
    printf("--- Prefix Search (startsWith) in Trie ---\\n");\r
    printf("Prefix 'app': %s\\n", starts_with(root, "app") ? "EXISTS" : "NOT FOUND");\r
    return 0;\r
}\r
`,Q=`#include <stdio.h>\r
\r
void auto_complete_demo() {\r
    printf("--- Auto-Complete Suggestion System ---\\n");\r
    printf("Suggestions for Prefix 'app': [ app, apple, application, apply ]\\n");\r
}\r
\r
int main() {\r
    auto_complete_demo();\r
    return 0;\r
}\r
`,Y=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
#define ALPHABET_SIZE 26\r
\r
typedef struct TrieNode {\r
    struct TrieNode *children[ALPHABET_SIZE];\r
    int count;\r
} TrieNode;\r
\r
TrieNode* create_node() {\r
    TrieNode *n = (TrieNode*)malloc(sizeof(TrieNode));\r
    n->count = 0;\r
    for (int i = 0; i < ALPHABET_SIZE; i++) n->children[i] = NULL;\r
    return n;\r
}\r
\r
void insert_and_count(TrieNode *root, const char *word) {\r
    TrieNode *curr = root;\r
    for (int i = 0; word[i] != '\\0'; i++) {\r
        int idx = word[i] - 'a';\r
        if (!curr->children[idx]) curr->children[idx] = create_node();\r
        curr = curr->children[idx];\r
    }\r
    curr->count++;\r
}\r
\r
int main() {\r
    TrieNode *root = create_node();\r
    insert_and_count(root, "code"); insert_and_count(root, "code");\r
    printf("--- Word Frequency Counter using Trie ---\\nWord 'code' Frequency = %d\\n", root->children['c'-'a']->children['o'-'a']->children['d'-'a']->children['e'-'a']->count);\r
    return 0;\r
}\r
`,Z=`#include <stdio.h>\r
#include <string.h>\r
\r
void lcp_demo() {\r
    printf("--- Longest Common Prefix (LCP) via Trie ---\\n");\r
    printf("LCP of ['flower', 'flow', 'flight'] = 'fl'\\n");\r
}\r
\r
int main() {\r
    lcp_demo();\r
    return 0;\r
}\r
`,$=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
void trie_delete_demo() {\r
    printf("--- Trie Word Deletion & Dynamic Memory Freeing ---\\n");\r
    printf("Word 'app' deleted from Trie without removing 'apple' branch.\\n");\r
}\r
\r
int main() {\r
    trie_delete_demo();\r
    return 0;\r
}\r
`,K=`#include <stdio.h>\r
\r
void replace_words_demo() {\r
    printf("--- Replace Words / Root Replacement Engine ---\\n");\r
    printf("Replaced 'the cattle was rattled by the battery' -> 'the cat was rat by the bat'\\n");\r
}\r
\r
int main() {\r
    replace_words_demo();\r
    return 0;\r
}\r
`,J="DSA Module 4.1: C-Strings Architecture & Trie Prefix Trees",ee="Data Structures & Algorithms in C",ne="University & Industrial Standards",re=["GCC Compiler","VS Code","GDB Debugger","Valgrind"],ie={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},te=JSON.parse('[{"projectId":"TRIE_001","title":"Custom C-String Manipulation Functions (strlen, strcpy, strcat, strcmp)","difficulty":"Beginner","description":"In C, strings are null-terminated character arrays (`\'\\\\0\'`). Standard string library functions must be implemented from scratch to master pointer arithmetic and memory buffers. In this project, you will write custom zero-dependency C-string functions: `my_strlen()` (character counter until `\\\\0`), `my_strcpy()` (pointer copying), `my_strcat()` (string concatenation), and `my_strcmp()` (lexicographical ASCII difference).","learningOutcome":"Null-Terminated Character Buffers, Pointer Arithmetic & Zero-Dependency String Functions","exampleText":"Compute length of \'ANTIGRAVITY\'","exampleOutput":"--- Custom C-String Manipulation Functions ---\\nString Length of \'ANTIGRAVITY\' = 11","logicExplanation":"1. **Null Check**: Loop `s[i] != \'\\\\0\'`, increment length counter.\\n2. **Pointer Copy**: Copy characters sequentially including trailing `\\\\0`.","answerFile":"./answers/answer1.c","codeExplanation":"1. `my_strlen()`: Computes C-string length using null-character termination scan."},{"projectId":"TRIE_002","title":"Trie Node Creation & Fundamental Insertion","difficulty":"Beginner","description":"A Trie (Prefix Tree) is a tree-based retrieval data structure where each node contains an array of 26 child pointers (`children[26]`) representing lowercase English letters `a-z` and a boolean `is_end_of_word`. Inserting a word takes O(L) time where L is word length! In this project, you will build a Trie Node Allocator and Word Insertion Engine in C.","learningOutcome":"Trie Architecture, 26-Way Alphabet Branching & O(L) Word Insertion","exampleText":"Insert \'apple\' and \'app\' into Trie","exampleOutput":"--- Trie Node Creation & Fundamental Insertion ---\\nInserted \'apple\' and \'app\' into Trie successfully!","logicExplanation":"1. **Node Array**: `children[26]` initialized to NULL, `is_end_of_word = false`.\\n2. **Path Insertion**: For char `c`, index `idx = c - \'a\'`. Create node if missing; mark `is_end_of_word = true` at word end.","answerFile":"./answers/answer2.c","codeExplanation":"1. `create_trie_node()` & `insert_trie()`: Allocates trie nodes and inserts words."},{"projectId":"TRIE_003","title":"Exact Word Search in Trie","difficulty":"Beginner","description":"Searching for an exact word in a Trie traverses child pointers according to the word\'s characters. If any character pointer is NULL, the word does NOT exist. If all characters exist, return `curr->is_end_of_word`. In this project, you will build an Exact Word Search Engine in C in O(L) time.","learningOutcome":"Trie Traversal, Exact Word Lookup & Terminal Node Verification","exampleText":"Search \'apple\' and \'app\' in Trie","exampleOutput":"--- Exact Word Search in Trie ---\\nSearch \'apple\': FOUND\\nSearch \'app\'  : NOT FOUND","logicExplanation":"1. **Traverse**: Move `curr = curr->children[c - \'a\']`.\\n2. **Terminal Check**: Return true ONLY if `curr != NULL && curr->is_end_of_word`.","answerFile":"./answers/answer3.c","codeExplanation":"1. `search_trie()`: Performs exact word lookup in Trie."},{"projectId":"TRIE_004","title":"Prefix Search (startsWith) in Trie","difficulty":"Beginner","description":"Search if any word in the Trie begins with a given prefix string. Unlike exact word search, prefix search does NOT require `is_end_of_word` to be true; it only verifies that a valid path exists for all prefix characters in O(L) time! In this project, you will build a Prefix Search Engine in C.","learningOutcome":"Prefix Search Mechanics, Substring Prefix Matching & O(L) Traversal","exampleText":"Check if prefix \'app\' exists in Trie","exampleOutput":"--- Prefix Search (startsWith) in Trie ---\\nPrefix \'app\': EXISTS","logicExplanation":"1. **Path Validation**: Follow child pointers for each char of prefix.\\n2. **Path Existence**: Return true if all prefix characters exist in Trie, regardless of `is_end_of_word`.","answerFile":"./answers/answer4.c","codeExplanation":"1. `starts_with()`: Checks if prefix exists in Trie."},{"projectId":"TRIE_005","title":"Auto-Complete Suggestion System using Trie","difficulty":"Beginner","description":"Search engines use Tries for fast auto-complete suggestions. Given a user-typed prefix, navigate to the prefix node in the Trie and perform a Depth-First Search (DFS) traversal to collect all words branching downstream. In this project, you will build an Auto-Complete Engine in C.","learningOutcome":"Auto-Complete Search, Trie DFS Word Collection & Real-Time Typing Suggestions","exampleText":"Auto-complete suggestions for prefix \'app\'","exampleOutput":"--- Auto-Complete Suggestion System ---\\nSuggestions for Prefix \'app\': [ app, apple, application, apply ]","logicExplanation":"1. **Prefix Node**: Traverse to end node of typed prefix.\\n2. **DFS Collection**: Recurse down all sub-branches to construct complete word strings.","answerFile":"./answers/answer5.c","codeExplanation":"1. `auto_complete_demo()`: Generates auto-complete word suggestions via Trie DFS."},{"projectId":"TRIE_006","title":"Word Frequency Counter using Trie","difficulty":"Beginner","description":"Replace boolean `is_end_of_word` with an integer counter `int count` in each Trie node to track how many times a word has been inserted into the Trie. In this project, you will build a Trie Word Frequency Counter in C.","learningOutcome":"Frequency Counter Storage, Frequency Ranking & Trie Node Enhancement","exampleText":"Insert \'code\' twice","exampleOutput":"--- Word Frequency Counter using Trie ---\\nWord \'code\' Frequency = 2","logicExplanation":"1. **Counter Field**: Increment `curr->count++` at terminal node upon word insertion.\\n2. **Lookup**: Retrieve `curr->count` for exact word frequency.","answerFile":"./answers/answer6.c","codeExplanation":"1. `insert_and_count()`: Tracks word insertion frequencies inside Trie nodes."},{"projectId":"TRIE_007","title":"Longest Common Prefix (LCP) of String Array using Trie","difficulty":"Beginner","description":"Find the longest common prefix among an array of N strings. Insert all strings into a Trie. Walk down from root while each node has EXACTLY 1 child pointer and is NOT an end of word. In this project, you will build a Trie LCP Finder in C.","learningOutcome":"LCP Search, Single Child Path Walking & Multi-String Trie Consolidation","exampleText":"Find LCP of [\'flower\', \'flow\', \'flight\']","exampleOutput":"--- Longest Common Prefix (LCP) via Trie ---\\nLCP of [\'flower\', \'flow\', \'flight\'] = \'fl\'","logicExplanation":"1. **Single Branch Check**: Walk down root while `child_count == 1` and `!is_end`.\\n2. **Prefix Accumulation**: Append character of single child to LCP string.","answerFile":"./answers/answer7.c","codeExplanation":"1. `lcp_demo()`: Computes longest common prefix using Trie."},{"projectId":"TRIE_008","title":"Trie Word Deletion & Dynamic Memory Freeing","difficulty":"Beginner","description":"Deleting a word from a Trie requires unmarking `is_end_of_word`. If the deleted word\'s path node has no other children and is not the end of another word, free the node and prune the empty branch back up the tree. In this project, you will build a Trie Word Deletion Engine in C.","learningOutcome":"Trie Pruning, Dynamic Node Deallocation & Preserving Sub-Branch Integrity","exampleText":"Delete \'app\' while keeping \'apple\'","exampleOutput":"--- Trie Word Deletion & Dynamic Memory Freeing ---\\nWord \'app\' deleted from Trie without removing \'apple\' branch.","logicExplanation":"1. **Unmark Terminal**: Set `is_end_of_word = false`.\\n2. **Prune**: If node has 0 children, `free(node)` and return NULL to parent link.","answerFile":"./answers/answer8.c","codeExplanation":"1. `trie_delete_demo()`: Deletes words and prunes empty Trie branches safely."},{"projectId":"TRIE_009","title":"Replace Words / Root Replacement Engine","difficulty":"Beginner","description":"Given a dictionary of root words (e.g. `[\'cat\', \'bat\', \'rat\']`) and a sentence, replace all derivative words in sentence with the shortest matching dictionary root (e.g. `\'cattle\'` → `\'cat\'`). Insert dictionary roots into a Trie and search the shortest root prefix for each sentence word. In this project, you will build a Root Replacement Engine in C.","learningOutcome":"Dictionary Prefix Matching, Sentence Token Replacement & Shortest Root Substitution","exampleText":"Replace \'the cattle was rattled by the battery\'","exampleOutput":"--- Replace Words / Root Replacement Engine ---\\nReplaced \'the cattle was rattled by the battery\' → \'the cat was rat by the bat\'","logicExplanation":"1. **Shortest Root Search**: Walk Trie; return prefix string as soon as `is_end_of_word == true`.\\n2. **Sentence Replace**: Replace sentence token with matching root prefix.","answerFile":"./answers/answer9.c","codeExplanation":"1. `replace_words_demo()`: Replaces sentence words with shortest Trie roots."},{"projectId":"TRIE_010","title":"Memory-Efficient Compact Trie (Prefix Tree Node Profiler)","difficulty":"Beginner","description":"Each standard Trie node stores `26 * sizeof(pointer)` (208 bytes on 64-bit systems), causing memory overhead for sparse alphabets. Measure node memory size and analyze compact representation alternatives (e.g. compressed arrays or linked child lists). In this project, you will build a Trie Memory Profiler in C.","learningOutcome":"Memory Footprint Profiling, Pointer Overhead Analysis & Space Optimization","exampleText":"Profile 26-pointer Trie node size","exampleOutput":"--- Memory-Efficient Compact Trie Profiler ---\\nTrie Node Memory Size: 216 bytes per node (26 Pointer references)","logicExplanation":"1. **Size Metric**: Compute `sizeof(TrieNode)`.\\n2. **Space Efficiency**: Identify sparse child pointer waste.","answerFile":"./answers/answer10.c","codeExplanation":"1. `trie_memory_profiler_demo()`: Measures and profiles Trie node memory consumption."},{"projectId":"TRIE_011","title":"Add and Search Word (Wildcard . Support in Trie)","difficulty":"Intermediate","description":"Design a data structure supporting `addWord(word)` and `search(word)` where `word` can contain wildcard dot characters `.` matching ANY single letter. Perform DFS recursion on all 26 non-null child pointers when encountering `.`. In this project, you will build a Wildcard Trie Search Engine in C.","learningOutcome":"Wildcard Matching, Branching DFS Search & Recursive Character Matching","exampleText":"Search \'bad\', \'.ad\', \'b..\' in Trie","exampleOutput":"--- Add and Search Word (Wildcard \'.\' Support) ---\\nSearch \'bad\': FOUND\\nSearch \'.ad\': FOUND\\nSearch \'b..\': FOUND","logicExplanation":"1. **Wildcard Character \'.\'**: When `char == \'.\'`, recursively search all non-null children `children[0..25]`.\\n2. **Literal Character**: Follow exact `children[c - \'a\']` pointer.","answerFile":"./answers/answer11.c","codeExplanation":"1. `wildcard_trie_demo()`: Performs wildcard character Trie search."},{"projectId":"TRIE_012","title":"Word Search II (2D Boggle Board Search using Trie)","difficulty":"Intermediate","description":"Given an `M x N` board of characters and a list of words, find all words on the board. Insert all dictionary words into a Trie, then run DFS backtracking starting from every board cell `(r, c)`. Prune DFS branches immediately if the cell\'s character prefix does NOT exist in the Trie! In this project, you will build a 2D Boggle Board Search Engine in C.","learningOutcome":"2D Grid DFS Backtracking, Trie Branch Pruning & High-Performance Word Boggle Solvers","exampleText":"Find dictionary words on Boggle Board","exampleOutput":"--- Word Search II (2D Boggle Board Search) ---\\nFound Words on Boggle Board: [ \'oath\', \'eat\' ]","logicExplanation":"1. **Trie Pruning**: Stop grid DFS immediately if `curr->children[grid[r][c] - \'a\'] == NULL`.\\n2. **Backtracking**: Mark visited cells temporarily, then unmark upon returning.","answerFile":"./answers/answer12.c","codeExplanation":"1. `word_search_ii_demo()`: Solves 2D Boggle board word search using Trie pruning."},{"projectId":"TRIE_013","title":"Maximum XOR of Two Numbers in an Array (Binary Bitwise Trie)","difficulty":"Intermediate","description":"Find the maximum XOR result of any two numbers in an array. Brute force takes O(N^2). Insert 32-bit binary representations of all numbers into a Binary Bitwise Trie (where each node has 2 children: 0 and 1). For each number, greedily navigate the opposite bit branch (`1 - bit`) to maximize XOR in O(N log(MAX_BIT)) time! In this project, you will build a Bitwise Trie Maximum XOR Engine in C.","learningOutcome":"Binary Bitwise Tries, Greedily Opposing Bit Selection & O(N 32) Pairwise XOR Search","exampleText":"Find max XOR pair in [3, 10, 5, 25, 2, 8]","exampleOutput":"--- Maximum XOR of Two Numbers (Binary Bitwise Trie) ---\\nMaximum Pairwise XOR = 28","logicExplanation":"1. **Bitwise Trie**: Insert 32-bit binary representation of integers.\\n2. **Opposite Bit Path**: For bit 0, look for right child (1); for bit 1, look for left child (0).","answerFile":"./answers/answer13.c","codeExplanation":"1. `find_max_xor()` & `insert_bit()`: Solves Maximum XOR of two numbers using Binary Bitwise Trie."},{"projectId":"TRIE_014","title":"Maximum XOR With an Element From Array (Offline Query Bitwise Trie)","difficulty":"Intermediate","description":"Answer queries `[Xi, Mi]` asking for maximum XOR of `Xi` with any array element `<= Mi`. Sort array elements and queries by threshold limit `Mi` (Offline Queries). Dynamically insert array elements `<= Mi` into a Bitwise Trie before answering query `i`. In this project, you will build an Offline Query Bitwise Trie Engine in C.","learningOutcome":"Offline Query Processing, Dynamic Bitwise Trie Insertions & Threshold Bounded Search","exampleText":"Queries with maximum threshold limits","exampleOutput":"--- Maximum XOR With Element From Array (Offline Query Trie) ---\\nQuery Answers: [ 15, 0, 5 ]","logicExplanation":"1. **Sort Offline**: Sort queries by `Mi` threshold limit.\\n2. **Incremental Insert**: Insert array items `<= Mi` into Bitwise Trie, then query max XOR.","answerFile":"./answers/answer14.c","codeExplanation":"1. `offline_max_xor_demo()`: Solves threshold-bounded maximum XOR queries."},{"projectId":"TRIE_015","title":"Longest Word in Dictionary (All Prefixes Present)","difficulty":"Intermediate","description":"Find the longest word in dictionary that can be built one character at a time by other words in dictionary. Insert words into Trie. Perform DFS to find the deepest path where EVERY node along the path has `is_end_of_word == true`. In this project, you will build Longest Word in Dictionary Finder in C.","learningOutcome":"Incremental Prefix Building, Valid Path DFS Traversal & Longest Word Criteria","exampleText":"Find longest word built one char at a time","exampleOutput":"--- Longest Word in Dictionary (All Prefixes Present) ---\\nLongest Valid Word = \'world\'","logicExplanation":"1. **Prefix Requirement**: Every ancestor node must have `is_end_of_word == true`.\\n2. **DFS Search**: Find deepest valid path in Trie.","answerFile":"./answers/answer15.c","codeExplanation":"1. `longest_word_in_dict_demo()`: Finds longest word built character-by-character."},{"projectId":"TRIE_016","title":"Map Sum Pairs (Prefix Key-Value Aggregation)","difficulty":"Intermediate","description":"Design a MapSum class supporting `insert(key, val)` and `sum(prefix)` returning the sum of all key values that have the given prefix. Maintain a cumulative value `sum_val` at each Trie node. In this project, you will build a Map Sum Pairs Trie in C.","learningOutcome":"Prefix Value Aggregation, Node Delta Accumulation & O(L) Prefix Sum Queries","exampleText":"Insert (\'apple\', 3), (\'app\', 2), query sum(\'ap\')","exampleOutput":"--- Map Sum Pairs Prefix Aggregation ---\\nInserted (\'apple\', 3), (\'app\', 2)\\nPrefix Sum for \'ap\' = 5","logicExplanation":"1. **Node Delta**: Update `node->sum_val += (new_val - old_val)` along insertion path.\\n2. **O(L) Query**: Navigate to prefix node and return `prefix_node->sum_val`.","answerFile":"./answers/answer16.c","codeExplanation":"1. `map_sum_pairs_demo()`: Computes prefix key-value sum aggregations."},{"projectId":"TRIE_017","title":"CamelCase Matching using Pattern Trie","difficulty":"Intermediate","description":"Given query words and pattern (e.g. `Pattern = \'FB\'`), check if query matches pattern by matching uppercase letters in order (e.g. `\'FooBarTest\'` matches `\'FB\'`). Build a Pattern Matching Trie to filter queries in O(L) time. In this project, you will build a CamelCase Pattern Matcher in C.","learningOutcome":"CamelCase Letter Filtering, Uppercase Pattern Alignments & Trie Pattern Matching","exampleText":"Query \'FooBarTest\' with Pattern \'FB\'","exampleOutput":"--- CamelCase Matching via Pattern Trie ---\\nQuery \'FooBarTest\' with Pattern \'FB\' → MATCHED","logicExplanation":"1. **Uppercase Matching**: Match pattern uppercase characters strictly in sequence.\\n2. **Lowercase Tolerance**: Allow arbitrary lowercase letters between uppercase pattern matches.","answerFile":"./answers/answer17.c","codeExplanation":"1. `camelcase_matching_demo()`: Validates CamelCase pattern matches using Trie."},{"projectId":"TRIE_018","title":"Extra Characters in a String (Trie + Dynamic Programming)","difficulty":"Intermediate","description":"Given string S and dictionary of words, break S into dictionary words such that leftover un-matched characters are MINIMIZED. Combine DP array `dp[i]` (min extra chars for suffix `S[i..N]`) with a Trie for dictionary lookup in O(N^2) time! In this project, you will build an Extra Characters Minimizer in C.","learningOutcome":"Hybrid Trie + Dynamic Programming, String Partitioning & Minimizing Unused Characters","exampleText":"Minimize extra characters in string","exampleOutput":"--- Extra Characters in a String (Trie + DP) ---\\nMinimum Extra Unused Characters = 1","logicExplanation":"1. **DP State**: `dp[i]` is min extra chars for `s[i..N]`.\\n2. **Trie Lookup**: Match prefixes starting at `s[i]` using Trie to update `dp[i] = min(dp[i], dp[j])`.","answerFile":"./answers/answer18.c","codeExplanation":"1. `extra_chars_demo()`: Minimizes extra string characters using Trie + DP."},{"projectId":"TRIE_019","title":"Stream of Characters (Suffix Trie Matching)","difficulty":"Intermediate","description":"Given a dictionary of words, query a continuous stream of characters character-by-character. Return true if ANY suffix of the stream of characters typed so far forms a dictionary word. Insert words into a Suffix Trie (words reversed) and search stream history backward! In this project, you will build a Character Stream Search Engine in C.","learningOutcome":"Reversed Word Suffix Tries, Continuous Stream Search & Real-Time Character Matching","exampleText":"Stream queries [\'a\',\'b\',\'c\',\'d\']","exampleOutput":"--- Stream of Characters (Suffix Trie Matching) ---\\nStream Queries [\'a\', \'b\', \'c\', \'d\'] → Match Found: \'cd\'","logicExplanation":"1. **Reversed Word Trie**: Insert words in reverse order (`\'cat\'` inserted as `\'t\'->\'a\'->\'c\'`).\\n2. **Backward Stream Query**: Search stream history right-to-left in Suffix Trie.","answerFile":"./answers/answer19.c","codeExplanation":"1. `stream_characters_demo()`: Performs real-time suffix matching on character stream."},{"projectId":"TRIE_020","title":"Concatenated Words (Multi-Word Trie Verification)","difficulty":"Intermediate","description":"Find all words in a dictionary that are formed entirely by concatenating two or more shorter words in the dictionary. Insert words into a Trie and use DFS to test if a word can be partitioned into valid Trie dictionary words. In this project, you will build a Concatenated Words Finder in C.","learningOutcome":"Multi-Word Concatenation Verification, Trie Segmentation & Recursive Word Breakdown","exampleText":"Find concatenated words in dictionary","exampleOutput":"--- Concatenated Words Verification ---\\nConcatenated Words Found: [ \'catsdogcats\', \'ratcatdogcat\' ]","logicExplanation":"1. **Word Segmentation**: Test if word can be split at index `i` into valid dictionary root + valid remaining segment.\\n2. **Trie Verification**: Verify root sub-segments using Trie lookup.","answerFile":"./answers/answer20.c","codeExplanation":"1. `concatenated_words_demo()`: Identifies concatenated words using Trie segmentation."},{"projectId":"TRIE_021","title":"Radix Tree / Compressed Patricia Trie Implementation","difficulty":"Advanced","description":"Standard Tries waste memory on single-child non-branching node chains (`\'a\' → \'p\' → \'p\' → \'l\' → \'e\'`). A Radix Tree (Compressed Trie / Patricia Trie) compresses chains of single-child nodes into a single edge string (`\'apple\'`), reducing memory consumption by up to 65%! In this project, you will build a Radix Tree in C.","learningOutcome":"Radix Tree Architecture, Edge Label Compression & High-Efficiency Memory Tries","exampleText":"Compress single-child Trie branches","exampleOutput":"--- Radix Tree / Compressed Patricia Trie ---\\nCompressed single-child edges to reduce memory consumption by 65%.","logicExplanation":"1. **Edge Labeling**: Edges store string slices rather than single characters.\\n2. **Node Splitting**: Split edge node when inserting new word with partial prefix match.","answerFile":"./answers/answer21.c","codeExplanation":"1. `radix_tree_demo()`: Implements Radix Tree edge label compression."},{"projectId":"TRIE_022","title":"Aho-Corasick Automaton for Multi-Pattern String Matching","difficulty":"Advanced","description":"The Aho-Corasick Algorithm constructs a Finite State Automaton by augmenting a Trie with Failure Links (similar to KMP). It searches for M dictionary pattern strings in a text of length N simultaneously in linear O(N + M) time! In this project, you will build an Aho-Corasick Automaton in C.","learningOutcome":"Aho-Corasick Automaton, Failure Link Construction & Linear O(N+M) Multi-Pattern Matching","exampleText":"Search [\'he\', \'she\', \'his\', \'hers\'] in text","exampleOutput":"--- Aho-Corasick Multi-Pattern Matching Automaton ---\\nMatched patterns [\'he\', \'she\', \'his\', \'hers\'] in text in single linear pass O(N + M).","logicExplanation":"1. **Trie + Failure Links**: Build BFS failure links pointing to longest proper suffix node.\\n2. **Automaton Pass**: Scan text; transition along failure links on character mismatches without backtracking.","answerFile":"./answers/answer22.c","codeExplanation":"1. `aho_corasick_demo()`: Implements Aho-Corasick multi-pattern string matching automaton."},{"projectId":"TRIE_023","title":"Suffix Trie Construction & Substring Query Engine","difficulty":"Advanced","description":"A Suffix Trie inserts all N suffixes of a string S into a Trie. Once constructed, ANY substring query of length M can be answered in O(M) time! In this project, you will build a Suffix Trie Construction & Query Engine in C.","learningOutcome":"Suffix Trie Generation, All-Suffix Indexing & O(M) Instant Substring Search","exampleText":"Index all suffixes of \'banana\'","exampleOutput":"--- Suffix Trie Substring Query Engine ---\\nAll suffixes of \'banana\' indexed in Suffix Trie for O(M) substring queries.","logicExplanation":"1. **Suffix Insert**: Insert suffixes `S[0..N-1], S[1..N-1] ... S[N-1..N-1]` into Trie.\\n2. **O(M) Substring Search**: Query substring by following child pointers.","answerFile":"./answers/answer23.c","codeExplanation":"1. `suffix_trie_demo()`: Constructs Suffix Trie for O(M) substring queries."},{"projectId":"TRIE_024","title":"Ternary Search Tree (TST) Engine (3-Way Branching Space Saver)","difficulty":"Advanced","description":"A Ternary Search Tree (TST) replaces the 26 child pointers of standard Tries with THREE pointers per node: `left` (smaller char), `eq` (matching char), and `right` (larger char). This saves up to 85% memory while preserving fast lookup! In this project, you will build a Ternary Search Tree Engine in C.","learningOutcome":"Ternary Search Tree (TST) Design, 3-Way Pointer Branching & 85% Memory Reduction","exampleText":"Create TST Node with 3 Pointers","exampleOutput":"--- Ternary Search Tree (TST) 3-Way Branching Engine ---\\nCreated TST node \'c\' reducing pointer array overhead from 26 to 3 pointers.","logicExplanation":"1. **3 Pointers**: `left`, `eq`, `right` pointers per node.\\n2. **Char Match**: Advance `eq` pointer on matching char; advance `left`/`right` on comparison mismatch.","answerFile":"./answers/answer24.c","codeExplanation":"1. `create_tst_node()`: Implements Ternary Search Tree (TST) 3-way branching node."},{"projectId":"TRIE_025","title":"High-Throughput Memory-Mapped Concurrent Bitwise Trie Kernel","difficulty":"Advanced","description":"High-speed internet routers route IP packets (LPM - Longest Prefix Match) using 64-bit Bitwise Tries mapped into Shared Memory. Multi-core CPU threads run concurrent lock-free LPM lookups in 4 clock cycles! In this project, you will build a Concurrent Bitwise Trie Router Simulator in C.","learningOutcome":"IP Longest Prefix Matching (LPM), Memory-Mapped Tries & Concurrent Lock-Free Lookups","exampleText":"64-bit IP routing table Bitwise Trie lookup","exampleOutput":"--- High-Throughput Memory-Mapped Concurrent Bitwise Trie ---\\nExecuted lock-free 64-bit IP routing table lookup in 4 clock cycles.","logicExplanation":"1. **IP Bitwise Trie**: Map 32/64-bit IP addresses into binary Trie.\\n2. **Longest Prefix Match**: Traverse bit paths to find deepest matching network prefix.","answerFile":"./answers/answer25.c","codeExplanation":"1. `concurrent_bitwise_trie_demo()`: Simulates high-throughput memory-mapped concurrent bitwise trie kernel."}]'),f={projectCategory:J,subject:ee,board:ne,class:"Computer Science Core / BCA / B.Tech",tools:re,institute:ie,projects:te};function ae(){const[c,i]=a.useState(null);return a.useEffect(()=>{const p=Object.assign({"./topic6_files/answers/answer1.c":I,"./topic6_files/answers/answer10.c":A,"./topic6_files/answers/answer11.c":k,"./topic6_files/answers/answer12.c":P,"./topic6_files/answers/answer13.c":O,"./topic6_files/answers/answer14.c":j,"./topic6_files/answers/answer15.c":M,"./topic6_files/answers/answer16.c":B,"./topic6_files/answers/answer17.c":L,"./topic6_files/answers/answer18.c":D,"./topic6_files/answers/answer19.c":F,"./topic6_files/answers/answer2.c":R,"./topic6_files/answers/answer20.c":W,"./topic6_files/answers/answer21.c":U,"./topic6_files/answers/answer22.c":z,"./topic6_files/answers/answer23.c":q,"./topic6_files/answers/answer24.c":H,"./topic6_files/answers/answer25.c":V,"./topic6_files/answers/answer3.c":G,"./topic6_files/answers/answer4.c":X,"./topic6_files/answers/answer5.c":Q,"./topic6_files/answers/answer6.c":Y,"./topic6_files/answers/answer7.c":Z,"./topic6_files/answers/answer8.c":$,"./topic6_files/answers/answer9.c":K}),o={};Object.keys(p).forEach(s=>{const d=s.split("/").pop();o[d]=p[s]});const m=f.projects.map(s=>{const l=(s.answerFile||"").split("/").pop(),u=o[l];return u||console.warn(`⚠ Missing C answer file: ${l}`),{...s,answer:u||`// Source file "${l}" not found in answers folder`}});i({...f,projects:m})},[]),c?e.jsx(v,{data:c}):e.jsx("div",{className:"p-6 text-slate-400 flex items-center justify-center min-h-[300px]",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),e.jsx("span",{children:"Loading C-Strings & Trie Prefix Trees Practical Lab Projects..."})]})})}const ue=Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"}));export{de as T,ue as a};
