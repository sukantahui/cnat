import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as a,T as n}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 008_006: JMM, volatile, Atomics & CAS\r
 * Topic 5: The volatile Keyword in Java: Lightweight Non-Blocking Visibility\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class VolatileKeywordOverviewDemo {\r
\r
    // 1. VOLATILE FIELD:\r
    // - Guarantees all writes are immediately written to main RAM.\r
    // - Guarantees all reads are loaded directly from main RAM (never stale in CPU cache!).\r
    private static volatile boolean active = true;\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: THE volatile KEYWORD OVERVIEW - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Thread worker = new Thread(() -> {\r
            long loopCount = 0;\r
            System.out.println("  [Worker] Worker thread running with volatile 'active' flag...");\r
\r
            // Because 'active' is VOLATILE, JIT cannot hoist it into a register!\r
            // It MUST re-read from memory on every loop iteration:\r
            while (active) {\r
                loopCount++;\r
            }\r
\r
            System.out.printf(">>> [Worker] Instant reaction! Stopped after %,d iterations.%n", loopCount);\r
        }, "Volatile-Worker");\r
\r
        worker.start();\r
        Thread.sleep(100);\r
\r
        System.out.println(">>> Main thread setting 'active = false'...");\r
        active = false; // Immediately visible to worker thread!\r
\r
        worker.join(); // Terminates cleanly without hanging!\r
\r
        System.out.println("\\n>>> THE 2 CORE PILLARS OF volatile IN JAVA:");\r
        System.out.println("  1. Memory Visibility           : Flushes writes to RAM; forces reads from RAM.");\r
        System.out.println("  2. Instruction Ordering Fences : Prevents compiler and CPU instruction reordering across volatile reads/writes.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_006: JMM, volatile, Atomics & CAS\r
Topic 5: volatile Keyword Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE VOLATILE KEYWORD:\r
   - Modifier applied to instance/static fields.\r
   - Pillar 1: Memory Visibility (reads/writes direct to main RAM).\r
   - Pillar 2: Prevents instruction reordering (Memory Barriers).\r
   - Non-blocking (no thread context switching, 0 lock overhead).\r
   - Does NOT guarantee atomicity for compound operations (e.g. 'count++').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"What are the two primary guarantees provided by the 'volatile' keyword in Java?",shortAnswer:"1. 'Memory Visibility Guarantee': Writes to a volatile variable are immediately flushed out of the CPU's local write-buffer directly into main memory (RAM). Subsequent reads of that volatile variable bypass local L1/L2 caches and are read directly from main memory. 2. 'Instruction Ordering Guarantee (Memory Barriers)': The JVM inserts hardware memory fences around volatile reads and writes, preventing the compiler, JIT, and CPU from reordering memory instructions across the volatile access boundary.",explanation:"Core definition of the volatile keyword in the Java Memory Model.",hint:"Guarantees immediate memory visibility across CPU caches and prevents instruction reordering via memory fences.",level:"Beginner",codeExample:"private static volatile boolean ready = false; // Visible to all threads without locking"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_006 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"volatile Keyword"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"volatile"})," Keyword in Java: Lightweight Memory Visibility"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Achieve non-blocking coordination: utilizing the ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"volatile"})," modifier to flush CPU cache write-buffers directly to RAM with zero thread locking overhead."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"VolatileKeywordOverviewDemo.java",highlightLines:[7,10,13,14,21,22,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"volatile Overview FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:i,title:"Module 008_006 Topic 5: volatile Keyword Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_006_topic5_volatile_keyword_overview_note.txt"})}),e.jsx(n,{note:"Think of 'volatile' as a direct hotline to main RAM! Normal variables can hide in a CPU core's private drawer (L1 cache), but a volatile variable is always written straight to the big whiteboard in main memory for all threads to see! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 008_006: JMM, volatile, Atomics & CAS\r
 * Topic 6: volatile Guarantee 1: Immediate Memory Visibility Across CPU Caches\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class VolatileMemoryVisibilityDeepDiveDemo {\r
\r
    // volatile field ensuring cross-thread cache coherence:\r
    private static volatile String serverStatus = "INITIALIZING";\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: volatile GUARANTEE 1: MEMORY VISIBILITY - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Thread listener = new Thread(() -> {\r
            System.out.println("  [Listener Thread] Waiting for server status to change from INITIALIZING...");\r
\r
            // volatile read ensures listener reads directly from main RAM:\r
            while ("INITIALIZING".equals(serverStatus)) {\r
                // Spinning without blocking\r
            }\r
\r
            System.out.println(">>> [Listener Thread] Detected status update: " + serverStatus + "!");\r
        }, "Listener-Worker");\r
\r
        listener.start();\r
        Thread.sleep(200);\r
\r
        // State update on main thread:\r
        System.out.println(">>> [Main Thread] Transitioning serverStatus to 'READY_FOR_STUDENTS'...");\r
        serverStatus = "READY_FOR_STUDENTS"; // volatile write flushes immediately to main RAM!\r
\r
        listener.join();\r
\r
        System.out.println("\\n>>> WHAT HAPPENS AT THE HARDWARE LEVEL ON VOLATILE WRITES:");\r
        System.out.println("  1. Cache Line Invalidation : On x86/ARM, a volatile write triggers the MESI cache coherence protocol.");\r
        System.out.println("  2. Invalidate Broadcast    : The CPU core broadcasts an 'Invalidate' signal on the system bus.");\r
        System.out.println("  3. Cache Miss Forced       : All other CPU cores mark their local cache line as 'Invalid', forcing their next read to fetch fresh bytes from L3/RAM!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_006: JMM, volatile, Atomics & CAS\r
Topic 6: volatile Memory Visibility\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. VOLATILE MEMORY VISIBILITY:\r
   - Writes flush immediately from Store Buffer to RAM.\r
   - Reads bypass L1/L2 caches and load directly from RAM.\r
   - Hardware: MESI protocol invalidates other cores' cache lines.\r
   - Eliminates stale data reads across multi-core CPUs.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"How does the 'MESI' cache coherence protocol enforce the memory visibility guarantee of a 'volatile' write at the hardware level?",shortAnswer:"When a CPU core executes a write to a 'volatile' variable, the hardware memory controller triggers a cache coherence protocol (such as MESI: Modified, Exclusive, Shared, Invalid). The core flushes its local Store Buffer directly to the shared L3 cache/RAM and broadcasts an 'Invalidate' message across the CPU interconnect bus. All other CPU cores holding a copy of that cache line transition its state to 'Invalid'. When another thread reads the volatile variable, its core encounters a forced cache-miss and fetches the freshly updated value directly from main memory.",explanation:"Low-level hardware CPU cache coherence and volatile write mechanics.",hint:"MESI protocol invalidates other CPU cores' local cache lines, forcing them to re-read from RAM on the next access.",level:"Advanced",codeExample:"volatile int state; // Writes broadcast MESI invalidate signals to other cores"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_006 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Memory Visibility"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"volatile"})," Guarantee 1: Immediate Memory Visibility Across Caches"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Trace hardware cache coherence: exploring the MESI cache protocol, bus invalidation broadcasts, and direct RAM write-buffer flushes triggered by volatile modifications."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"VolatileMemoryVisibilityDeepDiveDemo.java",highlightLines:[7,10,13,14,20,21,29,30,34,35]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"volatile Visibility FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 008_006 Topic 6: volatile Memory Visibility",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_006_topic6_volatile_memory_visibility_note.txt"})}),e.jsx(n,{note:"When you write to a volatile variable, your CPU core immediately sends an invalidation message over the hardware bus to every other CPU core! Any other thread trying to read that variable is forced to throw away its stale cache and load the fresh value! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),h=`/**\r
 * Java Core Tutorial - Module 008_006: JMM, volatile, Atomics & CAS\r
 * Topic 7: volatile Guarantee 2: Hardware Memory Barriers & Preventing Reordering\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class VolatileMemoryBarriersInstructionFencesDemo {\r
\r
    private static int preparedData = 0;\r
    // VOLATILE PUBLICATION FLAG:\r
    private static volatile boolean published = false;\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: volatile MEMORY BARRIERS & HARDWARE FENCES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> HOW volatile PREVENTS INSTRUCTION REORDERING:");\r
        System.out.println("  1. Producer Thread Actions:");\r
        System.out.println("     preparedData = 9999;     // Plain write (Normal store)");\r
        System.out.println("     // [STORESTORE BARRIER INSERTED BY JVM]");\r
        System.out.println("     published = true;        // Volatile write (Release Barrier)");\r
        System.out.println();\r
        System.out.println("  2. Consumer Thread Actions:");\r
        System.out.println("     if (published) {         // Volatile read (Acquire Barrier)");\r
        System.out.println("         // [LOADLOAD & LOADSTORE BARRIERS INSERTED BY JVM]");\r
        System.out.println("         int x = preparedData;// Plain read (Guaranteed to see 9999!)");\r
        System.out.println("     }");\r
        System.out.println();\r
        System.out.println(">>> THE 4 CANONICAL JMM MEMORY BARRIERS:");\r
        System.out.println("  - StoreStore Barrier : Ensures all previous writes are flushed before the volatile write.");\r
        System.out.println("  - StoreLoad Barrier  : Prevents volatile write from being reordered with subsequent reads (heaviest fence).");\r
        System.out.println("  - LoadLoad Barrier   : Ensures volatile read happens before any subsequent reads.");\r
        System.out.println("  - LoadStore Barrier  : Ensures volatile read happens before any subsequent writes.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,p=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_006: JMM, volatile, Atomics & CAS\r
Topic 7: volatile Memory Barriers\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. VOLATILE MEMORY BARRIERS:\r
   - StoreStore: Flushes prior writes before volatile write.\r
   - StoreLoad: Heaviest barrier; separates writes from subsequent reads.\r
   - LoadLoad & LoadStore: Ensures volatile read happens before subsequent ops.\r
   - Guarantees Safe Publication: Normal variables written before volatile are visible!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,v=[{question:"How do JMM Memory Barriers (Memory Fences) enforce safe publication when writing and reading volatile variables?",shortAnswer:"The JVM inserts hardware memory barriers around volatile operations: 1. 'Before a volatile write': A 'StoreStore' barrier is emitted to ensure all preceding normal writes (e.g. initializing 'data = 9999') are fully flushed to memory before the volatile variable ('published = true') is updated. 2. 'After a volatile write': A 'StoreLoad' barrier prevents the volatile write from reordering with subsequent reads. 3. 'After a volatile read': A 'LoadLoad' and 'LoadStore' barrier ensures that subsequent reads (e.g. reading 'data') cannot be reordered before the volatile read. This guarantee is known as 'Safe Publication'.",explanation:"Core JMM memory barrier matrix specification (JSR-133 Cookbook).",hint:"StoreStore barriers flush prior writes before volatile writes; LoadLoad/LoadStore barriers prevent reordering after volatile reads.",level:"Advanced",codeExample:"data = 42; // StoreStore fence inserted before: volatileReady = true;"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_006 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Memory Barriers"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"volatile"})," Guarantee 2: Memory Barriers & Instruction Fences"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Dissect low-level CPU instruction fences: examining StoreStore, StoreLoad, LoadLoad, and LoadStore memory barriers and achieving safe concurrent object publication."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:h,title:"VolatileMemoryBarriersInstructionFencesDemo.java",highlightLines:[7,10,13,14,18,19,20,24,25,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Memory Barriers FAQs",questions:v})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:p,title:"Module 008_006 Topic 7: volatile Memory Barriers",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_006_topic7_volatile_memory_barriers_note.txt"})}),e.jsx(n,{note:"Volatile doesn't just make itself visible—it acts as a guard fence! Any normal variables you set BEFORE writing to a volatile variable are also guaranteed to be safely published and visible to other threads! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),x=`/**\r
 * Java Core Tutorial - Module 008_006: JMM, volatile, Atomics & CAS\r
 * Topic 8: Why volatile Does NOT Guarantee Atomicity: The volatile count++ Fallacy\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class VolatileNonAtomicityTrapDemo {\r
\r
    // VOLATILE VARIABLE (Guarantees visibility, but NOT atomicity!):\r
    private static volatile int volatileCounter = 0;\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: THE volatile NON-ATOMICITY FALLACY - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Runnable task = () -> {\r
            for (int i = 0; i < 50_000; i++) {\r
                // 'volatileCounter++' is STILL NOT ATOMIC!\r
                // 1. Read volatile variable (volatile read from RAM)\r
                // 2. Add 1 in CPU register (register calculation)\r
                // 3. Write back to volatile variable (volatile write to RAM)\r
                // Even though steps 1 and 3 are volatile, THE 3 STEPS TOGETHER ARE NOT ATOMIC!\r
                volatileCounter++;\r
            }\r
        };\r
\r
        Thread t1 = new Thread(task, "Thread-1");\r
        Thread t2 = new Thread(task, "Thread-2");\r
\r
        t1.start();\r
        t2.start();\r
\r
        t1.join();\r
        t2.join();\r
\r
        System.out.println(">>> EXPERIMENT RESULTS (50,000 + 50,000 Expected = 100,000):");\r
        System.out.printf("  Actual Final volatileCounter Value: %,d (DATA CORRUPTED!)%n", volatileCounter);\r
\r
        System.out.println("\\n>>> WHY volatile FAILED TO PROTECT THE COUNTER:");\r
        System.out.println("  - volatile guarantees VISIBILITY (you read the latest value).");\r
        System.out.println("  - volatile DOES NOT guarantee MUTUAL EXCLUSION or ATOMICITY (two threads can read the same value simultaneously, increment, and write back the same number).");\r
        System.out.println("  - For compound operations (Read-Modify-Write), use 'AtomicInteger' or 'synchronized'!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_006: JMM, volatile, Atomics & CAS\r
Topic 8: volatile Non-Atomicity Fallacy\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. VOLATILE NON-ATOMICITY:\r
   - 'volatile' guarantees: VISIBILITY & ORDERING.\r
   - 'volatile' DOES NOT guarantee: ATOMICITY.\r
   - 'count++' has 3 steps (Read → Modify → Write) which still interleave.\r
   - Never use volatile for counters or accumulators.\r
   - Solution: Use 'AtomicInteger' or 'synchronized'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,g=[{question:"Why does declaring 'volatile int count = 0;' fail to make 'count++' thread-safe under concurrent execution?",shortAnswer:"'volatile' guarantees only Memory Visibility (that reads and writes go directly to main memory); it does NOT provide Mutual Exclusion or Atomicity. The 'count++' operation is a compound Read-Modify-Write sequence composed of 3 distinct bytecode instructions: (1) read value from memory, (2) increment register, (3) write back to memory. Even though the read and write operations are volatile, multiple threads can execute step 1 simultaneously, calculate the same incremented value in step 2, and write back the identical value in step 3, causing lost updates.",explanation:"Number one most frequent technical interview trap regarding volatile.",hint:"volatile provides visibility, not atomicity; count++ is 3 separate instructions that interleave.",level:"Intermediate",codeExample:"volatile int count = 0; count++; // NOT thread-safe! Use AtomicInteger instead."}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_006 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Non-Atomicity Trap"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Why ",e.jsx("code",{className:"text-rose-400 font-mono",children:"volatile"})," Does NOT Guarantee Atomicity (",e.jsx("code",{className:"text-rose-400 font-mono",children:"count++"})," Fallacy)"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Expose the #1 concurrency misconception: analyzing why volatile memory visibility cannot protect compound Read-Modify-Write ",e.jsx("code",{className:"text-rose-300 font-mono",children:"count++"})," operations from lost update data corruption."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:x,title:"VolatileNonAtomicityTrapDemo.java",highlightLines:[7,10,13,14,21,22,23,33,34]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"volatile Non-Atomicity FAQs",questions:g})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:b,title:"Module 008_006 Topic 8: volatile Non-Atomicity Fallacy",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_006_topic8_volatile_non_atomicity_note.txt"})}),e.jsx(n,{note:"This is the biggest trap in all of Java! Junior developers think: 'If I make my counter volatile, it will be thread-safe!' WRONG! Volatile gives you fresh eyes to read data, but it does NOT stop someone else from writing at the same time! Use AtomicInteger for counters! — Sukanta Hui"})]})}const L=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 008_006: JMM, volatile, Atomics & CAS\r
 * Topic 9: Valid Use Cases for volatile: Flags & Double-Checked Locking Singleton\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
// 1. PRODUCTION-GRADE DOUBLE-CHECKED LOCKING SINGLETON (Safe Publication with volatile):\r
class CentralTaxRegistrySingleton {\r
\r
    // CRITICAL: MUST BE 'volatile' TO PREVENT PARTIAL INITIALIZATION REORDERING!\r
    private static volatile CentralTaxRegistrySingleton instance = null;\r
\r
    private final String hqLocation;\r
\r
    private CentralTaxRegistrySingleton() {\r
        this.hqLocation = "Barrackpore Central Hub, West Bengal";\r
        // Simulating heavy initialization\r
    }\r
\r
    public static CentralTaxRegistrySingleton getInstance() {\r
        // First check (no synchronization for 99.9% of calls!):\r
        if (instance == null) {\r
            synchronized (CentralTaxRegistrySingleton.class) {\r
                // Second check (inside lock to ensure only 1 thread instantiates):\r
                if (instance == null) {\r
                    // Without 'volatile', JVM can reorder 'instance = memory_address'\r
                    // BEFORE constructor finishes, exposing a half-initialized object to other threads!\r
                    instance = new CentralTaxRegistrySingleton();\r
                }\r
            }\r
        }\r
        return instance;\r
    }\r
\r
    public String getHqLocation() { return hqLocation; }\r
}\r
\r
public class ValidVolatileUseCasesDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: VALID USE CASES FOR volatile & DCL - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        CentralTaxRegistrySingleton registry = CentralTaxRegistrySingleton.getInstance();\r
        System.out.println(">>> Singleton Initialized Safely via volatile DCL:");\r
        System.out.println("  Location: " + registry.getHqLocation());\r
\r
        System.out.println("\\n>>> THE 2 CANONICAL VALID USE CASES FOR volatile IN JAVA:");\r
        System.out.println("  1. Status / Shutdown Flags        : 'private volatile boolean running = true;' (Simple read/write flag with no compound mutations).");\r
        System.out.println("  2. Double-Checked Locking (DCL)  : 'private static volatile Singleton instance;' (Prevents out-of-order partial initialization).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_006: JMM, volatile, Atomics & CAS\r
Topic 9: Valid volatile Use Cases & DCL\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. VALID USE CASES FOR VOLATILE:\r
   - 1. Simple Boolean Flags: 'volatile boolean shutdown = false'.\r
   - 2. Double-Checked Locking (DCL): 'private static volatile Singleton instance'.\r
   - Why DCL needs volatile: Prevents reordering of constructor execution and pointer assignment.\r
   - Eliminates 'Partially Initialized Object' concurrency security vulnerabilities.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,A=[{question:"Why is the 'volatile' keyword mandatory on the singleton instance variable in the Double-Checked Locking (DCL) pattern?",shortAnswer:"In Java, 'instance = new Singleton()' is not an atomic operation. Under the hood, it executes in 3 steps: (1) allocate memory, (2) execute constructor, (3) assign memory reference to 'instance'. Without 'volatile', the compiler and CPU are allowed to reorder steps 2 and 3 ('allocate' → 'assign' → 'execute constructor'). If reordered, Thread B performing the first 'if (instance == null)' check may observe a non-null reference before Thread A's constructor has finished running, causing Thread B to use a corrupted, half-initialized object.",explanation:"Classic Double-Checked Locking broken algorithm in pre-Java 5 and its volatile resolution in JSR-133.",hint:"Prevents instruction reordering where the memory address is assigned before the constructor finishes, exposing half-initialized objects.",level:"Advanced",codeExample:"private static volatile Singleton instance; // Mandatory volatile in DCL"}];function w(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_006 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"DCL & Flags"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Valid Use Cases for ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"volatile"}),": Status Flags & Double-Checked Locking"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Construct production singletons: analyzing the mechanics of Double-Checked Locking (DCL) and discovering why ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"volatile"})," is mandatory to prevent partially-initialized object exposures."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"ValidVolatileUseCasesDemo.java",highlightLines:[7,10,11,20,21,22,25,26,38,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"volatile Use Cases FAQs",questions:A})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:T,title:"Module 008_006 Topic 9: Valid volatile Use Cases & DCL",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_006_topic9_valid_volatile_use_cases_note.txt"})}),e.jsx(n,{note:"If you ever write a Double-Checked Locking singleton without the word 'volatile', your code has a hidden landmine! Without volatile, another thread can read an object before its constructor has finished running! Always make your DCL instance volatile! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:w},Symbol.toStringTag,{value:"Module"}));export{M as T,N as a,R as b,L as c,O as d};
