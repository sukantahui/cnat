import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 008_006: JMM, volatile, Atomics & CAS\r
 * Topic 10: Hardware CAS (Compare-And-Swap / Compare-And-Set): LOCK CMPXCHG\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.atomic.AtomicInteger;\r
\r
public class HardwareCompareAndSwapCasDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 10: HARDWARE CAS (COMPARE-AND-SWAP) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        AtomicInteger balance = new AtomicInteger(1000);\r
\r
        System.out.println(">>> 1. HOW CAS (COMPARE-AND-SWAP) OPERATES:");\r
        System.out.println("  - CAS takes 3 parameters: (MemoryAddress, ExpectedCurrentValue, NewUpdateValue).");\r
        System.out.println("  - CAS Rule: 'Update value to NewUpdateValue IF AND ONLY IF current value equals ExpectedCurrentValue'.");\r
        System.out.println();\r
\r
        // 1. Successful CAS (Expected = 1000, Update = 1500):\r
        boolean success1 = balance.compareAndSet(1000, 1500);\r
        System.out.printf("  Attempt 1: compareAndSet(1000, 1500) -> SUCCESS? %b | Current Balance: ₹%d%n",\r
                success1, balance.get());\r
\r
        // 2. Failed CAS (Expected = 1000, but actual is now 1500!):\r
        boolean success2 = balance.compareAndSet(1000, 2000);\r
        System.out.printf("  Attempt 2: compareAndSet(1000, 2000) -> SUCCESS? %b | Current Balance: ₹%d%n",\r
                success2, balance.get());\r
\r
        System.out.println("\\n>>> HARDWARE INSTRUCTION EXECUTION:");\r
        System.out.println("  - On x86 CPUs, CAS maps directly to a SINGLE atomic assembly instruction: 'LOCK CMPXCHG'.");\r
        System.out.println("  - Zero OS context switches, zero thread sleeping, 100% lock-free hardware atomicity!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_006: JMM, volatile, Atomics & CAS\r
Topic 10: Hardware CAS (Compare-And-Swap)\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. HARDWARE CAS (COMPARE-AND-SWAP):\r
   - 3 operands: Memory location (V), Expected value (A), New value (B).\r
   - Atomically updates V → B if and only if V == A.\r
   - Hardware level: 'LOCK CMPXCHG' assembly instruction.\r
   - Lock-Free: 0 OS context switching overhead.\r
   - Forms the foundation of all 'java.util.concurrent.atomic' classes.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"What is hardware 'Compare-And-Swap' (CAS) and how does it achieve thread-safe mutations without traditional OS mutex locks?",shortAnswer:"CAS (Compare-And-Swap) is an atomic hardware CPU instruction (such as 'LOCK CMPXCHG' on x86 processors or Load-Linked/Store-Conditional on ARM) that accepts three operands: a memory location (V), an expected old value (A), and a new value (B). The CPU atomically inspects V: if V == A, it updates V to B and returns 'true'; if V != A, memory is left untouched and it returns 'false'. Because the entire check-and-update is performed in a single indivisible CPU clock cycle at the silicon hardware level, threads achieve 100% thread safety without acquiring OS mutexes or blocking.",explanation:"Core principle of lock-free data structures and modern concurrency.",hint:"Atomic CPU instruction (LOCK CMPXCHG) that updates memory if and only if the current value matches the expected value in a single clock cycle.",level:"Advanced",codeExample:"boolean success = atomicInt.compareAndSet(expectedValue, newValue);"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_006 · Topic 10"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Hardware CAS"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Hardware ",e.jsx("code",{className:"text-purple-400 font-mono",children:"CAS (Compare-And-Swap)"}),": The Engine of Lock-Free Concurrency"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Dive into hardware silicon atomicity: exploring the ",e.jsx("code",{className:"text-purple-300 font-mono",children:"LOCK CMPXCHG"})," CPU instruction, optimistic lock-free retry loops, and the mechanics of ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"compareAndSet()"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"HardwareCompareAndSwapCasDemo.java",highlightLines:[7,10,13,14,19,20,24,25,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Hardware CAS FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:i,title:"Module 008_006 Topic 10: Hardware CAS",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_006_topic10_hardware_cas_note.txt"})}),e.jsx(a,{note:"CAS is optimistic locking built directly into the CPU processor! Instead of locking the door before entering, a thread does its calculation and asks the CPU: 'Has anyone changed this number since I looked at it? If not, save my new number!' If someone changed it, the thread just retries! Zero locking, pure speed! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 008_006: JMM, volatile, Atomics & CAS\r
 * Topic 11: Lock-Free Concurrency: The java.util.concurrent.atomic Package Suite\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.atomic.AtomicInteger;\r
\r
public class AtomicPackageLockFreeOverviewDemo {\r
\r
    // 1. LOCK-FREE ATOMIC COUNTER (Thread-safe without synchronized keyword!):\r
    private static final AtomicInteger atomicCounter = new AtomicInteger(0);\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 11: java.util.concurrent.atomic OVERVIEW - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Runnable task = () -> {\r
            for (int i = 0; i < 50_000; i++) {\r
                // ATOMIC INCREMENT: Uses internal hardware CAS loop to increment safely:\r
                atomicCounter.incrementAndGet(); // 100% Thread-Safe & Lock-Free!\r
            }\r
        };\r
\r
        Thread t1 = new Thread(task, "Worker-1");\r
        Thread t2 = new Thread(task, "Worker-2");\r
\r
        t1.start();\r
        t2.start();\r
\r
        t1.join();\r
        t2.join();\r
\r
        System.out.println(">>> EXPERIMENT RESULTS (50,000 + 50,000 Expected = 100,000):");\r
        System.out.printf("  Actual Final atomicCounter Value: %,d (100%% EXACT & THREAD-SAFE!)%n",\r
                atomicCounter.get());\r
\r
        System.out.println("\\n>>> WHY ATOMIC CLASSES OUTPERFORM SYNCHRONIZED:");\r
        System.out.println("  1. No Thread Sleeping  : Competing threads never enter BLOCKED state; they stay RUNNABLE.");\r
        System.out.println("  2. Zero OS Overheads   : Eliminates thousands of CPU cycles spent on OS context switching.");\r
        System.out.println("  3. Non-Blocking Design : If Thread 1 is preempted, Thread 2 continues running without deadlock!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_006: JMM, volatile, Atomics & CAS\r
Topic 11: java.util.concurrent.atomic Overview\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ATOMIC PACKAGE SUITE:\r
   - Package: 'java.util.concurrent.atomic'.\r
   - Core types: AtomicInteger, AtomicLong, AtomicBoolean, AtomicReference.\r
   - Non-blocking lock-free concurrency powered by CAS.\r
   - Eliminates OS context switches and deadlock risks.\r
   - Perfect replacement for synchronized counters and flags.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,m=[{question:"Why do 'java.util.concurrent.atomic' classes perform significantly better than 'synchronized' blocks under low-to-moderate contention?",shortAnswer:"Atomic classes use non-blocking hardware CAS (Compare-And-Swap) loops rather than mutual exclusion locks. When contention occurs, threads do NOT transition into the 'BLOCKED' state and the operating system does NOT need to perform expensive thread context switching (which costs ~2000 CPU cycles per switch). Threads simply retry their CAS calculation in user-space while remaining in the 'RUNNABLE' state, achieving much higher throughput and zero deadlock vulnerability.",explanation:"Performance comparison between lock-free CAS and lock-based synchronization.",hint:"Atomic classes use hardware CAS retry loops without putting threads to sleep, eliminating OS context switching overhead.",level:"Intermediate",codeExample:"AtomicInteger count = new AtomicInteger(); count.incrementAndGet(); // Lock-free!"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_006 · Topic 11"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Atomic Overview"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Lock-Free Concurrency with ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.util.concurrent.atomic"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Supercharge multi-core performance: replacing heavy ",e.jsx("code",{className:"text-rose-300 font-mono",children:"synchronized"})," locks with lock-free ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"AtomicInteger"})," operations backed by hardware CAS."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:l,title:"AtomicPackageLockFreeOverviewDemo.java",highlightLines:[7,10,13,14,20,21,27,28,33,34]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Atomic Package FAQs",questions:m})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 008_006 Topic 11: java.util.concurrent.atomic Overview",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_006_topic11_atomic_overview_note.txt"})}),e.jsx(a,{note:"Whenever you need a thread-safe counter or accumulator, reach for AtomicInteger instead of writing synchronized methods! It gives you 100% thread safety at lightning-fast hardware CPU speeds! — Sukanta Hui"})]})}const N=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),p=`/**\r
 * Java Core Tutorial - Module 008_006: JMM, volatile, Atomics & CAS\r
 * Topic 12: Core Atomic Types: AtomicInteger, AtomicLong, AtomicBoolean & AtomicReference\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.atomic.AtomicBoolean;\r
import java.util.concurrent.atomic.AtomicInteger;\r
import java.util.concurrent.atomic.AtomicLong;\r
import java.util.concurrent.atomic.AtomicReference;\r
\r
class StudentRegistration {\r
    final String studentName;\r
    final String course;\r
\r
    public StudentRegistration(String studentName, String course) {\r
        this.studentName = studentName;\r
        this.course = course;\r
    }\r
\r
    @Override\r
    public String toString() {\r
        return studentName + " enrolled in " + course;\r
    }\r
}\r
\r
public class CoreAtomicTypesDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 12: CORE ATOMIC PRIMITIVE & REFERENCE TYPES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. AtomicInteger:\r
        AtomicInteger activeStudents = new AtomicInteger(100);\r
        activeStudents.addAndGet(5);\r
        System.out.println(">>> 1. AtomicInteger (Active Students): " + activeStudents.get());\r
\r
        // 2. AtomicLong:\r
        AtomicLong totalTuitionFeeCollected = new AtomicLong(250000L);\r
        totalTuitionFeeCollected.addAndGet(15000L);\r
        System.out.printf(">>> 2. AtomicLong (Tuition Revenue): ₹%,d%n", totalTuitionFeeCollected.get());\r
\r
        // 3. AtomicBoolean:\r
        AtomicBoolean isRegistrationOpen = new AtomicBoolean(true);\r
        boolean wasOpen = isRegistrationOpen.compareAndSet(true, false); // Atomic toggle\r
        System.out.printf(">>> 3. AtomicBoolean (Registration Closed?): %b (Was open: %b)%n",\r
                !isRegistrationOpen.get(), wasOpen);\r
\r
        // 4. AtomicReference (Lock-Free Object Reference Updates):\r
        StudentRegistration initialStudent = new StudentRegistration("Swadeep Paul", "GST Executive");\r
        AtomicReference<StudentRegistration> topRanker = new AtomicReference<>(initialStudent);\r
\r
        StudentRegistration newRanker = new StudentRegistration("Tuhina Das", "Advanced Java Core");\r
        boolean swapped = topRanker.compareAndSet(initialStudent, newRanker);\r
\r
        System.out.println(">>> 4. AtomicReference Update Status: " + swapped);\r
        System.out.println("  Current Top Ranker: " + topRanker.get());\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,A=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_006: JMM, volatile, Atomics & CAS\r
Topic 12: Core Atomic Types\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. CORE ATOMIC TYPES:\r
   - AtomicInteger / AtomicLong: 32-bit & 64-bit lock-free numeric counters.\r
   - AtomicBoolean: Atomic flags and one-time triggers.\r
   - AtomicReference<V>: Lock-free atomic reference swaps on custom domain objects.\r
   - All backed by hardware CAS (Compare-And-Swap).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"What is 'AtomicReference<V>' in Java and how does it enable lock-free state machines?",shortAnswer:"'AtomicReference<V>' encapsulates an object reference and provides atomic, lock-free operations using hardware CAS. It allows threads to atomically update an entire immutable domain state object (e.g. replacing an old configuration or user profile with a new instance) via 'compareAndSet(expectedReference, newReference)'. If another thread updated the reference first, CAS fails and the caller can re-read the latest state and retry, enabling lock-free concurrent data structures (like Treiber Stacks and Michael-Scott Queues).",explanation:"Core advanced atomic wrapper in java.util.concurrent.atomic.",hint:"Wraps object references for atomic CAS swaps; powers lock-free data structures.",level:"Intermediate",codeExample:"AtomicReference<User> userRef = new AtomicReference<>(user); userRef.compareAndSet(oldUser, newUser);"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_006 · Topic 12"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Core Atomic Types"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Core Atomic Types: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"AtomicInteger"}),", ",e.jsx("code",{className:"text-sky-400 font-mono",children:"AtomicLong"})," & ",e.jsx("code",{className:"text-purple-400 font-mono",children:"AtomicReference"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Survey lock-free wrappers: utilizing primitive atomic accumulators, one-time ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"AtomicBoolean"})," triggers, and lock-free ",e.jsx("code",{className:"text-purple-300 font-mono",children:"AtomicReference"})," state swaps."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:p,title:"CoreAtomicTypesDemo.java",highlightLines:[7,10,11,12,13,31,32,36,37,41,42,49,50]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Core Atomic Types FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:A,title:"Module 008_006 Topic 12: Core Atomic Types",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_006_topic12_core_atomic_types_note.txt"})}),e.jsx(a,{note:"With AtomicReference, you can swap entire objects atomically without locks! It's like updating a record in a database: if nobody else touched it, your update succeeds instantly! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 008_006: JMM, volatile, Atomics & CAS\r
 * Topic 13: The Atomic Method Suite: getAndIncrement, compareAndSet & Functional updateAndGet\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.atomic.AtomicInteger;\r
\r
public class AtomicMethodsSuiteDeepDiveDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 13: THE ATOMIC METHODS SUITE & LAMBDA UPDATES - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        AtomicInteger counter = new AtomicInteger(10);\r
\r
        // 1. Post-Increment vs Pre-Increment:\r
        int prev = counter.getAndIncrement(); // Returns 10, then counter becomes 11 (like counter++)\r
        System.out.printf(">>> 1. getAndIncrement() -> Returned: %d | Current Value: %d%n", prev, counter.get());\r
\r
        int next = counter.incrementAndGet(); // Counter becomes 12, then returns 12 (like ++counter)\r
        System.out.printf(">>> 2. incrementAndGet() -> Returned: %d | Current Value: %d%n", next, counter.get());\r
\r
        // 2. Add and Get:\r
        int afterAdd = counter.addAndGet(5); // Adds 5 -> 17\r
        System.out.printf(">>> 3. addAndGet(5)      -> Returned: %d%n", afterAdd);\r
\r
        // 3. Functional Java 8 updateAndGet() / accumulateAndGet():\r
        // Automatically loops internally with CAS until lambda successfully updates!\r
        int doubled = counter.updateAndGet(x -> x * 2); // 17 * 2 = 34\r
        System.out.printf(">>> 4. updateAndGet(x -> x * 2) -> Result: %d%n", doubled);\r
\r
        int accumulated = counter.accumulateAndGet(100, (current, delta) -> current + delta); // 34 + 100 = 134\r
        System.out.printf(">>> 5. accumulateAndGet(100, +) -> Result: %d%n", accumulated);\r
\r
        System.out.println("\\n>>> WHY updateAndGet() IS REVOLUTIONARY IN JAVA 8:");\r
        System.out.println("  - You no longer need to write manual 'do { ... } while(!compareAndSet())' CAS retry loops!");\r
        System.out.println("  - 'updateAndGet(unaryOperator)' encapsulates the CAS retry loop internally with zero boilerplate!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,S=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_006: JMM, volatile, Atomics & CAS\r
Topic 13: Atomic Methods Suite\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ATOMIC METHODS SUITE:\r
   - 'getAndIncrement()' (i++) vs 'incrementAndGet()' (++i).\r
   - 'addAndGet(delta)' / 'getAndAdd(delta)'.\r
   - 'compareAndSet(expected, update)'.\r
   - Java 8 Functional: 'updateAndGet(x → x * 2)' & 'accumulateAndGet()'.\r
   - Automatically executes internal CAS spin-retry loops without boilerplate.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"How does the Java 8 'updateAndGet(IntUnaryOperator updateFunction)' method simplify complex lock-free mutations on AtomicInteger?",shortAnswer:"Before Java 8, performing custom mathematical transformations (e.g. multiplying by 2 or capping at maximum value) required developers to write manual boilerplate CAS retry loops ('do { prev = get(); next = transform(prev); } while (!compareAndSet(prev, next));'). Java 8's 'updateAndGet(operator)' abstracts this entirely: it accepts a lambda expression and internally handles the CAS spin-retry loop until the update succeeds atomically without lock contention boilerplate.",explanation:"Java 8 functional enhancements to java.util.concurrent.atomic.",hint:"Encapsulates the CAS retry loop internally using a lambda expression.",level:"Intermediate",codeExample:"atomicInt.updateAndGet(x → Math.min(x + 10, MAX_LIMIT));"}];function C(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_006 · Topic 13"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Atomic Method Suite"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The Atomic Method Suite: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"compareAndSet"})," & Functional ",e.jsx("code",{className:"text-sky-400 font-mono",children:"updateAndGet()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master atomic mutations: comparing pre/post increment semantics, utilizing primitive arithmetic CAS, and implementing Java 8 functional ",e.jsx("code",{className:"text-sky-300 font-mono",children:"updateAndGet()"})," lambda pipelines."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"AtomicMethodsSuiteDeepDiveDemo.java",highlightLines:[7,10,16,17,20,21,25,26,29,30]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Atomic Methods FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:S,title:"Module 008_006 Topic 13: Atomic Methods Suite",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_006_topic13_atomic_methods_suite_note.txt"})}),e.jsx(a,{note:"In Java 8+, you don't even have to write CAS while-loops anymore! Just pass a lambda to 'updateAndGet(x → x * 2)' and Java will retry automatically until your atomic calculation succeeds! — Sukanta Hui"})]})}const I=Object.freeze(Object.defineProperty({__proto__:null,default:C},Symbol.toStringTag,{value:"Module"})),f=`/**\r
 * Java Core Tutorial - Module 008_006: JMM, volatile, Atomics & CAS\r
 * Topic 14: High-Throughput Concurrency: LongAdder, DoubleAdder & Striped Cells (Capstone)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.concurrent.atomic.AtomicLong;\r
import java.util.concurrent.atomic.LongAdder;\r
\r
public class LongAdderStripedCellHighThroughputCapstoneDemo {\r
\r
    private static final int THREAD_COUNT = 16;\r
    private static final int ITERATIONS_PER_THREAD = 1_000_000;\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 14: LongAdder STRIPED CELLS vs AtomicLong (CAPSTONE) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. BENCHMARK A: AtomicLong (High CAS Contention on a SINGLE memory cell):\r
        AtomicLong atomicLong = new AtomicLong(0);\r
        Thread[] atomicThreads = new Thread[THREAD_COUNT];\r
\r
        long startA = System.currentTimeMillis();\r
        for (int i = 0; i < THREAD_COUNT; i++) {\r
            atomicThreads[i] = new Thread(() -> {\r
                for (int j = 0; j < ITERATIONS_PER_THREAD; j++) {\r
                    atomicLong.incrementAndGet(); // 16 threads hammering 1 single memory cell!\r
                }\r
            });\r
            atomicThreads[i].start();\r
        }\r
        for (Thread t : atomicThreads) t.join();\r
        long durA = System.currentTimeMillis() - startA;\r
\r
        // 2. BENCHMARK B: LongAdder (Striped internal Cell[] array minimizing CAS contention):\r
        LongAdder longAdder = new LongAdder();\r
        Thread[] adderThreads = new Thread[THREAD_COUNT];\r
\r
        long startB = System.currentTimeMillis();\r
        for (int i = 0; i < THREAD_COUNT; i++) {\r
            adderThreads[i] = new Thread(() -> {\r
                for (int j = 0; j < ITERATIONS_PER_THREAD; j++) {\r
                    longAdder.increment(); // Threads update separate internal Cells in parallel!\r
                }\r
            });\r
            adderThreads[i].start();\r
        }\r
        for (Thread t : adderThreads) t.join();\r
        long durB = System.currentTimeMillis() - startB;\r
\r
        System.out.printf(">>> 16 THREADS x 1,000,000 ITERATIONS BENCHMARK RESULTS:%n");\r
        System.out.printf("  1. AtomicLong Total Time : %,5d ms (High CAS contention on single cell)%n", durA);\r
        System.out.printf("  2. LongAdder Total Time  : %,5d ms (Striped Cell[] array optimization)%n", durB);\r
        System.out.printf("  ⚡ SPEEDUP FACTOR        : LongAdder is %.1fx FASTER!%n", (double) durA / Math.max(durB, 1));\r
        System.out.printf("  Final Calculated Sum     : %,d%n", longAdder.sum());\r
\r
        System.out.println("\\n>>> ARCHITECTURAL RECOMMENDATION (Doug Lea):");\r
        System.out.println("  - When many threads frequently update a counter (e.g. web server request metrics, analytics): USE LongAdder!");\r
        System.out.println("  - When you need exact sequential compareAndSet() logic or identity references: USE AtomicLong!");\r
\r
        System.out.println("\\n==========================================================================");\r
        System.out.println(" 🎉 MODULE 008_006 JMM, VOLATILE & ATOMICS 100% COMPLETE!");\r
        System.out.println("==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_006: JMM, volatile, Atomics & CAS\r
Topic 14: LongAdder & Striped Cells Capstone\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MODULE 008_006 GRAND SUMMARY:\r
   - CPU Memory Hierarchy: L1/L2 caches create memory visibility hazards across cores.\r
   - JMM (JSR-133): Defines visibility and ordering contracts via Happens-Before.\r
   - volatile: Guarantees visibility and prevents reordering via Memory Barriers.\r
   - volatile Fallacy: Does NOT guarantee atomicity for compound operations (count++).\r
   - Valid volatile: Boolean flags & Double-Checked Locking singletons.\r
   - Hardware CAS: 'LOCK CMPXCHG' enables lock-free atomic modifications.\r
   - AtomicInteger / AtomicLong: Lock-free CAS wrappers in java.util.concurrent.atomic.\r
   - LongAdder / DoubleAdder: Striped Cell[] arrays minimizing CAS contention in Java 8+.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,T=[{question:"Why is 'LongAdder' significantly faster than 'AtomicLong' in high-concurrency multi-threaded environments?",shortAnswer:"In 'AtomicLong', all threads contend on a SINGLE shared 64-bit memory cell via CAS. Under high multi-threaded contention (e.g. 16+ CPU cores), CAS failures skyrocket, forcing threads into CPU-wasting retry loops and bus cache-line bouncing. 'LongAdder' (introduced in Java 8 by Doug Lea) solves this by maintaining a dynamically striped array of 'Cell' objects. Different threads hash to different Cells and update them concurrently with near-zero contention. When the final total is needed, 'longAdder.sum()' simply aggregates the values across all internal cells.",explanation:"Grand architectural capstone of Module 008_006.",hint:"Maintains a striped array of Cell objects so threads update separate memory cells without CAS contention.",level:"Advanced",codeExample:"LongAdder adder = new LongAdder(); adder.increment(); long total = adder.sum();"}];function v(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_006 · Topic 14"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"LongAdder Capstone"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["High-Throughput Concurrency in Java 8+: ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"LongAdder"})," & Striped Cells (Capstone)"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Synthesize lock-free scalability: benchmarking single-cell ",e.jsx("code",{className:"text-sky-300 font-mono",children:"AtomicLong"})," contention against dynamically striped ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"LongAdder"})," cell arrays under multi-core workloads."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:f,title:"LongAdderStripedCellHighThroughputCapstoneDemo.java",highlightLines:[7,10,11,23,24,38,39,47,48,51,52]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"LongAdder Capstone FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:b,title:"Module 008_006 Topic 14: LongAdder Capstone",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_006_topic14_longadder_capstone_note.txt"})}),e.jsx(a,{note:"Congratulations on completing Module 008_006! You have mastered the deepest levels of Java concurrency—from CPU cache hierarchies and JMM Happens-Before rules, to volatile memory barriers, hardware CAS, and Java 8's revolutionary LongAdder! — Sukanta Hui"})]})}const M=Object.freeze(Object.defineProperty({__proto__:null,default:v},Symbol.toStringTag,{value:"Module"}));export{E as T,N as a,R as b,I as c,M as d};
