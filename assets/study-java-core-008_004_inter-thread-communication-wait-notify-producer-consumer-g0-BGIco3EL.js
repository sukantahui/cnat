import{j as e}from"./vendor-react-core-ChRuzK86.js";import{J as t}from"./study-icse-java-9-math-library-methods-g0-DlZNY_oK.js";import{F as n,P as a,T as o}from"./study-quantitative-analysis-001_001_formulation-of-linear-programming-models-g0-C3NYBDCZ.js";const r=`/**\r
 * Java Core Tutorial - Module 008_004: Inter-Thread Communication & Producer-Consumer\r
 * Topic 0: Why Inter-Thread Communication is Needed: The High Cost of Busy-Wait Polling\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class BusyWaitingVsInterThreadCommDemo {\r
\r
    private static volatile boolean dataReady = false;\r
    private static String invoicePayload = null;\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 0: AVOIDING BUSY-WAIT POLLING WITH INTER-THREAD COMM - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        // 1. THE BAD APPROACH: BUSY-WAIT POLLING (Spins CPU at 100% load):\r
        Thread consumerBusyWait = new Thread(() -> {\r
            long spinIterations = 0;\r
            System.out.println("  [Consumer] Starting busy-wait polling loop...");\r
\r
            // BUSY WAITING LOOP: Burns millions of CPU cycles checking a boolean flag:\r
            while (!dataReady) {\r
                spinIterations++; // Wasteful CPU burn!\r
            }\r
\r
            System.out.printf("  [Consumer] Data arrived! Burned %,d CPU spin cycles waiting!%n", spinIterations);\r
            System.out.println("  [Consumer] Processed: " + invoicePayload);\r
        }, "Busy-Wait-Consumer");\r
\r
        // 2. Producer thread generating data after 200 ms:\r
        Thread producer = new Thread(() -> {\r
            try { Thread.sleep(200); } catch (InterruptedException ignored) {}\r
            invoicePayload = "GST-INV-2026-BARRACKPORE-001";\r
            dataReady = true; // Signal data ready\r
            System.out.println(">>> [Producer] Data generated and ready flag set to TRUE!");\r
        }, "Producer-Thread");\r
\r
        consumerBusyWait.start();\r
        producer.start();\r
\r
        consumerBusyWait.join();\r
        producer.join();\r
\r
        System.out.println("\\n>>> WHY BUSY-WAITING POLLING IS CATASTROPHIC IN PRODUCTION:");\r
        System.out.println("  1. 100% CPU Core Saturation: A spinning thread starves other threads and burns excessive battery/server power.");\r
        System.out.println("  2. Solution (Signaling)   : Threads should SLEEP peacefully and be WOKEN UP only when data is ready via 'wait()' and 'notify()'!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,i=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_004: Inter-Thread Communication & Producer-Consumer\r
Topic 0: Avoiding Busy Waiting\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. BUSY WAITING vs SIGNALING:\r
   - Busy Waiting: 'while (!flag) {}' spins at 100% CPU utilization.\r
   - Causes CPU starvation, thermal throttling, and battery drain.\r
   - Inter-Thread Communication: 'wait()' suspends thread with 0% CPU cost.\r
   - 'notify()' wakes up waiting thread only when data is ready.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,s=[{question:"What is 'Busy Waiting' (Spin-Waiting) and why is Inter-Thread Communication preferred in multi-threaded software?",shortAnswer:"'Busy Waiting' is an anti-pattern where a thread repeatedly executes an empty or tight polling loop (e.g. 'while (!condition) {}') checking for a state change. This consumes 100% of a CPU core, generating extreme thermal load, wasting battery, and starving other threads of CPU time-slices. Inter-Thread Communication ('wait()' and 'notify()') allows the waiting thread to yield the CPU and transition to the 'WAITING' state with 0% CPU consumption until another thread actively signals it.",explanation:"Core concurrency efficiency principle.",hint:"Busy waiting burns 100% CPU cycles spinning; wait/notify suspends the thread with 0% CPU usage until signaled.",level:"Beginner",codeExample:"while (!dataReady) { /* Burns 100% CPU! */ } // Anti-pattern! Use wait() instead."}];function l(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_004 · Topic 0"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"Busy-Waiting Anti-Pattern"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Why Inter-Thread Communication is Needed: Avoiding ",e.jsx("code",{className:"text-rose-400 font-mono",children:"Busy Waiting"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Analyze CPU efficiency: demonstrating how spin-polling loops burn millions of wasted processor cycles and why active inter-thread signaling (",e.jsx("code",{className:"text-emerald-300 font-mono",children:"wait()"}),"/",e.jsx("code",{className:"text-sky-300 font-mono",children:"notify()"}),") delivers 0% idle CPU overhead."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:r,title:"BusyWaitingVsInterThreadCommDemo.java",highlightLines:[7,10,18,19,20,21,29,30,31]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Busy Waiting FAQs",questions:s})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:i,title:"Module 008_004 Topic 0: Avoiding Busy Waiting",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_004_topic0_avoiding_busy_waiting_note.txt"})}),e.jsx(o,{note:"Imagine sitting at home checking your mailbox every 2 seconds for a letter—that is Busy Waiting, and you will exhaust yourself! Inter-Thread Communication is like the postman ringing your doorbell when the letter arrives: you sleep peacefully until the bell rings! — Sukanta Hui"})]})}const E=Object.freeze(Object.defineProperty({__proto__:null,default:l},Symbol.toStringTag,{value:"Module"})),c=`/**\r
 * Java Core Tutorial - Module 008_004: Inter-Thread Communication & Producer-Consumer\r
 * Topic 1: The Object Signaling API: wait(), wait(timeout), notify() & notifyAll()\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class ObjectSignalingApiOverviewDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 1: THE 4 OBJECT SIGNALING METHODS - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE 4 METHODS DECLARED IN java.lang.Object FOR THREAD SIGNALING:");\r
        System.out.println("+-----------------------+-------------------+---------------------------------------------------+");\r
        System.out.println("| Method Signature      | Throws Checked?   | Description & State Transition                    |");\r
        System.out.println("+-----------------------+-------------------+---------------------------------------------------+");\r
        System.out.println("| 1. void wait()        | InterruptedException| Releases monitor lock; waits indefinitely (WAITING)|");\r
        System.out.println("| 2. void wait(millis)  | InterruptedException| Releases monitor lock; waits with timeout (TIMED)  |");\r
        System.out.println("| 3. void notify()      | None              | Wakes up ONE arbitrary thread from Wait Set       |");\r
        System.out.println("| 4. void notifyAll()   | None              | Wakes up ALL threads from Wait Set (Recommended!) |");\r
        System.out.println("+-----------------------+-------------------+---------------------------------------------------+");\r
\r
        System.out.println("\\n>>> THE 2 PREREQUISITES FOR CALLING ANY OF THESE METHODS:");\r
        System.out.println("  1. The calling thread MUST OWN the intrinsic monitor lock of that exact object!");\r
        System.out.println("  2. Must be called inside a 'synchronized(targetObject) { ... }' block or synchronized method.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,d=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_004: Inter-Thread Communication & Producer-Consumer\r
Topic 1: Object Signaling API\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. OBJECT SIGNALING API:\r
   - 'wait()': Releases lock, enters WAITING state.\r
   - 'wait(millis)': Releases lock with timeout (TIMED_WAITING).\r
   - 'notify()': Wakes 1 arbitrary waiting thread.\r
   - 'notifyAll()': Wakes ALL waiting threads (safest choice).\r
   - All require holding the object's synchronized lock!\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,u=[{question:"List the 4 inter-thread communication methods declared in 'java.lang.Object' and their basic functions.",shortAnswer:"1. 'wait()': releases the object's monitor lock and places the current thread into the object's Wait Set indefinitely (WAITING state). 2. 'wait(long timeoutMillis)': releases lock and waits until signaled OR until the specified timeout expires (TIMED_WAITING state). 3. 'notify()': wakes up a single arbitrary thread currently waiting in the object's Wait Set. 4. 'notifyAll()': wakes up ALL threads currently waiting in the object's Wait Set, allowing them to compete for the monitor lock.",explanation:"Fundamental Object signaling API in Java.",hint:"wait(), wait(timeout), notify(), and notifyAll() declared directly on java.lang.Object.",level:"Beginner",codeExample:"lock.wait(); // Releases lock and sleeps | lock.notifyAll(); // Wakes up all waiters"}];function h(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_004 · Topic 1"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Object Signaling API"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["The ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"java.lang.Object"})," Signaling API: ",e.jsx("code",{className:"text-sky-400 font-mono",children:"wait()"}),", ",e.jsx("code",{className:"text-amber-400 font-mono",children:"notify()"})," & ",e.jsx("code",{className:"text-purple-400 font-mono",children:"notifyAll()"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Survey the core signaling suite: reviewing method signatures, exception contracts, state transitions, and lock ownership prerequisites across ",e.jsx("code",{className:"text-emerald-300 font-mono",children:"wait()"})," and ",e.jsx("code",{className:"text-purple-300 font-mono",children:"notifyAll()"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:c,title:"ObjectSignalingApiOverviewDemo.java",highlightLines:[7,10,14,15,16,17,18,22,23]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Object Signaling API FAQs",questions:u})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:d,title:"Module 008_004 Topic 1: Object Signaling API",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_004_topic1_object_signaling_api_note.txt"})}),e.jsx(o,{note:"Every single object in Java inherits wait(), notify(), and notifyAll() from java.lang.Object! Notice that wait() throws InterruptedException because waiting threads can be interrupted, while notify() does not! — Sukanta Hui"})]})}const C=Object.freeze(Object.defineProperty({__proto__:null,default:h},Symbol.toStringTag,{value:"Module"})),m=`/**\r
 * Java Core Tutorial - Module 008_004: Inter-Thread Communication & Producer-Consumer\r
 * Topic 2: Architectural Design: Why wait() & notify() Belong to java.lang.Object\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class WhyWaitNotifyInObjectNotThreadDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 2: WHY wait() / notify() ARE IN Object, NOT Thread - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        System.out.println(">>> THE #1 ARCHITECTURAL REASON:");\r
        System.out.println("  1. Locks Belong to Objects, NOT to Threads!");\r
        System.out.println("     - In Java, every Object has a Monitor Lock.");\r
        System.out.println("     - 'wait()' means: 'Release the lock on THIS object and wait on THIS object's wait-set'.");\r
        System.out.println("     - If wait() were on Thread (e.g. 'Thread.wait()'), which object's lock would it release?");\r
        System.out.println("     - A thread can hold locks on MULTIPLE objects simultaneously (e.g. holding Lock A and Lock B).");\r
        System.out.println("     - Calling 'lockA.wait()' explicitly specifies that ONLY Lock A should be released, while Lock B remains held!");\r
        System.out.println();\r
        System.out.println(">>> THE #2 REASON: OBJECT WAIT SETS:");\r
        System.out.println("  - Each Java object manages its own private 'Wait Set' (queue of threads waiting on that resource).");\r
        System.out.println("  - Calling 'lockA.notify()' wakes up threads waiting specifically on Lock A without disturbing threads waiting on Lock B.");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,p=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_004: Inter-Thread Communication & Producer-Consumer\r
Topic 2: Why wait/notify are in Object\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. WHY WAIT/NOTIFY ARE IN OBJECT:\r
   - Intrinsic locks live on Objects, not Threads.\r
   - Threads can hold locks on multiple objects at once.\r
   - 'obj.wait()' specifies WHICH object lock is released.\r
   - Each object has its own private Wait Set.\r
   - Calling 'objA.notify()' targets only threads waiting on objA.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,y=[{question:"Why are 'wait()', 'notify()', and 'notifyAll()' defined in 'java.lang.Object' rather than 'java.lang.Thread'?",shortAnswer:"1. 'Locks Belong to Objects': In Java's architecture, intrinsic monitor locks are attached to object instances in heap memory, not to thread instances. 2. 'Multiple Lock Disambiguation': A single thread can acquire locks on multiple distinct objects simultaneously (e.g. holding locks on both 'bufferA' and 'bufferB'). If 'wait()' were a method on Thread, the JVM would have no way of knowing which specific object's monitor should be released. Defining 'wait()' on Object enables 'bufferA.wait()', unambiguously releasing ONLY bufferA's lock while retaining bufferB's lock. 3. 'Dedicated Wait Sets': Every object maintains its own private Wait Set of waiting threads.",explanation:"Classic senior Java architect design interview question.",hint:"Locks belong to objects, not threads; a thread can hold multiple locks and must specify which lock to release.",level:"Advanced",codeExample:"synchronized(objA) { synchronized(objB) { objA.wait(); // Releases only objA! } }"}];function g(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_004 · Topic 2"}),e.jsx("span",{className:"px-3 py-1 bg-purple-500/10 text-purple-400 border border-purple-500/20 text-xs font-semibold rounded-full",children:"OOP Design Architecture"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Why ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"wait()"})," & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"notify()"})," Belong to ",e.jsx("code",{className:"text-purple-400 font-mono",children:"java.lang.Object"})]}),e.jsx("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:"Uncover JVM architectural design decisions: analyzing why intrinsic locks and Wait Sets belong to heap objects rather than thread execution stacks."})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:m,title:"WhyWaitNotifyInObjectNotThreadDemo.java",highlightLines:[7,10,13,14,15,16,17,18,22,23]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Why wait/notify in Object FAQs",questions:y})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:p,title:"Module 008_004 Topic 2: Why wait/notify are in Object",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_004_topic2_why_wait_notify_in_object_note.txt"})}),e.jsx(o,{note:"This is one of the all-time favorite Java interview questions! The answer is simple: 'Locks belong to objects, not threads! If a thread holds 3 different locks, calling objA.wait() tells Java exactly which lock to release!' — Sukanta Hui"})]})}const O=Object.freeze(Object.defineProperty({__proto__:null,default:g},Symbol.toStringTag,{value:"Module"})),x=`/**\r
 * Java Core Tutorial - Module 008_004: Inter-Thread Communication & Producer-Consumer\r
 * Topic 3: The Mandatory Lock Prerequisite: Calling wait() and notify() Inside Synchronized\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class MandatorySynchronizedLockPrerequisiteDemo {\r
\r
    private static final Object COURIER_LOCK = new Object();\r
    private static boolean packageArrived = false;\r
\r
    public static void main(String[] args) throws InterruptedException {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 3: MANDATORY SYNCHRONIZED LOCK FOR wait()/notify() - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Thread recipientThread = new Thread(() -> {\r
            // MANDATORY: Must hold COURIER_LOCK monitor before calling wait():\r
            synchronized (COURIER_LOCK) {\r
                System.out.println("  [Recipient] Acquired lock. Waiting for package to arrive...");\r
                while (!packageArrived) {\r
                    try {\r
                        // Releases COURIER_LOCK and enters WAITING state:\r
                        COURIER_LOCK.wait();\r
                    } catch (InterruptedException e) {\r
                        System.out.println("  [Recipient] Interrupted!");\r
                    }\r
                }\r
                System.out.println(">>> [Recipient] Woke up! Package received successfully!");\r
            }\r
        }, "Recipient-Worker");\r
\r
        Thread deliveryThread = new Thread(() -> {\r
            try { Thread.sleep(300); } catch (InterruptedException ignored) {}\r
\r
            // MANDATORY: Must hold COURIER_LOCK monitor before calling notify():\r
            synchronized (COURIER_LOCK) {\r
                System.out.println("\\n  [Delivery] Package delivered to Barrackpore! Sending notify signal...");\r
                packageArrived = true;\r
                COURIER_LOCK.notify(); // Signals waiting thread\r
                System.out.println("  [Delivery] notify() dispatched! Releasing lock upon block exit.");\r
            }\r
        }, "Delivery-Worker");\r
\r
        recipientThread.start();\r
        deliveryThread.start();\r
\r
        recipientThread.join();\r
        deliveryThread.join();\r
\r
        System.out.println("\\n>>> WHY JAVA MANDATES LOCK OWNERSHIP FOR wait() AND notify():");\r
        System.out.println("  - To prevent the DEADLY 'Lost Wakeup' race condition!");\r
        System.out.println("  - If wait() and notify() could be called without holding the lock, a delivery thread could call notify() AFTER the recipient checked 'packageArrived' but BEFORE calling wait(), causing the recipient to wait forever!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,b=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_004: Inter-Thread Communication & Producer-Consumer\r
Topic 3: Mandatory Lock Prerequisite\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. MANDATORY LOCK PREREQUISITE:\r
   - 'wait()' and 'notify()' MUST be called inside 'synchronized(lockObject)'.\r
   - The thread must OWN the monitor lock of that exact target object.\r
   - Prevents the 'Lost Wakeup' race condition.\r
   - Calling outside synchronized throws 'IllegalMonitorStateException'.\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,w=[{question:"Why does Java strictly mandate that 'wait()' and 'notify()' MUST be called within a synchronized block holding that exact object's monitor lock?",shortAnswer:"To prevent the fatal 'Lost Wakeup' (or Missed Signal) race condition. Without mutual exclusion over the condition predicate and the wait/notify methods, a signaling thread could interleave between another thread's condition check (e.g. 'if (!packageArrived)') and its 'wait()' invocation. The notifier would fire 'notify()' into an empty wait set, and the receiver would then enter 'wait()' with the signal already lost, sleeping forever in a deadlock. Synchronization ensures that checking the condition and calling 'wait()' occurs atomically.",explanation:"Fundamental concurrency invariant preventing missed notification deadlocks.",hint:"Prevents Lost Wakeup race conditions where notify() fires before the waiting thread actually enters wait().",level:"Intermediate",codeExample:"synchronized(lock) { while(!ready) lock.wait(); } // Guaranteed atomic condition check"}];function f(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_004 · Topic 3"}),e.jsx("span",{className:"px-3 py-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-semibold rounded-full",children:"Lock Prerequisite"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:["Mandatory Requirement: Calling ",e.jsx("code",{className:"text-emerald-400 font-mono",children:"wait()"})," & ",e.jsx("code",{className:"text-sky-400 font-mono",children:"notify()"})," inside ",e.jsx("code",{className:"text-purple-400 font-mono",children:"synchronized"})]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Enforce monitor ownership invariants: understanding how synchronized locks guard condition predicates and eliminate the fatal ",e.jsx("code",{className:"text-rose-300 font-mono",children:"Lost Wakeup"})," race condition."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:x,title:"MandatorySynchronizedLockPrerequisiteDemo.java",highlightLines:[7,10,15,16,21,22,33,34,37,38]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"Mandatory Lock FAQs",questions:w})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:b,title:"Module 008_004 Topic 3: Mandatory Synchronized Lock",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_004_topic3_mandatory_synchronized_lock_note.txt"})}),e.jsx(o,{note:"If you try to call 'lock.wait()' without wrapping it inside 'synchronized(lock)', Java will throw an IllegalMonitorStateException immediately! You cannot release or signal a lock that you do not own! — Sukanta Hui"})]})}const v=Object.freeze(Object.defineProperty({__proto__:null,default:f},Symbol.toStringTag,{value:"Module"})),k=`/**\r
 * Java Core Tutorial - Module 008_004: Inter-Thread Communication & Producer-Consumer\r
 * Topic 4: IllegalMonitorStateException: Unowned Lock Enforcement by the JVM\r
 * Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
 */\r
\r
package com.coderaccotax.javatutorial.multithreading;\r
\r
public class IllegalMonitorStateExceptionDemo {\r
\r
    public static void main(String[] args) {\r
        System.out.println("==========================================================================");\r
        System.out.println(" TOPIC 4: IllegalMonitorStateException ENFORCEMENT - BARRACKPORE");\r
        System.out.println("==========================================================================\\n");\r
\r
        Object lockA = new Object();\r
        Object lockB = new Object();\r
\r
        // 1. MISTAKE 1: Calling wait() on an object WITHOUT ANY synchronized block:\r
        System.out.println(">>> 1. Attempting lockA.wait() without synchronized block:");\r
        try {\r
            lockA.wait(); // Not holding lockA monitor!\r
        } catch (IllegalMonitorStateException e) {\r
            System.out.println("  [CAUGHT EXPECTED EXCEPTION] " + e.getClass().getName());\r
            System.out.println("  Reason: Current thread does NOT own the monitor lock of lockA!");\r
        } catch (InterruptedException ignored) {}\r
\r
        // 2. MISTAKE 2: Synchronizing on Lock A, but calling wait() on Lock B:\r
        System.out.println("\\n>>> 2. Synchronized on lockA, but mistakenly invoking lockB.wait():");\r
        try {\r
            synchronized (lockA) {\r
                System.out.println("  Holding lockA monitor, now calling lockB.wait()...");\r
                lockB.wait(); // Throws IllegalMonitorStateException because thread owns lockA, NOT lockB!\r
            }\r
        } catch (IllegalMonitorStateException e) {\r
            System.out.println("  [CAUGHT EXPECTED EXCEPTION] " + e.getClass().getName());\r
            System.out.println("  Reason: Thread holds lockA, but tried to manipulate lockB's monitor!");\r
        } catch (InterruptedException ignored) {}\r
\r
        System.out.println("\\n>>> GOLDEN RULE FOR AVOIDING IllegalMonitorStateException:");\r
        System.out.println("  - Always ensure the target object passed to 'synchronized(TARGET)' is the EXACT SAME object reference on which '.wait()' or '.notify()' is invoked!");\r
\r
        System.out.println("\\n==========================================================================");\r
    }\r
}`,j=`================================================================================\r
JAVA CORE TUTORIAL - QUICK REVISION GUIDE\r
Module 008_004: Inter-Thread Communication & Producer-Consumer\r
Topic 4: IllegalMonitorStateException\r
Educator: Sukanta Hui | Academic Hub: Barrackpore, West Bengal\r
================================================================================\r
\r
1. ILLEGALMONITORSTATEEXCEPTION:\r
   - RuntimeException thrown by JVM.\r
   - Triggered when calling 'wait()/notify()' without monitor ownership.\r
   - Hazard: Synchronizing on Lock A but calling wait on Lock B.\r
   - Solution: 'synchronized(lock) { lock.wait(); }' (same object!).\r
\r
================================================================================\r
Classroom Practice: Barrackpore Academy | Mentor: Sukanta Hui\r
================================================================================`,T=[{question:"What causes a runtime 'IllegalMonitorStateException' in Java?",shortAnswer:"'IllegalMonitorStateException' is an unchecked runtime exception thrown by the JVM whenever a thread attempts to call 'wait()', 'notify()', or 'notifyAll()' on an object without holding that object's intrinsic monitor lock. Common causes include: 1. Calling 'wait()/notify()' completely outside a synchronized block. 2. Synchronizing on object A (e.g. 'synchronized(lockA)') but calling 'wait()/notify()' on object B (e.g. 'lockB.wait()').",explanation:"Standard JVM lock ownership validation check.",hint:"Thrown when calling wait/notify without holding the target object's monitor lock.",level:"Beginner",codeExample:"synchronized(objA) { objB.wait(); } // Throws IllegalMonitorStateException!"}];function S(){return e.jsxs("div",{className:"space-y-12 px-4 md:px-8 py-8 text-slate-200 bg-slate-900 min-h-screen",children:[e.jsxs("header",{className:"space-y-4 border-b border-slate-800 pb-6",children:[e.jsxs("div",{className:"flex items-center gap-3",children:[e.jsx("span",{className:"px-3 py-1 bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-semibold rounded-full uppercase tracking-wider",children:"Module 008_004 · Topic 4"}),e.jsx("span",{className:"px-3 py-1 bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-semibold rounded-full",children:"IllegalMonitorStateException"})]}),e.jsxs("h1",{className:"text-xl sm:text-2xl md:text-3xl font-bold text-white tracking-tight",children:[e.jsx("code",{className:"text-rose-400 font-mono",children:"IllegalMonitorStateException"}),": Causes & JVM Lock Enforcement"]}),e.jsxs("p",{className:"text-base md:text-lg text-slate-400 leading-relaxed max-w-4xl",children:["Debug runtime lock violations: analyzing why calling ",e.jsx("code",{className:"text-rose-300 font-mono",children:"wait()"})," without holding monitor ownership or mismatched lock target references triggers ",e.jsx("code",{className:"text-rose-300 font-mono",children:"IllegalMonitorStateException"}),"."]})]}),e.jsxs("section",{className:"space-y-4",children:[e.jsxs("h2",{className:"text-2xl font-bold text-emerald-400 flex items-center gap-2",children:[e.jsx("span",{children:"💻"})," Hands-On Java Demo Code"]}),e.jsx(t,{fileModule:k,title:"IllegalMonitorStateExceptionDemo.java",highlightLines:[7,10,16,17,26,27,28,29,36,37]})]}),e.jsx("section",{className:"space-y-4",children:e.jsx(n,{title:"IllegalMonitorStateException FAQs",questions:T})}),e.jsx("section",{className:"space-y-4",children:e.jsx(a,{content:j,title:"Module 008_004 Topic 4: IllegalMonitorStateException",stampEnabled:!0,showDownload:!0,downloadButtonText:"Download Printable Note",downloadFileName:"008_004_topic4_illegal_monitor_state_exception_note.txt"})}),e.jsx(o,{note:"Make sure the object inside 'synchronized(...)' is the EXACT SAME object calling '.wait()' or '.notify()'! If you synchronize on lockA but call lockB.wait(), Java will throw an IllegalMonitorStateException every single time! — Sukanta Hui"})]})}const R=Object.freeze(Object.defineProperty({__proto__:null,default:S},Symbol.toStringTag,{value:"Module"}));export{E as T,C as a,O as b,v as c,R as d};
