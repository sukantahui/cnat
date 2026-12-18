import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as n,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
 * Topic 0: Why Manual 'new Thread()' is an Anti-Pattern: Allocation Overhead & OOM Crashes\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class ManualThreadCreationAntiPatternDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHY 'new Thread()' IS AN ANTI-PATTERN - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 3 FATAL FLAWS OF MANUAL THREAD CREATION ('new Thread().start()'):");\r
        System.out.println("  1. Heavyweight Thread Lifecycle Costs:");\r
        System.out.println("     - Spawning a native OS thread requires allocating ~1 MB of private Call Stack memory.");\r
        System.out.println("     - Interacting with the OS kernel to create, schedule, and destroy a thread takes significant CPU cycles!");\r
        System.out.println();\r
        System.out.println("  2. OutOfMemoryError (OOM) Thread Exhaustion:");\r
        System.out.println("     - If a web server receives 10,000 requests and spawns 'new Thread()' for each,");\r
        System.out.println("       10,000 x 1 MB = 10 GB of native stack memory requested!");\r
        System.out.println("     - The JVM crashes catastrophically with: 'java.lang.OutOfMemoryError: unable to create native thread'!");\r
        System.out.println();\r
        System.out.println("  3. Zero Worker Reuse:");\r
        System.out.println("     - Once a thread completes its task, it dies (TERMINATED) and its stack is discarded.");\r
        System.out.println();\r
        System.out.println(">>> THE MODERN SOLUTION: THREAD POOLS & THE EXECUTOR FRAMEWORK:");\r
        System.out.println("  - Maintain a bounded pool of reusable worker threads that process tasks from an in-memory queue!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
Topic 0: Manual Thread Creation Anti-Pattern\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MANUAL THREAD ANTI-PATTERN:\r
   - 'new Thread().start()' allocates ~1 MB native stack per thread.\r
   - Unbounded thread creation → 'OutOfMemoryError: unable to create native thread'.\r
   - Severe CPU context-switch degradation.\r
   - Zero worker reuse (threads die upon completion).\r
   - Solution: Managed Thread Pools via ExecutorService!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"Why is manual thread creation ('new Thread(task).start()') considered a dangerous anti-pattern in high-throughput enterprise systems?",shortAnswer:"1. 'Resource Exhaustion & OOM': Each native Java thread allocates ~1 MB of private Call Stack memory outside the JVM heap. Spawning unconstrained threads per request under traffic spikes rapidly causes 'java.lang.OutOfMemoryError: unable to create native thread' and crashes the process. 2. 'High Lifecycle Overhead': The OS kernel overhead to allocate, register, context-switch, and tear down native thread stacks degrades CPU throughput. 3. 'Lack of Worker Reuse': Manual threads terminate upon completing a task and cannot be reused for subsequent workloads.",explanation:"Core justification for thread pooling and the Executor framework.",hint:"Each thread costs ~1 MB stack memory, lacks reuse, and uncapped creation causes OutOfMemoryError crashes.",level:"Intermediate",codeExample:"// Anti-Pattern: while(true) new Thread(handleRequest).start(); // Will crash server!"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_007 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Thread Creation Anti-Pattern"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Why Manual ",e.jsx("code",{className:"text-rose-400 font-mono",children:"new Thread()"})," is an Anti-Pattern: Allocation Overhead & OOM Crashes"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Understand production scaling bottlenecks: examining native stack allocation costs, OS thread exhaustion risks, and why modern architectures mandate managed thread pools."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"ManualThreadCreationAntiPatternDemo.java",highlightLines:[7,10,13,14,18,19,20,26,27]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Thread Creation Anti-Pattern FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:s,title:"Module 008_007 Topic 0: Manual Thread Creation Anti-Pattern",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_007_topic0_manual_thread_creation_note.txt"})}),e.jsx(a,{note:"Never type 'new Thread().start()' in an enterprise web app! Every thread eats 1MB of RAM and dies after one job. If 5,000 users visit at once, your server crashes with OutOfMemoryError! Use a Thread Pool instead! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
 * Topic 1: The Executor Framework: Decoupling Task Submission from Thread Execution\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.ExecutorService;\r
import java.util.concurrent.Executors;\r
\r
public class ExecutorFrameworkDecouplingDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: THE EXECUTOR FRAMEWORK ARCHITECTURE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. CREATE A BOUNDED THREAD POOL OF 2 WORKERS:\r
        ExecutorService executor = Executors.newFixedThreadPool(2);\r
\r
        System.out.println(">>> Submitting 4 GST Accounting Tasks to the 2-Worker Pool:");\r
        for (int i = 1; i <= 4; i++) {\r
            final int taskId = i;\r
            // DECOUPLING: Submitting a Runnable task (WHAT) without knowing which thread executes it (HOW):\r
            executor.submit(() -> {\r
                String workerName = Thread.currentThread().getName();\r
                System.out.printf("  [Task #%d] Executing on Worker: %s...%n", taskId, workerName);\r
                try { Thread.sleep(200); } catch (InterruptedException ignored) {}\r
                System.out.printf("  [Task #%d] Completed!%n", taskId);\r
            });\r
        }\r
\r
        // 2. INITIATING CLEAN SHUTDOWN:\r
        executor.shutdown();\r
\r
        System.out.println("\\n>>> CORE ADVANTAGES OF THE EXECUTOR FRAMEWORK (Doug Lea):");\r
        System.out.println("  1. Clean Decoupling       : Separates the 'WHAT' (Runnable/Callable task) from the 'HOW' (Thread scheduling & execution).");\r
        System.out.println("  2. Continuous Worker Reuse: The 2 pooled threads stay alive, picking up tasks from the queue continuously without destruction overhead.");\r
        System.out.println("  3. Throttling & Protection: A maximum of 2 threads run simultaneously, protecting server CPU & RAM from exhaustion!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
Topic 1: Executor Framework Architecture\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. EXECUTOR FRAMEWORK:\r
   - Cleanly separates Task Definition (Runnable/Callable) from Execution (Thread Pool).\r
   - Reuses worker threads continuously from an internal queue.\r
   - Throttles concurrency to protect server hardware.\r
   - Standard: 'ExecutorService executor = Executors.newFixedThreadPool(n)'.\r
   - Mandatory: Always call 'executor.shutdown()' when finished!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"How does the Java Executor Framework achieve 'Separation of Concerns' between task definition and execution?",shortAnswer:"The Executor Framework cleanly decouples the 'What' (the business task represented by 'Runnable' or 'Callable') from the 'How' (the mechanics of thread creation, OS scheduling, and resource allocation managed by 'ExecutorService'). Application developers simply define workloads and submit them to the executor. The framework manages worker thread lifecycles, queues pending tasks, throttles concurrency, and reuses threads across thousands of jobs with zero manual thread management.",explanation:"Core design philosophy of java.util.concurrent (JSR-166).",hint:"Separates the 'What' (Runnable/Callable task) from the 'How' (Thread creation and scheduling).",level:"Intermediate",codeExample:"ExecutorService pool = Executors.newFixedThreadPool(4); pool.submit(() → doWork());"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_007 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Executor Framework"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Executor Framework"}),": Decoupling Task Submission from Execution"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master managed concurrency: separating task definitions (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Runnable"}),"/",e.jsx("code",{className:"text-sky-300 font-mono",children:"Callable"}),") from thread pooling infrastructure and recycling worker threads."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:l,title:"ExecutorFrameworkDecouplingDemo.java",highlightLines:[7,10,15,16,21,22,30,31,35,36]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Executor Framework FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 008_007 Topic 1: Executor Framework Architecture",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_007_topic1_executor_framework_note.txt"})}),e.jsx(a,{note:"The Executor Framework is like a professional delivery company: You just hand them the packages (tasks), and they have a permanent fleet of delivery drivers (thread pool) who deliver them efficiently without you ever having to hire or fire drivers! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),x=`/**\r
 * Java Core Tutorial - Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
 * Topic 2: The Executor Interface Hierarchy: Executor, ExecutorService & ScheduledExecutorService\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class ExecutorInterfaceHierarchyDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: EXECUTOR INTERFACE HIERARCHY - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 3 CORE INTERFACES OF THE CONCURRENCY EXECUTOR HIERARCHY:");\r
        System.out.println();\r
        System.out.println("  1. java.util.concurrent.Executor (Base Interface):");\r
        System.out.println("     - Single method: 'void execute(Runnable command)'");\r
        System.out.println("     - Bare-minimum contract: accept a task and run it.");\r
        System.out.println();\r
        System.out.println("  2. java.util.concurrent.ExecutorService (Enterprise Engine):");\r
        System.out.println("     - Extends 'Executor'.");\r
        System.out.println("     - Adds task submission with return values: '<T> Future<T> submit(Callable<T> task)'");\r
        System.out.println("     - Adds bulk task execution: 'invokeAll()', 'invokeAny()'");\r
        System.out.println("     - Adds lifecycle management: 'shutdown()', 'shutdownNow()', 'awaitTermination()'");\r
        System.out.println();\r
        System.out.println("  3. java.util.concurrent.ScheduledExecutorService (Timer & Cron Engine):");\r
        System.out.println("     - Extends 'ExecutorService'.");\r
        System.out.println("     - Adds delayed execution: 'schedule(task, delay, unit)'");\r
        System.out.println("     - Adds periodic execution: 'scheduleAtFixedRate()', 'scheduleWithFixedDelay()'");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,m=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
Topic 2: Executor Interface Hierarchy\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. EXECUTOR INTERFACE HIERARCHY:\r
   - 'Executor': 'execute(Runnable)' (bare-bones).\r
   - 'ExecutorService': 'submit()', 'shutdown()', 'invokeAll()', 'Future<T>'.\r
   - 'ScheduledExecutorService': 'scheduleAtFixedRate()', 'scheduleWithFixedDelay()'.\r
   - Implemented by 'ThreadPoolExecutor' and 'ScheduledThreadPoolExecutor'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"Outline the interface hierarchy of 'Executor', 'ExecutorService', and 'ScheduledExecutorService' in Java.",shortAnswer:"1. 'Executor' (Base): Defines exactly one method: 'void execute(Runnable command)' for fire-and-forget execution. 2. 'ExecutorService' (Extends Executor): Extends the contract by adding Future-returning methods ('submit(Callable/Runnable)'), batch execution ('invokeAll', 'invokeAny'), and lifecycle shutdown controls ('shutdown', 'shutdownNow'). 3. 'ScheduledExecutorService' (Extends ExecutorService): Extends lifecycle controls by adding time-delayed and recurring scheduled execution methods ('schedule', 'scheduleAtFixedRate', 'scheduleWithFixedDelay').",explanation:"Core Java concurrency interface inheritance hierarchy.",hint:"Executor (execute) → ExecutorService (submit, shutdown, Future) → ScheduledExecutorService (periodic scheduling).",level:"Intermediate",codeExample:"Executor e = ...; ExecutorService es = ...; ScheduledExecutorService ses = ...;"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_007 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Interface Hierarchy"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Executor Hierarchy: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Executor"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"ExecutorService"})," & ",e.jsx("code",{className:"text-purple-400 font-mono",children:"ScheduledExecutorService"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Survey the core concurrency contracts: evaluating base task dispatchers, lifecycle management interfaces, and periodic timer scheduling engines."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:x,title:"ExecutorInterfaceHierarchyDemo.java",highlightLines:[7,10,13,14,18,19,20,25,26]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Executor Hierarchy FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:m,title:"Module 008_007 Topic 2: Executor Interface Hierarchy",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_007_topic2_executor_hierarchy_note.txt"})}),e.jsx(a,{note:"Remember the 3-tier hierarchy: 'Executor' is the simple worker (execute), 'ExecutorService' is the manager (submit, return values, shutdown), and 'ScheduledExecutorService' is the calendar (scheduled and recurring tasks)! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),E=`/**\r
 * Java Core Tutorial - Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
 * Topic 3: The Executors Factory Methods & Hidden Production OutOfMemory Risks\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class ExecutorsFactoryMethodsOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: Executors FACTORY METHODS & PRODUCTION TRAPS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 4 COMMON CONVENIENCE FACTORY METHODS IN java.util.concurrent.Executors:");\r
        System.out.println("+----+-------------------------------+-------------------------------+-----------------------------------+");\r
        System.out.println("| #  | Factory Method                | Internal Work Queue Used      | Hidden Production Failure Risk    |");\r
        System.out.println("+----+-------------------------------+-------------------------------+-----------------------------------+");\r
        System.out.println("| 1. | newFixedThreadPool(n)         | Unbounded LinkedBlockingQueue | Queue OOM (Heap Exhaustion)       |");\r
        System.out.println("| 2. | newCachedThreadPool()         | Zero-Capacity SynchronousQueue| Thread Explosion OOM (Native Stack)|");\r
        System.out.println("| 3. | newSingleThreadExecutor()     | Unbounded LinkedBlockingQueue | Queue OOM (Heap Exhaustion)       |");\r
        System.out.println("| 4. | newScheduledThreadPool(n)     | Unbounded DelayedWorkQueue    | Queue OOM (Heap Exhaustion)       |");\r
        System.out.println("+----+-------------------------------+-------------------------------+-----------------------------------+");\r
        System.out.println();\r
        System.out.println(">>> ALIBABA JAVA CODING GUIDELINE & INDUSTRY BEST PRACTICE:");\r
        System.out.println("  - 'Threads must not be explicitly created via Executors factory methods;");\r
        System.out.println("     instead, ThreadPoolExecutor MUST be instantiated directly with custom bounded queues!'");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
Topic 3: Executors Factory Methods Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. EXECUTORS FACTORY TRAPS:\r
   - 'newFixedThreadPool(n)': Unbounded queue → Heap OutOfMemoryError.\r
   - 'newCachedThreadPool()': Unbounded thread count → Native thread OOM crash.\r
   - 'newSingleThreadExecutor()': Unbounded queue.\r
   - Production Best Practice: Instantiate 'ThreadPoolExecutor' with explicit bounded queues!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"Why do enterprise coding standards (like the Alibaba Java Coding Guidelines) strictly forbid using 'Executors.newFixedThreadPool()' and 'Executors.newCachedThreadPool()' in production?",shortAnswer:"Convenience methods in 'Executors' conceal dangerous unbounded defaults: 1. 'newFixedThreadPool()' and 'newSingleThreadExecutor()' use an unbounded 'LinkedBlockingQueue' (capacity = Integer.MAX_VALUE ~ 2.14 billion). If producers generate tasks faster than workers can consume, millions of tasks pile up in the queue, causing a heap 'OutOfMemoryError'. 2. 'newCachedThreadPool()' allows 'maximumPoolSize = Integer.MAX_VALUE'. Under traffic spikes, it attempts to create thousands of native OS threads, triggering 'OutOfMemoryError: unable to create native thread'. Production code must instantiate 'ThreadPoolExecutor' directly with explicit, bounded limits.",explanation:"Enterprise Java concurrency reliability standard.",hint:"newFixedThreadPool has an unbounded queue (heap OOM); newCachedThreadPool has uncapped threads (native thread OOM).",level:"Advanced",codeExample:"// Forbidden in production: Executors.newFixedThreadPool(10); // Use ThreadPoolExecutor instead!"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_007 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Executors Factory Traps"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-amber-400 font-mono",children:"Executors"})," Factory Methods & Hidden Production Risks"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Expose production memory hazards: discovering why standard ",e.jsx("code",{className:"text-amber-300 font-mono",children:"Executors"})," convenience factories contain unbounded queues and thread explosion risks that crash live servers."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:E,title:"ExecutorsFactoryMethodsOverviewDemo.java",highlightLines:[7,10,13,14,15,16,17,18,22,23]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Executors Factory FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:T,title:"Module 008_007 Topic 3: Executors Factory Traps",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_007_topic3_executors_factory_traps_note.txt"})}),e.jsx(a,{note:"While 'Executors.newFixedThreadPool()' is great for classroom homework, top tech companies ban it in production! Its internal queue has a capacity of 2.14 BILLION items, which will eat all your server RAM and crash your app during traffic spikes! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
 * Topic 4: Executors.newFixedThreadPool(n): Fixed Workers & Unbounded LinkedBlockingQueue\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.ExecutorService;\r
import java.util.concurrent.Executors;\r
\r
public class FixedThreadPoolUnboundedQueueRiskDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: Executors.newFixedThreadPool(n) DEEP DIVE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Fixed thread pool with exactly 3 worker threads:\r
        ExecutorService fixedPool = Executors.newFixedThreadPool(3);\r
\r
        System.out.println(">>> 1. HOW newFixedThreadPool(3) IS CONSTRUCTED INTERNALLY:");\r
        System.out.println("  return new ThreadPoolExecutor(");\r
        System.out.println("      3, 3,                         // corePoolSize = 3, maxPoolSize = 3");\r
        System.out.println("      0L, TimeUnit.MILLISECONDS,    // keepAliveTime = 0 (threads never die)");\r
        System.out.println("      new LinkedBlockingQueue<>()   // Capacity = Integer.MAX_VALUE (2,147,483,647!)");\r
        System.out.println("  );");\r
        System.out.println();\r
\r
        System.out.println(">>> 2. Submitting 6 tasks to FixedThreadPool:");\r
        for (int i = 1; i <= 6; i++) {\r
            final int id = i;\r
            fixedPool.submit(() -> {\r
                System.out.printf("  [Task #%d] Running on %s%n", id, Thread.currentThread().getName());\r
                try { Thread.sleep(150); } catch (InterruptedException ignored) {}\r
            });\r
        }\r
\r
        fixedPool.shutdown();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,k=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
Topic 4: FixedThreadPool & Unbounded Queue\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. NEWFIXEDTHREADPOOL(N):\r
   - 'corePoolSize = n', 'maxPoolSize = n'.\r
   - 'workQueue': Unbounded 'LinkedBlockingQueue' (Integer.MAX_VALUE).\r
   - Rejection policy is NEVER triggered because queue never fills up!\r
   - Risk: Sudden traffic spike queues millions of tasks → Heap OOM.\r
   - Solution: Use 'ArrayBlockingQueue' with explicit bounded capacity.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"What is the internal configuration of 'Executors.newFixedThreadPool(n)' and what causes its OutOfMemoryError risk?",shortAnswer:"'Executors.newFixedThreadPool(n)' creates a 'ThreadPoolExecutor' with: 'corePoolSize = n', 'maximumPoolSize = n', 'keepAliveTime = 0ms', and an unbounded 'new LinkedBlockingQueue<Runnable>()'. Because the queue has a default capacity of 'Integer.MAX_VALUE' (over 2.14 billion tasks), if tasks arrive faster than the 'n' worker threads can execute them, pending tasks accumulate indefinitely in heap memory until the JVM runs out of memory and crashes with 'java.lang.OutOfMemoryError: Java heap space'.",explanation:"Deep dive into FixedThreadPool internals and heap exhaustion vulnerability.",hint:"Uses an unbounded LinkedBlockingQueue with capacity of Integer.MAX_VALUE, risking Java heap space OOM.",level:"Intermediate",codeExample:"new ThreadPoolExecutor(n, n, 0L, TimeUnit.MILLISECONDS, new LinkedBlockingQueue<Runnable>());"}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_007 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"FixedThreadPool"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Executors.newFixedThreadPool(n)"}),": Unbounded Queue & OOM Hazards"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Dissect fixed-worker pool internals: analyzing ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"LinkedBlockingQueue"})," allocation, task buffering dynamics, and heap memory exhaustion failure modes."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"FixedThreadPoolUnboundedQueueRiskDemo.java",highlightLines:[7,10,15,16,17,18,19,24,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"FixedThreadPool FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:k,title:"Module 008_007 Topic 4: FixedThreadPool & Unbounded Queue",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_007_topic4_fixed_thread_pool_note.txt"})}),e.jsx(a,{note:"In FixedThreadPool, the number of worker threads is fixed (e.g. 3), but the queue waiting behind them is infinite! If 1,000,000 tasks arrive and your 3 workers are slow, your JVM heap explodes! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"}));export{N as T,j as a,C as b,P as c,R as d};
