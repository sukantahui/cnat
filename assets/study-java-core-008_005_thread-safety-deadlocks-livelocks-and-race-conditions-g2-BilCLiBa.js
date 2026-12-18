import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 008_005: Thread Safety & Deadlocks\r
 * Topic 10: Classic Concurrency Simulation: Dining Philosophers & Inverted Transfers\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class ClassicDiningPhilosophersDeadlockDemo {\r
\r
    // Simulating 5 chopsticks (locks) shared between 5 philosophers (threads):\r
    private static final Object[] CHOPSTICKS = new Object[5];\r
\r
    static {\r
        for (int i = 0; i < 5; i++) {\r
            CHOPSTICKS[i] = new Object();\r
        }\r
    }\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: DINING PHILOSOPHERS DEADLOCK SIMULATION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE CLASSIC DINING PHILOSOPHERS PROBLEM (Dijkstra, 1965):");\r
        System.out.println("  - 5 Philosophers sit around a circular table with 5 Chopsticks between them.");\r
        System.out.println("  - Each philosopher needs TWO chopsticks (Left and Right) to eat noodles.");\r
        System.out.println();\r
        System.out.println(">>> THE DEADLOCK HAZARD (INVERTED NAIVE ALGORITHM):");\r
        System.out.println("  1. Every philosopher sits down and simultaneously picks up their LEFT chopstick.");\r
        System.out.println("  2. Now, all 5 chopsticks are held by 5 philosophers.");\r
        System.out.println("  3. Every philosopher attempts to pick up their RIGHT chopstick.");\r
        System.out.println("  4. Every right chopstick is already held by their right neighbor!");\r
        System.out.println("  5. Result: COMPLETE CIRCULAR DEADLOCK! All 5 philosophers starve!");\r
        System.out.println();\r
        System.out.println(">>> THE SOLUTION (RESOURCE HIERARCHY / ASYMMETRY):");\r
        System.out.println("  - Number chopsticks 0 to 4.");\r
        System.out.println("  - Rule: EVERY philosopher MUST pick up the LOWER-NUMBERED chopstick first, then higher.");\r
        System.out.println("  - Philosopher 4 (between 4 and 0) will pick up chopstick 0 FIRST instead of 4, instantly breaking the cycle!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_005: Thread Safety & Deadlocks\r
Topic 10: Dining Philosophers Simulation\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DINING PHILOSOPHERS:\r
   - 5 philosophers need 2 chopsticks to eat.\r
   - Naive algorithm: All grab left chopstick → Deadlock!\r
   - Dijkstra's Solution: Resource Hierarchy (Global Ordering).\r
   - Always acquire smaller indexed chopstick first: 'min(left, right)'.\r
   - Breaks Circular Wait condition.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"Explain the Dining Philosophers Problem and how Dijkstra's resource hierarchy solution prevents deadlock.",shortAnswer:"The Dining Philosophers Problem models 5 philosophers at a circular table who require both left and right chopsticks to eat. If all philosophers pick up their left chopstick simultaneously, all 5 chopsticks are held, and each philosopher blocks waiting indefinitely for the right chopstick held by their neighbor (Circular Wait Deadlock). Dijkstra solved this by numbering chopsticks 0–4 and enforcing a 'Resource Hierarchy': philosophers must always pick up the lower-numbered chopstick first. The last philosopher (between 4 and 0) attempts to pick up chopstick 0 first (which is already held by philosopher 0), allowing philosopher 3 to acquire chopstick 4 and eat, breaking the cycle.",explanation:"Classic computer science problem formulated by Edsger Dijkstra in 1965.",hint:"Numbered chopsticks enforce lower-number-first acquisition, breaking the circular dependency.",level:"Intermediate",codeExample:"// Asymmetric order: int first = Math.min(left, right); int second = Math.max(left, right);"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_005 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Dining Philosophers"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Classic Concurrency Simulation: The ",e.jsx("code",{className:"text-purple-400 font-mono",children:"Dining Philosophers"})," Problem"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Simulate Dijkstra's classical dilemma: demonstrating circular chopstick starvation deadlocks and implementing asymmetric resource numbering to restore continuous dining progress."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"ClassicDiningPhilosophersDeadlockDemo.java",highlightLines:[7,10,13,14,19,20,26,27,28]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Dining Philosophers FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:s,title:"Module 008_005 Topic 10: Dining Philosophers Simulation",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_005_topic10_dining_philosophers_simulation_note.txt"})}),e.jsx(a,{note:"The Dining Philosophers is Dijkstra's timeless thought experiment that explains every multi-lock system on earth! If all 5 philosophers grab their left chopstick at the same second, everyone starves! The solution is simply numbering chopsticks and grabbing the smaller one first! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 008_005: Thread Safety & Deadlocks\r
 * Topic 11: Diagnosing Production Deadlocks: jcmd, jstack & JVM Diagnostic Tools\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.lang.management.ManagementFactory;\r
import java.lang.management.ThreadInfo;\r
import java.lang.management.ThreadMXBean;\r
\r
public class ProductionDeadlockDiagnosisDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: DIAGNOSING DEADLOCKS IN PRODUCTION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. PRODUCTION CLI COMMANDS TO CAPTURE THREAD DUMPS:");\r
        System.out.println("  Command A: 'jcmd <PID> Thread.print' (Recommended modern command since Java 8+)");\r
        System.out.println("  Command B: 'jstack -l <PID>' (Legacy JDK tool; '-l' includes lock info)");\r
        System.out.println("  Command C: 'kill -3 <PID>' (Linux signal sending dump to standard out)");\r
        System.out.println();\r
        System.out.println(">>> 2. PROGRAMMATIC DEADLOCK DETECTION VIA ThreadMXBean:");\r
        ThreadMXBean threadBean = ManagementFactory.getThreadMXBean();\r
        long[] deadlockedThreadIds = threadBean.findDeadlockedThreads();\r
\r
        if (deadlockedThreadIds == null || deadlockedThreadIds.length == 0) {\r
            System.out.println("  [ThreadMXBean Health Check] ✅ ZERO DEADLOCKS DETECTED in the JVM!");\r
        } else {\r
            System.out.printf("  [ThreadMXBean Alert] 🚨 FOUND %d DEADLOCKED THREADS!%n", deadlockedThreadIds.length);\r
            ThreadInfo[] infos = threadBean.getThreadInfo(deadlockedThreadIds);\r
            for (ThreadInfo info : infos) {\r
                System.out.println("    Thread: " + info.getThreadName() + " is BLOCKED on " + info.getLockName() + " held by " + info.getLockOwnerName());\r
            }\r
        }\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_005: Thread Safety & Deadlocks\r
Topic 11: Production Deadlock Diagnosis\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DEADLOCK DIAGNOSIS TOOLS:\r
   - Modern CLI: 'jcmd <PID> Thread.print'.\r
   - Classic CLI: 'jstack -l <PID>'.\r
   - GUI: VisualVM, JConsole.\r
   - Programmatic: 'ThreadMXBean.findDeadlockedThreads()'.\r
   - HotSpot JVM prints 'Found one Java-level deadlock' with full cycle stack traces.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"Which tools and programmatic APIs are used to detect and diagnose deadlocks on a live production JVM server?",shortAnswer:"1. 'CLI Diagnostic Tools': 'jcmd <PID> Thread.print' (preferred modern command) or 'jstack -l <PID>' captures a full JVM thread dump, where the HotSpot JVM automatically prints a dedicated 'Found one Java-level deadlock' summary section at the bottom. 2. 'GUI Profilers': VisualVM, JConsole, and IntelliJ Profiler highlight deadlocked threads in red. 3. 'Programmatic API': 'ManagementFactory.getThreadMXBean().findDeadlockedThreads()' queries the JVM MBean directly inside application health-check telemetry endpoints.",explanation:"Production DevOps and JVM troubleshooting toolkit.",hint:"jcmd Thread.print, jstack -l, and ManagementFactory.getThreadMXBean().findDeadlockedThreads().",level:"Intermediate",codeExample:"long[] deadlocks = ManagementFactory.getThreadMXBean().findDeadlockedThreads();"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_005 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Deadlock Diagnostics"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Diagnosing Deadlocks in Production: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"jcmd"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"jstack"})," & ",e.jsx("code",{className:"text-purple-400 font-mono",children:"ThreadMXBean"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master production telemetry: utilizing ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"jcmd"})," thread dump snapshots, VisualVM monitors, and ",e.jsx("code",{className:"text-purple-300 font-mono",children:"ThreadMXBean"})," programmatic health-check endpoints."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"ProductionDeadlockDiagnosisDemo.java",highlightLines:[7,10,13,14,15,20,21,23,24]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Deadlock Diagnostics FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 008_005 Topic 11: Production Deadlock Diagnosis",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_005_topic11_deadlock_diagnosis_note.txt"})}),e.jsx(a,{note:"When a production server suddenly stops processing requests and CPU drops to 0%, the first command you run in terminal is 'jcmd <PID> Thread.print'! Scroll straight to the bottom of the dump to find the exact lines causing the deadlock! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 008_005: Thread Safety & Deadlocks\r
 * Topic 12: Analyzing Thread Dump Stack Traces: Decoding BLOCKED States & Deadlock Blocks\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class ThreadDumpAnalysisDecoderDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: DECODING THREAD DUMP STACK TRACES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> ANATOMY OF A DEADLOCK IN A REAL JVM THREAD DUMP (jstack output):");\r
        System.out.println();\r
        System.out.println(""Thread-Swadeep" #12 prio=5 os_prio=0 tid=0x00007f nid=0x1a03 waiting for monitor entry");\r
        System.out.println("   java.lang.Thread.State: BLOCKED (on object monitor)");\r
        System.out.println("        at com.coderaccotax.Bank.transfer(Bank.java:45)");\r
        System.out.println("        - waiting to lock <0x0000000715b1a450> (a com.coderaccotax.Account)");\r
        System.out.println("        - locked <0x0000000715b1a440> (a com.coderaccotax.Account)");\r
        System.out.println();\r
        System.out.println(""Thread-Tuhina" #13 prio=5 os_prio=0 tid=0x00007e nid=0x1a04 waiting for monitor entry");\r
        System.out.println("   java.lang.Thread.State: BLOCKED (on object monitor)");\r
        System.out.println("        at com.coderaccotax.Bank.transfer(Bank.java:45)");\r
        System.out.println("        - waiting to lock <0x0000000715b1a440> (a com.coderaccotax.Account)");\r
        System.out.println("        - locked <0x0000000715b1a450> (a com.coderaccotax.Account)");\r
        System.out.println();\r
        System.out.println("==========================================================================");\r
        System.out.println("Found 1 deadlock.");\r
        System.out.println("==========================================================================");\r
\r
        System.out.println("\\n>>> HOW TO READ THE THREAD DUMP:");\r
        System.out.println("  1. Locate the 'BLOCKED' threads waiting for monitor entry.");\r
        System.out.println("  2. Match the memory addresses in hex ('0x0000000715b1a450').");\r
        System.out.println("  3. Notice: Swadeep holds ...a440 waiting for ...a450.");\r
        System.out.println("  4. Notice: Tuhina holds ...a450 waiting for ...a440.");\r
        System.out.println("  5. Line 45 in Bank.java is the exact source code culprit!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,m=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_005: Thread Safety & Deadlocks\r
Topic 12: Decoding Thread Dumps\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. DECODING THREAD DUMPS:\r
   - Search for 'BLOCKED (on object monitor)'.\r
   - Cross-reference hex addresses:\r
     * Thread 1: locked <0xA>, waiting to lock <0xB>.\r
     * Thread 2: locked <0xB>, waiting to lock <0xA>.\r
   - Check line numbers at top of stack trace.\r
   - HotSpot JVM prints 'Found 1 deadlock' at the very bottom.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"How do you trace a circular deadlock by inspecting a JVM thread dump stack trace?",shortAnswer:"1. Locate threads in the 'BLOCKED (on object monitor)' state. 2. For each thread, examine the '- locked <0xHEX>' and '- waiting to lock <0xHEX>' memory address lines. 3. Trace the circular ownership: verify if Thread 1 locked Address A and is waiting to lock Address B, while Thread 2 locked Address B and is waiting to lock Address A. 4. Scroll to the bottom where HotSpot prints the automatic 'Found 1 deadlock' summary listing the exact Java file and line numbers where the lock invocations occurred.",explanation:"Production JVM troubleshooting and thread dump forensics.",hint:"Match the - locked <0xHEX> and - waiting to lock <0xHEX> addresses across BLOCKED threads.",level:"Intermediate",codeExample:"BLOCKED: - waiting to lock <0xABC> held by Thread-2; Thread-2: - waiting to lock <0xXYZ> held by Thread-1"}];function k(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_005 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Thread Dump Forensics"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Analyzing Thread Dumps: Decoding ",e.jsx("code",{className:"text-rose-400 font-mono",children:"BLOCKED"})," States & Deadlock Cycles"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Master production forensic analysis: dissecting JVM thread dump stack traces, cross-referencing monitor hex addresses, and locating exact source code lock lines."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"ThreadDumpAnalysisDecoderDemo.java",highlightLines:[7,10,15,16,17,21,22,23,31,32]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Thread Dump Forensics FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:m,title:"Module 008_005 Topic 12: Thread Dump Forensics",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_005_topic12_thread_dump_forensics_note.txt"})}),e.jsx(a,{note:"Thread dumps look intimidating at first with all those hex addresses, but all you need to do is match the '<0x...>' numbers between the two BLOCKED threads! Once you match the addresses, the stack trace points straight to the culprit line in your code! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:k},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 008_005: Thread Safety & Deadlocks\r
 * Topic 13: Livelock: Continuous State Mutation & Excessive Politeness without Progress\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class LivelockPolitePedestriansDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: LIVELOCK (ACTIVE STATE FLIPPING WITHOUT PROGRESS) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> DEADLOCK vs LIVELOCK COMPARISON:");\r
        System.out.println("+-------------------+-----------------------------------+-----------------------------------+");\r
        System.out.println("| Feature           | Deadlock                          | Livelock                          |");\r
        System.out.println("+-------------------+-----------------------------------+-----------------------------------+");\r
        System.out.println("| Thread State      | BLOCKED / WAITING (Sleeping)      | RUNNABLE (Actively running CPU!)  |");\r
        System.out.println("| CPU Usage         | 0% CPU Utilization                | 100% CPU Core Spikes (High Burn)  |");\r
        System.out.println("| Behavior          | Frozen in place, doing nothing    | Continuously acting and reacting  |");\r
        System.out.println("| Forward Progress  | ZERO                              | ZERO                              |");\r
        System.out.println("+-------------------+-----------------------------------+-----------------------------------+");\r
        System.out.println();\r
        System.out.println(">>> THE REAL-WORLD ANALOGY (POLITE PEDESTRIANS IN A NARROW HALLWAY):");\r
        System.out.println("  - Swadeep and Tuhina walk toward each other in a narrow hallway in Barrackpore.");\r
        System.out.println("  - Swadeep steps to the left to let Tuhina pass. At the same second, Tuhina steps to her right!");\r
        System.out.println("  - They block each other again!");\r
        System.out.println("  - Swadeep steps to the right. Tuhina steps to her left!");\r
        System.out.println("  - They repeat this dance indefinitely: Both are moving actively (100% CPU), but neither can walk forward!");\r
        System.out.println();\r
        System.out.println(">>> HOW TO SOLVE / PREVENT LIVELOCK:");\r
        System.out.println("  - Introduce RANDOMIZED BACK-OFF JITTER (e.g. Ethernet CSMA/CD exponential back-off).");\r
        System.out.println("  - When contention is detected, threads wait for a random duration (e.g. 10ms–50ms) before retrying, breaking the synchronized lockstep!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,y=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_005: Thread Safety & Deadlocks\r
Topic 13: Livelock Mechanics\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LIVELOCK:\r
   - Threads actively change states in lockstep without progress.\r
   - RUNNABLE state (100% CPU burn, unlike Deadlock's 0%).\r
   - Analogy: Two polite people dodging back and forth in a hallway.\r
   - Solution: Randomized Back-Off Jitter before retrying.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,S=[{question:"What is a 'Livelock' in multi-threading, how does it differ from a Deadlock, and how is it resolved?",shortAnswer:"A 'Livelock' occurs when two or more threads continuously change their state in active response to each other without making any forward progress on their actual business tasks. Unlike Deadlock (where threads are BLOCKED with 0% CPU usage), in Livelock threads remain RUNNABLE and actively burn 100% CPU cycles spinning in polite retry loops. Livelock is resolved by introducing 'Randomized Back-off Jitter' (e.g. 'Thread.sleep(random(10, 50))'), which breaks the deterministic lockstep resonance between competing threads.",explanation:"Classic concurrency anomaly and mitigation via randomized exponential backoff.",hint:"Threads actively change state with 100% CPU burn but make no forward progress; solved by randomized back-off jitter.",level:"Intermediate",codeExample:"Thread.sleep((long)(Math.random() * 50)); // Randomized back-off breaks livelock"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_005 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-semibold rounded-full",children:"Livelock Anomaly"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-amber-400 font-mono",children:"Livelock"}),": Active State Mutation & Excessive Politeness Without Progress"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Contrast dynamic concurrency stalls: distinguishing 100% CPU burn in ",e.jsx("code",{className:"text-amber-300 font-mono",children:"Livelock"})," retry resonance from zero-CPU ",e.jsx("code",{className:"text-rose-300 font-mono",children:"Deadlock"})," freezes, and applying randomized back-off jitter."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"LivelockPolitePedestriansDemo.java",highlightLines:[7,10,13,14,15,16,17,26,27]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Livelock FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:y,title:"Module 008_005 Topic 13: Livelock Mechanics",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_005_topic13_livelock_mechanics_note.txt"})}),e.jsx(a,{note:"In Deadlock, two threads are frozen asleep (0% CPU). In Livelock, two threads are running around frantically politely trying to let the other go first (100% CPU), but neither makes progress! Add a random delay before retrying, and the livelock vanishes! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 008_005: Thread Safety & Deadlocks\r
 * Topic 14: Thread Starvation & Fair Locks: Guaranteeing FIFO Acquisition (Capstone)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.locks.Lock;\r
import java.util.concurrent.locks.ReentrantLock;\r
\r
public class ThreadStarvationAndFairLocksCapstoneDemo {\r
\r
    // 1. FAIR LOCK (Enforces strict FIFO queue ordering to eliminate starvation):\r
    private static final Lock FAIR_LOCK = new ReentrantLock(true); // 'true' = Fair FIFO Lock!\r
\r
    public static void accessResource(String threadName) {\r
        FAIR_LOCK.lock();\r
        try {\r
            System.out.printf("[%s] Acquired fair lock! Executing audit task...%n", threadName);\r
            Thread.sleep(100);\r
        } catch (InterruptedException ignored) {\r
        } finally {\r
            FAIR_LOCK.unlock();\r
            System.out.printf("[%s] Released fair lock.%n", threadName);\r
        }\r
    }\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: THREAD STARVATION & FAIR LOCKS CAPSTONE - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. WHAT IS THREAD STARVATION?");\r
        System.out.println("  - Starvation occurs when a runnable thread is perpetually denied CPU time-slices or lock acquisition");\r
        System.out.println("    because greedy, higher-priority threads monopolize the shared resource.");\r
        System.out.println();\r
        System.out.println(">>> 2. NON-FAIR (BARGING) vs FAIR (FIFO) LOCKS:");\r
        System.out.println("  - Default 'synchronized' & 'new ReentrantLock()' are NON-FAIR (allow barging for higher throughput).");\r
        System.out.println("  - 'new ReentrantLock(true)' creates a FAIR Lock: guarantees longest-waiting thread gets lock next (0% Starvation)!");\r
\r
        Thread t1 = new Thread(() -> accessResource("Student-Swadeep"), "T1");\r
        Thread t2 = new Thread(() -> accessResource("Student-Tuhina"), "T2");\r
        Thread t3 = new Thread(() -> accessResource("Student-Abhronila"), "T3");\r
\r
        t1.start();\r
        t2.start();\r
        t3.start();\r
\r
        t1.join();\r
        t2.join();\r
        t3.join();\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" 🎉 MODULE 008_005 THREAD SAFETY & DEADLOCKS 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,f=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_005: Thread Safety & Deadlocks\r
Topic 14: Starvation & Fair Locks Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODULE 008_005 GRAND SUMMARY:\r
   - Thread Safety: Behaves correctly without external synchronization (Goetz).\r
   - Race Categories: Read-Modify-Write (lost updates) & Check-Then-Act (stale check).\r
   - Deadlock: 2+ threads permanently blocked waiting on each other's locks.\r
   - 4 Coffman Conditions: Mutex, Hold & Wait, No Preemption, Circular Wait.\r
   - Prevention: Enforce Global Lock Ordering to break Circular Wait.\r
   - Resilience: 'tryLock(timeout)' with voluntary release to break No Preemption.\r
   - Dining Philosophers: Dijkstra's resource hierarchy breaks chopstick deadlock.\r
   - Diagnosis: 'jcmd Thread.print', 'jstack -l', and 'ThreadMXBean'.\r
   - Livelock: 100% CPU active retry loop; solved by randomized back-off jitter.\r
   - Starvation: Solved by FIFO Fair Locks ('new ReentrantLock(true)').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,D=[{question:"What is 'Thread Starvation' and how does 'new ReentrantLock(true)' prevent starvation in high-contention environments?",shortAnswer:"'Thread Starvation' is a condition where a ready-to-run thread is perpetually denied access to shared resources, locks, or CPU cores because other 'greedy' or higher-priority threads repeatedly jump the queue (barging). Default Java 'synchronized' blocks and non-fair locks permit lock barging to maximize raw multi-core throughput. 'new ReentrantLock(true)' instantiates a 'Fair Lock' that enforces strict FIFO (First-In, First-Out) queuing: the thread that has been waiting the longest in the queue is guaranteed to acquire the lock next, eliminating starvation.",explanation:"Grand architectural capstone of Module 008_005.",hint:"Starvation occurs when greedy threads jump the lock queue; new ReentrantLock(true) enforces strict FIFO lock ordering.",level:"Advanced",codeExample:"Lock fairLock = new ReentrantLock(true); // Guarantees FIFO fair lock acquisition"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_005 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Starvation Capstone"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Thread Starvation & ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Fair ReentrantLocks"}),": Guaranteeing FIFO Order (Capstone)"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Synthesize concurrency safety architectures: evaluating barging throughput versus FIFO fairness, preventing resource starvation with ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"new ReentrantLock(true)"}),", and mastering complete deadlock defense."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"ThreadStarvationAndFairLocksCapstoneDemo.java",highlightLines:[7,10,14,15,20,21,33,34,35]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Starvation Capstone FAQs",questions:D})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:f,title:"Module 008_005 Topic 14: Starvation Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_005_topic14_starvation_capstone_note.txt"})}),e.jsx(a,{note:"Congratulations on completing Module 008_005! You have mastered the entire science of thread safety, race conditions, the 4 Coffman deadlock conditions, jstack dump diagnostics, livelock jitter, and fair FIFO locking! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{E as T,O as a,w as b,I as c,N as d};
