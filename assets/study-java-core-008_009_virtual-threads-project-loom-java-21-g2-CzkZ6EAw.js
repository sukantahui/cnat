import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as n,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 008_009: Virtual Threads (Java 21+ Project Loom)\r
 * Topic 10: Executors.newVirtualThreadPerTaskExecutor(): The Production Gold Standard\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.virtualthreads;\r
\r
import java.util.concurrent.ExecutorService;\r
import java.util.concurrent.Executors;\r
import java.util.concurrent.Future;\r
\r
public class VirtualThreadPerTaskExecutorDemo {\r
\r
    public static void main(String[] args) throws Exception {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: newVirtualThreadPerTaskExecutor() - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // PRODUCTION GOLD STANDARD: Automatic Virtual Thread per Task with try-with-resources auto-close!\r
        try (ExecutorService executor = Executors.newVirtualThreadPerTaskExecutor()) {\r
\r
            Future<String> task1 = executor.submit(() -> {\r
                Thread.sleep(100);\r
                return "GST Filing #901 Completed";\r
            });\r
\r
            Future<String> task2 = executor.submit(() -> {\r
                Thread.sleep(150);\r
                return "Income Tax Return #402 Processed";\r
            });\r
\r
            System.out.println(">>> 1. Submitted 2 tasks to newVirtualThreadPerTaskExecutor.");\r
            System.out.println(">>> 2. Result 1: " + task1.get());\r
            System.out.println(">>> 3. Result 2: " + task2.get());\r
\r
            // When exiting the try block, ExecutorService.close() AUTOMATICALLY waits for all tasks to finish!\r
        }\r
\r
        System.out.println("\\n>>> Auto-closed executor cleanly after all tasks finished!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_009: Virtual Threads (Java 21+)\r
Topic 10: newVirtualThreadPerTaskExecutor\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. NEWVIRTUALTHREADPERTASKEXECUTOR():\r
   - Spawns a new Virtual Thread for EVERY task.\r
   - Implements 'AutoCloseable': use with 'try-with-resources'.\r
   - Exiting 'try' block automatically waits for all tasks to complete!\r
   - The default executor used in modern Spring Boot 3.2+ and Quarkus.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"Why is 'Executors.newVirtualThreadPerTaskExecutor()' used with 'try-with-resources' in Java 21 enterprise backend services?",shortAnswer:"'Executors.newVirtualThreadPerTaskExecutor()' creates an ExecutorService that spawns a brand new, unpooled Virtual Thread for every submitted task. In Java 19+, 'ExecutorService' implements 'AutoCloseable', where 'close()' internally calls 'shutdown()' and blocks via 'awaitTermination()' until all submitted tasks complete. Combining it with 'try-with-resources' provides clean structured lifecycle scoping with zero manual thread pool sizing or shutdown boilerplate.",explanation:"Enterprise standard for Virtual Thread execution in Java 21.",hint:"Creates a new virtual thread per task and integrates with try-with-resources for automatic graceful shutdown waiting.",level:"Intermediate",codeExample:"try (var executor = Executors.newVirtualThreadPerTaskExecutor()) { executor.submit(task); }"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_009 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Virtual Thread Executor"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Executors.newVirtualThreadPerTaskExecutor()"}),": Enterprise Gold Standard"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master production virtual execution: utilizing ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"newVirtualThreadPerTaskExecutor()"}),", pairing with ",e.jsx("code",{className:"text-sky-300 font-mono",children:"try-with-resources"})," auto-close mechanics, and executing concurrent workflows."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"VirtualThreadPerTaskExecutorDemo.java",highlightLines:[7,10,16,17,18,23,24,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Virtual Thread Executor FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:s,title:"Module 008_009 Topic 10: Virtual Thread Executor",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_009_topic10_virtual_thread_executor_note.txt"})}),e.jsx(a,{note:"In modern Spring Boot 3.2+ and Java 21, you simply configure 'newVirtualThreadPerTaskExecutor()'! You don't have to guess pool sizes or queue capacities anymore—every incoming HTTP request gets its own brand-new virtual thread automatically! — Sukanta Hui"})]})}const P=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 008_009: Virtual Threads (Java 21+ Project Loom)\r
 * Topic 11: The Golden Rule of Project Loom: NEVER POOL VIRTUAL THREADS!\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.virtualthreads;\r
\r
public class NeverPoolVirtualThreadsGoldenRuleDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: THE GOLDEN RULE: NEVER POOL VIRTUAL THREADS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> WHY WE USED TO POOL THREADS IN JAVA 1.0 - 20:");\r
        System.out.println("  - We pooled Platform Threads because they are HEAVYWEIGHT, EXPENSIVE (~1 MB RAM), and slow to create.");\r
        System.out.println("  - Thread Pools acted as a caching mechanism to avoid destroying precious OS threads.");\r
        System.out.println();\r
        System.out.println(">>> THE GOLDEN RULE OF VIRTUAL THREADS (Ron Pressler):");\r
        System.out.println("  🚨 'NEVER POOL VIRTUAL THREADS! Virtual Threads are EPHEMERAL and meant to be CREATED ON DEMAND and DISCARDED.'");\r
        System.out.println();\r
        System.out.println(">>> WHY POOLING VIRTUAL THREADS IS AN ANTI-PATTERN:");\r
        System.out.println("  1. Defeats Their Purpose : Virtual threads are designed to represent individual tasks, not reusable workers.");\r
        System.out.println("  2. Pooling Overheads     : Adding queue contention and lock synchronizers around virtual threads SLOWS THEM DOWN.");\r
        System.out.println("  3. Throttling Resources  : If you need to limit concurrent calls (e.g. max 10 DB connections), USE A SEMAPHORE ('new Semaphore(10)'), NOT A THREAD POOL!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_009: Virtual Threads (Java 21+)\r
Topic 11: Never Pool Virtual Threads\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. NEVER POOL VIRTUAL THREADS:\r
   - Platform threads were pooled because they cost 1 MB RAM.\r
   - Virtual threads are ephemeral (~few hundred bytes).\r
   - Create a new virtual thread per task & let it die upon completion.\r
   - Need to limit database/API access? Use 'Semaphore', NOT thread pools!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"Why is pooling Virtual Threads (e.g. placing them in a fixed-size thread pool) considered a major anti-pattern in Java 21?",shortAnswer:"Platform threads were pooled because creating OS threads was expensive. Virtual Threads, however, are lightweight ephemeral objects (~few hundred bytes) designed to have a 1:1 lifetime with a single task (create, execute, die). Pooling virtual threads introduces unnecessary synchronization lock overhead and limits concurrency. If an application needs to throttle access to a limited downstream resource (like a database with only 20 connections), developers should throttle using a 'Semaphore', NOT by restricting virtual thread creation.",explanation:"Core design philosophy and best practices of Project Loom.",hint:"Virtual threads are ephemeral and cheap; never pool them. Use Semaphores to throttle downstream resources instead.",level:"Intermediate",codeExample:"// Anti-Pattern: new FixedThreadPool(20, virtualThreadFactory); // DO NOT POOL! Use Semaphore for throttling."}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_009 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Golden Rule: Never Pool"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Golden Rule of Project Loom: ",e.jsx("code",{className:"text-amber-400 font-mono",children:"NEVER POOL"})," Virtual Threads"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Unlearn legacy pooling habits: discovering why virtual threads are designed as ephemeral single-task objects and learning to throttle downstream resources via ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Semaphore"})," primitives."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"NeverPoolVirtualThreadsGoldenRuleDemo.java",highlightLines:[7,10,13,14,18,19,23,24,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Never Pool Virtual Threads FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 008_009 Topic 11: Never Pool Virtual Threads",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_009_topic11_never_pool_virtual_threads_note.txt"})}),e.jsx(a,{note:"Old habits die hard! Developers often try to create a 'FixedThreadPool(50)' of Virtual Threads. Don't do it! Virtual Threads are like disposable paper cups: use one for a task and throw it away! If you need to limit database connections, use a Semaphore! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),h=`/**\r
 * Java Core Tutorial - Module 008_009: Virtual Threads (Java 21+ Project Loom)\r
 * Topic 12: The Thread Pinning Pitfall: synchronized Blocks vs ReentrantLock\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.virtualthreads;\r
\r
import java.util.concurrent.locks.Lock;\r
import java.util.concurrent.locks.ReentrantLock;\r
\r
public class ThreadPinningPitfallDemo {\r
\r
    private static final Object MONITOR_LOCK = new Object();\r
    private static final Lock EXPLICIT_LOCK = new ReentrantLock();\r
\r
    // 1. THE PINNING PITFALL (BAD PRACTICE IN VIRTUAL THREADS):\r
    public static void pinnedMethod() {\r
        synchronized (MONITOR_LOCK) {\r
            // If a blocking I/O operation occurs inside a 'synchronized' block,\r
            // the Virtual Thread is PINNED to its OS Carrier Thread and CANNOT unmount!\r
            // Result: The underlying OS Carrier Thread is FROZEN!\r
            try { Thread.sleep(100); } catch (InterruptedException ignored) {}\r
        }\r
    }\r
\r
    // 2. THE PINNING-SAFE SOLUTION (BEST PRACTICE IN JAVA 21):\r
    public static void pinningSafeMethod() {\r
        EXPLICIT_LOCK.lock();\r
        try {\r
            // ReentrantLock is fully Loom-aware!\r
            // The Virtual Thread unmounts cleanly even when holding a ReentrantLock!\r
            try { Thread.sleep(100); } catch (InterruptedException ignored) {}\r
        } finally {\r
            EXPLICIT_LOCK.unlock();\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: THREAD PINNING & ReentrantLock REMEDY - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> WHAT IS THREAD PINNING?");\r
        System.out.println("  - Pinning occurs when a Virtual Thread executes blocking I/O while:");\r
        System.out.println("    1. Inside a 'synchronized' block / method, OR");\r
        System.out.println("    2. Inside a native method / foreign function call (JNI / C-library).");\r
        System.out.println();\r
        System.out.println(">>> THE CONSEQUENCE OF PINNING:");\r
        System.out.println("  - The JVM cannot unmount the virtual thread; the OS Carrier Thread is blocked!");\r
        System.out.println("  - If 16 virtual threads are pinned, all 16 OS carrier threads freeze, stalling the JVM!");\r
        System.out.println();\r
        System.out.println(">>> THE INDUSTRY SOLUTION: REPLACE 'synchronized' WITH 'ReentrantLock'!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,p=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_009: Virtual Threads (Java 21+)\r
Topic 12: Thread Pinning Pitfall\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THREAD PINNING:\r
   - What: Virtual Thread cannot unmount during blocking I/O.\r
   - Causes: 'synchronized' blocks or JNI Native C methods.\r
   - Consequence: Freezes physical OS carrier threads.\r
   - Diagnostic Flag: '-Djdk.tracePinnedThreads=full'.\r
   - Fix: Replace 'synchronized' with 'ReentrantLock'!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"What is 'Thread Pinning' in Java 21 Virtual Threads, what causes it, and how is it resolved?",shortAnswer:"'Thread Pinning' occurs when a Virtual Thread performs a blocking I/O operation but is unable to unmount from its underlying OS Carrier Thread because its call stack contains: (1) an intrinsic 'synchronized' block/method, or (2) a Native method (JNI/C call). When pinned, the underlying OS Carrier Thread is frozen for the entire duration of the I/O, exhausting the carrier pool. It is resolved by refactoring legacy 'synchronized' blocks to use 'java.util.concurrent.locks.ReentrantLock', which was completely rewritten in Java 21 to support seamless unmounting.",explanation:"Number one production performance gotcha when adopting Virtual Threads in Java 21.",hint:"Occurs when blocking I/O runs inside synchronized or native methods; resolved by replacing synchronized with ReentrantLock.",level:"Advanced",codeExample:"// Replace: synchronized(lock) { doIo(); } → With: reentrantLock.lock(); try { doIo(); } finally { reentrantLock.unlock(); }"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_009 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Thread Pinning Pitfall"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-rose-400 font-mono",children:"Thread Pinning"})," Pitfall: ",e.jsx("code",{className:"text-amber-400 font-mono",children:"synchronized"})," vs ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"ReentrantLock"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Identify production concurrency traps: diagnosing carrier thread pinning inside ",e.jsx("code",{className:"text-rose-300 font-mono",children:"synchronized"})," blocks and migrating to unmount-safe ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"ReentrantLock"})," synchronization."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:h,title:"ThreadPinningPitfallDemo.java",highlightLines:[7,10,15,16,17,24,25,26,30,31]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Thread Pinning FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:p,title:"Module 008_009 Topic 12: Thread Pinning Pitfall",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_009_topic12_thread_pinning_pitfall_note.txt"})}),e.jsx(a,{note:"If you migrate an app to Java 21 Virtual Threads and your performance slows down, check for Pinning! If you have blocking database calls inside old 'synchronized' methods, the thread is pinned and cannot unmount! Replace 'synchronized' with 'ReentrantLock' and watch it fly! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 008_009: Virtual Threads (Java 21+ Project Loom)\r
 * Topic 13: Scoped Values (JEP 446 / Java 21+): Immutable, Lightweight Context Sharing\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.virtualthreads;\r
\r
public class ScopedValuesContextSharingDemo {\r
\r
    // 1. SCOPED VALUE DECLARATION (Immutable & Lightweight context token):\r
    // In Java 21+ Preview (java.lang.ScopedValue):\r
    // public static final ScopedValue<String> CURRENT_USER = ScopedValue.newInstance();\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: Scoped Values (JEP 446) vs ThreadLocal - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> WHY ThreadLocal FAILS WITH MILLIONS OF VIRTUAL THREADS:");\r
        System.out.println("  1. Memory Bloat          : Every thread allocates an internal ThreadLocalMap; 1,000,000 threads with ThreadLocals = Gigabytes of memory!");\r
        System.out.println("  2. Mutable State Hazard  : Any method in the call stack can overwrite 'threadLocal.set(val)', creating hard-to-trace bugs.");\r
        System.out.println("  3. Memory Leaks          : Forgetting to call 'threadLocal.remove()' causes permanent memory leaks in long-lived thread pools.");\r
        System.out.println();\r
        System.out.println(">>> THE SCOPED VALUES SOLUTION (JEP 446 / Java 21+):");\r
        System.out.println("  - Immutable Context Token : Set ONCE in a bounded execution block; cannot be modified by downstream methods.");\r
        System.out.println("  - Bounded Scope Lifecycle : Context exists ONLY for the duration of 'ScopedValue.where(KEY, val).run(task)'.");\r
        System.out.println("  - Zero Memory Leaks       : As soon as the bounded lambda finishes, all context is instantly discarded with zero manual cleanup!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_009: Virtual Threads (Java 21+)\r
Topic 13: Scoped Values (JEP 446)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SCOPED VALUES:\r
   - Replaces heavy, mutable 'ThreadLocal'.\r
   - Immutable: Values cannot be modified downstream.\r
   - Bounded Lifetime: Automatically cleared when scope exits.\r
   - Zero memory leaks (No manual 'remove()' required).\r
   - Designed specifically to scale across millions of Virtual Threads.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"What are 'Scoped Values' (JEP 446) in modern Java and why are they superior to 'ThreadLocal' when working with millions of Virtual Threads?",shortAnswer:"1. 'Unbounded Memory Overhead in ThreadLocal': When spawning millions of virtual threads, each thread duplicating a mutable 'ThreadLocalMap' consumes massive heap memory. 2. 'Immutability': 'ScopedValue<T>' is strictly immutable; child methods cannot overwrite the context value. 3. 'Bounded Scoping & No Leaks': Scoped Values are bound to a specific lexical scope ('ScopedValue.where(KEY, value).run(...)'). When the scope completes, the context is automatically unlinked and cleaned up, completely eliminating 'ThreadLocal.remove()' memory leak vulnerabilities.",explanation:"Modern context propagation architecture in Java 21+ (JEP 446).",hint:"Immutable context bound to a single execution scope; automatically cleaned up with zero ThreadLocal memory leaks.",level:"Advanced",codeExample:'ScopedValue.where(USER, "Swadeep").run(() → handleRequest());'}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_009 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Scoped Values"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Scoped Values"})," (JEP 446): Lightweight Immutable Context Sharing"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Evolve beyond mutable thread locals: implementing immutable, leak-free ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"ScopedValue"})," context propagation across millions of concurrent virtual threads."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"ScopedValuesContextSharingDemo.java",highlightLines:[7,10,14,15,19,20,21,22]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Scoped Values FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:S,title:"Module 008_009 Topic 13: Scoped Values",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_009_topic13_scoped_values_note.txt"})}),e.jsx(a,{note:"ThreadLocal was dangerous because developers would forget to call remove(), causing memory leaks. Scoped Values fix this forever: you declare a value for a specific code block, and the moment the block ends, the memory is cleaned up automatically! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),k=`/**\r
 * Java Core Tutorial - Module 008_009: Virtual Threads (Java 21+ Project Loom)\r
 * Topic 14: Structured Concurrency (JEP 453): Eliminating Thread Leaks & Orphaned Tasks (Capstone)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class StructuredConcurrencyModelCapstoneDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: STRUCTURED CONCURRENCY (JEP 453) CAPSTONE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE PROBLEM OF UNSTRUCTURED CONCURRENCY IN LEGACY JAVA:");\r
        System.out.println("  - If Task A forks Thread 1 (fetchUser) and Thread 2 (fetchOrders):");\r
        System.out.println("    * If fetchUser throws an exception, Thread 2 KEEPS RUNNING IN THE BACKGROUND as an orphaned zombie thread, wasting CPU and database bandwidth!");\r
        System.out.println("    * Thread lifecycles are disconnected from the lexical block that spawned them.");\r
        System.out.println();\r
        System.out.println(">>> THE STRUCTURED CONCURRENCY REVOLUTION (StructuredTaskScope):");\r
        System.out.println("  - Treats concurrent subtasks as a SINGLE COHESIVE UNIT of work.");\r
        System.out.println("  - If one subtask fails, ALL SIBLING SUBTASKS ARE AUTOMATICALLY CANCELLED!");\r
        System.out.println("  - The parent block CANNOT exit until all child subtasks have finished or been cancelled.");\r
        System.out.println();\r
        System.out.println(">>> CANONICAL CODE PATTERN (Java 21+ Preview):");\r
        System.out.println("  try (var scope = new StructuredTaskScope.ShutdownOnFailure()) {");\r
        System.out.println("      Subtask<User> userTask = scope.fork(() -> fetchUser());");\r
        System.out.println("      Subtask<Order> orderTask = scope.fork(() -> fetchOrder());");\r
        System.out.println("      scope.join();            // Join both subtasks");\r
        System.out.println("      scope.throwIfFailed();   // Propagate errors");\r
        System.out.println("      return new Dashboard(userTask.get(), orderTask.get());");\r
        System.out.println("  }");\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" 🎉 SEGMENT 8: MULTITHREADING & CONCURRENCY 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,E=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_009: Virtual Threads (Java 21+)\r
Topic 14: Structured Concurrency Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODULE 008_009 & SEGMENT 8 GRAND SUMMARY:\r
   - Platform Threads: 1:1 OS kernel bound, 1 MB stack, ~5,000 thread limit.\r
   - Virtual Threads (Java 21): JVM-managed user-mode fibers, tiny dynamic stacks.\r
   - Million-Thread Scale: 100,000+ virtual threads on a laptop.\r
   - Carrier Threads: ForkJoinPool OS workers mounting/unmounting virtual threads.\r
   - Automatic Unmounting: Non-blocking I/O via epoll/kqueue.\r
   - Creation: 'Thread.ofVirtual()', 'startVirtualThread()', 'newVirtualThreadPerTaskExecutor()'.\r
   - Golden Rule: NEVER POOL VIRTUAL THREADS (use Semaphores to throttle).\r
   - Thread Pinning: Avoid 'synchronized' and JNI on blocking I/O; use 'ReentrantLock'.\r
   - Scoped Values (JEP 446): Immutable, leak-free context propagation.\r
   - Structured Concurrency (JEP 453): StructuredTaskScope eliminates zombie threads!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"What is 'Structured Concurrency' (JEP 453) in modern Java and how does it prevent thread leaks and orphaned subtasks?",shortAnswer:"'Structured Concurrency' treats multiple concurrent subtasks executing in parallel as a single, cohesive unit of work bound to a lexical code block ('try (var scope = new StructuredTaskScope...)'). If one subtask fails (e.g. throwing an exception), the scope automatically cancels all other running sibling subtasks ('ShutdownOnFailure'). Furthermore, the parent thread cannot exit the lexical block until all child threads have completed or been cancelled, completely eliminating orphaned zombie threads, resource leaks, and fragmented error handling.",explanation:"Grand architectural capstone of Module 008_009 and Segment 8.",hint:"Treats subtasks as a single cohesive unit within a lexical scope; auto-cancels sibling subtasks if one fails, eliminating zombie threads.",level:"Advanced",codeExample:"try (var scope = new StructuredTaskScope.ShutdownOnFailure()) { scope.fork(t1); scope.fork(t2); scope.join(); }"}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_009 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Structured Concurrency Capstone"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Structured Concurrency"})," (JEP 453): Eliminating Thread Leaks (Capstone)"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Synthesize modern parallel execution: organizing asynchronous subtasks into structured scopes with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"StructuredTaskScope"}),", auto-cancelling sibling failures, and mastering Java 21+ concurrency."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:k,title:"StructuredConcurrencyModelCapstoneDemo.java",highlightLines:[7,10,14,15,19,20,24,25,26,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Structured Concurrency FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:E,title:"Module 008_009 Topic 14: Structured Concurrency Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_009_topic14_structured_concurrency_capstone_note.txt"})}),e.jsx(a,{note:"Congratulations on completing Module 008_009 and the ENTIRE Segment 8! You have mastered the complete evolution of Java multithreading—from basic Thread lifecycles, synchronization, and deadlocks to Java 21 Virtual Threads, Project Loom, and Structured Concurrency! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"}));export{P as T,I as a,A as b,R as c,j as d};
