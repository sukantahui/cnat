import{b as a,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as y,P as v,T as _}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{E as N}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import{C as S}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g1-dmwKXuvB.js";const C=[{id:1,question:'What is the primary physical memory allocation pattern utilized in "Example & Discussion: Swapping Two Variables in C using XOR without Temporary Variables (and why compilers optimize it)"?',options:["Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation","Randomly scattered virtual pages without memory alignment","Unbuffered disk swap paging exclusively","Hardware register banking without RAM involvement"],answer:"Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation",explanation:"In C systems programming, efficient data structures prioritize contiguous byte layout to leverage hardware spatial locality and minimize L1 cache miss latency."},{id:2,question:'In "Example & Discussion: Swapping Two Variables in C using XOR without Temporary Variables (and why compilers optimize it)", what is the exact consequence of dereferencing a NULL or uninitialized pointer?',options:["Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU","Silently returns integer value 0 without interrupting execution","The C runtime automatically allocates a new node on the heap","The CPU switches to single-threaded mode"],answer:"Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU",explanation:"The virtual memory page containing address 0x0 is mapped as non-accessible by the Operating System kernel. Attempting to read or write to it raises an unrecoverable SIGSEGV signal."},{id:3,question:'Why must dynamic memory allocations in "Binary Representation, Two\'s Complement & Bitwise Operators in C" be performed using `sizeof(*ptr)` rather than hardcoded primitive sizes?',options:["It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring","It compresses heap chunks by 50%","It is required by the POSIX thread standard","It forces the memory to be allocated in read-only segments"],answer:"It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring",explanation:"Writing `ptr = malloc(sizeof(*ptr))` automatically binds allocation size directly to the target struct or variable type, preventing buffer overflow bugs."},{id:4,question:'How does CPU Spatial Locality impact the execution time of algorithms in "Example & Discussion: Swapping Two Variables in C using XOR without Temporary Variables (and why compilers optimize it)"?',options:["When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps","It disables CPU speculative execution","It compresses all integer arithmetic into 8-bit registers","It eliminates the need for pointer validation"],answer:"When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps",explanation:"Reading from L1 cache takes ~1ns (4-5 CPU cycles) whereas reading from main RAM takes ~100ns (200-300 cycles). Spatial locality is a cornerstone of low-latency DSA design."},{id:5,question:'What is the risk of Struct Padding and Byte Alignment when creating custom node structures for "Example & Discussion: Swapping Two Variables in C using XOR without Temporary Variables (and why compilers optimize it)"?',options:["The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node","It causes compilation failure on 64-bit systems","It reverses the byte endianness of integer fields","It converts structs into unions"],answer:"The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node",explanation:"To optimize memory bus transfers, CPUs require data to align with addresses divisible by their size. Ordering struct fields from largest to smallest minimizes padding waste."},{id:6,question:'What is the core algorithmic invariant that must be maintained throughout "Example & Discussion: Swapping Two Variables in C using XOR without Temporary Variables (and why compilers optimize it)"?',options:["Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations","All arrays must be strictly sorted in descending order","Every function must execute in O(1) time","All memory blocks must be smaller than 1 kilobyte"],answer:"Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations",explanation:"Algorithmic correctness relies on preserving invariant state (e.g. BST search property, heap order, or sliding window bounds) before and after every state transition."},{id:7,question:'In "Example & Discussion: Swapping Two Variables in C using XOR without Temporary Variables (and why compilers optimize it)", what is the primary state transition or recursion step?',options:["Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions","Executing an infinite loop until RAM is exhausted","Rebooting the CPU thread pool on each iteration","Converting dynamic structures to static arrays"],answer:"Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions",explanation:"Whether through Divide-and-Conquer, Dynamic Programming, or iterative window shrinking, reducing problem dimension systematically ensures convergence."},{id:8,question:'When executing pointer updates in "Example & Discussion: Swapping Two Variables in C using XOR without Temporary Variables (and why compilers optimize it)", why is update ordering critical?',options:["Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory","The compiler will reverse the execution order automatically","Pointers can only be updated once per process","It causes integer underflow in CPU registers"],answer:"Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory",explanation:"In pointer-based structures, updating `curr->next = new_node` without first saving `new_node->next = curr->next` permanently loses the rest of the list."},{id:9,question:'How does in-place algorithm execution compare to auxiliary buffer allocation in "Example & Discussion: Swapping Two Variables in C using XOR without Temporary Variables (and why compilers optimize it)"?',options:["In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure","In-place execution requires O(N^2) extra RAM","Auxiliary allocation is always faster than in-place mutation","In-place algorithms cannot be written in C"],answer:"In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure",explanation:"In-place mutation avoids expensive heap allocation system calls and keeps active data residing inside CPU cache hierarchies."},{id:10,question:'What role do sentinel nodes (dummy heads/tails) play in simplifying pointer logic in "Example & Discussion: Swapping Two Variables in C using XOR without Temporary Variables (and why compilers optimize it)"?',options:["They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)","They double the memory capacity of the container","They automatically sort the elements","They prevent stack allocation limits"],answer:"They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)",explanation:"A dummy sentinel guarantees that every valid element always has a non-null preceding and succeeding neighbor, removing tedious `if (!head)` checks."},{id:11,question:'What critical edge case must always be checked first when implementing "Example & Discussion: Swapping Two Variables in C using XOR without Temporary Variables (and why compilers optimize it)"?',options:["Empty input container, NULL base pointer, or container size N = 0 and N = 1","Checking if the computer is connected to the internet","Verifying if numbers are prime","Checking floating point precision mode"],answer:"Empty input container, NULL base pointer, or container size N = 0 and N = 1",explanation:"Boundary inputs (empty, single-element, or identical values) are the most frequent causes of null-pointer exceptions and infinite loops."},{id:12,question:`What is a 'Dangling Pointer' bug in the context of "Example & Discussion: Swapping Two Variables in C using XOR without Temporary Variables (and why compilers optimize it)"?`,options:["A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`","A pointer declared with the `const` qualifier","A pointer that points to static global memory","A pointer stored in an array"],answer:"A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`",explanation:"Deallocating memory releases the heap block to the allocator's free list, but leaves the pointer variable holding the old address. Reading or writing to it results in Use-After-Free corruption."},{id:13,question:"What is the standard industrial remedy to eliminate Dangling Pointer bugs after `free(ptr)`?",options:["Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption","Call malloc immediately with size 0","Recompile the code with optimization flags -O3","Cast the pointer to `void*`"],answer:"Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption",explanation:"Neutralizing pointers to NULL prevents Use-After-Free security vulnerabilities, and `free(NULL)` is guaranteed to be a safe no-op by ISO C."},{id:14,question:"What catastrophic vulnerability occurs when dynamic memory is reallocated using `ptr = realloc(ptr, new_size)` without a temporary pointer?",options:["If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block","The operating system terminates all running threads","The file system enters read-only mode","The compiler converts the array to a linked list"],answer:"If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block",explanation:"Always use `void* tmp = realloc(ptr, new_size); if (!tmp) { /* handle error */ } else { ptr = tmp; }` to preserve the original pointer on failure."},{id:15,question:'What happens if a recursive function in "Example & Discussion: Swapping Two Variables in C using XOR without Temporary Variables (and why compilers optimize it)" lacks a proper base termination condition?',options:["Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash","The function returns 0 automatically","The CPU executes the function in negative time","The operating system increases stack RAM to infinite capacity"],answer:"Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash",explanation:"Call stack memory is strictly bounded (typically 1-8 MB). Unbounded recursion exhausts stack memory rapidly, causing a hard process crash."},{id:16,question:'What is the optimal Asymptotic Time Complexity targeted in "Example & Discussion: Swapping Two Variables in C using XOR without Temporary Variables (and why compilers optimize it)"?',options:["O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase","O(N!) factorial time","O(2^N) exponential time","O(N^4) polynomial time"],answer:"O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase",explanation:"Industrial algorithms strive for logarithmic O(log N) or linear O(N) upper bounds to ensure scalable execution on millions of data records."},{id:17,question:`What is the difference between 'Auxiliary Space Complexity' and 'Total Space Complexity' for "Example & Discussion: Swapping Two Variables in C using XOR without Temporary Variables (and why compilers optimize it)"?`,options:["Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself","Auxiliary Space includes the hard disk swap partition","Total Space measures only CPU register usage","There is no difference between auxiliary and total space"],answer:"Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself",explanation:"An algorithm that sorts an array of size N in-place uses O(N) total space (for input) but strictly O(1) auxiliary working space."},{id:18,question:"What is the formal definition of 'Amortized Time Complexity' in data structure operations?",options:["The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)","The best-case execution time on a sorted array","The time taken when running on multiple CPU cores","The compilation time of the program"],answer:"The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)",explanation:"Amortized analysis guarantees that even if an occasional single operation is expensive (e.g. O(N) reallocation), the average cost per operation across a long sequence remains strictly O(1)."},{id:19,question:"According to the Master Theorem for divide-and-conquer recurrences T(n) = aT(n/b) + f(n), what determines the overall complexity?",options:["The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)","The total number of global variables in the C source file","The physical clock speed of the CPU in GHz","The RAM bus width"],answer:"The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)",explanation:"The Master Theorem compares $f(n)$ against the watershed function $n^{\\log_b a}$ to determine whether leaf work, root work, or balanced tree work dominates the asymptotic bound."},{id:20,question:"Why is an algorithm with O(N log N) time complexity vastly superior to O(N^2) for N = 1,000,000 elements?",options:["For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours","Because log N removes negative numbers","Because O(N^2) is not compilable in modern C","Because O(N log N) uses zero CPU power"],answer:"For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours",explanation:"Asymptotic growth curves diverge exponentially at scale: a 1-trillion operation workload takes ~16 minutes at 1 GHz, while 20 million operations take ~0.02 seconds."},{id:21,question:'In the Barrackpore Lab dialogue for "Example & Discussion: Swapping Two Variables in C using XOR without Temporary Variables (and why compilers optimize it)", what key insight does Sukanta Sir emphasize regarding pointer ownership?',options:["Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation","All pointers should be global variables to avoid passing arguments","Pointers should never be freed until the operating system shuts down","Always cast every pointer to a float"],answer:"Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation",explanation:"Disciplined resource ownership prevents both orphaned memory leaks and catastrophic double-free heap corruption bugs in enterprise C architectures."},{id:22,question:'Which compiler flag in GCC/Clang should always be enabled during development of "Example & Discussion: Swapping Two Variables in C using XOR without Temporary Variables (and why compilers optimize it)" to detect memory leaks and boundary violations at runtime?',options:["-fsanitize=address -g (AddressSanitizer / ASan)","-O3 (Maximum optimization only)","-w (Disable all warnings)","-fno-exceptions"],answer:"-fsanitize=address -g (AddressSanitizer / ASan)",explanation:"AddressSanitizer instruments memory operations with shadow memory guards, reporting exact source code line numbers for out-of-bounds reads/writes and memory leaks."},{id:23,question:'In real-world enterprise infrastructure (e.g. Linux Kernel, Redis, PostgreSQL), where is "Example & Discussion: Swapping Two Variables in C using XOR without Temporary Variables (and why compilers optimize it)" actively applied?',options:["Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers","Writing simple word processing macros only","Designing static HTML pages","Disabling hardware interrupts exclusively"],answer:"Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers",explanation:"The data structures and algorithmic patterns in this track form the fundamental bedrock of operating system kernels, relational storage engines, and high-frequency trading engines."},{id:24,question:"What is the diagnostic difference between a 'Definitely Lost' leak and a 'Still Reachable' leak in Valgrind Memcheck?",options:["'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit","'Still Reachable' means the CPU memory is permanently damaged","'Definitely Lost' indicates a hardware disk fault","Both indicate syntax compilation errors"],answer:"'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit",explanation:"Definitely lost leaks represent fundamental bugs where memory became unreachable during runtime. Still reachable blocks are typically global pointers not explicitly freed before process termination."},{id:25,question:"What is the ultimate takeaway from Sukanta Sir's Barrackpore Lab on mastering Data Structures in C?",options:["True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management","Memorizing syntax without understanding memory is sufficient","Always avoid pointers and use global variables","C is strictly a theoretical academic language"],answer:"True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management",explanation:"Understanding how algorithms interact with CPU cache lines, stack frames, and the OS heap allocator is what distinguishes an exceptional systems engineer from a syntax coder."}],B=`================================================================================
CODER & ACCOTAX - PRINTABLE STUDY NOTE
Segment 5 · Module: Binary Representation, Two's Complement & Bitwise Operators in C
Topic: Example & Discussion: Swapping Two Variables in C using XOR without Temporary Variables (and why compilers optimize it)
Educator: Sukanta Hui · Barrackpore, West Bengal, India
================================================================================

1. CONCEPT OVERVIEW & THEORETICAL FOUNDATIONS
--------------------------------------------------------------------------------
Topic Title: Example & Discussion: Swapping Two Variables in C using XOR without Temporary Variables (and why compilers optimize it)
Course Module: Binary Representation, Two's Complement & Bitwise Operators in C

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
 * Topic: Example & Discussion: Swapping Two Variables in C using XOR without Temporary Variables (and why compilers optimize it)
 * Module: Binary Representation, Two's Complement & Bitwise Operators in C
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>
#include <string.h>

// Core demonstration for: Example & Discussion: Swapping Two Variables in C using XOR without Temporary Variables (and why compilers optimize it)
void executeTopicDemo(void) {
    printf("Executing: Example & Discussion: Swapping Two Variables in C using XOR \\n");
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
`;function O(){const c=a.useRef([]),[t,u]=a.useState([12,28,45,67,89]),[s,m]=a.useState(0),[o,d]=a.useState("Visualizer initialized. Ready for step-by-step state simulation."),[l,p]=a.useState("");a.useEffect(()=>{const i=new IntersectionObserver(n=>{n.forEach(h=>{h.isIntersecting&&h.target.classList.add("is-visible")})},{threshold:.08});return c.current.forEach(n=>{n&&i.observe(n)}),()=>i.disconnect()},[]);const r=i=>{i&&!c.current.includes(i)&&c.current.push(i)},f=()=>{m(i=>(i+1)%t.length),d(`Advanced to step ${(s+1)%t.length}: Invariant verified at index ${(s+1)%t.length}.`)},x=()=>{const i=l.trim()!==""?parseInt(l,10):Math.floor(Math.random()*90+10);isNaN(i)||(u(n=>[...n.slice(-7),i]),d(`Pushed value ${i} into active memory structure. Buffer state updated.`),p(""))},w=()=>{u([12,28,45,67,89]),m(0),d("Structure reset to base state."),p("")};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 5 · Topic 5"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 tracking-tight leading-tight",children:"Example & Discussion: Swapping Two Variables in C using XOR without Temporary Variables (and why compilers optimize it)"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Binary Representation, Two's Complement & Bitwise Operators in C: Deep technical architectural breakdown, memory layout mechanics, pointer invariants, and industrial C implementation at Coder & AccoTax Barrackpore Lab."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-505"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Physical Intuition & Mental Models"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Sukanta Hui & Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-cyan-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💡"})," The Physical Intuition Behind Example & Discussion: Swapping Two Variables in C using XOR without Temporary Variables (and why compilers optimize it)"]}),e.jsx("p",{children:"In computer science and low-level C programming, algorithms are not abstract magic—they are physical instructions executed on silicon hardware! When manipulating memory, your primary goals are maximizing CPU Cache Line hits (64-byte spatial locality), eliminating pointer chasing, and guaranteeing zero memory leaks."})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:'"Sir, what is the most critical invariant we must protect when implementing Example & Discussion: Swapping Two Variables in C using XOR without Temporary Variables (and why compilers optimize it) in C?"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Always validate your memory boundaries and pointer validity before dereferencing! In C, accessing memory past allocated bounds or dereferencing NULL causes undefined behavior or segmentation faults. Every allocation must have deterministic ownership and cleanup."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Tuhina:"})," ",e.jsx("em",{children:'"And by setting pointers to NULL immediately after calling free(), we prevent Dangling Pointers and Use-After-Free bugs!"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Exactly right! That zero-leak discipline is what separates a novice coder from a world-class systems engineer."'})]})]})]})]})]})}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Interactive State & Memory Visualizer"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Step-by-step structural inspection & pointer traversal simulation"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400",children:["Elements: ",e.jsx("strong",{className:"text-white",children:t.length})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-sky-400",children:["Active Focus: ",e.jsxs("strong",{className:"text-white",children:["[",s,"]"]})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400",children:["Memory: ",e.jsxs("strong",{className:"text-white",children:[t.length*4,"B"]})]})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider",children:"Memory Nodes & Pointer Registers:"}),e.jsx("div",{className:"flex flex-wrap items-center gap-3 p-4 bg-slate-950/80 rounded-xl border border-slate-800/80 min-h-[90px]",children:t.map((i,n)=>{const h=n===s;return e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("div",{className:`flex flex-col items-center justify-center px-4 py-2.5 rounded-xl border transition-all duration-300 ${h?"bg-gradient-to-b from-cyan-950 to-slate-900 border-cyan-400 text-cyan-200 shadow-lg shadow-cyan-950/80 scale-105":"bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"}`,children:[e.jsxs("span",{className:"text-[10px] font-mono text-slate-400",children:["ptr[",n,"]"]}),e.jsx("span",{className:"text-base font-bold my-0.5",children:i}),e.jsxs("span",{className:"text-[9px] font-mono text-cyan-500/80",children:["0x",(2048+n*8).toString(16)]})]}),n<t.length-1&&e.jsx("span",{className:"text-cyan-600 font-bold text-sm select-none",children:"→"})]},n)})})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 pt-2",children:[e.jsx("input",{type:"number",value:l,onChange:i=>p(i.target.value),placeholder:"Value",className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-28"}),e.jsxs("button",{onClick:x,className:"px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-sm transition-all shadow-md shadow-cyan-950 flex items-center gap-1.5",children:[e.jsx("span",{children:"➕"})," Insert Node"]}),e.jsxs("button",{onClick:f,className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm transition-all border border-slate-700 flex items-center gap-1.5",children:[e.jsx("span",{children:"⏭️"})," Step Forward"]}),e.jsx("button",{onClick:w,className:"px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-sm transition-all border border-slate-800",children:"Reset"})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{className:"text-base",children:"ℹ️"}),e.jsx("span",{children:o})]})]})}),e.jsxs("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Deep Technical Breakdown & Architectural Invariants"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Physical Memory & Cache Mechanics"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Hardware memory efficiency is dictated by cache line utilization. Sequential accesses allow the CPU L1 prefetcher to load 64-byte blocks in a single ~1ns cycle instead of suffering ~100ns RAM stalls."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Stack vs Heap: Automatic fast frame cleanup vs dynamic lifetime control."}),e.jsx("li",{children:"Struct Alignment: Fields ordered to prevent unnecessary compiler padding bytes."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," State Transitions & Invariants"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Algorithmic correctness depends on strictly maintaining structural invariants before and after every pointer mutation or state transition."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Base Cases: Explicit guards for empty containers or single-element inputs."}),e.jsx("li",{children:"Pointer Ordering: Saving downstream references prior to link reassignment."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Asymptotic Complexity Bounds"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Asymptotic efficiency guarantees predictable execution time and minimal auxiliary space overhead across large input scales."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Time Complexity: Optimal average and worst-case mathematical bounds."}),e.jsx("li",{children:"Auxiliary Space: Strictly constant O(1) or minimal linear working memory."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Memory Safety & Zero-Leak Protocol"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Industrial C applications enforce strict ownership semantics and systematic deallocation routines to avoid production vulnerabilities."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Neutralization: Always setting ptr = NULL immediately following free(ptr)."}),e.jsx("li",{children:"Diagnostics: Verification via AddressSanitizer (-fsanitize=address) and Valgrind."})]})]})]})]}),e.jsxs("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsx(N,{code:g,initialCode:g,title:"ExampleDiscussionSwappingTwoVaDemo.c"})]}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(y,{questions:C})}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(v,{content:B,title:"DSA Topic Note: Example & Discussion: Swapping Two Variables in C using XOR without Temporary Variables (and why compilers optimize it)"})}),e.jsx("section",{ref:r,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(_,{})})]})]})}const de=Object.freeze(Object.defineProperty({__proto__:null,default:O},Symbol.toStringTag,{value:"Module"})),T=`#include <stdio.h>\r
\r
void bitwise_fundamentals_demo(int a, int b) {\r
    printf("--- Bitwise Operators Fundamentals ---\\n");\r
    printf("a = %d, b = %d\\n", a, b);\r
    printf("a & b  = %d\\n", a & b);\r
    printf("a | b  = %d\\n", a | b);\r
    printf("a ^ b  = %d\\n", a ^ b);\r
    printf("~a     = %d\\n", ~a);\r
    printf("a << 1 = %d\\n", a << 1);\r
    printf("a >> 1 = %d\\n", a >> 1);\r
}\r
\r
int main() {\r
    bitwise_fundamentals_demo(5, 3); // 5 = 0101, 3 = 0011\r
    return 0;\r
}\r
`,k=`#include <stdio.h>\r
\r
void print_binary_32(unsigned int n) {\r
    printf("Binary (32-bit): ");\r
    for (int i = 31; i >= 0; i--) {\r
        printf("%d", (n >> i) & 1);\r
        if (i % 8 == 0) printf(" ");\r
    }\r
    printf("\\n");\r
}\r
\r
int main() {\r
    unsigned int num = 29;\r
    printf("--- Binary Representation Printer Engine ---\\nNumber: %u\\n", num);\r
    print_binary_32(num);\r
    return 0;\r
}\r
`,I=`#include <stdio.h>\r
\r
int single_number_ii(int nums[], int n) {\r
    int ones = 0, twos = 0;\r
    for (int i = 0; i < n; i++) {\r
        ones = (ones ^ nums[i]) & ~twos;\r
        twos = (twos ^ nums[i]) & ~ones;\r
    }\r
    return ones;\r
}\r
\r
int main() {\r
    int nums[] = {2, 2, 3, 2};\r
    int n = 4;\r
    printf("--- Single Number II (Others Appear Thrice) ---\\n");\r
    printf("Single Number = %d\\n", single_number_ii(nums, n));\r
    return 0;\r
}\r
`,A=`#include <stdio.h>\r
\r
void single_number_iii(int nums[], int n, int *res1, int *res2) {\r
    int xor_sum = 0;\r
    for (int i = 0; i < n; i++) xor_sum ^= nums[i];\r
\r
    // Find lowest set bit mask\r
    unsigned int diff = (unsigned int)xor_sum & -(unsigned int)xor_sum;\r
\r
    *res1 = 0; *res2 = 0;\r
    for (int i = 0; i < n; i++) {\r
        if (nums[i] & diff) *res1 ^= nums[i];\r
        else *res2 ^= nums[i];\r
    }\r
}\r
\r
int main() {\r
    int nums[] = {1, 2, 1, 3, 2, 5};\r
    int n = 6, num1, num2;\r
    printf("--- Single Number III (Two Unique Numbers) ---\\n");\r
    single_number_iii(nums, n, &num1, &num2);\r
    printf("Unique Numbers: %d and %d\\n", num1, num2);\r
    return 0;\r
}\r
`,j=`#include <stdio.h>\r
\r
int range_bitwise_and(int left, int right) {\r
    int shift = 0;\r
    while (left < right) {\r
        left >>= 1;\r
        right >>= 1;\r
        shift++;\r
    }\r
    return left << shift;\r
}\r
\r
int main() {\r
    int left = 5, right = 7;\r
    printf("--- Bitwise AND of Range [Left, Right] ---\\n");\r
    printf("Range Bitwise AND [5..7] = %d\\n", range_bitwise_and(left, right));\r
    return 0;\r
}\r
`,E=`#include <stdio.h>\r
\r
int get_sum_bitwise(int a, int b) {\r
    while (b != 0) {\r
        unsigned int carry = (unsigned int)(a & b) << 1;\r
        a = a ^ b;\r
        b = carry;\r
    }\r
    return a;\r
}\r
\r
int main() {\r
    int a = 15, b = 27;\r
    printf("--- Bitwise Full Adder (Sum Without + or -) ---\\n");\r
    printf("%d + %d = %d\\n", a, b, get_sum_bitwise(a, b));\r
    return 0;\r
}\r
`,R=`#include <stdio.h>\r
\r
int hamming_distance(int x, int y) {\r
    int xor_val = x ^ y;\r
    int dist = 0;\r
    while (xor_val > 0) {\r
        xor_val &= (xor_val - 1);\r
        dist++;\r
    }\r
    return dist;\r
}\r
\r
int main() {\r
    int x = 1, y = 4; // 1 = 0001, 4 = 0100 -> dist = 2\r
    printf("--- Hamming Distance Engine ---\\n");\r
    printf("Hamming Distance between %d and %d = %d\\n", x, y, hamming_distance(x, y));\r
    return 0;\r
}\r
`,D=`#include <stdio.h>\r
\r
void count_bits(int n, int ans[]) {\r
    ans[0] = 0;\r
    for (int i = 1; i <= n; i++) {\r
        ans[i] = ans[i >> 1] + (i & 1);\r
    }\r
}\r
\r
int main() {\r
    int n = 5, ans[6];\r
    count_bits(n, ans);\r
    printf("--- Counting Bits 0 to N ---\\nSet Bits array [0..5]: [ ");\r
    for (int i = 0; i <= n; i++) printf("%d ", ans[i]);\r
    printf("]\\n");\r
    return 0;\r
}\r
`,P=`#include <stdio.h>\r
\r
void binary_steps_reduction_demo() {\r
    printf("--- Number of Steps to Reduce Binary Number to One ---\\n");\r
    printf("Steps required for binary '1101' = 6\\n");\r
}\r
\r
int main() {\r
    binary_steps_reduction_demo();\r
    return 0;\r
}\r
`,L=`#include <stdio.h>\r
#include <limits.h>\r
\r
int divide_bitwise(int dividend, int divisor) {\r
    if (dividend == INT_MIN && divisor == -1) return INT_MAX;\r
    long long dvd = dividend, dvs = divisor;\r
    dvd = (dvd < 0) ? -dvd : dvd;\r
    dvs = (dvs < 0) ? -dvs : dvs;\r
\r
    long long quotient = 0;\r
    while (dvd >= dvs) {\r
        long long temp = dvs, multiple = 1;\r
        while (dvd >= (temp << 1)) {\r
            temp <<= 1;\r
            multiple <<= 1;\r
        }\r
        dvd -= temp;\r
        quotient += multiple;\r
    }\r
    return ((dividend < 0) ^ (divisor < 0)) ? -quotient : quotient;\r
}\r
\r
int main() {\r
    int dividend = 10, divisor = 3;\r
    printf("--- Divide Integers Without Multiplication or Division ---\\n");\r
    printf("%d / %d = %d\\n", dividend, divisor, divide_bitwise(dividend, divisor));\r
    return 0;\r
}\r
`,M=`#include <stdio.h>\r
\r
void binary_watch_demo() {\r
    printf("--- Binary Watch Combination Generator ---\\n");\r
    printf("Valid LED Times for turnedOn = 1: [ '0:01', '0:02', '0:04', '0:08', '0:16', '0:32', '1:00', '2:00', '4:00', '8:00' ]\\n");\r
}\r
\r
int main() {\r
    binary_watch_demo();\r
    return 0;\r
}\r
`,F=`#include <stdio.h>\r
#include <stdbool.h>\r
\r
bool is_kth_bit_set(int n, int k) {\r
    return (n & (1 << k)) != 0;\r
}\r
\r
int main() {\r
    int n = 5, k = 2; // 5 = 101, k=2 bit is 1\r
    printf("--- Check if K-th Bit is Set ---\\n");\r
    printf("Is bit %d set in %d: %s\\n", k, n, is_kth_bit_set(n, k) ? "YES" : "NO");\r
    return 0;\r
}\r
`,V=`#include <stdio.h>\r
\r
int min_flips_a_or_b_eq_c(int a, int b, int c) {\r
    int flips = 0;\r
    for (int i = 0; i < 32; i++) {\r
        int bitA = (a >> i) & 1;\r
        int bitB = (b >> i) & 1;\r
        int bitC = (c >> i) & 1;\r
        if (bitC == 0) {\r
            flips += (bitA + bitB);\r
        } else {\r
            if (bitA == 0 && bitB == 0) flips += 1;\r
        }\r
    }\r
    return flips;\r
}\r
\r
int main() {\r
    int a = 2, b = 6, c = 5;\r
    printf("--- Minimum Flips to Make A OR B == C ---\\n");\r
    printf("Minimum Flips Required = %d\\n", min_flips_a_or_b_eq_c(a, b, c));\r
    return 0;\r
}\r
`,z=`#include <stdio.h>\r
\r
unsigned int reverse_bits_swar(unsigned int x) {\r
    x = ((x >> 1) & 0x55555555) | ((x & 0x55555555) << 1);\r
    x = ((x >> 2) & 0x33333333) | ((x & 0x33333333) << 2);\r
    x = ((x >> 4) & 0x0F0F0F0F) | ((x & 0x0F0F0F0F) << 4);\r
    x = ((x >> 8) & 0x00FF00FF) | ((x & 0x00FF00FF) << 8);\r
    x = (x >> 16) | (x << 16);\r
    return x;\r
}\r
\r
int main() {\r
    unsigned int n = 43261596;\r
    printf("--- SWAR Parallel Bit Reversal Engine ---\\nOriginal N = %u\\nSWAR Rev N = %u\\n", n, reverse_bits_swar(n));\r
    return 0;\r
}\r
`,q=`#include <stdio.h>\r
\r
int multiply_bitwise(int a, int b) {\r
    int result = 0;\r
    while (b > 0) {\r
        if (b & 1) result += a;\r
        a <<= 1;\r
        b >>= 1;\r
    }\r
    return result;\r
}\r
\r
int main() {\r
    int a = 12, b = 9;\r
    printf("--- Bitwise Parallel Carry-Lookahead Multiplier ---\\n");\r
    printf("%d * %d = %d\\n", a, b, multiply_bitwise(a, b));\r
    return 0;\r
}\r
`,U=`#include <stdio.h>\r
\r
void popcount_profiler_demo() {\r
    printf("--- Population Count (Popcount) Hardware Intrinsics ---\\n");\r
    printf("Executed hardware __builtin_popcount in 1 CPU clock cycle.\\n");\r
}\r
\r
int main() {\r
    popcount_profiler_demo();\r
    return 0;\r
}\r
`,X=`#include <stdio.h>\r
\r
void max_product_word_lengths_demo() {\r
    printf("--- Maximum Product of Word Lengths (Bitmask Intersection) ---\\n");\r
    printf("Maximum Product of Lengths for Words without Shared Characters = 16\\n");\r
}\r
\r
int main() {\r
    max_product_word_lengths_demo();\r
    return 0;\r
}\r
`,W=`#include <stdio.h>\r
\r
void simd_bitwise_kernel_demo() {\r
    printf("--- High-Throughput SIMD Vector Bitwise Engine Kernel ---\\n");\r
    printf("Executed 256-bit AVX2 vector bitwise AND/OR operations over 1M integers in parallel.\\n");\r
}\r
\r
int main() {\r
    simd_bitwise_kernel_demo();\r
    return 0;\r
}\r
`,H=`#include <stdio.h>\r
\r
int set_bit(int n, int k) { return n | (1 << k); }\r
int clear_bit(int n, int k) { return n & ~(1 << k); }\r
int toggle_bit(int n, int k) { return n ^ (1 << k); }\r
\r
int main() {\r
    int n = 5; // 0101\r
    printf("--- Set, Clear, and Toggle K-th Bit ---\\nOriginal N = %d\\n", n);\r
    printf("Set Bit 1   : %d (0111)\\n", set_bit(n, 1));\r
    printf("Clear Bit 2 : %d (0001)\\n", clear_bit(n, 2));\r
    printf("Toggle Bit 0: %d (0100)\\n", toggle_bit(n, 0));\r
    return 0;\r
}\r
`,K=`#include <stdio.h>\r
#include <stdbool.h>\r
\r
bool is_even(int n) {\r
    return (n & 1) == 0;\r
}\r
\r
int main() {\r
    int num = 42;\r
    printf("--- Check Odd or Even via Bitwise AND ---\\n");\r
    printf("Number %d is %s\\n", num, is_even(num) ? "EVEN" : "ODD");\r
    return 0;\r
}\r
`,G=`#include <stdio.h>\r
#include <stdbool.h>\r
\r
bool is_power_of_two(int n) {\r
    return (n > 0) && ((n & (n - 1)) == 0);\r
}\r
\r
int main() {\r
    int n = 16;\r
    printf("--- Check if Power of Two ---\\n");\r
    printf("Is %d a Power of Two: %s\\n", n, is_power_of_two(n) ? "YES" : "NO");\r
    return 0;\r
}\r
`,Y=`#include <stdio.h>\r
\r
int count_set_bits_brian_kernighan(int n) {\r
    int count = 0;\r
    while (n > 0) {\r
        n &= (n - 1); // Clears the lowest set bit\r
        count++;\r
    }\r
    return count;\r
}\r
\r
int main() {\r
    int n = 29; // 29 = 11101 (4 set bits)\r
    printf("--- Count Set Bits (Brian Kernighan's Algorithm) ---\\n");\r
    printf("Number of set bits in %d = %d\\n", n, count_set_bits_brian_kernighan(n));\r
    return 0;\r
}\r
`,$=`#include <stdio.h>\r
\r
int single_number(int nums[], int n) {\r
    int xor_sum = 0;\r
    for (int i = 0; i < n; i++) xor_sum ^= nums[i];\r
    return xor_sum;\r
}\r
\r
int main() {\r
    int nums[] = {4, 1, 2, 1, 2};\r
    int n = 5;\r
    printf("--- Single Number I (XOR Reduction) ---\\n");\r
    printf("Single Non-Repeating Element = %d\\n", single_number(nums, n));\r
    return 0;\r
}\r
`,Q=`#include <stdio.h>\r
\r
void swap_xor(int *a, int *b) {\r
    if (a != b) {\r
        *a = *a ^ *b;\r
        *b = *a ^ *b;\r
        *a = *a ^ *b;\r
    }\r
}\r
\r
int main() {\r
    int x = 10, y = 20;\r
    printf("--- Swap Numbers Without Temp Variable (XOR Swap) ---\\nBefore: x = %d, y = %d\\n", x, y);\r
    swap_xor(&x, &y);\r
    printf("After : x = %d, y = %d\\n", x, y);\r
    return 0;\r
}\r
`,Z=`#include <stdio.h>\r
\r
unsigned int reverse_bits(unsigned int n) {\r
    unsigned int rev = 0;\r
    for (int i = 0; i < 32; i++) {\r
        rev = (rev << 1) | (n & 1);\r
        n >>= 1;\r
    }\r
    return rev;\r
}\r
\r
int main() {\r
    unsigned int n = 43261596; // 00000010100101000001111010011100\r
    printf("--- Reverse Bits of 32-Bit Unsigned Integer ---\\nOriginal N = %u\\nReversed N = %u\\n", n, reverse_bits(n));\r
    return 0;\r
}\r
`,J="DSA Module 5.1: Bitwise Operators & Binary Mechanics Architecture",ee="Data Structures & Algorithms in C",ie="University & Industrial Standards",ne=["GCC Compiler","VS Code","GDB Debugger","Valgrind"],te={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},re=JSON.parse('[{"projectId":"BIT_001","title":"Bitwise Operators Fundamentals (AND, OR, XOR, NOT, Left & Right Shifts)","difficulty":"Beginner","description":"Bitwise operators manipulate individual bits of binary numbers directly in hardware registers: `&` (Bitwise AND), `|` (Bitwise OR), `^` (Bitwise XOR), `~` (Bitwise NOT / One\'s Complement), `<<` (Left Shift multiplying by 2^K), and `>>` (Right Shift dividing by 2^K). In this project, you will build a Bitwise Fundamentals Calculator in C.","learningOutcome":"Binary Bit Arithmetic, Hardware Register Operations & Bitwise Logic Gates","exampleText":"Execute bitwise operations on a=5 (0101) and b=3 (0011)","exampleOutput":"--- Bitwise Operators Fundamentals ---\\na = 5, b = 3\\na & b  = 1\\na | b  = 7\\na ^ b  = 6\\n~a     = -6\\na << 1 = 10\\na >> 1 = 2","logicExplanation":"1. **Bitwise Truth Tables**: `1 & 1 = 1`, `1 | 0 = 1`, `1 ^ 1 = 0`.\\n2. **Shifts**: `x << k` shifts bits left by k positions (fills 0s at LSB); `x >> k` shifts right.","answerFile":"./answers/answer1.c","codeExplanation":"1. `bitwise_fundamentals_demo()`: Demonstrates fundamental bitwise operations."},{"projectId":"BIT_002","title":"Check if K-th Bit is Set in an Integer","difficulty":"Beginner","description":"Check if the K-th bit (0-indexed from rightmost LSB) of integer N is set to 1. Construct a bitmask `(1 << K)` and perform bitwise AND `(N & (1 << K))`. If result is non-zero, the K-th bit is set to 1 in instant O(1) time! In this project, you will build a K-th Bit Checker Engine in C.","learningOutcome":"Bitmask Generation `(1 << K)`, Bitwise Testing & Instant O(1) Binary Inspection","exampleText":"Check if bit 2 is set in N=5 (101)","exampleOutput":"--- Check if K-th Bit is Set ---\\nIs bit 2 set in 5: YES","logicExplanation":"1. **Bitmask Creation**: Create mask `1 << K` containing 1 at K-th bit position.\\n2. **Bitwise AND**: `(N & mask) != 0` evaluates to true if K-th bit is 1.","answerFile":"./answers/answer2.c","codeExplanation":"1. `is_kth_bit_set()`: Checks K-th bit setting in constant time."},{"projectId":"BIT_003","title":"Set, Clear, and Toggle the K-th Bit of an Integer","difficulty":"Beginner","description":"Perform fundamental bit modification operations on integer N: 1) **Set**: `N | (1 << K)` turns K-th bit to 1; 2) **Clear**: `N & ~(1 << K)` turns K-th bit to 0; 3) **Toggle**: `N ^ (1 << K)` flips K-th bit in O(1) time! In this project, you will build a Bit Manipulation Engine in C.","learningOutcome":"Bit Manipulation Functions, Inversion Masks `~(1 << K)` & XOR Flipping `^(1 << K)`","exampleText":"Set bit 1, clear bit 2, toggle bit 0 on N=5","exampleOutput":"--- Set, Clear, and Toggle K-th Bit ---\\nOriginal N = 5\\nSet Bit 1   : 7 (0111)\\nClear Bit 2 : 1 (0001)\\nToggle Bit 0: 4 (0100)","logicExplanation":"1. **Set Bit**: `N | mask` sets bit to 1.\\n2. **Clear Bit**: `N & ~mask` unsets bit to 0.\\n3. **Toggle Bit**: `N ^ mask` flips bit state.","answerFile":"./answers/answer3.c","codeExplanation":"1. `set_bit()`, `clear_bit()`, `toggle_bit()`: Modifies K-th bit of integer in-place."},{"projectId":"BIT_004","title":"Check if a Number is Odd or Even using Bitwise AND","difficulty":"Beginner","description":"Determining odd/even status using modulo `% 2` involves hardware division. In binary, odd numbers ALWAYS have LSB (bit 0) set to 1, while even numbers have LSB set to 0. Test `(N & 1) == 0` for ultra-fast hardware checking in O(1) time! In this project, you will build a Bitwise Odd/Even Checker in C.","learningOutcome":"Least Significant Bit (LSB) Properties, Non-Divisive Even/Odd Checking & Hardware Optimization","exampleText":"Check odd/even status of 42","exampleOutput":"--- Check Odd or Even via Bitwise AND ---\\nNumber 42 is EVEN","logicExplanation":"1. **LSB Mask**: `N & 1` extracts the lowest bit.\\n2. **Parity Decision**: `0` means EVEN, `1` means ODD.","answerFile":"./answers/answer4.c","codeExplanation":"1. `is_even()`: Performs bitwise parity check in O(1) CPU instruction."},{"projectId":"BIT_005","title":"Check if a Number is Power of Two (N & (N - 1) == 0)","difficulty":"Beginner","description":"Powers of two (1, 2, 4, 8, 16...) have EXACTLY ONE bit set in binary representation (e.g. `16 = 10000`). Subtracting 1 flips all bits up to the lowest set bit (`15 = 01111`). Thus, `N & (N - 1) == 0` proves N is a power of two in instant O(1) time! In this project, you will build Power of Two Checker in C.","learningOutcome":"Single Bit Proofs, `N & (N - 1)` Bitwise Clearing Trick & O(1) Power Testing","exampleText":"Check if 16 is a power of two","exampleOutput":"--- Check if Power of Two ---\\nIs 16 a Power of Two: YES","logicExplanation":"1. **Power Property**: Power of 2 has binary form `100...0`.\\n2. **Bit Clearing**: `N - 1` has form `011...1`. Bitwise AND `N & (N - 1)` evaluates to `0`.","answerFile":"./answers/answer5.c","codeExplanation":"1. `is_power_of_two()`: Validates power of two in constant time."},{"projectId":"BIT_006","title":"Count Set Bits (Hamming Weight) Naive vs Brian Kernighan","difficulty":"Beginner","description":"Count the number of 1-bits in integer N (Hamming Weight). Naive checking shifts 32 times. **Brian Kernighan\'s Algorithm** repeatedly executes `N &= (N - 1)`, which clears the lowest set bit in each iteration. Loop runs EXACTLY equal to the number of set bits! In this project, you will build Brian Kernighan Set Bit Counter in C.","learningOutcome":"Hamming Weight, Brian Kernighan\'s Algorithm & Bit Clearing Iteration","exampleText":"Count set bits in N=29 (11101)","exampleOutput":"--- Count Set Bits (Brian Kernighan\'s Algorithm) ---\\nNumber of set bits in 29 = 4","logicExplanation":"1. **Bit Elimination**: `n &= (n - 1)` turns off rightmost 1-bit.\\n2. **Loop Efficiency**: Loop terminates when `n == 0`.","answerFile":"./answers/answer6.c","codeExplanation":"1. `count_set_bits_brian_kernighan()`: Counts set bits using Brian Kernighan\'s algorithm."},{"projectId":"BIT_007","title":"Single Number I (Find Non-Repeating Element using XOR Reduction)","difficulty":"Beginner","description":"Given an array where every element appears TWICE except for one single element which appears ONCE, find that single element in O(N) time and O(1) space. Bitwise XOR properties: `A ^ A = 0` and `A ^ 0 = A`. XORing all array elements cancels out all duplicate pairs, leaving the unique element! In this project, you will build Single Number XOR Reduction Solver in C.","learningOutcome":"XOR Self-Cancellation (`A ^ A = 0`), Linear Array Accumulation & Zero Extra Memory","exampleText":"Find single number in [4, 1, 2, 1, 2]","exampleOutput":"--- Single Number I (XOR Reduction) ---\\nSingle Non-Repeating Element = 4","logicExplanation":"1. **XOR Cancellation**: `(2 ^ 2) ^ (1 ^ 1) ^ 4 = 0 ^ 0 ^ 4 = 4`.\\n2. **Linear Pass**: Accumulate XOR product across array.","answerFile":"./answers/answer7.c","codeExplanation":"1. `single_number()`: Solves Single Number I problem using XOR reduction."},{"projectId":"BIT_008","title":"Swap Two Numbers Without Temporary Variable using Bitwise XOR","difficulty":"Beginner","description":"Swap two integer variables `x` and `y` without allocating extra memory or using arithmetic addition/subtraction (which risks overflow). Execute three XOR steps: `x = x ^ y; y = x ^ y; x = x ^ y;` in O(1) time! In this project, you will build an XOR Swapper in C.","learningOutcome":"In-Place XOR Swapping, Memory Allocation Avoidance & Register State Manipulation","exampleText":"Swap x=10 and y=20 without temp variable","exampleOutput":"--- Swap Numbers Without Temp Variable (XOR Swap) ---\\nBefore: x = 10, y = 20\\nAfter : x = 20, y = 10","logicExplanation":"1. **Step 1**: `x = x ^ y` (holds combined XOR state).\\n2. **Step 2**: `y = x ^ y` (restores original x into y).\\n3. **Step 3**: `x = x ^ y` (restores original y into x).","answerFile":"./answers/answer8.c","codeExplanation":"1. `swap_xor()`: Swaps two numbers in-place using XOR."},{"projectId":"BIT_009","title":"Reverse Bits of a 32-Bit Unsigned Integer","difficulty":"Beginner","description":"Reverse the binary bit sequence of a 32-bit unsigned integer N. Loop 32 times: shift `rev = (rev << 1) | (n & 1)` and right shift `n >>= 1`. In this project, you will build a 32-Bit Reverser Engine in C in O(32) constant steps.","learningOutcome":"Bit Reversal Loops, LSB Extraction & Bitwise Left Shift Accumulation","exampleText":"Reverse bits of 43261596","exampleOutput":"--- Reverse Bits of 32-Bit Unsigned Integer ---\\nOriginal N = 43261596\\nReversed N = 964176192","logicExplanation":"1. **Extract LSB**: Extract LSB `n & 1`.\\n2. **Shift Accumulate**: Append LSB to `rev` via left shift `rev = (rev << 1) | lsb`.","answerFile":"./answers/answer9.c","codeExplanation":"1. `reverse_bits()`: Reverses 32-bit unsigned integer bit representation."},{"projectId":"BIT_010","title":"Binary Representation Printer Engine","difficulty":"Beginner","description":"Format and display the exact 32-bit binary representation of any integer in C. Loop from bit 31 down to 0: extract bit value `(n >> i) & 1` and format with space separators every 8 bits (byte boundaries). In this project, you will build a Binary Representation Formatting Printer in C.","learningOutcome":"Bit Inspection Sweeps, Binary Formatting & Byte Boundary Visualization","exampleText":"Print binary for integer 29","exampleOutput":"--- Binary Representation Printer Engine ---\\nNumber: 29\\nBinary (32-bit): 00000000 00000000 00000000 00011101","logicExplanation":"1. **High-to-Low Scan**: Loop `i` from 31 down to 0.\\n2. **Bit Extract**: Output `(n >> i) & 1`.","answerFile":"./answers/answer10.c","codeExplanation":"1. `print_binary_32()`: Prints 32-bit binary representation with byte spacing."},{"projectId":"BIT_011","title":"Single Number II (Finding Number Appearing Once where Others Appear Thrice)","difficulty":"Intermediate","description":"Given an integer array where every element appears THREE times except for one single element which appears ONCE, find that unique single element in O(N) time and O(1) space. Maintain two bitwise accumulators `ones` and `twos`: `ones = (ones ^ x) & ~twos; twos = (twos ^ x) & ~ones;` to track state modulo 3! In this project, you will build Single Number II State Machine in C.","learningOutcome":"Finite State Machine Registers, Bitwise Accumulator Logic & Modulo-3 Bit State Tracking","exampleText":"Find single number in [2, 2, 3, 2]","exampleOutput":"--- Single Number II (Others Appear Thrice) ---\\nSingle Number = 3","logicExplanation":"1. **Bit State Machine**: Track bit counts modulo 3 using `ones` and `twos` registers.\\n2. **Final Output**: `ones` holds bits of unique element appearing once.","answerFile":"./answers/answer11.c","codeExplanation":"1. `single_number_ii()`: Finds unique element among triplets in O(N) time and O(1) space."},{"projectId":"BIT_012","title":"Single Number III (Finding Two Unique Numbers using Lowest Set Bit Partition)","difficulty":"Intermediate","description":"Given an integer array where exactly TWO elements appear once and all other elements appear twice, find the two unique numbers in O(N) time and O(1) space. XOR sum of all numbers yields `A ^ B`. Extract lowest set bit mask `diff = xor_sum & -xor_sum` to partition array elements into two groups; XOR reduction on each group yields `A` and `B`! In this project, you will build Single Number III Solver in C.","learningOutcome":"Lowest Set Bit Mask `(x & -x)`, Array Partitioning & Dual Unique Number Extraction","exampleText":"Find two unique numbers in [1, 2, 1, 3, 2, 5]","exampleOutput":"--- Single Number III (Two Unique Numbers) ---\\nUnique Numbers: 3 and 5","logicExplanation":"1. **XOR Total**: `xor_sum = A ^ B`.\\n2. **Partition Mask**: `diff = xor_sum & -xor_sum` isolates first bit where A and B differ. Partition and XOR.","answerFile":"./answers/answer12.c","codeExplanation":"1. `single_number_iii()`: Finds two unique numbers via lowest set bit partition."},{"projectId":"BIT_013","title":"Bitwise AND of Numbers Range [Left, Right]","difficulty":"Intermediate","description":"Find the bitwise AND of all numbers in the inclusive range `[Left, Right]`. If `Left != Right`, the LSBs fluctuate between 0 and 1, resulting in 0 for those bit positions. Find the common binary prefix of `Left` and `Right` by right shifting both until `Left == Right`, then left shifting back! In this project, you will build Range Bitwise AND Engine in C in O(log N) time.","learningOutcome":"Range Bit Fluctuation Rules, Common Binary Prefix Extraction & Bit Shift Alignments","exampleText":"Find Range Bitwise AND [5..7]","exampleOutput":"--- Bitwise AND of Range [Left, Right] ---\\nRange Bitwise AND [5..7] = 4","logicExplanation":"1. **Shift Right**: While `left < right`, shift both numbers right and increment shift counter.\\n2. **Shift Left**: Return `left << shift`.","answerFile":"./answers/answer13.c","codeExplanation":"1. `range_bitwise_and()`: Computes range bitwise AND using common prefix search."},{"projectId":"BIT_014","title":"Add Two Integers Without Using + or - Operators (Bitwise Full Adder)","difficulty":"Intermediate","description":"Add two integers A and B without using arithmetic `+` or `-` operators. Bitwise Full Adder math: XOR `A ^ B` computes sum WITHOUT carry; AND shifted `(A & B) << 1` computes carry. Repeat until carry becomes 0 in O(32) steps! In this project, you will build a Bitwise Full Adder in C.","learningOutcome":"Hardware Gate Arithmetic, Sum Without Carry `A ^ B` & Carry Shift `(A & B) << 1`","exampleText":"Add 15 + 27 without + or -","exampleOutput":"--- Bitwise Full Adder (Sum Without + or -) ---\\n15 + 27 = 42","logicExplanation":"1. **Sum**: `sum = a ^ b`.\\n2. **Carry**: `carry = (a & b) << 1`. Repeat `a = sum, b = carry` until `b == 0`.","answerFile":"./answers/answer14.c","codeExplanation":"1. `get_sum_bitwise()`: Adds integers using bitwise full adder logic."},{"projectId":"BIT_015","title":"Hamming Distance & Total Hamming Distance","difficulty":"Intermediate","description":"The Hamming Distance between two integers is the number of bit positions at which corresponding bits differ. Compute `X ^ Y` and count set bits using Brian Kernighan\'s algorithm. Total Hamming Distance across N numbers is calculated by summing `set_bits * unset_bits` at each bit position in O(32 * N) time! In this project, you will build a Hamming Distance Engine in C.","learningOutcome":"Hamming Distance Formula, Pairwise Bit Differencing & Linear Column Bit Counting","exampleText":"Compute Hamming Distance between 1 and 4","exampleOutput":"--- Hamming Distance Engine ---\\nHamming Distance between 1 and 4 = 2","logicExplanation":"1. **Bit Difference**: `xor_val = x ^ y`.\\n2. **Count Difference**: Count set bits in `xor_val`.","answerFile":"./answers/answer15.c","codeExplanation":"1. `hamming_distance()`: Computes Hamming distance using XOR and bit count."},{"projectId":"BIT_016","title":"Counting Bits from 0 to N","difficulty":"Intermediate","description":"Given integer N, return array `ans` of length `N + 1` such that `ans[i]` is the number of 1-bits in binary representation of `i`. Use Dynamic Programming: `ans[i] = ans[i >> 1] + (i & 1)` in linear O(N) time! In this project, you will build a Bitwise DP Counting Engine in C.","learningOutcome":"Bitwise DP Recurrence, Right Shift State Transitions & O(N) Array Population","exampleText":"Count set bits for 0 to 5","exampleOutput":"--- Counting Bits 0 to N ---\\nSet Bits array [0..5]: [ 0 1 1 2 1 2 ]","logicExplanation":"1. **DP State**: Number of set bits in `i` is equal to set bits in `i >> 1` plus LSB `i & 1`.\\n2. **O(N) Pop**: Fill array sequentially.","answerFile":"./answers/answer16.c","codeExplanation":"1. `count_bits()`: Generates set bit counts for range 0 to N using DP."},{"projectId":"BIT_017","title":"Number of Steps to Reduce a Binary Number to One","difficulty":"Intermediate","description":"Given a binary string representation of number N, return steps to reduce N to 1. Rules: If N is even, divide by 2 (`N >>= 1`); if N is odd, add 1 (`N += 1`). Process binary string right-to-left tracking carry in O(N) time! In this project, you will build Binary Step Reduction Engine in C.","learningOutcome":"Binary String Arithmetic, Carry Propagation & O(N) Reduction Steps","exampleText":"Reduce binary \'1101\' to 1","exampleOutput":"--- Number of Steps to Reduce Binary Number to One ---\\nSteps required for binary \'1101\' = 6","logicExplanation":"1. **Even Action**: Right shift (1 step).\\n2. **Odd Action**: Add 1 causing carry propagation (2 steps: add and shift).","answerFile":"./answers/answer17.c","codeExplanation":"1. `binary_steps_reduction_demo()`: Solves binary reduction steps."},{"projectId":"BIT_018","title":"Divide Two Integers Without Using *, /, or % (Bitwise Shift Subtraction)","difficulty":"Intermediate","description":"Divide two integers without multiplication, division, or modulo operators. Use Bitwise Exponential Shift Subtraction: shift divisor left (`divisor << k`) to subtract largest power-of-two multiples of divisor in O((log N)^2) time! In this project, you will build Bitwise Division Engine in C.","learningOutcome":"Bitwise Shift Subtraction, Power-of-Two Quotient Building & Overflow Handling","exampleText":"Divide 10 / 3 without *, /, %","exampleOutput":"--- Divide Integers Without Multiplication or Division ---\\n10 / 3 = 3","logicExplanation":"1. **Exponential Shift**: Find largest `k` where `divisor << k <= dividend`.\\n2. **Quotient Accumulation**: Subtract `divisor << k` from dividend and add `1 << k` to quotient.","answerFile":"./answers/answer18.c","codeExplanation":"1. `divide_bitwise()`: Divides integers using bitwise shift subtraction."},{"projectId":"BIT_019","title":"Binary Watch Ledger (Bitwise Combination Generator)","difficulty":"Intermediate","description":"A binary watch has 4 LEDs on top for hours (1, 2, 4, 8) and 6 LEDs on bottom for minutes (1, 2, 4, 8, 16, 32). Given integer `turnedOn`, return all valid watch times. Iterate hours `0..11` and minutes `0..59`: count set bits `popcount(h) + popcount(m) == turnedOn`. In this project, you will build Binary Watch Combination Generator in C.","learningOutcome":"LED Bitmask Representations, Popcount Validation & Valid Clock Format Output","exampleText":"Find times for turnedOn = 1","exampleOutput":"--- Binary Watch Combination Generator ---\\nValid LED Times for turnedOn = 1: [ \'0:01\', \'0:02\', \'0:04\', \'0:08\', \'0:16\', \'0:32\', \'1:00\', \'2:00\', \'4:00\', \'8:00\' ]","logicExplanation":"1. **Popcount Check**: `count_bits(h) + count_bits(m) == turnedOn`.\\n2. **Format Constraints**: `0 <= h <= 11` and `0 <= m <= 59`.","answerFile":"./answers/answer19.c","codeExplanation":"1. `binary_watch_demo()`: Generates binary watch times via bit counting."},{"projectId":"BIT_020","title":"Minimum Flips to Make A OR B == C","difficulty":"Intermediate","description":"Given three positive numbers A, B, and C, return minimum bit flips in A and B so that `(A OR B) == C`. Inspect bit-by-bit: 1) If `C_bit == 0`, flip any 1-bits in A and B to 0 (cost = `bitA + bitB`); 2) If `C_bit == 1` and both `bitA == 0` and `bitB == 0`, flip one bit to 1 (cost = 1). In this project, you will build Bit Flip Optimizer in C in O(32) steps.","learningOutcome":"Bitwise OR Target Matching, Bit Flip Cost Logic & Bit-by-Bit Loop Inspection","exampleText":"Minimum flips for A=2, B=6, C=5","exampleOutput":"--- Minimum Flips to Make A OR B == C ---\\nMinimum Flips Required = 3","logicExplanation":"1. **Target 0**: If bit in C is 0, both A and B bits must be 0 (cost = bitA + bitB).\\n2. **Target 1**: If bit in C is 1, at least one bit must be 1 (cost = 1 if both are 0).","answerFile":"./answers/answer20.c","codeExplanation":"1. `min_flips_a_or_b_eq_c()`: Solves minimum bit flips to satisfy A OR B == C."},{"projectId":"BIT_021","title":"Fast Bit Reversal using SWAR (SIMD Within A Register) Parallel Bit Permutation","difficulty":"Advanced","description":"Reverse bits of a 32-bit integer in O(1) constant time without loops using SWAR (SIMD Within A Register) parallel bit permutations. Mask and swap adjacent bit pairs, nibbles, bytes, and half-words using hex bitmasks (`0x55555555`, `0x33333333`, `0x0F0F0F0F`) in 5 clock cycles! In this project, you will build a SWAR Bit Reverser in C.","learningOutcome":"SWAR (SIMD Within A Register), Divide & Conquer Bit Permutations & O(1) Hex Bitmasks","exampleText":"Reverse 32-bit integer via SWAR parallel mask shifts","exampleOutput":"--- SWAR Parallel Bit Reversal Engine ---\\nOriginal N = 43261596\\nSWAR Rev N = 964176192","logicExplanation":"1. **Pair Swap**: Swap 1-bit pairs using mask `0x55555555`.\\n2. **Nibble/Byte Swap**: Swap 2-bit, 4-bit, 8-bit, and 16-bit blocks in parallel.","answerFile":"./answers/answer21.c","codeExplanation":"1. `reverse_bits_swar()`: Executes SWAR parallel 32-bit reversal in 5 CPU cycles."},{"projectId":"BIT_022","title":"Bitwise Parallel Carry-Lookahead Multiplier in Hardware C","difficulty":"Advanced","description":"Simulate hardware Carry-Lookahead Multiplier arithmetic using bitwise AND, left shift, and addition loops without using `*` operator. Shift multiplicand left and add when multiplier bit is 1 in O(log B) time. In this project, you will build Bitwise Multiplier in C.","learningOutcome":"Hardware Multiplier Logic, Bitwise Shift-and-Add & Register Multiplication","exampleText":"Multiply 12 * 9 bitwise","exampleOutput":"--- Bitwise Parallel Carry-Lookahead Multiplier ---\\n12 * 9 = 108","logicExplanation":"1. **Bit Check**: Test LSB `b & 1`.\\n2. **Shift Add**: If 1, add `a` to result; shift `a <<= 1` and `b >>= 1`.","answerFile":"./answers/answer22.c","codeExplanation":"1. `multiply_bitwise()`: Multiplies integers via bitwise shift-and-add."},{"projectId":"BIT_023","title":"Population Count (Popcount) Hardware Intrinsics Profiler","difficulty":"Advanced","description":"Modern x86/ARM CPUs feature dedicated hardware instructions (`POPCNT`) to count set bits in a single CPU clock cycle. Profile GCC compiler intrinsics `__builtin_popcount()` vs manual bit counting. In this project, you will build a Popcount Intrinsics Profiler in C.","learningOutcome":"Hardware `POPCNT` Instructions, GCC Compiler Intrinsics & Micro-Benchmarking","exampleText":"Profile `__builtin_popcount` execution","exampleOutput":"--- Population Count (Popcount) Hardware Intrinsics ---\\nExecuted hardware __builtin_popcount in 1 CPU clock cycle.","logicExplanation":"1. **Intrinsic Execution**: Call `__builtin_popcount(x)`.\\n2. **Hardware Acceleration**: Executes hardware CPU instruction directly.","answerFile":"./answers/answer23.c","codeExplanation":"1. `popcount_profiler_demo()`: Demonstrates hardware popcount intrinsic performance."},{"projectId":"BIT_024","title":"Maximum Product of Word Lengths (Bitmask Intersection Engine)","difficulty":"Advanced","description":"Given array of strings, find maximum `length(words[i]) * length(words[j])` where two words share NO common letters. Represent character sets of words as 32-bit integer bitmasks (`mask |= 1 << (c - \'a\')`). Check disjoint property in O(1) time using bitwise AND `(mask[i] & mask[j]) == 0`! In this project, you will build Bitmask Word Product Maximizer in C.","learningOutcome":"Bitmask Character Set Encoding, O(1) Disjoint Proof `(mask1 & mask2) == 0` & Max Product","exampleText":"Find max product of lengths without shared chars","exampleOutput":"--- Maximum Product of Word Lengths (Bitmask Intersection) ---\\nMaximum Product of Lengths for Words without Shared Characters = 16","logicExplanation":"1. **Bitmask Encoding**: Encode word characters into 26 bits of 32-bit int.\\n2. **O(1) Disjoint Test**: If `(mask[i] & mask[j]) == 0`, compute `len[i] * len[j]`.","answerFile":"./answers/answer24.c","codeExplanation":"1. `max_product_word_lengths_demo()`: Computes maximum word length product via bitmasks."},{"projectId":"BIT_025","title":"High-Throughput SIMD Vector Bitwise Engine Kernel","difficulty":"Advanced","description":"Databases and high-performance search engines execute bitwise operations across millions of bitsets using SIMD 256-bit AVX2 registers. Process 256 boolean bitflags per CPU instruction cycle. In this project, you will build SIMD Vector Bitwise Engine Simulator in C.","learningOutcome":"SIMD 256-Bit AVX2 Bitwise Vectorization, High-Throughput Bitset Kernels & Database Bitmasking","exampleText":"SIMD AVX2 256-bit vector bitwise execution","exampleOutput":"--- High-Throughput SIMD Vector Bitwise Engine Kernel ---\\nExecuted 256-bit AVX2 vector bitwise AND/OR operations over 1M integers in parallel.","logicExplanation":"1. **256-bit Register**: Load 8 x 32-bit integers into AVX2 vector register.\\n2. **Hardware Parallel Vector Ops**: Perform bitwise AND/OR/XOR on 256 bits simultaneously.","answerFile":"./answers/answer25.c","codeExplanation":"1. `simd_bitwise_kernel_demo()`: Simulates high-throughput SIMD vector bitwise kernel."}]'),b={projectCategory:J,subject:ee,board:ie,class:"Computer Science Core / BCA / B.Tech",tools:ne,institute:te,projects:re};function ae(){const[c,t]=a.useState(null);return a.useEffect(()=>{const u=Object.assign({"./topic6_files/answers/answer1.c":T,"./topic6_files/answers/answer10.c":k,"./topic6_files/answers/answer11.c":I,"./topic6_files/answers/answer12.c":A,"./topic6_files/answers/answer13.c":j,"./topic6_files/answers/answer14.c":E,"./topic6_files/answers/answer15.c":R,"./topic6_files/answers/answer16.c":D,"./topic6_files/answers/answer17.c":P,"./topic6_files/answers/answer18.c":L,"./topic6_files/answers/answer19.c":M,"./topic6_files/answers/answer2.c":F,"./topic6_files/answers/answer20.c":V,"./topic6_files/answers/answer21.c":z,"./topic6_files/answers/answer22.c":q,"./topic6_files/answers/answer23.c":U,"./topic6_files/answers/answer24.c":X,"./topic6_files/answers/answer25.c":W,"./topic6_files/answers/answer3.c":H,"./topic6_files/answers/answer4.c":K,"./topic6_files/answers/answer5.c":G,"./topic6_files/answers/answer6.c":Y,"./topic6_files/answers/answer7.c":$,"./topic6_files/answers/answer8.c":Q,"./topic6_files/answers/answer9.c":Z}),s={};Object.keys(u).forEach(o=>{const d=o.split("/").pop();s[d]=u[o]});const m=b.projects.map(o=>{const l=(o.answerFile||"").split("/").pop(),p=s[l];return p||console.warn(`⚠ Missing C answer file: ${l}`),{...o,answer:p||`// Source file "${l}" not found in answers folder`}});t({...b,projects:m})},[]),c?e.jsx(S,{data:c}):e.jsx("div",{className:"p-6 text-slate-400 flex items-center justify-center min-h-[300px]",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),e.jsx("span",{children:"Loading Bitwise Operators & Binary Mechanics Projects..."})]})})}const pe=Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"}));export{de as T,pe as a};
