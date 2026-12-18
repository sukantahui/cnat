import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as n,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 008_002: Thread Control & Daemon Threads\r
 * Topic 0: Controlling Thread Timing: Thread.sleep(millis) & The No-Lock-Release Rule\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class ThreadSleepTimingAndLockRuleDemo {\r
\r
    private static final Object VAULT_LOCK = new Object();\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: Thread.sleep(millis) & LOCK RETENTION RULE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Thread sleepingWorker = new Thread(() -> {\r
            synchronized (VAULT_LOCK) {\r
                System.out.println(">>> 1. [Sleeping Worker] Entered synchronized block & acquired VAULT_LOCK.");\r
                try {\r
                    System.out.println("  [Sleeping Worker] Going to sleep for 2 seconds (Thread.sleep(2000))...");\r
                    // Calling Thread.sleep() transitions thread to TIMED_WAITING:\r
                    Thread.sleep(2000); // CRITICAL: Does NOT release VAULT_LOCK!\r
                    System.out.println("  [Sleeping Worker] Woke up! Releasing VAULT_LOCK now.");\r
                } catch (InterruptedException e) {\r
                    System.out.println("  [Sleeping Worker] Sleep interrupted!");\r
                }\r
            }\r
        }, "Sleeping-Worker");\r
\r
        Thread waitingWorker = new Thread(() -> {\r
            System.out.println(">>> 2. [Waiting Worker] Attempting to acquire VAULT_LOCK...");\r
            synchronized (VAULT_LOCK) {\r
                System.out.println("  [Waiting Worker] FINALLY acquired VAULT_LOCK after sleeper woke up!");\r
            }\r
        }, "Waiting-Worker");\r
\r
        sleepingWorker.start();\r
        Thread.sleep(100); // Ensure sleepingWorker gets lock first\r
        waitingWorker.start();\r
\r
        sleepingWorker.join();\r
        waitingWorker.join();\r
\r
        System.out.println("\\n>>> THE GOLDEN RULE OF Thread.sleep(millis):");\r
        System.out.println("  1. Pauses Current Thread: Moves the calling thread from RUNNABLE to TIMED_WAITING.");\r
        System.out.println("  2. DOES NOT RELEASE LOCKS: If the thread holds an intrinsic monitor lock ('synchronized') or explicit lock, it HOLDS ONTO THE LOCK while sleeping!");\r
        System.out.println("  3. Contrast with wait(): 'Object.wait()' RELEASES the monitor lock; 'Thread.sleep()' KEEPS the monitor lock!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_002: Thread Control & Daemon Threads\r
Topic 0: Thread.sleep() & Lock Rule\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THREAD.SLEEP(MILLIS):\r
   - Static method pausing currently executing thread.\r
   - Transitions thread to 'TIMED_WAITING' state.\r
   - Throws checked 'InterruptedException'.\r
   - NEVER releases locks (holds onto synchronized monitors!).\r
   - In contrast: 'Object.wait()' releases monitor locks.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"Does 'Thread.sleep(millis)' release intrinsic monitor locks held inside a 'synchronized' block, and how does this contrast with 'Object.wait()'?",shortAnswer:"NO. 'Thread.sleep(millis)' does NOT release any monitor locks or synchronized locks held by the sleeping thread; other threads competing for those same locks remain BLOCKED for the entire duration of the sleep. In contrast, 'Object.wait()' immediately RELEASES the intrinsic monitor lock and enters the WAITING pool, allowing other threads to acquire the lock.",explanation:"Core multithreading distinction between sleep() and wait().",hint:"sleep() keeps locks; wait() releases locks.",level:"Intermediate",codeExample:"synchronized(lock) { Thread.sleep(1000); } // Keeps lock | synchronized(lock) { lock.wait(); } // Releases lock"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_002 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Thread.sleep()"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Controlling Thread Timing: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Thread.sleep(millis)"})," & The Lock Retention Rule"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master execution pauses: analyzing ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Thread.sleep()"})," mechanics, ",e.jsx("code",{className:"text-amber-300 font-mono",children:"TIMED_WAITING"})," transitions, and why sleeping threads hold onto locks without releasing them."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"ThreadSleepTimingAndLockRuleDemo.java",highlightLines:[7,10,15,16,20,21,28,29,41,42]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Thread.sleep() FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:o,title:"Module 008_002 Topic 0: Thread.sleep() and Lock Retention",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_002_topic0_thread_sleep_lock_rule_note.txt"})}),e.jsx(a,{note:"Remember this rule for exams: 'sleep()' sleeps with the key in its pocket! It never releases its synchronized lock! If you want a thread to release its lock while waiting, use 'wait()' instead! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),d=`/**\r
 * Java Core Tutorial - Module 008_002: Thread Control & Daemon Threads\r
 * Topic 1: Handling InterruptedException: Restoring Status via Thread.currentThread().interrupt()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class RestoringInterruptStatusDemo {\r
\r
    // Helper method that catches InterruptedException:\r
    public static void performBackgroundAudit() {\r
        try {\r
            System.out.println("  [Audit Worker] Performing long file I/O audit (sleeping)...");\r
            Thread.sleep(5000);\r
        } catch (InterruptedException e) {\r
            System.out.println("  [Audit Worker] Caught InterruptedException! (JVM cleared the interrupt flag to false!)");\r
\r
            // CRITICAL BEST PRACTICE: RESTORE INTERRUPT STATUS!\r
            // When InterruptedException is thrown, the JVM automatically CLEARS the interrupt flag.\r
            // If you swallow the exception without re-interrupting, callers higher up the stack will never know an interrupt occurred!\r
            Thread.currentThread().interrupt(); // Restores interrupted status to true!\r
            System.out.println("  [Audit Worker] Restored interrupt status: " + Thread.currentThread().isInterrupted());\r
        }\r
    }\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: RESTORING INTERRUPT STATUS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        Thread worker = new Thread(() -> {\r
            performBackgroundAudit();\r
\r
            // Checking interrupt status higher up the stack:\r
            if (Thread.currentThread().isInterrupted()) {\r
                System.out.println("\\n>>> Upper Layer Handler: Detected thread is interrupted! Initiating clean shutdown...");\r
            }\r
        }, "Audit-Worker");\r
\r
        worker.start();\r
        Thread.sleep(500); // Let worker start sleeping\r
\r
        // Interrupt worker thread while sleeping:\r
        System.out.println(">>> Main Thread sending interrupt signal to worker...");\r
        worker.interrupt();\r
\r
        worker.join();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,c=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_002: Thread Control & Daemon Threads\r
Topic 1: Restoring Interrupt Status\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. RESTORING INTERRUPT STATUS:\r
   - JVM clears interrupt flag when throwing 'InterruptedException'.\r
   - NEVER swallow 'InterruptedException' with an empty catch block!\r
   - Option A: Rethrow 'InterruptedException' to caller.\r
   - Option B: Restore status via 'Thread.currentThread().interrupt()'.\r
   - Allows framework and upstream loops to gracefully terminate.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"Why MUST you call 'Thread.currentThread().interrupt()' when catching 'InterruptedException' if you cannot rethrow it?",shortAnswer:"When a blocking method (like 'Thread.sleep()' or 'wait()') detects an interrupt and throws 'InterruptedException', the JVM automatically CLEARS the thread's interrupt status flag (resetting it to 'false'). If code catches the exception and does not rethrow it, the interrupt signal is silently lost ('swallowed'). Calling 'Thread.currentThread().interrupt()' restores the interrupt flag to 'true', allowing higher-level callers and frameworks (like Spring or ExecutorService) to detect the cancellation request.",explanation:"Java Concurrency in Practice (Brian Goetz) Item 5.4: Preserving Interrupt Status.",hint:"The JVM clears the interrupt flag when throwing InterruptedException; calling interrupt() restores it for upstream callers.",level:"Intermediate",codeExample:"catch (InterruptedException e) { Thread.currentThread().interrupt(); // Restore flag! }"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_002 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Restoring Interrupt"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Handling ",e.jsx("code",{className:"text-rose-400 font-mono",children:"InterruptedException"}),": Restoring Status via ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Thread.currentThread().interrupt()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Prevent swallowed cancellation signals: understanding why the JVM clears the interrupt flag on ",e.jsx("code",{className:"text-rose-300 font-mono",children:"InterruptedException"})," and mastering interrupt status restoration idioms."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:d,title:"RestoringInterruptStatusDemo.java",highlightLines:[7,10,13,14,19,20,30,31,38,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Restoring Interrupt Status FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:c,title:"Module 008_002 Topic 1: Restoring Interrupt Status",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_002_topic1_restoring_interrupt_status_note.txt"})}),e.jsx(a,{note:"Never write an empty 'catch (InterruptedException e) {}' block! When Java throws that exception, it resets the interrupt flag back to false. If you don't call 'Thread.currentThread().interrupt()', other parts of your app won't know the thread was cancelled! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 008_002: Thread Control & Daemon Threads\r
 * Topic 2: Thread Coordination: Synchronizing Parallel Tasks via thread.join()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class ThreadCoordinationJoinDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: THREAD COORDINATION WITH thread.join() - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Simulating 3 asynchronous branch loading tasks:\r
        Thread taskBarrackpore = new Thread(() -> {\r
            System.out.println("  [Task-1] Loading Barrackpore student records...");\r
            try { Thread.sleep(400); } catch (InterruptedException ignored) {}\r
            System.out.println("  [Task-1] Barrackpore records loaded successfully!");\r
        }, "Task-Barrackpore");\r
\r
        Thread taskNaihati = new Thread(() -> {\r
            System.out.println("  [Task-2] Loading Naihati student records...");\r
            try { Thread.sleep(600); } catch (InterruptedException ignored) {}\r
            System.out.println("  [Task-2] Naihati records loaded successfully!");\r
        }, "Task-Naihati");\r
\r
        System.out.println(">>> 1. Launching parallel branch loader threads in background...");\r
        taskBarrackpore.start();\r
        taskNaihati.start();\r
\r
        System.out.println(">>> 2. Main thread waiting for both background tasks to finish via join()...");\r
\r
        // Calling join() blocks the CALLING thread (main) until target threads terminate:\r
        taskBarrackpore.join(); // Blocks until taskBarrackpore enters TERMINATED state\r
        taskNaihati.join();     // Blocks until taskNaihati enters TERMINATED state\r
\r
        System.out.println("\\n>>> 3. BOTH BRANCHES FULLY LOADED! Generating combined master report...");\r
        System.out.println("  [Master Report] All regional accounting databases verified!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,m=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_002: Thread Control & Daemon Threads\r
Topic 2: Thread Coordination with join()\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THREAD.JOIN():\r
   - 't.join()' blocks the CALLING thread until 't' finishes.\r
   - Puts calling thread in 'WAITING' state.\r
   - Throws checked 'InterruptedException'.\r
   - If 't' is already terminated, 't.join()' returns immediately.\r
   - Essential for fork-join aggregation patterns.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"What does 'threadA.join()' do and which thread gets blocked during its execution?",shortAnswer:"'threadA.join()' pauses the CURRENT thread that called 'join()' (e.g. the main thread) and puts it into the 'WAITING' state until 'threadA' completes its execution and reaches the 'TERMINATED' state. It does NOT pause 'threadA'; 'threadA' continues running on its CPU core concurrently.",explanation:"Core thread synchronization primitive in java.lang.Thread.",hint:"Blocks the calling thread until the target thread finishes and terminates.",level:"Beginner",codeExample:"Thread t = new Thread(task); t.start(); t.join(); // Main thread waits for t to finish"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_002 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"thread.join()"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Thread Coordination with ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"thread.join()"}),": Synchronizing Parallel Tasks"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Coordinate parallel execution pipelines: using ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"thread.join()"})," to pause parent threads until background child workers reach the ",e.jsx("code",{className:"text-slate-300 font-mono",children:"TERMINATED"})," state."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"ThreadCoordinationJoinDemo.java",highlightLines:[7,10,24,25,29,30,33,34]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"thread.join() FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:m,title:"Module 008_002 Topic 2: Thread Coordination with join()",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_002_topic2_thread_join_coordination_note.txt"})}),e.jsx(a,{note:"Calling 'worker.join()' on the main thread is like waiting for your friend to finish baking a cake before you light the birthday candles! Main thread pauses and waits patiently until worker finishes! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 008_002: Thread Control & Daemon Threads\r
 * Topic 3: Bounded Thread Waiting: Overloaded thread.join(millis) to Prevent Hanging\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class BoundedJoinTimeoutDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: BOUNDED thread.join(millis) TIMEOUTS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Simulating a slow network database query (takes 5 seconds):\r
        Thread slowDatabaseQuery = new Thread(() -> {\r
            try {\r
                System.out.println("  [DB Query Thread] Querying remote server (takes 5000 ms)...");\r
                Thread.sleep(5000);\r
                System.out.println("  [DB Query Thread] Finished remote query!");\r
            } catch (InterruptedException e) {\r
                System.out.println("  [DB Query Thread] Interrupted!");\r
            }\r
        }, "Slow-DB-Worker");\r
\r
        slowDatabaseQuery.start();\r
\r
        System.out.println(">>> 1. Main thread waiting with a MAXIMUM SLA TIMEOUT OF 1000 ms:");\r
        // Calling join(1000) transitions main thread to TIMED_WAITING for at most 1 second:\r
        slowDatabaseQuery.join(1000); // Waits up to 1000 ms!\r
\r
        if (slowDatabaseQuery.isAlive()) {\r
            System.out.println("\\n>>> 2. SLA TIMEOUT EXCEEDED! DB Query took > 1000 ms!");\r
            System.out.println("  Main thread resumes immediately and cancels the slow query via interrupt()...");\r
            slowDatabaseQuery.interrupt(); // Cancel slow worker\r
        } else {\r
            System.out.println("\\n>>> 2. DB Query completed within 1000 ms SLA!");\r
        }\r
\r
        slowDatabaseQuery.join(); // Clean join\r
\r
        System.out.println("\\n>>> WHY UNBOUNDED join() IS DANGEROUS IN ENTERPRISE PRODUCTION:");\r
        System.out.println("  - If an external microservice or database hangs indefinitely, an unbounded 'thread.join()' will block the calling thread forever!");\r
        System.out.println("  - Always use bounded 'thread.join(millis)' to enforce Service Level Agreements (SLAs) and fail fast.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_002: Thread Control & Daemon Threads\r
Topic 3: Bounded join(millis) Timeouts\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BOUNDED JOIN TIMEOUTS:\r
   - 't.join(millis)' puts calling thread in 'TIMED_WAITING'.\r
   - Returns when target thread terminates OR timeout expires (whichever comes first).\r
   - Check 't.isAlive()' after timeout to see if thread finished.\r
   - Prevents cascading production deadlocks and infinite thread hangs.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,k=[{question:"Why should enterprise applications prefer overloaded 'thread.join(millis)' over unbounded 'thread.join()'?",shortAnswer:"Unbounded 'thread.join()' causes the calling thread to wait indefinitely in the 'WAITING' state until the target thread terminates. If the target thread hangs (due to network socket deadlocks, database connection timeouts, or infinite loops), the calling thread hangs forever, leaking resources and freezing upstream systems. Overloaded 'thread.join(millis)' transitions the caller to 'TIMED_WAITING', enforcing an SLA timeout so the caller can take fallback or recovery actions.",explanation:"Enterprise resilience and fail-fast architectural pattern.",hint:"Bounded join(millis) prevents indefinite thread hangs if the target thread freezes or encounters network issues.",level:"Intermediate",codeExample:"thread.join(2000); // Waits at most 2 seconds before timing out"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_002 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Bounded join(millis)"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Overloaded ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"join(millis)"}),": Bounded Timeouts to Prevent Hanging"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Enforce resilience SLAs: utilizing bounded ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"thread.join(millis)"})," to prevent infinite thread locks and enable fail-fast timeouts on slow background queries."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"BoundedJoinTimeoutDemo.java",highlightLines:[7,10,24,25,27,28,30,31]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Bounded join() FAQs",questions:k})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:y,title:"Module 008_002 Topic 3: Bounded join(millis) Timeouts",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_002_topic3_bounded_join_timeout_note.txt"})}),e.jsx(a,{note:"Never wait forever for a network thread! If a remote server hangs, plain 'join()' will freeze your entire app! Always pass a timeout like 'worker.join(2000)' so your app stays fast and responsive! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 008_002: Thread Control & Daemon Threads\r
 * Topic 4: Cooperative Scheduling: Thread.yield() Mechanics & Scheduling Hints\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class ThreadYieldCooperativeSchedulingDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: Thread.yield() COOPERATIVE SCHEDULING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Runnable yieldingTask = () -> {\r
            for (int i = 1; i <= 3; i++) {\r
                System.out.printf("  [%s] Executed step #%d - Giving other threads a chance via Thread.yield()...%n",\r
                        Thread.currentThread().getName(), i);\r
\r
                // Voluntarily relinquish remaining CPU time-slice to OS scheduler:\r
                Thread.yield(); // Hint to OS that current thread is willing to yield its core!\r
            }\r
        };\r
\r
        Thread t1 = new Thread(yieldingTask, "Barrackpore-Worker-1");\r
        Thread t2 = new Thread(yieldingTask, "Naihati-Worker-2");\r
\r
        t1.start();\r
        t2.start();\r
\r
        t1.join();\r
        t2.join();\r
\r
        System.out.println("\\n>>> HOW Thread.yield() WORKS INTERNALLY:");\r
        System.out.println("  1. State Transition : Does NOT move the thread to WAITING or BLOCKED; the thread remains in the 'RUNNABLE' state!");\r
        System.out.println("  2. OS Re-queuing    : Moves the thread to the back of the OS ready run-queue for threads of EQUAL priority.");\r
        System.out.println("  3. Non-Binding Hint : The OS kernel scheduler is free to ignore 'yield()' completely.");\r
        System.out.println("  4. Lock Retention   : Like sleep(), 'yield()' does NOT release any locks held by the thread!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_002: Thread Control & Daemon Threads\r
Topic 4: Thread.yield() Scheduling\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THREAD.YIELD():\r
   - Voluntary hint to OS scheduler to give up remaining CPU time-slice.\r
   - Thread remains in 'RUNNABLE' state.\r
   - Does NOT release locks.\r
   - Non-deterministic and platform dependent.\r
   - Rarely used in application logic (useful in busy-wait spinlocks).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,w=[{question:"What does 'Thread.yield()' do, does it change the thread's state, and does it release locks?",shortAnswer:"'Thread.yield()' is a static method that provides a voluntary hint to the OS thread scheduler that the currently executing thread is willing to relinquish its remaining CPU time-slice. 1. 'State': The thread remains in the 'RUNNABLE' state (it does NOT become WAITING or BLOCKED). 2. 'Locks': It does NOT release any locks held by the thread. 3. 'OS Behavior': The scheduler is free to ignore the hint, or re-assign the CPU core to another thread of equal priority.",explanation:"Standard specification of Thread.yield().",hint:"Yields current CPU time-slice; stays in RUNNABLE state; does NOT release locks.",level:"Intermediate",codeExample:"Thread.yield(); // Hints scheduler to allow other threads of equal priority to run"}];function j(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_002 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Thread.yield()"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Thread.yield()"}),": Voluntary Cooperative CPU Yielding"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Explore CPU time-slice management: examining voluntary cooperative yielding hints, run-queue re-prioritization, and lock retention invariants."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"ThreadYieldCooperativeSchedulingDemo.java",highlightLines:[7,10,15,16,19,20,28,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Thread.yield() FAQs",questions:w})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:S,title:"Module 008_002 Topic 4: Thread.yield() Scheduling",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_002_topic4_thread_yield_scheduling_note.txt"})}),e.jsx(a,{note:"'Thread.yield()' is like a polite driver waving other cars through an intersection! It tells the CPU: 'If someone else of equal priority needs the core, they can go first, otherwise I will keep running!' — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:j},Symbol.toStringTag,{value:"Module"}));export{A as T,C as a,O as b,R as c,v as d};
