import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as r}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as n,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 008_006: JMM, volatile, Atomics & CAS\r
 * Topic 0: Modern CPU Hardware Architecture: L1/L2/L3 Caches, Write Buffers & RAM\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class CpuHardwareMemoryHierarchyDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: CPU CACHE HIERARCHY & HARDWARE REALITIES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE MODERN MULTI-CORE HARDWARE MEMORY PYRAMID:");\r
        System.out.println("+-------------------+-------------------+-------------------+-------------------+");\r
        System.out.println("| Hardware Level    | Typical Capacity  | Access Latency    | Shared / Private  |");\r
        System.out.println("+-------------------+-------------------+-------------------+-------------------+");\r
        System.out.println("| CPU Registers     | ~1 KB             | ~0.5 ns (1 cycle) | Private to Core   |");\r
        System.out.println("| L1 Cache (I + D)  | ~32 - 64 KB       | ~1 ns (3 cycles)  | Private to Core   |");\r
        System.out.println("| L2 Cache          | ~256 - 512 KB     | ~4 ns (12 cycles) | Private / Shared  |");\r
        System.out.println("| L3 Cache (LLC)    | ~16 - 64 MB       | ~15 ns (40 cycles)| Shared all Cores  |");\r
        System.out.println("| Main Memory (RAM) | ~16 - 128 GB      | ~60 - 100 ns (200)| Shared all Cores  |");\r
        System.out.println("+-------------------+-------------------+-------------------+-------------------+");\r
        System.out.println();\r
        System.out.println(">>> WHY HARDWARE CACHES CAUSE CONCURRENCY CHALLENGES:");\r
        System.out.println("  1. Speed Discrepancy : RAM is ~200x SLOWER than CPU registers! CPUs must cache variables locally to stay fast.");\r
        System.out.println("  2. Local Stash Hazard: Core 1 copies variable 'status = true' into its private L1 cache, but Core 2 still reads stale 'status = false' from its own private L1 cache!");\r
        System.out.println("  3. Hardware Barriers : Special CPU instructions (Memory Fences) are required to force caches to synchronize with main RAM.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_006: JMM, volatile, Atomics & CAS\r
Topic 0: CPU Hardware Memory Hierarchy\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CPU HARDWARE MEMORY HIERARCHY:\r
   - Registers: ~0.5 ns (Private to core).\r
   - L1/L2 Caches: ~1-4 ns (Private to core).\r
   - L3 Cache: ~15 ns (Shared).\r
   - Main RAM: ~60-100 ns (200x slower than registers).\r
   - Problem: Private L1/L2 caches hold stale copies of shared variables across cores.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"Why do modern multi-core CPU architectures require L1/L2/L3 hardware caches, and how does this create concurrency bugs?",shortAnswer:"Modern CPU registers execute instructions in ~0.5 nanoseconds, whereas reading from main system RAM takes ~60–100 nanoseconds (~200x slower, the 'Memory Wall'). To prevent CPU starvation, CPU cores maintain ultra-fast private L1 and L2 hardware caches. When multiple threads execute on different cores, each core caches local copies of shared variables in its private L1 cache. Writes made by Core 1 remain buffered in Core 1's local cache and are not immediately propagated to RAM, causing Core 2 to read stale, un-updated values.",explanation:"Fundamental computer architecture and hardware memory wall analysis.",hint:"RAM is ~200x slower than CPU; private L1/L2 caches store local copies that become stale across cores.",level:"Intermediate",codeExample:"// Core 1 cache: x = 42; | Core 2 cache: x = 0 (stale value!)"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_006 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Hardware Memory Hierarchy"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Modern CPU Architecture: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"L1/L2/L3"})," Hardware Caches & RAM"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Uncover the physics of multi-core concurrency: examining the 200x Memory Wall speed gap, private L1/L2 hardware cache lines, and multi-core cache coherence."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:o,title:"CpuHardwareMemoryHierarchyDemo.java",highlightLines:[7,10,13,14,15,16,17,18,19,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Hardware Hierarchy FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:i,title:"Module 008_006 Topic 0: Hardware Memory Hierarchy",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_006_topic0_hardware_memory_hierarchy_note.txt"})}),e.jsx(a,{note:"Reading from RAM is 200 times slower than doing math in a CPU register! That's why every CPU core has its own private L1 cache to store local variables. But when two threads on different cores share data, their private caches get out of sync! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 008_006: JMM, volatile, Atomics & CAS\r
 * Topic 1: The Memory Visibility Problem: Stale CPU Caches & Infinite Worker Loops\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class MemoryVisibilityInfiniteLoopDemo {\r
\r
    // NON-VOLATILE SHARED FLAG:\r
    private static boolean running = true;\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: THE MEMORY VISIBILITY PROBLEM - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Thread workerThread = new Thread(() -> {\r
            long count = 0;\r
            System.out.println("  [Worker Thread] Started executing loop...");\r
\r
            // JIT COMPILER OPTIMIZATION (Hoisting):\r
            // Because 'running' is NOT volatile, JIT compiler transforms 'while(running)' into:\r
            // 'if (running) while(true) count++;' (Caching 'running = true' inside CPU register permanently!)\r
            while (running) {\r
                count++;\r
            }\r
\r
            System.out.printf("  [Worker Thread] FINISHED loop after %,d iterations!%n", count);\r
        }, "Worker-Thread");\r
\r
        workerThread.start();\r
        Thread.sleep(100); // Let worker start spinning\r
\r
        System.out.println(">>> Main Thread changing 'running = false' in memory...");\r
        running = false; // Writes false to Main thread's cache/RAM\r
\r
        System.out.println(">>> Main thread waiting for worker to finish via join(1000)...");\r
        workerThread.join(1000); // Will TIME OUT because worker is stuck in infinite loop!\r
\r
        if (workerThread.isAlive()) {\r
            System.out.println("\\n🚨 WORKER THREAD IS STUCK IN INFINITE LOOP!");\r
            System.out.println("  Reason: Worker thread cached 'running = true' in its CPU L1 register and NEVER saw main thread's update!");\r
            System.exit(0); // Terminate demo\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_006: JMM, volatile, Atomics & CAS\r
Topic 1: Memory Visibility Problem\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MEMORY VISIBILITY PROBLEM:\r
   - Changes made by Thread A on Core 1 are buffered in Core 1's cache.\r
   - Thread B on Core 2 reads stale value from Core 2's cache.\r
   - JIT compiler optimizes 'while(flag)' into an infinite register loop.\r
   - Fix: Declare flag as 'volatile' or guard with 'synchronized'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"Why does a worker thread running 'while (running)' enter an infinite loop when another thread sets 'running = false' if the field is not volatile?",shortAnswer:"Because without the 'volatile' keyword or synchronization memory barriers, the JVM JIT compiler and hardware CPU assume the variable is only accessed by a single thread. The JIT compiler optimizes the loop by 'hoisting' the read out of the loop ('if (running) while(true)'), caching 'running = true' indefinitely in a CPU register or L1 cache. The worker thread never re-reads the updated value from main RAM, remaining trapped in an infinite loop.",explanation:"Classic Java Memory Model visibility defect.",hint:"JIT compiler hoists the variable read into a CPU register; the worker never checks RAM again.",level:"Intermediate",codeExample:"private static boolean running = true; // Stuck! Change to: private static volatile boolean running = true;"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_006 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Memory Visibility"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-rose-400 font-mono",children:"Memory Visibility"})," Problem: Stale CPU Caches & Infinite Loops"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Witness stale cache bugs live: observing how JIT compiler hoisting and un-synchronized CPU registers trap background worker threads in infinite loops despite main memory updates."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:c,title:"MemoryVisibilityInfiniteLoopDemo.java",highlightLines:[7,10,13,14,21,22,29,30,32,33]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Memory Visibility FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 008_006 Topic 1: Memory Visibility Problem",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_006_topic1_memory_visibility_note.txt"})}),e.jsx(a,{note:"If you change a normal boolean flag to false on the main thread, the worker thread on another CPU core might NEVER see it! The worker caches 'true' in its CPU register and runs forever in an infinite loop! That is the Memory Visibility bug! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 008_006: JMM, volatile, Atomics & CAS\r
 * Topic 2: Instruction Reordering: Compilers, JIT & Out-of-Order CPU Execution\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class InstructionReorderingExplanationDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: INSTRUCTION REORDERING & AS-IF-SERIAL SEMANTICS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> WHAT IS INSTRUCTION REORDERING?");\r
        System.out.println("  - To maximize CPU instruction pipelining and memory throughput, 3 distinct layers reorder your code:");\r
        System.out.println("    1. Java Compiler (javac)      : Compiles code to optimize bytecode layout.");\r
        System.out.println("    2. JIT Compiler (HotSpot C2)  : Aggressively reorders machine instructions.");\r
        System.out.println("    3. Out-of-Order CPU Pipeline  : Modern x86/ARM processors execute instructions out of order if data dependencies allow!");\r
        System.out.println();\r
        System.out.println(">>> THE 'AS-IF-SERIAL' SEMANTICS RULE:");\r
        System.out.println("  - Compilers and CPUs are allowed to reorder ANY instructions as long as the result in a SINGLE THREAD is identical to source code order.");\r
        System.out.println("  - Example:");\r
        System.out.println("      int a = 1; // Line 1");\r
        System.out.println("      boolean ready = true; // Line 2");\r
        System.out.println("  - In single-threaded execution, the CPU can execute Line 2 BEFORE Line 1 with zero side effects!");\r
        System.out.println("  - In MULTITHREADED execution, another thread might observe 'ready == true' while 'a == 0' (uninitialized!), causing catastrophic bugs!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_006: JMM, volatile, Atomics & CAS\r
Topic 2: Instruction Reordering\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INSTRUCTION REORDERING:\r
   - Reordered by: javac compiler, JIT compiler (HotSpot C2), CPU hardware pipeline.\r
   - 'as-if-serial' semantics: Single-threaded execution looks unaltered.\r
   - Multithreaded hazard: Another thread sees 'ready=true' before data is written!\r
   - Solution: Use 'volatile' (inserts hardware Memory Barriers preventing reordering).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"What is 'Instruction Reordering', what are 'as-if-serial' semantics, and why does reordering break multi-threaded programs?",shortAnswer:"'Instruction Reordering' is a performance optimization where the Java compiler, JIT compiler, and CPU pipeline rearrange the execution order of instructions to maximize CPU instruction-level parallelism and cache line efficiency. 'as-if-serial' semantics guarantee that reordering will never change the outcome within a SINGLE thread. However, across MULTIPLE threads, when Thread 1 writes 'data = 42; ready = true;', the CPU may reorder them so 'ready = true' is visible before 'data = 42', causing Thread 2 to observe 'ready == true' but read uninitialized 'data == 0'.",explanation:"Foundational Java Memory Model concurrency concept.",hint:"Compilers and CPUs reorder instructions for speed as long as single-threaded output is unchanged; breaks multi-threading.",level:"Intermediate",codeExample:"int a = 1; boolean ready = true; // May be executed as: ready = true; int a = 1;"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_006 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Instruction Reordering"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-purple-400 font-mono",children:"Instruction Reordering"}),": JIT Optimizations & As-If-Serial Semantics"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Dissect compiler optimizations: exploring how JIT compilers and out-of-order CPU execution pipelines reorder instructions for speed and why multi-threaded programs require memory barriers."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:p,title:"InstructionReorderingExplanationDemo.java",highlightLines:[7,10,13,14,15,16,17,21,22,26,27]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Instruction Reordering FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:h,title:"Module 008_006 Topic 2: Instruction Reordering",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_006_topic2_instruction_reordering_note.txt"})}),e.jsx(a,{note:"The CPU is allowed to execute line 2 before line 1 if it makes the computer faster! For 1 thread, you never notice. But with multiple threads, thread 2 might see your ready flag before your data is even initialized! That's why we need memory barriers! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 008_006: JMM, volatile, Atomics & CAS\r
 * Topic 3: The Java Memory Model (JMM) Specification (JSR-133 Overhaul)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class JavaMemoryModelSpecificationOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: THE JAVA MEMORY MODEL (JMM / JSR-133) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> WHAT IS THE JAVA MEMORY MODEL (JMM)?");\r
        System.out.println("  - The JMM is the formal specification defining how threads interact through memory.");\r
        System.out.println("  - It defines exact rules for WHEN a write by one thread is GUARANTEED to become VISIBLE to another thread.");\r
        System.out.println("  - Major Overhaul: JSR-133 (Java 5.0) fixed the broken memory model of Java 1.4.");\r
        System.out.println();\r
        System.out.println(">>> THE TWO CRITICAL GUARANTEES OF JMM:");\r
        System.out.println("  1. Visibility  : Under what conditions does Thread B see the memory writes made by Thread A?");\r
        System.out.println("  2. Ordering    : Under what conditions does Thread B see memory operations occur in program source order?");\r
        System.out.println();\r
        System.out.println(">>> HOW JMM BRIDGES HARDWARE DIFFERENCES:");\r
        System.out.println("  - Intel x86 has strong hardware memory ordering (Total Store Order).");\r
        System.out.println("  - ARM / Apple Silicon has weak hardware memory ordering (aggressive reordering).");\r
        System.out.println("  - The JMM provides a UNIFIED, CROSS-PLATFORM contract: Write once, run correctly everywhere with identical memory semantics!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_006: JMM, volatile, Atomics & CAS\r
Topic 3: Java Memory Model (JMM)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JAVA MEMORY MODEL (JMM):\r
   - Formal specification (JSR-133, Java 5+).\r
   - Governs two critical dimensions:\r
     1. Visibility: When writes become visible to other threads.\r
     2. Ordering: When instruction execution order is preserved.\r
   - Provides unified memory semantics across x86, ARM, and RISC-V.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"What is the Java Memory Model (JMM / JSR-133) and what core problem does it solve?",shortAnswer:"The Java Memory Model (JMM), completely overhauled under JSR-133 in Java 5, is a formal specification that defines the rules and contracts governing how threads interact through shared memory. It bridges the gap between hardware architectures (like strong-ordered x86 and weakly-ordered ARM/PowerPC) by specifying exactly when a write to a shared variable by one thread is guaranteed to be visible to another thread (Visibility) and when instructions are guaranteed not to be reordered (Ordering).",explanation:"Core Java Language Specification and JSR-133 design rationale.",hint:"Formal specification defining memory visibility and instruction ordering guarantees across different hardware CPU architectures.",level:"Advanced",codeExample:"// JMM provides the Happens-Before specification unifying memory semantics across CPUs."}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_006 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"JMM Specification"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Java Memory Model (JMM)"}),": JSR-133 Specification"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master the formal JVM memory contract: understanding JSR-133 revisions, cross-platform memory abstractions, and the dual pillars of visibility and instruction ordering."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:b,title:"JavaMemoryModelSpecificationOverviewDemo.java",highlightLines:[7,10,13,14,15,18,19,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"JMM Specification FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:g,title:"Module 008_006 Topic 3: JMM Specification",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_006_topic3_jmm_specification_note.txt"})}),e.jsx(a,{note:"Different computers (like Intel Core i7 vs Apple M3 chips) handle memory caches differently. The Java Memory Model (JMM) is Java's master rulebook that guarantees your multi-threaded code runs identically and correctly on every CPU on earth! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),M=`/**\r
 * Java Core Tutorial - Module 008_006: JMM, volatile, Atomics & CAS\r
 * Topic 4: The 'Happens-Before' Relationship: Formal Memory Visibility Guarantees\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class HappensBeforeRelationshipRulesDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: THE 'HAPPENS-BEFORE' RELATIONSHIP RULES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE CORE 'HAPPENS-BEFORE' RULES IN JAVA:");\r
        System.out.println("  - If Action A 'happens-before' Action B, then the memory writes by A are GUARANTEED to be visible to B, and A executes before B.");\r
        System.out.println();\r
        System.out.println("+----+-----------------------+---------------------------------------------------------------+");\r
        System.out.println("| #  | Rule Name             | Formal Memory Visibility Guarantee                            |");\r
        System.out.println("+----+-----------------------+---------------------------------------------------------------+");\r
        System.out.println("| 1. | Program Order Rule    | Within a single thread, each action happens-before any action |");\r
        System.out.println("|    |                       | that appears later in source program order.                   |");\r
        System.out.println("| 2. | Monitor Lock Rule     | An unlock on a monitor lock happens-before every subsequent   |");\r
        System.out.println("|    |                       | lock on the EXACT SAME monitor lock.                          |");\r
        System.out.println("| 3. | Volatile Variable Rule| A write to a volatile field happens-before every subsequent   |");\r
        System.out.println("|    |                       | read of that EXACT SAME volatile field.                       |");\r
        System.out.println("| 4. | Thread Start Rule     | A call to 'Thread.start()' happens-before any action in the   |");\r
        System.out.println("|    |                       | started thread's 'run()' method.                              |");\r
        System.out.println("| 5. | Thread Join Rule      | All actions in a thread happen-before any other thread        |");\r
        System.out.println("|    |                       | successfully returns from a 'join()' on that thread.          |");\r
        System.out.println("| 6. | Transitivity Rule     | If A happens-before B, and B happens-before C, then A         |");\r
        System.out.println("|    |                       | happens-before C (Transitive Guarantee!).                     |");\r
        System.out.println("+----+-----------------------+---------------------------------------------------------------+");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,v=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_006: JMM, volatile, Atomics & CAS\r
Topic 4: Happens-Before Relationship\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. HAPPENS-BEFORE RULES:\r
   - Program Order: In-thread statement order.\r
   - Monitor Lock: Unlock(M) happens-before Lock(M).\r
   - Volatile Variable: Write(V) happens-before Read(V).\r
   - Thread Start: start() happens-before thread's run().\r
   - Thread Join: All thread actions happen-before join() returns.\r
   - Transitivity: A → B and B → C implies A → C.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,T=[{question:"What is the 'Happens-Before' relationship in Java and what are its primary rules?",shortAnswer:"The 'Happens-Before' relationship is the foundational partial ordering rule of the Java Memory Model. If action A happens-before action B, the JVM guarantees that all memory mutations executed in A are fully visible to action B, and no reordering can place B before A. The core rules are: 1. 'Program Order' (within a single thread). 2. 'Monitor Lock' (unlock on monitor happens-before subsequent lock on same monitor). 3. 'Volatile Variable' (write to volatile happens-before subsequent read of that volatile). 4. 'Thread Start' (calling start() happens-before run()). 5. 'Thread Join' (all actions in thread happen-before join() returns). 6. 'Transitivity' (if A → B and B → C, then A → C).",explanation:"Central theorem of the Java Memory Model (JLS §17.4.5).",hint:"If A happens-before B, memory writes from A are guaranteed visible to B; includes volatile, lock, start, join, and transitivity.",level:"Advanced",codeExample:"// Volatile write in Thread 1 happens-before Volatile read in Thread 2."}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_006 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Happens-Before Rules"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Happens-Before"})," Relationship: Formal Visibility Rules"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Decode the 6 canonical JMM visibility axioms: tracing program order, monitor lock releases, volatile writes, thread start/join boundaries, and transitive ordering chains."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(r,{fileModule:M,title:"HappensBeforeRelationshipRulesDemo.java",highlightLines:[7,10,13,14,18,19,20,24,25,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Happens-Before FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:v,title:"Module 008_006 Topic 4: Happens-Before Rules",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_006_topic4_happens_before_rules_note.txt"})}),e.jsx(a,{note:"'Happens-Before' is the legal contract between you and the JVM! If you follow the rules (like writing to a volatile variable before another thread reads it), Java legally guarantees that the other thread will see the latest value 100% of the time! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{E as T,I as a,j as b,N as c,k as d};
