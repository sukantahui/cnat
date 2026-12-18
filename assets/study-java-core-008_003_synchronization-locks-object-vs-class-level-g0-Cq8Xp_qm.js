import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 008_003: Thread Synchronization & Locks\r
 * Topic 0: The Problem of Shared Mutable State: Race Conditions & Data Corruption\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class SharedMutableStateRaceConditionDemo {\r
\r
    // Shared Mutable State on Heap without synchronization:\r
    private static int counter = 0;\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: SHARED MUTABLE STATE & RACE CONDITIONS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Runnable incrementTask = () -> {\r
            for (int i = 0; i < 50_000; i++) {\r
                // 'counter++' is NOT ATOMIC! It compiles to 3 distinct CPU instructions:\r
                // 1. READ: Load 'counter' from memory into CPU register.\r
                // 2. MODIFY: Increment register value by 1.\r
                // 3. WRITE: Write register value back to 'counter' in memory.\r
                counter++;\r
            }\r
        };\r
\r
        Thread t1 = new Thread(incrementTask, "Incrementer-Thread-1");\r
        Thread t2 = new Thread(incrementTask, "Incrementer-Thread-2");\r
\r
        t1.start();\r
        t2.start();\r
\r
        t1.join();\r
        t2.join();\r
\r
        System.out.println(">>> EXPERIMENT RESULTS (50,000 + 50,000 Expected = 100,000):");\r
        System.out.printf("  Actual Final Counter Value: %,d (Data Corrupted due to Race Condition!)%n", counter);\r
\r
        System.out.println("\\n>>> WHY DID DATA LOSS OCCUR?");\r
        System.out.println("  - When Thread 1 and Thread 2 read counter at the same time (e.g. value = 10):");\r
        System.out.println("    * Both increment their local register to 11.");\r
        System.out.println("    * Both write 11 back to memory.");\r
        System.out.println("    * 2 increments occurred, but the counter only increased by 1! (Lost Update Anomaly).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_003: Thread Synchronization & Locks\r
Topic 0: Shared Mutable State & Race Conditions\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. RACE CONDITIONS:\r
   - Occur when 2+ threads access shared mutable state without synchronization.\r
   - 'counter++' is NOT atomic (Read → Modify → Write).\r
   - Lost Update Anomaly: Multiple increments overwrite each other.\r
   - Solution: Synchronization (locks) or Atomic variables (AtomicInteger).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"Why is 'count++' not thread-safe in Java, leading to race conditions under concurrent access?",shortAnswer:"'count++' is not an atomic operation. At the bytecode and CPU level, it consists of 3 distinct instructions: 1. 'Read' current value from memory into a CPU register. 2. 'Modify' (increment) the register value by 1. 3. 'Write' the updated value back to main memory. When multiple threads execute these 3 steps simultaneously, their operations interleave, causing 'Lost Updates' where one thread overwrites another's increment.",explanation:"Core race condition definition in computer science and the Java Memory Model.",hint:"count++ consists of 3 steps: Read, Modify, Write; interleaving causes lost updates.",level:"Beginner",codeExample:"counter++; // 3 bytecode instructions: getstatic, iconst_1, iadd, putstatic"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_003 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Race Conditions"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Problem of Shared Mutable State: ",e.jsx("code",{className:"text-rose-400 font-mono",children:"Race Conditions"})," & Data Corruption"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Examine concurrent memory anomalies: dissecting non-atomic ",e.jsx("code",{className:"text-rose-300 font-mono",children:"count++"})," operations into Read-Modify-Write machine cycles and observing lost update corruptions."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"SharedMutableStateRaceConditionDemo.java",highlightLines:[7,10,13,14,20,21,28,29,34,35]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Race Conditions FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:i,title:"Module 008_003 Topic 0: Shared Mutable State & Race Conditions",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_003_topic0_race_conditions_note.txt"})}),e.jsx(r,{note:"Writing 'counter++' looks like one simple line of Java, but under the hood the CPU does three separate steps: READ, MODIFY, and WRITE! When two threads interleave these steps, increments vanish into thin air! This is the classic Race Condition! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),d=`/**\r
 * Java Core Tutorial - Module 008_003: Thread Synchronization & Locks\r
 * Topic 1: The Classic Bank Account Overdraw Race Condition (Check-Then-Act Hazard)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
class UnsafeBankAccount {\r
    private int balance = 10000; // Starting with ₹10,000\r
\r
    public int getBalance() { return balance; }\r
\r
    // UNSAFE WITHDRAWAL (Vulnerable Check-Then-Act Race Condition):\r
    public void withdraw(String studentName, int amount) {\r
        // Step 1: CHECK (Is balance sufficient?)\r
        if (balance >= amount) {\r
            System.out.printf("[%s] Checked balance (₹%,d >= ₹%,d). Proceeding to withdraw...%n",\r
                    studentName, balance, amount);\r
\r
            // Simulating network delay / processing lag between check and act:\r
            try { Thread.sleep(100); } catch (InterruptedException ignored) {}\r
\r
            // Step 2: ACT (Deduct amount)\r
            balance -= amount;\r
            System.out.printf(">>> [%s] Successfully withdrew ₹%,d! Remaining Balance: ₹%,d%n",\r
                    studentName, amount, balance);\r
        } else {\r
            System.out.printf("[%s] INSUFFICIENT FUNDS! Transaction Rejected (Balance: ₹%,d)%n",\r
                    studentName, balance);\r
        }\r
    }\r
}\r
\r
public class BankAccountOverdrawRaceConditionDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: BANK ACCOUNT OVERDRAW RACE CONDITION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        UnsafeBankAccount sharedAccount = new UnsafeBankAccount();\r
\r
        // Two students attempting to withdraw ₹8,000 simultaneously from a ₹10,000 account:\r
        Thread swadeep = new Thread(() -> sharedAccount.withdraw("Swadeep", 8000), "Swadeep-Thread");\r
        Thread tuhina = new Thread(() -> sharedAccount.withdraw("Tuhina", 8000), "Tuhina-Thread");\r
\r
        swadeep.start();\r
        tuhina.start();\r
\r
        swadeep.join();\r
        tuhina.join();\r
\r
        System.out.println("\\n>>> FINAL SHARED ACCOUNT STATE:");\r
        System.out.printf("  Actual Ending Balance: ₹%,d (CRITICAL FINANCIAL OVERDRAW DEFICIT!)%n",\r
                sharedAccount.getBalance());\r
\r
        System.out.println("\\n>>> THE CHECK-THEN-ACT RACE CONDITION HAZARD:");\r
        System.out.println("  1. Swadeep checks: ₹10,000 >= ₹8,000 (TRUE).");\r
        System.out.println("  2. Before Swadeep can deduct, Tuhina checks: ₹10,000 >= ₹8,000 (TRUE).");\r
        System.out.println("  3. Both proceed to deduct ₹8,000 each (Total ₹16,000 withdrawn from a ₹10,000 balance!).");\r
        System.out.println("  4. Final balance becomes -₹6,000 (Catastrophic overdraft).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,l=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_003: Thread Synchronization & Locks\r
Topic 1: Bank Account Overdraw Race Condition\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CHECK-THEN-ACT HAZARD:\r
   - Thread A checks condition (balance >= amount → true).\r
   - Thread B checks condition before Thread A acts (balance >= amount → true).\r
   - Both threads deduct amount → account overdrawn!\r
   - Must make the Check AND Act steps indivisible (atomic) using 'synchronized'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"Explain how a 'Check-Then-Act' race condition causes a bank account balance to become negative in multithreaded systems.",shortAnswer:"A 'Check-Then-Act' race condition occurs when a thread checks a condition (e.g. 'if (balance >= amount)'), but before it can execute the corresponding action (e.g. 'balance -= amount'), another thread interleaves, observes the same unmutated state, and executes its own action. As a result, both threads act on stale verification, executing mutually exclusive withdrawals that exceed the available balance and produce a negative deficit.",explanation:"Classic concurrency vulnerability pattern found in financial and inventory software.",hint:"Both threads pass the 'if (balance >= amount)' check before either deducts, causing double spending.",level:"Beginner",codeExample:"if (balance >= amount) { Thread.sleep(delay); balance -= amount; } // Race condition!"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_003 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Account Overdraw"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Classic Bank Account Overdraw: ",e.jsx("code",{className:"text-rose-400 font-mono",children:"Check-Then-Act"})," Race Condition"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Simulate financial concurrency bugs: observing how simultaneous withdrawals bypass balance checks, produce negative deficits, and demonstrate the danger of unsynchronized check-then-act logic."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:d,title:"BankAccountOverdrawRaceConditionDemo.java",highlightLines:[7,10,13,14,21,22,38,39,45,46]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Account Overdraw FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:l,title:"Module 008_003 Topic 1: Bank Account Overdraw Race Condition",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_003_topic1_bank_account_overdraw_note.txt"})}),e.jsx(r,{note:"If Swadeep and Tuhina both swipe their debit cards at the exact same second for ₹8,000 on an account with only ₹10,000, both cards pass the check and the bank loses ₹6,000! That is why the check and the deduction MUST be locked together as one atomic unit! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 008_003: Thread Synchronization & Locks\r
 * Topic 2: The Critical Section Concept & Mutual Exclusion (Mutex)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class CriticalSectionAndMutexConceptDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: CRITICAL SECTION & MUTUAL EXCLUSION (MUTEX) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> WHAT IS A 'CRITICAL SECTION'?");\r
        System.out.println("  - A Critical Section is a block of code that accesses shared mutable resources (e.g. balance, shared file, database connection).");\r
        System.out.println("  - Fundamental Law: Exactly ONE thread must execute inside the Critical Section at any given time!");\r
        System.out.println();\r
        System.out.println(">>> THE 3 GOLDEN REQUIREMENTS OF MUTUAL EXCLUSION (Dijkstra):");\r
        System.out.println("  1. Mutual Exclusion : If Thread A is executing in the critical section, no other threads can enter.");\r
        System.out.println("  2. Progress         : If no thread is in the critical section, any thread that requests entry must be allowed in without indefinite delay.");\r
        System.out.println("  3. Bounded Waiting  : A thread must not wait indefinitely to enter; there must be a limit on the number of times other threads can enter ahead of it.");\r
        System.out.println();\r
        System.out.println(">>> HOW JAVA ENFORCES MUTUAL EXCLUSION:");\r
        System.out.println("  - Java implements Mutual Exclusion using the 'synchronized' keyword, backed by JVM Intrinsic Object Monitors (Lock acquisition & release).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,p=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_003: Thread Synchronization & Locks\r
Topic 2: Critical Section & Mutex\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CRITICAL SECTION:\r
   - Code block accessing shared mutable resources.\r
   - Must be executed with Mutual Exclusion (Mutex).\r
   - Dijkstra's 3 rules: Mutual Exclusion, Progress, Bounded Waiting.\r
   - Java enforces this via 'synchronized' blocks and explicit locks.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"What is a 'Critical Section' and what are the 3 classical requirements of Mutual Exclusion defined in computer science?",shortAnswer:"A 'Critical Section' is a segment of code that accesses shared mutable resources and cannot be executed concurrently by more than one thread without risking data corruption. The 3 classical requirements (formulated by Edsger Dijkstra) are: 1. 'Mutual Exclusion' (only 1 thread can be inside at any time), 2. 'Progress' (threads seeking entry are not indefinitely delayed if section is free), 3. 'Bounded Waiting' (a limit exists on how many times others can enter before a waiting thread is granted access).",explanation:"Fundamental operating systems and concurrency theory principle.",hint:"Critical section accesses shared mutable state; requires Mutual Exclusion, Progress, and Bounded Waiting.",level:"Intermediate",codeExample:"// Critical Section protected by Mutex: synchronized(mutex) { sharedState.update(); }"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_003 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Critical Section & Mutex"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Critical Section"})," Concept & Mutual Exclusion (",e.jsx("code",{className:"text-purple-400 font-mono",children:"Mutex"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master concurrency foundations: analyzing Dijkstra's 3 laws of Mutual Exclusion (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"Mutex"}),", ",e.jsx("code",{className:"text-sky-300 font-mono",children:"Progress"}),", ",e.jsx("code",{className:"text-amber-300 font-mono",children:"Bounded Waiting"}),") and demarcating thread-safe critical boundaries."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"CriticalSectionAndMutexConceptDemo.java",highlightLines:[7,10,13,14,18,19,20,24,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Critical Section FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:p,title:"Module 008_003 Topic 2: Critical Section and Mutex",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_003_topic2_critical_section_and_mutex_note.txt"})}),e.jsx(r,{note:"Think of a Critical Section like a single-person fitting room in a clothing store: only one customer can be inside at a time! When customer 1 is inside, customer 2 must wait outside! This is the essence of Mutual Exclusion! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 008_003: Thread Synchronization & Locks\r
 * Topic 3: Java's Intrinsic Lock (Monitor Lock) & Object Header Mark Word\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class IntrinsicMonitorLockArchitectureDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: INTRINSIC MONITOR LOCK ARCHITECTURE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Object anyJavaObject = new Object();\r
\r
        System.out.println(">>> 1. EVERY JAVA OBJECT HAS AN INTRINSIC MONITOR:");\r
        System.out.println("  - In Java, ANY object (e.g. 'new Object()', 'new Student()', 'new int[10]') possesses an internal Monitor Lock!");\r
        System.out.println("  - Where does the lock live? Inside the 8-byte 'Mark Word' of the Object Header!");\r
        System.out.println();\r
        System.out.println(">>> 2. HOW JVM MARK WORD ENCODES INTRINSIC LOCKS (HotSpot JVM):");\r
        System.out.println("  - Biased Lock   (01): Optimized for single-thread execution with ZERO CAS/locking overhead.");\r
        System.out.println("  - Lightweight   (00): Acquired via fast CPU CAS pointer swap into the thread stack frame.");\r
        System.out.println("  - Heavyweight   (10): Inflated into a full OS Mutex with wait/blocked OS thread queues.");\r
        System.out.println();\r
        System.out.println(">>> 3. SYNCHRONIZATION BYTECODE INSTRUCTION PAIR:");\r
        System.out.println("  - 'monitorenter': Emitted by javac at the beginning of a synchronized block (acquires monitor).");\r
        System.out.println("  - 'monitorexit' : Emitted by javac at every exit path (including exception handlers) to guarantee lock release!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_003: Thread Synchronization & Locks\r
Topic 3: Intrinsic Monitor Lock Architecture\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INTRINSIC MONITOR LOCKS:\r
   - Attached to EVERY Java object in heap memory.\r
   - Encoded in the Object Header's 8-byte Mark Word.\r
   - Lock inflation: Biased → Lightweight (CAS) → Heavyweight (OS Mutex).\r
   - Bytecode instructions: 'monitorenter' and 'monitorexit'.\r
   - Exception safety guaranteed by JVM exception tables.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,T=[{question:"Where is an object's intrinsic lock (monitor) stored in the JVM, and what bytecode instructions enforce synchronized blocks?",shortAnswer:"Every Java object contains an intrinsic monitor lock stored within the 'Mark Word' (first 8 bytes) of its Object Header. When compiling a 'synchronized' block, the 'javac' compiler emits two specific bytecode instructions: 'monitorenter' (which increments the monitor's entry count and locks the object) and 'monitorexit' (which decrements the entry count and releases the lock). The JVM automatically wraps the block in an exception table to ensure 'monitorexit' is executed even if an unexpected runtime exception is thrown.",explanation:"Core JVM specification and HotSpot object header internals.",hint:"Stored in Mark Word of Object Header; compiled to monitorenter and monitorexit bytecode instructions.",level:"Advanced",codeExample:"// Bytecode: monitorenter ... monitorexit"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_003 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Intrinsic Monitor Lock"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Java's Intrinsic Lock: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Monitor Lock"})," & Object Header Mark Word"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Dissect low-level JVM synchronization mechanics: analyzing Mark Word lock state encoding, lock inflation tiers, and ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"monitorenter"}),"/",e.jsx("code",{className:"text-sky-300 font-mono",children:"monitorexit"})," bytecode execution."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"IntrinsicMonitorLockArchitectureDemo.java",highlightLines:[7,10,13,14,18,19,20,24,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Intrinsic Monitor FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:S,title:"Module 008_003 Topic 3: Intrinsic Monitor Lock Architecture",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_003_topic3_intrinsic_monitor_lock_note.txt"})}),e.jsx(r,{note:"Every single object in Java has a built-in lock hidden inside its 8-byte Mark Word header! When you use 'synchronized', Java executes 'monitorenter' to lock that object and 'monitorexit' to unlock it when done! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 008_003: Thread Synchronization & Locks\r
 * Topic 4: Synchronized Instance Methods: Implicit Acquisition of 'this' Object Lock\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
class SafeSynchronizedBankAccount {\r
    private int balance = 10000;\r
\r
    public int getBalance() { return balance; }\r
\r
    // 1. SYNCHRONIZED INSTANCE METHOD (Acquires the intrinsic lock of 'this' instance):\r
    public synchronized void withdraw(String studentName, int amount) {\r
        // Exactly equivalent to: synchronized(this) { ... }\r
        if (balance >= amount) {\r
            System.out.printf("[%s] Checked balance (₹%,d >= ₹%,d). Proceeding...%n",\r
                    studentName, balance, amount);\r
            try { Thread.sleep(100); } catch (InterruptedException ignored) {}\r
            balance -= amount;\r
            System.out.printf(">>> [%s] Successfully withdrew ₹%,d! Remaining: ₹%,d%n",\r
                    studentName, amount, balance);\r
        } else {\r
            System.out.printf("[%s] INSUFFICIENT FUNDS! Transaction Rejected (Balance: ₹%,d)%n",\r
                    studentName, balance);\r
        }\r
    }\r
}\r
\r
public class SynchronizedInstanceMethodsDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: SYNCHRONIZED INSTANCE METHODS (this MONITOR) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        SafeSynchronizedBankAccount sharedAccount = new SafeSynchronizedBankAccount();\r
\r
        // Two students attempting to withdraw ₹8,000 simultaneously from the SAME account:\r
        Thread swadeep = new Thread(() -> sharedAccount.withdraw("Swadeep", 8000), "Swadeep-Thread");\r
        Thread tuhina = new Thread(() -> sharedAccount.withdraw("Tuhina", 8000), "Tuhina-Thread");\r
\r
        swadeep.start();\r
        tuhina.start();\r
\r
        swadeep.join();\r
        tuhina.join();\r
\r
        System.out.println("\\n>>> FINAL SHARED ACCOUNT STATE (SYNCHRONIZED):");\r
        System.out.printf("  Actual Ending Balance: ₹%,d (100%% THREAD-SAFE! Deficit Prevented!)%n",\r
                sharedAccount.getBalance());\r
\r
        System.out.println("\\n>>> HOW SYNCHRONIZED INSTANCE METHODS WORK:");\r
        System.out.println("  1. When Swadeep calls 'sharedAccount.withdraw()', his thread acquires the monitor lock on 'sharedAccount' (this).");\r
        System.out.println("  2. When Tuhina attempts to call 'sharedAccount.withdraw()', she finds the monitor locked and is put in the BLOCKED state.");\r
        System.out.println("  3. Only after Swadeep completes the method and exits is the lock released, letting Tuhina enter (who then sees balance = ₹2,000 and is rejected safely!).");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,k=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_003: Thread Synchronization & Locks\r
Topic 4: Synchronized Instance Methods\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SYNCHRONIZED INSTANCE METHODS:\r
   - Declared with 'public synchronized void method()'.\r
   - Acquires intrinsic lock of 'this' object instance.\r
   - Other threads calling synchronized methods on SAME object are BLOCKED.\r
   - Threads calling synchronized methods on DIFFERENT instances run concurrently.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,w=[{question:"Which lock is acquired when a thread enters a 'synchronized' instance method?",shortAnswer:"A synchronized instance method implicitly acquires the intrinsic monitor lock of the CURRENT instance ('this') on which the method is invoked. Any other thread attempting to call ANY synchronized instance method on that same object instance will be BLOCKED until the first thread exits the method and releases the lock.",explanation:"Standard contract of synchronized instance methods in Java.",hint:"Acquires the intrinsic lock of the 'this' instance on which the method was called.",level:"Beginner",codeExample:"public synchronized void update() { ... } // Identical to synchronized(this) { ... }"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_003 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Synchronized Methods"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Synchronized Instance Methods: Implicit Acquisition of ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"this"})," Object Lock"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Enforce thread-safe transactions: applying ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"synchronized"})," keywords to instance methods to acquire ",e.jsx("code",{className:"text-sky-300 font-mono",children:"this"})," monitor locks and eliminate financial overdraws."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:f,title:"SynchronizedInstanceMethodsDemo.java",highlightLines:[7,10,14,15,23,24,38,39,45,46]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Synchronized Methods FAQs",questions:w})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:k,title:"Module 008_003 Topic 4: Synchronized Instance Methods",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_003_topic4_synchronized_instance_methods_note.txt"})}),e.jsx(r,{note:"By simply adding the word 'synchronized' to our withdraw method, Swadeep acquires the lock on the account, checks the balance, and withdraws safely! When Tuhina tries, she waits politely until Swadeep is done! No more deficit! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{E as T,I as a,O as b,M as c,v as d};
