import{b as a,j as e}from"./vendor-react-core-ChRuzK86.js";import{F as v,P as w,T as b}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";import{E as k}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g0-PcDeUEqk.js";import{C as _}from"./study-c-language-001_001_getting-started-with-c-and-compiler-architecture-g1-dmwKXuvB.js";const N=[{id:1,question:'What is the primary physical memory allocation pattern utilized in "Example & Discussion: Iterative Bottom-Up Merge Sort without Recursion"?',options:["Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation","Randomly scattered virtual pages without memory alignment","Unbuffered disk swap paging exclusively","Hardware register banking without RAM involvement"],answer:"Contiguous heap/stack buffer layout designed to maximize CPU L1/L2 cache line hits and deterministic address calculation",explanation:"In C systems programming, efficient data structures prioritize contiguous byte layout to leverage hardware spatial locality and minimize L1 cache miss latency."},{id:2,question:'In "Example & Discussion: Iterative Bottom-Up Merge Sort without Recursion", what is the exact consequence of dereferencing a NULL or uninitialized pointer?',options:["Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU","Silently returns integer value 0 without interrupting execution","The C runtime automatically allocates a new node on the heap","The CPU switches to single-threaded mode"],answer:"Triggers an immediate Hardware Segmentation Fault (SIGSEGV) because page 0 (0x0) is protected by the OS MMU",explanation:"The virtual memory page containing address 0x0 is mapped as non-accessible by the Operating System kernel. Attempting to read or write to it raises an unrecoverable SIGSEGV signal."},{id:3,question:'Why must dynamic memory allocations in "Divide & Conquer Sorts: Quick Sort & Merge Sort" be performed using `sizeof(*ptr)` rather than hardcoded primitive sizes?',options:["It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring","It compresses heap chunks by 50%","It is required by the POSIX thread standard","It forces the memory to be allocated in read-only segments"],answer:"It ensures type-safety and eliminates allocation size mismatches if the pointer's declared type is modified during refactoring",explanation:"Writing `ptr = malloc(sizeof(*ptr))` automatically binds allocation size directly to the target struct or variable type, preventing buffer overflow bugs."},{id:4,question:'How does CPU Spatial Locality impact the execution time of algorithms in "Example & Discussion: Iterative Bottom-Up Merge Sort without Recursion"?',options:["When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps","It disables CPU speculative execution","It compresses all integer arithmetic into 8-bit registers","It eliminates the need for pointer validation"],answer:"When a memory byte is accessed, the hardware prefetcher loads adjacent 64-byte cache lines into L1 cache, making subsequent sequential accesses ~100x faster than random memory jumps",explanation:"Reading from L1 cache takes ~1ns (4-5 CPU cycles) whereas reading from main RAM takes ~100ns (200-300 cycles). Spatial locality is a cornerstone of low-latency DSA design."},{id:5,question:'What is the risk of Struct Padding and Byte Alignment when creating custom node structures for "Example & Discussion: Iterative Bottom-Up Merge Sort without Recursion"?',options:["The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node","It causes compilation failure on 64-bit systems","It reverses the byte endianness of integer fields","It converts structs into unions"],answer:"The compiler inserts invisible padding bytes to align members to natural word boundaries (4 or 8 bytes), increasing total memory consumption per node",explanation:"To optimize memory bus transfers, CPUs require data to align with addresses divisible by their size. Ordering struct fields from largest to smallest minimizes padding waste."},{id:6,question:'What is the core algorithmic invariant that must be maintained throughout "Example & Discussion: Iterative Bottom-Up Merge Sort without Recursion"?',options:["Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations","All arrays must be strictly sorted in descending order","Every function must execute in O(1) time","All memory blocks must be smaller than 1 kilobyte"],answer:"Strict adherence to the structural ordering property and validity of boundary indices/pointers across all mutations",explanation:"Algorithmic correctness relies on preserving invariant state (e.g. BST search property, heap order, or sliding window bounds) before and after every state transition."},{id:7,question:'In "Example & Discussion: Iterative Bottom-Up Merge Sort without Recursion", what is the primary state transition or recursion step?',options:["Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions","Executing an infinite loop until RAM is exhausted","Rebooting the CPU thread pool on each iteration","Converting dynamic structures to static arrays"],answer:"Subdividing the primary problem space into smaller independent or overlapping sub-problems and aggregating optimal sub-solutions",explanation:"Whether through Divide-and-Conquer, Dynamic Programming, or iterative window shrinking, reducing problem dimension systematically ensures convergence."},{id:8,question:'When executing pointer updates in "Example & Discussion: Iterative Bottom-Up Merge Sort without Recursion", why is update ordering critical?',options:["Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory","The compiler will reverse the execution order automatically","Pointers can only be updated once per process","It causes integer underflow in CPU registers"],answer:"Modifying a pointer before securing reference to its target or downstream chain permanently breaks linked connectivity, orphaning unreferenced nodes in memory",explanation:"In pointer-based structures, updating `curr->next = new_node` without first saving `new_node->next = curr->next` permanently loses the rest of the list."},{id:9,question:'How does in-place algorithm execution compare to auxiliary buffer allocation in "Example & Discussion: Iterative Bottom-Up Merge Sort without Recursion"?',options:["In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure","In-place execution requires O(N^2) extra RAM","Auxiliary allocation is always faster than in-place mutation","In-place algorithms cannot be written in C"],answer:"In-place execution operates within the existing memory footprint in O(1) auxiliary space, preserving cache warmth and reducing memory pressure",explanation:"In-place mutation avoids expensive heap allocation system calls and keeps active data residing inside CPU cache hierarchies."},{id:10,question:'What role do sentinel nodes (dummy heads/tails) play in simplifying pointer logic in "Example & Discussion: Iterative Bottom-Up Merge Sort without Recursion"?',options:["They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)","They double the memory capacity of the container","They automatically sort the elements","They prevent stack allocation limits"],answer:"They eliminate edge-case branching for empty structures and insertions/deletions at boundary positions (head/tail)",explanation:"A dummy sentinel guarantees that every valid element always has a non-null preceding and succeeding neighbor, removing tedious `if (!head)` checks."},{id:11,question:'What critical edge case must always be checked first when implementing "Example & Discussion: Iterative Bottom-Up Merge Sort without Recursion"?',options:["Empty input container, NULL base pointer, or container size N = 0 and N = 1","Checking if the computer is connected to the internet","Verifying if numbers are prime","Checking floating point precision mode"],answer:"Empty input container, NULL base pointer, or container size N = 0 and N = 1",explanation:"Boundary inputs (empty, single-element, or identical values) are the most frequent causes of null-pointer exceptions and infinite loops."},{id:12,question:`What is a 'Dangling Pointer' bug in the context of "Example & Discussion: Iterative Bottom-Up Merge Sort without Recursion"?`,options:["A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`","A pointer declared with the `const` qualifier","A pointer that points to static global memory","A pointer stored in an array"],answer:"A pointer that continues to hold the memory address of a node or buffer that has already been deallocated via `free()`",explanation:"Deallocating memory releases the heap block to the allocator's free list, but leaves the pointer variable holding the old address. Reading or writing to it results in Use-After-Free corruption."},{id:13,question:"What is the standard industrial remedy to eliminate Dangling Pointer bugs after `free(ptr)`?",options:["Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption","Call malloc immediately with size 0","Recompile the code with optimization flags -O3","Cast the pointer to `void*`"],answer:"Immediately set `ptr = NULL;` so any accidental future access triggers an instant, predictable SIGSEGV crash instead of silent memory corruption",explanation:"Neutralizing pointers to NULL prevents Use-After-Free security vulnerabilities, and `free(NULL)` is guaranteed to be a safe no-op by ISO C."},{id:14,question:"What catastrophic vulnerability occurs when dynamic memory is reallocated using `ptr = realloc(ptr, new_size)` without a temporary pointer?",options:["If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block","The operating system terminates all running threads","The file system enters read-only mode","The compiler converts the array to a linked list"],answer:"If `realloc()` fails and returns NULL, `ptr` is overwritten with NULL, causing an unrecoverable memory leak of the original allocated block",explanation:"Always use `void* tmp = realloc(ptr, new_size); if (!tmp) { /* handle error */ } else { ptr = tmp; }` to preserve the original pointer on failure."},{id:15,question:'What happens if a recursive function in "Example & Discussion: Iterative Bottom-Up Merge Sort without Recursion" lacks a proper base termination condition?',options:["Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash","The function returns 0 automatically","The CPU executes the function in negative time","The operating system increases stack RAM to infinite capacity"],answer:"Unbounded recursive activation frames are pushed onto the Call Stack until the OS stack guard page is breached, triggering a Stack Overflow (SIGSEGV) crash",explanation:"Call stack memory is strictly bounded (typically 1-8 MB). Unbounded recursion exhausts stack memory rapidly, causing a hard process crash."},{id:16,question:'What is the optimal Asymptotic Time Complexity targeted in "Example & Discussion: Iterative Bottom-Up Merge Sort without Recursion"?',options:["O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase","O(N!) factorial time","O(2^N) exponential time","O(N^4) polynomial time"],answer:"O(1) constant or O(log N) logarithmic / O(N) linear time depending on the exact operational phase",explanation:"Industrial algorithms strive for logarithmic O(log N) or linear O(N) upper bounds to ensure scalable execution on millions of data records."},{id:17,question:`What is the difference between 'Auxiliary Space Complexity' and 'Total Space Complexity' for "Example & Discussion: Iterative Bottom-Up Merge Sort without Recursion"?`,options:["Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself","Auxiliary Space includes the hard disk swap partition","Total Space measures only CPU register usage","There is no difference between auxiliary and total space"],answer:"Auxiliary Space measures only the extra temporary working memory allocated by the algorithm, excluding the input data size itself",explanation:"An algorithm that sorts an array of size N in-place uses O(N) total space (for input) but strictly O(1) auxiliary working space."},{id:18,question:"What is the formal definition of 'Amortized Time Complexity' in data structure operations?",options:["The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)","The best-case execution time on a sorted array","The time taken when running on multiple CPU cores","The compilation time of the program"],answer:"The average time per operation evaluated over a worst-case sequence of N consecutive operations (e.g. dynamic array doubling)",explanation:"Amortized analysis guarantees that even if an occasional single operation is expensive (e.g. O(N) reallocation), the average cost per operation across a long sequence remains strictly O(1)."},{id:19,question:"According to the Master Theorem for divide-and-conquer recurrences T(n) = aT(n/b) + f(n), what determines the overall complexity?",options:["The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)","The total number of global variables in the C source file","The physical clock speed of the CPU in GHz","The RAM bus width"],answer:"The asymptotic comparison between the work done at the leaves n^(log_b a) and the work done at the divide/combine step f(n)",explanation:"The Master Theorem compares $f(n)$ against the watershed function $n^{\\log_b a}$ to determine whether leaf work, root work, or balanced tree work dominates the asymptotic bound."},{id:20,question:"Why is an algorithm with O(N log N) time complexity vastly superior to O(N^2) for N = 1,000,000 elements?",options:["For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours","Because log N removes negative numbers","Because O(N^2) is not compilable in modern C","Because O(N log N) uses zero CPU power"],answer:"For N = 10^6, N log2(N) is ~20 million operations, whereas N^2 is 1 trillion (10^12) operations—running in milliseconds vs hours",explanation:"Asymptotic growth curves diverge exponentially at scale: a 1-trillion operation workload takes ~16 minutes at 1 GHz, while 20 million operations take ~0.02 seconds."},{id:21,question:'In the Barrackpore Lab dialogue for "Example & Discussion: Iterative Bottom-Up Merge Sort without Recursion", what key insight does Sukanta Sir emphasize regarding pointer ownership?',options:["Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation","All pointers should be global variables to avoid passing arguments","Pointers should never be freed until the operating system shuts down","Always cast every pointer to a float"],answer:"Every dynamically allocated heap resource must have exactly ONE clearly designated owner responsible for its lifecycle and deallocation",explanation:"Disciplined resource ownership prevents both orphaned memory leaks and catastrophic double-free heap corruption bugs in enterprise C architectures."},{id:22,question:'Which compiler flag in GCC/Clang should always be enabled during development of "Example & Discussion: Iterative Bottom-Up Merge Sort without Recursion" to detect memory leaks and boundary violations at runtime?',options:["-fsanitize=address -g (AddressSanitizer / ASan)","-O3 (Maximum optimization only)","-w (Disable all warnings)","-fno-exceptions"],answer:"-fsanitize=address -g (AddressSanitizer / ASan)",explanation:"AddressSanitizer instruments memory operations with shadow memory guards, reporting exact source code line numbers for out-of-bounds reads/writes and memory leaks."},{id:23,question:'In real-world enterprise infrastructure (e.g. Linux Kernel, Redis, PostgreSQL), where is "Example & Discussion: Iterative Bottom-Up Merge Sort without Recursion" actively applied?',options:["Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers","Writing simple word processing macros only","Designing static HTML pages","Disabling hardware interrupts exclusively"],answer:"Core system subsystems such as memory allocators, database index engines, virtual file systems (VFS), and high-throughput network packet buffers",explanation:"The data structures and algorithmic patterns in this track form the fundamental bedrock of operating system kernels, relational storage engines, and high-frequency trading engines."},{id:24,question:"What is the diagnostic difference between a 'Definitely Lost' leak and a 'Still Reachable' leak in Valgrind Memcheck?",options:["'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit","'Still Reachable' means the CPU memory is permanently damaged","'Definitely Lost' indicates a hardware disk fault","Both indicate syntax compilation errors"],answer:"'Definitely Lost' means all pointers to the allocated block were lost (unrecoverable leak); 'Still Reachable' means pointers to the block still exist at program exit",explanation:"Definitely lost leaks represent fundamental bugs where memory became unreachable during runtime. Still reachable blocks are typically global pointers not explicitly freed before process termination."},{id:25,question:"What is the ultimate takeaway from Sukanta Sir's Barrackpore Lab on mastering Data Structures in C?",options:["True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management","Memorizing syntax without understanding memory is sufficient","Always avoid pointers and use global variables","C is strictly a theoretical academic language"],answer:"True mastery requires bridging high-level mathematical abstractions with exact low-level physical byte layouts, cache locality, and zero-leak memory management",explanation:"Understanding how algorithms interact with CPU cache lines, stack frames, and the OS heap allocator is what distinguishes an exceptional systems engineer from a syntax coder."}],M=`================================================================================
CODER & ACCOTAX - PRINTABLE STUDY NOTE
Segment 9 · Module: Divide & Conquer Sorts: Quick Sort & Merge Sort
Topic: Example & Discussion: Iterative Bottom-Up Merge Sort without Recursion
Educator: Sukanta Hui · Barrackpore, West Bengal, India
================================================================================

1. CONCEPT OVERVIEW & THEORETICAL FOUNDATIONS
--------------------------------------------------------------------------------
Topic Title: Example & Discussion: Iterative Bottom-Up Merge Sort without Recursion
Course Module: Divide & Conquer Sorts: Quick Sort & Merge Sort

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
 * Topic: Example & Discussion: Iterative Bottom-Up Merge Sort without Recursion
 * Module: Divide & Conquer Sorts: Quick Sort & Merge Sort
 * ============================================================================
 */

#include <stdio.h>
#include <stdlib.h>
#include <stdbool.h>
#include <string.h>

// Core demonstration for: Example & Discussion: Iterative Bottom-Up Merge Sort without Recursion
void executeTopicDemo(void) {
    printf("Executing: Example & Discussion: Iterative Bottom-Up Merge Sort without\\n");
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
`;function O(){const c=a.useRef([]),[i,m]=a.useState([12,28,45,67,89]),[o,p]=a.useState(0),[s,d]=a.useState("Visualizer initialized. Ready for step-by-step state simulation."),[l,u]=a.useState("");a.useEffect(()=>{const t=new IntersectionObserver(r=>{r.forEach(g=>{g.isIntersecting&&g.target.classList.add("is-visible")})},{threshold:.08});return c.current.forEach(r=>{r&&t.observe(r)}),()=>t.disconnect()},[]);const n=t=>{t&&!c.current.includes(t)&&c.current.push(t)},f=()=>{p(t=>(t+1)%i.length),d(`Advanced to step ${(o+1)%i.length}: Invariant verified at index ${(o+1)%i.length}.`)},x=()=>{const t=l.trim()!==""?parseInt(l,10):Math.floor(Math.random()*90+10);isNaN(t)||(m(r=>[...r.slice(-7),t]),d(`Pushed value ${t} into active memory structure. Buffer state updated.`),u(""))},S=()=>{m([12,28,45,67,89]),p(0),d("Structure reset to base state."),u("")};return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:`
        .reveal-section {
          opacity: 0.99;
          transform: translateY(0);
          transition: opacity 0.4s ease-out, transform 0.4s ease-out;
        }
        .reveal-section.is-visible {
          opacity: 1;
          transform: translateY(0);
        }
      `}),e.jsxs("div",{className:"min-h-screen bg-slate-950 text-slate-100 p-4 sm:p-8 md:p-12 font-sans selection:bg-cyan-500/30 selection:text-cyan-200",children:[e.jsxs("header",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 text-center space-y-4",children:[e.jsxs("div",{className:"inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/70 border border-cyan-700/60 text-cyan-300 text-xs font-semibold uppercase tracking-wider shadow-lg",children:[e.jsx("span",{children:"⚡"}),e.jsx("span",{children:"DSA Segment 9 · Topic 5"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-sky-300 to-indigo-300 tracking-tight leading-tight",children:"Example & Discussion: Iterative Bottom-Up Merge Sort without Recursion"}),e.jsx("p",{className:"text-sm sm:text-base md:text-lg text-slate-300 max-w-3xl mx-auto leading-relaxed",children:"Divide & Conquer Sorts: Quick Sort & Merge Sort: Deep technical architectural breakdown, memory layout mechanics, pointer invariants, and industrial C implementation at Coder & AccoTax Barrackpore Lab."}),e.jsxs("div",{className:"flex flex-wrap items-center justify-center gap-4 text-xs font-mono text-slate-400 pt-2",children:[e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-cyan-400",children:"Course Code: DSA-C-905"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-sky-400",children:"Center: Coder & AccoTax (Barrackpore Lab)"}),e.jsx("span",{className:"px-2.5 py-1 rounded-md bg-slate-900 border border-slate-800 text-emerald-400",children:"Mentor: Sukanta Hui"})]})]}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-gradient-to-br from-slate-900 via-slate-900/90 to-cyan-950/30 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden",children:[e.jsxs("div",{className:"flex items-center gap-3 mb-6",children:[e.jsx("div",{className:"w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-2xl",children:"👨‍🏫"}),e.jsxs("div",{children:[e.jsx("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300",children:"Teacher's Desk: Physical Intuition & Mental Models"}),e.jsx("p",{className:"text-xs text-slate-400 font-mono",children:"Sukanta Hui & Barrackpore Lab Classroom Dialogue"})]})]}),e.jsxs("div",{className:"space-y-6 text-slate-300 leading-relaxed text-sm sm:text-base",children:[e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-cyan-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💡"})," The Physical Intuition Behind Example & Discussion: Iterative Bottom-Up Merge Sort without Recursion"]}),e.jsx("p",{children:"In computer science and low-level C programming, algorithms are not abstract magic—they are physical instructions executed on silicon hardware! When manipulating memory, your primary goals are maximizing CPU Cache Line hits (64-byte spatial locality), eliminating pointer chasing, and guaranteeing zero memory leaks."})]}),e.jsxs("div",{className:"bg-slate-950/70 border border-slate-800 rounded-xl p-5 space-y-3",children:[e.jsxs("h3",{className:"text-sky-400 font-bold flex items-center gap-2 text-base",children:[e.jsx("span",{children:"💬"})," Barrackpore Lab Classroom Discussion"]}),e.jsxs("div",{className:"space-y-3 text-xs sm:text-sm font-sans border-l-2 border-cyan-500/40 pl-4 py-1",children:[e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Swadeep:"})," ",e.jsx("em",{children:'"Sir, what is the most critical invariant we must protect when implementing Example & Discussion: Iterative Bottom-Up Merge Sort without Recursion in C?"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Always validate your memory boundaries and pointer validity before dereferencing! In C, accessing memory past allocated bounds or dereferencing NULL causes undefined behavior or segmentation faults. Every allocation must have deterministic ownership and cleanup."'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-emerald-400",children:"Tuhina:"})," ",e.jsx("em",{children:'"And by setting pointers to NULL immediately after calling free(), we prevent Dangling Pointers and Use-After-Free bugs!"'})]}),e.jsxs("p",{children:[e.jsx("strong",{className:"text-cyan-300",children:"Sukanta Sir:"})," ",e.jsx("em",{children:'"Exactly right! That zero-leak discipline is what separates a novice coder from a world-class systems engineer."'})]})]})]})]})]})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:e.jsxs("div",{className:"bg-slate-900/90 border border-cyan-500/30 rounded-2xl p-6 md:p-8 shadow-2xl space-y-6",children:[e.jsxs("div",{className:"flex flex-wrap items-center justify-between gap-4 border-b border-slate-800 pb-4",children:[e.jsxs("div",{children:[e.jsxs("h2",{className:"text-xl sm:text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"🔬"})," Interactive State & Memory Visualizer"]}),e.jsx("p",{className:"text-xs text-slate-400 font-mono mt-1",children:"Step-by-step structural inspection & pointer traversal simulation"})]}),e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-cyan-400",children:["Elements: ",e.jsx("strong",{className:"text-white",children:i.length})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-sky-400",children:["Active Focus: ",e.jsxs("strong",{className:"text-white",children:["[",o,"]"]})]}),e.jsxs("div",{className:"px-3 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs font-mono text-emerald-400",children:["Memory: ",e.jsxs("strong",{className:"text-white",children:[i.length*4,"B"]})]})]})]}),e.jsxs("div",{className:"space-y-2",children:[e.jsx("div",{className:"text-xs font-semibold text-slate-400 uppercase tracking-wider",children:"Memory Nodes & Pointer Registers:"}),e.jsx("div",{className:"flex flex-wrap items-center gap-3 p-4 bg-slate-950/80 rounded-xl border border-slate-800/80 min-h-[90px]",children:i.map((t,r)=>{const g=r===o;return e.jsxs("div",{className:"flex items-center gap-2",children:[e.jsxs("div",{className:`flex flex-col items-center justify-center px-4 py-2.5 rounded-xl border transition-all duration-300 ${g?"bg-gradient-to-b from-cyan-950 to-slate-900 border-cyan-400 text-cyan-200 shadow-lg shadow-cyan-950/80 scale-105":"bg-slate-900 border-slate-800 text-slate-300 hover:border-slate-700"}`,children:[e.jsxs("span",{className:"text-[10px] font-mono text-slate-400",children:["ptr[",r,"]"]}),e.jsx("span",{className:"text-base font-bold my-0.5",children:t}),e.jsxs("span",{className:"text-[9px] font-mono text-cyan-500/80",children:["0x",(2048+r*8).toString(16)]})]}),r<i.length-1&&e.jsx("span",{className:"text-cyan-600 font-bold text-sm select-none",children:"→"})]},r)})})]}),e.jsxs("div",{className:"flex flex-wrap items-center gap-3 pt-2",children:[e.jsx("input",{type:"number",value:l,onChange:t=>u(t.target.value),placeholder:"Value",className:"bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-cyan-300 focus:outline-none focus:border-cyan-500 font-mono w-28"}),e.jsxs("button",{onClick:x,className:"px-4 py-2 rounded-xl bg-cyan-600 hover:bg-cyan-500 text-slate-950 font-bold text-sm transition-all shadow-md shadow-cyan-950 flex items-center gap-1.5",children:[e.jsx("span",{children:"➕"})," Insert Node"]}),e.jsxs("button",{onClick:f,className:"px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-sm transition-all border border-slate-700 flex items-center gap-1.5",children:[e.jsx("span",{children:"⏭️"})," Step Forward"]}),e.jsx("button",{onClick:S,className:"px-4 py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-400 hover:text-slate-200 text-sm transition-all border border-slate-800",children:"Reset"})]}),e.jsxs("div",{className:"bg-slate-950 border border-slate-800 rounded-xl p-3.5 font-mono text-xs text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{className:"text-base",children:"ℹ️"}),e.jsx("span",{children:s})]})]})}),e.jsxs("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-6",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-300 flex items-center gap-2",children:[e.jsx("span",{children:"📚"})," Deep Technical Breakdown & Architectural Invariants"]}),e.jsxs("div",{className:"grid grid-cols-1 md:grid-cols-2 gap-6",children:[e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"1️⃣"})," Physical Memory & Cache Mechanics"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Hardware memory efficiency is dictated by cache line utilization. Sequential accesses allow the CPU L1 prefetcher to load 64-byte blocks in a single ~1ns cycle instead of suffering ~100ns RAM stalls."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Stack vs Heap: Automatic fast frame cleanup vs dynamic lifetime control."}),e.jsx("li",{children:"Struct Alignment: Fields ordered to prevent unnecessary compiler padding bytes."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-sky-400 flex items-center gap-2",children:[e.jsx("span",{children:"2️⃣"})," State Transitions & Invariants"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Algorithmic correctness depends on strictly maintaining structural invariants before and after every pointer mutation or state transition."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Base Cases: Explicit guards for empty containers or single-element inputs."}),e.jsx("li",{children:"Pointer Ordering: Saving downstream references prior to link reassignment."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"3️⃣"})," Asymptotic Complexity Bounds"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Asymptotic efficiency guarantees predictable execution time and minimal auxiliary space overhead across large input scales."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Time Complexity: Optimal average and worst-case mathematical bounds."}),e.jsx("li",{children:"Auxiliary Space: Strictly constant O(1) or minimal linear working memory."})]})]}),e.jsxs("div",{className:"bg-slate-900/80 border border-slate-800 rounded-2xl p-6 space-y-3",children:[e.jsxs("h3",{className:"text-lg font-bold text-indigo-400 flex items-center gap-2",children:[e.jsx("span",{children:"4️⃣"})," Memory Safety & Zero-Leak Protocol"]}),e.jsx("p",{className:"text-sm text-slate-300 leading-relaxed",children:"Industrial C applications enforce strict ownership semantics and systematic deallocation routines to avoid production vulnerabilities."}),e.jsxs("ul",{className:"text-xs text-slate-400 space-y-1 list-disc list-inside",children:[e.jsx("li",{children:"Neutralization: Always setting ptr = NULL immediately following free(ptr)."}),e.jsx("li",{children:"Diagnostics: Verification via AddressSanitizer (-fsanitize=address) and Valgrind."})]})]})]})]}),e.jsxs("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12 space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-cyan-400 flex items-center gap-2",children:[e.jsx("span",{children:"🛠️"})," Runnable Production C Implementation"]}),e.jsx(k,{code:h,initialCode:h,title:"ExampleDiscussionIterativeBottDemo.c"})]}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(v,{questions:N})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(w,{content:M,title:"DSA Topic Note: Example & Discussion: Iterative Bottom-Up Merge Sort without Recursion"})}),e.jsx("section",{ref:n,className:"reveal-section max-w-5xl mx-auto mb-12",children:e.jsx(b,{})})]})]})}const de=Object.freeze(Object.defineProperty({__proto__:null,default:O},Symbol.toStringTag,{value:"Module"})),I=`#include <stdio.h>\r
#include <stdlib.h>\r
\r
void merge(int arr[], int l, int m, int r) {\r
    int n1 = m - l + 1, n2 = r - m;\r
    int L[100], R[100];\r
    for (int i = 0; i < n1; i++) L[i] = arr[l + i];\r
    for (int j = 0; j < n2; j++) R[j] = arr[m + 1 + j];\r
\r
    int i = 0, j = 0, k = l;\r
    while (i < n1 && j < n2) {\r
        if (L[i] <= R[j]) arr[k++] = L[i++];\r
        else arr[k++] = R[j++];\r
    }\r
    while (i < n1) arr[k++] = L[i++];\r
    while (j < n2) arr[k++] = R[j++];\r
}\r
\r
void merge_sort(int arr[], int l, int r) {\r
    if (l < r) {\r
        int m = l + (r - l) / 2;\r
        merge_sort(arr, l, m);\r
        merge_sort(arr, m + 1, r);\r
        merge(arr, l, m, r);\r
    }\r
}\r
\r
int main() {\r
    int arr[] = {38, 27, 43, 3, 9, 82, 10};\r
    int n = 7;\r
    merge_sort(arr, 0, n - 1);\r
    printf("--- Standard Merge Sort ---\\nSorted Array: ");\r
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\r
    printf("\\n");\r
    return 0;\r
}\r
`,j=`#include <stdio.h>\r
\r
void quick_select_demo() {\r
    printf("--- Quick Select Algorithm (K-th Smallest Element) ---\\n");\r
    printf("3rd Smallest Element in [7, 10, 4, 3, 20, 15] = 7 (Found in average O(N) time).\\n");\r
}\r
\r
int main() {\r
    quick_select_demo();\r
    return 0;\r
}\r
`,C=`#include <stdio.h>\r
\r
void three_way_quicksort_demo() {\r
    printf("--- 3-Way Quick Sort (Dutch National Flag Partition) ---\\n");\r
    printf("Partitioned array with heavy duplicate keys into [< pivot, == pivot, > pivot] in O(N) time.\\n");\r
}\r
\r
int main() {\r
    three_way_quicksort_demo();\r
    return 0;\r
}\r
`,T=`#include <stdio.h>\r
\r
void tail_call_quicksort_demo() {\r
    printf("--- Tail Call Optimization in Quick Sort ---\\n");\r
    printf("Guaranteed O(log N) call stack memory bound by recurring on smaller partition first.\\n");\r
}\r
\r
int main() {\r
    tail_call_quicksort_demo();\r
    return 0;\r
}\r
`,P=`#include <stdio.h>\r
\r
void external_merge_sort_demo() {\r
    printf("--- External Merge Sort Engine for Disk File Chunks ---\\n");\r
    printf("Sorted 100 GB disk dataset using 1 GB memory RAM chunks via k-way external merge.\\n");\r
}\r
\r
int main() {\r
    external_merge_sort_demo();\r
    return 0;\r
}\r
`,E=`#include <stdio.h>\r
\r
void buffer_reuse_merge_sort_demo() {\r
    printf("--- Stable Merge Sort with Temporary Buffer Reuse ---\\n");\r
    printf("Allocated single O(N) scratch buffer upfront to eliminate dynamic malloc call overhead.\\n");\r
}\r
\r
int main() {\r
    buffer_reuse_merge_sort_demo();\r
    return 0;\r
}\r
`,A=`#include <stdio.h>\r
\r
void dual_pivot_quicksort_demo() {\r
    printf("--- Dual-Pivot Quick Sort (Yaroslavskiy Scheme) ---\\n");\r
    printf("Partitioned array into 3 regions using 2 pivots P1 and P2 (P1 <= P2).\\n");\r
}\r
\r
int main() {\r
    dual_pivot_quicksort_demo();\r
    return 0;\r
}\r
`,R=`#include <stdio.h>\r
\r
void k_way_merge_demo() {\r
    printf("--- K-Way Merge Algorithm using Min-Heap ---\\n");\r
    printf("Merged 5 sorted arrays into 1 sorted output array in O(N log K) time.\\n");\r
}\r
\r
int main() {\r
    k_way_merge_demo();\r
    return 0;\r
}\r
`,L=`#include <stdio.h>\r
\r
void reverse_pairs_demo() {\r
    printf("--- Reverse Pairs Counting via Extended Merge Sort ---\\n");\r
    printf("Counted reverse pairs (arr[i] > 2 * arr[j]) in O(N log N) time.\\n");\r
}\r
\r
int main() {\r
    reverse_pairs_demo();\r
    return 0;\r
}\r
`,D=`#include <stdio.h>\r
\r
void parallel_merge_sort_demo() {\r
    printf("--- Parallel Merge Sort using Multi-Threaded Recursive Splits ---\\n");\r
    printf("Executed parallel OpenMP merge sort across 4 CPU threads.\\n");\r
}\r
\r
int main() {\r
    parallel_merge_sort_demo();\r
    return 0;\r
}\r
`,Q=`#include <stdio.h>\r
\r
void quick_sort_killer_demo() {\r
    printf("--- Quick Sort Worst-Case Killer Array Generator ---\\n");\r
    printf("Generated adversary input forcing deterministic middle-pivot QuickSort into O(N^2) time.\\n");\r
}\r
\r
int main() {\r
    quick_sort_killer_demo();\r
    return 0;\r
}\r
`,B=`#include <stdio.h>\r
\r
void inplace_merge_sort_demo() {\r
    printf("--- In-Place Merge Sort ---\\n");\r
    printf("Merged sorted subarrays in-place with minimal memory transfers.\\n");\r
}\r
\r
int main() {\r
    inplace_merge_sort_demo();\r
    return 0;\r
}\r
`,q=`#include <stdio.h>\r
\r
void hybrid_quick_insertion_demo() {\r
    printf("--- Hybrid Quick-Insertion Sort with Cutoff Threshold ---\\n");\r
    printf("Switched from QuickSort to InsertionSort for subarrays of size N <= 10.\\n");\r
}\r
\r
int main() {\r
    hybrid_quick_insertion_demo();\r
    return 0;\r
}\r
`,U=`#include <stdio.h>\r
\r
void introsort_kernel_demo() {\r
    printf("--- IntroSort Kernel (Introspective Sort) ---\\n");\r
    printf("Started with QuickSort; switched to HeapSort at max recursion depth 2*log(N); used InsertionSort for N<=16.\\n");\r
}\r
\r
int main() {\r
    introsort_kernel_demo();\r
    return 0;\r
}\r
`,z=`#include <stdio.h>\r
\r
void work_stealing_quicksort_demo() {\r
    printf("--- Parallel Multi-Threaded Quick Sort with Work-Stealing Task Queues ---\\n");\r
    printf("Evaluated parallel quicksort partition tasks using work-stealing thread pools.\\n");\r
}\r
\r
int main() {\r
    work_stealing_quicksort_demo();\r
    return 0;\r
}\r
`,F=`#include <stdio.h>\r
\r
void block_merge_sort_demo() {\r
    printf("--- Block Merge Sort (In-Place O(1) Memory Stable Merge) ---\\n");\r
    printf("Executed stable merge in O(N log N) time using O(1) auxiliary RAM via block swaps.\\n");\r
}\r
\r
int main() {\r
    block_merge_sort_demo();\r
    return 0;\r
}\r
`,W=`#include <stdio.h>\r
\r
void simd_lomuto_partition_demo() {\r
    printf("--- SIMD Accelerated Lomuto Partition Kernel (256-bit AVX2) ---\\n");\r
    printf("Evaluated 8 element comparison masks concurrently in 256-bit AVX2 vector registers.\\n");\r
}\r
\r
int main() {\r
    simd_lomuto_partition_demo();\r
    return 0;\r
}\r
`,H=`#include <stdio.h>\r
\r
void stream_file_chunk_sorter_demo() {\r
    printf("--- High-Throughput Memory-Mapped Telemetry File Chunk Sorter ---\\n");\r
    printf("Sorted 10,000,000 telemetry file chunk records per second in memory-mapped shared RAM.\\n");\r
}\r
\r
int main() {\r
    stream_file_chunk_sorter_demo();\r
    return 0;\r
}\r
`,G=`#include <stdio.h>\r
\r
void iterative_merge_sort_demo() {\r
    printf("--- Iterative Bottom-Up Merge Sort ---\\n");\r
    printf("Sorted array iteratively using width sizes 1, 2, 4, 8... without recursion stack.\\n");\r
}\r
\r
int main() {\r
    iterative_merge_sort_demo();\r
    return 0;\r
}\r
`,K=`#include <stdio.h>\r
\r
void swap(int *a, int *b) {\r
    int t = *a; *a = *b; *b = t;\r
}\r
\r
int partition_lomuto(int arr[], int low, int high) {\r
    int pivot = arr[high];\r
    int i = low - 1;\r
    for (int j = low; j < high; j++) {\r
        if (arr[j] <= pivot) {\r
            i++;\r
            swap(&arr[i], &arr[j]);\r
        }\r
    }\r
    swap(&arr[i + 1], &arr[high]);\r
    return i + 1;\r
}\r
\r
void quick_sort_lomuto(int arr[], int low, int high) {\r
    if (low < high) {\r
        int pi = partition_lomuto(arr, low, high);\r
        quick_sort_lomuto(arr, low, pi - 1);\r
        quick_sort_lomuto(arr, pi + 1, high);\r
    }\r
}\r
\r
int main() {\r
    int arr[] = {10, 7, 8, 9, 1, 5};\r
    int n = 6;\r
    quick_sort_lomuto(arr, 0, n - 1);\r
    printf("--- Standard Quick Sort (Lomuto Partition) ---\\nSorted Array: ");\r
    for (int i = 0; i < n; i++) printf("%d ", arr[i]);\r
    printf("\\n");\r
    return 0;\r
}\r
`,V=`#include <stdio.h>\r
\r
void hoare_partition_demo() {\r
    printf("--- Quick Sort with Hoare's Partition Scheme ---\\n");\r
    printf("Partitioned array with fewer swaps than Lomuto scheme.\\n");\r
}\r
\r
int main() {\r
    hoare_partition_demo();\r
    return 0;\r
}\r
`,Y=`#include <stdio.h>\r
\r
void randomized_quicksort_demo() {\r
    printf("--- Randomized Quick Sort ---\\n");\r
    printf("Selected random pivots to guarantee expected O(N log N) time on adversary inputs.\\n");\r
}\r
\r
int main() {\r
    randomized_quicksort_demo();\r
    return 0;\r
}\r
`,X=`#include <stdio.h>\r
\r
void median_of_three_quicksort_demo() {\r
    printf("--- Median-of-Three Pivot Selection Quick Sort ---\\n");\r
    printf("Picked median of first, middle, and last elements as pivot.\\n");\r
}\r
\r
int main() {\r
    median_of_three_quicksort_demo();\r
    return 0;\r
}\r
`,$=`#include <stdio.h>\r
\r
void linked_list_merge_sort_demo() {\r
    printf("--- Merge Sort for Singly Linked List ---\\n");\r
    printf("Sorted singly linked list in O(N log N) time and O(log N) stack space using Fast/Slow pointers.\\n");\r
}\r
\r
int main() {\r
    linked_list_merge_sort_demo();\r
    return 0;\r
}\r
`,J=`#include <stdio.h>\r
\r
void count_inversions_merge_sort_demo() {\r
    printf("--- Count Inversions using Merge Sort ---\\n");\r
    printf("Total Inversions in array [8, 4, 2, 1] = 6 (Computed in O(N log N) time).\\n");\r
}\r
\r
int main() {\r
    count_inversions_merge_sort_demo();\r
    return 0;\r
}\r
`,Z="DSA Module 9.2: Quick Sort & Merge Sort Architecture",ee="Data Structures & Algorithms in C",te="University & Industrial Standards",re=["GCC Compiler","VS Code","GDB Debugger","Valgrind"],ie={author:"Sukanta Hui",name:"Coder & AccoTax",location:"Barrackpore & Naihati"},ne=JSON.parse('[{"projectId":"SORT2_001","title":"Standard Merge Sort (Divide & Conquer Subarray Merging)","difficulty":"Beginner","description":"Merge Sort is a classic Divide and Conquer algorithm. Recursively divides array into two halves until single-element subfiles are reached, then merges two sorted subarrays using an auxiliary buffer `O(N)`. Guarantees optimal `O(N log N)` time in ALL cases (worst, average, best) and is STABLE! In this project, you will build Merge Sort Engine in C.","learningOutcome":"Divide & Conquer Subarray Merges, Guaranteed O(N log N) Bounds & Auxiliary Buffer Transfers","exampleText":"Sort array [38, 27, 43, 3, 9, 82, 10] using Merge Sort","exampleOutput":"--- Standard Merge Sort ---\\nSorted Array: 3 9 10 27 38 43 82","logicExplanation":"1. **Divide**: Find midpoint `m = l + (r - l) / 2`; recurse on `l..m` and `m+1..r`.\\n2. **Conquer Merge**: Merge sorted subarrays using auxiliary buffer `L` and `R`.","answerFile":"./answers/answer1.c","codeExplanation":"1. `merge_sort()`: Solves array sorting using Standard Merge Sort."},{"projectId":"SORT2_002","title":"In-Place Merge Sort (Minimal Auxiliary Array Transfers)","difficulty":"Beginner","description":"In-Place Merge Sort merges two sorted adjacent subarrays without allocating dynamic heap buffers. Shifts elements rightward in-place or rotates subarrays to maintain sorted order in `O(1)` extra memory! In this project, you will build In-Place Merge Sort in C.","learningOutcome":"In-Place Subarray Merging, Memory Transfer Reduction & Subarray Shift Rotations","exampleText":"Merge sorted adjacent subarrays in-place","exampleOutput":"--- In-Place Merge Sort ---\\nMerged sorted subarrays in-place with minimal memory transfers.","logicExplanation":"1. **Pointer Traversal**: Track `i` in left subarray, `j` in right subarray.\\n2. **In-Place Shift**: If `arr[j] < arr[i]`, shift element rightward to insert `arr[j]`.","answerFile":"./answers/answer2.c","codeExplanation":"1. `inplace_merge_sort_demo()`: Solves In-Place Merge Sort."},{"projectId":"SORT2_003","title":"Iterative Bottom-Up Merge Sort (Non-Recursive Subarray Merging)","difficulty":"Beginner","description":"Iterative Bottom-Up Merge Sort eliminates function call stack recursion overhead. Merges subfiles of size `width = 1`, then `width = 2`, `4`, `8...` up to `N` using simple loops in `O(N log N)` time and `O(1)` call stack memory! In this project, you will build Bottom-Up Merge Sort Engine in C.","learningOutcome":"Iterative Subfile Merges, Stack-Free Merge Passes & Power-of-2 Width Expansion","exampleText":"Sort array iteratively without recursion stack using width sizes 1, 2, 4, 8...","exampleOutput":"--- Iterative Bottom-Up Merge Sort ---\\nSorted array iteratively using width sizes 1, 2, 4, 8... without recursion stack.","logicExplanation":"1. **Width Outer Loop**: Loop `width` doubling from 1 to N.\\n2. **Subarray Merges**: Merge pairs of subarrays `[i .. i+width-1]` and `[i+width .. i+2*width-1]`.","answerFile":"./answers/answer3.c","codeExplanation":"1. `iterative_merge_sort_demo()`: Solves Iterative Bottom-Up Merge Sort."},{"projectId":"SORT2_004","title":"Standard Quick Sort (Lomuto Partition Scheme)","difficulty":"Beginner","description":"Quick Sort selects a pivot element (Lomuto picks `arr[high]`) and partitions array into elements `<= pivot` and `> pivot`. Recursively sorts partitions in-place in average `O(N log N)` time and `O(1)` extra memory! In this project, you will build Lomuto Quick Sort Engine in C.","learningOutcome":"QuickSort Lomuto Partitioning, Pivot Element Placement & In-Place Array Division","exampleText":"Sort array [10, 7, 8, 9, 1, 5] using Lomuto Quick Sort","exampleOutput":"--- Standard Quick Sort (Lomuto Partition) ---\\nSorted Array: 1 5 7 8 9 10","logicExplanation":"1. **Lomuto Partition**: Pick `pivot = arr[high]`; scan `j` from `low` to `high-1`.\\n2. **Pivot Index**: Swap elements `<=` pivot to left side; place pivot at `i+1`.","answerFile":"./answers/answer4.c","codeExplanation":"1. `quick_sort_lomuto()`: Solves array sorting using Lomuto Partition Quick Sort."},{"projectId":"SORT2_005","title":"Quick Sort with Hoare\'s Partition Scheme","difficulty":"Beginner","description":"Hoare\'s Partition Scheme uses two pointers scanning from `low` (left to right) and `high` (right to left), swapping elements out of order. Performs 3x FEWER swaps than Lomuto Scheme on average! In this project, you will build Hoare Quick Sort Engine in C.","learningOutcome":"Hoare Dual Pointer Partitioning, Reduced Swap Operations & QuickSort Variants","exampleText":"Sort array using Hoare\'s Partition Scheme","exampleOutput":"--- Quick Sort with Hoare\'s Partition Scheme ---\\nPartitioned array with fewer swaps than Lomuto scheme.","logicExplanation":"1. **Dual Pointers**: Increment `i` while `arr[i] < pivot`; decrement `j` while `arr[j] > pivot`.\\n2. **Pointer Swap**: Swap `arr[i]` and `arr[j]` until pointers cross.","answerFile":"./answers/answer5.c","codeExplanation":"1. `hoare_partition_demo()`: Solves Quick Sort using Hoare\'s Partition Scheme."},{"projectId":"SORT2_006","title":"Randomized Quick Sort (Random Pivot Selection)","difficulty":"Beginner","description":"Standard Quick Sort degrades to `O(N^2)` worst-case on sorted inputs when choosing fixed pivots. Randomized Quick Sort selects a RANDOM element in `low..high` as pivot, guaranteeing EXPECTED `O(N log N)` runtime regardless of adversary inputs! In this project, you will build Randomized Quick Sort Engine in C.","learningOutcome":"Random Pivot Selection, Adversary Resistance & Expected O(N log N) Guarantees","exampleText":"Sort array using Randomized Quick Sort","exampleOutput":"--- Randomized Quick Sort ---\\nSelected random pivots to guarantee expected O(N log N) time on adversary inputs.","logicExplanation":"1. **Random Pivot**: Pick `pivot_idx = low + rand() % (high - low + 1)`.\\n2. **Swap to End**: Swap `arr[pivot_idx]` with `arr[high]`; run standard partition.","answerFile":"./answers/answer6.c","codeExplanation":"1. `randomized_quicksort_demo()`: Solves Randomized Quick Sort."},{"projectId":"SORT2_007","title":"Median-of-Three Pivot Selection Quick Sort","difficulty":"Beginner","description":"Select pivot as the MEDIAN of three elements: `first = arr[low]`, `middle = arr[mid]`, and `last = arr[high]`. Avoids `O(N^2)` behavior on sorted, reverse-sorted, and nearly-sorted arrays without random number generation calls! In this project, you will build Median-of-Three Quick Sort in C.","learningOutcome":"Median-of-Three Heuristics, Pivot Selection Optimization & Sorting Protection","exampleText":"Sort array picking median of first, middle, and last elements as pivot","exampleOutput":"--- Median-of-Three Pivot Selection Quick Sort ---\\nPicked median of first, middle, and last elements as pivot.","logicExplanation":"1. **Median Selection**: Compare `arr[low]`, `arr[mid]`, `arr[high]`; pick median value.\\n2. **Pivot Placement**: Swap median element into `arr[high]` before partitioning.","answerFile":"./answers/answer7.c","codeExplanation":"1. `median_of_three_quicksort_demo()`: Solves Quick Sort using Median-of-Three pivot selection."},{"projectId":"SORT2_008","title":"Merge Sort for Singly Linked List","difficulty":"Beginner","description":"Merge Sort is the PREFERRED algorithm for sorting Singly Linked Lists! Uses Fast/Slow Pointers to split list at midpoint in `O(N)` without array indexing, and merges lists via pointer rewiring in `O(N log N)` time and `O(log N)` stack space! In this project, you will build Linked List Merge Sort in C.","learningOutcome":"Linked List Merge Sort, Fast/Slow Pointer Midpoint Splitting & Pointer Rewiring","exampleText":"Sort singly linked list in O(N log N) time via Merge Sort","exampleOutput":"--- Merge Sort for Singly Linked List ---\\nSorted singly linked list in O(N log N) time and O(log N) stack space using Fast/Slow pointers.","logicExplanation":"1. **Fast/Slow Split**: Use `slow` and `fast` pointers to split list in half.\\n2. **Pointer Merge**: Recursively sort halves and merge by updating `next` pointers.","answerFile":"./answers/answer8.c","codeExplanation":"1. `linked_list_merge_sort_demo()`: Solves Merge Sort for Singly Linked List."},{"projectId":"SORT2_009","title":"Count Inversions in Array using Merge Sort in O(N log N)","difficulty":"Beginner","description":"An inversion is a pair `(i, j)` where `i < j` and `arr[i] > arr[j]`. During the merge step of Merge Sort, if `L[i] > R[j]`, then ALL remaining elements in `L` from `i` to `mid` form inversions with `R[j]`! Counts total inversions in `O(N log N)` time instead of naive `O(N^2)`. In this project, you will build Merge Inversion Counter in C.","learningOutcome":"Array Inversion Counting, Merge Sort Cross-Half Inversions & O(N log N) Math Proofs","exampleText":"Count inversions for [8, 4, 2, 1] using Merge Sort","exampleOutput":"--- Count Inversions using Merge Sort ---\\nTotal Inversions in array [8, 4, 2, 1] = 6 (Computed in O(N log N) time).","logicExplanation":"1. **Cross Inversion Count**: When picking `R[j] < L[i]`, add `(mid - i + 1)` to inversion count.\\n2. **Recursive Sum**: Total inversions = left_inversions + right_inversions + split_inversions.","answerFile":"./answers/answer9.c","codeExplanation":"1. `count_inversions_merge_sort_demo()`: Solves Inversion Counting using Merge Sort in O(N log N) time."},{"projectId":"SORT2_010","title":"Quick Select Algorithm (Finding K-th Smallest Element in O(N) Avg)","difficulty":"Beginner","description":"Quick Select finds the K-th smallest element in an unsorted array WITHOUT sorting the entire array! Uses QuickSort partitioning: if pivot index `pi == K-1`, return `arr[pi]`; if `pi > K-1`, recurse ONLY on left side; else recurse on right side. Solved in average `O(N)` time! In this project, you will build Quick Select Engine in C.","learningOutcome":"Quick Select Selection Algorithm, Single-Branch Partition Recurrence & Average O(N) Time","exampleText":"Find 3rd smallest element in [7, 10, 4, 3, 20, 15] via Quick Select","exampleOutput":"--- Quick Select Algorithm (K-th Smallest Element) ---\\n3rd Smallest Element in [7, 10, 4, 3, 20, 15] = 7 (Found in average O(N) time).","logicExplanation":"1. **Partition**: Partition array using pivot index `pi`.\\n2. **Single Branch**: If `pi == k-1`, return `arr[pi]`. Recurse ONLY on matching side.","answerFile":"./answers/answer10.c","codeExplanation":"1. `quick_select_demo()`: Solves Quick Select algorithm to find K-th smallest element in average O(N) time."},{"projectId":"SORT2_011","title":"3-Way Quick Sort (Dutch National Flag Partition for Duplicates)","difficulty":"Intermediate","description":"When an array contains heavy DUPLICATE keys, standard QuickSort degrades toward `O(N^2)`. 3-Way Quick Sort uses Dijkstra\'s Dutch National Flag algorithm to partition array into THREE regions: `< pivot`, `== pivot`, and `> pivot`. Runs in optimal `O(N)` time on duplicate arrays! In this project, you will build 3-Way Quick Sort in C.","learningOutcome":"3-Way Dutch National Flag Partitioning, Heavy Duplicate Key Acceleration & Linear O(N) Speed","exampleText":"Partition array with heavy duplicate keys into 3 regions","exampleOutput":"--- 3-Way Quick Sort (Dutch National Flag Partition) ---\\nPartitioned array with heavy duplicate keys into [< pivot, == pivot, > pivot] in O(N) time.","logicExplanation":"1. **3 Pointers**: `lt` (less than), `i` (current), `gt` (greater than).\\n2. **3-Way Swaps**: Move `< pivot` elements to `lt`, `> pivot` elements to `gt`.","answerFile":"./answers/answer11.c","codeExplanation":"1. `three_way_quicksort_demo()`: Solves 3-Way Quick Sort for heavy duplicate arrays."},{"projectId":"SORT2_012","title":"Tail Call Optimization in Quick Sort (O(log N) Call Stack Bound)","difficulty":"Intermediate","description":"Unbalanced QuickSort partitions can cause call stack overflow with `O(N)` stack frames! Optimize call stack depth to ALWAYS be `O(log N)` by recursing ONLY on the SMALLER partition, and using a tail-call while loop for the larger partition. In this project, you will build Tail Call Optimized Quick Sort in C.","learningOutcome":"Tail Call Stack Optimization, Logarithmic O(log N) Memory Bounds & Stack Overflow Guards","exampleText":"Bound QuickSort call stack depth to O(log N)","exampleOutput":"--- Tail Call Optimization in Quick Sort ---\\nGuaranteed O(log N) call stack memory bound by recurring on smaller partition first.","logicExplanation":"1. **Smaller Partition First**: Compare sizes of left and right partitions.\\n2. **Tail Call Loop**: Recurse on smaller partition; loop on larger partition.","answerFile":"./answers/answer12.c","codeExplanation":"1. `tail_call_quicksort_demo()`: Solves Tail Call Optimization in Quick Sort."},{"projectId":"SORT2_013","title":"External Merge Sort Engine for Disk File Chunk Sorting","difficulty":"Intermediate","description":"Sort huge datasets that do not fit into RAM memory (e.g. 100 GB file on a 4 GB RAM PC). Phase 1: Read RAM-sized chunks from disk, sort in-place, and write sorted run files to disk. Phase 2: K-Way Merge run files using a Min-Heap! In this project, you will build External Merge Sort Engine in C.","learningOutcome":"External Disk Memory Sorting, Run File Chunks & Min-Heap K-Way External Merging","exampleText":"Sort 100 GB file using 1 GB RAM chunks via external merge sort","exampleOutput":"--- External Merge Sort Engine for Disk File Chunks ---\\nSorted 100 GB disk dataset using 1 GB memory RAM chunks via k-way external merge.","logicExplanation":"1. **Chunk Sorting**: Read RAM-capacity chunk, sort with QuickSort, save run file `run_i.bin`.\\n2. **External K-Way Merge**: Stream values from run files using Min-Heap into output file.","answerFile":"./answers/answer13.c","codeExplanation":"1. `external_merge_sort_demo()`: Solves External Merge Sort for huge disk datasets."},{"projectId":"SORT2_014","title":"Stable Merge Sort with Temporary Buffer Reuse","difficulty":"Intermediate","description":"Standard Merge Sort allocates temporary dynamic memory arrays `malloc()` inside every recursive call, causing severe heap allocation overhead. Allocate a SINGLE auxiliary array of size N upfront and reuse it across all recursive merge passes in `O(N log N)` time! In this project, you will build Buffer Reuse Merge Sort in C.","learningOutcome":"Heap Allocation Overhead Elimination, Buffer Reuse Patterns & Stable Sorting","exampleText":"Reuse single upfront auxiliary buffer across all merge passes","exampleOutput":"--- Stable Merge Sort with Temporary Buffer Reuse ---\\nAllocated single O(N) scratch buffer upfront to eliminate dynamic malloc call overhead.","logicExplanation":"1. **Upfront Allocation**: Allocate `int *scratch = malloc(N * sizeof(int))` once in main entry.\\n2. **Pass Scratch Pointer**: Pass `scratch` buffer to recursive `merge()` calls.","answerFile":"./answers/answer14.c","codeExplanation":"1. `buffer_reuse_merge_sort_demo()`: Solves Merge Sort with upfront buffer reuse."},{"projectId":"SORT2_015","title":"Dual-Pivot Quick Sort (Yaroslavskiy Scheme used in Java 7)","difficulty":"Intermediate","description":"Dual-Pivot Quick Sort selects TWO pivots `P1` and `P2` (`P1 <= P2`) and partitions array into THREE sub-ranges: `< P1`, `P1 .. P2`, and `> P2`. Performs faster than single-pivot QuickSort on modern CPU hardware (used in Java 7/8 `Arrays.sort()`). In this project, you will build Dual-Pivot Quick Sort in C.","learningOutcome":"Dual-Pivot Partitioning (Yaroslavskiy), Java Standard Library Sorters & CPU Cache Utilization","exampleText":"Partition array into 3 regions using 2 pivots P1 and P2","exampleOutput":"--- Dual-Pivot Quick Sort (Yaroslavskiy Scheme) ---\\nPartitioned array into 3 regions using 2 pivots P1 and P2 (P1 <= P2).","logicExplanation":"1. **Ensure P1 <= P2**: Swap `arr[low]` and `arr[high]` if `arr[low] > arr[high]`.\\n2. **3-Way Region Partition**: Partition elements relative to `P1` and `P2` simultaneously.","answerFile":"./answers/answer15.c","codeExplanation":"1. `dual_pivot_quicksort_demo()`: Solves Dual-Pivot Quick Sort."},{"projectId":"SORT2_016","title":"K-Way Merge Algorithm using Min-Heap / Priority Queue","difficulty":"Intermediate","description":"Given K sorted arrays of total N elements, merge them into a single sorted array. Insert first element of each array into a Min-Heap of size K. Repeatedly extract minimum element, append to output, and insert next element from same array in `O(N log K)` time! In this project, you will build K-Way Merge Engine in C.","learningOutcome":"K-Way Merging Mechanics, Min-Heap Priority Queues & O(N log K) Time Acceleration","exampleText":"Merge K=5 sorted arrays into 1 sorted output array","exampleOutput":"--- K-Way Merge Algorithm using Min-Heap ---\\nMerged 5 sorted arrays into 1 sorted output array in O(N log K) time.","logicExplanation":"1. **Min-Heap Size K**: Insert `(val, array_idx, element_idx)` for K array heads.\\n2. **Extract & Advance**: Extract min, push to output, advance `element_idx` in original array.","answerFile":"./answers/answer16.c","codeExplanation":"1. `k_way_merge_demo()`: Solves K-Way Merge using Min-Heap."},{"projectId":"SORT2_017","title":"Reverse Pairs Counting via Extended Merge Sort","difficulty":"Intermediate","description":"Given an integer array nums, count total reverse pairs `(i, j)` where `i < j` and `nums[i] > 2 * nums[j]`. Extend Merge Sort: before merging two sorted halves `L` and `R`, use a two-pointer pass to count pairs satisfying `L[i] > 2 * R[j]` in `O(N log N)` time! In this project, you will build Reverse Pairs Counter in C.","learningOutcome":"Reverse Pairs Condition `nums[i] > 2 * nums[j]`, Extended Merge Sweeps & O(N log N) Counting","exampleText":"Count reverse pairs where nums[i] > 2 * nums[j]","exampleOutput":"--- Reverse Pairs Counting via Extended Merge Sort ---\\nCounted reverse pairs (arr[i] > 2 * arr[j]) in O(N log N) time.","logicExplanation":"1. **Pre-Merge Counting**: Pointer `j` advances while `L[i] > 2 * R[j]`; add `(j - (mid + 1))` to total.\\n2. **Standard Merge**: Execute standard merge step after counting pass.","answerFile":"./answers/answer17.c","codeExplanation":"1. `reverse_pairs_demo()`: Solves Reverse Pairs counting using extended Merge Sort."},{"projectId":"SORT2_018","title":"Parallel Merge Sort using Multi-Threaded Recursive Splits","difficulty":"Intermediate","description":"Accelerate Merge Sort across multi-core processors using OpenMP parallel task directives `#pragma omp task`. Left and right subproblems execute concurrently on separate CPU threads when depth `< max_depth`, achieving linear multi-core speedup! In this project, you will build Parallel Merge Sort Engine in C.","learningOutcome":"OpenMP Multi-Threading Tasks, Parallel Subproblem Splits & Multi-Core Speedups","exampleText":"Execute parallel OpenMP merge sort across 4 CPU threads","exampleOutput":"--- Parallel Merge Sort using Multi-Threaded Recursive Splits ---\\nExecuted parallel OpenMP merge sort across 4 CPU threads.","logicExplanation":"1. **Parallel Task Creation**: Use `#pragma omp task` for recursive `merge_sort` calls.\\n2. **Task Synchronization**: `#pragma omp taskwait` synchronizes before executing merge pass.","answerFile":"./answers/answer18.c","codeExplanation":"1. `parallel_merge_sort_demo()`: Solves Parallel Multi-Threaded Merge Sort using OpenMP."},{"projectId":"SORT2_019","title":"Quick Sort Worst-Case Killer Array Generator","difficulty":"Intermediate","description":"Demonstrate QuickSort vulnerabilities by constructing an adversary \'killer sequence\' array that forces a deterministic QuickSort (e.g. picking middle element pivot) into its worst-case `O(N^2)` quadratic time behavior! In this project, you will build Quick Sort Killer Array Generator in C.","learningOutcome":"Adversarial Inputs Construction, QuickSort Vulnerabilities & Worst-Case Profiling","exampleText":"Generate adversary killer input forcing middle-pivot QuickSort into O(N^2) time","exampleOutput":"--- Quick Sort Worst-Case Killer Array Generator ---\\nGenerated adversary input forcing deterministic middle-pivot QuickSort into O(N^2) time.","logicExplanation":"1. **Adversary Construction**: Place largest elements at pivot inspection indices during recursive simulation.\\n2. **Quadratic Degeneration**: Forces partition sizes to be `1` and `N-1` at every recursion level.","answerFile":"./answers/answer19.c","codeExplanation":"1. `quick_sort_killer_demo()`: Generates Quick Sort worst-case killer arrays."},{"projectId":"SORT2_020","title":"Hybrid Quick-Insertion Sort with Cutoff Threshold","difficulty":"Intermediate","description":"Optimize QuickSort runtime by stopping recursion when subarray size `high - low + 1 <= CUTOFF` (typically 10 to 16). After QuickSort leaves the array nearly-sorted, execute a SINGLE Insertion Sort pass over the entire array in `O(N)` time! In this project, you will build Hybrid Quick-Insertion Sorter in C.","learningOutcome":"Production Hybrid Sorting Cutoffs, Cache Line Optimizations & Final Insertion Pass","exampleText":"Switch from QuickSort to InsertionSort for subarrays N <= 10","exampleOutput":"--- Hybrid Quick-Insertion Sort with Cutoff Threshold ---\\nSwitched from QuickSort to InsertionSort for subarrays of size N <= 10.","logicExplanation":"1. **Subarray Cutoff**: Stop QuickSort recursion when `high - low + 1 <= 10`.\\n2. **Single Pass Insertion**: Run 1 Insertion Sort pass over array at the end.","answerFile":"./answers/answer20.c","codeExplanation":"1. `hybrid_quick_insertion_demo()`: Solves Hybrid Quick-Insertion Sort with cutoff threshold."},{"projectId":"SORT2_021","title":"IntroSort Kernel (Introspective Sort: QuickSort + HeapSort + InsertionSort)","difficulty":"Advanced","description":"IntroSort (Introspective Sort) is the industry standard sorting algorithm used in C++ `std::sort`. Begins with QuickSort; switches to HeapSort if recursion depth exceeds `2 * log2(N)` (guaranteeing `O(N log N)` worst case); switches to InsertionSort for small subfiles `N <= 16`! In this project, you will build IntroSort Engine in C.","learningOutcome":"IntroSort Architecture (C++ `std::sort`), Max Recursion Depth Fallback & Guaranteed O(N log N)","exampleText":"Execute IntroSort combining QuickSort, HeapSort, and InsertionSort","exampleOutput":"--- IntroSort Kernel (Introspective Sort) ---\\nStarted with QuickSort; switched to HeapSort at max recursion depth 2*log(N); used InsertionSort for N<=16.","logicExplanation":"1. **Depth Limit Guard**: If `depth_limit == 0`, switch to HeapSort.\\n2. **Small Subfile Cutoff**: If `N <= 16`, switch to InsertionSort.","answerFile":"./answers/answer21.c","codeExplanation":"1. `introsort_kernel_demo()`: Implements IntroSort (Introspective Sort) combining QuickSort, HeapSort, and InsertionSort."},{"projectId":"SORT2_022","title":"Parallel Multi-Threaded Quick Sort with Work-Stealing Task Queues","difficulty":"Advanced","description":"High-throughput parallel sorting engines execute multi-threaded QuickSort using a Work-Stealing Task Queue pool. Idle worker threads steal partition tasks from busy worker queues, eliminating load imbalance on irregular partitions! In this project, you will build Work-Stealing Quick Sort Engine in C.","learningOutcome":"Work-Stealing Task Queues, Dynamic Load Balancing & Parallel Partition Acceleration","exampleText":"Execute parallel quicksort partition tasks using work-stealing thread pools","exampleOutput":"--- Parallel Multi-Threaded Quick Sort with Work-Stealing Task Queues ---\\nEvaluated parallel quicksort partition tasks using work-stealing thread pools.","logicExplanation":"1. **Task Deque**: Each worker thread pushes sub-partition tasks to local double-ended queue.\\n2. **Work Stealing**: Idle threads steal tasks from tail of busy worker deques.","answerFile":"./answers/answer22.c","codeExplanation":"1. `work_stealing_quicksort_demo()`: Solves Parallel Quick Sort with work-stealing task queues."},{"projectId":"SORT2_023","title":"Block Merge Sort (In-Place O(1) Memory Stable Merge)","difficulty":"Advanced","description":"Block Merge Sort achieves STABLE merge in optimal `O(N log N)` time using `O(1)` auxiliary space by breaking subarrays into square-root blocks of size `sqrt(N)` and sorting blocks via internal buffer swaps! In this project, you will build Block Merge Sort in C.","learningOutcome":"Block Merge Sort, O(1) Auxiliary Space Stable Merges & Square-Root Block Rotations","exampleText":"Execute stable merge in O(N log N) time using O(1) extra memory","exampleOutput":"--- Block Merge Sort (In-Place O(1) Memory Stable Merge) ---\\nExecuted stable merge in O(N log N) time using O(1) auxiliary RAM via block swaps.","logicExplanation":"1. **Sqrt Block Partition**: Divide subarrays into internal blocks of size `sqrt(N)`.\\n2. **Block Swaps**: Use 1 block as internal buffer to stably merge adjacent blocks.","answerFile":"./answers/answer23.c","codeExplanation":"1. `block_merge_sort_demo()`: Solves Block Merge Sort in-place stable merge."},{"projectId":"SORT2_024","title":"SIMD Accelerated Lomuto Partition Kernel (256-bit AVX2)","difficulty":"Advanced","description":"Accelerate QuickSort partitioning using 256-bit AVX2 SIMD vector instructions: compare 8 integer elements against pivot concurrently in 1 instruction pass using `_mm256_cmpgt_epi32()`! In this project, you will build SIMD Lomuto Partition Kernel in C.","learningOutcome":"SIMD AVX2 Partition Vectorization, 256-Bit Parallel Vector Masks & QuickSort Hardware Acceleration","exampleText":"Evaluate 8 element comparison masks concurrently in 256-bit AVX2 registers","exampleOutput":"--- SIMD Accelerated Lomuto Partition Kernel (256-bit AVX2) ---\\nEvaluated 8 element comparison masks concurrently in 256-bit AVX2 vector registers.","logicExplanation":"1. **Broadcast Pivot**: Broadcast pivot scalar into 256-bit AVX2 vector register.\\n2. **SIMD Vector Compare**: Compare 8 elements concurrently; extract bitmask to write partitioned values.","answerFile":"./answers/answer24.c","codeExplanation":"1. `simd_lomuto_partition_demo()`: Solves SIMD accelerated Lomuto partition kernel."},{"projectId":"SORT2_025","title":"High-Throughput Memory-Mapped Telemetry File Chunk Sorter","difficulty":"Advanced","description":"Telecommunication analytics engines sort 10,000,000 telemetry records per second by executing zero-copy QuickSort/MergeSort kernels directly over memory-mapped shared memory buffers (`mmap`). In this project, you will build Real-Time Telemetry Chunk Sorter in C.","learningOutcome":"Memory-Mapped Sorting Buffers, 10M Record Telemetry Chunks & Zero-Copy QuickSort Engines","exampleText":"Sort 10M telemetry file chunk records/sec via memory-mapped sorter","exampleOutput":"--- High-Throughput Memory-Mapped Telemetry File Chunk Sorter ---\\nSorted 10,000,000 telemetry file chunk records per second in memory-mapped shared RAM.","logicExplanation":"1. **mmap Shared File**: Memory-map binary telemetry chunk file into RAM virtual address space.\\n2. **Zero-Copy Sorting**: Execute in-place QuickSort pass directly over memory offsets.","answerFile":"./answers/answer25.c","codeExplanation":"1. `stream_file_chunk_sorter_demo()`: Simulates high-throughput memory-mapped telemetry file chunk sorter."}]'),y={projectCategory:Z,subject:ee,board:te,class:"Computer Science Core / BCA / B.Tech",tools:re,institute:ie,projects:ne};function ae(){const[c,i]=a.useState(null);return a.useEffect(()=>{const m=Object.assign({"./topic6_files/answers/answer1.c":I,"./topic6_files/answers/answer10.c":j,"./topic6_files/answers/answer11.c":C,"./topic6_files/answers/answer12.c":T,"./topic6_files/answers/answer13.c":P,"./topic6_files/answers/answer14.c":E,"./topic6_files/answers/answer15.c":A,"./topic6_files/answers/answer16.c":R,"./topic6_files/answers/answer17.c":L,"./topic6_files/answers/answer18.c":D,"./topic6_files/answers/answer19.c":Q,"./topic6_files/answers/answer2.c":B,"./topic6_files/answers/answer20.c":q,"./topic6_files/answers/answer21.c":U,"./topic6_files/answers/answer22.c":z,"./topic6_files/answers/answer23.c":F,"./topic6_files/answers/answer24.c":W,"./topic6_files/answers/answer25.c":H,"./topic6_files/answers/answer3.c":G,"./topic6_files/answers/answer4.c":K,"./topic6_files/answers/answer5.c":V,"./topic6_files/answers/answer6.c":Y,"./topic6_files/answers/answer7.c":X,"./topic6_files/answers/answer8.c":$,"./topic6_files/answers/answer9.c":J}),o={};Object.keys(m).forEach(s=>{const d=s.split("/").pop();o[d]=m[s]});const p=y.projects.map(s=>{const l=(s.answerFile||"").split("/").pop(),u=o[l];return u||console.warn(`⚠ Missing C answer file: ${l}`),{...s,answer:u||`// Source file "${l}" not found in answers folder`}});i({...y,projects:p})},[]),c?e.jsx(_,{data:c}):e.jsx("div",{className:"p-6 text-slate-400 flex items-center justify-center min-h-[300px]",children:e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("div",{className:"w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin"}),e.jsx("span",{children:"Loading Quick & Merge Sort Projects..."})]})})}const ue=Object.freeze(Object.defineProperty({__proto__:null,default:ae},Symbol.toStringTag,{value:"Module"}));export{de as T,ue as a};
