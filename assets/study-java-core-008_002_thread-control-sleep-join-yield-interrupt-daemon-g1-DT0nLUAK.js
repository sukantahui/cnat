import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as r,P as n,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const s=`/**\r
 * Java Core Tutorial - Module 008_002: Thread Control & Daemon Threads\r
 * Topic 5: The Cooperative Cancellation Model: Why stop(), suspend() & resume() are Deprecated\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class DeprecatedThreadMethodsAndCooperationDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: WHY stop(), suspend(), resume() ARE DANGEROUS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE DANGEROUS LEGACY TRIO (DEPRECATED SINCE JAVA 1.2):");\r
        System.out.println("  1. 'Thread.stop()'   : INHERENTLY UNSAFE! (Instantly terminates thread, releasing all locks without cleanup).");\r
        System.out.println("  2. 'Thread.suspend()': DEADLOCK PRONE! (Freezes thread execution WITHOUT releasing locks).");\r
        System.out.println("  3. 'Thread.resume()' : DEADLOCK PRONE! (Only wakes suspended thread; if locker is suspended, system freezes).");\r
        System.out.println();\r
        System.out.println(">>> WHY Thread.stop() CAUSES CATASTROPHIC DATA CORRUPTION:");\r
        System.out.println("  - Imagine Thread A is transferring ₹10,000 from Swadeep's account to Tuhina's account inside a synchronized block:");\r
        System.out.println("    1. Step 1: Deducts ₹10,000 from Swadeep.");\r
        System.out.println("    2. [Thread.stop() called externally by another thread!]");\r
        System.out.println("    3. Thread A dies IMMEDIATELY and automatically unlocks the synchronized mutex!");\r
        System.out.println("    4. Step 2 (Crediting Tuhina) NEVER HAPPENED!");\r
        System.out.println("    5. The bank state is permanently corrupted, and other threads read damaged, inconsistent data!");\r
        System.out.println();\r
        System.out.println(">>> THE MODERN SOLUTION: COOPERATIVE CANCELLATION VIA INTERRUPT:");\r
        System.out.println("  - You cannot forcibly murder a thread safely from the outside.");\r
        System.out.println("  - You MUST politely ask the thread to stop via 'thread.interrupt()' and let the thread clean up its own resources gracefully!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,o=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_002: Thread Control & Daemon Threads\r
Topic 5: Deprecated Thread Methods\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DEPRECATED THREAD METHODS:\r
   - 'Thread.stop()': Releases all locks immediately mid-operation → Data corruption!\r
   - 'Thread.suspend()': Freezes thread while keeping locks → Deadlocks!\r
   - 'Thread.resume()': Unreliable pair of suspend().\r
   - Modern Rule: Use Cooperative Cancellation via 'Thread.interrupt()'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"Why was 'Thread.stop()' deprecated in Java and what makes it inherently unsafe?",shortAnswer:"'Thread.stop()' forcibly terminates a target thread instantly by causing it to throw an asynchronous 'ThreadDeath' error. When terminated abruptly, the thread immediately unlocks all intrinsic monitor locks it holds. If the thread was in the middle of modifying shared data structures (e.g. updating bank accounts or linked nodes), the data is left in a corrupted, half-updated state. Other threads can then acquire the unlocked monitor and operate on damaged data. Java replaced this with the safe 'Cooperative Cancellation' model using 'Thread.interrupt()'.",explanation:"Sun Microsystems JDK official technical whitepaper: 'Why are Thread.stop, Thread.suspend and Thread.resume Deprecated?'.",hint:"Instantly kills the thread and unlocks all locks mid-mutation, leaving shared data permanently corrupted.",level:"Advanced",codeExample:"// NEVER use thread.stop(); // Deprecated & dangerous | Use thread.interrupt() instead!"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_002 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Cooperative Cancellation"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Cooperative Cancellation: Why ",e.jsx("code",{className:"text-rose-400 font-mono",children:"stop()"}),", ",e.jsx("code",{className:"text-amber-400 font-mono",children:"suspend()"})," & ",e.jsx("code",{className:"text-purple-400 font-mono",children:"resume()"})," are Deprecated"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Analyze concurrency anti-patterns: discovering why forceful thread termination releases locks during half-finished mutations and understanding Java's cooperative cancellation design philosophy."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:s,title:"DeprecatedThreadMethodsAndCooperationDemo.java",highlightLines:[7,10,13,14,15,18,19,20,24,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Deprecated Thread Methods FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:o,title:"Module 008_002 Topic 5: Deprecated Thread Methods",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_002_topic5_deprecated_thread_methods_note.txt"})}),e.jsx(a,{note:"Never use 'thread.stop()' to kill a thread! It pulls the plug while the thread is in the middle of writing data, leaving your database or memory corrupt! In Java, you must politely ask the thread to stop using 'thread.interrupt()' and let it exit safely! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),d=`/**\r
 * Java Core Tutorial - Module 008_002: Thread Control & Daemon Threads\r
 * Topic 6: Thread Interrupt API: interrupt(), isInterrupted() vs static Thread.interrupted()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class ThreadInterruptTriadMethodsDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: THE 3 INTERRUPT METHODS SUITE - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        Thread worker = new Thread(() -> {\r
            System.out.println(">>> 1. Worker thread started running...");\r
\r
            // Method 1: Check interrupt status using STATIC Thread.interrupted():\r
            // NOTE: Thread.interrupted() checks status AND CLEARS the flag to false!\r
            while (true) {\r
                if (Thread.interrupted()) { // Checks AND CLEARS interrupt flag!\r
                    System.out.println("  [Worker] Thread.interrupted() detected TRUE and CLEARED the flag!");\r
                    System.out.println("  [Worker] Subsequent isInterrupted() call returns: " +\r
                            Thread.currentThread().isInterrupted() + " (Reset to false!)");\r
                    break;\r
                }\r
            }\r
        }, "Worker-Interrupt-Test");\r
\r
        worker.start();\r
        Thread.sleep(100);\r
\r
        // Method 2: Set the interrupt flag on target thread via instance method:\r
        System.out.println(">>> 2. Main thread invoking worker.interrupt()...");\r
        worker.interrupt(); // Sets worker thread's internal interrupt flag = true\r
\r
        // Method 3: Query interrupt status without clearing via instance method:\r
        System.out.println(">>> 3. Checking worker.isInterrupted() from main:");\r
        System.out.println("  worker.isInterrupted() before worker clears it: " + worker.isInterrupted());\r
\r
        worker.join();\r
\r
        System.out.println("\\n>>> THE 3 INTERRUPT METHODS SUMMARY TABLE:");\r
        System.out.println("+-------------------------------+---------------+-------------------+---------------------------+");\r
        System.out.println("| Method                        | Static/Inst   | Action Performed  | Clears Interrupt Flag?    |");\r
        System.out.println("+-------------------------------+---------------+-------------------+---------------------------+");\r
        System.out.println("| t.interrupt()                 | Instance      | Sets flag to true | No (Sets to true)         |");\r
        System.out.println("| t.isInterrupted()             | Instance      | Reads status flag | NO (Preserves flag)       |");\r
        System.out.println("| Thread.interrupted()          | Static        | Reads status flag | YES (Resets flag to false)|");\r
        System.out.println("+-------------------------------+---------------+-------------------+---------------------------+");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,c=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_002: Thread Control & Daemon Threads\r
Topic 6: The 3 Interrupt Methods\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 3 INTERRUPT METHODS:\r
   - 't.interrupt()': sets interrupt flag = true on target thread.\r
   - 't.isInterrupted()': returns true/false without changing flag.\r
   - 'Thread.interrupted()': static check for current thread + CLEARS flag to false!\r
   - Calling 'Thread.interrupted()' twice in a row returns false second time.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"What is the critical difference between the instance method 'thread.isInterrupted()' and the static method 'Thread.interrupted()'?",shortAnswer:"'thread.isInterrupted()' is an instance method that queries the target thread's interrupt status and returns a boolean WITHOUT modifying or clearing the flag. In contrast, 'Thread.interrupted()' is a static method that queries the CURRENT thread's interrupt status AND automatically CLEARS the interrupt status flag (resetting it to 'false'). Calling 'Thread.interrupted()' twice consecutively will return 'false' on the second call.",explanation:"Classic Java certification and interview trap.",hint:"isInterrupted() only reads the flag; static Thread.interrupted() reads AND clears the flag.",level:"Intermediate",codeExample:"t.isInterrupted(); // Non-clearing check | Thread.interrupted(); // Checks AND clears flag!"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_002 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Interrupt Triad API"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Interrupt API: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"interrupt()"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"isInterrupted()"})," & static ",e.jsx("code",{className:"text-amber-400 font-mono",children:"Thread.interrupted()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Dissect the 3-method cancellation suite: understanding signal dispatching (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"t.interrupt()"}),"), non-clearing status inspection (",e.jsx("code",{className:"text-sky-300 font-mono",children:"t.isInterrupted()"}),"), and static flag-clearing queries (",e.jsx("code",{className:"text-amber-300 font-mono",children:"Thread.interrupted()"}),")."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:d,title:"ThreadInterruptTriadMethodsDemo.java",highlightLines:[7,10,19,20,21,31,32,35,36,42,43,44]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Interrupt Triad FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:c,title:"Module 008_002 Topic 6: The 3 Interrupt Methods",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_002_topic6_interrupt_triad_methods_note.txt"})}),e.jsx(a,{note:"Be careful with static 'Thread.interrupted()'! It checks the flag AND resets it back to false! If you just want to check the flag without changing it, use the instance method 'thread.isInterrupted()' instead! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 008_002: Thread Control & Daemon Threads\r
 * Topic 7: Writing Interrupt-Responsive Loops: while (!Thread.currentThread().isInterrupted())\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class InterruptResponsiveLoopsDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: WRITING INTERRUPT-RESPONSIVE LOOPS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Thread taxEngine = new Thread(() -> {\r
            long invoiceCount = 0;\r
            System.out.println(">>> 1. Tax Engine loop started (Processing infinite invoices)...");\r
\r
            // CANONICAL INTERRUPT-RESPONSIVE LOOP PATTERN:\r
            while (!Thread.currentThread().isInterrupted()) {\r
                invoiceCount++;\r
                // Simulating CPU work\r
                if (invoiceCount % 100_000_000 == 0) {\r
                    System.out.printf("  [Tax Engine] Processed %,d invoices...%n", invoiceCount);\r
                }\r
\r
                // Handling potential blocking operations cleanly inside the loop:\r
                try {\r
                    if (invoiceCount % 200_000_000 == 0) {\r
                        Thread.sleep(10); // Small pause\r
                    }\r
                } catch (InterruptedException e) {\r
                    System.out.println("  [Tax Engine] Caught InterruptedException during pause! Cleaning up buffer...");\r
                    Thread.currentThread().interrupt(); // Restore flag so while-condition exits immediately!\r
                }\r
            }\r
\r
            // CLEANUP PHASE AFTER LOOP EXITS:\r
            System.out.printf("\\n>>> 2. [Tax Engine] Gracefully shut down after %,d invoices! Closed DB sockets.%n", invoiceCount);\r
        }, "Tax-Engine-Worker");\r
\r
        taxEngine.start();\r
        Thread.sleep(200); // Let taxEngine process invoices\r
\r
        System.out.println("\\n>>> Main Thread issuing polite shutdown request via taxEngine.interrupt()...");\r
        taxEngine.interrupt();\r
\r
        taxEngine.join();\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,m=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_002: Thread Control & Daemon Threads\r
Topic 7: Interrupt-Responsive Loops\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. INTERRUPT-RESPONSIVE LOOPS:\r
   - Loop condition: 'while (!Thread.currentThread().isInterrupted())'.\r
   - Catch 'InterruptedException' → call 'Thread.currentThread().interrupt()'.\r
   - Loop terminates cleanly and executes 'finally' / cleanup logic.\r
   - Allows safe release of files, sockets, and DB connections.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"What is the canonical coding pattern for writing a background loop that responds gracefully to cancellation requests?",shortAnswer:"The canonical pattern uses 'while (!Thread.currentThread().isInterrupted()) { ... }'. Inside the loop, any blocking methods (like 'Thread.sleep()') that catch 'InterruptedException' must call 'Thread.currentThread().interrupt()' in the catch block to re-assert the interrupt status. When interrupted, the while loop's condition evaluates to 'false', allowing the thread to exit the loop and execute final resource cleanup code gracefully.",explanation:"Standard design pattern from Effective Java and Java Concurrency in Practice.",hint:"Check !isInterrupted() in while loop header and restore interrupt status if catching InterruptedException.",level:"Intermediate",codeExample:"while (!Thread.currentThread().isInterrupted()) { doWork(); }"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_002 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Responsive Loops"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Writing Interrupt-Responsive Loops: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"while (!Thread.currentThread().isInterrupted())"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Construct production-grade worker loops: implementing the canonical ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"!isInterrupted()"})," loop header, handling blocking pauses, and executing clean resource shutdowns."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"InterruptResponsiveLoopsDemo.java",highlightLines:[7,10,18,19,29,30,36,37,43,44]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Responsive Loops FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:m,title:"Module 008_002 Topic 7: Interrupt-Responsive Loops",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_002_topic7_interrupt_responsive_loops_note.txt"})}),e.jsx(a,{note:"Whenever you write an infinite background loop, always make it interrupt-responsive: 'while(!Thread.currentThread().isInterrupted())'! That way, when the user clicks 'Cancel' or the server shuts down, your thread exits cleanly without hanging! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 008_002: Thread Control & Daemon Threads\r
 * Topic 8: User Threads vs Daemon Threads Overview: Foreground vs Background Roles\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class UserVsDaemonThreadsOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: USER THREADS vs DAEMON THREADS OVERVIEW - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Thread mainThread = Thread.currentThread();\r
        System.out.println(">>> 1. Main Thread Identity:");\r
        System.out.println("  Name      : " + mainThread.getName());\r
        System.out.println("  Is Daemon : " + mainThread.isDaemon() + " (Main is a USER thread!)");\r
\r
        System.out.println("\\n>>> 2. USER THREADS vs DAEMON THREADS COMPARISON:");\r
        System.out.println("+-------------------+-----------------------------------+-----------------------------------+");\r
        System.out.println("| Feature           | User Thread (Non-Daemon / Default)| Daemon Thread (Service Provider)  |");\r
        System.out.println("+-------------------+-----------------------------------+-----------------------------------+");\r
        System.out.println("| Purpose           | Core business logic tasks         | Background auxiliary services     |");\r
        System.out.println("| JVM Exit Rule     | JVM REMAINS ALIVE as long as any  | JVM KILLS DAEMONS INSTANTLY when  |");\r
        System.out.println("|                   | single User thread is running!    | all User threads finish!          |");\r
        System.out.println("| Default Status    | Inherited from parent (User)      | Set explicitly via setDaemon(true)|");\r
        System.out.println("| Examples          | Main thread, REST API request,    | JVM Garbage Collector, Finalizer, |");\r
        System.out.println("|                   | Payment processing, PDF generator | Memory monitor, JIT compiler      |");\r
        System.out.println("+-------------------+-----------------------------------+-----------------------------------+");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_002: Thread Control & Daemon Threads\r
Topic 8: User vs Daemon Threads\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. USER vs DAEMON THREADS:\r
   - User Threads: Core business logic; JVM stays alive until all User threads finish.\r
   - Daemon Threads: Background helpers (GC, health monitor); JVM kills them when User threads die.\r
   - Method: 'thread.setDaemon(true)'.\r
   - 'isDaemon()' queries daemon status.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,f=[{question:"What is the primary difference between a 'User Thread' and a 'Daemon Thread' regarding JVM process termination?",shortAnswer:"A 'User Thread' is a high-priority foreground thread executing core application business logic; the JVM will keep running and will NOT shut down as long as at least ONE User thread is active. A 'Daemon Thread' is a low-priority background service provider (like the Garbage Collector); when all User threads complete their execution, the JVM terminates immediately and abruptly abandons all running Daemon threads without executing their 'finally' blocks.",explanation:"Fundamental JVM lifecycle rule in Java.",hint:"JVM stays alive as long as 1 User thread is alive; JVM exits immediately when all User threads finish, killing all daemons.",level:"Beginner",codeExample:"thread.setDaemon(true); // Marks thread as a background service daemon"}];function b(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_002 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"User vs Daemon"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"User Threads"})," vs ",e.jsx("code",{className:"text-purple-400 font-mono",children:"Daemon Threads"}),": Foreground vs Background Roles"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Classify execution priorities: understanding how the JVM process lifecycle is governed exclusively by active User threads while Daemon threads serve auxiliary background roles."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"UserVsDaemonThreadsOverviewDemo.java",highlightLines:[7,10,13,14,18,19,20,21,22,23]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"User vs Daemon FAQs",questions:f})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:y,title:"Module 008_002 Topic 8: User vs Daemon Threads",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_002_topic8_user_vs_daemon_threads_note.txt"})}),e.jsx(a,{note:"Think of User threads like customers at a restaurant—the restaurant stays open as long as there is 1 customer inside! Daemon threads are like the cleaning crew—the moment all customers leave, the owner shuts the lights off and locks the doors immediately! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:b},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 008_002: Thread Control & Daemon Threads\r
 * Topic 9: JVM Process Termination: Abrupt Shutdown of Running Daemon Threads\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class JvmTerminationAndDaemonShutdownDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: JVM TERMINATION & DAEMON SHUTDOWN - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Thread infiniteDaemon = new Thread(() -> {\r
            try {\r
                int tick = 0;\r
                while (true) {\r
                    tick++;\r
                    System.out.printf("  [Daemon Service] Background heartbeat tick #%d...%n", tick);\r
                    Thread.sleep(200);\r
                }\r
            } catch (InterruptedException ignored) {\r
            } finally {\r
                // CRITICAL WARNING: In real JVM exit, finally blocks in Daemons may NOT execute!\r
                System.out.println("  [Daemon Service] Finally block executed!");\r
            }\r
        }, "Heartbeat-Daemon");\r
\r
        // MARKING THREAD AS DAEMON:\r
        infiniteDaemon.setDaemon(true);\r
        infiniteDaemon.start();\r
\r
        System.out.println(">>> 1. Main (User Thread) running a short 600 ms workload...");\r
        Thread.sleep(600); // Main thread stays alive for 600 ms\r
\r
        System.out.println("\\n>>> 2. Main (The ONLY active User Thread) is now exiting!");\r
        System.out.println("  As soon as main exits, the JVM terminates immediately, killing the Heartbeat-Daemon mid-flight!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,k=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_002: Thread Control & Daemon Threads\r
Topic 9: JVM Termination & Daemon Shutdown\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. JVM TERMINATION RULE:\r
   - JVM exits when active User thread count reaches ZERO.\r
   - All Daemon threads are instantly killed mid-flight.\r
   - 'finally' blocks in Daemon threads do NOT run during JVM exit.\r
   - Never write database commits or file streams inside daemon threads.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,E=[{question:"Do 'finally' blocks in Daemon threads execute when the JVM terminates because all User threads have finished?",shortAnswer:"NO, they are NOT guaranteed to execute. When the last User thread finishes, the JVM halts immediately and abruptly aborts all running Daemon threads without unwinding their call stacks. Consequently, 'finally' blocks inside Daemon threads will NOT execute, and resources like open file streams or network sockets will not be flushed cleanly. Never perform critical I/O or database writes inside Daemon threads without explicit shutdown hooks.",explanation:"Core Java runtime specification regarding daemon threads and JVM termination.",hint:"Finally blocks in daemon threads do not execute upon JVM shutdown; avoid writing critical files in daemons.",level:"Intermediate",codeExample:"t.setDaemon(true); // Warning: finally block may NOT run when JVM exits!"}];function N(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_002 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Daemon Shutdown"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["JVM Process Termination: Abrupt Shutdown of Running ",e.jsx("code",{className:"text-rose-400 font-mono",children:"Daemon Threads"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Understand JVM shutdown boundaries: observing how the termination of the last active User thread triggers instantaneous process exit, abandoning daemon threads and bypassing ",e.jsx("code",{className:"text-amber-300 font-mono",children:"finally"})," blocks."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"JvmTerminationAndDaemonShutdownDemo.java",highlightLines:[7,10,16,17,26,27,30,31]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{title:"Daemon Shutdown FAQs",questions:E})}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{content:k,title:"Module 008_002 Topic 9: Daemon Shutdown",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_002_topic9_daemon_shutdown_note.txt"})}),e.jsx(a,{note:"Remember this for exams: When the last User thread finishes, the JVM kills all Daemon threads instantly! Their 'finally' blocks will NOT run! So never save important files or close database transactions inside a Daemon thread! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:N},Symbol.toStringTag,{value:"Module"}));export{I as T,A as a,j as b,C as c,R as d};
