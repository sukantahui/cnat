import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as o}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const a=`/**\r
 * Java Core Tutorial - Module 008_005: Thread Safety & Deadlocks\r
 * Topic 5: Coffman Condition 2: Hold & Wait (Holding Resources while Requesting More)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class Coffman2HoldAndWaitDeepDiveDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: COFFMAN CONDITION 2: HOLD AND WAIT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. WHAT IS 'HOLD AND WAIT'?");\r
        System.out.println("  - A thread is currently HOLDING at least one lock (e.g. Lock A), and WHILE HOLDING IT,");\r
        System.out.println("    it blocks and WAITS to acquire another lock (e.g. Lock B).");\r
        System.out.println();\r
        System.out.println(">>> 2. CODE PATTERN THAT MANIFESTS 'HOLD AND WAIT':");\r
        System.out.println("    synchronized (lockA) { // Holding Lock A");\r
        System.out.println("        // Critical: Thread refuses to give up Lock A while trying to get Lock B!");\r
        System.out.println("        synchronized (lockB) { // Waiting for Lock B");\r
        System.out.println("            performTransfer();");\r
        System.out.println("        }");\r
        System.out.println("    }");\r
        System.out.println();\r
        System.out.println(">>> 3. HOW TO BREAK THE 'HOLD AND WAIT' CONDITION:");\r
        System.out.println("  - Strategy A: All-or-Nothing Acquisition (Acquire all needed locks at once before beginning).");\r
        System.out.println("  - Strategy B: Release Before Requesting (Release Lock A before attempting to acquire Lock B).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_005: Thread Safety & Deadlocks\r
Topic 5: Hold and Wait Deep Dive\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COFFMAN 2: HOLD AND WAIT:\r
   - Nested locks: 'synchronized(A) { synchronized(B) { ... } }'.\r
   - Thread holds Lock A while waiting for Lock B.\r
   - Broken by:\r
     * All-or-Nothing resource acquisition.\r
     * Releasing held locks before requesting additional locks.\r
     * Non-blocking 'tryLock()' with timeout.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,c=[{question:"What is the 'Hold and Wait' Coffman condition and how can software engineers break it?",shortAnswer:"'Hold and Wait' occurs when a thread holds at least one lock (resource) while simultaneously blocking to acquire another lock held by a different thread. To break 'Hold and Wait': 1. 'All-or-Nothing Locking': Require threads to request all required resources simultaneously upfront (e.g. using a global lock coordinator). 2. 'Release on Contention': If the second lock cannot be acquired immediately, release the first lock completely (using 'ReentrantLock.tryLock()') and retry later.",explanation:"Second Coffman condition analysis and prevention strategy.",hint:"Holding resource A while waiting for resource B; broken by acquiring all locks at once or releasing on failure.",level:"Intermediate",codeExample:"synchronized(lockA) { synchronized(lockB) { ... } } // Nested locks create Hold and Wait"}];function s(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_005 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Coffman 2: Hold & Wait"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Coffman Condition 2: ",e.jsx("code",{className:"text-purple-400 font-mono",children:"Hold and Wait"})," (Nested Lock Acquisition)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Dissect nested lock hazards: analyzing how holding onto initial locks while requesting subsequent resources creates deadlocks and exploring all-or-nothing acquisition strategies."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:a,title:"Coffman2HoldAndWaitDeepDiveDemo.java",highlightLines:[7,10,13,14,18,19,20,24,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Hold and Wait FAQs",questions:c})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 008_005 Topic 5: Hold and Wait",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_005_topic5_hold_and_wait_note.txt"})}),e.jsx(o,{note:"'Hold and Wait' is like holding the only printer in the office with your left hand while waiting in line to grab the only stapler with your right hand! If someone else has the stapler and is waiting for your printer, nobody works! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:s},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 008_005: Thread Safety & Deadlocks\r
 * Topic 6: Coffman Condition 3: No Preemption & Explicit Voluntary Release\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.locks.ReentrantLock;\r
\r
public class Coffman3NoPreemptionDeepDiveDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: COFFMAN CONDITION 3: NO PREEMPTION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. WHAT IS 'NO PREEMPTION'?");\r
        System.out.println("  - 'No Preemption' means a lock held by Thread A CANNOT be forcibly taken away or stolen by Thread B or the JVM runtime.");\r
        System.out.println("  - The lock can ONLY be released voluntarily by the thread that originally acquired it (when exiting 'synchronized' or calling 'unlock()').");\r
        System.out.println();\r
        System.out.println(">>> 2. WHY JAVA INTRINSIC 'synchronized' ENFORCES NO PREEMPTION:");\r
        System.out.println("  - Java prevents lock theft to protect data integrity (if a lock was stolen mid-mutation, memory would be corrupted!).");\r
        System.out.println("  - Downside: If a thread blocks indefinitely while holding a lock, no one can rescue the system!");\r
        System.out.println();\r
        System.out.println(">>> 3. HOW TO BREAK NO PREEMPTION SAFELY:");\r
        System.out.println("  - Use 'java.util.concurrent.locks.Lock.tryLock(timeout, unit)':");\r
        System.out.println("    * If a thread cannot acquire the second lock within 500 ms, it gives up, RELEASES its own first lock voluntarily, and backs off!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_005: Thread Safety & Deadlocks\r
Topic 6: No Preemption Deep Dive\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COFFMAN 3: NO PREEMPTION:\r
   - Locks cannot be stolen by force from the holding thread.\r
   - Intrinsic 'synchronized' has NO timeout and cannot be preempted.\r
   - Broken by: 'ReentrantLock.tryLock(timeout)' with voluntary back-off.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"What does the 'No Preemption' Coffman condition mean, and how does 'ReentrantLock.tryLock()' allow applications to bypass it safely?",shortAnswer:"'No Preemption' means that once a thread acquires a lock, neither another thread nor the JVM can forcefully seize or confiscate that lock; only the holding thread can release it voluntarily. With Java's intrinsic 'synchronized' keyword, threads block unconditionally until the lock is freed. 'ReentrantLock.tryLock(timeout)' bypasses this limitation by enabling cooperative back-off: if a thread cannot acquire a secondary lock within a timeout period, it voluntarily yields and releases its currently held locks, breaking the deadlock precondition.",explanation:"Third Coffman condition analysis and cooperative lock back-off pattern.",hint:"Locks cannot be stolen by force; tryLock() allows cooperative voluntary release on timeout.",level:"Intermediate",codeExample:"if (lock2.tryLock(500, TimeUnit.MILLISECONDS)) { ... } else { lock1.unlock(); // Back off! }"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_005 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Coffman 3: No Preemption"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Coffman Condition 3: ",e.jsx("code",{className:"text-purple-400 font-mono",children:"No Preemption"})," (Unconfiscated Lock Ownership)"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Analyze lock retention immutability: understanding why JVM monitors forbid forced lock revocation and mastering cooperative back-off via ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"tryLock()"})," timeouts."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:l,title:"Coffman3NoPreemptionDeepDiveDemo.java",highlightLines:[7,10,13,14,18,19,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"No Preemption FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 008_005 Topic 6: No Preemption",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_005_topic6_no_preemption_note.txt"})}),e.jsx(o,{note:"'No Preemption' means the JVM will never wrestle a lock out of a thread's hands! If thread A is holding a lock, it keeps it until it chooses to release it! That's why we use 'tryLock()' so threads can voluntarily release their locks if they get stuck! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 008_005: Thread Safety & Deadlocks\r
 * Topic 7: Coffman Condition 4: Circular Wait (The Closed Dependency Chain)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class Coffman4CircularWaitDeepDiveDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: COFFMAN CONDITION 4: CIRCULAR WAIT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. WHAT IS 'CIRCULAR WAIT'?");\r
        System.out.println("  - A closed cycle of dependencies where:");\r
        System.out.println("    * Thread 1 is waiting for a lock held by Thread 2.");\r
        System.out.println("    * Thread 2 is waiting for a lock held by Thread 3.");\r
        System.out.println("    * ... and Thread N is waiting for a lock held by Thread 1!");\r
        System.out.println();\r
        System.out.println(">>> 2. THE RESOURCE ALLOCATION GRAPH (RAG) CYCLE:");\r
        System.out.println("  [Thread 1] ===(holds)===> [Lock A] <---(waits)--- [Thread 2]");\r
        System.out.println("      |                                                 ^");\r
        System.out.println("      +---(waits)---> [Lock B] <====(holds)=============+");\r
        System.out.println();\r
        System.out.println(">>> 3. WHY CIRCULAR WAIT IS THE #1 TARGET FOR DEADLOCK PREVENTION:");\r
        System.out.println("  - While breaking conditions 1, 2, or 3 can be complex or hurt performance,");\r
        System.out.println("    BREAKING CIRCULAR WAIT IS EASY, ELEGANT, AND 100% EFFECTIVE via GLOBAL LOCK ORDERING!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,h=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_005: Thread Safety & Deadlocks\r
Topic 7: Circular Wait Deep Dive\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COFFMAN 4: CIRCULAR WAIT:\r
   - Closed loop of lock dependencies: T1 → T2 → T3 → T1.\r
   - Forms a cycle in the Resource Allocation Graph (RAG).\r
   - The primary target for deadlock prevention in industry.\r
   - Solution: Enforce strict Global Lock Ordering.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,k=[{question:"Why is breaking 'Circular Wait' considered the gold standard for deadlock prevention in production Java applications?",shortAnswer:"Breaking Circular Wait does not require sacrificing exclusive write access (Mutual Exclusion), does not require complex all-or-nothing acquisitions (Hold and Wait), and does not require replacing simple 'synchronized' blocks with explicit lock frameworks (No Preemption). By simply enforcing a strict 'Global Lock Ordering' (e.g. always acquiring locks in ascending alphabetical or numeric ID order), cycles in the Resource Allocation Graph become mathematically impossible.",explanation:"Standard production deadlock prevention architecture.",hint:"Enforcing consistent global lock ordering eliminates cycles in the Resource Allocation Graph with zero performance penalty.",level:"Intermediate",codeExample:"// Global Order: Always lock smaller ID first → No cycle possible!"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_005 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Coffman 4: Circular Wait"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Coffman Condition 4: ",e.jsx("code",{className:"text-purple-400 font-mono",children:"Circular Wait"})," (Resource Graph Cycles)"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Trace dependency graphs: analyzing Resource Allocation Graph (RAG) cycles and discovering why breaking circular wait via global ordering is the industry standard for deadlock immunity."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"Coffman4CircularWaitDeepDiveDemo.java",highlightLines:[7,10,13,14,18,19,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Circular Wait FAQs",questions:k})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:h,title:"Module 008_005 Topic 7: Circular Wait",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_005_topic7_circular_wait_note.txt"})}),e.jsx(o,{note:"Circular Wait is the circle of death: A waits for B, B waits for C, and C waits for A! To break the circle, just enforce a rule: Everyone MUST pick up locks in numerical order (Lock 1 before Lock 2)! The circle disappears immediately! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 008_005: Thread Safety & Deadlocks\r
 * Topic 8: Breaking Deadlocks with Global Lock Ordering (Deterministic Sequence)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
class OrderedBankAccount {\r
    private final int accountId;\r
    private int balance;\r
\r
    public OrderedBankAccount(int accountId, int balance) {\r
        this.accountId = accountId;\r
        this.balance = balance;\r
    }\r
\r
    public int getAccountId() { return accountId; }\r
    public int getBalance() { return balance; }\r
\r
    // IMMUNE TO DEADLOCKS VIA GLOBAL DETERMINISTIC LOCK ORDERING:\r
    public static void transferMoney(OrderedBankAccount from, OrderedBankAccount to, int amount) {\r
        // Determine global lock acquisition order based on unique accountId:\r
        OrderedBankAccount firstLock = from.getAccountId() < to.getAccountId() ? from : to;\r
        OrderedBankAccount secondLock = from.getAccountId() < to.getAccountId() ? to : from;\r
\r
        // Acquire locks in strict ascending accountId order regardless of transfer direction:\r
        synchronized (firstLock) {\r
            synchronized (secondLock) {\r
                if (from.balance >= amount) {\r
                    from.balance -= amount;\r
                    to.balance += amount;\r
                    System.out.printf("[%s] Transferred ₹%,d from Acct #%d to Acct #%d [Safe Global Order]%n",\r
                            Thread.currentThread().getName(), amount, from.accountId, to.accountId);\r
                }\r
            }\r
        }\r
    }\r
}\r
\r
public class GlobalLockOrderingDeadlockImmunityDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: GLOBAL LOCK ORDERING DEADLOCK IMMUNITY - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        OrderedBankAccount acct1 = new OrderedBankAccount(101, 50000); // Swadeep\r
        OrderedBankAccount acct2 = new OrderedBankAccount(202, 50000); // Tuhina\r
\r
        // Bidirectional simultaneous transfers (Classic Deadlock Setup):\r
        // Thread 1: Transfers 101 -> 202\r
        Thread t1 = new Thread(() -> {\r
            for (int i = 0; i < 500; i++) {\r
                OrderedBankAccount.transferMoney(acct1, acct2, 10);\r
            }\r
        }, "Transfer-Swadeep-to-Tuhina");\r
\r
        // Thread 2: Transfers 202 -> 101 (Opposite direction!)\r
        Thread t2 = new Thread(() -> {\r
            for (int i = 0; i < 500; i++) {\r
                OrderedBankAccount.transferMoney(acct2, acct1, 10);\r
            }\r
        }, "Transfer-Tuhina-to-Swadeep");\r
\r
        t1.start();\r
        t2.start();\r
\r
        t1.join();\r
        t2.join();\r
\r
        System.out.println("\\n>>> 1,000 BIDIRECTIONAL TRANSFERS COMPLETED WITH ZERO DEADLOCKS!");\r
        System.out.printf("  Acct 101 Balance: ₹%,d | Acct 202 Balance: ₹%,d (100%% INTACT!)%n",\r
                acct1.getBalance(), acct2.getBalance());\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,x=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_005: Thread Safety & Deadlocks\r
Topic 8: Global Lock Ordering\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. GLOBAL LOCK ORDERING:\r
   - Problem: Inverted lock acquisition (A → B vs B → A) deadlocks.\r
   - Solution: Sort lock targets deterministically before acquiring.\r
   - Compare 'accountId' or 'System.identityHashCode()'.\r
   - Both threads acquire smaller ID first, then larger ID.\r
   - 100% immune to deadlocks in bidirectional transfers!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"How does Global Lock Ordering prevent deadlocks during bidirectional bank account money transfers?",shortAnswer:"In bidirectional transfers, Thread 1 transfers from Account A to B (attempting Lock A then B), while Thread 2 transfers from B to A (attempting Lock B then A), creating an inverted lock acquisition deadlock. Global Lock Ordering eliminates this by establishing a deterministic tie-breaker (e.g. comparing unique 'accountId's or 'System.identityHashCode()'). Both threads are forced to acquire the lower ID lock first, then the higher ID lock. Because both threads acquire locks in the exact same sequence (Lock A then Lock B), circular wait is eliminated and deadlocks become impossible.",explanation:"Canonical deadlock prevention pattern from Java Concurrency in Practice (Chapter 10).",hint:"Always acquire locks in ascending order of unique account ID so both threads acquire Lock 101 before Lock 202.",level:"Intermediate",codeExample:"Lock first = id1 < id2 ? lock1 : lock2; Lock second = id1 < id2 ? lock2 : lock1;"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_005 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Global Lock Ordering"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Breaking Deadlocks with ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Global Lock Ordering"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Implement deterministic lock hierarchies: sorting lock targets by unique IDs to eliminate inverted acquisition cycles and achieve 100% deadlock immunity during bidirectional transfers."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:f,title:"GlobalLockOrderingDeadlockImmunityDemo.java",highlightLines:[7,10,19,20,21,24,25,45,46,52,53]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Global Lock Ordering FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:x,title:"Module 008_005 Topic 8: Global Lock Ordering",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_005_topic8_global_lock_ordering_note.txt"})}),e.jsx(o,{note:"Whenever you have to lock two objects together (like transferring money between two accounts), sort them by ID first! Both threads will always lock Account #101 before Account #202, making deadlocks completely impossible! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),T=`/**\r
 * Java Core Tutorial - Module 008_005: Thread Safety & Deadlocks\r
 * Topic 9: Breaking Deadlocks with Timeouts: Timed Lock Acquisition via tryLock()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.TimeUnit;\r
import java.util.concurrent.locks.Lock;\r
import java.util.concurrent.locks.ReentrantLock;\r
\r
public class BreakingDeadlocksWithTryLockTimeoutDemo {\r
\r
    private static final Lock LOCK_A = new ReentrantLock();\r
    private static final Lock LOCK_B = new ReentrantLock();\r
\r
    public static void safeTransferWithTimeout(String threadName, Lock first, Lock second) {\r
        while (true) {\r
            boolean acquiredFirst = false;\r
            boolean acquiredSecond = false;\r
            try {\r
                // Attempt to acquire first lock with 50 ms timeout:\r
                acquiredFirst = first.tryLock(50, TimeUnit.MILLISECONDS);\r
                if (acquiredFirst) {\r
                    System.out.printf("[%s] Acquired first lock. Attempting second lock...%n", threadName);\r
                    // Attempt to acquire second lock with 50 ms timeout:\r
                    acquiredSecond = second.tryLock(50, TimeUnit.MILLISECONDS);\r
                    if (acquiredSecond) {\r
                        System.out.printf(">>> [%s] ACQUIRED BOTH LOCKS! Transferring funds safely...%n", threadName);\r
                        Thread.sleep(100); // Simulate transfer\r
                        break; // Success! Exit retry loop\r
                    }\r
                }\r
            } catch (InterruptedException ignored) {\r
            } finally {\r
                // If we got second lock, release it:\r
                if (acquiredSecond) second.unlock();\r
                // If we got first lock but couldn't get second, RELEASE FIRST TO PREVENT DEADLOCK!\r
                if (acquiredFirst) {\r
                    first.unlock();\r
                    System.out.printf("[%s] Contention detected! Voluntarily backed off and released first lock.%n", threadName);\r
                }\r
            }\r
\r
            // Random backoff before retrying to prevent livelock synchronization:\r
            try { Thread.sleep((long) (Math.random() * 50)); } catch (InterruptedException ignored) {}\r
        }\r
    }\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: BREAKING DEADLOCKS WITH tryLock(timeout) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // Thread 1: Wants Lock A then Lock B\r
        Thread t1 = new Thread(() -> safeTransferWithTimeout("Swadeep", LOCK_A, LOCK_B), "Thread-Swadeep");\r
        // Thread 2: Wants Lock B then Lock A (Inverted Order!)\r
        Thread t2 = new Thread(() -> safeTransferWithTimeout("Tuhina", LOCK_B, LOCK_A), "Thread-Tuhina");\r
\r
        t1.start();\r
        t2.start();\r
\r
        t1.join();\r
        t2.join();\r
\r
        System.out.println("\\n>>> BOTH TRANSFERS COMPLETED SAFELY WITHOUT PERMANENT DEADLOCK!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,A=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_005: Thread Safety & Deadlocks\r
Topic 9: Breaking Deadlocks with tryLock()\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BREAKING DEADLOCKS WITH TIMEOUTS:\r
   - 'lock.tryLock(timeout, TimeUnit)': Bounded lock acquisition attempt.\r
   - Returns boolean success/failure.\r
   - On timeout: Release all held locks in 'finally' block.\r
   - Add randomized sleep back-off to prevent Livelock.\r
   - Superior to unbounded 'synchronized' blocks for high-contention systems.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,S=[{question:"How does 'ReentrantLock.tryLock(long timeout, TimeUnit unit)' prevent unrecoverable deadlocks compared to 'synchronized'?",shortAnswer:"With 'synchronized', if a thread cannot acquire a monitor lock, it blocks indefinitely with NO timeout and cannot be rescued. With 'ReentrantLock.tryLock(timeout)', a thread attempts to acquire the lock within the specified duration. If the timeout expires without acquiring the lock, 'tryLock()' returns 'false'. The thread can then immediately release any previously acquired locks in the 'finally' block, back off, and retry later, thereby breaking the Hold-and-Wait and No-Preemption deadlock conditions.",explanation:"Core resilience pattern using java.util.concurrent.locks.",hint:"Returns false on timeout so the thread can release currently held locks, back off, and retry.",level:"Intermediate",codeExample:"if (lock.tryLock(100, TimeUnit.MILLISECONDS)) { try { ... } finally { lock.unlock(); } }"}];function N(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_005 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"tryLock() Timeouts"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Breaking Deadlocks with Timeouts: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"ReentrantLock.tryLock(timeout)"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Construct resilient lock acquisitions: replacing unbounded blocking with timed ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"tryLock()"})," attempts, voluntary lock release in ",e.jsx("code",{className:"text-amber-300 font-mono",children:"finally"}),", and randomized back-off loops."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:T,title:"BreakingDeadlocksWithTryLockTimeoutDemo.java",highlightLines:[7,10,19,20,24,25,33,34,35,41,42]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"tryLock() Timeouts FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:A,title:"Module 008_005 Topic 9: Breaking Deadlocks with tryLock()",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_005_topic9_trylock_timeouts_note.txt"})}),e.jsx(o,{note:"With 'synchronized', if someone doesn't give you the lock, your thread waits until the end of time! With 'tryLock(50, TimeUnit.MILLISECONDS)', your thread says: 'If you don't give me the lock in 50 milliseconds, I'm dropping my other lock and trying again later!' Deadlock defeated! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"}));export{C as T,w as a,D as b,E as c,j as d};
