import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
 * Topic 0: Concurrency vs Parallelism: Time-Slicing vs True Multi-Core Simultaneity\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class ConcurrencyVsParallelismDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: CONCURRENCY vs PARALLELISM - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        int availableCores = Runtime.getRuntime().availableProcessors();\r
        System.out.println(">>> 1. Hardware Architecture Metrics:");\r
        System.out.println("  Available Hardware CPU Cores / SMT Threads: " + availableCores);\r
\r
        System.out.println("\\n>>> 2. CONCURRENCY vs PARALLELISM DEFINITION:");\r
        System.out.println("  - CONCURRENCY (Dealing with lots of things at once - Rob Pike):");\r
        System.out.println("    * Structure/Design: Interleaving multiple tasks on a single CPU core via OS Context Switching (Time-Slicing).");\r
        System.out.println("    * Illusion of Simultaneity: Rapid switching makes tasks appear to run at the same time.");\r
        System.out.println();\r
        System.out.println("  - PARALLELISM (Doing lots of things at once):");\r
        System.out.println("    * Hardware Execution: Physically executing multiple instructions simultaneously across distinct physical CPU cores.");\r
        System.out.println("    * Requires Multi-Core Hardware: Truly runs at the exact same physical nanosecond!");\r
\r
        System.out.println("\\n>>> REAL-WORLD ANALOGY (Barrackpore AccoTax Office):");\r
        System.out.println("  - Concurrency : 1 Accountant (Single Core) switching between Swadeep's GST filing and Tuhina's Tax Audit every 5 minutes.");\r
        System.out.println("  - Parallelism : 2 Accountants (Dual Core) filing Swadeep's and Tuhina's returns at the exact same time on separate desks!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
Topic 0: Concurrency vs Parallelism\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CONCURRENCY vs PARALLELISM:\r
   - Concurrency: Dealing with many tasks (interleaved time-slicing on 1 core).\r
   - Parallelism: Doing many tasks simultaneously (across multiple CPU cores).\r
   - Java threads can be concurrent (1 core) or parallel (multi-core).\r
   - Query cores: 'Runtime.getRuntime().availableProcessors()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"What is the fundamental difference between 'Concurrency' and 'Parallelism' in computing?",shortAnswer:"'Concurrency' is about 'structure'—managing multiple tasks by interleaving their execution over time (such as time-slicing via OS context switching on a single CPU core). 'Parallelism' is about 'execution'—physically running multiple computations simultaneously at the exact same instant across multiple distinct hardware CPU cores.",explanation:"Classic computer systems distinction formulated famously by Rob Pike.",hint:"Concurrency is dealing with many tasks (interleaved time-slicing); Parallelism is executing many tasks simultaneously on multiple cores.",level:"Beginner",codeExample:"int cores = Runtime.getRuntime().availableProcessors(); // Enables hardware parallelism"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_001 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Concurrency vs Parallelism"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["What is ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Concurrency"})," vs ",e.jsx("code",{className:"text-sky-400 font-mono",children:"Parallelism"}),": Time-Slicing vs Multi-Core Execution"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Welcome to Segment 8: Multithreading & Concurrency! Differentiate single-core interleaved time-slicing (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Concurrency"}),") from true simultaneous hardware multi-core computation (",e.jsx("code",{className:"text-sky-300 font-mono",children:"Parallelism"}),")."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"ConcurrencyVsParallelismDemo.java",highlightLines:[7,10,13,14,18,19,23,24,28,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Concurrency vs Parallelism FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:i,title:"Module 008_001 Topic 0: Concurrency vs Parallelism",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_001_topic0_concurrency_vs_parallelism_note.txt"})}),e.jsx(r,{note:"Welcome to Segment 8: Multithreading & Concurrency! Think of Concurrency like juggling 3 balls with 1 hand (switching rapidly), while Parallelism is juggling with 3 people at the same time (multiple CPU cores)! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
 * Topic 1: Process vs Thread: Memory Address Isolation vs Shared Memory Concurrency\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class ProcessVsThreadComparisonDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: PROCESS vs THREAD COMPARISON - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        long pid = ProcessHandle.current().pid();\r
        System.out.println(">>> 1. Current Running OS Process ID (PID): " + pid);\r
        System.out.println("  Active JVM Threads in this Process   : " + Thread.activeCount());\r
\r
        System.out.println("\\n>>> 2. PROCESS vs THREAD ARCHITECTURAL COMPARISON:");\r
        System.out.println("+--------------------+-----------------------------------+-----------------------------------+");\r
        System.out.println("| Feature            | Process (Heavyweight)             | Thread (Lightweight Sub-Process)  |");\r
        System.out.println("+--------------------+-----------------------------------+-----------------------------------+");\r
        System.out.println("| Memory Space       | Isolated virtual address space    | Shares JVM Heap & Metaspace       |");\r
        System.out.println("| Creation Cost      | High (OS forks address space)     | Low (~1 MB thread stack allocation|");\r
        System.out.println("| Context Switch     | Slow (Flushes CPU TLB & registers)| Fast (Swaps registers and stack)  |");\r
        System.out.println("| Communication      | IPC (Pipes, Sockets, Shared Mem)  | Direct shared object references   |");\r
        System.out.println("| Crash Impact       | Isolated (Does not crash other OS)| Crashes entire process if fatal   |");\r
        System.out.println("+--------------------+-----------------------------------+-----------------------------------+");\r
\r
        System.out.println("\\n>>> SUMMARY: A Process is an execution container; a Thread is the execution unit inside it!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
Topic 1: Process vs Thread\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PROCESS vs THREAD:\r
   - Process: Heavyweight, isolated memory space, high creation/switch cost.\r
   - Thread: Lightweight, shares heap memory within 1 process, fast switch.\r
   - 1 Java Process (JVM) contains many concurrent Threads.\r
   - Threads communicate directly via shared heap references.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"Explain the key differences between an Operating System 'Process' and a Java 'Thread'.",shortAnswer:"A 'Process' is an independent heavyweight program executing in its own isolated memory address space; processes communicate via complex Inter-Process Communication (IPC) and a crash in one does not affect others. A 'Thread' is a lightweight unit of execution within a process that shares the JVM Heap, Metaspace, and open file handles with other threads in that same process, communicating easily via shared objects with fast context switching.",explanation:"Core operating systems and multithreading foundation question.",hint:"Processes have isolated memory spaces; threads share heap memory within the same process.",level:"Beginner",codeExample:"long pid = ProcessHandle.current().pid(); // OS Process ID"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_001 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Process vs Thread"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Process"})," vs ",e.jsx("code",{className:"text-sky-400 font-mono",children:"Thread"}),": Address Space Isolation vs Shared Memory Concurrency"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Understand runtime boundaries: contrasting isolated OS process address spaces and Inter-Process Communication against lightweight in-process shared memory threads."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"ProcessVsThreadComparisonDemo.java",highlightLines:[7,10,13,14,15,19,20,21,22,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Process vs Thread FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 008_001 Topic 1: Process vs Thread",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_001_topic1_process_vs_thread_note.txt"})}),e.jsx(r,{note:"Think of an OS Process like an entire house with its own private address and fence. Inside the house, the family members are Threads—they share the kitchen (Heap memory) and living room, but each person has their own private notebook (Call Stack)! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),h=`/**\r
 * Java Core Tutorial - Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
 * Topic 2: Thread Memory Architecture: Shared Heap vs Private Call Stack & PC Register\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class ThreadMemoryArchitectureDemo {\r
\r
    // 1. SHARED HEAP DATA (Accessible by ALL Threads -> Vulnerable to Race Conditions!):\r
    private static int sharedAccountBalance = 50000;\r
\r
    public static void processTransaction(String studentName, int amount) {\r
        // 2. PRIVATE CALL STACK DATA (Local Variables -> 100% Thread-Safe!):\r
        int localFee = amount + 500; // Allocated exclusively on calling thread's private stack!\r
        System.out.printf("[%s Thread] Processing Local Fee: ₹%d (On Private Stack)%n", studentName, localFee);\r
\r
        // Modifying shared heap state:\r
        sharedAccountBalance += localFee;\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: THREAD MEMORY ARCHITECTURE (HEAP vs STACK) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        processTransaction("Swadeep", 2000);\r
        processTransaction("Tuhina", 3000);\r
\r
        System.out.println("\\n>>> SHARED HEAP BALANCE AFTER TRANSACTIONS: ₹" + sharedAccountBalance);\r
\r
        System.out.println("\\n>>> JVM THREAD MEMORY BREAKDOWN:");\r
        System.out.println("  1. SHARED ACROSS ALL THREADS:");\r
        System.out.println("     - Java Heap Memory : Stores all object instances (new Student()) and static fields.");\r
        System.out.println("     - Metaspace        : Stores loaded class definitions, method bytecode, and constants.");\r
        System.out.println();\r
        System.out.println("  2. PRIVATE PER THREAD (ISOLATED):");\r
        System.out.println("     - Call Stack       : Stores stack frames for method invocations, local primitive variables, and object references.");\r
        System.out.println("     - PC Register      : Program Counter tracking the memory address of the next bytecode instruction to execute.");\r
        System.out.println("     - Native Stack     : For JNI C/C++ library invocations.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,p=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
Topic 2: Thread Memory Architecture\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JVM MEMORY FOR THREADS:\r
   - Shared Areas: Heap Memory (objects, static fields) & Metaspace.\r
   - Private Areas: Call Stack (local variables) & PC Register.\r
   - Local variables inside methods are inherently thread-safe (on private stack).\r
   - Shared heap objects require synchronization to prevent race conditions.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"Which memory areas in the JVM are shared across all threads, and which memory areas are private to each individual thread?",shortAnswer:"1. 'Shared across all threads': The Java Heap (storing all instantiated objects and static fields) and Metaspace (storing class metadata and constant pools). 2. 'Private per thread': The Thread Call Stack (storing method frames, local variables, and return addresses), the Program Counter (PC) Register (tracking current bytecode instruction address), and Native Method Stacks.",explanation:"Core JVM memory specification (JSR-133 and JVM Specification Chapter 2).",hint:"Heap and Metaspace are shared; Call Stack and PC Register are private to each thread.",level:"Intermediate",codeExample:"int local = 10; // Private on Thread Stack | static Object shared = new Object(); // Shared on Heap"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_001 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Thread Memory Layout"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Thread Memory Architecture: Shared ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Heap"})," vs Private ",e.jsx("code",{className:"text-sky-400 font-mono",children:"Call Stack"})," & ",e.jsx("code",{className:"text-purple-400 font-mono",children:"PC Register"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Trace low-level JVM memory partitioning: distinguishing globally accessible Heap/Metaspace allocations from isolated per-thread Call Stacks and instruction pointer registers."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:h,title:"ThreadMemoryArchitectureDemo.java",highlightLines:[7,10,13,14,18,19,27,28,32,33]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Thread Memory FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:p,title:"Module 008_001 Topic 2: Thread Memory Architecture",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_001_topic2_thread_memory_architecture_note.txt"})}),e.jsx(r,{note:"Remember this golden rule: Local variables created inside a method are 100% thread-safe because they live on that thread's private stack! Concurrency bugs only happen when multiple threads touch shared objects in the Heap! — Sukanta Hui"})]})}const k=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),T=`/**\r
 * Java Core Tutorial - Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
 * Topic 3: Thread Lifecycle: The 6 States of java.lang.Thread.State Enum Overview\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class ThreadLifecycleStateEnumOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: java.lang.Thread.State ENUM OVERVIEW - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 6 FORMAL STATES OF A JAVA THREAD (Thread.State):");\r
        for (Thread.State state : Thread.State.values()) {\r
            System.out.printf("  State %-15s : ", state.name());\r
            switch (state) {\r
                case NEW           -> System.out.println("Thread instantiated ('new Thread()'), but start() not yet called.");\r
                case RUNNABLE      -> System.out.println("Executing on CPU or waiting in OS ready queue to run.");\r
                case BLOCKED       -> System.out.println("Waiting to acquire an intrinsic monitor lock (synchronized block).");\r
                case WAITING       -> System.out.println("Waiting indefinitely for another thread (wait(), join(), LockSupport.park()).");\r
                case TIMED_WAITING -> System.out.println("Waiting up to a specified timeout (sleep(ms), wait(ms), join(ms)).");\r
                case TERMINATED    -> System.out.println("Execution completed run() or exited due to uncaught exception.");\r
            }\r
        }\r
\r
        System.out.println("\\n>>> HOW TO QUERY THREAD STATE PROGRAMMATICALLY:");\r
        Thread current = Thread.currentThread();\r
        System.out.printf("  Current Thread '%s' State: %s%n", current.getName(), current.getState());\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
Topic 3: Thread Lifecycle Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 6 THREAD STATES:\r
   - NEW: instantiated, not started.\r
   - RUNNABLE: running or ready to run on CPU.\r
   - BLOCKED: waiting for 'synchronized' monitor lock.\r
   - WAITING: waiting indefinitely ('wait()', 'join()').\r
   - TIMED_WAITING: waiting for duration ('sleep()', 'wait(t)').\r
   - TERMINATED: dead/finished.\r
   - Query state: 'thread.getState()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,S=[{question:"List all 6 thread states defined in the 'java.lang.Thread.State' enum and briefly explain what causes each state.",shortAnswer:"1. 'NEW': Thread object created but 'start()' not yet called. 2. 'RUNNABLE': executing on CPU or eligible to run in OS queue. 3. 'BLOCKED': waiting to acquire an intrinsic monitor lock ('synchronized'). 4. 'WAITING': waiting indefinitely for notification from another thread ('wait()', 'join()'). 5. 'TIMED_WAITING': waiting with a finite timeout ('sleep(ms)', 'join(ms)', 'wait(ms)'). 6. 'TERMINATED': run method has finished executing.",explanation:"Complete specification of java.lang.Thread.State in the JVM.",hint:"NEW, RUNNABLE, BLOCKED, WAITING, TIMED_WAITING, TERMINATED.",level:"Intermediate",codeExample:"Thread.State state = thread.getState(); // Returns one of 6 enum values"}];function N(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_001 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Thread Lifecycle"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Thread Lifecycle: The 6 States of ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.lang.Thread.State"})," Enum"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master state transition mechanics: exploring the 6 formal lifecycle stages (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"NEW"}),", ",e.jsx("code",{className:"text-sky-300 font-mono",children:"RUNNABLE"}),", ",e.jsx("code",{className:"text-rose-300 font-mono",children:"BLOCKED"}),", ",e.jsx("code",{className:"text-purple-300 font-mono",children:"WAITING"}),", ",e.jsx("code",{className:"text-amber-300 font-mono",children:"TIMED_WAITING"}),", ",e.jsx("code",{className:"text-slate-300 font-mono",children:"TERMINATED"}),")."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:T,title:"ThreadLifecycleStateEnumOverviewDemo.java",highlightLines:[7,10,13,14,15,16,17,18,19,20,26,27]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Thread Lifecycle FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:g,title:"Module 008_001 Topic 3: Thread Lifecycle Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_001_topic3_thread_lifecycle_overview_note.txt"})}),e.jsx(r,{note:"A Java thread is like a train journey: it is built at the station (NEW), moves on the tracks (RUNNABLE), stops at red signals for locks (BLOCKED), waits for passengers (WAITING / TIMED_WAITING), and arrives at the terminal (TERMINATED)! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
 * Topic 4: Thread Lifecycle States: NEW & RUNNABLE (Ready vs Running)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class NewAndRunnableStatesDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: NEW & RUNNABLE THREAD STATES - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. STATE: NEW (Object allocated on heap, but start() has NOT been called):\r
        Thread workerThread = new Thread(() -> {\r
            // Inside run() method:\r
            System.out.println("  [Inside Worker Thread] Executing task on CPU core...");\r
            for (int i = 0; i < 1_000_000; i++) {\r
                // Busy computing\r
            }\r
        }, "Worker-Barrackpore");\r
\r
        System.out.println(">>> 1. Thread Instantiated (Before start()):");\r
        System.out.println("  workerThread.getState() : " + workerThread.getState() + " (NEW)");\r
\r
        // 2. STATE: RUNNABLE (start() invoked -> registered with OS thread scheduler):\r
        workerThread.start();\r
\r
        System.out.println("\\n>>> 2. Thread Started (After start()):");\r
        System.out.println("  workerThread.getState() : " + workerThread.getState() + " (RUNNABLE)");\r
\r
        workerThread.join(); // Wait for completion\r
\r
        System.out.println("\\n>>> THE TWO SUB-STATES OF RUNNABLE IN THE OS:");\r
        System.out.println("  - READY   : The thread is waiting in the OS run-queue for its CPU time-slice.");\r
        System.out.println("  - RUNNING : The CPU core is currently executing instructions from the thread's PC register.");\r
        System.out.println("  - Note    : The JVM combines both Ready and Running into a single 'Thread.State.RUNNABLE' state.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,A=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
Topic 4: NEW and RUNNABLE States\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. NEW & RUNNABLE STATES:\r
   - NEW: Thread instance created ('new Thread()'), OS thread not allocated yet.\r
   - RUNNABLE: 'start()' invoked; allocated native OS thread.\r
   - RUNNABLE encompasses both 'Ready' (in OS queue) and 'Running' (on CPU core).\r
   - Calling 'start()' on a thread twice throws 'IllegalThreadStateException'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"Why does the JVM's 'Thread.State' enum combine both 'Ready to Run' and 'Currently Running' into a single 'RUNNABLE' state?",shortAnswer:"Because the underlying Operating System's kernel thread scheduler switches threads between 'Ready' (waiting in the CPU queue for a time-slice) and 'Running' (actively executing instructions on a core) millions of times per second. Trying to track whether a thread is actively running or ready-to-run inside the JVM would incur unacceptable synchronization and polling overhead. Thus, Java models both as 'RUNNABLE'.",explanation:"Standard JVM OS-level abstraction design rationale.",hint:"OS kernel switches threads between ready and running millions of times a second; tracking both inside the JVM would be too slow.",level:"Intermediate",codeExample:"Thread t = new Thread(task); t.getState(); // NEW; t.start(); t.getState(); // RUNNABLE"}];function E(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_001 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"NEW & RUNNABLE States"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Thread Lifecycle: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"NEW"})," & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"RUNNABLE"})," (Ready vs Running)"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Trace thread inception: transitioning from unstarted heap allocation (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"NEW"}),") to OS kernel scheduling and CPU time-slicing (",e.jsx("code",{className:"text-sky-300 font-mono",children:"RUNNABLE"}),")."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"NewAndRunnableStatesDemo.java",highlightLines:[7,10,14,15,23,24,27,28,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"NEW & RUNNABLE FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:A,title:"Module 008_001 Topic 4: NEW and RUNNABLE States",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_001_topic4_new_and_runnable_states_note.txt"})}),e.jsx(r,{note:"When you type 'new Thread()', the thread is just a plain Java object sitting in heap memory (NEW). Only after you call 'start()' does the JVM create an actual OS thread and move it to RUNNABLE! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:E},Symbol.toStringTag,{value:"Module"}));export{j as T,w as a,k as b,P as c,M as d};
