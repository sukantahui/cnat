import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as o}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const i=`/**\r
 * Java Core Tutorial - Module 008_008: Explicit Locks & Synchronizers\r
 * Topic 0: The 4 Major Limitations of Intrinsic 'synchronized' Monitor Locks\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class SynchronizedLimitationsOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: LIMITATIONS OF INTRINSIC synchronized - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 4 CRITICAL LIMITATIONS OF JAVA'S BUILT-IN 'synchronized' KEYWORD:");\r
        System.out.println();\r
        System.out.println("  1. No Timed Lock Acquisition (Cannot Timeout):");\r
        System.out.println("     - If a lock is held by another thread, 'synchronized' blocks INDEFINITELY.");\r
        System.out.println("     - You cannot specify: 'Wait 500 ms for the lock, then abort'.");\r
        System.out.println();\r
        System.out.println("  2. Non-Interruptible Blocking (Cannot Cancel):");\r
        System.out.println("     - A thread blocked waiting to enter a 'synchronized' block CANNOT be cancelled or interrupted!");\r
        System.out.println("     - 'Thread.interrupt()' is completely ignored while waiting for monitor entry.");\r
        System.out.println();\r
        System.out.println("  3. No Non-Blocking Availability Test (tryLock):");\r
        System.out.println("     - You cannot check: 'Is this lock currently available? If yes grab it, if not do something else'.");\r
        System.out.println();\r
        System.out.println("  4. Single Monolithic Wait-Set Per Object:");\r
        System.out.println("     - An object has only ONE wait-set; 'notifyAll()' wakes up BOTH producers and consumers together!");\r
        System.out.println();\r
        System.out.println(">>> THE SOLUTION: java.util.concurrent.locks.Lock (ReentrantLock)!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,a=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_008: Explicit Locks & Synchronizers\r
Topic 0: Limitations of synchronized\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LIMITATIONS OF SYNCHRONIZED:\r
   - 1. No Timeout: Blocks forever.\r
   - 2. Uninterruptible: Ignores 'Thread.interrupt()' during monitor acquisition.\r
   - 3. No Polling: Cannot test availability without blocking.\r
   - 4. Single Wait-Set: Causes signal thrashing between producers/consumers.\r
   - Replaced by: 'java.util.concurrent.locks.ReentrantLock' and 'Condition'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,l=[{question:"What are the 4 fundamental limitations of Java's intrinsic 'synchronized' keyword that motivated explicit 'java.util.concurrent.locks'?",shortAnswer:"1. 'No Timeouts': 'synchronized' blocks cannot time out; a thread waits forever if the lock is never freed. 2. 'Uninterruptible': A thread blocked on monitor entry cannot be interrupted via 'Thread.interrupt()'. 3. 'No Non-Blocking Polling': There is no way to test if a lock is free without blocking ('tryLock()'). 4. 'Single Wait-Set': Every object has only one monitor wait-set, meaning 'notifyAll()' must wake up all waiting threads (e.g. both producers and consumers), causing signal thrashing. Explicit 'Lock' and 'Condition' resolve all four flaws.",explanation:"Core justification for the JSR-166 Lock framework.",hint:"Cannot timeout, cannot interrupt, cannot test availability with tryLock, and has only 1 wait-set.",level:"Intermediate",codeExample:"// synchronized: blocks indefinitely; Lock: supports tryLock(500, TimeUnit.MILLISECONDS)"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_008 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"synchronized Limitations"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Limitations of ",e.jsx("code",{className:"text-rose-400 font-mono",children:"synchronized"}),": Why Explicit Locks Were Born"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Identify monitor locking bottlenecks: examining the lack of timeouts, uninterruptible blocking states, single wait-sets, and the motivation for ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"java.util.concurrent.locks"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:i,title:"SynchronizedLimitationsOverviewDemo.java",highlightLines:[7,10,13,14,18,19,23,24,28,29]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"synchronized Limitations FAQs",questions:l})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:a,title:"Module 008_008 Topic 0: synchronized Limitations",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_008_topic0_synchronized_limitations_note.txt"})}),e.jsx(o,{note:"'synchronized' was built into Java 1.0, but it is rigid: if a thread is waiting at the door, it can never give up, never time out, and never be interrupted! Explicit Locks give you full steering control! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),s=`/**\r
 * Java Core Tutorial - Module 008_008: Explicit Locks & Synchronizers\r
 * Topic 1: The Lock Interface & ReentrantLock: The Mandatory lock()/unlock() Idiom\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.locks.Lock;\r
import java.util.concurrent.locks.ReentrantLock;\r
\r
public class LockInterfaceAndReentrantLockDemo {\r
\r
    // 1. Instantiating explicit ReentrantLock:\r
    private static final Lock LOCK = new ReentrantLock();\r
    private static int balance = 1000;\r
\r
    public static void safeDeposit(int amount) {\r
        // MANDATORY IDIOM: Call lock.lock() BEFORE the try block:\r
        LOCK.lock();\r
        try {\r
            // Critical Section:\r
            balance += amount;\r
            System.out.printf("[%s] Deposited ₹%d | Current Balance: ₹%d%n",\r
                    Thread.currentThread().getName(), amount, balance);\r
        } finally {\r
            // MANDATORY IDIOM: ALWAYS call lock.unlock() inside the 'finally' block!\r
            LOCK.unlock();\r
        }\r
    }\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: THE Lock INTERFACE & ReentrantLock IDIOM - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Thread t1 = new Thread(() -> safeDeposit(500), "Swadeep-Thread");\r
        Thread t2 = new Thread(() -> safeDeposit(300), "Tuhina-Thread");\r
\r
        t1.start();\r
        t2.start();\r
\r
        t1.join();\r
        t2.join();\r
\r
        System.out.printf("\\n>>> Final Safe Account Balance: ₹%d (100%% INTACT!)%n", balance);\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_008: Explicit Locks & Synchronizers\r
Topic 1: Lock Interface & ReentrantLock\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE REENTRANTLOCK IDIOM:\r
   - Interface: 'java.util.concurrent.locks.Lock'.\r
   - Standard Implementation: 'ReentrantLock'.\r
   - Rule 1: Call 'lock.lock()' immediately BEFORE 'try {'.\r
   - Rule 2: ALWAYS call 'lock.unlock()' in the 'finally {' block.\r
   - Reentrant: Same thread can acquire the lock multiple times without self-deadlock.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"Why MUST 'lock.lock()' be called outside the 'try' block and 'lock.unlock()' inside the 'finally' block?",shortAnswer:"1. 'lock.lock() before try': If 'lock.lock()' were placed inside the 'try' block and threw an exception (e.g. OutOfMemoryError or failure), the 'finally' block would still execute and call 'unlock()'. Attempting to unlock an un-acquired lock throws an 'IllegalMonitorStateException', masking the original exception. 2. 'lock.unlock() in finally': Placing 'unlock()' in 'finally' guarantees the lock is 100% released even if an unexpected RuntimeException occurs in the critical section, preventing permanent application deadlocks.",explanation:"Golden coding idiom for explicit locks in Java.",hint:"Call lock() before try so failed acquisition doesn't trigger unlock(); call unlock() in finally to prevent permanent lock leaks on error.",level:"Intermediate",codeExample:"Lock lock = new ReentrantLock(); lock.lock(); try { ... } finally { lock.unlock(); }"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_008 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"ReentrantLock Idiom"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Lock"})," Interface & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"ReentrantLock"}),": The Golden Idiom"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master explicit locking: implementing the mandatory ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"lock()"})," pre-try acquisition and guaranteeing leak-free ",e.jsx("code",{className:"text-amber-300 font-mono",children:"unlock()"})," execution inside ",e.jsx("code",{className:"text-purple-300 font-mono",children:"finally"})," blocks."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"LockInterfaceAndReentrantLockDemo.java",highlightLines:[7,10,14,15,18,19,21,22,26,27]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"ReentrantLock Idiom FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 008_008 Topic 1: ReentrantLock Idiom",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_008_topic1_reentrantlock_idiom_note.txt"})}),e.jsx(o,{note:"Memorize this pattern for life: 'lock.lock()' goes RIGHT BEFORE the try block, and 'lock.unlock()' goes in the finally block! If you forget the finally block, an unhandled exception will lock up your server forever! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 008_008: Explicit Locks & Synchronizers\r
 * Topic 2: ReentrantLock Advanced Features: tryLock(timeout), lockInterruptibly & Fairness\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.TimeUnit;\r
import java.util.concurrent.locks.Lock;\r
import java.util.concurrent.locks.ReentrantLock;\r
\r
public class ReentrantLockAdvancedFeaturesDemo {\r
\r
    // 1. Fair Lock (true = FIFO Queue; false = Non-fair barging throughput):\r
    private static final Lock FAIR_LOCK = new ReentrantLock(true);\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: ReentrantLock ADVANCED METHODS & FAIRNESS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 4 ADVANCED CAPABILITIES OF ReentrantLock:");\r
        System.out.println();\r
        System.out.println("  1. Non-Blocking tryLock():");\r
        System.out.println("     - 'if (lock.tryLock()) { ... } else { doAlternateWork(); }'");\r
        System.out.println("     - Immediately acquires lock if free; returns false instantly if held by another thread.");\r
        System.out.println();\r
        System.out.println("  2. Timed tryLock(timeout, unit):");\r
        System.out.println("     - 'if (lock.tryLock(500, TimeUnit.MILLISECONDS))'");\r
        System.out.println("     - Bounded waiting: aborts and backs off if lock cannot be acquired within 500 ms.");\r
        System.out.println();\r
        System.out.println("  3. Interruptible Lock Acquisition (lockInterruptibly):");\r
        System.out.println("     - 'lock.lockInterruptibly()'");\r
        System.out.println("     - If thread is interrupted while waiting in queue, it immediately aborts and throws InterruptedException!");\r
        System.out.println();\r
        System.out.println("  4. Fair vs Non-Fair Construction:");\r
        System.out.println("     - 'new ReentrantLock(true)'  -> Fair FIFO queue (prevents starvation).");\r
        System.out.println("     - 'new ReentrantLock(false)' -> Default Non-Fair (allows barging for maximum multi-core throughput).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,k=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_008: Explicit Locks & Synchronizers\r
Topic 2: ReentrantLock Advanced Features\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. REENTRANTLOCK FEATURES:\r
   - 'tryLock()': Non-blocking instant attempt.\r
   - 'tryLock(timeout, unit)': Bounded timed acquisition.\r
   - 'lockInterruptibly()': Can be cancelled while queued.\r
   - 'new ReentrantLock(true)': Fair FIFO lock (eliminates starvation).\r
   - 'new ReentrantLock(false)': Non-fair (faster throughput via barging).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"Compare 'lock()', 'tryLock()', 'tryLock(timeout)', and 'lockInterruptibly()' in ReentrantLock.",shortAnswer:"1. 'lock()': Unconditionally blocks until lock is acquired; ignores thread interrupts. 2. 'tryLock()': Non-blocking poll; immediately acquires lock and returns 'true' if free, or returns 'false' immediately without waiting. 3. 'tryLock(timeout, unit)': Bounded block; waits up to timeout duration for lock, returning 'true' on success or 'false' on expiration, and honors interrupts. 4. 'lockInterruptibly()': Blocks until lock is acquired, but if 'Thread.interrupt()' is called while waiting in the lock queue, it immediately aborts and throws 'InterruptedException'.",explanation:"Complete method comparative matrix of java.util.concurrent.locks.Lock.",hint:"lock blocks forever; tryLock is non-blocking; tryLock(timeout) is bounded; lockInterruptibly responds to interrupt while waiting.",level:"Intermediate",codeExample:"if (lock.tryLock(1, TimeUnit.SECONDS)) { try { ... } finally { lock.unlock(); } }"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_008 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Advanced Lock Features"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"ReentrantLock"})," Features: ",e.jsx("code",{className:"text-sky-400 font-mono",children:"tryLock()"}),", Timeouts & ",e.jsx("code",{className:"text-purple-400 font-mono",children:"lockInterruptibly()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Construct resilient locking: comparing non-blocking polling, timed acquisition timeouts, interrupt-responsive queuing with ",e.jsx("code",{className:"text-purple-300 font-mono",children:"lockInterruptibly()"}),", and FIFO fairness policies."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"ReentrantLockAdvancedFeaturesDemo.java",highlightLines:[7,10,14,15,18,19,23,24,28,29,33,34]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Advanced Lock Features FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:k,title:"Module 008_008 Topic 2: ReentrantLock Advanced Features",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_008_topic2_reentrantlock_advanced_features_note.txt"})}),e.jsx(o,{note:"If a user clicks 'Cancel' on a long transfer in your app, 'lockInterruptibly()' lets you cancel their waiting thread immediately! With 'synchronized', the thread would be stuck forever ignoring the cancel button! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),y=`/**\r
 * Java Core Tutorial - Module 008_008: Explicit Locks & Synchronizers\r
 * Topic 3: The Condition Interface: Replacing wait/notify with Multiple Condition Queues\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.locks.Condition;\r
import java.util.concurrent.locks.Lock;\r
import java.util.concurrent.locks.ReentrantLock;\r
\r
class BoundedQueueWithConditions<T> {\r
    private final Object[] items;\r
    private int count = 0, putIndex = 0, takeIndex = 0;\r
\r
    private final Lock lock = new ReentrantLock();\r
    // 2 SEPARATE CONDITION QUEUES BOUND TO THE SAME LOCK:\r
    private final Condition notFull = lock.newCondition();   // Producer Wait-Queue\r
    private final Condition notEmpty = lock.newCondition();  // Consumer Wait-Queue\r
\r
    public BoundedQueueWithConditions(int capacity) {\r
        this.items = new Object[capacity];\r
    }\r
\r
    public void put(T item) throws InterruptedException {\r
        lock.lock();\r
        try {\r
            while (count == items.length) {\r
                notFull.await(); // Producer sleeps ONLY in notFull wait-queue!\r
            }\r
            items[putIndex] = item;\r
            if (++putIndex == items.length) putIndex = 0;\r
            count++;\r
            // Target ONLY waiting consumers directly (Zero producer wake-up thrashing!):\r
            notEmpty.signal();\r
        } finally {\r
            lock.unlock();\r
        }\r
    }\r
\r
    @SuppressWarnings("unchecked")\r
    public T take() throws InterruptedException {\r
        lock.lock();\r
        try {\r
            while (count == 0) {\r
                notEmpty.await(); // Consumer sleeps ONLY in notEmpty wait-queue!\r
            }\r
            T item = (T) items[takeIndex];\r
            if (++takeIndex == items.length) takeIndex = 0;\r
            count--;\r
            // Target ONLY waiting producers directly:\r
            notFull.signal();\r
            return item;\r
        } finally {\r
            lock.unlock();\r
        }\r
    }\r
}\r
\r
public class ConditionMultipleWaitQueuesDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: Condition INTERFACE & TARGETED SIGNALING - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        BoundedQueueWithConditions<String> queue = new BoundedQueueWithConditions<>(2);\r
\r
        Thread producer = new Thread(() -> {\r
            try {\r
                queue.put("GST-Invoice-#101");\r
                queue.put("GST-Invoice-#102");\r
                System.out.println(">>> Producer placed 2 items in queue via notFull.signal()!");\r
            } catch (InterruptedException ignored) {}\r
        });\r
\r
        producer.start();\r
        producer.join();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_008: Explicit Locks & Synchronizers\r
Topic 3: Condition Interface & Multiple Queues\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE CONDITION INTERFACE:\r
   - Replaces 'wait/notify' with 'await()' and 'signal()'.\r
   - Created via 'lock.newCondition()'.\r
   - Enables multiple independent wait-sets per lock (e.g. 'notFull', 'notEmpty').\r
   - Eliminates CPU wake-up thrashing of 'notifyAll()'.\r
   - Powers Java's built-in 'ArrayBlockingQueue'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"How does the 'Condition' interface in Java improve upon 'Object.wait()' and 'Object.notify()'?",shortAnswer:"With 'Object.wait/notify', every object has only ONE intrinsic wait-set. Calling 'notifyAll()' indiscriminately wakes up ALL waiting threads—both producers and consumers—causing severe CPU context switching thrashing. The 'Condition' interface allows developers to create MULTIPLE independent wait queues ('lock.newCondition()') on a SINGLE lock (e.g. 'notFull' and 'notEmpty'). Producers wait on 'notFull.await()' and are signaled by consumers, while consumers wait on 'notEmpty.await()' and are signaled by producers, achieving precise targeted wakeups.",explanation:"Core architecture of java.util.concurrent.locks.Condition.",hint:"Allows multiple wait-queues per lock (e.g. notFull and notEmpty), eliminating signal thrashing.",level:"Advanced",codeExample:"Condition notFull = lock.newCondition(); notFull.await(); notFull.signal();"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_008 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Condition Queues"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Condition"})," Interface: Multiple Wait Queues (",e.jsx("code",{className:"text-sky-400 font-mono",children:"notFull"})," & ",e.jsx("code",{className:"text-purple-400 font-mono",children:"notEmpty"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Evolve beyond monolithic monitor sets: creating multiple targeted ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Condition"})," wait-queues per lock to eliminate producer/consumer signal thrashing."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:y,title:"ConditionMultipleWaitQueuesDemo.java",highlightLines:[7,10,16,17,18,26,27,32,33,42,43,48,49]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Condition Interface FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:g,title:"Module 008_008 Topic 3: Condition Interface & Multiple Queues",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_008_topic3_condition_interface_note.txt"})}),e.jsx(o,{note:"With Object.wait(), producers and consumers sleep in the same crowded room. When you call notifyAll(), everyone wakes up in confusion! With Condition, producers sleep in Room 1 (notFull) and consumers sleep in Room 2 (notEmpty)! You only wake up the exact room you need! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),L=`/**\r
 * Java Core Tutorial - Module 008_008: Explicit Locks & Synchronizers\r
 * Topic 4: ReentrantReadWriteLock: Shared Read Locks vs Exclusive Write Locks\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.locks.Lock;\r
import java.util.concurrent.locks.ReadWriteLock;\r
import java.util.concurrent.locks.ReentrantReadWriteLock;\r
\r
public class ReentrantReadWriteLockMechanicsDemo {\r
\r
    // 1. Instantiating ReadWriteLock:\r
    private static final ReadWriteLock RW_LOCK = new ReentrantReadWriteLock();\r
    private static final Lock READ_LOCK = RW_LOCK.readLock();    // SHARED LOCK (Multiple readers!)\r
    private static final Lock WRITE_LOCK = RW_LOCK.writeLock();  // EXCLUSIVE LOCK (Only 1 writer!)\r
\r
    private static String systemConfig = "DEFAULT_GST_18%";\r
\r
    // READ OPERATION: Shared non-blocking concurrent reads:\r
    public static String readConfig(String readerName) {\r
        READ_LOCK.lock();\r
        try {\r
            System.out.printf("[%s] Reading config: %s (SHARED READ)%n", readerName, systemConfig);\r
            return systemConfig;\r
        } finally {\r
            READ_LOCK.unlock();\r
        }\r
    }\r
\r
    // WRITE OPERATION: Exclusive locking (blocks all readers and writers):\r
    public static void updateConfig(String writerName, String newConfig) {\r
        WRITE_LOCK.lock();\r
        try {\r
            System.out.printf(">>> [%s] UPDATING CONFIG TO: %s (EXCLUSIVE MUTEX)%n", writerName, newConfig);\r
            systemConfig = newConfig;\r
        } finally {\r
            WRITE_LOCK.unlock();\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: ReentrantReadWriteLock MECHANICS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        readConfig("Reader-Swadeep");\r
        readConfig("Reader-Tuhina");\r
        updateConfig("Admin-Sukanta", "UPDATED_GST_28%");\r
        readConfig("Reader-Abhronila");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,w=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_008: Explicit Locks & Synchronizers\r
Topic 4: ReentrantReadWriteLock Mechanics\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. REENTRANTREADWRITELOCK:\r
   - 'readLock()': Shared lock (N readers can read at the same time).\r
   - 'writeLock()': Exclusive lock (1 writer at a time, blocks all).\r
   - Read & Read → Concurrent.\r
   - Read & Write → Blocked.\r
   - Write & Write → Blocked.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,S=[{question:"Explain the lock compatibility matrix of 'ReentrantReadWriteLock' (ReadLock vs WriteLock).",shortAnswer:"1. 'Read Lock (Shared)': Multiple reader threads can acquire the ReadLock simultaneously as long as no writer holds the WriteLock. Reads do not block other reads. 2. 'Write Lock (Exclusive)': Only one writer thread can hold the WriteLock at any time. When acquired, all other reader and writer threads are blocked from entry. 3. 'Compatibility Matrix': (A) Read-Read: Allowed concurrently. (B) Read-Write: Mutually exclusive (blocked). (C) Write-Write: Mutually exclusive (blocked).",explanation:"Fundamental ReadWriteLock concurrency semantics.",hint:"Many readers can read simultaneously; writers require 100% exclusive access blocking all readers and writers.",level:"Intermediate",codeExample:"rwLock.readLock().lock(); // Shared read; rwLock.writeLock().lock(); // Exclusive write"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_008 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"ReadWriteLock"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"ReentrantReadWriteLock"}),": Shared Readers vs Exclusive Writers"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Dissect asymmetric locking: implementing shared ",e.jsx("code",{className:"text-sky-300 font-mono",children:"ReadLock"})," concurrency for multi-reader workloads and enforcing exclusive ",e.jsx("code",{className:"text-rose-300 font-mono",children:"WriteLock"})," isolation during mutations."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:L,title:"ReentrantReadWriteLockMechanicsDemo.java",highlightLines:[7,10,14,15,16,21,22,26,27,32,33,37,38]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"ReadWriteLock FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:w,title:"Module 008_008 Topic 4: ReentrantReadWriteLock Mechanics",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_008_topic4_read_write_lock_note.txt"})}),e.jsx(o,{note:"If 100 students want to look at the exam timetable on the noticeboard at the same time, they don't need to take turns—they can all read together (ReadLock)! But if the teacher needs to erase and rewrite the board, everyone steps back (WriteLock)! That's ReadWriteLock! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"}));export{E as T,v as a,j as b,C as c,A as d};
