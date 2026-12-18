import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as n}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as t,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
 * Topic 5: Thread Lifecycle States: BLOCKED (Monitor Lock) vs WAITING (Indefinite)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class BlockedAndWaitingStatesDemo {\r
\r
    private static final Object LOCK = new Object();\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: BLOCKED vs WAITING THREAD STATES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. DEMONSTRATING BLOCKED STATE (Waiting to acquire 'synchronized' lock):\r
        Thread lockHolder = new Thread(() -> {\r
            synchronized (LOCK) {\r
                try {\r
                    Thread.sleep(5000); // Holds lock for 5 seconds\r
                } catch (InterruptedException ignored) {}\r
            }\r
        }, "Lock-Holder");\r
\r
        Thread blockedWorker = new Thread(() -> {\r
            synchronized (LOCK) { // Will be blocked waiting for lockHolder to release!\r
                System.out.println("  [Blocked Worker] Acquired lock finally!");\r
            }\r
        }, "Blocked-Worker");\r
\r
        lockHolder.start();\r
        Thread.sleep(100); // Ensure lockHolder has acquired LOCK\r
        blockedWorker.start();\r
        Thread.sleep(100); // Ensure blockedWorker attempts to acquire LOCK\r
\r
        System.out.println(">>> 1. BLOCKED State Inspection:");\r
        System.out.println("  blockedWorker.getState() : " + blockedWorker.getState() + " (Waiting for synchronized monitor lock!)");\r
\r
        // 2. DEMONSTRATING WAITING STATE (Waiting indefinitely for notify/join):\r
        Thread waitingWorker = new Thread(() -> {\r
            synchronized (LOCK) {\r
                try {\r
                    LOCK.wait(); // Releases lock and enters WAITING state indefinitely!\r
                } catch (InterruptedException ignored) {}\r
            }\r
        }, "Waiting-Worker");\r
\r
        waitingWorker.start();\r
        Thread.sleep(100);\r
\r
        System.out.println("\\n>>> 2. WAITING State Inspection:");\r
        System.out.println("  waitingWorker.getState() : " + waitingWorker.getState() + " (Waiting indefinitely via Object.wait())");\r
\r
        System.out.println("\\n>>> BLOCKED vs WAITING DISTINCTION:");\r
        System.out.println("  - BLOCKED : Waiting exclusively to enter a 'synchronized' block/method or re-enter after wait().");\r
        System.out.println("  - WAITING : Waiting indefinitely due to 'Object.wait()', 'Thread.join()', or 'LockSupport.park()'.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
Topic 5: BLOCKED and WAITING States\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BLOCKED vs WAITING:\r
   - BLOCKED: Thread is waiting to acquire a 'synchronized' monitor lock.\r
   - WAITING: Thread is waiting indefinitely due to:\r
     * 'Object.wait()'\r
     * 'Thread.join()' (without timeout)\r
     * 'LockSupport.park()'\r
   - WAITING thread yields CPU and does NOT consume processor cycles.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,o=[{question:"What is the crucial difference between the 'BLOCKED' state and the 'WAITING' state in Java?",shortAnswer:"'BLOCKED' occurs when a thread is actively attempting to acquire an intrinsic monitor lock (i.e. waiting to enter a 'synchronized' method or block currently held by another thread). 'WAITING' occurs when a thread is passively waiting indefinitely for another thread to perform a specific action (such as waiting for 'Object.notify()' after calling 'wait()', or waiting for another thread to complete after calling 'Thread.join()').",explanation:"Classic thread state distinction frequently asked in technical interviews.",hint:"BLOCKED = waiting for synchronized monitor lock; WAITING = waiting indefinitely for notify() or join().",level:"Intermediate",codeExample:"// BLOCKED: synchronized(lock) { ... } | WAITING: lock.wait(); or thread.join();"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_001 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"BLOCKED & WAITING"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Thread Lifecycle: ",e.jsx("code",{className:"text-rose-400 font-mono",children:"BLOCKED"})," (Monitor Lock) vs ",e.jsx("code",{className:"text-purple-400 font-mono",children:"WAITING"})," (Indefinite Wait)"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Dissect synchronization pauses: distinguishing active lock contention (",e.jsx("code",{className:"text-rose-300 font-mono",children:"BLOCKED"}),") from passive indefinite inter-thread signaling (",e.jsx("code",{className:"text-purple-300 font-mono",children:"WAITING"}),")."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:s,title:"BlockedAndWaitingStatesDemo.java",highlightLines:[7,10,16,17,24,25,34,35,41,42,48,49]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"BLOCKED vs WAITING FAQs",questions:o})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 008_001 Topic 5: BLOCKED and WAITING States",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_001_topic5_blocked_and_waiting_states_note.txt"})}),e.jsx(a,{note:"BLOCKED means you are standing outside a locked bathroom door trying to turn the handle (waiting for a synchronized lock). WAITING means you sat down in the waiting room and asked someone to tap your shoulder when the meeting starts (Object.wait)! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),d=`/**\r
 * Java Core Tutorial - Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
 * Topic 6: Thread Lifecycle States: TIMED_WAITING (Timeout) vs TERMINATED (Dead)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class TimedWaitingAndTerminatedStatesDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: TIMED_WAITING & TERMINATED STATES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. DEMONSTRATING TIMED_WAITING STATE (Waiting with a maximum duration):\r
        Thread sleeperThread = new Thread(() -> {\r
            try {\r
                // Thread.sleep() transitions thread to TIMED_WAITING:\r
                Thread.sleep(2000); // Sleeps for 2 seconds\r
            } catch (InterruptedException e) {\r
                System.out.println("  [Sleeper Thread] Woken up prematurely via interrupt!");\r
            }\r
        }, "Sleeper-Thread");\r
\r
        sleeperThread.start();\r
        Thread.sleep(100); // Give sleeperThread time to enter sleep()\r
\r
        System.out.println(">>> 1. TIMED_WAITING State Inspection:");\r
        System.out.println("  sleeperThread.getState() : " + sleeperThread.getState() + " (TIMED_WAITING due to Thread.sleep(2000))");\r
\r
        // Wait for sleeperThread to finish its 2-second sleep and exit run():\r
        sleeperThread.join();\r
\r
        // 2. DEMONSTRATING TERMINATED STATE (run() method completed or exception thrown):\r
        System.out.println("\\n>>> 2. TERMINATED State Inspection:");\r
        System.out.println("  sleeperThread.getState() : " + sleeperThread.getState() + " (TERMINATED / DEAD)");\r
\r
        // 3. ATTEMPTING TO RESTART A TERMINATED THREAD:\r
        System.out.println("\\n>>> 3. Attempting to restart a TERMINATED thread:");\r
        try {\r
            sleeperThread.start(); // A dead thread CANNOT be restarted!\r
        } catch (IllegalThreadStateException e) {\r
            System.out.println("  [CAUGHT EXPECTED EXCEPTION] " + e.getClass().getSimpleName() + "!");\r
            System.out.println("  Rule: A terminated thread's call stack is destroyed; it CANNOT be restarted!");\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,c=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
Topic 6: TIMED_WAITING and TERMINATED States\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. TIMED_WAITING & TERMINATED:\r
   - TIMED_WAITING: entered via 'sleep(t)', 'wait(t)', 'join(t)'.\r
   - Wakes up when timeout expires OR if interrupted.\r
   - TERMINATED: run() finished normally or threw uncaught exception.\r
   - Dead threads CANNOT be restarted (throws 'IllegalThreadStateException').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"What causes a thread to enter 'TIMED_WAITING' and what happens if you attempt to call 'start()' on a 'TERMINATED' thread?",shortAnswer:"1. 'TIMED_WAITING': occurs when a thread calls a waiting method with a specified maximum timeout parameter (e.g. 'Thread.sleep(ms)', 'Object.wait(timeout)', 'Thread.join(timeout)', or 'LockSupport.parkNanos()'). 2. 'Restarting Terminated Thread': once a thread completes its 'run()' method and enters 'TERMINATED', its native OS thread and Call Stack are deallocated. Calling 'start()' on a terminated thread immediately throws an 'IllegalThreadStateException'.",explanation:"Core Java thread lifecycle rules.",hint:"Methods with timeout parameters enter TIMED_WAITING; restarted dead threads throw IllegalThreadStateException.",level:"Intermediate",codeExample:"t.join(); // t is now TERMINATED; t.start(); // Throws IllegalThreadStateException!"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_001 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"TIMED_WAITING & TERMINATED"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Thread Lifecycle: ",e.jsx("code",{className:"text-amber-400 font-mono",children:"TIMED_WAITING"})," (Timeout) vs ",e.jsx("code",{className:"text-slate-400 font-mono",children:"TERMINATED"})," (Dead)"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Complete the lifecycle continuum: understanding bounded timer delays (",e.jsx("code",{className:"text-amber-300 font-mono",children:"TIMED_WAITING"}),"), post-execution destruction (",e.jsx("code",{className:"text-slate-300 font-mono",children:"TERMINATED"}),"), and the illegal restart invariant."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:d,title:"TimedWaitingAndTerminatedStatesDemo.java",highlightLines:[7,10,16,17,24,25,30,31,36,37]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"TIMED_WAITING & TERMINATED FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:c,title:"Module 008_001 Topic 6: TIMED_WAITING & TERMINATED States",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_001_topic6_timed_waiting_and_terminated_states_note.txt"})}),e.jsx(a,{note:"Once a thread finishes its run() method and becomes TERMINATED, it is completely dead and its stack memory is gone! You can NEVER call start() on it again—if you try, Java will immediately throw an IllegalThreadStateException! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
 * Topic 7: Thread Creation Method 1: Extending java.lang.Thread and Overriding run()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
// 1. EXTENDING java.lang.Thread CLASS:\r
class GstBatchProcessingThread extends Thread {\r
\r
    private final String batchName;\r
\r
    public GstBatchProcessingThread(String batchName) {\r
        super("Thread-" + batchName); // Passes custom name to Thread constructor\r
        this.batchName = batchName;\r
    }\r
\r
    // Overriding the entry point method for thread execution:\r
    @Override\r
    public void run() {\r
        System.out.printf("[%s] Started calculating GST reconciliation for %s...%n",\r
                Thread.currentThread().getName(), batchName);\r
        try {\r
            Thread.sleep(500); // Simulate processing\r
        } catch (InterruptedException ignored) {}\r
        System.out.printf("[%s] Successfully completed %s GST batch!%n",\r
                Thread.currentThread().getName(), batchName);\r
    }\r
}\r
\r
public class ExtendingThreadClassDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: CREATION METHOD 1: EXTENDING Thread CLASS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        GstBatchProcessingThread t1 = new GstBatchProcessingThread("Barrackpore-Q1");\r
        GstBatchProcessingThread t2 = new GstBatchProcessingThread("Naihati-Q1");\r
\r
        // Invoking start() creates a new native OS thread:\r
        t1.start();\r
        t2.start();\r
\r
        t1.join();\r
        t2.join();\r
\r
        System.out.println("\\n>>> DRAWBACKS OF EXTENDING Thread CLASS (ANTI-PATTERN IN MODERN JAVA):");\r
        System.out.println("  1. Single Inheritance Limitation: Java does not support multiple class inheritance. If you extend Thread, you cannot extend any other domain class (e.g. 'extends BaseEntity')!");\r
        System.out.println("  2. Tight Coupling: Tightly couples the task algorithm ('run()') with the thread execution mechanism ('Thread').");\r
        System.out.println("  3. No Thread Pool Reuse: You cannot easily submit a Thread subclass to ExecutorService thread pools for reuse.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,p=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
Topic 7: Extending Thread Class\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CREATION METHOD 1 (Extending Thread):\r
   - 'class MyThread extends Thread { public void run() { ... } }'.\r
   - Call 'myThread.start()' to begin execution.\r
   - Drawbacks: Burns single class inheritance slot.\r
   - Violates Single Responsibility (couples code with thread execution).\r
   - Prefer 'Runnable' or 'Callable' for enterprise code!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,T=[{question:"Why is extending 'java.lang.Thread' considered an anti-pattern in modern enterprise Java applications?",shortAnswer:"1. 'Single Inheritance Constraint': Java does not support multiple class inheritance; extending 'Thread' consumes the class's single inheritance slot, preventing it from extending any domain model (like 'BaseService' or 'AuditableEntity'). 2. 'Coupling': It violates the Single Responsibility Principle by tightly coupling the workload algorithm ('run()') with the thread infrastructure. 3. 'Incompatibility with Thread Pools': Thread instances cannot be submitted to modern 'ExecutorService' thread pools for worker reuse.",explanation:"Core OOP design principle and modern Java concurrency best practice.",hint:"Consumes single inheritance slot and cannot be reused in ExecutorService thread pools.",level:"Intermediate",codeExample:"class MyTask extends Thread { public void run() { ... } } // Inflexible design"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_001 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Creation Method 1"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Creation Method 1: Extending ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.lang.Thread"})," & Overriding ",e.jsx("code",{className:"text-sky-400 font-mono",children:"run()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Examine the classical subclassing approach: extending ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Thread"})," and analyzing why single inheritance constraints make it obsolete in enterprise design."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:m,title:"ExtendingThreadClassDemo.java",highlightLines:[7,10,16,17,33,34,37,38]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Extending Thread FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:p,title:"Module 008_001 Topic 7: Extending Thread Class",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_001_topic7_extending_thread_class_note.txt"})}),e.jsx(a,{note:"While extending Thread is the easiest way to write your very first multithreaded program, avoid it in production! Java only allows extending ONE class; if you extend Thread, your class can never extend any other useful business class! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
 * Topic 8: Thread Creation Method 2: Implementing java.lang.Runnable Interface (Preferred)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
// 1. DOMAIN CLASS EXTENDS BASE ENTITY AND IMPLEMENTS RUNNABLE:\r
class BaseAccountingEntity {\r
    protected String companyId = "ACCO-TAX-2026";\r
}\r
\r
class InvoiceAuditTask extends BaseAccountingEntity implements Runnable {\r
\r
    private final String branch;\r
\r
    public InvoiceAuditTask(String branch) {\r
        this.branch = branch;\r
    }\r
\r
    // Implementing single abstract method of @FunctionalInterface Runnable:\r
    @Override\r
    public void run() {\r
        System.out.printf("[%s] Auditing invoices for %s (Entity Org: %s)...%n",\r
                Thread.currentThread().getName(), branch, companyId);\r
    }\r
}\r
\r
public class ImplementingRunnableInterfaceDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: CREATION METHOD 2: IMPLEMENTING Runnable - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. Instantiate the Task (Workload):\r
        InvoiceAuditTask auditTask = new InvoiceAuditTask("Barrackpore Central");\r
\r
        // 2. Pass Task to Thread Constructor (Execution Engine):\r
        Thread workerThread1 = new Thread(auditTask, "Auditor-Thread-1");\r
        Thread workerThread2 = new Thread(auditTask, "Auditor-Thread-2"); // Multiple threads sharing 1 task!\r
\r
        workerThread1.start();\r
        workerThread2.start();\r
\r
        workerThread1.join();\r
        workerThread2.join();\r
\r
        System.out.println("\\n>>> WHY IMPLEMENTING Runnable IS HIGHLY PREFERRED:");\r
        System.out.println("  1. Preserves Inheritance : The class can freely extend any base business class ('extends BaseAccountingEntity').");\r
        System.out.println("  2. Clean Decoupling      : Separates the WHAT (Runnable task) from the HOW (Thread execution engine).");\r
        System.out.println("  3. Thread Pool Ready     : Runnable instances can be directly submitted to ExecutorService / ThreadPoolExecutor!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
Topic 8: Implementing Runnable Interface\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CREATION METHOD 2 (Implementing Runnable):\r
   - '@FunctionalInterface Runnable' defines 'void run()'.\r
   - Instantiate task: 'Runnable task = new MyTask()'.\r
   - Pass to thread: 'new Thread(task, "Name").start()'.\r
   - Allows class inheritance ('extends BaseClass').\r
   - Directly compatible with 'ExecutorService' thread pools.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"Why is implementing 'java.lang.Runnable' preferred over extending 'java.lang.Thread' in Java?",shortAnswer:"1. 'Preserves Class Inheritance': the domain class can still extend another base business class. 2. 'Separation of Concerns': cleanly decouples the business logic task ('Runnable') from the underlying execution mechanism ('Thread'). 3. 'Resource Sharing & Thread Pools': a single 'Runnable' task instance can be shared across multiple threads or submitted directly to an 'ExecutorService' thread pool for asynchronous worker execution.",explanation:"Standard design pattern and OOP best practice in Java.",hint:"Decouples task from thread, allows class inheritance, and enables ExecutorService thread pools.",level:"Intermediate",codeExample:'Thread t = new Thread(new MyRunnableTask(), "Worker"); t.start();'}];function I(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_001 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Creation Method 2"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Creation Method 2: Implementing ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.lang.Runnable"})," (Preferred Pattern)"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Apply loose coupling principles: separating business task logic (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Runnable"}),") from execution engines (",e.jsx("code",{className:"text-sky-300 font-mono",children:"Thread"}),") while preserving class inheritance hierarchies."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:g,title:"ImplementingRunnableInterfaceDemo.java",highlightLines:[7,10,18,19,31,34,35,37,38]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Implementing Runnable FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:b,title:"Module 008_001 Topic 8: Implementing Runnable Interface",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_001_topic8_implementing_runnable_interface_note.txt"})}),e.jsx(a,{note:"Always prefer implementing Runnable over extending Thread! It cleanly separates the 'job' to be done from the 'worker' doing the job, and lets your class extend any base class you want! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:I},Symbol.toStringTag,{value:"Module"})),E=`/**\r
 * Java Core Tutorial - Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
 * Topic 9: Thread Creation Method 3: Concise Java 8 Lambda Expressions with Runnable\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class RunnableLambdaExpressionsDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: CREATION METHOD 3: LAMBDA EXPRESSIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. INLINE LAMBDA EXPRESSION WITH java.lang.Runnable:\r
        Thread printThread = new Thread(() -> {\r
            for (int i = 1; i <= 3; i++) {\r
                System.out.printf("[%s] Printing Barrackpore Certificate #%d...%n",\r
                        Thread.currentThread().getName(), i);\r
            }\r
        }, "Cert-Printer");\r
\r
        // 2. CONCISE SINGLE-LINE LAMBDA:\r
        Thread alertThread = new Thread(\r
                () -> System.out.println("[" + Thread.currentThread().getName() + "] 🔔 SMS Alert Dispatched to Swadeep!"),\r
                "SMS-Dispatcher"\r
        );\r
\r
        printThread.start();\r
        alertThread.start();\r
\r
        printThread.join();\r
        alertThread.join();\r
\r
        System.out.println("\\n>>> WHY Runnable IS A FUNCTIONAL INTERFACE (@FunctionalInterface):");\r
        System.out.println("  - Package : 'java.lang.Runnable'.");\r
        System.out.println("  - Method  : Defines exactly ONE abstract method: 'public abstract void run()'.");\r
        System.out.println("  - Benefit : Enables zero-boilerplate inline lambda syntax '() -> { ... }' or method references!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,N=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_001: Thread Fundamentals, Lifecycle & Creation\r
Topic 9: Runnable Lambda Expressions\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CREATION METHOD 3 (Runnable Lambdas):\r
   - '@FunctionalInterface Runnable' → '() → { ... }'.\r
   - 'new Thread(() → doWork(), "ThreadName").start()'.\r
   - Zero boilerplate code.\r
   - Clean, readable, and perfectly suited for micro-tasks.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"Why can 'java.lang.Runnable' be instantiated with a Java 8 lambda expression '() → { ... }'?",shortAnswer:"'java.lang.Runnable' is annotated with '@FunctionalInterface' (Single Abstract Method interface) and defines exactly ONE abstract method: 'void run()'. Under Java 8 SAM conversion rules, any lambda expression with matching parameter list '()' and return type 'void' can seamlessly implement Runnable with zero boilerplate.",explanation:"Fundamental Java 8 functional programming integration with core threading.",hint:"Runnable is a functional interface with a single abstract method: void run().",level:"Beginner",codeExample:'new Thread(() → System.out.println("Running in parallel!")).start();'}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_001 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Creation Method 3"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Creation Method 3: Java 8 Lambda Expressions with ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Runnable"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Construct concise background workers: leveraging functional interface SAM conversion to launch parallel tasks using inline ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"() -> { ... }"})," lambda syntax."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(n,{fileModule:E,title:"RunnableLambdaExpressionsDemo.java",highlightLines:[7,10,14,15,16,21,22,26,27]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(t,{title:"Runnable Lambda FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:N,title:"Module 008_001 Topic 9: Runnable Lambda Expressions",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_001_topic9_runnable_lambda_expressions_note.txt"})}),e.jsx(a,{note:"With Java 8 lambdas, you can spin up a background worker in a single line: 'new Thread(() → sendEmail()).start()'! No extra classes, no boilerplate—just pure readable concurrency! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"}));export{w as T,v as a,C as b,D as c,R as d};
