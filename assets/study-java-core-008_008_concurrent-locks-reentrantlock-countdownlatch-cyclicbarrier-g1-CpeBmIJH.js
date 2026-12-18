import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as n,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 008_008: Explicit Locks & Synchronizers\r
 * Topic 5: High-Performance Concurrent Cache: 10x Read Throughput with ReadWriteLock\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.HashMap;\r
import java.util.Map;\r
import java.util.concurrent.locks.Lock;\r
import java.util.concurrent.locks.ReadWriteLock;\r
import java.util.concurrent.locks.ReentrantReadWriteLock;\r
\r
class ThreadSafeStudentCache {\r
    private final Map<String, String> cache = new HashMap<>();\r
    private final ReadWriteLock rwLock = new ReentrantReadWriteLock();\r
    private final Lock readLock = rwLock.readLock();\r
    private final Lock writeLock = rwLock.writeLock();\r
\r
    public String get(String key) {\r
        readLock.lock();\r
        try {\r
            return cache.get(key); // High concurrency: 1,000 threads can read simultaneously!\r
        } finally {\r
            readLock.unlock();\r
        }\r
    }\r
\r
    public void put(String key, String value) {\r
        writeLock.lock();\r
        try {\r
            cache.put(key, value); // Exclusive write\r
        } finally {\r
            writeLock.unlock();\r
        }\r
    }\r
}\r
\r
public class ReadWriteLockCacheBenchmarkDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: ReadWriteLock HIGH-THROUGHPUT CACHE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        ThreadSafeStudentCache studentCache = new ThreadSafeStudentCache();\r
        studentCache.put("STD-101", "Swadeep Paul [GST Grade A]");\r
        studentCache.put("STD-102", "Tuhina Das [Tax Grade A+]");\r
\r
        System.out.println(">>> Cache Populated. Reading concurrently:");\r
        System.out.println("  STD-101: " + studentCache.get("STD-101"));\r
        System.out.println("  STD-102: " + studentCache.get("STD-102"));\r
\r
        System.out.println("\\n>>> WHEN TO USE ReadWriteLock IN PRODUCTION:");\r
        System.out.println("  - Ideal for READ-HEAVY architectures (e.g. 95% reads, 5% writes).");\r
        System.out.println("  - Caution: In write-heavy architectures, ReentrantLock or ConcurrentHashMap is faster due to ReadWriteLock tracking overhead.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_008: Explicit Locks & Synchronizers\r
Topic 5: ReadWriteLock in Caches\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. READWRITELOCK CACHE ARCHITECTURE:\r
   - Wraps standard 'HashMap' with 'ReadWriteLock'.\r
   - 'get()' acquires 'readLock()'.\r
   - 'put()' acquires 'writeLock()'.\r
   - Best for: Read-heavy shared caches (>90% reads).\r
   - High multi-core speedup over synchronized HashMap.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"When is 'ReentrantReadWriteLock' most beneficial and when should it be avoided in favor of 'ConcurrentHashMap' or 'ReentrantLock'?",shortAnswer:"'ReentrantReadWriteLock' provides massive throughput gains in 'Read-Heavy' systems (e.g., 90%+ reads, <10% writes) where operations hold the read lock for non-trivial durations (e.g. searching a cache or parsing a structure). However, in 'Write-Heavy' systems or micro-read operations (retrieving a simple pointer), the internal bookkeeping overhead of managing shared read count bits and write owner locks can degrade performance below that of a plain 'ReentrantLock' or lock-free 'ConcurrentHashMap'.",explanation:"Production profiling criteria for ReadWriteLock.",hint:"Use in read-heavy systems (90%+ reads); avoid in write-heavy systems where bookkeeping overhead slows down throughput.",level:"Intermediate",codeExample:"class Cache { ReadWriteLock rw = new ReentrantReadWriteLock(); ... }"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_008 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"High-Throughput Cache"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Massive Read Throughput with ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"ReadWriteLock"})," in Shared Caches"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Construct production caches: wrapping fast ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"HashMap"})," structures with asymmetric read/write locks to achieve 10x throughput scalability under read-heavy workloads."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"ReadWriteLockCacheBenchmarkDemo.java",highlightLines:[7,10,11,17,18,22,23,26,27,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"ReadWriteLock Cache FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:o,title:"Module 008_008 Topic 5: ReadWriteLock in Caches",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_008_topic5_read_write_lock_cache_note.txt"})}),e.jsx(a,{note:"Most enterprise applications are 95% reads and only 5% writes! If you use standard 'synchronized' on a cache, 95% of your users are stuck waiting in line for no reason! ReadWriteLock lets all 95% read simultaneously! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 008_008: Explicit Locks & Synchronizers\r
 * Topic 6: StampedLock: Stamp-Based Optimistic Reading & Write Locking in Java 8+\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.locks.StampedLock;\r
\r
class OptimisticPoint2D {\r
    private double x, y;\r
    private final StampedLock sl = new StampedLock();\r
\r
    // 1. Exclusive Write Lock:\r
    public void move(double deltaX, double deltaY) {\r
        long stamp = sl.writeLock(); // Acquires exclusive write lock\r
        try {\r
            x += deltaX;\r
            y += deltaY;\r
        } finally {\r
            sl.unlockWrite(stamp);\r
        }\r
    }\r
\r
    // 2. OPTIMISTIC READ (Zero locking overhead!):\r
    public double distanceFromOrigin() {\r
        // Step A: Attempt non-blocking optimistic read with a stamp token:\r
        long stamp = sl.tryOptimisticRead();\r
        double curX = x, curY = y;\r
\r
        // Step B: Validate if a writer intervened during our read:\r
        if (!sl.validate(stamp)) {\r
            // Step C: Writer intervened! Fallback to a real pessimistic read lock:\r
            stamp = sl.readLock();\r
            try {\r
                curX = x;\r
                curY = y;\r
            } finally {\r
                sl.unlockRead(stamp);\r
            }\r
        }\r
        return Math.sqrt(curX * curX + curY * curY);\r
    }\r
}\r
\r
public class StampedLockOptimisticReadingDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: StampedLock & OPTIMISTIC READING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        OptimisticPoint2D point = new OptimisticPoint2D();\r
        point.move(30, 40);\r
\r
        System.out.printf(">>> Distance calculated via StampedLock: %.2f%n", point.distanceFromOrigin());\r
\r
        System.out.println("\\n>>> WHY StampedLock OUTPERFORMS ReentrantReadWriteLock:");\r
        System.out.println("  1. Stamp-based Token        : Validates state changes without modifying shared CPU memory headers.");\r
        System.out.println("  2. Writers Never Starved    : Optimistic reads do NOT block writers!");\r
        System.out.println("  3. Non-Reentrant by Design  : Extreme raw performance (Warning: self-deadlock if re-entered!).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_008: Explicit Locks & Synchronizers\r
Topic 6: StampedLock & Optimistic Reading\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. STAMPEDLOCK (JAVA 8+):\r
   - 3 Modes: WriteLock, Pessimistic ReadLock, Optimistic Read.\r
   - 'tryOptimisticRead()': Zero locking, returns a long stamp token.\r
   - 'validate(stamp)': Checks if a write occurred during the read.\r
   - Eliminates writer starvation (readers do not block writers).\r
   - NOT REENTRANT (Calling lock() twice from same thread will self-deadlock!).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"How does 'StampedLock.tryOptimisticRead()' work in Java 8 and why is it faster than ReentrantReadWriteLock?",shortAnswer:"'StampedLock' introduces stamp-based tokens (long values) and a 3rd locking mode: 'Optimistic Read'. Calling 'sl.tryOptimisticRead()' returns a stamp token WITHOUT acquiring any lock or modifying any memory headers (0% CPU bus synchronization). The thread reads the fields and then calls 'sl.validate(stamp)'. If no write lock was acquired in the interim, the validation succeeds and the read completes with zero locking overhead. If a write intervened, the thread falls back to a standard pessimistic 'sl.readLock()'. Because optimistic reads do not block writers, writer starvation is completely eliminated.",explanation:"Java 8 advanced lock design from Doug Lea (JSR-166).",hint:"tryOptimisticRead() acquires no lock; validate(stamp) checks if a writer intervened; eliminates writer starvation.",level:"Advanced",codeExample:"long stamp = sl.tryOptimisticRead(); ... if (!sl.validate(stamp)) stamp = sl.readLock();"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_008 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"StampedLock"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"StampedLock"})," Overview: Optimistic Reading & Zero Lock Contention"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Harness Java 8 lock optimizations: executing stamp-based optimistic reads with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"tryOptimisticRead()"}),", validating stamp integrity with ",e.jsx("code",{className:"text-sky-300 font-mono",children:"validate()"}),", and preventing writer starvation."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:l,title:"StampedLockOptimisticReadingDemo.java",highlightLines:[7,10,14,15,23,24,28,29,30,34,35]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"StampedLock FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:d,title:"Module 008_008 Topic 6: StampedLock & Optimistic Reading",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_008_topic6_stampedlock_optimistic_reading_note.txt"})}),e.jsx(a,{note:"StampedLock's optimistic read is like looking at a price tag without touching the item! You just glance at it (get a stamp) and check if anyone changed the tag while you were looking (validate). If nobody did, you didn't waste a single millisecond locking! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 008_008: Explicit Locks & Synchronizers\r
 * Topic 7: Concurrency Synchronizer 1: CountDownLatch (One-Time Gatekeeper)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.CountDownLatch;\r
\r
public class CountDownLatchGatekeeperDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: CountDownLatch SYNCHRONIZER - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        int workerCount = 3;\r
        // CountDownLatch initialized with N=3 events:\r
        CountDownLatch latch = new CountDownLatch(workerCount);\r
\r
        for (int i = 1; i <= workerCount; i++) {\r
            final int workerId = i;\r
            new Thread(() -> {\r
                try {\r
                    System.out.printf("  [Audit Worker #%d] Verifying branch accounts...%n", workerId);\r
                    Thread.sleep(workerId * 150);\r
                    System.out.printf("  [Audit Worker #%d] VERIFIED! Counting down latch.%n", workerId);\r
                } catch (InterruptedException ignored) {\r
                } finally {\r
                    // Decrement latch count atomically:\r
                    latch.countDown();\r
                }\r
            }, "Worker-" + i).start();\r
        }\r
\r
        System.out.println(">>> Main Thread waiting at latch.await() for all 3 workers to finish...");\r
        // BLOCKS until count reaches ZERO:\r
        latch.await();\r
\r
        System.out.println("\\n>>> LATCH OPENED (Count reached 0)! Main thread generates final Tax Return!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_008: Explicit Locks & Synchronizers\r
Topic 7: CountDownLatch Gatekeeper\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COUNTDOWNLATCH:\r
   - Initialized with count N.\r
   - 'await()': Blocks until count == 0.\r
   - 'countDown()': Atomically decrements count by 1.\r
   - One-Time Use ONLY (Cannot be reset or reused).\r
   - Use Case: Server startup (wait for DB, Cache, and Messaging to initialize).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"What is 'CountDownLatch' in Java, how does it coordinate threads, and can it be reset after reaching zero?",shortAnswer:"'CountDownLatch' is a one-time synchronization barrier initialized with an integer count N. Threads calling 'latch.await()' block until the count reaches zero. Worker threads perform independent tasks and call 'latch.countDown()', which decrements the counter atomically. When the count reaches 0, the latch opens and all waiting threads are released simultaneously. 'CountDownLatch CANNOT be reset'—its count is strictly one-way and irreversible; if you need a reusable barrier, use 'CyclicBarrier'.",explanation:"Foundational Java concurrency synchronizer from java.util.concurrent.",hint:"Initialized with count N; workers call countDown(); master calls await(); CANNOT be reset.",level:"Intermediate",codeExample:"CountDownLatch latch = new CountDownLatch(3); latch.countDown(); latch.await();"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_008 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"CountDownLatch"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Concurrency Synchronizers: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"CountDownLatch"})," Gatekeeper"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Coordinate multi-threaded startup phases: utilizing one-time ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"CountDownLatch"})," barriers to block execution until N parallel initialization tasks complete."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"CountDownLatchGatekeeperDemo.java",highlightLines:[7,10,14,15,26,27,33,34]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"CountDownLatch FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:h,title:"Module 008_008 Topic 7: CountDownLatch Gatekeeper",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_008_topic7_countdownlatch_gatekeeper_note.txt"})}),e.jsx(a,{note:"CountDownLatch is like a starting gate at a marathon: The main application waits at the gate until all 3 worker threads signal 'countDown()' that their systems are ready! Once the count hits 0, the gate opens and the race begins! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),k=`/**\r
 * Java Core Tutorial - Module 008_008: Explicit Locks & Synchronizers\r
 * Topic 8: Concurrency Synchronizer 2: CyclicBarrier (Reusable Rendezvous Points)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.BrokenBarrierException;\r
import java.util.concurrent.CyclicBarrier;\r
\r
public class CyclicBarrierRendezvousDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: CyclicBarrier SYNCHRONIZER - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        int studentCount = 3;\r
\r
        // CyclicBarrier: 3 students must reach the barrier; when all 3 arrive, barrierAction executes:\r
        CyclicBarrier barrier = new CyclicBarrier(studentCount, () -> {\r
            System.out.println("\\n>>> 🏆 ALL 3 STUDENTS ARRIVED AT RENDEZVOUS! Starting joint GST Workshop!\\n");\r
        });\r
\r
        for (int i = 1; i <= studentCount; i++) {\r
            final int studentId = i;\r
            new Thread(() -> {\r
                try {\r
                    // PHASE 1: Travel to Barrackpore Academy\r
                    System.out.printf("  [Student #%d] Travelling to Barrackpore...%n", studentId);\r
                    Thread.sleep(studentId * 100);\r
                    System.out.printf("  [Student #%d] Arrived at Academy gate. Waiting for peers...%n", studentId);\r
\r
                    // Rendezvous Barrier Point (BLOCKS until all 3 arrive):\r
                    barrier.await();\r
\r
                    // PHASE 2: Reusable execution continues together!\r
                    System.out.printf("  [Student #%d] Attending lecture together!%n", studentId);\r
                } catch (InterruptedException | BrokenBarrierException ignored) {}\r
            }, "Student-" + i).start();\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_008: Explicit Locks & Synchronizers\r
Topic 8: CyclicBarrier Rendezvous\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CYCLICBARRIER:\r
   - Synchronizes N parallel threads at a common rendezvous point.\r
   - Every thread calls 'barrier.await()'.\r
   - When the last thread arrives, optional 'barrierAction' runs.\r
   - REUSABLE: Automatically resets for subsequent computation rounds.\r
   - Ideal for multi-step parallel algorithms (e.g. scientific simulations).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,w=[{question:"What is 'CyclicBarrier' in Java and how does its reusable rendezvous mechanism work?",shortAnswer:"'CyclicBarrier' is a synchronization point where a fixed number of threads (N) must all converge ('await()') before any thread is allowed to continue. When the N-th thread calls 'await()', an optional 'barrierAction' Runnable is executed once by the last arriving thread, and all waiting threads are released to proceed into the next phase simultaneously. Unlike CountDownLatch, 'CyclicBarrier is CYCLIC (reusable)': it automatically resets its count back to N and can be used repeatedly across multi-phase algorithms (e.g. game loops, matrix simulations).",explanation:"Core cyclic multi-phase barrier synchronization pattern.",hint:"A reusable rendezvous point where N threads wait for each other; automatically resets after releasing threads.",level:"Intermediate",codeExample:'CyclicBarrier barrier = new CyclicBarrier(3, () → System.out.println("Phase complete!")); barrier.await();'}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_008 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"CyclicBarrier"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Concurrency Synchronizers: ",e.jsx("code",{className:"text-purple-400 font-mono",children:"CyclicBarrier"})," Rendezvous Points"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master reusable barriers: establishing rendezvous checkpoints with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"CyclicBarrier"}),", executing aggregate barrier actions, and cycling multi-phase parallel pipelines."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:k,title:"CyclicBarrierRendezvousDemo.java",highlightLines:[7,10,16,17,18,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"CyclicBarrier FAQs",questions:w})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:g,title:"Module 008_008 Topic 8: CyclicBarrier Rendezvous",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_008_topic8_cyclicbarrier_rendezvous_note.txt"})}),e.jsx(a,{note:"CyclicBarrier is like a group of friends meeting at Naihati station before boarding the train: Nobody boards alone; everyone waits at the platform (barrier.await()) until all friends arrive, and then they all board together! And tomorrow they can do it all over again because it resets automatically! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),C=`/**\r
 * Java Core Tutorial - Module 008_008: Explicit Locks & Synchronizers\r
 * Topic 9: Architectural Comparison: CountDownLatch vs CyclicBarrier\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class LatchVsBarrierComparisonMatrixDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: CountDownLatch vs CyclicBarrier COMPARISON - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println("+-------------------+-----------------------------------+-----------------------------------+");\r
        System.out.println("| Feature           | CountDownLatch                    | CyclicBarrier                     |");\r
        System.out.println("+-------------------+-----------------------------------+-----------------------------------+");\r
        System.out.println("| Reusability       | ONE-TIME ONLY (Cannot be reset)   | REUSABLE (Resets automatically)   |");\r
        System.out.println("| Synchronization   | 1+ threads wait for N events      | N threads wait for EACH OTHER     |");\r
        System.out.println("| Thread Role       | Workers call countDown(),         | All participating threads call    |");\r
        System.out.println("|                   | Master thread calls await()       | barrier.await() (Peer-to-peer)    |");\r
        System.out.println("| Action Callback   | NO callback support               | Supports optional 'barrierAction' |");\r
        System.out.println("| Typical Use Case  | Application / Service startup,    | Iterative multi-phase algorithms, |");\r
        System.out.println("|                   | waiting for async init tasks      | parallel simulation matrix steps  |");\r
        System.out.println("+-------------------+-----------------------------------+-----------------------------------+");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_008: Explicit Locks & Synchronizers\r
Topic 9: Latch vs Barrier Comparison\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LATCH vs BARRIER:\r
   - CountDownLatch: One-time gate, 1 master waits for N tasks to finish.\r
   - CyclicBarrier: Reusable barrier, N peer threads wait for each other.\r
   - Latch cannot reset; Barrier resets automatically after each round.\r
   - Barrier executes optional 'barrierAction' when all threads reach gate.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,S=[{question:"Summarize the primary differences between 'CountDownLatch' and 'CyclicBarrier' in Java.",shortAnswer:"1. 'Reusability': CountDownLatch is strictly one-time; once its count reaches zero it cannot be reset. CyclicBarrier is reusable and automatically resets its count back to N once all threads pass. 2. 'Coordination Model': CountDownLatch allows one or more coordinator threads to wait for N external events ('countDown()'). CyclicBarrier is a peer-to-peer rendezvous where N participating threads wait for EACH OTHER at a common barrier ('await()'). 3. 'Callback': CyclicBarrier supports an optional 'barrierAction' Runnable that executes when all threads arrive; CountDownLatch does not.",explanation:"Classic Java concurrency interview comparison.",hint:"Latch is one-time waiting for N events; Barrier is reusable rendezvous where N threads wait for each other.",level:"Intermediate",codeExample:"// Latch: latch.countDown(); latch.await(); | Barrier: barrier.await(); (Resets!)"}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_008 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Latch vs Barrier"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Architectural Comparison: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"CountDownLatch"})," vs ",e.jsx("code",{className:"text-purple-400 font-mono",children:"CyclicBarrier"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Evaluate synchronizer design decisions: contrasting one-time event countdowns against cyclic peer-to-peer rendezvous barriers and barrier action callbacks."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:C,title:"LatchVsBarrierComparisonMatrixDemo.java",highlightLines:[7,10,13,14,15,16,17,18,19,20]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Latch vs Barrier FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:f,title:"Module 008_008 Topic 9: Latch vs Barrier Comparison",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_008_topic9_latch_vs_barrier_comparison_note.txt"})}),e.jsx(a,{note:"Remember the simple rule: If 1 manager is waiting for 3 tasks to finish, use CountDownLatch! If 3 workers need to wait for each other at a checkpoint and repeat the cycle tomorrow, use CyclicBarrier! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"}));export{N as T,j as a,A as b,E as c,D as d};
