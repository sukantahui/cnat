import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as n,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
 * Topic 5: Executors.newCachedThreadPool(): Dynamic Scaling & Thread Explosion Risks\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.ExecutorService;\r
import java.util.concurrent.Executors;\r
\r
public class CachedThreadPoolThreadExplosionDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: Executors.newCachedThreadPool() DEEP DIVE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. HOW newCachedThreadPool() IS CONSTRUCTED INTERNALLY:");\r
        System.out.println("  return new ThreadPoolExecutor(");\r
        System.out.println("      0, Integer.MAX_VALUE,         // corePoolSize = 0, maxPoolSize = 2,147,483,647!");\r
        System.out.println("      60L, TimeUnit.SECONDS,        // Idle threads killed after 60 seconds");\r
        System.out.println("      new SynchronousQueue<>()      // Zero-capacity handoff queue (NO buffering!)");\r
        System.out.println("  );");\r
        System.out.println();\r
        System.out.println(">>> 2. THE THREAD EXPLOSION DANGER:");\r
        System.out.println("  - 'SynchronousQueue' has ZERO buffer capacity; it cannot hold pending tasks.");\r
        System.out.println("  - If all existing threads are busy when a new task arrives, the pool IMMEDIATELY SPAWNS A BRAND NEW THREAD!");\r
        System.out.println("  - Under a flash spike of 10,000 requests, it attempts to create 10,000 OS threads simultaneously!");\r
        System.out.println("  - Result: CPU core thrashing and 'OutOfMemoryError: unable to create native thread'!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
Topic 5: CachedThreadPool & Thread Explosion\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. NEWCACHEDTHREADPOOL():\r
   - 'corePoolSize = 0', 'maxPoolSize = Integer.MAX_VALUE' (uncapped!).\r
   - 'workQueue': 'SynchronousQueue' (zero capacity handoff).\r
   - Idle threads terminate after 60 seconds.\r
   - Great for: Many short-lived, lightweight asynchronous tasks.\r
   - Fatal hazard: Traffic spikes create thousands of threads → Native Stack OOM crash.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"How does 'Executors.newCachedThreadPool()' work and why can it cause 'Thread Explosion' OutOfMemoryErrors?",shortAnswer:"'Executors.newCachedThreadPool()' is configured with 'corePoolSize = 0', 'maximumPoolSize = Integer.MAX_VALUE', 'keepAliveTime = 60s', and a zero-capacity 'SynchronousQueue'. Because the queue cannot buffer tasks, whenever a task is submitted and no existing idle thread is immediately available to accept the handoff, the pool spawns a new native OS thread. If an influx of long-running tasks arrives (e.g. 5,000 simultaneous network requests), it creates 5,000 threads, causing CPU thrashing and crashing the JVM with 'OutOfMemoryError: unable to create native thread'.",explanation:"CachedThreadPool internals and native thread exhaustion mechanics.",hint:"SynchronousQueue has zero buffer; uncapped maximumPoolSize spawns a new thread for every concurrent task.",level:"Intermediate",codeExample:"new ThreadPoolExecutor(0, Integer.MAX_VALUE, 60L, TimeUnit.SECONDS, new SynchronousQueue<Runnable>());"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_007 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"CachedThreadPool"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-amber-400 font-mono",children:"Executors.newCachedThreadPool()"}),": Dynamic Scaling & Thread Explosions"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Evaluate dynamic worker creation: examining ",e.jsx("code",{className:"text-amber-300 font-mono",children:"SynchronousQueue"})," zero-capacity handoffs, 60-second idle lifecycles, and thread explosion native memory crashes."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"CachedThreadPoolThreadExplosionDemo.java",highlightLines:[7,10,13,14,15,16,17,21,22,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"CachedThreadPool FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:s,title:"Module 008_007 Topic 5: CachedThreadPool & Thread Explosion",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_007_topic5_cached_thread_pool_note.txt"})}),e.jsx(a,{note:"CachedThreadPool is the opposite of FixedThreadPool: Its queue holds 0 tasks, but its maximum thread limit is 2.14 BILLION! If 5,000 tasks arrive at once, it tries to create 5,000 OS threads in a fraction of a second, crashing your machine! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
 * Topic 6: Executors.newSingleThreadExecutor(): Sequential FIFO Processing & Crash Resilience\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.ExecutorService;\r
import java.util.concurrent.Executors;\r
\r
public class SingleThreadExecutorSequentialDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: Executors.newSingleThreadExecutor() - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Single-threaded executor: Guaranteed strict sequential execution:\r
        ExecutorService singleExecutor = Executors.newSingleThreadExecutor();\r
\r
        System.out.println(">>> Submitting 3 Audit Log Events (Guaranteed FIFO Execution Order):");\r
        for (int i = 1; i <= 3; i++) {\r
            final int eventId = i;\r
            singleExecutor.submit(() -> {\r
                System.out.printf("  [Audit Log #%d] Written to disk by %s%n",\r
                        eventId, Thread.currentThread().getName());\r
            });\r
        }\r
\r
        singleExecutor.shutdown();\r
\r
        System.out.println("\\n>>> WHY SingleThreadExecutor IS SUPERIOR TO A MANUAL SINGLE THREAD:");\r
        System.out.println("  1. Strict FIFO Ordering  : Guaranteed that no two tasks execute concurrently.");\r
        System.out.println("  2. Automatic Self-Healing: If a task throws an uncaught RuntimeException and kills the worker thread, the executor AUTOMATICALLY SPAWNS A NEW WORKER THREAD to execute remaining queued tasks!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
Topic 6: SingleThreadExecutor\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. NEWSINGLETHREADEXECUTOR():\r
   - Exactly 1 worker thread at all times.\r
   - Strict FIFO execution order.\r
   - Self-Healing: Spawns a replacement thread if worker crashes.\r
   - Ideal for: Sequential audit logging, single-writer state machines.\r
   - Caution: Uses unbounded queue; keep memory bounded in production.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"How does 'Executors.newSingleThreadExecutor()' differ from a standard manual single Thread instance?",shortAnswer:"1. 'Sequential FIFO Guarantee': It guarantees tasks are executed sequentially in strict submission order, with no more than one task active at any time. 2. 'Self-Healing Crash Resilience': If a task fails and throws an uncaught RuntimeException that terminates the underlying worker thread, the 'SingleThreadExecutor' automatically detects the termination and creates a replacement worker thread to continue processing subsequent tasks in the queue. A manual Thread would simply die permanently.",explanation:"Core resilience mechanism of SingleThreadExecutor.",hint:"Guarantees FIFO sequential execution and automatically spawns a replacement worker if a task throws an uncaught exception.",level:"Intermediate",codeExample:"ExecutorService single = Executors.newSingleThreadExecutor();"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_007 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"SingleThreadExecutor"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Executors.newSingleThreadExecutor()"}),": Sequential FIFO & Self-Healing"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Construct single-writer pipelines: enforcing strict FIFO execution ordering and utilizing automatic worker replacement upon uncaught task exceptions."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"SingleThreadExecutorSequentialDemo.java",highlightLines:[7,10,15,16,20,21,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"SingleThreadExecutor FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 008_007 Topic 6: SingleThreadExecutor",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_007_topic6_single_thread_executor_note.txt"})}),e.jsx(a,{note:"If you need a background task that writes audit logs in exact order without locking, SingleThreadExecutor is your best friend! And if an unexpected bug crashes the worker thread, the executor automatically creates a new one so your logging never stops! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
 * Topic 7: ScheduledExecutorService: scheduleAtFixedRate vs scheduleWithFixedDelay\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.Executors;\r
import java.util.concurrent.ScheduledExecutorService;\r
import java.util.concurrent.TimeUnit;\r
\r
public class ScheduledThreadPoolRateVsDelayDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: scheduleAtFixedRate vs scheduleWithFixedDelay - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        ScheduledExecutorService scheduler = Executors.newScheduledThreadPool(2);\r
\r
        // 1. One-shot Delayed Execution:\r
        scheduler.schedule(() -> {\r
            System.out.println("  [One-Shot Task] Executed once after a 300 ms initial delay!");\r
        }, 300, TimeUnit.MILLISECONDS);\r
\r
        // 2. scheduleAtFixedRate (Clock-Based Cadence):\r
        // Period = 500 ms (Starts every 500 ms REGARDLESS of how long task takes, unless task duration > period):\r
        scheduler.scheduleAtFixedRate(() -> {\r
            System.out.printf("  [FixedRate Tick] Running periodic GST sync at: %d ms%n", System.currentTimeMillis() % 10000);\r
        }, 100, 500, TimeUnit.MILLISECONDS);\r
\r
        // 3. scheduleWithFixedDelay (Gap-Based Cadence):\r
        // Delay = 500 ms AFTER previous task completes its execution:\r
        scheduler.scheduleWithFixedDelay(() -> {\r
            System.out.printf("  [FixedDelay Tick] Running database backup at: %d ms%n", System.currentTimeMillis() % 10000);\r
            try { Thread.sleep(100); } catch (InterruptedException ignored) {} // Task duration = 100 ms\r
            // Next execution starts 500 ms AFTER this sleep finishes! (Total cycle = 600 ms)\r
        }, 100, 500, TimeUnit.MILLISECONDS);\r
\r
        Thread.sleep(1600); // Allow ticks to run\r
        scheduler.shutdown();\r
\r
        System.out.println("\\n>>> scheduleAtFixedRate vs scheduleWithFixedDelay COMPARISON:");\r
        System.out.println("  - scheduleAtFixedRate : Measures interval from START of Task 1 to START of Task 2.");\r
        System.out.println("  - scheduleWithFixedDelay: Measures interval from END of Task 1 to START of Task 2 (Guarantees pause gap!).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
Topic 7: ScheduledThreadPool Rate vs Delay\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SCHEDULED THREAD POOL:\r
   - 'schedule(task, delay, unit)': One-shot delayed task.\r
   - 'scheduleAtFixedRate()': Start-to-Start cadence (constant frequency).\r
   - 'scheduleWithFixedDelay()': End-to-Start cadence (guaranteed rest gap).\r
   - If a scheduled task throws an unhandled exception, subsequent executions STOP!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,p=[{question:"What is the critical timing difference between 'scheduleAtFixedRate()' and 'scheduleWithFixedDelay()'?",shortAnswer:"1. 'scheduleAtFixedRate(task, initialDelay, period, unit)': The recurrence interval is measured from the START time of task N to the START time of task N+1 (constant clock-tick frequency). 2. 'scheduleWithFixedDelay(task, initialDelay, delay, unit)': The recurrence interval is measured from the COMPLETION (END) time of task N to the START time of task N+1. This guarantees that a mandatory idle rest gap of 'delay' duration always exists between consecutive task runs, preventing task overlaps if a run takes longer than expected.",explanation:"Standard scheduled executor cadence distinction.",hint:"FixedRate measures from start-to-start; FixedDelay measures from end-to-start (guaranteeing a pause between runs).",level:"Intermediate",codeExample:"scheduler.scheduleAtFixedRate(task, 0, 1, TimeUnit.SECONDS); // Start-to-start"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_007 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"ScheduledThreadPool"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-purple-400 font-mono",children:"ScheduledExecutorService"}),": ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"FixedRate"})," vs ",e.jsx("code",{className:"text-sky-400 font-mono",children:"FixedDelay"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master time-driven scheduling: contrasting start-to-start clock frequencies in ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"scheduleAtFixedRate"})," with end-to-start rest intervals in ",e.jsx("code",{className:"text-sky-300 font-mono",children:"scheduleWithFixedDelay"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"ScheduledThreadPoolRateVsDelayDemo.java",highlightLines:[7,10,15,16,23,24,30,31,38,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"ScheduledThreadPool FAQs",questions:p})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:x,title:"Module 008_007 Topic 7: ScheduledThreadPool Rate vs Delay",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_007_topic7_scheduled_thread_pool_note.txt"})}),e.jsx(a,{note:"If you are running a database backup, always use 'scheduleWithFixedDelay()'! That guarantees the system waits 10 minutes AFTER the last backup finishes before starting the next one, preventing multiple slow backups from piling up on top of each other! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
 * Topic 8: Custom ThreadPoolExecutor: The 7 Core Parameters & Rejection Policies\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.ArrayBlockingQueue;\r
import java.util.concurrent.Executors;\r
import java.util.concurrent.RejectedExecutionHandler;\r
import java.util.concurrent.ThreadFactory;\r
import java.util.concurrent.ThreadPoolExecutor;\r
import java.util.concurrent.TimeUnit;\r
\r
public class CustomThreadPoolExecutorDeepDiveDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: CUSTOM ThreadPoolExecutor (THE 7 PARAMETERS) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. CUSTOM BOUNDED PRODUCTION THREAD POOL:\r
        ThreadPoolExecutor customPool = new ThreadPoolExecutor(\r
                2,                                   // 1. corePoolSize: Core workers kept alive\r
                4,                                   // 2. maximumPoolSize: Max workers under peak load\r
                30L, TimeUnit.SECONDS,               // 3 & 4. keepAliveTime & unit for excess idle threads\r
                new ArrayBlockingQueue<>(5),         // 5. workQueue: BOUNDED queue holding max 5 tasks\r
                Executors.defaultThreadFactory(),    // 6. threadFactory: Custom thread namer\r
                new ThreadPoolExecutor.CallerRunsPolicy() // 7. handler: Backpressure policy!\r
        );\r
\r
        System.out.println(">>> THE 7 CORE PARAMETERS OF ThreadPoolExecutor:");\r
        System.out.println("  1. corePoolSize    : Minimum threads kept alive even when idle.");\r
        System.out.println("  2. maximumPoolSize : Upper limit of threads created when queue becomes full.");\r
        System.out.println("  3. keepAliveTime   : Duration that excess threads (beyond core) stay alive idle.");\r
        System.out.println("  4. unit            : TimeUnit for keepAliveTime.");\r
        System.out.println("  5. workQueue       : BlockingQueue to hold tasks before execution (ArrayBlockingQueue).");\r
        System.out.println("  6. threadFactory   : Factory creating new threads (custom descriptive names).");\r
        System.out.println("  7. handler         : RejectedExecutionHandler when queue is full AND max threads busy.");\r
        System.out.println();\r
        System.out.println(">>> THE 4 BUILT-IN REJECTED EXECUTION POLICIES:");\r
        System.out.println("  - AbortPolicy       : Throws RejectedExecutionException (Default).");\r
        System.out.println("  - CallerRunsPolicy  : Executes task on the CALLER'S thread (Natural Backpressure!).");\r
        System.out.println("  - DiscardPolicy     : Silently drops the rejected task.");\r
        System.out.println("  - DiscardOldestPolicy: Drops the oldest unhandled task in queue and retries submission.");\r
\r
        customPool.shutdown();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,T=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
Topic 8: Custom ThreadPoolExecutor\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THREADPOOLEXECUTOR 7 PARAMETERS:\r
   - 1. corePoolSize, 2. maxPoolSize, 3. keepAliveTime, 4. unit.\r
   - 5. workQueue (Bounded ArrayBlockingQueue recommended).\r
   - 6. threadFactory (Give threads custom names).\r
   - 7. RejectedExecutionHandler:\r
     * AbortPolicy: Throws exception.\r
     * CallerRunsPolicy: Caller executes task (Backpressure).\r
     * DiscardPolicy: Drops task silently.\r
     * DiscardOldestPolicy: Evicts oldest queued task.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,E=[{question:"Explain the task submission workflow in 'ThreadPoolExecutor' and describe the 4 standard RejectedExecutionHandler policies.",shortAnswer:"1. 'Workflow': (A) If running threads < 'corePoolSize', spawn a new thread. (B) If core threads busy, add task to 'workQueue'. (C) If workQueue is FULL and running threads < 'maximumPoolSize', spawn an extra thread. (D) If workQueue is full AND maximumPoolSize reached, trigger 'RejectedExecutionHandler'. 2. 'The 4 Rejection Policies': (1) 'AbortPolicy' (throws RejectedExecutionException), (2) 'CallerRunsPolicy' (executes task synchronously on calling thread, creating backpressure), (3) 'DiscardPolicy' (silently drops task), (4) 'DiscardOldestPolicy' (discards oldest task from queue head and retries).",explanation:"Foundational ThreadPoolExecutor lifecycle and backpressure architecture.",hint:"Core threads → Queue → Max threads → RejectedExecutionHandler (Abort, CallerRuns, Discard, DiscardOldest).",level:"Advanced",codeExample:"new ThreadPoolExecutor(2, 4, 30L, TimeUnit.SECONDS, new ArrayBlockingQueue<>(100), new ThreadPoolExecutor.CallerRunsPolicy());"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_007 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"ThreadPoolExecutor"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"ThreadPoolExecutor"}),": The 7 Core Parameters & Rejection Policies"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Construct production thread pools: configuring core/max boundaries, bounded ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"ArrayBlockingQueue"})," capacities, custom thread factories, and ",e.jsx("code",{className:"text-purple-300 font-mono",children:"CallerRunsPolicy"})," backpressure."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"CustomThreadPoolExecutorDeepDiveDemo.java",highlightLines:[7,10,18,19,20,21,22,23,24,35,36]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"ThreadPoolExecutor FAQs",questions:E})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:T,title:"Module 008_007 Topic 8: Custom ThreadPoolExecutor",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_007_topic8_thread_pool_executor_note.txt"})}),e.jsx(a,{note:"This is how senior architects build thread pools! Always specify corePoolSize, maximumPoolSize, a bounded ArrayBlockingQueue, and CallerRunsPolicy! If traffic explodes, CallerRunsPolicy forces the calling thread to do the work, naturally slowing down incoming requests without crashing! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
 * Topic 9: Graceful Shutdown: 2-Phase Protocol via shutdown(), shutdownNow() & awaitTermination()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.List;\r
import java.util.concurrent.ExecutorService;\r
import java.util.concurrent.Executors;\r
import java.util.concurrent.TimeUnit;\r
\r
public class GracefulExecutorShutdownProtocolDemo {\r
\r
    // 1. CANONICAL 2-PHASE SHUTDOWN PROTOCOL (Oracle / Doug Lea standard):\r
    public static void shutdownAndAwaitTermination(ExecutorService pool) {\r
        // Phase 1: Disable new tasks from being submitted:\r
        pool.shutdown();\r
        try {\r
            // Wait up to 5 seconds for existing tasks to terminate:\r
            if (!pool.awaitTermination(5, TimeUnit.SECONDS)) {\r
                System.out.println("  [Shutdown Handler] Tasks took > 5s. Cancelling running tasks via shutdownNow()...");\r
                // Phase 2: Cancel currently executing tasks via interrupt:\r
                List<Runnable> droppedTasks = pool.shutdownNow();\r
                System.out.printf("  [Shutdown Handler] Dropped %d queued tasks.%n", droppedTasks.size());\r
\r
                // Wait another 5 seconds for tasks to respond to interrupt:\r
                if (!pool.awaitTermination(5, TimeUnit.SECONDS)) {\r
                    System.err.println("  [Shutdown Handler] CRITICAL: Thread pool did NOT terminate cleanly!");\r
                }\r
            }\r
        } catch (InterruptedException ie) {\r
            // Re-cancel if current thread was also interrupted:\r
            pool.shutdownNow();\r
            Thread.currentThread().interrupt();\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: GRACEFUL EXECUTOR SERVICE SHUTDOWN PROTOCOL - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        ExecutorService executor = Executors.newFixedThreadPool(2);\r
\r
        executor.submit(() -> {\r
            System.out.println("  [Worker] Performing task safely...");\r
            try { Thread.sleep(200); } catch (InterruptedException ignored) {}\r
            System.out.println("  [Worker] Finished task safely before shutdown!");\r
        });\r
\r
        System.out.println(">>> Executing 2-Phase Graceful Shutdown Protocol...");\r
        shutdownAndAwaitTermination(executor);\r
\r
        System.out.println("\\n>>> Pool shutdown complete! Is Terminated? " + executor.isTerminated());\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,w=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_007: ExecutorService, Thread Pools & CompletableFuture\r
Topic 9: Graceful Executor Shutdown\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. GRACEFUL SHUTDOWN PROTOCOL:\r
   - 'shutdown()': Stops accepting new tasks; drains existing queue.\r
   - 'shutdownNow()': Sends 'interrupt()' to running threads; returns unstarted tasks.\r
   - 'awaitTermination(t, unit)': Blocks calling thread waiting for termination.\r
   - Standard 2-Phase: 'shutdown()' → 'await(5s)' → if timeout: 'shutdownNow()' → 'await(5s)'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,k=[{question:"Explain the standard 2-Phase Graceful Shutdown Protocol for 'ExecutorService' recommended by Oracle.",shortAnswer:"1. 'Phase 1 (Polite Drain)': Call 'pool.shutdown()' to reject new incoming submissions while allowing all currently queued and executing tasks to finish. 2. 'Wait SLA': Call 'pool.awaitTermination(timeout, unit)' to block and wait for completion. 3. 'Phase 2 (Forceful Cancellation)': If the timeout expires before tasks complete, call 'pool.shutdownNow()' to send thread interrupts ('Thread.interrupt()') to currently running workers and drain unstarted tasks from the queue into a List<Runnable>. 4. 'Final Wait': Call 'awaitTermination()' a second time to ensure all interrupted tasks unwind and terminate cleanly.",explanation:"Standard production graceful shutdown idiom from Java official documentation.",hint:"Phase 1: shutdown() + awaitTermination(); Phase 2 (if timeout): shutdownNow() + awaitTermination().",level:"Intermediate",codeExample:"pool.shutdown(); if (!pool.awaitTermination(5, TimeUnit.SECONDS)) pool.shutdownNow();"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_007 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Graceful Shutdown"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Graceful Shutdown of ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"ExecutorService"}),": The 2-Phase Protocol"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master production cleanup lifecycles: implementing the canonical 2-phase shutdown idiom combining ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"shutdown()"}),", ",e.jsx("code",{className:"text-amber-300 font-mono",children:"awaitTermination()"}),", and ",e.jsx("code",{className:"text-rose-300 font-mono",children:"shutdownNow()"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:f,title:"GracefulExecutorShutdownProtocolDemo.java",highlightLines:[7,10,16,17,20,21,23,24,38,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Graceful Shutdown FAQs",questions:k})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:w,title:"Module 008_007 Topic 9: Graceful Executor Shutdown",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_007_topic9_graceful_executor_shutdown_note.txt"})}),e.jsx(a,{note:"Never leave an ExecutorService running when your application shuts down! Always use the 2-phase shutdown protocol: first call shutdown() to let existing tasks finish, and if they take too long, call shutdownNow() to cancel them! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"}));export{j as T,v as a,C as b,O as c,R as d};
