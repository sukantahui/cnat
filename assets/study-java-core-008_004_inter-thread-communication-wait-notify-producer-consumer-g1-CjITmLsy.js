import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 008_004: Inter-Thread Communication & Producer-Consumer\r
 * Topic 5: How wait() Operates: Lock Release, Wait Set Registration & State Lifecycle\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class HowWaitReleasesLockInternalDemo {\r
\r
    private static final Object GATE_LOCK = new Object();\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: HOW wait() RELEASES LOCKS & USES WAIT SET - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Thread workerA = new Thread(() -> {\r
            synchronized (GATE_LOCK) {\r
                System.out.println("  [Worker A] 1. Acquired GATE_LOCK.");\r
                System.out.println("  [Worker A] 2. Calling GATE_LOCK.wait()...");\r
                try {\r
                    // ATOMIC ACTION: Releases GATE_LOCK and enters GATE_LOCK's Wait Set:\r
                    GATE_LOCK.wait();\r
                } catch (InterruptedException ignored) {}\r
\r
                System.out.println("  [Worker A] 5. RE-ACQUIRED GATE_LOCK and resumed execution!");\r
            }\r
        }, "Worker-A");\r
\r
        Thread workerB = new Thread(() -> {\r
            // Worker B can ONLY enter here because Worker A released GATE_LOCK in wait()!\r
            synchronized (GATE_LOCK) {\r
                System.out.println(">>> [Worker B] 3. Successfully acquired GATE_LOCK (Proof that wait() released it!)");\r
                System.out.println(">>> [Worker B] 4. Calling GATE_LOCK.notify() and releasing lock...");\r
                GATE_LOCK.notify();\r
            }\r
        }, "Worker-B");\r
\r
        workerA.start();\r
        Thread.sleep(100); // Ensure Worker A enters wait()\r
        workerB.start();\r
\r
        workerA.join();\r
        workerB.join();\r
\r
        System.out.println("\\n>>> THE 4-STEP LIFECYCLE OF wait():");\r
        System.out.println("  1. Lock Release       : Atomically releases the object's intrinsic monitor lock.");\r
        System.out.println("  2. Wait Set Migration : Thread is placed in the object's internal 'Wait Set' queue.");\r
        System.out.println("  3. CPU Descheduling   : Thread transitions to 'WAITING' (0% CPU consumption).");\r
        System.out.println("  4. Re-Acquisition     : Upon being notified, thread moves to 'Entry Set' (BLOCKED) to re-acquire the lock before returning from wait()!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_004: Inter-Thread Communication & Producer-Consumer\r
Topic 5: How wait() Works\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. HOW WAIT() WORKS:\r
   - Atomically releases the monitor lock.\r
   - Enrolls thread in object's Wait Set (WAITING state).\r
   - Consumes 0% CPU cycles.\r
   - On 'notify()', moves to Entry Set (BLOCKED).\r
   - MUST re-acquire monitor lock before exiting 'wait()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"Explain the complete step-by-step internal process that occurs when a thread calls 'object.wait()'.",shortAnswer:"1. 'Atomic Lock Release': the thread automatically and atomically releases the intrinsic monitor lock of 'object'. 2. 'Wait Set Enrollment': the thread is added to 'object''s internal Wait Set. 3. 'Suspension': the thread moves from RUNNABLE to WAITING (or TIMED_WAITING) and yields the CPU core. 4. 'Notification & Lock Contention': when signaled via 'notify()', the thread is removed from the Wait Set and placed into the Entry Set (BLOCKED state). 5. 'Resume': the thread MUST re-acquire the monitor lock before it is allowed to return from 'wait()' and continue execution.",explanation:"Deep dive into JVM monitor and Wait Set mechanics.",hint:"Releases lock, enters Wait Set, deschedules CPU, moves to Entry Set on notify, re-acquires lock before resuming.",level:"Advanced",codeExample:"synchronized(obj) { obj.wait(); // Releases lock, re-acquires before returning }"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_004 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"wait() Mechanics"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["How ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"wait()"})," Works: Lock Release, Wait Set & Lock Re-Acquisition"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Trace internal JVM monitor transitions: understanding atomic lock releases, Wait Set enrollment, notification queues, and the mandatory lock re-acquisition phase."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"HowWaitReleasesLockInternalDemo.java",highlightLines:[7,10,15,16,20,21,28,29,36,37]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"wait() Mechanics FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 008_004 Topic 5: How wait() Works",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_004_topic5_how_wait_works_note.txt"})}),e.jsx(a,{note:"Notice the magic of wait(): It releases the lock so another thread can enter and produce data, but when notify() is called, the waiting thread MUST re-acquire the exact same lock before continuing! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 008_004: Inter-Thread Communication & Producer-Consumer\r
 * Topic 6: How notify() Operates: Arbitrary Wait-Set Selection & Entry-Set Migration\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class HowNotifyWakesSingleWaiterDemo {\r
\r
    private static final Object SIGNAL_LOCK = new Object();\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: HOW notify() WAKES A SINGLE ARBITRARY THREAD - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Runnable waiterTask = () -> {\r
            synchronized (SIGNAL_LOCK) {\r
                String name = Thread.currentThread().getName();\r
                System.out.printf("  [%s] Entered Wait Set waiting for signal...%n", name);\r
                try {\r
                    SIGNAL_LOCK.wait();\r
                    System.out.printf(">>> [%s] WOKEN UP BY notify() and successfully re-acquired lock!%n", name);\r
                } catch (InterruptedException ignored) {}\r
            }\r
        };\r
\r
        Thread t1 = new Thread(waiterTask, "Student-Swadeep");\r
        Thread t2 = new Thread(waiterTask, "Student-Tuhina");\r
        Thread t3 = new Thread(waiterTask, "Student-Abhronila");\r
\r
        t1.start();\r
        t2.start();\r
        t3.start();\r
\r
        Thread.sleep(200); // Ensure all 3 students are in Wait Set\r
\r
        // Single notifier thread invoking notify():\r
        Thread notifier = new Thread(() -> {\r
            synchronized (SIGNAL_LOCK) {\r
                System.out.println("\\n>>> [Notifier] Calling SIGNAL_LOCK.notify() ONCE:");\r
                SIGNAL_LOCK.notify(); // Wakes up ONLY ONE arbitrary thread!\r
                System.out.println("  [Notifier] notify() completed. Notice that ONLY ONE student wakes up!");\r
            }\r
        }, "Notifier-Thread");\r
\r
        notifier.start();\r
        notifier.join();\r
\r
        Thread.sleep(300);\r
\r
        System.out.println("\\n>>> CRITICAL REALITIES OF notify():");\r
        System.out.println("  1. Non-Deterministic : The JVM chooses an arbitrary thread from the Wait Set. There is NO FIFO or priority guarantee!");\r
        System.out.println("  2. Starvation Hazard : The other 2 students remain stuck in the Wait Set forever unless another notify() is issued.");\r
        System.out.println("  3. Best Practice     : Use 'notifyAll()' in 99% of enterprise applications to prevent deadlocks!");\r
\r
        // Cleanup: Wake remaining threads before finishing\r
        synchronized (SIGNAL_LOCK) {\r
            SIGNAL_LOCK.notifyAll();\r
        }\r
        t1.join();\r
        t2.join();\r
        t3.join();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_004: Inter-Thread Communication & Producer-Consumer\r
Topic 6: How notify() Works\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. HOW NOTIFY() WORKS:\r
   - Wakes up exactly ONE arbitrary thread from Wait Set.\r
   - Non-deterministic: NO FIFO or priority order guaranteed.\r
   - Moves thread from WAITING to BLOCKED (Entry Set).\r
   - Risk: Other waiting threads remain trapped (Thread Starvation).\r
   - Prefer 'notifyAll()' to eliminate missed signal hazards.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"What are the rules and potential risks when calling 'notify()' with multiple waiting threads?",shortAnswer:"'notify()' wakes up exactly ONE arbitrary thread from the object's Wait Set and moves it to the Entry Set (BLOCKED state). 1. 'Arbitrary Selection': The selection is non-deterministic (JVM does not guarantee FIFO order or priority). 2. 'Starvation & Deadlock Risk': If multiple threads are waiting on different conditions (e.g. producers waiting for space and consumers waiting for data), 'notify()' might wake up another producer instead of a consumer, resulting in a thread starvation or total system deadlock. 3. 'Recommendation': Prefer 'notifyAll()'.",explanation:"Standard Java concurrency hazard analysis.",hint:"notify() selects an arbitrary thread with no FIFO guarantee; unnotified threads may starve.",level:"Intermediate",codeExample:"lock.notify(); // Wakes only 1 arbitrary thread from wait set"}];function p(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_004 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"notify() Mechanics"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["How ",e.jsx("code",{className:"text-amber-400 font-mono",children:"notify()"})," Works: Arbitrary Selection & Starvation Hazards"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Analyze single-signal dispatching: examining non-deterministic Wait-Set selection, Entry-Set lock migration, and the risk of orphaned waiting threads."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"HowNotifyWakesSingleWaiterDemo.java",highlightLines:[7,10,16,17,18,36,37,38,48,49]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"notify() Mechanics FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 008_004 Topic 6: How notify() Works",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_004_topic6_how_notify_works_note.txt"})}),e.jsx(a,{note:"If 3 students are waiting for admission results and you call 'notify()', Java picks ONLY ONE random student to wake up! The other 2 remain asleep forever! That's why in real-world systems, we almost always use 'notifyAll()' so nobody gets left behind! — Sukanta Hui"})]})}const W=Object.freeze(Object.defineProperty({__proto__:null,default:p},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 008_004: Inter-Thread Communication & Producer-Consumer\r
 * Topic 7: How notifyAll() Operates: Broadcast Wakeup & Eliminating Missed Signals\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class HowNotifyAllWakesAllWaitersDemo {\r
\r
    private static final Object CLASSROOM_BELL = new Object();\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: HOW notifyAll() WAKES ALL WAITING THREADS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Runnable studentTask = () -> {\r
            synchronized (CLASSROOM_BELL) {\r
                String name = Thread.currentThread().getName();\r
                System.out.printf("  [%s] Waiting for morning assembly bell in classroom...%n", name);\r
                try {\r
                    CLASSROOM_BELL.wait();\r
                    System.out.printf(">>> [%s] WOKEN UP by bell broadcast! Entering assembly hall.%n", name);\r
                } catch (InterruptedException ignored) {}\r
            }\r
        };\r
\r
        Thread s1 = new Thread(studentTask, "Student-Swadeep");\r
        Thread s2 = new Thread(studentTask, "Student-Tuhina");\r
        Thread s3 = new Thread(studentTask, "Student-Abhronila");\r
\r
        s1.start();\r
        s2.start();\r
        s3.start();\r
\r
        Thread.sleep(200); // Ensure all 3 students are registered in Wait Set\r
\r
        // School Bell Rings (Broadcasting notifyAll):\r
        Thread bellRinger = new Thread(() -> {\r
            synchronized (CLASSROOM_BELL) {\r
                System.out.println("\\n>>> [Principal Sukanta Hui] Ringing Assembly Bell via notifyAll()...");\r
                CLASSROOM_BELL.notifyAll(); // Wakes up EVERY thread in the Wait Set!\r
                System.out.println("  [Principal] notifyAll() broadcast sent! All students transitioning to Entry Set.");\r
            }\r
        }, "Bell-Ringer");\r
\r
        bellRinger.start();\r
        bellRinger.join();\r
\r
        s1.join();\r
        s2.join();\r
        s3.join();\r
\r
        System.out.println("\\n>>> WHY notifyAll() IS HIGHLY RECOMMENDED OVER notify():");\r
        System.out.println("  1. Broadcast Guarantee : All waiting threads are moved from the Wait Set to the Entry Set.");\r
        System.out.println("  2. Sequential Execution: Each woken thread competes for the lock one by one, verifies its condition, and proceeds safely.");\r
        System.out.println("  3. Zero Lost Signals   : Completely prevents deadlocks caused by waking up the wrong thread in heterogeneous waiter queues.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_004: Inter-Thread Communication & Producer-Consumer\r
Topic 7: How notifyAll() Works\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. HOW NOTIFYALL() WORKS:\r
   - Wakes up ALL threads in the Wait Set.\r
   - Moves all threads to Entry Set (BLOCKED state).\r
   - Threads acquire lock sequentially and re-test condition.\r
   - Eliminates 'lost signal' and 'wrong thread awakened' bugs.\r
   - Standard best practice in 99% of custom synchronization code.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"Why does 'notifyAll()' prevent missed signals and deadlocks in multi-threaded systems?",shortAnswer:"'notifyAll()' wakes up ALL threads currently in the object's Wait Set and moves them to the Entry Set. Each thread then competes for the intrinsic monitor lock one by one. Once a thread acquires the lock, it re-evaluates its while-loop condition predicate. If the condition is met, it proceeds; if not, it calls 'wait()' again. This ensures that the thread for which the signal was intended is guaranteed to wake up, eliminating missed signal deadlocks where 'notify()' accidentally woke up an unready thread.",explanation:"Standard design recommendation from Java Concurrency in Practice.",hint:"Moves all waiting threads to Entry Set; each checks its own while loop condition without losing signals.",level:"Intermediate",codeExample:"synchronized(lock) { lock.notifyAll(); } // Broadcasts to all waiting threads"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_004 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"notifyAll() Broadcast"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["How ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"notifyAll()"})," Works: Broadcast Signaling & Deadlock Prevention"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master broadcast notifications: understanding mass Wait-Set to Entry-Set migration, sequential lock contention, and the total elimination of missed-signal deadlocks."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"HowNotifyAllWakesAllWaitersDemo.java",highlightLines:[7,10,16,17,18,35,36,37,43,44]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"notifyAll() Broadcast FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 008_004 Topic 7: How notifyAll() Works",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_004_topic7_how_notifyall_works_note.txt"})}),e.jsx(a,{note:"'notifyAll()' is like ringing the school bell—it alerts every single student in the building! Each student then checks their own class schedule and enters their room safely! Always prefer notifyAll()! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"})),x=`/**\r
 * Java Core Tutorial - Module 008_004: Inter-Thread Communication & Producer-Consumer\r
 * Topic 8: Spurious Wakeups: POSIX Kernel Realities & Why Threads Wake Spontaneously\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class SpuriousWakeupsMechanismDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: SPURIOUS WAKEUPS MECHANICS & POSIX SIGNALS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> WHAT IS A 'SPURIOUS WAKEUP'?");\r
        System.out.println("  - A Spurious Wakeup occurs when a waiting thread wakes up from 'wait()' WITHOUT any thread having called 'notify()' or 'notifyAll()', and without being interrupted or timing out!");\r
        System.out.println();\r
        System.out.println(">>> WHY DO SPURIOUS WAKEUPS OCCUR IN MODERN COMPUTERS?");\r
        System.out.println("  1. OS Kernel Design (POSIX Threads / Windows Kernel):");\r
        System.out.println("     - On Linux/Unix (pthreads) and Windows, low-level OS condition variables can experience spurious wakeups due to kernel interrupt handlers, context switch optimizations, or multi-core CPU signal broadcasts.");\r
        System.out.println("     - Eliminating spurious wakeups at the OS kernel level would cause severe performance penalties on multi-core hardware.");\r
        System.out.println("  2. Java Specification Guarantee:");\r
        System.out.println("     - Java Memory Model explicitly permits spurious wakeups.");\r
        System.out.println("     - Programmers MUST assume spurious wakeups CAN AND WILL HAPPEN!");\r
        System.out.println();\r
        System.out.println(">>> HOW TO DEFEND AGAINST SPURIOUS WAKEUPS (THE IMMUTABLE LAW):");\r
        System.out.println("  - ALWAYS check the condition inside a 'while' loop:");\r
        System.out.println("    while (!conditionReady) {");\r
        System.out.println("        lock.wait(); // If spurious wakeup happens, loop re-evaluates condition and goes back to sleep!");\r
        System.out.println("    }");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,w=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_004: Inter-Thread Communication & Producer-Consumer\r
Topic 8: Spurious Wakeups\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SPURIOUS WAKEUPS:\r
   - Thread wakes from 'wait()' without notify() or interrupt.\r
   - Caused by low-level OS kernel signal handling (POSIX pthreads).\r
   - Explicitly allowed by Java Language Specification.\r
   - Defense: ALWAYS wrap 'wait()' in a 'while' loop.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"What is a 'Spurious Wakeup' and why does the Java Memory Model allow it?",shortAnswer:"A 'Spurious Wakeup' is when a thread wakes up from 'wait()' without any corresponding 'notify()' or 'notifyAll()' invocation, timeout, or interruption. It occurs because underlying Operating System kernel threading implementations (like POSIX pthreads on Linux/macOS and Windows condition variables) allow spontaneous wakeups to optimize low-level multi-core hardware context switches and avoid expensive kernel synchronization. The Java Language Specification explicitly permits spurious wakeups, mandating that developers always enclose 'wait()' inside a 'while' condition loop.",explanation:"Core Java Concurrency / OS condition variable specification.",hint:"OS kernel condition variables can wake threads spontaneously; always guard with a while loop.",level:"Advanced",codeExample:"while (!condition) { obj.wait(); } // Immune to spurious wakeups!"}];function k(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_004 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Spurious Wakeups"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-purple-400 font-mono",children:"Spurious Wakeups"}),": POSIX Kernel Realities & Spontaneous Wakeups"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Examine low-level OS threading quirks: discovering why POSIX kernel condition variables wake threads spontaneously and understanding the mandatory architectural defense."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:x,title:"SpuriousWakeupsMechanismDemo.java",highlightLines:[7,10,13,14,18,19,20,26,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Spurious Wakeups FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:w,title:"Module 008_004 Topic 8: Spurious Wakeups",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_004_topic8_spurious_wakeups_note.txt"})}),e.jsx(a,{note:"Sometimes the operating system wakes up a sleeping thread for no reason at all (a Spurious Wakeup)! If you used an 'if' statement, your thread would wake up and read corrupt data! But if you used a 'while' loop, your thread sees that data isn't ready and goes right back to sleep! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 008_004: Inter-Thread Communication & Producer-Consumer\r
 * Topic 9: The Golden Concurrency Rule: Always Enclose wait() in a 'while' Loop, Never 'if'\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class WhileLoopWaitGoldenRuleDemo {\r
\r
    private static final Object VAULT_LOCK = new Object();\r
    private static int availableStock = 0; // Starts empty\r
\r
    // 1. INCORRECT (Vulnerable to Spurious Wakeup & Race Conditions):\r
    public static void unsafeConsumeIf() throws InterruptedException {\r
        synchronized (VAULT_LOCK) {\r
            // BUGGY IF STATEMENT:\r
            if (availableStock == 0) {\r
                System.out.println("  [Vulnerable Consumer] Stock is 0, waiting via 'if' check...");\r
                VAULT_LOCK.wait(); // DANGEROUS! If another consumer sneaks in first, this thread acts on stock=0!\r
            }\r
            availableStock--; // Stock becomes -1 (Corrupted!)\r
            System.out.println("  [Vulnerable Consumer] Consumed item! Remaining: " + availableStock);\r
        }\r
    }\r
\r
    // 2. CORRECT PATTERN (The Golden Concurrency Rule):\r
    public static void safeConsumeWhile(String consumerName) throws InterruptedException {\r
        synchronized (VAULT_LOCK) {\r
            // CANONICAL WHILE LOOP:\r
            while (availableStock == 0) {\r
                System.out.printf("  [%s] Stock is 0, waiting safely via 'while' loop...%n", consumerName);\r
                VAULT_LOCK.wait(); // Upon waking, the loop condition re-tests 'availableStock == 0'!\r
            }\r
            availableStock--;\r
            System.out.printf(">>> [%s] Successfully consumed item! Remaining Stock: %d%n", consumerName, availableStock);\r
        }\r
    }\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: THE GOLDEN RULE: wait() IN 'while' LOOPS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Thread c1 = new Thread(() -> {\r
            try { safeConsumeWhile("Consumer-Swadeep"); } catch (InterruptedException ignored) {}\r
        });\r
\r
        Thread c2 = new Thread(() -> {\r
            try { safeConsumeWhile("Consumer-Tuhina"); } catch (InterruptedException ignored) {}\r
        });\r
\r
        c1.start();\r
        c2.start();\r
\r
        Thread.sleep(200); // Both consumers enter wait set\r
\r
        // Producer adds ONE single item to stock and broadcasts notifyAll:\r
        Thread producer = new Thread(() -> {\r
            synchronized (VAULT_LOCK) {\r
                System.out.println("\\n>>> [Producer] Produced 1 item in stock! Calling notifyAll()...");\r
                availableStock = 1;\r
                VAULT_LOCK.notifyAll(); // Wakes BOTH Swadeep and Tuhina!\r
            }\r
        });\r
\r
        producer.start();\r
\r
        c1.join();\r
        c2.join();\r
        producer.join();\r
\r
        System.out.println("\\n>>> WHAT HAPPENED WHEN notifyAll() WOKE BOTH CONSUMERS?");\r
        System.out.println("  1. Swadeep acquired the lock first, saw availableStock == 1, consumed it (stock becomes 0), and released lock.");\r
        System.out.println("  2. Tuhina acquired the lock second. Because of the 'while' loop, she RE-TESTED 'availableStock == 0' (now true!) and WENT BACK TO SLEEP safely without overdrawing!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_004: Inter-Thread Communication & Producer-Consumer\r
Topic 9: The Golden Rule (wait in while)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE GOLDEN RULE OF WAIT():\r
   - ALWAYS: 'while (!condition) { lock.wait(); }'.\r
   - NEVER: 'if (!condition) { lock.wait(); }'.\r
   - Defends against:\r
     * Spurious wakeups.\r
     * State changes made by another thread before this thread acquires the lock.\r
   - Mandated by Effective Java & Java Concurrency in Practice.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,T=[{question:"Why MUST 'wait()' always be called inside a 'while' loop rather than an 'if' statement?",shortAnswer:"1. 'Interleaved State Mutation': When 'notifyAll()' is called, multiple waiting threads wake up and compete for the lock sequentially. The first thread to acquire the lock consumes the available resource and resets the state (e.g. stock goes from 1 to 0). If the second thread used an 'if' statement, it would resume past the check and operate on an empty stock. A 'while' loop forces the second thread to re-verify the condition upon waking, seeing the stock is 0 and safely calling 'wait()' again. 2. 'Spurious Wakeups': If the OS kernel wakes the thread spontaneously without a signal, the 'while' loop re-tests the condition and immediately returns the thread to sleep.",explanation:"Standard Java Concurrency Golden Rule (Effective Java Item 81).",hint:"Re-tests condition after another thread consumed the resource or after a spurious wakeup.",level:"Intermediate",codeExample:"while (!condition) { lock.wait(); } // The Golden Rule of Inter-Thread Communication"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_004 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"The Golden Rule"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Golden Rule: ALWAYS Call ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"wait()"})," inside a ",e.jsx("code",{className:"text-sky-400 font-mono",children:"while"})," Loop"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Enforce concurrency safety: analyzing why condition re-evaluation loops (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"while (!condition) wait()"}),") prevent race condition corruptions when multiple threads wake up sequentially."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"WhileLoopWaitGoldenRuleDemo.java",highlightLines:[7,10,15,16,26,27,28,51,52,53]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"The Golden Rule FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:b,title:"Module 008_004 Topic 9: The Golden Rule (wait in while)",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_004_topic9_golden_rule_wait_in_while_note.txt"})}),e.jsx(a,{note:"If you only remember ONE rule from multithreading, make it this one: ALWAYS call wait() inside a WHILE loop, NEVER inside an IF block! 'while (!ready) lock.wait();' is the golden law of Java concurrency! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{N as T,W as a,j as b,I as c,v as d};
