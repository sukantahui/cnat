import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as r}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 008_005: Thread Safety & Deadlocks\r
 * Topic 0: What Constitutes Thread Safety: Invariant Preservation & Specifications\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
// 1. AN IMMUTABLE CLASS IS INHERENTLY THREAD-SAFE (Zero Synchronization Needed!):\r
final class StudentRegistrationBadge {\r
    private final String studentName;\r
    private final String centerLocation;\r
    private final long timestamp;\r
\r
    public StudentRegistrationBadge(String studentName, String centerLocation) {\r
        this.studentName = studentName;\r
        this.centerLocation = centerLocation;\r
        this.timestamp = System.currentTimeMillis();\r
    }\r
\r
    public String getStudentName() { return studentName; }\r
    public String getCenterLocation() { return centerLocation; }\r
    public long getTimestamp() { return timestamp; }\r
\r
    @Override\r
    public String toString() {\r
        return String.format("Badge[%s @ %s, Time: %d]", studentName, centerLocation, timestamp);\r
    }\r
}\r
\r
public class ThreadSafetyDefinitionDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: WHAT CONSTITUTES THREAD SAFETY - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE CANONICAL DEFINITION OF THREAD SAFETY (Brian Goetz):");\r
        System.out.println("  'A class is thread-safe if it behaves correctly when accessed from multiple");\r
        System.out.println("   threads, regardless of the scheduling or interleaving of the execution of");\r
        System.out.println("   those threads by the runtime environment, and with NO additional synchronization");\r
        System.out.println("   or other coordination on the part of the calling code.'");\r
        System.out.println();\r
        System.out.println(">>> THE 3 GOLDEN PATHWAYS TO THREAD SAFETY:");\r
        System.out.println("  1. Immutability           : Make state final & unmodifiable (e.g. StudentRegistrationBadge, String).");\r
        System.out.println("  2. Thread Confinement     : Never share state across threads (e.g. Local variables, ThreadLocal).");\r
        System.out.println("  3. Synchronized Mutation  : Guard shared mutable state with Locks or Atomic CAS classes.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_005: Thread Safety & Deadlocks\r
Topic 0: What Constitutes Thread Safety\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THREAD SAFETY DEFINITION:\r
   - Behaves correctly under any thread interleaving.\r
   - Caller needs NO extra synchronization.\r
   - Preserves state invariants at all times.\r
   - 3 Pathways:\r
     1. Immutability (final fields, read-only).\r
     2. Thread Confinement (ThreadLocal, stack variables).\r
     3. Synchronized Mutation (Locks, AtomicInteger).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"How does Brian Goetz (author of Java Concurrency in Practice) formally define 'Thread Safety'?",shortAnswer:"A class is thread-safe if it behaves correctly when accessed from multiple threads simultaneously, regardless of how the runtime environment schedules or interleaves those threads, and requiring NO additional synchronization or coordination by the calling client code. Furthermore, a thread-safe class preserves its internal state invariants under all concurrent execution paths.",explanation:"Standard industry-wide definition of Thread Safety.",hint:"Behaves correctly across multi-threaded interleaving without requiring external synchronization by callers.",level:"Beginner",codeExample:"final class ImmutableBadge { private final String name; ... } // 100% thread-safe by design"}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_005 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Thread Safety"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["What Constitutes ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"Thread Safety"}),": Invariant Preservation & Contracts"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Establish formal concurrency criteria: exploring Brian Goetz's canonical definition of thread safety, state invariant contracts, and the 3 architectural pathways to safety."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"ThreadSafetyDefinitionDemo.java",highlightLines:[7,10,15,16,28,29,34,35,36,37]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Thread Safety FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:s,title:"Module 008_005 Topic 0: What Constitutes Thread Safety",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_005_topic0_thread_safety_definition_note.txt"})}),e.jsx(r,{note:"A class is truly thread-safe when callers don't have to worry about synchronization at all! The simplest way to make any class thread-safe is to make all its fields final and immutable! If state cannot change, race conditions are mathematically impossible! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 008_005: Thread Safety & Deadlocks\r
 * Topic 1: The Two Taxonomies of Race Conditions: Read-Modify-Write & Check-Then-Act\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class RaceConditionCategoriesTaxonomyDemo {\r
\r
    // 1. Category 1: Read-Modify-Write Shared Variable:\r
    private static int studentCounter = 0;\r
\r
    // 2. Category 2: Check-Then-Act Lazy Singleton Target:\r
    private static Object lazySingletonInstance = null;\r
\r
    // VULNERABLE CHECK-THEN-ACT METHOD:\r
    public static Object getLazyInstance(String threadName) {\r
        // CHECK:\r
        if (lazySingletonInstance == null) {\r
            System.out.printf("[%s] Checked instance == null (TRUE). Creating new instance...%n", threadName);\r
            try { Thread.sleep(50); } catch (InterruptedException ignored) {} // Delay\r
            // ACT:\r
            lazySingletonInstance = new Object(); // Multiple instances created! (Breaks Singleton Invariant!)\r
        }\r
        return lazySingletonInstance;\r
    }\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: CATEGORIES OF RACE CONDITIONS - BARRACKPORE ACADEMY");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. DEMONSTRATING CHECK-THEN-ACT HAZARD (Lazy Initialization):");\r
        Thread t1 = new Thread(() -> getLazyInstance("Thread-Swadeep"), "T1");\r
        Thread t2 = new Thread(() -> getLazyInstance("Thread-Tuhina"), "T2");\r
\r
        t1.start();\r
        t2.start();\r
\r
        t1.join();\r
        t2.join();\r
\r
        System.out.println("\\n>>> THE 2 MAIN TAXONOMIES OF RACE CONDITIONS:");\r
        System.out.println("+-----------------------+---------------------------------------+-----------------------------------+");\r
        System.out.println("| Category              | Classic Scenario                      | Solution                          |");\r
        System.out.println("+-----------------------+---------------------------------------+-----------------------------------+");\r
        System.out.println("| 1. Read-Modify-Write  | count++, balance += x, i--            | AtomicInteger, synchronized block |");\r
        System.out.println("| 2. Check-Then-Act     | if(obj==null) create(); if(bal>=x) pay| Double-Checked Locking / Mutex    |");\r
        System.out.println("+-----------------------+---------------------------------------+-----------------------------------+");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_005: Thread Safety & Deadlocks\r
Topic 1: Categories of Race Conditions\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. RACE CONDITION CATEGORIES:\r
   - 1. Read-Modify-Write:\r
     * Next state depends on current state ('count++').\r
     * Causes lost updates.\r
     * Fix: AtomicInteger, synchronized.\r
   - 2. Check-Then-Act:\r
     * Action depends on observed condition.\r
     * Stale check creates duplicate singletons or overdrawn balances.\r
     * Fix: Synchronized blocks, Double-Checked Locking with volatile.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"Compare the two primary categories of Race Conditions: 'Read-Modify-Write' vs 'Check-Then-Act'.",shortAnswer:"1. 'Read-Modify-Write': Occurs when the next state of a variable depends on its previous state (e.g. 'counter++' or 'balance += amount'). Multiple threads read the same stale value, calculate their updates in local registers, and write back, overwriting and losing each other's increments. 2. 'Check-Then-Act': Occurs when a thread verifies a condition (e.g. 'if (instance == null)' or 'if (map.containsKey(key))'), but before it can perform the subsequent action, another thread interleaves and mutates the state, rendering the verified condition invalid.",explanation:"Comprehensive taxonomy of race conditions in computer science.",hint:"Read-Modify-Write causes lost updates (count++); Check-Then-Act causes actions on stale conditions (lazy singleton).",level:"Intermediate",codeExample:"// RMW: count++; | CTA: if (instance == null) instance = new Helper();"}];function m(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_005 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Race Taxonomies"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Categories of Race Conditions: ",e.jsx("code",{className:"text-rose-400 font-mono",children:"Read-Modify-Write"})," & ",e.jsx("code",{className:"text-amber-400 font-mono",children:"Check-Then-Act"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Classify concurrency hazards: contrasting lost update anomalies in ",e.jsx("code",{className:"text-rose-300 font-mono",children:"Read-Modify-Write"})," counters with stale verification bugs in ",e.jsx("code",{className:"text-amber-300 font-mono",children:"Check-Then-Act"})," lazy initializations."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"RaceConditionCategoriesTaxonomyDemo.java",highlightLines:[7,10,16,17,21,22,30,31,38,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Race Categories FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 008_005 Topic 1: Categories of Race Conditions",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_005_topic1_race_condition_categories_note.txt"})}),e.jsx(r,{note:"Almost all concurrency bugs fall into one of these two buckets: Either you are updating a number without locking (Read-Modify-Write), or you are checking if something is null before creating it (Check-Then-Act)! Master both and you master concurrency! — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:m},Symbol.toStringTag,{value:"Module"})),h=`/**\r
 * Java Core Tutorial - Module 008_005: Thread Safety & Deadlocks\r
 * Topic 2: What is a Deadlock: Two Threads Permanently Blocked Waiting for Each Other\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class DeadlockDefinitionConceptDemo {\r
\r
    private static final Object LOCK_BARRACKPORE = new Object();\r
    private static final Object LOCK_NAIHATI = new Object();\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: WHAT IS A DEADLOCK (CONCEPT & ANATOMY) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE CLASSICAL DEFINITION OF DEADLOCK:");\r
        System.out.println("  'A Deadlock is a situation where two or more threads are blocked forever,");\r
        System.out.println("   each waiting for a resource/lock that is held by another thread in the group.'");\r
        System.out.println();\r
        System.out.println(">>> THE DEADLOCK SCENARIO (SWADEEP vs TUHINA):");\r
        System.out.println("  1. Swadeep's Thread acquires LOCK_BARRACKPORE, then attempts to acquire LOCK_NAIHATI.");\r
        System.out.println("  2. Tuhina's Thread acquires LOCK_NAIHATI, then attempts to acquire LOCK_BARRACKPORE.");\r
        System.out.println("  3. Swadeep is holding Barrackpore waiting for Naihati.");\r
        System.out.println("  4. Tuhina is holding Naihati waiting for Barrackpore.");\r
        System.out.println("  5. Result: NEITHER THREAD CAN PROCEED! The JVM process freezes permanently in a mutual embrace!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,p=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_005: Thread Safety & Deadlocks\r
Topic 2: What is a Deadlock\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHAT IS DEADLOCK:\r
   - Circular dependency where 2+ threads wait forever on locks held by each other.\r
   - Deadlocked threads enter 'BLOCKED' state.\r
   - CPU usage drops to 0%, but application freezes completely.\r
   - JVM cannot resolve deadlocks automatically; process must be diagnosed or restarted.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,x=[{question:"What is a 'Deadlock' in Java multi-threading and what state do deadlocked threads enter?",shortAnswer:"A 'Deadlock' is a permanent concurrency freeze where two or more threads are blocked indefinitely because each thread holds a lock that another thread needs, while simultaneously waiting to acquire a lock held by that other thread. Deadlocked threads enter the 'BLOCKED' state (when waiting on synchronized monitor locks) or 'WAITING' state and can never make forward progress on their own without external process termination.",explanation:"Fundamental deadlock definition in operating systems and JVM concurrency.",hint:"Permanent freeze where Thread A holds Lock 1 waiting for Lock 2, while Thread B holds Lock 2 waiting for Lock 1.",level:"Beginner",codeExample:"// Thread 1: Lock A → Lock B | Thread 2: Lock B → Lock A => Deadlock!"}];function y(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_005 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Deadlock Concept"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["What is a ",e.jsx("code",{className:"text-rose-400 font-mono",children:"Deadlock"}),": Anatomy of Circular Mutual Lock Blockages"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Uncover the deadly embrace: understanding how inverted lock acquisition orders cause multiple threads to enter permanent ",e.jsx("code",{className:"text-rose-300 font-mono",children:"BLOCKED"})," state dependencies."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:h,title:"DeadlockDefinitionConceptDemo.java",highlightLines:[7,10,13,14,18,19,23,24,25]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Deadlock Concept FAQs",questions:x})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:p,title:"Module 008_005 Topic 2: What is a Deadlock",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_005_topic2_deadlock_concept_note.txt"})}),e.jsx(r,{note:"Deadlock is like two stubborn people meeting in a narrow doorway: person A refuses to step back until person B steps back, and person B refuses to step back until person A steps back! Both stand frozen forever! — Sukanta Hui"})]})}const j=Object.freeze(Object.defineProperty({__proto__:null,default:y},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 008_005: Thread Safety & Deadlocks\r
 * Topic 3: The 4 Coffman Conditions: Mathematical Blueprint for Deadlock Formation\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class FourCoffmanConditionsOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: THE 4 COFFMAN CONDITIONS FOR DEADLOCK - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 4 COFFMAN CONDITIONS (Edward G. Coffman Jr., 1971):");\r
        System.out.println("  - A deadlock CANNOT occur unless ALL FOUR of the following conditions hold simultaneously!");\r
        System.out.println("  - If you break even ONE of these four conditions, deadlocks become mathematically IMPOSSIBLE!");\r
        System.out.println();\r
        System.out.println("+----+-----------------------+---------------------------------------------------------------+");\r
        System.out.println("| #  | Condition Name        | Description in Java Concurrency                               |");\r
        System.out.println("+----+-----------------------+---------------------------------------------------------------+");\r
        System.out.println("| 1. | Mutual Exclusion      | At least one resource (lock) is held in a non-shareable mode. |");\r
        System.out.println("| 2. | Hold and Wait         | A thread holds >= 1 lock while waiting to acquire another lock.|");\r
        System.out.println("| 3. | No Preemption         | Locks cannot be stolen or forcibly taken away from a thread.  |");\r
        System.out.println("| 4. | Circular Wait         | A closed cycle exists: Thread 1 &rarr; Lock B &rarr; Thread 2 &rarr; Lock A.|");\r
        System.out.println("+----+-----------------------+---------------------------------------------------------------+");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,g=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_005: Thread Safety & Deadlocks\r
Topic 3: The 4 Coffman Conditions\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. THE 4 COFFMAN CONDITIONS:\r
   - 1. Mutual Exclusion: Exclusive lock access.\r
   - 2. Hold and Wait: Holding Lock 1 while waiting for Lock 2.\r
   - 3. No Preemption: Locks cannot be confiscated by force.\r
   - 4. Circular Wait: Thread A waits for B; Thread B waits for A.\r
   - BREAK ANY 1 CONDITION → DEADLOCK IS PREVENTED!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,b=[{question:"Name the 4 Coffman Conditions required for a deadlock to occur in a computer system.",shortAnswer:"1. 'Mutual Exclusion': at least one resource must be held in a non-shareable mode by one thread. 2. 'Hold and Wait': a thread holding at least one resource is actively waiting to acquire additional resources held by other threads. 3. 'No Preemption': resources cannot be forcibly confiscated from a thread holding them; only the thread can voluntarily release them. 4. 'Circular Wait': a circular chain of threads exists such that each thread waits for a resource held by the next thread in the chain.",explanation:"Fundamental operating systems and concurrency theorem by Edward G. Coffman Jr. (1971).",hint:"Mutual Exclusion, Hold and Wait, No Preemption, and Circular Wait.",level:"Intermediate",codeExample:"// Deadlock occurs if and only if ALL 4 Coffman conditions hold simultaneously."}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_005 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Coffman Conditions"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"4 Coffman Conditions"}),": Mathematical Blueprint for Deadlock Formation"]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Analyze formal deadlock preconditions: examining Edward G. Coffman Jr.'s 4 simultaneous requirements and discovering how breaking a single condition guarantees deadlock prevention."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:f,title:"FourCoffmanConditionsOverviewDemo.java",highlightLines:[7,10,13,14,15,18,19,20,21]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Coffman Conditions FAQs",questions:b})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:g,title:"Module 008_005 Topic 3: The 4 Coffman Conditions",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_005_topic3_coffman_conditions_note.txt"})}),e.jsx(r,{note:"Every deadlock in computer history requires all 4 Coffman conditions to be true at the same time! If you break just ONE condition—like preventing Circular Wait with consistent lock ordering—deadlocks become 100% impossible! — Sukanta Hui"})]})}const D=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),S=`/**\r
 * Java Core Tutorial - Module 008_005: Thread Safety & Deadlocks\r
 * Topic 4: Coffman Condition 1: Mutual Exclusion (Non-Shareable Locks vs Read-Locks)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.locks.ReentrantReadWriteLock;\r
\r
public class Coffman1MutualExclusionDeepDiveDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: COFFMAN CONDITION 1: MUTUAL EXCLUSION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> 1. WHAT IS MUTUAL EXCLUSION IN DEADLOCK FORMATION?");\r
        System.out.println("  - Mutual Exclusion means a resource can only be held by ONE thread at a time.");\r
        System.out.println("  - In Java, 'synchronized' blocks and 'ReentrantLock' enforce strict exclusive ownership.");\r
        System.out.println("  - If Thread A holds the lock, Thread B CANNOT share it and is forced to wait.");\r
        System.out.println();\r
        System.out.println(">>> 2. CAN WE BREAK MUTUAL EXCLUSION TO PREVENT DEADLOCKS?");\r
        System.out.println("  - For pure READ operations, YES! (Using 'ReentrantReadWriteLock.readLock()').");\r
        System.out.println("  - Multiple reader threads can share the read-lock SIMULTANEOUSLY without blocking each other (Zero Mutual Exclusion for readers!).");\r
        System.out.println("  - However, for WRITE operations (mutating state), Mutual Exclusion is mathematically MANDATORY to prevent data corruption!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,k=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_005: Thread Safety & Deadlocks\r
Topic 4: Mutual Exclusion Deep Dive\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. COFFMAN 1: MUTUAL EXCLUSION:\r
   - Resource held exclusively by 1 thread (non-shareable).\r
   - Java 'synchronized' enforces 100% exclusive mutex.\r
   - For write operations, mutual exclusion is essential.\r
   - For read operations, 'ReadWriteLock' allows shared concurrent access.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,C=[{question:"Explain the 'Mutual Exclusion' Coffman condition and how ReadWriteLocks relax this condition for reader threads.",shortAnswer:"'Mutual Exclusion' states that at least one resource must be held in an exclusive, non-shareable mode by a single thread, forcing other requesting threads to block. For state-mutating operations (writes), mutual exclusion is mandatory to prevent data corruption. However, for read-only operations, 'ReentrantReadWriteLock' relaxes mutual exclusion by allowing multiple reader threads to acquire the 'readLock()' concurrently in shared mode, eliminating deadlock potential among readers.",explanation:"First Coffman condition analysis and ReadWriteLock design.",hint:"Exclusive access prevents sharing; ReadWriteLock allows concurrent sharing for readers.",level:"Intermediate",codeExample:"rwLock.readLock().lock(); // Shared read access breaks mutual exclusion for readers"}];function A(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_005 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Coffman 1: Mutex"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Coffman Condition 1: ",e.jsx("code",{className:"text-purple-400 font-mono",children:"Mutual Exclusion"})," (Non-Shareable Resources)"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Examine exclusive lock semantics: analyzing why write operations mandate mutual exclusion and how ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"ReadWriteLock"})," relaxes exclusivity for concurrent readers."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:S,title:"Coffman1MutualExclusionDeepDiveDemo.java",highlightLines:[7,10,13,14,15,18,19,20]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Mutual Exclusion FAQs",questions:C})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:k,title:"Module 008_005 Topic 4: Mutual Exclusion",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_005_topic4_mutual_exclusion_note.txt"})}),e.jsx(r,{note:"Mutual exclusion simply means only one person can hold the microphone at a time. If everyone is just listening (reading data), multiple people can share the speaker! But when someone speaks (writes data), they need exclusive access! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:A},Symbol.toStringTag,{value:"Module"}));export{v as T,O as a,j as b,D as c,I as d};
