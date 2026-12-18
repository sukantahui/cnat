import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as r,T as a}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const o=`/**\r
 * Java Core Tutorial - Module 008_003: Thread Synchronization & Locks\r
 * Topic 5: Synchronized Static Methods: Class-Level Locks (ClassName.class Monitor)\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
class RegionalTaxRegistry {\r
\r
    private static int globalRegistrationCount = 0;\r
\r
    // 1. SYNCHRONIZED STATIC METHOD (Acquires Class-Level Lock on RegionalTaxRegistry.class):\r
    public static synchronized void registerNewStudent(String branchName, String studentName) {\r
        // Exactly equivalent to: synchronized(RegionalTaxRegistry.class) { ... }\r
        int current = globalRegistrationCount;\r
        try { Thread.sleep(50); } catch (InterruptedException ignored) {}\r
        globalRegistrationCount = current + 1;\r
        System.out.printf("[%s] Registered %s at %s. Total Enrolled: %d%n",\r
                Thread.currentThread().getName(), studentName, branchName, globalRegistrationCount);\r
    }\r
\r
    public static int getGlobalCount() { return globalRegistrationCount; }\r
}\r
\r
public class SynchronizedStaticMethodsDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 5: SYNCHRONIZED STATIC METHODS (CLASS-LEVEL LOCK) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Thread t1 = new Thread(() -> RegionalTaxRegistry.registerNewStudent("Barrackpore", "Swadeep"), "Thread-Barrackpore");\r
        Thread t2 = new Thread(() -> RegionalTaxRegistry.registerNewStudent("Naihati", "Tuhina"), "Thread-Naihati");\r
        Thread t3 = new Thread(() -> RegionalTaxRegistry.registerNewStudent("Shyamnagar", "Abhronila"), "Thread-Shyamnagar");\r
\r
        t1.start();\r
        t2.start();\r
        t3.start();\r
\r
        t1.join();\r
        t2.join();\r
        t3.join();\r
\r
        System.out.println("\\n>>> FINAL GLOBAL REGISTRATION COUNT: " + RegionalTaxRegistry.getGlobalCount());\r
\r
        System.out.println("\\n>>> HOW CLASS-LEVEL LOCKS OPERATE:");\r
        System.out.println("  1. When a thread calls a 'synchronized static' method, it acquires the intrinsic lock on the 'Class' object ('RegionalTaxRegistry.class') in Metaspace.");\r
        System.out.println("  2. Only ONE thread in the ENTIRE JVM can execute ANY synchronized static method of that class at any given time, regardless of how many instances exist!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,s=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_003: Thread Synchronization & Locks\r
Topic 5: Synchronized Static Methods\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SYNCHRONIZED STATIC METHODS:\r
   - Declared with 'public static synchronized void method()'.\r
   - Acquires the Class-level lock ('ClassName.class').\r
   - Locks globally across ALL instances of the class.\r
   - Protects shared static variables across all threads.\r
   - Independent from instance-level locks ('this').\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,i=[{question:"Which lock is acquired when a thread executes a 'synchronized static' method?",shortAnswer:"A 'synchronized static' method acquires the intrinsic monitor lock of the 'java.lang.Class' object associated with that class (i.e. 'ClassName.class' in Metaspace). Because there is only ONE Class object per class loaded in a ClassLoader, only ONE thread in the entire JVM can execute any synchronized static method of that class at a time, regardless of how many instances of that class exist.",explanation:"Core JVM specification on Class-level synchronization.",hint:"Acquires the intrinsic lock on the Class object (ClassName.class), locking globally across all instances.",level:"Intermediate",codeExample:"public static synchronized void count() { ... } // Identical to synchronized(MyClass.class) { ... }"}];function c(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_003 · Topic 5"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Class-Level Lock"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Synchronized Static Methods: Class-Level Locks (",e.jsx("code",{className:"text-purple-400 font-mono",children:"ClassName.class"})," Monitor)"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Master global static synchronization: protecting shared static memory across all JVM instances by locking the ",e.jsx("code",{className:"text-purple-300 font-mono",children:"Class<?>"})," reflection object in Metaspace."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:o,title:"SynchronizedStaticMethodsDemo.java",highlightLines:[7,10,14,15,29,30,31,35,36]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Class-Level Lock FAQs",questions:i})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:s,title:"Module 008_003 Topic 5: Synchronized Static Methods",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_003_topic5_synchronized_static_methods_note.txt"})}),e.jsx(a,{note:"If a method is 'static synchronized', Java locks the entire Class blueprint (ClassName.class)! Even if you have 100 separate objects in memory, only ONE thread in the whole JVM can run that static method at a time! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:c},Symbol.toStringTag,{value:"Module"})),l=`/**\r
 * Java Core Tutorial - Module 008_003: Thread Synchronization & Locks\r
 * Topic 6: Synchronized Statements / Blocks: Locking on Specific Target Objects\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
class DualRegisterSystem {\r
\r
    private int studentCount = 0;\r
    private int facultyCount = 0;\r
\r
    // 2 Separate Lock Objects for 2 Independent Critical Sections:\r
    private final Object studentLock = new Object();\r
    private final Object facultyLock = new Object();\r
\r
    // 1. Updating Students (Acquires ONLY studentLock):\r
    public void addStudent(String name) {\r
        // Non-critical preparation code (runs concurrently!):\r
        String formattedName = name.toUpperCase();\r
\r
        // Critical Section (Locked on studentLock):\r
        synchronized (studentLock) {\r
            studentCount++;\r
            System.out.printf("[%s] Added Student: %s (Total: %d)%n",\r
                    Thread.currentThread().getName(), formattedName, studentCount);\r
        }\r
    }\r
\r
    // 2. Updating Faculty (Acquires ONLY facultyLock):\r
    public void addFaculty(String name) {\r
        String formattedName = name.toUpperCase();\r
\r
        // Critical Section (Locked on facultyLock):\r
        synchronized (facultyLock) {\r
            facultyCount++;\r
            System.out.printf("[%s] Added Faculty: %s (Total: %d)%n",\r
                    Thread.currentThread().getName(), formattedName, facultyCount);\r
        }\r
    }\r
}\r
\r
public class SynchronizedBlocksCustomLocksDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 6: SYNCHRONIZED BLOCKS & CUSTOM LOCKS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        DualRegisterSystem system = new DualRegisterSystem();\r
\r
        // Thread 1 adds students while Thread 2 adds faculty SIMULTANEOUSLY without blocking each other!\r
        Thread studentThread = new Thread(() -> {\r
            system.addStudent("Swadeep");\r
            system.addStudent("Tuhina");\r
        }, "Student-Thread");\r
\r
        Thread facultyThread = new Thread(() -> {\r
            system.addFaculty("Sukanta Hui");\r
            system.addFaculty("Subhashis Sir");\r
        }, "Faculty-Thread");\r
\r
        studentThread.start();\r
        facultyThread.start();\r
\r
        studentThread.join();\r
        facultyThread.join();\r
\r
        System.out.println("\\n>>> BENEFIT OF SYNCHRONIZED BLOCKS WITH DUAL LOCK OBJECTS:");\r
        System.out.println("  - Adding students and adding faculty are independent operations.");\r
        System.out.println("  - By locking on separate 'studentLock' and 'facultyLock' objects, both threads execute concurrently with ZERO blocking contention!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_003: Thread Synchronization & Locks\r
Topic 6: Synchronized Blocks & Custom Locks\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. SYNCHRONIZED BLOCKS:\r
   - Syntax: 'synchronized(lockTarget) { /* critical section */ }'.\r
   - Lock target can be 'this', 'ClassName.class', or a private Object.\r
   - Fine-grained lock scope → higher concurrency throughput.\r
   - Use multiple lock objects for independent state variables.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,h=[{question:"What is the primary advantage of using a 'synchronized(lockObject) { ... }' block over a synchronized method?",shortAnswer:"A synchronized block allows developers to: 1. 'Minimize Lock Scope': lock only the exact lines of code that mutate shared state (keeping expensive preparation/I/O code outside the lock). 2. 'Target-Specific Locking': lock on distinct dedicated lock objects (e.g. 'studentLock' and 'facultyLock') so unrelated operations on the same instance can execute concurrently in parallel without blocking each other.",explanation:"Core concurrency performance optimization in Java.",hint:"Minimizes lock scope and enables independent lock objects for unrelated shared fields.",level:"Intermediate",codeExample:"synchronized(customLock) { sharedState++; } // Fine-grained lock targeting"}];function u(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_003 · Topic 6"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Synchronized Blocks"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Synchronized Blocks: Locking on Specific Targets (",e.jsx("code",{className:"text-emerald-400 font-mono",children:"synchronized(lock)"}),")"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Achieve fine-grained concurrency: replacing coarse method locks with granular ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"synchronized(lockObject)"})," blocks to allow independent tasks to execute simultaneously without contention."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:l,title:"SynchronizedBlocksCustomLocksDemo.java",highlightLines:[7,10,15,16,20,21,30,31,46,47]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Synchronized Blocks FAQs",questions:h})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:d,title:"Module 008_003 Topic 6: Synchronized Blocks & Custom Locks",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_003_topic6_synchronized_blocks_custom_locks_note.txt"})}),e.jsx(a,{note:"Don't lock the entire method if only 2 lines touch shared data! Use a synchronized block to protect ONLY the critical lines, and let the rest of the method run at full parallel speed! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:u},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 008_003: Thread Synchronization & Locks\r
 * Topic 7: Minimizing Lock Scope: Reducing Contention to Maximize Parallel Throughput\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
import java.util.ArrayList;\r
import java.util.List;\r
\r
public class MinimizingLockScopeThroughputDemo {\r
\r
    private final List<String> certificateLedger = new ArrayList<>();\r
    private final Object ledgerLock = new Object();\r
\r
    // OPTIMIZED PATTERN: EXPENSIVE WORK OUTSIDE LOCK, CRITICAL STATE INSIDE LOCK:\r
    public void generateAndSaveCertificate(String studentName, int score) {\r
        // Step 1: EXPENSIVE CPU / I/O WORK (Takes 300 ms, executed 100% in parallel!):\r
        String certData = String.format("CERT-%05d: %s [Marks: %d/100, Institute: Barrackpore AccoTax]",\r
                System.currentTimeMillis() % 10000, studentName, score);\r
        try { Thread.sleep(300); } catch (InterruptedException ignored) {} // Expensive work\r
\r
        // Step 2: SHORT CRITICAL SECTION (Takes 0.001 ms, lock held for microseconds!):\r
        synchronized (ledgerLock) {\r
            certificateLedger.add(certData);\r
            System.out.printf("[%s] Saved to Ledger: %s%n", Thread.currentThread().getName(), certData);\r
        } // Lock immediately released!\r
    }\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 7: MINIMIZING LOCK SCOPE & CONTENTION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        MinimizingLockScopeThroughputDemo demo = new MinimizingLockScopeThroughputDemo();\r
\r
        long start = System.currentTimeMillis();\r
\r
        Thread t1 = new Thread(() -> demo.generateAndSaveCertificate("Swadeep", 98), "Worker-1");\r
        Thread t2 = new Thread(() -> demo.generateAndSaveCertificate("Tuhina", 99), "Worker-2");\r
        Thread t3 = new Thread(() -> demo.generateAndSaveCertificate("Abhronila", 97), "Worker-3");\r
\r
        t1.start();\r
        t2.start();\r
        t3.start();\r
\r
        t1.join();\r
        t2.join();\r
        t3.join();\r
\r
        long duration = System.currentTimeMillis() - start;\r
        System.out.printf("\\n>>> Total Time Taken: %d ms (All 3 certificates generated in parallel ~300 ms!)%n", duration);\r
        System.out.println("  - If entire method was synchronized, total time would be 3 x 300 ms = 900 ms (3x SLOWER)!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,p=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_003: Thread Synchronization & Locks\r
Topic 7: Minimizing Lock Scope\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MINIMIZING LOCK SCOPE:\r
   - Rule: Hold locks for the absolute shortest duration possible.\r
   - Do expensive tasks (JSON parsing, DB I/O, crypto) OUTSIDE the lock.\r
   - Enter 'synchronized' only to update shared memory.\r
   - Low lock contention = maximum multi-core CPU utilization.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"What is 'Lock Contention' and how does minimizing the lock scope reduce application latency?",shortAnswer:"'Lock Contention' occurs when multiple threads attempt to acquire the same lock simultaneously, causing competing threads to block and wait in the 'BLOCKED' state (serializing execution). By 'Minimizing Lock Scope' (keeping expensive computations, network calls, and I/O outside the synchronized block), the lock is held for only microseconds rather than milliseconds, allowing other threads to acquire the lock immediately without queueing or blocking.",explanation:"Fundamental high-throughput concurrency optimization guideline.",hint:"Keep expensive I/O and computations outside the lock so the lock is held for microseconds, not milliseconds.",level:"Intermediate",codeExample:"String data = computeExpensive(); synchronized(lock) { list.add(data); }"}];function x(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_003 · Topic 7"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Minimizing Lock Scope"})]}),e.jsx("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:"Minimizing Lock Scope: Reducing Contention to Maximize Parallel Throughput"}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Optimize concurrency throughput: keeping expensive formatting and I/O calculations outside synchronized blocks to hold locks for mere microseconds."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"MinimizingLockScopeThroughputDemo.java",highlightLines:[7,10,16,17,21,22,23,36,37,38]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Minimizing Lock Scope FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:p,title:"Module 008_003 Topic 7: Minimizing Lock Scope",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_003_topic7_minimizing_lock_scope_note.txt"})}),e.jsx(a,{note:"Always calculate PDF templates and parse JSON OUTSIDE your synchronized block! Enter the lock for only 1 microsecond to append the record to your list, then exit immediately! That keeps your server blazingly fast! — Sukanta Hui"})]})}const w=Object.freeze(Object.defineProperty({__proto__:null,default:x},Symbol.toStringTag,{value:"Module"})),g=`/**\r
 * Java Core Tutorial - Module 008_003: Thread Synchronization & Locks\r
 * Topic 8: Object-Level Lock vs Class-Level Lock: Non-Interfering Simultaneous Execution\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
class InstitutePortal {\r
\r
    // 1. INSTANCE METHOD (Acquires Object-Level Lock on 'this'):\r
    public synchronized void printStudentBadge(String studentName) {\r
        System.out.printf("[%s] START printStudentBadge for %s (Holding OBJECT-level lock: %s)...%n",\r
                Thread.currentThread().getName(), studentName, this.hashCode());\r
        try { Thread.sleep(400); } catch (InterruptedException ignored) {}\r
        System.out.printf("[%s] END printStudentBadge for %s%n",\r
                Thread.currentThread().getName(), studentName);\r
    }\r
\r
    // 2. STATIC METHOD (Acquires Class-Level Lock on 'InstitutePortal.class'):\r
    public static synchronized void generateGlobalAuditReport() {\r
        System.out.printf("[%s] START generateGlobalAuditReport (Holding CLASS-level lock: %s)...%n",\r
                Thread.currentThread().getName(), InstitutePortal.class.getName());\r
        try { Thread.sleep(400); } catch (InterruptedException ignored) {}\r
        System.out.printf("[%s] END generateGlobalAuditReport%n",\r
                Thread.currentThread().getName());\r
    }\r
}\r
\r
public class ObjectVsClassLockSimultaneousDemo {\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 8: OBJECT LOCK vs CLASS LOCK SIMULTANEOUS EXECUTION - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        InstitutePortal portalInstance = new InstitutePortal();\r
\r
        // Thread 1 calls synchronized INSTANCE method:\r
        Thread instanceThread = new Thread(() -> {\r
            portalInstance.printStudentBadge("Swadeep Paul");\r
        }, "Instance-Lock-Thread");\r
\r
        // Thread 2 calls synchronized STATIC method:\r
        Thread classThread = new Thread(() -> {\r
            InstitutePortal.generateGlobalAuditReport();\r
        }, "Class-Lock-Thread");\r
\r
        long start = System.currentTimeMillis();\r
\r
        instanceThread.start();\r
        classThread.start();\r
\r
        instanceThread.join();\r
        classThread.join();\r
\r
        long duration = System.currentTimeMillis() - start;\r
        System.out.printf("\\n>>> Total Execution Time: %d ms (Completed in parallel ~400 ms!)%n", duration);\r
\r
        System.out.println("\\n>>> WHY DID BOTH THREADS RUN CONCURRENTLY WITHOUT BLOCKING?");\r
        System.out.println("  1. 'instanceThread' acquired the lock on the 'portalInstance' object in Heap memory.");\r
        System.out.println("  2. 'classThread' acquired the lock on the 'InstitutePortal.class' object in Metaspace.");\r
        System.out.println("  3. These are TWO ENTIRELY SEPARATE LOCK OBJECTS! Neither thread blocked the other!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,k=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_003: Thread Synchronization & Locks\r
Topic 8: Object Lock vs Class Lock\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. OBJECT vs CLASS LOCK:\r
   - Object-Level Lock: 'synchronized void foo()' locks 'this' instance.\r
   - Class-Level Lock: 'static synchronized void bar()' locks 'ClassName.class'.\r
   - Two distinct locks in memory!\r
   - Thread A on 'this' and Thread B on 'Class.class' run SIMULTANEOUSLY.\r
   - A static synchronized method NEVER blocks an instance synchronized method.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,S=[{question:"Can one thread execute a 'synchronized static' method while another thread simultaneously executes a 'synchronized' instance method on the same class?",shortAnswer:"YES, both threads execute simultaneously in parallel without blocking each other. The 'synchronized static' method acquires the Class-level monitor lock ('ClassName.class' in Metaspace), whereas the 'synchronized' instance method acquires the Object-level monitor lock ('this' in Heap memory). Because these are two completely distinct object instances with separate locks, they do not interfere with each other.",explanation:"Classic Java multi-threading interview conceptual question.",hint:"Yes, because ClassName.class and 'this' are two completely separate lock objects in memory.",level:"Intermediate",codeExample:"// Thread 1 holds 'this' lock | Thread 2 holds 'MyClass.class' lock → Run in parallel!"}];function T(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_003 · Topic 8"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"Object vs Class Lock"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-emerald-400 font-mono",children:"Object-Level"})," vs ",e.jsx("code",{className:"text-purple-400 font-mono",children:"Class-Level"})," Lock: Simultaneous Execution"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Contrast memory locking domains: proving why instance-level locks (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"this"}),") and class-level locks (",e.jsx("code",{className:"text-purple-300 font-mono",children:"Class.class"}),") execute concurrently without blocking contention."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:g,title:"ObjectVsClassLockSimultaneousDemo.java",highlightLines:[7,10,14,15,22,23,38,39,43,44]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Object vs Class Lock FAQs",questions:S})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:k,title:"Module 008_003 Topic 8: Object vs Class Lock",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_003_topic8_object_vs_class_lock_note.txt"})}),e.jsx(a,{note:"Instance locks and Class locks are two completely different keys in different pockets! A thread holding the 'this' instance key will NEVER block a thread holding the 'Class.class' key! They both run in parallel! — Sukanta Hui"})]})}const A=Object.freeze(Object.defineProperty({__proto__:null,default:T},Symbol.toStringTag,{value:"Module"})),b=`/**\r
 * Java Core Tutorial - Module 008_003: Thread Synchronization & Locks\r
 * Topic 9: Lock Reentrancy: Why Java Intrinsic Locks Avoid Self-Deadlock\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
class BaseAuditReport {\r
    // Synchronized method in Superclass:\r
    public synchronized void generateHeader() {\r
        System.out.println("  [BaseAuditReport] 1. Executed generateHeader() holding monitor lock: " + this.hashCode());\r
    }\r
}\r
\r
class BranchDetailedAuditReport extends BaseAuditReport {\r
    // Synchronized method in Subclass calling superclass synchronized method:\r
    public synchronized void generateCompleteReport() {\r
        System.out.println("  [BranchDetailedAuditReport] 2. Entered generateCompleteReport() holding monitor lock: " + this.hashCode());\r
\r
        // REENTRANT CALL: Re-acquiring the exact same 'this' lock that the thread already holds!\r
        generateHeader(); // If locks were NOT reentrant, the thread would DEADLOCK ITSELF right here!\r
\r
        System.out.println("  [BranchDetailedAuditReport] 3. Successfully completed report!");\r
    }\r
}\r
\r
public class LockReentrancySelfDeadlockAvoidanceDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 9: LOCK REENTRANCY (AVOIDING SELF-DEADLOCK) - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        BranchDetailedAuditReport report = new BranchDetailedAuditReport();\r
\r
        // Executing reentrant call:\r
        report.generateCompleteReport();\r
\r
        System.out.println("\\n>>> HOW LOCK REENTRANCY WORKS IN THE JVM:");\r
        System.out.println("  1. Lock Ownership : In Java, locks are acquired on a PER-THREAD basis, not a per-invocation basis.");\r
        System.out.println("  2. Recursion Count: When a thread acquires a lock, the JVM records the owning thread and sets 'count = 1'.");\r
        System.out.println("  3. Nested Entry   : If the same owning thread requests the same lock again, the JVM sees ownership matches and simply increments 'count = 2' without blocking!");\r
        System.out.println("  4. Unwinding      : Each 'monitorexit' decrements count. Lock is fully released ONLY when count reaches 0.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,N=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_003: Thread Synchronization & Locks\r
Topic 9: Lock Reentrancy\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. LOCK REENTRANCY:\r
   - Java intrinsic locks ('synchronized') and 'ReentrantLock' are REENTRANT.\r
   - Locks are per-THREAD, not per-method.\r
   - JVM maintains an internal recursion counter ('hold count').\r
   - Same thread can re-enter nested synchronized blocks without blocking.\r
   - Prevents self-deadlocks in OOP inheritance hierarchies.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,C=[{question:"What is 'Lock Reentrancy' in Java, and what catastrophic issue would occur if intrinsic locks were NOT reentrant?",shortAnswer:"'Lock Reentrancy' means that if a thread already holds an intrinsic monitor lock on an object, it can acquire the exact same lock again without blocking. The JVM associates an owning thread reference and a 'hold count' with the lock. If locks were NOT reentrant, when a synchronized method calls another synchronized method on the same object (or a subclass calls 'super.synchronizedMethod()'), the thread would wait for a lock it already holds, causing a permanent 'Self-Deadlock'.",explanation:"Core Java Memory Model and JVM synchronization specification.",hint:"Locks are per-thread with a recursion count; non-reentrant locks would cause self-deadlock during nested synchronized calls.",level:"Advanced",codeExample:"public synchronized void a() { b(); } public synchronized void b() { ... } // Reentrant!"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_003 · Topic 9"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Lock Reentrancy"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Lock Reentrancy: Why Java Intrinsic Locks Avoid ",e.jsx("code",{className:"text-rose-400 font-mono",children:"Self-Deadlock"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Understand lock ownership mechanics: tracing per-thread monitor recursion counters and observing how subclass-to-superclass synchronized method invocations execute without self-deadlock."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:b,title:"LockReentrancySelfDeadlockAvoidanceDemo.java",highlightLines:[7,10,15,16,21,22,25,26,38,39]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Lock Reentrancy FAQs",questions:C})}),e.jsx("section",{className:"space-y-4",children:e.jsx(r,{content:N,title:"Module 008_003 Topic 9: Lock Reentrancy",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_003_topic9_lock_reentrancy_note.txt"})}),e.jsx(a,{note:"If Java locks were not reentrant, calling 'super.doSomething()' from a synchronized subclass method would cause the thread to freeze forever waiting for itself! Reentrancy means: if you already hold the key, you can open any internal doors inside your room without waiting! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"}));export{E as T,v as a,w as b,A as c,R as d};
