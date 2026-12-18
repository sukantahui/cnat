import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as a,T as n}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 008_009: Virtual Threads (Java 21+ Project Loom)\r
 * Topic 0: The Fundamental Limitations of Platform (OS) Threads: 1:1 Kernel Binding & Memory Walls\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.virtualthreads;\r
\r
public class PlatformThreadsLimitationsDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: PLATFORM (OS) THREAD BOTTLENECKS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 3 FATAL BOTTLENECKS OF PLATFORM (OS) THREADS (Java 1.0 - 20):");\r
        System.out.println();\r
        System.out.println("  1. 1:1 Kernel Mapping:");\r
        System.out.println("     - Every 'java.lang.Thread' is a thin wrapper around a physical OS Kernel Thread.");\r
        System.out.println("     - Creating, switching, and destroying threads requires expensive OS kernel context switches (~1–2 microseconds per switch).");\r
        System.out.println();\r
        System.out.println("  2. Massive Memory Footprint (~1 MB Call Stack):");\r
        System.out.println("     - The OS allocates a static ~1 MB stack per platform thread, regardless of how simple the task is.");\r
        System.out.println("     - 5,000 threads = ~5 GB of native RAM consumed by idle stacks alone!");\r
        System.out.println();\r
        System.out.println("  3. Scalability Ceiling (~5,000–10,000 Threads Max):");\r
        System.out.println("     - Most Linux/Windows production servers exhaust OS file descriptors and memory beyond 5,000 platform threads.");\r
        System.out.println();\r
        System.out.println(">>> THE REVOLUTION: PROJECT LOOM & VIRTUAL THREADS (Java 21+ LTS)!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_009: Virtual Threads (Java 21+)\r
Topic 0: Platform Thread Limitations\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. PLATFORM (OS) THREAD BOTTLENECKS:\r
   - 1:1 mapping to OS kernel threads.\r
   - ~1 MB native stack memory per thread.\r
   - High OS kernel context-switch cost (~2000 cycles).\r
   - Hard limit: ~5,000–10,000 threads per JVM before OOM crash.\r
   - Solution: Java 21 Virtual Threads (Project Loom)!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"Why do traditional Java Platform (OS) Threads have a strict scalability ceiling of ~5,000 to 10,000 threads per JVM instance?",shortAnswer:"Traditional Java platform threads have a direct 1:1 mapping to underlying OS kernel threads. Each platform thread reserves a fixed ~1 MB native call stack and incurs expensive OS kernel context switching overhead. As thread counts exceed ~5,000 to 10,000, native memory consumption exceeds several gigabytes and the OS scheduler spends more CPU time thrashing thread context switches than executing actual application business logic.",explanation:"Core motivation behind Project Loom in Java 21+.",hint:"1:1 OS kernel mapping, ~1 MB native call stack per thread, and heavy kernel context switching overhead.",level:"Intermediate",codeExample:"// Platform Thread: 1 Java Thread = 1 OS Kernel Thread (~1MB stack)"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_009 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Platform Thread Limits"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Limitations of ",e.jsx("code",{className:"text-rose-400 font-mono",children:"Platform (OS) Threads"}),": 1:1 Kernel Mapping & 1MB Stack Costs"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Analyze legacy concurrency bottlenecks: examining 1:1 OS kernel mappings, the ~1 MB native stack memory wall, and the 5,000-thread ceiling in enterprise servers."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"PlatformThreadsLimitationsDemo.java",highlightLines:[7,10,13,14,18,19,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Platform Thread Limits FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:o,title:"Module 008_009 Topic 0: Platform Thread Limitations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_009_topic0_platform_thread_limitations_note.txt"})}),e.jsx(n,{note:"For 28 years (from Java 1.0 until Java 21), every thread in Java was a heavy OS kernel thread costing 1 MB of RAM! That meant a server could only handle a few thousand users before running out of memory! Project Loom changes everything! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),d=`/**\r
 * Java Core Tutorial - Module 008_009: Virtual Threads (Java 21+ Project Loom)\r
 * Topic 1: The Thread-per-Request Scaling Bottleneck in Web Servers (Tomcat, Spring MVC)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.virtualthreads;\r
\r
public class ThreadPerRequestBottleneckDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: THREAD-PER-REQUEST BOTTLENECK IN TOMCAT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE TRADITIONAL SERVLET THREAD-PER-REQUEST MODEL (Spring MVC / Tomcat):");\r
        System.out.println("  1. Tomcat allocates a fixed pool of 200 OS worker threads ('maxThreads=200').");\r
        System.out.println("  2. Request 1 arrives -> Worker Thread #1 accepts and executes SQL query (Blocks 200 ms for database).");\r
        System.out.println("  3. While blocking on SQL I/O, Worker Thread #1 IS FROZEN DOING ZERO CPU WORK, but still monopolizes 1 MB of RAM!");\r
        System.out.println();\r
        System.out.println(">>> THE TRAFFIC SPIKE CLIFF:");\r
        System.out.println("  - If 500 concurrent users request tax reports simultaneously:");\r
        System.out.println("    * 200 users occupy all 200 worker threads (all 200 threads blocked waiting for DB I/O).");\r
        System.out.println("    * Remaining 300 requests are placed in Tomcat's accept-queue ('acceptCount=100').");\r
        System.out.println("    * Queue overflows -> Incoming users receive HTTP 503 Service Unavailable or Connection Timeout!");\r
        System.out.println();\r
        System.out.println(">>> THE IRONY: CPU USAGE IS ONLY 5%! The server crashed from THREAD STARVATION, not CPU saturation!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,c=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_009: Virtual Threads (Java 21+)\r
Topic 1: Thread-per-Request Bottleneck\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THREAD-PER-REQUEST BOTTLENECK:\r
   - Tomcat allocates ~200 OS worker threads.\r
   - Each thread blocks while waiting for DB / HTTP I/O (sleeping).\r
   - All 200 threads exhausted → Server rejects incoming requests (503).\r
   - Server crashes despite having 95% CPU capacity unused!\r
   - Solved by Virtual Threads which unmount during I/O blocking.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"Why does the traditional 'Thread-per-Request' architecture (e.g. standard Tomcat with 200 worker threads) fail under high concurrent I/O workloads?",shortAnswer:"In the Thread-per-Request model, each incoming HTTP request ties up one dedicated OS platform thread from the pool (default 200 threads). When handling I/O-bound tasks (e.g. database queries or third-party REST calls taking 200ms), all 200 threads block and sleep waiting for network packets. While the CPU cores sit nearly idle (e.g. 5% CPU utilization), all threads are occupied, causing subsequent incoming requests to queue up, time out, and fail with HTTP 503 errors (Thread Starvation).",explanation:"Analysis of traditional I/O blocking bottlenecks in enterprise Java web applications.",hint:"Threads block on I/O while doing zero CPU work, exhausting the thread pool and rejecting incoming users.",level:"Intermediate",codeExample:"// Tomcat maxThreads=200 → 201st concurrent blocking request must wait in queue!"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_009 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Thread-per-Request"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-amber-400 font-mono",children:"Thread-per-Request"})," Scaling Bottleneck in Web Servers (Tomcat / Spring)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Dissect enterprise server failures: analyzing why blocking database I/O starves fixed 200-worker thread pools and causes connection dropouts while CPU cores sit idle."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:d,title:"ThreadPerRequestBottleneckDemo.java",highlightLines:[7,10,13,14,18,19,20,25,26]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Thread-per-Request FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:c,title:"Module 008_009 Topic 1: Thread-per-Request Bottleneck",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_009_topic1_thread_per_request_bottleneck_note.txt"})}),e.jsx(n,{note:"In Tomcat, if 200 students are waiting for a slow GST database response, all 200 server threads are sleeping! When student #201 arrives, Tomcat rejects them with 'Server Busy'—even though your CPU is 95% idle! That is the classic Thread-per-Request bottleneck! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 008_009: Virtual Threads (Java 21+ Project Loom)\r
 * Topic 2: Reactive Programming (WebFlux/RxJava) vs Virtual Threads: Complexity vs Simplicity\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.virtualthreads;\r
\r
public class ReactiveVsVirtualThreadsComparisonDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: REACTIVE PROGRAMMING vs VIRTUAL THREADS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println("+-------------------+-----------------------------------+-----------------------------------+");\r
        System.out.println("| Architectural Axis| Reactive Frameworks (WebFlux)     | Virtual Threads (Java 21+ Loom)   |");\r
        System.out.println("+-------------------+-----------------------------------+-----------------------------------+");\r
        System.out.println("| Programming Model | Asynchronous Non-Blocking Mono/Flux| Straightforward Synchronous Code  |");\r
        System.out.println("| Code Readability  | Complex nested lambda pipelines   | Simple, clean, sequential code    |");\r
        System.out.println("| Debugging & Stacks| Broken, fragmented stack traces   | Clean, standard JVM stack traces  |");\r
        System.out.println("| ThreadLocal & IDE | Incompatible / Context Propagation| 100% Compatible with ThreadLocal  |");\r
        System.out.println("| Learning Curve    | Extremely steep (Mono, Flux, Zip) | ZERO learning curve (Plain Java!) |");\r
        System.out.println("| Throughput        | Very High                         | Equally High (Millions of threads)|");\r
        System.out.println("+-------------------+-----------------------------------+-----------------------------------+");\r
        System.out.println();\r
        System.out.println(">>> THE VERDICT (Ron Pressler, Project Loom Lead):");\r
        System.out.println("  - 'Virtual Threads bring reactive throughput without abandoning the simple synchronous Java programming model!'");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,p=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_009: Virtual Threads (Java 21+)\r
Topic 2: Reactive vs Virtual Threads\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. REACTIVE vs VIRTUAL THREADS:\r
   - Reactive (WebFlux): High throughput, but complex async pipelines & broken stack traces.\r
   - Virtual Threads (Java 21): High throughput WITH simple synchronous Java code!\r
   - Write sequential code: 'User user = fetchUser();'\r
   - Full compatibility with existing JDBC, JPA, and debugging tools.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"Why do Virtual Threads render Reactive Programming frameworks (like Spring WebFlux and RxJava) largely redundant for high-throughput I/O services?",shortAnswer:"Reactive programming was developed solely to bypass OS thread limits by chopping code into asynchronous non-blocking event loops (Mono/Flux), which came at the immense cost of unreadable code, fragmented stack traces, impossible debugging, and incompatibility with standard Java libraries. Virtual Threads deliver the exact same non-blocking hardware throughput while allowing developers to write simple, sequential, readable, and debuggable synchronous Java code with standard 'try-catch' blocks and IDE debuggers.",explanation:"Industry paradigm shift comparison between reactive streams and Virtual Threads.",hint:"Virtual Threads provide the high throughput of reactive frameworks with the simplicity of standard synchronous Java code.",level:"Intermediate",codeExample:"// Virtual Thread: User user = fetchUser(); // Simple synchronous code with reactive scale!"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_009 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Reactive vs Virtual Threads"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-purple-400 font-mono",children:"Reactive (WebFlux)"})," vs ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Virtual Threads"}),": Simplicity Restored"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Evaluate concurrency paradigms: contrasting complex reactive lambda pipelines with simple, readable synchronous code powered by Java 21 lightweight virtual threads."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"ReactiveVsVirtualThreadsComparisonDemo.java",highlightLines:[7,10,13,14,15,16,17,18,19,20]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Reactive vs Virtual Threads FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:p,title:"Module 008_009 Topic 2: Reactive vs Virtual Threads",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_009_topic2_reactive_vs_virtual_threads_note.txt"})}),e.jsx(n,{note:"Reactive programming forced developers to write unreadable lambda spaghetti just to make servers fast. Virtual Threads give you the exact same blazing speed while letting you write simple, beautiful, normal Java code! Simplicity wins! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 008_009: Virtual Threads (Java 21+ Project Loom)\r
 * Topic 3: What are Virtual Threads? JVM-Managed M:N User-Mode Fibers & Tiny Dynamic Stacks\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.virtualthreads;\r
\r
public class WhatAreVirtualThreadsDeepDiveDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: WHAT ARE VIRTUAL THREADS (JAVA 21+ LTS) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Spawning a lightweight Virtual Thread (Java 21+ syntax):\r
        Thread vThread = Thread.ofVirtual().name("Barrackpore-Virtual-Worker").start(() -> {\r
            System.out.printf("  [Virtual Thread] Running on thread: %s | Is Virtual? %b%n",\r
                    Thread.currentThread().getName(), Thread.currentThread().isVirtual());\r
        });\r
\r
        vThread.join();\r
\r
        System.out.println("\\n>>> THE 4 PILLARS OF VIRTUAL THREADS IN JAVA 21:");\r
        System.out.println("  1. Managed by the JVM (User-Mode) : NOT 1:1 bound to OS kernel threads; scheduled entirely by the JVM in user space.");\r
        System.out.println("  2. M:N Scheduling Architecture    : Millions of Virtual Threads (M) are multiplexed onto a few OS Carrier Threads (N = CPU cores).");\r
        System.out.println("  3. Tiny Dynamic Heap Stacks       : Stacks start at just a few hundred bytes on the Java Heap and grow/shrink dynamically (vs static 1 MB).");\r
        System.out.println("  4. Near-Zero Creation Cost        : Creating a Virtual Thread is as cheap as allocating a plain Java object (new Object())!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_009: Virtual Threads (Java 21+)\r
Topic 3: What are Virtual Threads\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. VIRTUAL THREADS (JAVA 21 LTS):\r
   - Managed entirely by the JVM in user space.\r
   - M:N multiplexing onto OS carrier threads.\r
   - Tiny dynamic stacks (~few hundred bytes on JVM heap).\r
   - Creation cost is nearly zero (as cheap as creating a standard object).\r
   - Check with: 'Thread.currentThread().isVirtual()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"What are Virtual Threads in Java 21+ (Project Loom) and how do their stack allocations differ from Platform Threads?",shortAnswer:"Virtual Threads (JEP 444, Java 21 LTS) are lightweight, user-mode threads managed entirely by the JVM rather than the OS kernel. While Platform Threads require a static ~1 MB native memory call stack allocated outside the heap, Virtual Threads store their call frames in standard Java heap objects (Continuation objects). Their stack starts at only a few hundred bytes and dynamically resizes as needed. Millions of Virtual Threads (M) are multiplexed onto a small pool of OS Carrier Threads (N), allowing near-infinite concurrency.",explanation:"Core architecture of Java 21 Project Loom.",hint:"JVM-managed user-mode threads with tiny dynamic heap stacks (~few hundred bytes) multiplexed M:N onto OS carrier threads.",level:"Intermediate",codeExample:"Thread vThread = Thread.ofVirtual().start(() → doWork());"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_009 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Virtual Threads (Java 21)"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["What are ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Virtual Threads"}),"? JVM-Managed M:N User-Mode Fibers"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Enter the modern concurrency era: exploring Project Loom, user-mode JVM scheduling, dynamic heap-allocated call frames, and ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Thread.isVirtual()"})," inspection."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"WhatAreVirtualThreadsDeepDiveDemo.java",highlightLines:[7,10,14,15,16,21,22,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Virtual Threads FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:y,title:"Module 008_009 Topic 3: What are Virtual Threads",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_009_topic3_what_are_virtual_threads_note.txt"})}),e.jsx(n,{note:"Virtual Threads are Java's superpower! Instead of asking Windows or Linux to create a heavy 1MB thread for you, the JVM creates its own lightweight thread right on the heap for only a few hundred bytes! You can create millions of them without breaking a sweat! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),v=`/**\r
 * Java Core Tutorial - Module 008_009: Virtual Threads (Java 21+ Project Loom)\r
 * Topic 4: The Million-Thread Benchmark: Launching 100,000+ Concurrent Virtual Threads\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.virtualthreads;\r
\r
import java.util.concurrent.atomic.AtomicInteger;\r
\r
public class MillionThreadBenchmarkSimulationDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: THE MILLION-THREAD BENCHMARK (JAVA 21) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        final int TASK_COUNT = 100_000; // 100,000 concurrent virtual threads!\r
        AtomicInteger completedCounter = new AtomicInteger(0);\r
\r
        System.out.printf(">>> Spawning %,d Virtual Threads simulating 1-second I/O sleeps...%n", TASK_COUNT);\r
        long start = System.currentTimeMillis();\r
\r
        Thread[] threads = new Thread[TASK_COUNT];\r
        for (int i = 0; i < TASK_COUNT; i++) {\r
            threads[i] = Thread.ofVirtual().unstarted(() -> {\r
                try {\r
                    Thread.sleep(1000); // 1-second simulated I/O sleep\r
                    completedCounter.incrementAndGet();\r
                } catch (InterruptedException ignored) {}\r
            });\r
            threads[i].start();\r
        }\r
\r
        for (Thread t : threads) {\r
            t.join();\r
        }\r
        long duration = System.currentTimeMillis() - start;\r
\r
        System.out.printf("\\n>>> BENCHMARK RESULTS:%n");\r
        System.out.printf("  Total Virtual Threads Spawned : %,d%n", TASK_COUNT);\r
        System.out.printf("  Total Completed Tasks        : %,d%n", completedCounter.get());\r
        System.out.printf("  Total Wall-Clock Time Taken  : %,d ms (~%.1f seconds!)%n", duration, duration / 1000.0);\r
\r
        System.out.println("\\n>>> WHAT HAPPENED HERE:");\r
        System.out.println("  - Spawning 100,000 Platform Threads would require ~100 GB of RAM and crash the laptop in 2 seconds.");\r
        System.out.println("  - 100,000 Virtual Threads ran concurrently using only ~200 MB of heap and completed in barely ~1.5 seconds!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_009: Virtual Threads (Java 21+)\r
Topic 4: Million-Thread Benchmark\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MILLION-THREAD BENCHMARK:\r
   - 100,000 Platform Threads: ~100 GB RAM → Crashes OS immediately.\r
   - 100,000 Virtual Threads: ~200 MB RAM → Runs seamlessly on a laptop!\r
   - High density: 1,000,000+ virtual threads on a standard server.\r
   - Virtual threads sleep without consuming OS thread resources.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,k=[{question:"How can a standard development laptop run 100,000+ concurrent Virtual Threads without crashing or exhausting RAM?",shortAnswer:"While 100,000 platform threads would require ~100 GB of native memory (~1 MB per thread stack) and crash the OS, 100,000 Virtual Threads require only ~200 MB of JVM heap memory (~2 KB initial overhead per virtual thread). Furthermore, while sleeping during I/O operations ('Thread.sleep(1000)'), virtual threads unmount from the underlying OS carrier threads, allowing a tiny pool of just 8 to 16 OS carrier threads to execute all 100,000 virtual threads concurrently with negligible CPU overhead.",explanation:"Scalability benchmark illustrating Project Loom memory and scheduling efficiency.",hint:"Virtual threads use ~2 KB heap memory and unmount during sleep, allowing 16 OS threads to handle 100,000 virtual threads.",level:"Intermediate",codeExample:"for (int i = 0; i < 100_000; i++) Thread.ofVirtual().start(() → Thread.sleep(1000));"}];function w(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_009 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Million-Thread Scale"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Million-Thread Benchmark"}),": Massive Concurrency on a Laptop"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Witness exponential scalability: launching 100,000+ concurrent ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Virtual Threads"})," simultaneously, measuring sub-second throughput, and observing tiny heap memory footprints."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:v,title:"MillionThreadBenchmarkSimulationDemo.java",highlightLines:[7,10,14,15,20,21,22,23,28,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Million-Thread Scale FAQs",questions:k})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:f,title:"Module 008_009 Topic 4: Million-Thread Scale",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_009_topic4_million_thread_scale_note.txt"})}),e.jsx(n,{note:"In the old days, launching 100,000 threads would freeze your computer and force a hard reboot! In Java 21, launching 100,000 Virtual Threads takes barely 1 second and only 200MB of RAM! This is the biggest leap in Java history! — Sukanta Hui"})]})}const V=Object.freeze(Object.defineProperty({__proto__:null,default:w},Symbol.toStringTag,{value:"Module"}));export{O as T,R as a,E as b,N as c,V as d};
